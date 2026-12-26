/**
 * The long view: how far somebody has come, and whether they are still here.
 *
 * The day and the week both start again from nothing, which is the wrong thing
 * to be shown after six months of work and a fortnight off. This is what
 * doesn't reset.
 *
 * What it counts is chosen with some care. Days logged rather than days under
 * target, because turning up is the part a person controls and the part that
 * predicts the rest; a run that one birthday wipes out teaches people to stop
 * on the second day. And distances from the start as well as to the goal,
 * because only one of those is ever good news in the first month.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Quiet this long and the next visit is a return, not another day. */
export const RETURNING_AFTER_DAYS = 4;
/** A weekly weigh-in, which is as often as the scale says anything. */
export const WEIGH_IN_EVERY_DAYS = 7;
/** Below this share of what the day is measured against, it isn't a win. */
export const LIGHT_SHARE = 0.6;
/** And however much somebody burned, this much food is a day's food. */
const LIGHT_CEILING_KCAL = 1500;
/** Fewer days than this is not a week worth summing up. */
const MIN_BALANCE_DAYS = 3;

const STEP_KG = 2;
const STEP_PCT = 5;

const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);
const shift = (day: string, by: number) =>
  new Date(Date.parse(`${day}T00:00:00Z`) + by * DAY_MS).toISOString().slice(0, 10);
const round1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Too little to be called a good day.
 *
 * A day at 900 of 2,200 is either half written down or half eaten. Neither is
 * something to colour green, and an app that does is teaching that less is
 * always better.
 */
export function isLightDay(kcal: number, against: number | null): boolean {
  return against !== null && kcal > 0 && kcal < Math.min(against * LIGHT_SHARE, LIGHT_CEILING_KCAL);
}

export interface Milestone {
  /** "kg" for each 2 kg lost, "percent" for each 5% of the starting weight. */
  kind: "kg" | "percent";
  value: number;
}

/**
 * The best milestone a new weigh-in reaches for the first time, or null.
 *
 * Measured against the lowest weight before it, so a weight that wanders back
 * over a line and under it again is only congratulated once.
 */
export function milestoneFor(previousKg: number[], newKg: number): Milestone | null {
  const startKg = previousKg[0];
  if (startKg === undefined) return null;
  const before = startKg - Math.min(...previousKg);
  const now = startKg - newKg;
  // A hair of tolerance: 100 to 98 is 2 kg, whatever floating point says.
  const steps = (lost: number, size: number) => Math.max(0, Math.floor((lost + 1e-6) / size));

  const pctSize = (startKg * STEP_PCT) / 100;
  if (steps(now, pctSize) > steps(before, pctSize)) return { kind: "percent", value: steps(now, pctSize) * STEP_PCT };
  if (steps(now, STEP_KG) > steps(before, STEP_KG)) return { kind: "kg", value: steps(now, STEP_KG) * STEP_KG };
  return null;
}

export interface JourneyInput {
  today: string;
  /** Oldest first. */
  weighIns: { date: string; weightKg: number }[];
  /** Calories by local day, for every day with anything logged. */
  kcalByDay: Map<string, number>;
  /** The daily target, or an estimate where there isn't one. */
  reference: number | null;
  goalWeightKg: number | null;
}

export interface Journey {
  weight: {
    startKg: number;
    startDate: string;
    latestKg: number;
    latestDate: string;
    /** Positive is lost. */
    lostKg: number;
    /** Null without a goal below the start. 0 to 1. */
    toGoal: number | null;
  } | null;
  /** The last seven days, oldest first, today last. */
  lastWeek: { date: string; logged: boolean }[];
  daysLogged7: number;
  daysLogged28: number;
  daysLoggedEver: number;
  daysSinceLog: number | null;
  returning: boolean;
  weighInDue: boolean;
  /**
   * Eaten less what the days allowed, over the last seven. Negative is under.
   * Leaves out days too light to be whole, so it never flatters.
   */
  balance: { kcal: number; days: number } | null;
}

export function buildJourney(input: JourneyInput): Journey {
  const { today, weighIns, kcalByDay, reference, goalWeightKg } = input;
  const first = weighIns[0];
  const last = weighIns[weighIns.length - 1];
  const days = [...kcalByDay.keys()].filter((day) => day <= today).sort();
  const lastDay = days[days.length - 1];
  const daysSinceLog = lastDay ? daysBetween(lastDay, today) : null;
  const loggedWithin = (n: number) => days.filter((day) => day > shift(today, -n)).length;

  let balance: Journey["balance"] = null;
  if (reference !== null) {
    const week = days.filter((day) => day > shift(today, -7)).map((day) => ({ day, kcal: kcalByDay.get(day)! }));
    // Today only once it is over: until then it is still being eaten.
    const whole = week.filter(({ day, kcal }) => (day === today ? kcal > reference : !isLightDay(kcal, reference) && kcal > 0));
    if (whole.length >= MIN_BALANCE_DAYS) {
      balance = { kcal: Math.round(whole.reduce((sum, d) => sum + d.kcal - reference, 0)), days: whole.length };
    }
  }

  return {
    weight: first && last
      ? {
          startKg: first.weightKg,
          startDate: first.date,
          latestKg: last.weightKg,
          latestDate: last.date,
          lostKg: round1(first.weightKg - last.weightKg),
          toGoal: goalWeightKg !== null && goalWeightKg < first.weightKg
            ? Math.max(0, Math.min(1, (first.weightKg - last.weightKg) / (first.weightKg - goalWeightKg)))
            : null,
        }
      : null,
    lastWeek: Array.from({ length: 7 }, (_, i) => {
      const date = shift(today, i - 6);
      return { date, logged: kcalByDay.has(date) };
    }),
    daysLogged7: loggedWithin(7),
    daysLogged28: loggedWithin(28),
    daysLoggedEver: days.length,
    daysSinceLog,
    returning: daysSinceLog !== null && daysSinceLog >= RETURNING_AFTER_DAYS,
    // Only for somebody who weighs in at all. Nobody is asked to start here.
    weighInDue: last !== undefined && daysBetween(last.date, today) >= WEIGH_IN_EVERY_DAYS,
    balance,
  };
}

/**
 * Whether today is a day to nudge somebody, by how long they have been quiet.
 *
 * The same reminder every night for a month is not help, it is something to
 * switch off. Daily while it might just have slipped their mind, then a few
 * times further and further apart, then left alone.
 */
export function nudgeKind(daysQuiet: number | null): "daily" | "return" | null {
  if (daysQuiet === null) return "daily";
  if (daysQuiet >= 1 && daysQuiet < RETURNING_AFTER_DAYS) return "daily";
  return [4, 7, 14, 28].includes(daysQuiet) ? "return" : null;
}
