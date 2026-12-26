import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { config } from "../config";
import { requireAuth, sessionUserId } from "../auth";
import { consume, CONNECTOR_REGISTER } from "../rateLimit";
import {
  SCOPE, baseUrl, displayName, exchangeCode, findClient, isAllowedRedirect, isLoopback, issueCode,
  redirectMatches, refreshTokens, registerClient, resourceMatches, resourceUrl,
} from "../oauth";
import { authorizePage, messagePage } from "../oauthPages";

export const oauthRouter = Router();

// ── Where everything is ────────────────────────────────────────────────────
// Claude is given one address and finds the rest from these.

oauthRouter.get(["/.well-known/oauth-protected-resource", "/.well-known/oauth-protected-resource/mcp"], (_req, res) => {
  res.json({
    resource: resourceUrl(),
    authorization_servers: [baseUrl()],
    scopes_supported: [SCOPE],
    bearer_methods_supported: ["header"],
    resource_name: "QuicKcals",
  });
});

oauthRouter.get("/.well-known/oauth-authorization-server", (_req, res) => {
  const base = baseUrl();
  res.json({
    issuer: base,
    authorization_endpoint: `${base}/oauth/authorize`,
    token_endpoint: `${base}/oauth/token`,
    registration_endpoint: `${base}/oauth/register`,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    token_endpoint_auth_methods_supported: ["none"],
    code_challenge_methods_supported: ["S256"],
    scopes_supported: [SCOPE],
    authorization_response_iss_parameter_supported: true,
  });
});

// ── Introducing itself ─────────────────────────────────────────────────────

const registerSchema = z.object({
  client_name: z.string().trim().min(1).max(60).catch("Claude"),
  redirect_uris: z.array(z.string().max(300)).min(1).max(5),
});

oauthRouter.post("/oauth/register", async (req, res) => {
  const verdict = consume("connector-register", CONNECTOR_REGISTER);
  if (!verdict.allowed) {
    res.status(429).set("Retry-After", String(verdict.retryAfterSec)).json({ error: "temporarily_unavailable" });
    return;
  }
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success || !parsed.data.redirect_uris.every(isAllowedRedirect)) {
    res.status(400).json({
      error: "invalid_redirect_uri",
      error_description: "This connector can only be used from Claude.",
    });
    return;
  }
  const { client_name, redirect_uris } = parsed.data;
  const client = await registerClient(client_name, redirect_uris);
  res.status(201).set("Cache-Control", "no-store").json({
    client_id: client.id,
    client_id_issued_at: Math.floor(client.createdAt.getTime() / 1000),
    client_name,
    redirect_uris,
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    token_endpoint_auth_method: "none",
    scope: SCOPE,
  });
});

// ── Asking the person ──────────────────────────────────────────────────────

const one = (value: unknown): string | undefined => (typeof value === "string" ? value : undefined);

function html(res: Response, status: number, body: string): void {
  res.status(status).set("Cache-Control", "no-store").set("Referrer-Policy", "same-origin").type("html").send(body);
}

/**
 * Reads a request to connect. Null means the answer has been sent.
 *
 * The first two problems are told to the person and go nowhere: with a client
 * or an address that doesn't check out, there is nobody safe to send back to.
 */
async function readAuthorize(source: Record<string, unknown>, res: Response) {
  const client = await findClient(source.client_id);
  const redirectUri = one(source.redirect_uri);
  if (!client || !redirectUri || !redirectMatches(client.redirectUris, redirectUri)) {
    html(res, 400, messagePage(
      "That link has run out",
      "Go back to Claude and press Connect again. If it keeps happening, remove QuicKcals from Claude's connectors and add it afresh.",
    ));
    return null;
  }
  const state = one(source.state);
  const back = (params: Record<string, string>) => {
    const url = new URL(redirectUri);
    for (const [key, value] of Object.entries({ ...params, iss: baseUrl() })) url.searchParams.set(key, value);
    if (state !== undefined) url.searchParams.set("state", state);
    // Claude only tells the person it "couldn't finish", so say why here.
    if (params.error) console.warn(`[connector] sign-in refused: ${params.error}`);
    return url.toString();
  };
  const challenge = one(source.code_challenge);
  if (one(source.response_type) !== "code") {
    res.redirect(303, back({ error: "unsupported_response_type" }));
    return null;
  }
  if (!challenge || !/^[A-Za-z0-9_-]{43}$/.test(challenge) || source.code_challenge_method !== "S256") {
    res.redirect(303, back({ error: "invalid_request", error_description: "PKCE with S256 is required" }));
    return null;
  }
  if (!resourceMatches(source.resource)) {
    res.redirect(303, back({ error: "invalid_target" }));
    return null;
  }
  return { client, redirectUri, state, challenge, back };
}

oauthRouter.get("/oauth/authorize", async (req, res) => {
  const ask = await readAuthorize(req.query as Record<string, unknown>, res);
  if (!ask) return;
  const userId = await sessionUserId(req);
  const user = userId === null ? null : await prisma.user.findUnique({ where: { id: userId }, select: { username: true } });
  html(res, 200, authorizePage({
    username: user?.username ?? null,
    googleClientId: config.GOOGLE_SIGNIN_CLIENT_ID ?? null,
    name: displayName(ask.client.name, ask.redirectUri),
    onThisComputer: isLoopback(ask.redirectUri),
    returnHost: new URL(ask.redirectUri).host,
    fields: {
      client_id: ask.client.id,
      redirect_uri: ask.redirectUri,
      response_type: "code",
      code_challenge: ask.challenge,
      code_challenge_method: "S256",
      ...(ask.state === undefined ? {} : { state: ask.state }),
    },
  }));
});

/**
 * Whether this came from our own page.
 *
 * The session cookie is SameSite=Lax, so another site's form already arrives
 * signed out. This is the second lock on the one button that hands over a diary.
 */
function fromHere(req: Request): boolean {
  const site = req.headers["sec-fetch-site"];
  if (typeof site === "string") return site === "same-origin";
  const origin = req.headers.origin;
  return typeof origin === "string" && origin === new URL(baseUrl()).origin;
}

oauthRouter.post("/oauth/authorize", async (req, res) => {
  if (!fromHere(req)) {
    html(res, 403, messagePage("That didn't come from QuicKcals", "Go back to Claude and press Connect again."));
    return;
  }
  const body = (req.body ?? {}) as Record<string, unknown>;
  const ask = await readAuthorize(body, res);
  if (!ask) return;
  if (body.decision !== "allow") {
    res.redirect(303, ask.back({ error: "access_denied" }));
    return;
  }
  const userId = await sessionUserId(req);
  if (userId === null) {
    html(res, 401, messagePage("You've been signed out", "Go back to Claude and press Connect again to sign in."));
    return;
  }
  const code = await issueCode({
    clientId: ask.client.id, userId, redirectUri: ask.redirectUri, codeChallenge: ask.challenge,
  });
  res.redirect(303, ask.back({ code }));
});

// ── Handing over the tokens ────────────────────────────────────────────────

oauthRouter.post("/oauth/token", async (req, res) => {
  res.set("Cache-Control", "no-store");
  const body = (req.body ?? {}) as Record<string, unknown>;
  const clientId = one(body.client_id);
  const refuse = (error: string) => {
    console.warn(`[connector] ${body.grant_type === "refresh_token" ? "refresh" : "token"} refused: ${error}`);
    res.status(400).json({ error });
  };

  if (!clientId) return refuse("invalid_request");
  if (!resourceMatches(body.resource)) return refuse("invalid_target");

  if (body.grant_type === "authorization_code") {
    const code = one(body.code);
    const redirectUri = one(body.redirect_uri);
    const verifier = one(body.code_verifier);
    if (!code || !redirectUri || !verifier) return refuse("invalid_request");
    const tokens = await exchangeCode({ code, clientId, redirectUri, verifier });
    if (!tokens) return refuse("invalid_grant");
    res.json(tokens);
    return;
  }
  if (body.grant_type === "refresh_token") {
    const token = one(body.refresh_token);
    if (!token) return refuse("invalid_request");
    const tokens = await refreshTokens(token, clientId);
    if (!tokens) return refuse("invalid_grant");
    res.json(tokens);
    return;
  }
  return refuse("unsupported_grant_type");
});

// ── Settings ───────────────────────────────────────────────────────────────

export const connectionsRouter = Router();
connectionsRouter.use(requireAuth);

connectionsRouter.get("/", async (req, res) => {
  const connections = await prisma.claudeConnection.findMany({
    where: { userId: req.userId!, refreshExpiresAt: { gt: new Date() } },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, createdAt: true, lastUsedAt: true },
  });
  res.json({ url: resourceUrl(), connections });
});

connectionsRouter.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { count } = Number.isInteger(id)
    ? await prisma.claudeConnection.deleteMany({ where: { id, userId: req.userId! } })
    : { count: 0 };
  if (count === 0) {
    res.status(404).json({ error: "That connection has already gone." });
    return;
  }
  res.status(204).end();
});
