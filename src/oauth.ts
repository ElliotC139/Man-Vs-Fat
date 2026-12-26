import crypto from "node:crypto";
import { prisma } from "./db";
import { config } from "./config";

/**
 * The part of the connector that decides who gets in.
 *
 * Claude reaches a diary the way any app does: it sends the person here, they
 * sign in to QuicKcals as they always would, and press Allow. Claude is handed
 * a token for that one diary and never sees a password.
 *
 * Only Claude can be sent back to. The standard this follows lets any caller
 * register itself with any return address, which on a server that accepted
 * them all would turn "Allow" into a way of posting a diary to a stranger. A
 * short list of addresses is most of the security here.
 */

export const SCOPE = "diary";
const HOSTED_CALLBACKS = new Set([
  "https://claude.ai/api/mcp/auth_callback",
  "https://claude.com/api/mcp/auth_callback",
]);
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

const CODE_TTL_MS = 5 * 60 * 1000;
const ACCESS_TTL_MS = 60 * 60 * 1000;
const REFRESH_TTL_MS = 90 * 24 * 60 * 60 * 1000;
// A refresh whose answer was lost on the way gets retried with the old token.
const REFRESH_RETRY_MS = 60 * 1000;

// Through URL, which lowercases the host: APP_BASE_URL may carry the brand's
// capitals, and Claude always sends the address back without them.
export const baseUrl = (): string => new URL(config.APP_BASE_URL).origin;
export const resourceUrl = (): string => `${baseUrl()}/mcp`;

export const hash = (value: string): string => crypto.createHash("sha256").update(value).digest("hex");
const secret = (prefix: string): string => `${prefix}_${crypto.randomBytes(32).toString("base64url")}`;

/** Something running on the person's own computer, such as Claude Code. */
export function isLoopback(uri: string): boolean {
  try {
    const url = new URL(uri);
    return url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname) && !url.username && !url.password && !url.hash;
  } catch {
    return false;
  }
}

export const isAllowedRedirect = (uri: string): boolean => HOSTED_CALLBACKS.has(uri) || isLoopback(uri);

/** Exact, except that a program on this computer picks a new port each time. */
export function redirectMatches(registered: string[], asked: string): boolean {
  if (!isAllowedRedirect(asked)) return false;
  if (registered.includes(asked)) return true;
  if (!isLoopback(asked)) return false;
  const portless = (uri: string) => {
    const url = new URL(uri);
    url.port = "";
    return url.toString();
  };
  return registered.some((uri) => isLoopback(uri) && portless(uri) === portless(asked));
}

/** Left out is fine; naming some other service's address is not. */
export function resourceMatches(resource: unknown): boolean {
  if (resource === undefined) return true;
  if (typeof resource !== "string" || !URL.canParse(resource)) return false;
  return new URL(resource).href.replace(/\/+$/, "") === resourceUrl();
}

export async function registerClient(name: string, redirectUris: string[]): Promise<{ id: string; createdAt: Date }> {
  await sweep();
  return prisma.oAuthClient.create({
    data: { id: secret("qkc"), name, redirectUris: JSON.stringify(redirectUris) },
  });
}

export async function findClient(id: unknown): Promise<{ id: string; name: string; redirectUris: string[] } | null> {
  if (typeof id !== "string") return null;
  const client = await prisma.oAuthClient.findUnique({ where: { id } });
  return client && { id: client.id, name: client.name, redirectUris: JSON.parse(client.redirectUris) as string[] };
}

export async function issueCode(data: {
  clientId: string;
  userId: number;
  redirectUri: string;
  codeChallenge: string;
}): Promise<string> {
  const code = secret("qkcode");
  await prisma.oAuthCode.create({
    data: { ...data, codeHash: hash(code), expiresAt: new Date(Date.now() + CODE_TTL_MS) },
  });
  return code;
}

export interface Tokens {
  access_token: string;
  token_type: "Bearer";
  expires_in: number;
  refresh_token: string;
  scope: string;
}

function mint() {
  const access = secret("qka");
  const refresh = secret("qkr");
  const now = Date.now();
  const tokens: Tokens = {
    access_token: access,
    token_type: "Bearer",
    expires_in: ACCESS_TTL_MS / 1000,
    refresh_token: refresh,
    scope: SCOPE,
  };
  return {
    tokens,
    row: {
      accessHash: hash(access),
      accessExpiresAt: new Date(now + ACCESS_TTL_MS),
      refreshHash: hash(refresh),
      refreshExpiresAt: new Date(now + REFRESH_TTL_MS),
      refreshedAt: new Date(now),
    },
  };
}

/** Swaps a code for tokens, or null for any reason it can't be. */
export async function exchangeCode(input: {
  code: string;
  clientId: string;
  redirectUri: string;
  verifier: string;
}): Promise<Tokens | null> {
  const codeHash = hash(input.code);
  const code = await prisma.oAuthCode.findUnique({ where: { codeHash } });
  // Spent on sight, right or wrong, and the count says whether this caller was
  // the one that spent it: two arriving together can't both win.
  const { count } = await prisma.oAuthCode.deleteMany({ where: { codeHash } });
  if (!code || count !== 1 || code.expiresAt < new Date()) return null;
  if (code.clientId !== input.clientId || code.redirectUri !== input.redirectUri) return null;
  const challenge = crypto.createHash("sha256").update(input.verifier).digest("base64url");
  if (challenge !== code.codeChallenge) return null;

  const client = await findClient(code.clientId);
  if (!client) return null;
  const { tokens, row } = mint();
  await prisma.claudeConnection.create({
    data: { ...row, userId: code.userId, clientId: client.id, name: displayName(client.name, code.redirectUri) },
  });
  return tokens;
}

export async function refreshTokens(refreshToken: string, clientId: string): Promise<Tokens | null> {
  const refreshHash = hash(refreshToken);
  const connection = await prisma.claudeConnection.findFirst({
    where: { clientId, OR: [{ refreshHash }, { previousRefreshHash: refreshHash }] },
  });
  if (!connection || connection.refreshExpiresAt < new Date()) return null;

  const replaced = connection.refreshHash !== refreshHash;
  if (replaced && Date.now() - connection.refreshedAt.getTime() > REFRESH_RETRY_MS) {
    // Two holders of one token. There is no telling which is Claude, so
    // neither keeps it, and connecting again takes one press.
    await prisma.claudeConnection.deleteMany({ where: { id: connection.id } });
    return null;
  }

  const { tokens, row } = mint();
  const { count } = await prisma.claudeConnection.updateMany({
    where: { id: connection.id, refreshHash: connection.refreshHash },
    data: { ...row, previousRefreshHash: connection.refreshHash },
  });
  return count === 1 ? tokens : null;
}

/** Whose diary this token opens, or null. */
export async function connectionForToken(token: string): Promise<{ id: number; userId: number } | null> {
  const found = await prisma.claudeConnection.findUnique({ where: { accessHash: hash(token) } });
  if (!found || found.accessExpiresAt < new Date()) return null;
  // "Last used" is for a person reading a list, not a log: minutes will do.
  if (!found.lastUsedAt || Date.now() - found.lastUsedAt.getTime() > 5 * 60 * 1000) {
    await prisma.claudeConnection.updateMany({ where: { id: found.id }, data: { lastUsedAt: new Date() } });
  }
  return { id: found.id, userId: found.userId };
}

/** A caller's own name for itself is only believed when it is on this computer. */
export const displayName = (name: string, redirectUri: string): string =>
  isLoopback(redirectUri) ? `${name} on a computer` : "Claude";

/** Clears what has lapsed. Run as clients register, the only time it can grow. */
async function sweep(): Promise<void> {
  const now = new Date();
  await prisma.oAuthCode.deleteMany({ where: { expiresAt: { lt: now } } });
  await prisma.claudeConnection.deleteMany({ where: { refreshExpiresAt: { lt: now } } });
  const inUse = await prisma.claudeConnection.findMany({ select: { clientId: true }, distinct: ["clientId"] });
  await prisma.oAuthClient.deleteMany({
    where: {
      createdAt: { lt: new Date(now.getTime() - 24 * 60 * 60 * 1000) },
      id: { notIn: inUse.map((row) => row.clientId) },
    },
  });
}
