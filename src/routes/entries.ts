import { Router } from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { prisma } from "../db";
import { config } from "../config";
import { requireAuth } from "../auth";
import { estimateMeal, type EstimateItem } from "../estimate";
import { findGroundingResults, findReferences, toReferences } from "../estimateGrounding";
import { libraryShortcut, productShortcut, readAmount } from "../estimateShortcut";
import { loadLibrary } from "../foodLibrary";
import type { FoodSearchResult } from "../foodSearch";
import { scaleMacros } from "../macros";
import { scaleNutrients } from "../nutrients";
import { findOrCreateMatchWeek, getLocalParts, getUserWeekStart, localDayKey, zonedTimeToUtc } from "../matchWeek";
import { MEAL_TYPES, MEAL_TYPE_DEFAULT_HOUR, inferMealType, type MealType } from "../mealType";
import { timestampOnLocalDay } from "../entryTiming";
import { saveUploadedImage, deleteUploadedImage, uploadFilename } from "../lib/storage";
import { normalizeUploadedImage } from "../lib/imageProcessing";
import { consumeAll, AI_BURST, AI_DAILY } from "../rateLimit";
import { gateAiCall } from "./planGate";
import { recordAiUsage } from "../entitlements";
import { macroBackfillStatus, runMacroBackfill } from "../macroBackfill";

export const entriesRouter = Router();
entriesRouter.use(requireAuth);

const upload = multer({
  storage: multer.memoryStorage(),
  // Generous headroom for an un-normalized phone-camera original (HDR/high
  // megapixel photos routinely exceed the old 8MB cap) — normalizeUploadedImage
  // shrinks it well below this before anything is stored or sent anywhere.
  limits: { fileSize: 25 * 1024 * 1024 },
});

/**
 * The answer the app already has for a typed description, or null.
 *
 * Their own diary is asked first because it is a local query — a hit there
 * saves the round trip to the food databases as well as the model call — and
 * because their own portion beats a packet's stated serving.
 *
 * Never a blocker, the same way grounding never is: if either lookup fails,
 * the caller carries on to the model exactly as it did before any of this
 * existed. `products` is filled in on the way past so the model gets the
 * references without a second search.
 */
async function findShortcut(
  userId: number,
  text: string,
  products: FoodSearchResult[],
): Promise<{ item: ShortcutItem; from: "library" | "database" } | null> {
  try {
    const amount = readAmount(text);
    const mine = libraryShortcut(await loadLibrary(userId), amount);
    if (mine) return { item: mine, from: "library" };

    products.push(...(await findGroundingResults(text)));
    const product = productShortcut(products, amount);
    return product ? { item: product, from: "database" } : null;
  } catch (error) {
    console.error("Shortcut lookup failed, falling back to the estimate:", error);
    return null;
  }
}

/**
 * What a shortcut hands back, plus the two fields only a packet has.
 *
 * The amount used to be bolted on here too, because an estimate had no idea
 * how much it was for. It does now — EstimateItem carries the quantity and the
 * unit — so every route through this file, estimated or shortcut, answers the
 * same question the same way.
 */
type ShortcutItem = EstimateItem & { per100?: unknown; grams?: number };

const createEntrySchema = z.object({
  text: z.string().trim().optional(),
  timestamp: z.string().datetime().optional(),
  lastWeek: z.string().optional(),
  // The local day this entry belongs to (YYYY-MM-DD), sent when logging while
  // looking at an earlier day. Without it the diary could only ever write to
  // now, which is why the log form used to disappear on a past day.
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  // The meal slot, when the user has been asked for one. Three states, and
  // they are all different: absent means infer it from the clock as before,
  // null means the user chose no tag, a slot means that slot.
  //
  // This route takes multipart, where there is no null — so an empty string
  // is how "no meal" arrives from the offline queue, and it is turned back
  // into one here rather than failing the enum.
  mealType: z.preprocess(
    (value) => (value === "" ? null : value),
    z.enum(MEAL_TYPES).nullable().optional(),
  ),
  directKcal: z.coerce.number().int().positive().optional(),
  // Sent alongside directKcal by the barcode scanner and food search when
  // Open Food Facts has per-100g macro data. Real label figures, so they skip
  // estimation entirely — same reasoning as directKcal.
  directProteinG: z.coerce.number().min(0).max(1000).optional(),
  directCarbsG: z.coerce.number().min(0).max(1000).optional(),
  directFatG: z.coerce.number().min(0).max(1000).optional(),
  directFibreG: z.coerce.number().min(0).max(1000).optional(),
  directSugarG: z.coerce.number().min(0).max(1000).optional(),
  directSatFatG: z.coerce.number().min(0).max(1000).optional(),
  // Salt is grams and a whole day is single figures, so the ceiling is far
  // lower than the macros' — a three-figure salt value is sodium in
  // milligrams that escaped conversion, and should be rejected, not stored.
  directSaltG: z.coerce.number().min(0).max(100).optional(),
  directQuantity: z.coerce.number().min(0.01).max(5000).optional(),
  directUnitLabel: z.string().trim().max(20).optional(),
});

/**
 * The meal slot to store.
 *
 * Absent means nobody was asked, so the clock decides — which is how the diary
 * has always worked and still does with meal tags switched off. Null means the
 * user was asked and answered "none", and that answer is kept: filing an
 * untagged coffee under "snack" because the column had to hold something is
 * what made the tag meaningless in the first place.
 */
function resolveMealType(chosen: MealType | null | undefined, at: Date): MealType | null {
  if (chosen === undefined) return inferMealType(getLocalParts(at, config.TIMEZONE).hour);
  return chosen;
}

entriesRouter.post("/", upload.single("photo"), async (req, res) => {
  const parsed = createEntrySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const {
    text, timestamp, lastWeek, date, mealType: chosenMeal,
    directKcal, directProteinG, directCarbsG, directFatG,
    directFibreG, directSugarG, directSatFatG, directSaltG,
    directQuantity, directUnitLabel,
  } = parsed.data;
  const rawPhoto = req.file;

  if (!text?.trim() && !rawPhoto) {
    res.status(400).json({ error: "Provide a text description and/or a photo." });
    return;
  }

  // Converts HEIC (the default iPhone format, which Claude's vision API
  // doesn't accept) to JPEG and downsizes anything oversized — see
  // lib/imageProcessing.ts for why this is needed at all.
  let photo: { buffer: Buffer; mimeType: "image/jpeg" } | null = null;
  if (rawPhoto) {
    try {
      photo = await normalizeUploadedImage(rawPhoto.buffer, rawPhoto.mimetype);
    } catch (error) {
      console.error("Photo processing failed:", error);
      res.status(400).json({ error: "Couldn't process that photo — please try a different one." });
      return;
    }
  }

  const weekStart = await getUserWeekStart(req.userId!);

  let entryTimestamp = timestamp ? new Date(timestamp) : new Date();
  // Logging onto an earlier day keeps the current time of day, so the entry
  // still lands in the meal slot it was actually eaten in and the match week
  // is worked out against a real moment rather than midnight.
  if (date) entryTimestamp = timestampOnLocalDay(date, entryTimestamp, chosenMeal);
  if (lastWeek === "true") {
    // Place the entry 1 minute before the user's rollover boundary so it lands
    // in the closing week regardless of when it was actually logged.
    const now = getLocalParts(entryTimestamp, config.TIMEZONE);
    const rolloverToday = zonedTimeToUtc(now.year, now.month, now.day, weekStart.hour, weekStart.minute, config.TIMEZONE);
    entryTimestamp = new Date(rolloverToday.getTime() - 60_000);
  }

  // The same look-before-you-guess check /preview does, so an entry replayed
  // from the offline queue costs no more than the same words typed online.
  // See estimateShortcut.ts for what counts as an answer the app already has.
  const products: FoodSearchResult[] = [];
  const found = !directKcal && text && !photo ? await findShortcut(req.userId!, text, products) : null;
  const shortcut: ShortcutItem | null = found?.item ?? null;
  const shortcutFrom = found?.from ?? null;

  // directKcal is supplied by the barcode scanner and food search when Open
  // Food Facts has nutrition data — skip AI estimation and use the known
  // value directly, and record that the figure came from a real database
  // rather than a guess. A product shortcut is the same fact by a different
  // route; a shortcut off their own diary is a repeat of whatever that entry
  // was, so it keeps the honest "ai" label.
  const source = directKcal || shortcutFrom === "database" ? "database" : "ai";

  // Only the estimating path is metered — a barcode scan, a typed number, or
  // an answer the app already had costs nothing, and rationing those would
  // punish exactly the entries the app most wants people to make.
  //
  // Two limits, and they are not the same thing. The rate limiter is about
  // bursts: it stops one account hammering the API in a loop. The plan gate is
  // about money: what this account may spend this day and this month. Both
  // have to pass.
  let estimateModel: string | undefined;
  if (!directKcal && !shortcut) {
    const verdict = consumeAll(`ai:${req.userId!}`, [AI_BURST, AI_DAILY]);
    if (!verdict.allowed) {
      res.status(429)
        .set("Retry-After", String(verdict.retryAfterSec))
        .json({ error: "That's a lot of entries at once — give it a minute and try again." });
      return;
    }
    const gate = await gateAiCall(req, res, photo ? "photo" : "estimate");
    if (!gate) return;
    estimateModel = gate.model;
  }

  const items: ShortcutItem[] = directKcal
    ? [
        {
          label: text?.trim() || "Scanned item",
          kcal: directKcal,
          proteinG: directProteinG ?? null,
          carbsG: directCarbsG ?? null,
          fatG: directFatG ?? null,
          fibreG: directFibreG ?? null,
          sugarG: directSugarG ?? null,
          satFatG: directSatFatG ?? null,
          saltG: directSaltG ?? null,
          quantity: directQuantity ?? 1,
          unitLabel: directUnitLabel ?? null,
        },
      ]
    : shortcut
      ? [shortcut]
      : await estimateMeal({
          text,
          imageBase64: photo?.buffer.toString("base64"),
          imageMediaType: photo?.mimeType,
          // Fetched above if the text path went looking for a shortcut.
          references: text && !photo ? toReferences(products) : await findReferences(text),
          buffer: await prisma.user.findUnique({ where: { id: req.userId! } }),
          model: estimateModel,
          onUsage: (usage) => void recordAiUsage(req.userId!, photo ? "photo" : "estimate", usage),
        });

  const imageUrl = photo ? saveUploadedImage(photo.buffer) : null;
  const matchWeek = await findOrCreateMatchWeek(entryTimestamp, config.TIMEZONE, req.userId!, weekStart);
  const mealType = resolveMealType(chosenMeal, entryTimestamp);
  // Only a supplied value is a choice. An absent one is the clock guessing,
  // which must never look like something the user picked.
  const mealTypeSet = chosenMeal !== undefined;

  const entries = await prisma.$transaction(
    items.map((item) =>
      prisma.entry.create({
        data: {
          timestamp: entryTimestamp,
          rawInput: text ?? null,
          label: item.label,
          kcal: item.kcal,
          proteinG: item.proteinG,
          carbsG: item.carbsG,
          fatG: item.fatG,
          fibreG: item.fibreG,
          sugarG: item.sugarG,
          satFatG: item.satFatG,
          saltG: item.saltG,
          quantity: item.quantity ?? 1,
          unitLabel: item.unitLabel ?? null,
          imageUrl,
          mealType,
          mealTypeSet,
          source,
          matchWeekId: matchWeek.id,
        },
      }),
    ),
  );

  res.status(201).json(entries);
});

/**
 * Estimates without saving.
 *
 * The diary used to write an AI guess straight into the day and then offer a
 * card to correct it, which is why that card's button said "Save corrections"
 * about something already saved. Nothing the app *guessed* should reach the
 * diary before someone has seen it, so estimation and saving are now two
 * steps: this one costs a model call and produces nothing durable.
 */
entriesRouter.post("/preview", upload.single("photo"), async (req, res) => {
  const text = typeof req.body.text === "string" ? req.body.text.trim() : undefined;
  const rawPhoto = req.file;

  if (!text && !rawPhoto) {
    res.status(400).json({ error: "Provide a text description and/or a photo." });
    return;
  }

  let photo: { buffer: Buffer; mimeType: "image/jpeg" } | null = null;
  if (rawPhoto) {
    try {
      photo = await normalizeUploadedImage(rawPhoto.buffer, rawPhoto.mimetype);
    } catch (error) {
      console.error("Photo processing failed:", error);
      res.status(400).json({ error: "Couldn't process that photo — please try a different one." });
      return;
    }
  }

  // Before anything is guessed: is this something the app already knows the
  // answer to? A meal they have logged before, or a product a database states
  // figures for, is a fact rather than an estimate — and answering from one
  // costs nothing, applies no under-reporting buffer, and doesn't spend a
  // rate-limit token. See estimateShortcut.ts for what counts as certain.
  //
  // A photo always goes to the model: nothing here can read one.
  const products: FoodSearchResult[] = [];
  const found = text && !photo ? await findShortcut(req.userId!, text, products) : null;
  if (found) {
    // A shortcut off their own diary is still "ai" as far as the diary's own
    // labelling goes: repeating a figure the model produced last week doesn't
    // make it verified. "from" is only for what the confirm sheet says.
    res.json({
      items: [found.item],
      imageUrl: null,
      rawInput: text,
      source: found.from === "database" ? "database" : "ai",
      from: found.from,
    });
    return;
  }

  // The model call is here, so this is the step that costs money and the step
  // both ceilings have to sit in front of: the rate limiter against bursts,
  // and the plan against this account's day and month.
  const verdict = consumeAll(`ai:${req.userId!}`, [AI_BURST, AI_DAILY]);
  if (!verdict.allowed) {
    res.status(429)
      .set("Retry-After", String(verdict.retryAfterSec))
      .json({ error: "That's a lot of entries at once — give it a minute and try again." });
    return;
  }
  const kind = photo ? "photo" : "estimate";
  const gate = await gateAiCall(req, res, kind);
  if (!gate) return;

  const items = await estimateMeal({
    text,
    imageBase64: photo?.buffer.toString("base64"),
    imageMediaType: photo?.mimeType,
    // Already fetched above where the text path looked for a shortcut; only a
    // photo-only entry still has to go and get them.
    references: text && !photo ? toReferences(products) : await findReferences(text),
    buffer: await prisma.user.findUnique({ where: { id: req.userId! } }),
    model: gate.model,
    // Not awaited: the entry should reach the person whether or not the meter
    // row lands. See recordAiUsage, which swallows its own failures.
    onUsage: (usage) => void recordAiUsage(req.userId!, kind, usage),
  });

  // The photo is stored now rather than on confirm, so the browser doesn't
  // have to hold and re-upload it. An abandoned preview leaves an orphan,
  // which the nightly sweep clears (see jobs/cleanupUploads.ts).
  const imageUrl = photo ? saveUploadedImage(photo.buffer) : null;

  res.json({ items, imageUrl, rawInput: text ?? null, source: "ai", from: null });
});

const confirmSchema = z.object({
  items: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(200),
        kcal: z.number().int().min(0).max(20000).nullable(),
        proteinG: z.number().min(0).max(1000).nullable().optional(),
        carbsG: z.number().min(0).max(1000).nullable().optional(),
        fatG: z.number().min(0).max(1000).nullable().optional(),
        fibreG: z.number().min(0).max(1000).nullable().optional(),
        sugarG: z.number().min(0).max(1000).nullable().optional(),
        satFatG: z.number().min(0).max(1000).nullable().optional(),
        saltG: z.number().min(0).max(100).nullable().optional(),
        // Grams and millilitres run into the hundreds, so the ceiling has to
        // be far higher than a count of slices ever needs.
        quantity: z.number().min(0.01).max(5000).optional(),
        unitLabel: z.string().trim().max(20).nullable().optional(),
      }),
    )
    .min(1)
    .max(20),
  imageUrl: z.string().nullable().optional(),
  rawInput: z.string().nullable().optional(),
  // Where the figures came from, so the diary can still be honest about how
  // much to trust them after a round trip through the confirm sheet.
  source: z.enum(["ai", "database", "manual", "meal"]).default("ai"),
  lastWeek: z.boolean().optional(),
  // Same two as POST / — the day being looked at, and the meal slot if the
  // user was asked for one.
  // Null is today as much as leaving it out is: the app keeps "no other day" as
  // null, and one caller sending it straight through had every figure typed
  // under Number refused.
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  mealType: z.enum(MEAL_TYPES).nullable().optional(),
});

/**
 * Writes what the confirm sheet was showing. No estimation here — whatever
 * arrives is what the user approved, including any edits they made to it.
 */
entriesRouter.post("/confirm", async (req, res) => {
  const parsed = confirmSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const { items, imageUrl, rawInput, source, lastWeek, date, mealType: chosenMeal } = parsed.data;

  const weekStart = await getUserWeekStart(req.userId!);
  let timestamp = new Date();
  if (date) timestamp = timestampOnLocalDay(date, timestamp, chosenMeal);
  if (lastWeek) {
    const now = getLocalParts(timestamp, config.TIMEZONE);
    const rollover = zonedTimeToUtc(now.year, now.month, now.day, weekStart.hour, weekStart.minute, config.TIMEZONE);
    timestamp = new Date(rollover.getTime() - 60_000);
  }

  const matchWeek = await findOrCreateMatchWeek(timestamp, config.TIMEZONE, req.userId!, weekStart);
  const mealType = resolveMealType(chosenMeal, timestamp);
  const mealTypeSet = chosenMeal !== undefined;

  // Only the safe filename part of an uploaded URL is honoured, so a doctored
  // value can't point an entry at something outside the uploads directory.
  const safeImageUrl = uploadFilename(imageUrl) ? imageUrl! : null;

  const created = await prisma.$transaction(
    items.map((item) =>
      prisma.entry.create({
        data: {
          timestamp,
          rawInput: rawInput ?? null,
          label: item.label,
          kcal: item.kcal,
          quantity: item.quantity ?? 1,
          unitLabel: item.unitLabel ?? null,
          proteinG: item.proteinG ?? null,
          carbsG: item.carbsG ?? null,
          fatG: item.fatG ?? null,
          fibreG: item.fibreG ?? null,
          sugarG: item.sugarG ?? null,
          satFatG: item.satFatG ?? null,
          saltG: item.saltG ?? null,
          imageUrl: safeImageUrl,
          mealType,
          mealTypeSet,
          source,
          matchWeekId: matchWeek.id,
        },
      }),
    ),
  );

  res.status(201).json(created);
});

const updateEntrySchema = z.object({
  label: z.string().trim().min(1).optional(),
  kcal: z.number().int().min(0).nullable().optional(),
  // Null clears the tag back to "no meal", which is a choice like any other.
  mealType: z.enum(MEAL_TYPES).nullable().optional(),
  // Local calendar day (YYYY-MM-DD) to move the entry to.
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  // Explicit local hour (0-23) to pin the entry to. Needed alongside date/mealType
  // edits because a meal slot alone doesn't say which side of the Monday 17:00
  // match-week boundary it falls on — a Monday snack could be either side of it.
  hour: z.number().int().min(0).max(23).optional(),
  // How much was eaten. Changing this rescales kcal from the old quantity, so
  // "two of those" — or "40g rather than 30g" — is one tap rather than
  // re-describing the food.
  quantity: z.number().min(0.01).max(5000).optional(),
  // What one of them is. Null clears it back to a bare multiplier.
  unitLabel: z.string().trim().max(20).nullable().optional(),
  // Typed over an estimate the same way kcal can be. Null clears a figure
  // back to "not known" rather than setting it to zero.
  proteinG: z.number().min(0).max(1000).nullable().optional(),
  carbsG: z.number().min(0).max(1000).nullable().optional(),
  fatG: z.number().min(0).max(1000).nullable().optional(),
  fibreG: z.number().min(0).max(1000).nullable().optional(),
  sugarG: z.number().min(0).max(1000).nullable().optional(),
  satFatG: z.number().min(0).max(1000).nullable().optional(),
  saltG: z.number().min(0).max(100).nullable().optional(),
});

entriesRouter.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const parsed = updateEntrySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  if (Object.keys(parsed.data).length === 0) {
    res.status(400).json({ error: "Provide label, kcal, mealType and/or date to update." });
    return;
  }

  // Ownership is checked up front (via the entry's match week) so one user
  // can't read or mutate another's entry by guessing its id — a 404 here
  // (rather than 403) also avoids confirming the entry exists at all.
  const existing = await prisma.entry.findUnique({ where: { id }, include: { matchWeek: true } });
  if (!existing || existing.matchWeek.userId !== req.userId) {
    res.status(404).json({ error: "Entry not found" });
    return;
  }

  const { date, hour, quantity, ...rest } = parsed.data;

  try {
    const data: typeof rest & {
      edited: true;
      source?: string;
      timestamp?: Date;
      matchWeekId?: number;
      quantity?: number;
      proteinG?: number | null;
      carbsG?: number | null;
      fatG?: number | null;
      fibreG?: number | null;
      sugarG?: number | null;
      satFatG?: number | null;
      saltG?: number | null;
      mealTypeSet?: boolean;
    } = {
      ...rest,
      edited: true,
    };

    // Setting the meal by hand is the clearest possible choice, including
    // setting it back to none.
    if (rest.mealType !== undefined) data.mealTypeSet = true;

    // Typing a number over an estimate makes it the user's own figure, so it
    // should stop being labelled as guessed.
    if (rest.kcal !== undefined && rest.kcal !== null) data.source = "manual";

    if (quantity !== undefined) {
      data.quantity = quantity;
      // kcal and the macros store the total for the whole entry, so a
      // quantity change has to move them too — scaled from the previous
      // quantity rather than from one unit, since the entry may already have
      // been "two of those". An explicit figure in the same request wins:
      // that's the user overriding the arithmetic, which is the whole point
      // of being able to type it.
      if (existing.quantity > 0) {
        const factor = quantity / existing.quantity;
        if (rest.kcal === undefined && existing.kcal !== null) {
          data.kcal = Math.round(existing.kcal * factor);
        }
        const scaled = scaleMacros(existing, factor);
        if (rest.proteinG === undefined) data.proteinG = scaled.proteinG;
        if (rest.carbsG === undefined) data.carbsG = scaled.carbsG;
        if (rest.fatG === undefined) data.fatG = scaled.fatG;
        // The rest of the label scales for exactly the same reason: they are
        // totals for the whole entry, not per unit.
        const scaledNutrients = scaleNutrients(existing, factor);
        if (rest.fibreG === undefined) data.fibreG = scaledNutrients.fibreG;
        if (rest.sugarG === undefined) data.sugarG = scaledNutrients.sugarG;
        if (rest.satFatG === undefined) data.satFatG = scaledNutrients.satFatG;
        if (rest.saltG === undefined) data.saltG = scaledNutrients.saltG;
      }
    }

    if (date !== undefined || hour !== undefined) {
      const localTime = getLocalParts(existing.timestamp, config.TIMEZONE);
      const [year, month, day] = date
        ? (date.split("-").map(Number) as [number, number, number])
        : [localTime.year, localTime.month, localTime.day];
      // Moving an entry INTO a meal moves it to that meal's slot; nothing else
      // touches the time of day. The edit form sends `date` on every save, so
      // deriving the hour from whatever meal the entry already had meant a
      // quantity edit silently dragged a 2pm entry tagged Breakfast back to
      // 8am — and, since the diary sorts on timestamp, jumped it up the list.
      const mealTypeChanged = rest.mealType !== undefined && rest.mealType !== existing.mealType;
      const resolvedHour = hour
        ?? (mealTypeChanged && rest.mealType
          ? MEAL_TYPE_DEFAULT_HOUR[rest.mealType as MealType]
          : localTime.hour);
      const newTimestamp = zonedTimeToUtc(year, month, day, resolvedHour, localTime.minute, config.TIMEZONE);
      const weekStart = await getUserWeekStart(req.userId!);
      const matchWeek = await findOrCreateMatchWeek(newTimestamp, config.TIMEZONE, req.userId!, weekStart);
      data.timestamp = newTimestamp;
      data.matchWeekId = matchWeek.id;
    }

    const entry = await prisma.entry.update({ where: { id }, data });
    res.json(entry);
  } catch {
    res.status(404).json({ error: "Entry not found" });
  }
});

// ── Filling in missing macros ──────────────────────────────────────────────
// A one-off over the diary's history, run from Settings. See macroBackfill.ts
// for what it does and does not touch — in short, it never changes a calorie
// figure, only works out the macros that were never worked out.

entriesRouter.get("/macro-backfill", async (req, res) => {
  res.json(await macroBackfillStatus(req.userId!));
});

entriesRouter.post("/macro-backfill", async (req, res) => {
  // A batch is several model calls, so it is metered by the same ceiling as
  // the estimator itself. The client asks again for the next batch, which
  // means a long backfill is paced by the limiter rather than around it.
  const verdict = consumeAll(`ai:${req.userId!}`, [AI_BURST, AI_DAILY]);
  if (!verdict.allowed) {
    res.status(429)
      .set("Retry-After", String(verdict.retryAfterSec))
      .json({ error: "Filling these in takes a moment — give it a minute and carry on." });
    return;
  }

  res.json(await runMacroBackfill(req.userId!));
});

entriesRouter.post("/:id/repeat", async (req, res) => {
  const id = Number(req.params.id);
  const existing = await prisma.entry.findUnique({ where: { id }, include: { matchWeek: true } });
  if (!existing || existing.matchWeek.userId !== req.userId) {
    res.status(404).json({ error: "Entry not found" });
    return;
  }

  const entryTimestamp = new Date();
  const weekStart = await getUserWeekStart(req.userId!);
  const matchWeek = await findOrCreateMatchWeek(entryTimestamp, config.TIMEZONE, req.userId!, weekStart);
  // A repeat of something you tagged keeps that tag; a repeat of something the
  // clock guessed gets a fresh guess for its new time, still marked a guess.
  const mealType = existing.mealTypeSet
    ? existing.mealType
    : inferMealType(getLocalParts(entryTimestamp, config.TIMEZONE).hour);

  const entry = await prisma.entry.create({
    data: {
      timestamp: entryTimestamp,
      rawInput: null,
      label: existing.label,
      kcal: existing.kcal,
      quantity: existing.quantity,
      unitLabel: existing.unitLabel,
      proteinG: existing.proteinG,
      carbsG: existing.carbsG,
      fibreG: existing.fibreG,
      sugarG: existing.sugarG,
      satFatG: existing.satFatG,
      saltG: existing.saltG,
      fatG: existing.fatG,
      imageUrl: existing.imageUrl,
      mealType,
      mealTypeSet: existing.mealTypeSet,
      // A repeat is only as trustworthy as what it copies, so it inherits
      // the original's provenance rather than claiming a fresh one.
      source: existing.source,
      matchWeekId: matchWeek.id,
    },
  });

  res.status(201).json(entry);
});

const repeatManySchema = z.object({
  ids: z.array(z.number().int().positive()).min(1).max(50),
});

/**
 * Repeats several entries at once, onto today.
 *
 * The single-entry version above is what a row's + button calls. A meal logged
 * as four rows collapses to one line in the diary, and repeating it a row at a
 * time meant opening the group and tapping + four times — for something the
 * user thinks of as one thing they ate.
 *
 * Scoped to the caller's own entries, so a list of ids can only ever repeat
 * their own food: an id belonging to someone else simply isn't found, and a
 * request naming nothing they own is a 404 rather than a silent no-op.
 */
entriesRouter.post("/repeat", async (req, res) => {
  const parsed = repeatManySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const existing = await prisma.entry.findMany({
    where: { id: { in: parsed.data.ids }, matchWeek: { userId: req.userId! } },
    orderBy: { timestamp: "asc" },
  });
  if (existing.length === 0) {
    res.status(404).json({ error: "None of those entries were found." });
    return;
  }

  const entryTimestamp = new Date();
  const weekStart = await getUserWeekStart(req.userId!);
  const matchWeek = await findOrCreateMatchWeek(entryTimestamp, config.TIMEZONE, req.userId!, weekStart);
  const inferred = inferMealType(getLocalParts(entryTimestamp, config.TIMEZONE).hour);

  // One group id for the whole repeat, so what was one line in the diary is
  // one line again rather than four loose rows. The name comes from the
  // originals where they agree on one, which is the case for anything that was
  // logged as a meal.
  const names = new Set(existing.map((entry) => entry.mealGroupName).filter(Boolean));
  const groupId = existing.length > 1 ? randomUUID() : null;
  const groupName = groupId && names.size === 1 ? [...names][0]! : null;

  const created = await prisma.$transaction(
    existing.map((entry) =>
      prisma.entry.create({
        data: {
          timestamp: entryTimestamp,
          rawInput: null,
          label: entry.label,
          kcal: entry.kcal,
          quantity: entry.quantity,
          unitLabel: entry.unitLabel,
          proteinG: entry.proteinG,
          carbsG: entry.carbsG,
          fatG: entry.fatG,
          fibreG: entry.fibreG,
          sugarG: entry.sugarG,
          satFatG: entry.satFatG,
          saltG: entry.saltG,
          imageUrl: entry.imageUrl,
          // Same rule as a single repeat: a tag you chose comes with it, a slot
          // the clock guessed gets a fresh guess for the new time.
          mealType: entry.mealTypeSet ? entry.mealType : inferred,
          mealTypeSet: entry.mealTypeSet,
          source: entry.source,
          mealGroupId: groupId,
          mealGroupName: groupName,
          matchWeekId: matchWeek.id,
        },
      }),
    ),
  );

  res.status(201).json(created);
});

const copyDaySchema = z.object({
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

/**
 * Duplicates every food entry from one calendar day onto another — the
 * "copy yesterday" shortcut. Each copy keeps its original time of day, so a
 * copied breakfast stays a breakfast and, on a rollover Monday, still lands
 * on the same side of the week boundary as the meal it came from.
 */
entriesRouter.post("/copy-day", async (req, res) => {
  const parsed = copyDaySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Pick a day to copy from and a day to copy to." });
    return;
  }
  const { from, to } = parsed.data;
  if (from === to) {
    res.status(400).json({ error: "Those are the same day." });
    return;
  }
  // Same rule as a weigh-in: this is a diary of what was eaten, so copying
  // onto a day that hasn't happened would put food in a week's totals before
  // anyone ate it.
  if (to > localDayKey(new Date(), config.TIMEZONE)) {
    res.status(400).json({ error: "Can't copy onto a day that hasn't happened yet." });
    return;
  }

  const weekStart = await getUserWeekStart(req.userId!);
  const weeks = await prisma.matchWeek.findMany({
    where: { userId: req.userId! },
    include: { entries: true },
  });

  const source = weeks
    .flatMap((week) => week.entries)
    .filter((entry) => localDayKey(entry.timestamp, config.TIMEZONE) === from)
    .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  if (source.length === 0) {
    res.status(404).json({ error: "Nothing was logged on that day." });
    return;
  }

  const [year, month, day] = to.split("-").map(Number) as [number, number, number];
  const created = [];
  for (const entry of source) {
    const local = getLocalParts(entry.timestamp, config.TIMEZONE);
    const timestamp = zonedTimeToUtc(year, month, day, local.hour, local.minute, config.TIMEZONE);
    const matchWeek = await findOrCreateMatchWeek(timestamp, config.TIMEZONE, req.userId!, weekStart);
    created.push(
      await prisma.entry.create({
        data: {
          timestamp,
          rawInput: null,
          label: entry.label,
          kcal: entry.kcal,
          quantity: entry.quantity,
          unitLabel: entry.unitLabel,
          proteinG: entry.proteinG,
          carbsG: entry.carbsG,
          fatG: entry.fatG,
          fibreG: entry.fibreG,
          sugarG: entry.sugarG,
          satFatG: entry.satFatG,
          saltG: entry.saltG,
          // The photo is left behind on purpose: it is a picture of a meal
          // eaten on the original day, and carrying it over would make the
          // copy claim to be evidence of something that didn't happen.
          imageUrl: null,
          mealType: entry.mealType,
          source: entry.source,
          matchWeekId: matchWeek.id,
        },
      }),
    );
  }

  res.status(201).json(created);
});

entriesRouter.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const existing = await prisma.entry.findUnique({ where: { id }, include: { matchWeek: true } });
    if (!existing || existing.matchWeek.userId !== req.userId) {
      res.status(404).json({ error: "Entry not found" });
      return;
    }
    await prisma.entry.delete({ where: { id } });
    // Photos used to outlive the row that referenced them, filling the volume
    // with files nothing could ever show again. A photo shared with another
    // entry (a repeat copies the URL) is kept.
    if (existing.imageUrl) {
      const stillUsed = await prisma.entry.count({ where: { imageUrl: existing.imageUrl } });
      if (stillUsed === 0) deleteUploadedImage(existing.imageUrl);
    }
    res.status(204).end();
  } catch {
    res.status(404).json({ error: "Entry not found" });
  }
});
