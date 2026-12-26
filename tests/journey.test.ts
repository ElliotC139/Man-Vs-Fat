import { describe, expect, it } from "vitest";
import { buildJourney, isLightDay, milestoneFor, nudgeKind } from "../src/journey";

const base = { today: "2026-12-26", weighIns: [], kcalByDay: new Map<string, number>(), reference: 2200, goalWeightKg: null };
const days = (entries: [string, number][]) => new Map(entries);

describe("buildJourney", () => {
  it("has nothing to say about somebody new, and doesn't call it a return", () => {
    expect(buildJourney(base)).toMatchObject({
      weight: null, daysSinceLog: null, returning: false, weighInDue: false, balance: null, daysLoggedEver: 0,
    });
  });

  it("keeps the whole distance after weeks away", () => {
    const journey = buildJourney({
      ...base,
      goalWeightKg: 120,
      weighIns: [{ date: "2026-06-22", weightKg: 129.6 }, { date: "2026-11-16", weightKg: 123.4 }],
      kcalByDay: days([["2026-12-13", 2277], ["2026-12-14", 843]]),
    });
    expect(journey.weight).toMatchObject({ lostKg: 6.2, startDate: "2026-06-22" });
    expect(journey.weight!.toGoal).toBeCloseTo(6.2 / 9.6, 3);
    expect(journey).toMatchObject({ daysSinceLog: 12, returning: true, weighInDue: true, daysLogged7: 0, daysLogged28: 2 });
  });

  it("counts a missed day as one missed day", () => {
    const journey = buildJourney({
      ...base,
      kcalByDay: days([["2026-12-20", 1], ["2026-12-21", 1], ["2026-12-23", 1], ["2026-12-26", 1]]),
    });
    expect(journey.lastWeek.map((d) => d.logged)).toEqual([true, true, false, true, false, false, true]);
    expect(journey.daysLogged7).toBe(4);
    expect(journey.returning).toBe(false);
  });

  it("weighs a big day against the week it is in", () => {
    const kcalByDay = days([
      ["2026-12-22", 1700], ["2026-12-23", 1600], ["2026-12-24", 1700], ["2026-12-25", 1800], ["2026-12-26", 3560],
    ]);
    expect(buildJourney({ ...base, kcalByDay }).balance).toEqual({ kcal: -640, days: 5 });
  });

  it("leaves out half-logged days, and today while it is still going", () => {
    const kcalByDay = days([
      ["2026-12-22", 2000], ["2026-12-23", 2000], ["2026-12-24", 2000], ["2026-12-25", 400], ["2026-12-26", 1500],
    ]);
    expect(buildJourney({ ...base, kcalByDay }).balance).toEqual({ kcal: -600, days: 3 });
  });

  it("has no share of the way to a goal above the start", () => {
    const weighIns = [{ date: "2026-12-20", weightKg: 60 }];
    expect(buildJourney({ ...base, weighIns, goalWeightKg: 65 }).weight!.toGoal).toBeNull();
  });
});

describe("milestoneFor", () => {
  it("marks each 2 kg once, however the weight wanders", () => {
    expect(milestoneFor([130, 129], 128)).toEqual({ kind: "kg", value: 2 });
    expect(milestoneFor([130, 128, 128.6], 127.9)).toBeNull();
    expect(milestoneFor([130], 125.9)).toEqual({ kind: "kg", value: 4 });
  });
  it("prefers the share of the start when both land together", () => {
    expect(milestoneFor([100, 96], 95)).toEqual({ kind: "percent", value: 5 });
  });
  it("says nothing on a first weigh-in or a gain", () => {
    expect(milestoneFor([], 90)).toBeNull();
    expect(milestoneFor([90], 92)).toBeNull();
  });
});

describe("isLightDay", () => {
  it("won't call very little a good day", () => {
    expect(isLightDay(999, 2200)).toBe(true);
    expect(isLightDay(1500, 2200)).toBe(false);
    expect(isLightDay(0, 2200)).toBe(false);
    expect(isLightDay(400, null)).toBe(false);
    // A long day on the move doesn't make a normal amount of food a light one.
    expect(isLightDay(1658, 2898)).toBe(false);
  });
});

describe("nudgeKind", () => {
  it("backs off, then stops", () => {
    const sent = Array.from({ length: 60 }, (_, i) => i).filter((d) => nudgeKind(d) !== null);
    expect(sent).toEqual([1, 2, 3, 4, 7, 14, 28]);
    expect(nudgeKind(3)).toBe("daily");
    expect(nudgeKind(4)).toBe("return");
    expect(nudgeKind(null)).toBe("daily");
  });
});
