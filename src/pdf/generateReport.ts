import path from "node:path";
import PDFDocument from "pdfkit";
import type { Entry, MatchWeek } from "@prisma/client";
import { localDayKey, localTimeLabel } from "../matchWeek";
import type { WeekInsights } from "../insights";
import { buildWeekSummary, type ReportContext, type SummaryDay, type WeekSummary } from "./weekSummary";

/**
 * The weekly report.
 *
 * The first page is the app's slab, full size: one number, one sentence, and
 * the week as bars standing on the bottom edge of the paper. After that, plain
 * pages on one grid (a narrow column that says what this is, a wide one that
 * says it) and nothing in a box.
 *
 * It carries its own typefaces, the app's two, because a report set in
 * Helvetica looked like a different company had sent it. Both are under the
 * Open Font License; the files and licences are in ./fonts.
 */

const SLAB = "#0e3b23";
const CREAM = "#f6f3e9";
const SAGE = "#a9c6b4";
const MINT = "#62d68f";
const MINT_DIM = "#36885a";
const GOLD = "#ffc53d";
const PAPER = "#faf8f3";
const INK = "#141d17";
const MUTED = "#5f6b63";
const LINE = "#e4dfd4";
const GREEN = "#15803d";
const BRONZE = "#8a5603";

const FONT_DIR = path.join(process.cwd(), "src", "pdf", "fonts");
const FONTS = {
  display: "bricolage-grotesque-700.ttf",
  heading: "bricolage-grotesque-600.ttf",
  body: "plus-jakarta-sans-400.ttf",
  strong: "plus-jakarta-sans-600.ttf",
} as const;

const MARGIN = 48;
/** The narrow column, and where the wide one starts. */
const ASIDE = 142;
const MAIN_X = MARGIN + ASIDE + 18;
const PAGE_TOP = 58;
const PAGE_BOTTOM = 842 - 66;

type Doc = PDFKit.PDFDocument;
type FontName = keyof typeof FONTS;
interface TextOptions {
  font?: FontName;
  size: number;
  colour?: string;
  width?: number;
  align?: "left" | "right" | "center";
  tracking?: number;
  leading?: number;
}

/**
 * Text the typeface can actually draw.
 *
 * People name food how they like, in emoji and in Polish. An accent the font
 * lacks falls back to its plain letter and anything else is left out, rather
 * than printing the little empty box that says nobody checked.
 */
function printable(doc: Doc, text: string): string {
  const face = (doc as unknown as { _font: { font: { hasGlyphForCodePoint?: (c: number) => boolean } } })._font.font;
  const has = (ch: string) => face.hasGlyphForCodePoint?.(ch.codePointAt(0)!) ?? true;
  return [...text]
    .map((ch) => (has(ch) ? ch : [...ch.normalize("NFKD")].filter(has).join("")))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

/** Draws text at a point and returns the y underneath it. Never starts a page. */
function write(doc: Doc, text: string, x: number, y: number, o: TextOptions): number {
  doc.font(o.font ?? "body").fontSize(o.size).fillColor(o.colour ?? INK);
  const options = {
    width: o.width,
    align: o.align,
    characterSpacing: o.tracking ?? 0,
    lineGap: o.leading ?? 0,
    lineBreak: o.width !== undefined,
  };
  const clean = printable(doc, text);
  doc.text(clean, x, y, options);
  return y + (o.width === undefined ? doc.currentLineHeight(true) : doc.heightOfString(clean, options));
}

function widthOf(doc: Doc, text: string, font: FontName, size: number, tracking = 0): number {
  return doc.font(font).fontSize(size).widthOfString(text, { characterSpacing: tracking });
}

const num = (value: number): string => Math.round(value).toLocaleString("en-GB");

/** +0.4 / \u22121.2, with a real minus. */
function signed(value: number, digits = 0): string {
  const text = Math.abs(value).toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return value > 0 ? `+${text}` : value < 0 ? `\u2212${text}` : text;
}

/** 5\u00bd \u2014 a boundary Monday counts as half a day, here as in the app. */
function dayCount(days: number): string {
  const whole = Math.floor(days);
  const text = days - whole >= 0.5 ? `${whole === 0 ? "" : whole}\u00bd` : `${whole}`;
  return `${text} ${days === 1 ? "day" : "days"}`;
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "21 \u2013 28 December 2026", saying the month and year only as often as it must. */
function dateRange(week: MatchWeek, timeZone: string): string {
  const parts = (date: Date) => {
    const get = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone, ...options }).format(date);
    return { day: get({ day: "numeric" }), month: get({ month: "long" }), year: get({ year: "numeric" }) };
  };
  const from = parts(week.startsAt);
  const to = parts(new Date(week.endsAt.getTime() - 1000)); // the last instant inside the week
  const start = from.year !== to.year ? `${from.day} ${from.month} ${from.year}` : from.month !== to.month ? `${from.day} ${from.month}` : from.day;
  return `${start} \u2013 ${to.day} ${to.month} ${to.year}`;
}

const againstName = (s: WeekSummary): string =>
  s.usesMeasured ? "what you burned" : s.reference?.kind === "target" ? "your target" : "your estimated burn";

/** The week in a sentence or two. States what happened; the reader can do the judging. */
function verdict(s: WeekSummary): string {
  const sentences: string[] = [];
  if (s.balance !== null) sentences.push(`${num(Math.abs(s.balance))} kcal ${s.balance <= 0 ? "under" : "over"} ${againstName(s)}.`);
  const counts = [s.under ? `${plural(s.under, "day")} under` : "", s.over ? `${s.under ? s.over : plural(s.over, "day")} over` : ""].filter(Boolean);
  // Both Mondays are in here, so a full week can count eight. "Every day" is
  // what that means, and doesn't sit oddly beside "over 7 days".
  const clean = s.under > 1 && s.over === 0 && !s.days.some((day) => day.verdict === "light" || day.verdict === "none");
  if (clean) sentences.push("Every day under.");
  else if (counts.length > 0) sentences.push(`${counts.join(", ")}.`);
  return sentences.join(" ");
}

function wordmark(doc: Doc, x: number, y: number, size: number, ink: string, accent: string) {
  let at = x;
  for (const [text, colour] of [["Quic", ink], ["K", accent], ["cals", ink]] as const) {
    write(doc, text, at, y, { font: "display", size, colour, tracking: -0.3 });
    at += widthOf(doc, text, "display", size, -0.3);
  }
}

// \u2500\u2500 The cover \u2500\u2500

function drawCover(doc: Doc, week: MatchWeek, s: WeekSummary, context: ReportContext, timeZone: string) {
  const { width: pageW, height: pageH } = doc.page;
  const width = pageW - MARGIN * 2;
  doc.rect(-2, -2, pageW + 4, pageH + 4).fill(SLAB);

  wordmark(doc, MARGIN, 44, 17, CREAM, MINT);
  write(doc, "Weekly report", MARGIN, 48, { size: 10.5, colour: SAGE, width, align: "right" });

  write(doc, dateRange(week, timeZone), MARGIN, 128, { font: "heading", size: 23, colour: CREAM, tracking: -0.4 });

  if (s.totalKcal === 0) {
    const y = write(doc, "A quiet week.", MARGIN, 178, { font: "display", size: 74, colour: CREAM, tracking: -2.4, width, leading: -12 });
    write(
      doc,
      `Nothing was logged. The next one starts clean, with nothing to catch up on.${progressLine(context) ? ` ${progressLine(context)}` : ""}`,
      MARGIN, y + 20, { size: 14, colour: SAGE, width: 380, leading: 4 },
    );
    return;
  }

  // As big as the page allows, whatever the figure: a light week's four digits
  // and a heavy one's five both run margin to margin or near it.
  const total = num(s.totalKcal);
  let size = 176;
  while (size > 90 && widthOf(doc, total, "display", size, -size * 0.035) > width) size -= 2;
  write(doc, total, MARGIN - size * 0.035, 156, { font: "display", size, colour: CREAM, tracking: -size * 0.035 });

  let y = 156 + size * 1.13;
  y = write(doc, `kcal eaten, ${num(s.dailyAverage)} a day over ${dayCount(s.daysLogged)}`, MARGIN, y, { font: "strong", size: 14, colour: CREAM });
  const line = verdict(s);
  if (line) y = write(doc, line, MARGIN, y + 7, { size: 12.5, colour: SAGE, width: 420, leading: 3 });

  drawBars(doc, s, y + 62, pageH);
}

/** Bars standing on the bottom of the paper, a day each, with their name at their foot. */
function drawBars(doc: Doc, s: WeekSummary, top: number, bottom: number) {
  const width = doc.page.width - MARGIN * 2;
  const known = s.days.filter((day) => day.verdict !== "future");
  const peak = Math.max(1, ...s.days.map((d) => d.kcal), ...known.map((d) => d.against ?? 0));
  const height = bottom - top;
  const slot = width / s.days.length;
  const barW = slot - 7;
  const yFor = (kcal: number) => bottom - 46 - (kcal / peak) * (height - 46);
  const FILL: Record<SummaryDay["verdict"], string> = {
    under: MINT, over: GOLD, light: MINT_DIM, open: MINT_DIM, logged: MINT, none: SLAB, future: SLAB,
  };

  s.days.forEach((day, i) => {
    const x = MARGIN + i * slot + 3.5;
    const centre = { width: slot, align: "center" as const };
    const has = day.kcal > 0;
    if (has) {
      const y = yFor(day.kcal);
      const r = 8;
      doc
        .moveTo(x, bottom).lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y)
        .lineTo(x + barW - r, y).quadraticCurveTo(x + barW, y, x + barW, y + r).lineTo(x + barW, bottom)
        .closePath().fill(FILL[day.verdict]);
    }
    const mark = day.against !== null && day.verdict !== "future" ? yFor(day.against) : null;
    if (mark !== null) doc.moveTo(x - 2, mark).lineTo(x + barW + 2, mark).lineWidth(1.8).strokeColor(CREAM).stroke();

    if (has) {
      // Above the bar, or above the line where the two would collide.
      const barTop = yFor(day.kcal);
      const clash = mark !== null && mark < barTop && barTop - mark < 19;
      write(doc, num(day.kcal), x - 3.5, (clash ? mark : barTop) - 17, { font: "strong", size: 9.5, colour: CREAM, ...centre });
    }
    const onBar = has && day.verdict !== "light" && day.verdict !== "open";
    write(doc, day.weekday, x - 3.5, bottom - 38, { font: "strong", size: 11, colour: onBar ? SLAB : SAGE, ...centre });
    write(doc, String(day.dayOfMonth), x - 3.5, bottom - 24, { size: 9, colour: onBar ? SLAB : SAGE, ...centre });
  });

  if (known.some((d) => d.against !== null)) {
    const label = s.usesMeasured ? "What you burned" : s.reference?.kind === "target" ? `Your target, ${num(s.reference.kcal)}` : `Estimated burn, ${num(s.reference!.kcal)}`;
    const w = widthOf(doc, label, "body", 9);
    const x = doc.page.width - MARGIN - w;
    doc.moveTo(x - 22, top - 34).lineTo(x - 7, top - 34).lineWidth(1.8).strokeColor(CREAM).stroke();
    write(doc, label, x, top - 40, { size: 9, colour: SAGE });
  }
}

// \u2500\u2500 The pages after it \u2500\u2500

function newPage(doc: Doc) {
  doc.addPage();
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(PAPER);
}

function pageTitle(doc: Doc, text: string): number {
  return write(doc, text, MARGIN, PAGE_TOP, { font: "display", size: 38, tracking: -1.1 }) + 22;
}

const rule = (doc: Doc, y: number, x = MARGIN, colour = LINE) =>
  doc.moveTo(x, y).lineTo(doc.page.width - MARGIN, y).lineWidth(0.8).strokeColor(colour).stroke();

interface Figure { value: string; unit?: string; label: string; sub: string; colour?: string }

function progressLine(context: ReportContext): string | null {
  return context.progress && context.progress.lostKg > 0
    ? `You're ${context.progress.lostKg.toFixed(1)} kg down since ${context.progress.since}.`
    : null;
}

function figures(s: WeekSummary, context: ReportContext): Figure[] {
  const list: Figure[] = [{ value: num(s.dailyAverage), label: "A day, on average", sub: `kcal over ${dayCount(s.daysLogged)}` }];
  if (s.balance !== null) {
    list.push({
      value: num(Math.abs(s.balance)),
      label: s.balance <= 0 ? "Under" : "Over",
      sub: `kcal against ${againstName(s)}`,
      colour: s.balance <= 0 ? GREEN : BRONZE,
    });
  }
  if (s.weightChangeKg !== null) {
    list.push({
      value: signed(s.weightChangeKg, 1), unit: "kg", label: "On the scale this week",
      sub: `across ${plural(s.weighInCount, "weigh-in")}`, colour: s.weightChangeKg <= 0 ? GREEN : INK,
    });
  }
  if (context.progress && context.progress.lostKg > 0) {
    list.push({ value: context.progress.lostKg.toFixed(1), unit: "kg", label: "Down in all", sub: `since ${context.progress.since}`, colour: GREEN });
  }
  if (s.exercise.count > 0) {
    list.push({ value: num(s.exercise.kcal), label: "Moving", sub: `kcal over ${plural(s.exercise.count, "session")}` });
  }
  return list;
}

function drawFigures(doc: Doc, list: Figure[], y: number): number {
  const colW = (doc.page.width - MARGIN * 2) / 2;
  const rowH = 104;
  list.forEach((figure, i) => {
    const x = MARGIN + (i % 2) * colW;
    const top = y + Math.floor(i / 2) * rowH;
    if (i % 2 === 0) rule(doc, top);
    write(doc, figure.label, x, top + 13, { font: "strong", size: 10 });
    write(doc, figure.value, x - 1, top + 25, { font: "display", size: 44, colour: figure.colour, tracking: -1.5 });
    if (figure.unit) {
      write(doc, figure.unit, x + widthOf(doc, figure.value, "display", 44, -1.5) + 5, top + 50, { font: "heading", size: 17, colour: figure.colour });
    }
    write(doc, figure.sub, x, top + 78, { size: 9.5, colour: MUTED });
  });
  return y + Math.ceil(list.length / 2) * rowH + 8;
}

/** Where the calories came from: three shares, and one bar cut to match. */
function drawMacros(doc: Doc, s: WeekSummary, y: number): number {
  const parts = [
    { label: "Protein", grams: s.macros.protein, kcal: s.macros.protein * 4, colour: GREEN },
    { label: "Carbs", grams: s.macros.carbs, kcal: s.macros.carbs * 4, colour: GOLD },
    { label: "Fat", grams: s.macros.fat, kcal: s.macros.fat * 9, colour: SAGE },
  ];
  const total = parts.reduce((sum, part) => sum + part.kcal, 0);
  if (total <= 0) return y;
  const width = doc.page.width - MARGIN * 2;

  rule(doc, y);
  y = write(doc, "Where it came from", MARGIN, y + 14, { font: "heading", size: 17, tracking: -0.3 }) + 12;
  doc.save();
  doc.roundedRect(MARGIN, y, width, 18, 9).clip();
  let x = MARGIN;
  for (const part of parts) {
    const w = (part.kcal / total) * width;
    doc.rect(x, y, w, 18).fill(part.colour);
    if (x > MARGIN) doc.rect(x - 1, y, 2, 18).fill(PAPER);
    x += w;
  }
  doc.restore();
  parts.forEach((part, i) => {
    const px = MARGIN + (i * width) / 3;
    write(doc, `${Math.round((part.kcal / total) * 100)}%`, px, y + 27, { font: "display", size: 30, tracking: -1 });
    doc.circle(px + 3.5, y + 72, 3.5).fill(part.colour);
    write(doc, `${part.label}, ${num(part.grams)} g`, px + 13, y + 65.5, { size: 9.5, colour: MUTED });
  });
  return y + 98;
}

/** What each day was held against, and what the figures leave out. */
function footnote(s: WeekSummary): string {
  const ref = s.reference;
  const against = s.usesMeasured
    ? ref && s.days.some((day) => day.againstKind === "target" || day.againstKind === "estimate")
      ? `Each day is measured against what your tracker says you burned, and your ${num(ref.kcal)} kcal ${ref.kind === "target" ? "target" : "estimate"} where it has no figure.`
      : "Each day is measured against what your tracker says you burned."
    : ref?.kind === "target" ? `Each day is measured against your ${num(ref.kcal)} kcal daily target.`
    : ref?.kind === "estimate" ? `Each day is measured against an estimated ${num(ref.kcal)} kcal burn, from your height, weight, age and activity.`
    : "Set a daily target in Settings and each day here is measured against it.";
  const light = s.days.some((day) => day.verdict === "light") ? " Paler days were too light to judge." : "";
  const missing = s.unestimated > 0
    ? ` ${plural(s.unestimated, "entry", "entries")} couldn't be estimated and ${s.unestimated === 1 ? "isn't" : "aren't"} counted.`
    : "";
  return against + light + missing;
}

const REVIEW: { key: keyof WeekInsights; title: string }[] = [
  { key: "wentWell", title: "What went well" },
  { key: "noticed", title: "Worth noticing" },
  { key: "couldImprove", title: "What could be easier" },
  { key: "easyWins", title: "Easy wins next week" },
];

function drawReview(doc: Doc, insights: WeekInsights) {
  newPage(doc);
  let y = pageTitle(doc, "Looking back");
  const width = doc.page.width - MARGIN - MAIN_X;
  const style: TextOptions = { size: 11, width, leading: 3.5 };
  for (const section of REVIEW) {
    const items = insights[section.key];
    if (items.length === 0) continue;
    items.forEach((item, i) => {
      doc.font("body").fontSize(style.size);
      const h = doc.heightOfString(printable(doc, item), { width, lineGap: style.leading });
      if (y + h + 24 > PAGE_BOTTOM) {
        newPage(doc);
        y = PAGE_TOP;
      }
      if (i === 0) {
        rule(doc, y);
        write(doc, section.title, MARGIN, y + 13, { font: "heading", size: 15, tracking: -0.2, width: ASIDE });
      }
      y = write(doc, item, MAIN_X, y + (i === 0 ? 14 : 0), style) + 9;
    });
    y += 13;
  }
}

function drawDiary(doc: Doc, entries: Entry[], s: WeekSummary, timeZone: string) {
  const byDay = new Map<string, Entry[]>();
  for (const entry of entries) {
    const key = localDayKey(entry.timestamp, timeZone);
    byDay.set(key, [...(byDay.get(key) ?? []), entry]);
  }
  const verdictOf = new Map(s.days.map((day) => [day.date, day.verdict]));
  const weekday = new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "long" });
  const date = new Intl.DateTimeFormat("en-GB", { timeZone, day: "numeric", month: "long" });
  const right = doc.page.width - MARGIN;
  const kcalW = 62;
  const labelX = MAIN_X + 44;
  const labelW = right - labelX - kcalW - 8;

  newPage(doc);
  let y = pageTitle(doc, "Day by day");

  for (const [key, list] of [...byDay].sort(([a], [b]) => a.localeCompare(b))) {
    const at = list[0]!.timestamp;
    const total = list.reduce((sum, e) => sum + (e.kcal ?? 0), 0);
    const macros = list.reduce((m, e) => ({ p: m.p + (e.proteinG ?? 0), c: m.c + (e.carbsG ?? 0), f: m.f + (e.fatG ?? 0) }), { p: 0, c: 0, f: 0 });

    const head = (continued: boolean) => {
      rule(doc, y, MARGIN, INK);
      let ay = write(doc, weekday.format(at), MARGIN, y + 11, { font: "heading", size: 18, tracking: -0.4 });
      ay = write(doc, continued ? "continued" : date.format(at), MARGIN, ay, { size: 9.5, colour: MUTED });
      if (continued) return ay;
      ay = write(doc, num(total), MARGIN, ay + 9, {
        font: "display", size: 26, tracking: -0.8, colour: verdictOf.get(key) === "over" ? BRONZE : GREEN,
      });
      ay = write(doc, "kcal", MARGIN, ay - 3, { size: 9.5, colour: MUTED });
      if (macros.p + macros.c + macros.f >= 1) {
        ay = write(doc, `${num(macros.p)}g protein, ${num(macros.c)}g carbs, ${num(macros.f)}g fat`, MARGIN, ay + 6, {
          size: 8.5, colour: MUTED, width: ASIDE - 14, leading: 2,
        });
      }
      return ay;
    };

    // Room for the whole of the day's own column, or it starts a page.
    if (y + 118 > PAGE_BOTTOM) {
      newPage(doc);
      y = PAGE_TOP;
    }
    let asideBottom = head(false);
    let rowY = y + 14;
    list.forEach((entry, i) => {
      doc.font("body").fontSize(10.5);
      const label = printable(doc, entry.label) || "Food";
      const h = doc.heightOfString(label, { width: labelW, lineGap: 2 });
      if (rowY + h > PAGE_BOTTOM) {
        newPage(doc);
        y = PAGE_TOP;
        asideBottom = head(true);
        rowY = y + 14;
      } else if (i > 0) {
        rule(doc, rowY - 6.5, MAIN_X);
      }
      write(doc, localTimeLabel(entry.timestamp, timeZone), MAIN_X, rowY + 1, { size: 9, colour: MUTED });
      write(doc, label, labelX, rowY, { size: 10.5, width: labelW, leading: 2 });
      write(doc, entry.kcal === null ? "\u2013" : num(entry.kcal), right - kcalW, rowY, { font: "strong", size: 10.5, width: kcalW, align: "right" });
      rowY += h + 13;
    });
    y = Math.max(rowY, asideBottom) + 14;
  }
}

/** On every page but the cover, once the count is known. */
function drawFooters(doc: Doc, week: MatchWeek, timeZone: string) {
  const { count } = doc.bufferedPageRange();
  for (let i = 1; i < count; i += 1) {
    doc.switchToPage(i);
    const y = doc.page.height - 40;
    wordmark(doc, MARGIN, y - 2, 10.5, INK, GREEN);
    write(doc, `${dateRange(week, timeZone)}, page ${i + 1} of ${count}`, MARGIN, y, {
      size: 8.5, colour: MUTED, width: doc.page.width - MARGIN * 2, align: "right",
    });
  }
}

/** What a report knows when nothing else has been loaded: no target, no tracker, no weigh-ins. */
const EMPTY_CONTEXT: ReportContext = { reference: null, measuredBurn: {}, exercise: { count: 0, kcal: 0 }, weighIns: [] };

export async function generateMatchWeekReport(
  week: MatchWeek & { entries: Entry[] },
  timeZone: string,
  insights: WeekInsights | null = null,
  context: ReportContext = EMPTY_CONTEXT,
  now: Date = new Date(),
): Promise<Buffer> {
  // No margins: PDFKit starts a page of its own when text nears one, and every
  // break here is decided by the thing being drawn.
  const doc = new PDFDocument({
    size: "A4",
    bufferPages: true,
    margin: 0,
    info: { Title: `QuicKcals, ${dateRange(week, timeZone)}`, Author: "QuicKcals" },
  });
  for (const [name, file] of Object.entries(FONTS)) doc.registerFont(name, path.join(FONT_DIR, file));
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const finished = new Promise<Buffer>((resolve) => doc.on("end", () => resolve(Buffer.concat(chunks))));

  const entries = [...week.entries].sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  const summary = buildWeekSummary(week, entries, context, timeZone, now);
  drawCover(doc, week, summary, context, timeZone);

  if (entries.length > 0) {
    newPage(doc);
    let y = pageTitle(doc, "The week in numbers");
    y = drawFigures(doc, figures(summary, context), y);
    y = drawMacros(doc, summary, y);
    write(doc, footnote(summary), MARGIN, y + 10, { size: 9, colour: MUTED, width: 380, leading: 2.5 });
    if (insights) drawReview(doc, insights);
    drawDiary(doc, entries, summary, timeZone);
  }

  drawFooters(doc, week, timeZone);
  doc.end();
  return finished;
}
