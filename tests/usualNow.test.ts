import { describe, expect, it } from "vitest";
import { countUsualNow } from "../src/usualNow";

const at = (iso: string, label: string) => ({ label, timestamp: new Date(iso) });

describe("countUsualNow", () => {
  it("counts what is eaten around this time and leaves out the rest of the day", () => {
    const counts = countUsualNow(
      [
        at("2026-12-20T19:10:00Z", "Curry"),
        at("2026-12-19T18:00:00Z", "curry"),
        at("2026-12-20T08:00:00Z", "Porridge"),
      ],
      new Date("2026-12-21T19:00:00Z"),
      "Europe/London",
    );
    expect(counts.get("curry")).toBe(2);
    expect(counts.has("porridge")).toBe(false);
  });

  it("reads the clock in the diary's timezone, through a clock change", () => {
    // 16:30Z in July is 17:30 in London, an hour and a half before 19:00.
    // Compared in UTC it would be two and a half, and missed.
    const counts = countUsualNow([at("2026-07-10T16:30:00Z", "Tea")], new Date("2026-12-10T19:00:00Z"), "Europe/London");
    expect(counts.get("tea")).toBe(1);
  });

  it("treats either side of midnight as close together", () => {
    const counts = countUsualNow([at("2026-12-20T23:30:00Z", "Toast")], new Date("2026-12-22T00:30:00Z"), "Europe/London");
    expect(counts.get("toast")).toBe(1);
  });
});
