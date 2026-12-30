import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ToolAnnotations } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { prisma } from "./db";
import { config } from "./config";
import { ApiError, callOwnApi, fetchOwnFile } from "./lib/callOwnApi";
import { holdReport } from "./lib/reportLinks";
import { resourceUrl } from "./oauth";
import { bufferMultiplier, resolveBuffer } from "./kcalBuffer";
import { localDayKey } from "./matchWeek";
import { MEAL_TYPES } from "./mealType";
import { recordError } from "./errorLog";
import type { MacroTargetSet } from "./macros";
import type { NutrientTargetSet } from "./nutrients";
import { MIN_TARGET_KCAL } from "./targetReview";

/**
 * What Claude can do with a diary.
 *
 * Claude works out the calories itself, in the conversation, where the person
 * can see and argue with them. So logging here calls no model, costs nothing
 * from anyone's allowance, and writes no figure that wasn't shown first. The
 * one call made is the PDF's written review, once a week as in the app.
 */

const INSTRUCTIONS = `QuicKcals is a food diary. This connection reads and writes one person's own diary.

Logging food: look for it with find_food first, because a figure from their own diary or a published label beats an estimate. Otherwise estimate it yourself. Say what you're logging and the figures, and log what they told you they ate, not what they are only thinking about. If they asked you to log it, that is the go-ahead; don't ask again unless something important is unclear.
Repeat back the figures the tool returns, which can be higher than the ones you sent: see log_food.
Dates are the person's local days, YYYY-MM-DD. Leave the date out for today. Weights are in kilograms, energy in kcal.
Report what the diary shows plainly. A day over target is a result, not a failure.
Targets are theirs to set. Change one only when they ask for that change, and never suggest a lower one because of a big day.`;

const text = (value: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(value) }] });

/** An answer that comes with a file, not only words. */
class WithFile {
  readonly result;
  constructor(about: Record<string, unknown>, uri: string, file: Buffer) {
    this.result = {
      content: [
        ...text(about).content,
        { type: "resource" as const, resource: { uri, mimeType: "application/pdf", blob: file.toString("base64") } },
      ],
    };
  }
}
const today = () => localDayKey(new Date(), config.TIMEZONE);

const dateArg = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((d) => {
    const at = new Date(`${d}T00:00:00Z`);
    return !Number.isNaN(at.getTime()) && at.toISOString().startsWith(d);
  }, "That isn't a real date")
  .optional()
  .describe("Local day, YYYY-MM-DD. Leave out for today.");
const grams = z.number().min(0).max(1000).optional();

interface Row {
  id: number; label: string; kcal: number | null; quantity: number; unitLabel: string | null; mealType: string | null;
  timestamp: string; proteinG: number | null; carbsG: number | null; fatG: number | null;
}
interface ExerciseRow { id: number; description: string; kcalBurned: number | null; timestamp: string }

const time = new Intl.DateTimeFormat("en-GB", { timeZone: config.TIMEZONE, hour: "2-digit", minute: "2-digit" });
const day = (iso: string) => localDayKey(new Date(iso), config.TIMEZONE);
const foodRow = (e: Row) => ({
  id: e.id, food: e.label, kcal: e.kcal,
  ...(e.quantity !== 1 || e.unitLabel ? { amount: `${e.quantity}${e.unitLabel ? ` ${e.unitLabel}` : ""}` } : {}),
  meal: e.mealType, date: day(e.timestamp), time: time.format(new Date(e.timestamp)),
  protein_g: e.proteinG, carbs_g: e.carbsG, fat_g: e.fatG,
});

/** The part of the profile that is about targets. The rest, the email included, stays here. */
interface Profile {
  dailyCalorieTarget: number | null; goalWeightKg: number | null; weeklyGoalKg: number | null;
  macroMode: string | null; macroTargets: { targets: MacroTargetSet } | null;
  proteinPct: number | null; carbsPct: number | null; fatPct: number | null;
  carbMode: string; nutrientTargets: NutrientTargetSet;
}
const AIMS = { at_least: "min", at_most: "max", about: "eq" } as const;
const aimName = { min: "at_least", max: "at_most", eq: "about" } as const;
const aimed = (t: { grams: number; op: keyof typeof aimName } | null | undefined) => (t ? { grams: t.grams, aim: aimName[t.op] } : null);
const targetsOf = (p: Profile) => {
  const macros = p.macroTargets?.targets;
  return {
    daily_kcal: p.dailyCalorieTarget, goal_weight_kg: p.goalWeightKg, lose_kg_per_week: p.weeklyGoalKg,
    protein: aimed(macros?.protein), carbs: aimed(macros?.carbs), fat: aimed(macros?.fat),
    ...(p.macroMode === "percent" ? { macro_percent: { protein: p.proteinPct, carbs: p.carbsPct, fat: p.fatPct } } : {}),
    ...(p.carbMode === "net" ? { carbs_count_as: "net, so fibre is taken off" } : {}),
    fibre: aimed(p.nutrientTargets.fibre), sugar: aimed(p.nutrientTargets.sugar),
    saturated_fat: aimed(p.nutrientTargets.satFat), salt: aimed(p.nutrientTargets.salt),
  };
};
const gramTarget = (max: number, whole = true) => z.object({
  grams: whole ? z.number().int().min(1).max(max) : z.number().min(0.1).max(max),
  aim: z.enum(["at_least", "at_most", "about"]).optional().describe("Leave out to keep how it is read now"),
}).nullable().optional();
const percent = z.number().int().min(0).max(100);
const exerciseRow = (e: ExerciseRow) => ({
  id: e.id, exercise: e.description, kcal_burned: e.kcalBurned, date: day(e.timestamp), time: time.format(new Date(e.timestamp)),
});

export function buildMcpServer(userId: number): McpServer {
  const server = new McpServer({ name: "QuicKcals", version: "1.0.0" }, { instructions: INSTRUCTIONS });
  const api = <T = any>(method: string, path: string, body?: unknown) => callOwnApi<T>(userId, method, path, body);

  /**
   * One tool, its arguments typed from its own schema.
   *
   * The SDK's signature works the types out through every version of zod it
   * supports, which took the type check from seconds to minutes. The same
   * promise is made here directly, and the SDK still does the checking.
   *
   * A refusal is an answer Claude can act on; anything else is ours to fix.
   */
  const tool = <S extends z.ZodRawShape>(
    name: string,
    about: { title: string; description: string; inputSchema: S; annotations: ToolAnnotations },
    work: (args: z.infer<z.ZodObject<S>>) => Promise<unknown>,
  ) => {
    (server.registerTool as (name: string, about: unknown, run: unknown) => unknown).call(
      server, name, about,
      async (args: z.infer<z.ZodObject<S>>) => {
        try {
          const answer = await work(args);
          return answer instanceof WithFile ? answer.result : text(answer);
        } catch (error) {
          const known = error instanceof ApiError && error.status < 500;
          if (!known) void recordError(`connector ${name}`, error, userId);
          const message = known ? error.message : "QuicKcals couldn't do that just now. Look at the diary before trying again, in case it went through.";
          return { ...text({ error: message }), isError: true };
        }
      },
    );
  };
  const notFuture = (date: string | undefined) => {
    if (date && date > today()) throw new ApiError(400, "That day hasn't happened yet.");
  };

  const reads = { readOnlyHint: true, openWorldHint: false };
  const adds = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
  const changes = { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false };

  tool("get_day", {
    title: "See a day",
    description: "One day of the diary: calories eaten against the target and the burn, macros, water, and every food and exercise logged, with the ids needed to change them.",
    inputSchema: { date: dateArg },
    annotations: reads,
  }, async ({ date }) => {
    notFuture(date);
    const d = await api("GET", `/api/stats/today${date ? `?date=${date}` : ""}`);
    return {
      date: d.date, is_today: d.isToday,
      kcal_eaten: d.kcal.eaten, kcal_target: d.kcal.target, kcal_left_of_target: d.kcal.remaining,
      kcal_burned: d.kcal.burn.kcal, burn_is: d.kcal.burn.caption,
      foods_without_a_figure: d.kcal.pendingEntries, usual_kcal_per_day: d.kcal.trailingAverage,
      macros_eaten_g: d.macros.eaten, macro_targets: d.macros.targets?.targets ?? null,
      water_ml: d.waterMl, note: d.note,
      ...(d.whoop.connected
        ? { recovery_percent: d.whoop.recoveryScore, sleep_minutes: d.whoop.sleepMinutes }
        : {}),
      foods: d.entries.map(foodRow), exercise: d.exercises.map(exerciseRow),
    };
  });

  tool("get_week", {
    title: "See a week",
    description: "Calories and macros for each day of a week, with the week's total and daily average. Weeks start on the day and time the person chose, so one can touch eight calendar days.",
    inputSchema: { weeks_ago: z.number().int().min(0).max(520).default(0).describe("0 is this week, 1 is last week") },
    annotations: reads,
  }, async ({ weeks_ago }) => {
    const w = await api("GET", `/api/match-weeks/current?weeksAgo=${weeks_ago}`);
    const burn = new Map<string, any>((w.whoop?.dailyBurn ?? []).map((b: any) => [b.date, b]));
    return {
      week: w.rangeLabel, kcal_total: w.totalKcal, days_logged: w.daysLogged, kcal_daily_average: w.dailyAverage,
      exercise_kcal: w.exerciseTotalKcal, foods_without_a_figure: w.pendingEstimates,
      days: w.dailyTotals.map((d: any) => {
        const b = burn.get(d.date);
        return {
          date: d.date, day: d.label, kcal: d.kcal, protein_g: d.macros.protein, carbs_g: d.macros.carbs, fat_g: d.macros.fat,
          ...(b && !b.future && b.kcalWeighted != null ? { kcal_burned: b.kcalWeighted } : {}),
        };
      }),
      exercise: w.exercises.map(exerciseRow),
    };
  });

  tool("export_week_pdf", {
    title: "Export a week as a PDF",
    description: "The weekly report as a PDF: the week at a glance, the written review and the full diary. "
      + "Returns the file and a link to download it. The link works without signing in and lasts 15 minutes, so give it only to the person asking, and attach the file itself to anything read later, such as an email. "
      + "A week that has only just ended is weeks_ago 1. It can take up to a minute.",
    inputSchema: { weeks_ago: z.number().int().min(0).max(520).default(0).describe("0 is this week so far, 1 is the last full week") },
    annotations: reads,
  }, async ({ weeks_ago }) => {
    // Longer than the rest: the first export of a week writes its review.
    const [week, pdf] = await Promise.all([
      api("GET", `/api/match-weeks/current?weeksAgo=${weeks_ago}`),
      fetchOwnFile(userId, `/api/match-weeks/current/report.pdf?weeksAgo=${weeks_ago}`, 100_000),
    ]);
    const fileName = `QuicKcals-${localDayKey(new Date(week.startsAt), config.TIMEZONE)}.pdf`;
    const link = `${resourceUrl()}/report/${holdReport(fileName, pdf)}`;
    return new WithFile({
      week: week.rangeLabel, file_name: fileName, download_link: link, link_lasts_minutes: 15,
      kcal_total: week.totalKcal, days_logged: week.daysLogged, kcal_daily_average: week.dailyAverage,
      ...(week.totalKcal === 0 ? { note: "Nothing was logged that week, so the report is mostly empty." } : {}),
    }, link, pdf);
  });

  tool("get_progress", {
    title: "See progress",
    description: "Weight history, the current rate of change, average intake and burn, and how the goal is going.",
    inputSchema: { days: z.number().int().min(7).max(3650).default(90).describe("How far back to list weigh-ins") },
    annotations: reads,
  }, async ({ days }) => {
    const [summary, all] = await Promise.all([
      api("GET", "/api/stats/summary"),
      api<{ date: string; weightKg: number }[]>("GET", "/api/weigh-ins"),
    ]);
    const since = localDayKey(new Date(Date.now() - days * 86_400_000), config.TIMEZONE);
    return {
      weight: summary.weightTrend, pace: summary.weightPace, goal: summary.goalProjection, averages: summary.averages,
      weigh_ins: all.filter((w) => w.date >= since).map((w) => ({ date: w.date, kg: w.weightKg })),
    };
  });

  tool("find_food", {
    title: "Find a food",
    description: "Look up a food's calories and macros, in what this person has logged before and in food databases. Use it before estimating. Check each result's basis: some are per 100 g and some per serving.",
    inputSchema: { query: z.string().trim().min(2).max(100) },
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async ({ query }) => {
    const found = await api("GET", `/api/food-search?limit=12&q=${encodeURIComponent(query)}`);
    return { results: found.results };
  });

  tool("log_food", {
    title: "Log food",
    description: "Add food to the diary, one item per food. kcal and macros are for the whole amount eaten, not per unit. "
      + "Set guessed to true when the amount was described loosely (\"a bowl of pasta\") and you estimated it: QuicKcals then adds the person's own allowance for under-reporting, as it does to its own estimates. "
      + "Leave it false for a weighed or counted amount, a label, a menu figure, or a figure from find_food. Don't add an allowance yourself.",
    inputSchema: {
      items: z.array(z.object({
        food: z.string().trim().min(1).max(200),
        kcal: z.number().min(0).max(20000),
        guessed: z.boolean(),
        protein_g: grams, carbs_g: grams, fat_g: grams, fibre_g: grams, sugar_g: grams, saturated_fat_g: grams,
        salt_g: z.number().min(0).max(100).optional(),
        quantity: z.number().min(0.01).max(5000).optional().describe("How much, in the unit given. Defaults to 1."),
        unit: z.string().trim().max(20).optional().describe("e.g. g, ml, slice, bowl"),
      })).min(1).max(20),
      date: dateArg,
      meal: z.enum(MEAL_TYPES).optional().describe("Only if they said, or it isn't the meal the time of day suggests"),
    },
    annotations: adds,
  }, async ({ items, date, meal }) => {
    notFuture(date);
    const user = await prisma.user.findUnique({ where: { id: userId } });
    const buffer = resolveBuffer(user);
    const rows = items.map((item) => {
      const more = item.guessed ? bufferMultiplier(buffer) : 1;
      return {
        label: item.food, kcal: Math.min(20000, Math.round(item.kcal * more)),
        proteinG: item.protein_g, carbsG: item.carbs_g, fatG: item.fat_g, fibreG: item.fibre_g,
        sugarG: item.sugar_g, satFatG: item.saturated_fat_g, saltG: item.salt_g,
        quantity: item.quantity, unitLabel: item.unit || undefined,
      };
    });
    const created = await api<Row[]>("POST", "/api/entries/confirm", {
      items: rows,
      source: items.some((item) => item.guessed) ? "ai" : "manual",
      ...(date && date !== today() ? { date } : {}),
      ...(meal ? { mealType: meal } : {}),
    });
    const raised = rows.some((row, i) => row.kcal !== Math.round(items[i]!.kcal));
    return {
      logged: created.map(foodRow),
      ...(raised ? { allowance_added: "Guessed items include the person's usual allowance for under-reporting (Settings in QuicKcals)." } : {}),
    };
  });

  tool("change_food", {
    title: "Change a food entry",
    description: "Correct something already logged: its name, calories, macros, amount, meal or day. Get the id from get_day. Changing only the quantity rescales the calories and macros to match.",
    inputSchema: {
      id: z.number().int().positive(),
      food: z.string().trim().min(1).max(200).optional(),
      kcal: z.number().min(0).max(20000).optional(),
      protein_g: grams, carbs_g: grams, fat_g: grams,
      quantity: z.number().min(0.01).max(5000).optional(),
      meal: z.enum(MEAL_TYPES).optional(),
      date: dateArg.describe("Move it to this day, YYYY-MM-DD"),
    },
    annotations: changes,
  }, async (a) => {
    notFuture(a.date);
    return {
      changed: foodRow(await api<Row>("PATCH", `/api/entries/${a.id}`, {
        label: a.food, kcal: a.kcal === undefined ? undefined : Math.round(a.kcal),
        proteinG: a.protein_g, carbsG: a.carbs_g, fatG: a.fat_g, quantity: a.quantity, mealType: a.meal, date: a.date,
      })),
    };
  });

  tool("log_exercise", {
    title: "Log exercise",
    description: "Add exercise with the calories it burned. Workouts from a connected WHOOP arrive by themselves, so check get_day first or it will be counted twice.",
    inputSchema: {
      exercise: z.string().trim().min(1).max(200),
      kcal_burned: z.number().min(0).max(20000),
      date: dateArg,
    },
    annotations: adds,
  }, async ({ exercise, kcal_burned, date }) => {
    notFuture(date);
    return {
      logged: exerciseRow(await api<ExerciseRow>("POST", "/api/exercises", {
        text: exercise, kcalBurned: Math.round(kcal_burned), ...(date && date !== today() ? { date } : {}),
      })),
    };
  });

  tool("log_weight", {
    title: "Log a weight",
    description: "Record a weigh-in in kilograms (1 lb is 0.45359 kg, 1 stone is 6.35029 kg). There is one a day: this replaces that day's if it has one.",
    inputSchema: { weight_kg: z.number().min(30).max(700), date: dateArg },
    annotations: changes,
  }, async ({ weight_kg, date }) => {
    const saved = await api("POST", "/api/weigh-ins", { date: date ?? today(), weightKg: Math.round(weight_kg * 100) / 100 });
    return { date: saved.date, kg: saved.weightKg };
  });

  tool("log_water", {
    title: "Log water",
    description: "Add water to a day's total, in millilitres. A negative amount takes some off.",
    inputSchema: { ml: z.number().int().min(-5000).max(5000), date: dateArg },
    annotations: adds,
  }, async ({ ml, date }) => {
    notFuture(date);
    const saved = await api("POST", "/api/days/water", { deltaMl: ml, date });
    return { date: saved.date, total_ml: saved.ml };
  });

  tool("get_targets", {
    title: "See targets",
    description: "What the person is aiming for: daily calories, goal weight, weekly rate of loss, macros, fibre, sugar, saturated fat and salt. Null means not set.",
    inputSchema: {},
    annotations: reads,
  }, async () => targetsOf(await api<Profile>("GET", "/api/auth/me")));

  tool("change_targets", {
    title: "Change targets",
    description: "Set or clear what the person is aiming for. Only when they ask for it; send only what changes, and null to clear one. "
      + `Tell them what each figure was and what it is now. If they ask you to suggest a calorie target, work from get_progress and don't suggest under ${MIN_TARGET_KCAL}. `
      + "Changing one leaves the others alone: a new goal weight or weekly rate doesn't move the calories. "
      + "Protein, carbs and fat are set in grams, or all three as shares of the calorie target with macro_percent. One replaces the other.",
    inputSchema: {
      daily_kcal: z.number().int().min(800).max(8000).nullable().optional(),
      goal_weight_kg: z.number().min(30).max(700).nullable().optional(),
      lose_kg_per_week: z.number().min(0.1).max(1.5).nullable().optional(),
      protein: gramTarget(600), carbs: gramTarget(1200), fat: gramTarget(500),
      macro_percent: z.object({ protein: percent, carbs: percent, fat: percent }).optional().describe("Must add up to 100, and needs a calorie target"),
      macros_off: z.literal(true).optional().describe("Stop tracking protein, carbs and fat"),
      fibre: gramTarget(200), sugar: gramTarget(600), saturated_fat: gramTarget(300), salt: gramTarget(50, false),
    },
    annotations: changes,
  }, async (a) => {
    const now = await api<Profile>("GET", "/api/auth/me");
    const patch: Record<string, unknown> = {
      dailyCalorieTarget: a.daily_kcal, goalWeightKg: a.goal_weight_kg, weeklyGoalKg: a.lose_kg_per_week,
    };
    const set = (column: string, target: { grams: number; aim?: keyof typeof AIMS } | null | undefined) => {
      if (target === undefined) return;
      patch[`${column}TargetG`] = target?.grams ?? null;
      if (target?.aim) patch[`${column}Op`] = AIMS[target.aim];
    };
    set("fibre", a.fibre);
    set("sugar", a.sugar);
    set("satFat", a.saturated_fat);
    set("salt", a.salt);

    const macros = { protein: a.protein, carbs: a.carbs, fat: a.fat };
    const inGrams = Object.values(macros).some((m) => m !== undefined);
    if ([inGrams, a.macro_percent, a.macros_off].filter(Boolean).length > 1) {
      throw new ApiError(400, "Set macros in grams, as percentages, or off: one of the three.");
    }
    if (a.macros_off) patch.macroMode = null;
    else if (a.macro_percent) {
      const { protein, carbs, fat } = a.macro_percent;
      Object.assign(patch, { macroMode: "percent", proteinPct: protein, carbsPct: carbs, fatPct: fat });
    } else if (inGrams) {
      // Coming from percentages or from off, a gram figure nobody mentioned is
      // one left over from long ago, and it mustn't come back by itself.
      const fresh = now.macroMode !== "grams";
      let tracked = false;
      for (const key of ["protein", "carbs", "fat"] as const) {
        const target = macros[key];
        set(key, target === undefined && fresh ? null : target);
        if (target && fresh && !target.aim) patch[`${key}Op`] = "eq";
        tracked ||= Boolean(target) || (target === undefined && !fresh && Boolean(now.macroTargets?.targets[key]));
      }
      patch.macroMode = tracked ? "grams" : null;
    }
    if (Object.values(patch).every((value) => value === undefined)) throw new ApiError(400, "Say which target to change, and to what.");

    const saved = await api<Profile>("PATCH", "/api/auth/me", patch);
    return { before: targetsOf(now), now: targetsOf(saved) };
  });

  tool("delete_entry", {
    title: "Delete an entry",
    description: "Remove one food, exercise or weigh-in for good. Only when the person asks for that one to go.",
    inputSchema: {
      kind: z.enum(["food", "exercise", "weight"]),
      id: z.number().int().positive().optional().describe("For food and exercise, from get_day"),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("For weight, the day of the weigh-in"),
    },
    annotations: changes,
  }, async ({ kind, id, date }) => {
    if (kind === "weight") {
      if (!date) throw new ApiError(400, "Say which day's weigh-in to delete.");
      const all = await api<{ date: string }[]>("GET", "/api/weigh-ins");
      if (!all.some((w) => w.date === date)) throw new ApiError(404, "There's no weigh-in on that day.");
      await api("DELETE", `/api/weigh-ins/${date}`);
      return { deleted: { kind, date } };
    }
    if (!id) throw new ApiError(400, "Say which entry to delete, by id.");
    await api("DELETE", `/api/${kind === "food" ? "entries" : "exercises"}/${id}`);
    return { deleted: { kind, id } };
  });

  return server;
}
