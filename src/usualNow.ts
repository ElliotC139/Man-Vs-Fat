import { normalizeLabel } from "./labelKey";
import { getLocalParts } from "./matchWeek";

/**
 * What somebody usually eats at about this time.
 *
 * "Most logged" is the wrong list at any given moment: porridge leads it, and
 * nobody opening the app at seven in the evening is after porridge. Counting
 * only what was logged within two hours of now turns the same history into
 * the two or three things they are most likely about to log.
 */

/** Hours either side of now that count as "about this time". */
const WINDOW_HOURS = 2;

/**
 * How far back to look, in entries, newest first. Around four months for a
 * heavy logger: long enough to know a habit, short enough to notice it change
 * — and each one costs a timezone conversion.
 */
const RECENT_ENTRIES = 600;

const clock = (date: Date, timeZone: string) => {
  const { hour, minute } = getLocalParts(date, timeZone);
  return hour + minute / 60;
};

/** `entries` newest first. Keys are normalized labels; absent means never. */
export function countUsualNow(
  entries: { label: string; timestamp: Date }[],
  now: Date,
  timeZone: string,
): Map<string, number> {
  const at = clock(now, timeZone);
  const counts = new Map<string, number>();
  for (const entry of entries.slice(0, RECENT_ENTRIES)) {
    const gap = Math.abs(clock(entry.timestamp, timeZone) - at);
    // 23:30 and 00:30 are an hour apart, not twenty-three.
    if (Math.min(gap, 24 - gap) > WINDOW_HOURS) continue;
    const key = normalizeLabel(entry.label);
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}
