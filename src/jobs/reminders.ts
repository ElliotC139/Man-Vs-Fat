import { config } from "../config";
import { prisma } from "../db";
import { getLocalParts, localDayKey } from "../matchWeek";
import { sendToUser } from "../push";
import { readMealReminders, slotsDueAt } from "../mealReminders";
import { readMealTagNames } from "../mealTags";
import { nudgeKind, RETURNING_AFTER_DAYS } from "../journey";

/** Longer than the last nudge anybody gets, so "nothing in here" is settled. */
const LOOK_BACK_MS = 40 * 24 * 60 * 60 * 1000;

/**
 * Days since somebody last logged. Someone who never has is counted from
 * signing up, so a new account that goes nowhere is left alone in time too.
 */
function daysQuiet(entries: { timestamp: Date }[], createdAt: Date | undefined, now: Date): number | null {
  const last = entries.reduce<Date | null>((max, e) => (max === null || e.timestamp > max ? e.timestamp : max), null);
  const since = last ?? createdAt;
  if (!since) return null;
  const at = (d: Date) => Date.parse(`${localDayKey(d, config.TIMEZONE)}T00:00:00Z`);
  const days = Math.round((at(now) - at(since)) / (24 * 60 * 60 * 1000));
  return last ? days : Math.max(1, days);
}

/**
 * The daily "you haven't logged anything today" nudge.
 *
 * Only fires for users who chose an hour (reminderHour is null by default —
 * see the schema), only in that hour, and only when there's genuinely
 * nothing logged. A reminder that arrives after you've already logged is the
 * fastest way to get an app's notifications switched off.
 */
export async function sendDueReminders(now = new Date()): Promise<number> {
  const localNow = getLocalParts(now, config.TIMEZONE);
  const users = await prisma.user.findMany({
    where: { reminderHour: localNow.hour },
    select: { id: true, createdAt: true },
  });
  if (users.length === 0) return 0;

  // Days are the user's local calendar days, not their match week: the nudge
  // is about today's logging habit, not the week's total.
  const windowStart = new Date(now.getTime() - LOOK_BACK_MS);

  let sent = 0;
  for (const user of users) {
    const recent = await prisma.entry.findMany({
      where: { matchWeek: { userId: user.id }, timestamp: { gte: windowStart } },
      select: { timestamp: true },
    });
    const kind = nudgeKind(daysQuiet(recent, user.createdAt, now));
    if (kind === null) continue;

    const delivered = await sendToUser(user.id, {
      ...(kind === "return"
        ? { title: "Your diary's still here", body: "Pick up from today. There's nothing to catch up on." }
        : { title: "Nothing logged today", body: "A few seconds now beats reconstructing the day tomorrow." }),
      tag: "daily-reminder",
    });
    if (delivered > 0) sent += 1;
  }
  return sent;
}

/**
 * The per-meal nudges.
 *
 * A narrower question than the daily one above: not "have you logged anything"
 * but "is there a lunch". Logging at the meal beats reconstructing the day from
 * memory at eleven at night, which is the actual failure mode this exists for.
 *
 * Same restraint as the daily nudge, for the same reason — a reminder that
 * arrives after you have already done the thing is the fastest way to get an
 * app's notifications switched off. A slot that already has an entry today
 * says nothing.
 */
export async function sendDueMealReminders(now = new Date()): Promise<number> {
  const localNow = getLocalParts(now, config.TIMEZONE);

  // Filtered in memory rather than in SQL: the hours live inside a JSON column
  // because SQLite has none of its own, and the set of users with any meal
  // reminder at all is small enough that reading it beats four more columns.
  const candidates = await prisma.user.findMany({
    where: { mealReminders: { not: null } },
    select: { id: true, mealReminders: true, mealTagNames: true, createdAt: true },
  });

  const today = localDayKey(now, config.TIMEZONE);
  const windowStart = new Date(now.getTime() - LOOK_BACK_MS);

  let sent = 0;
  for (const user of candidates) {
    const due = slotsDueAt(readMealReminders(user.mealReminders), localNow.hour);
    if (due.length === 0) continue;

    const recent = await prisma.entry.findMany({
      where: { matchWeek: { userId: user.id }, timestamp: { gte: windowStart } },
      select: { timestamp: true, mealType: true },
    });
    // Three meals a day of "not logged" to somebody who has stopped is the
    // quickest way to be switched off. The daily nudge does the inviting.
    const quiet = daysQuiet(recent, user.createdAt, now);
    if (quiet !== null && quiet >= RETURNING_AFTER_DAYS) continue;
    const loggedToday = recent.filter((e) => localDayKey(e.timestamp, config.TIMEZONE) === today);

    const names = readMealTagNames(user.mealTagNames);
    for (const slot of due) {
      // The clock's guess counts here as much as a chosen tag. The question is
      // whether anything that looks like lunch got logged, not whether the
      // user has ever been asked to categorise their diary.
      if (loggedToday.some((e) => e.mealType === slot)) continue;

      const name = names[slot];
      const delivered = await sendToUser(user.id, {
        title: `${name} not logged`,
        body: "Quicker now than from memory tonight.",
        // One tag per slot, so a lunch nudge replaces an earlier lunch nudge
        // rather than stacking up on the lock screen.
        tag: `meal-reminder-${slot}`,
      });
      if (delivered > 0) sent += 1;
    }
  }
  return sent;
}
