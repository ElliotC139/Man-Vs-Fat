import crypto from "node:crypto";

/**
 * Links to a report Claude has just made.
 *
 * Claude can carry the file itself, but not every place Claude runs can hand
 * one over, and a link works in all of them. It opens without signing in, so
 * it is unguessable and gone in fifteen minutes. Held in memory because the
 * app is one machine (see rateLimit.ts): a deploy in those minutes costs
 * somebody asking again.
 */
const TTL_MS = 15 * 60 * 1000;
const MAX_HELD = 40;

interface Held { fileName: string; pdf: Buffer; expiresAt: number }
const held = new Map<string, Held>();

export function holdReport(fileName: string, pdf: Buffer, now = Date.now()): string {
  for (const [key, report] of held) if (report.expiresAt <= now) held.delete(key);
  // Oldest first, so a burst can't hold the machine's memory.
  while (held.size >= MAX_HELD) held.delete(held.keys().next().value!);
  const token = crypto.randomBytes(24).toString("base64url");
  held.set(token, { fileName, pdf, expiresAt: now + TTL_MS });
  return token;
}

export function heldReport(token: string, now = Date.now()): Held | null {
  const report = held.get(token);
  return report && report.expiresAt > now ? report : null;
}
