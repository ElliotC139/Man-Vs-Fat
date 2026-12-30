import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { auth as authorize, type OAuthClientProvider } from "@modelcontextprotocol/sdk/client/auth.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

/**
 * The connector end to end: a real MCP client, over HTTP, against the real
 * migrations in a throwaway database. Mocks would prove the pieces agree with
 * the test; the thing worth proving is that Claude can get in, that nobody
 * else can, and that one person's token never opens another's diary.
 */
const CALLBACK = "https://claude.ai/api/mcp/auth_callback";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "connector-"));
let base = "";
let server: http.Server;
let prisma: typeof import("../src/db").prisma;
let auth: typeof import("../src/auth");
let alice = 0;
let bob = 0;

const freePort = () =>
  new Promise<number>((resolve) => {
    const probe = net.createServer().listen(0, "127.0.0.1", () => {
      const { port } = probe.address() as net.AddressInfo;
      probe.close(() => resolve(port));
    });
  });

beforeAll(async () => {
  const port = await freePort();
  base = `http://localhost:${port}`;
  Object.assign(process.env, {
    DATABASE_URL: `file:${path.join(dir, "test.db")}`,
    PORT: String(port),
    // As somebody typed it into the deployment's settings: with the brand's
    // capitals. Every client lowercases a host, so ours must too.
    APP_BASE_URL: `http://LocalHost:${port}/`,
    TIMEZONE: "Europe/London",
    ANTHROPIC_API_KEY: "unused",
  });
  execFileSync("npx", ["prisma", "migrate", "deploy"], { env: process.env, stdio: "pipe" });

  ({ prisma } = await import("../src/db"));
  auth = await import("../src/auth");
  const express = (await import("express")).default;
  const cookieParser = (await import("cookie-parser")).default;
  const { oauthRouter, connectionsRouter } = await import("../src/routes/oauth");
  const { mcpRouter } = await import("../src/routes/mcp");
  const { authRouter } = await import("../src/routes/auth");
  const { entriesRouter } = await import("../src/routes/entries");
  const { exercisesRouter } = await import("../src/routes/exercises");
  const { weighInsRouter } = await import("../src/routes/weighIns");
  const { daysRouter } = await import("../src/routes/days");
  const { statsRouter } = await import("../src/routes/stats");
  const { matchWeeksRouter } = await import("../src/routes/matchWeeks");
  const app = express();
  app.use(express.json(), express.urlencoded({ extended: true }), cookieParser());
  app.use("/api/auth", authRouter);
  app.use("/api/entries", entriesRouter);
  app.use("/api/exercises", exercisesRouter);
  app.use("/api/weigh-ins", weighInsRouter);
  app.use("/api/days", daysRouter);
  app.use("/api/stats", statsRouter);
  app.use("/api/match-weeks", matchWeeksRouter);
  app.use(oauthRouter);
  app.use("/mcp", mcpRouter);
  app.use("/api/connections", connectionsRouter);
  await new Promise<void>((resolve) => {
    server = app.listen(port, "127.0.0.1", resolve);
  });
  alice = (await prisma.user.create({ data: { username: "alice<b>", dailyCalorieTarget: 2000, kcalBufferPct: 10 } })).id;
  bob = (await prisma.user.create({ data: { username: "bob" } })).id;
}, 60_000);

afterAll(async () => {
  await new Promise((resolve) => server?.close(resolve));
  await prisma?.$disconnect();
  fs.rmSync(dir, { recursive: true, force: true });
});

const cookie = async (userId: number) => `session=${await auth.createSessionToken(userId)}`;
const form = (path: string, body: Record<string, string>, headers: Record<string, string> = {}) =>
  fetch(base + path, { method: "POST", redirect: "manual", headers, body: new URLSearchParams(body) });
const register = (redirect_uris: string[], client_name = "Claude") =>
  fetch(`${base}/oauth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_name, redirect_uris }),
  });

async function ask(redirect = CALLBACK, registered = [redirect]) {
  const { client_id } = (await (await register(registered)).json()) as { client_id: string };
  const verifier = crypto.randomBytes(32).toString("base64url");
  const fields = {
    client_id, redirect_uri: redirect, response_type: "code", state: "xyz", resource: `${base}/mcp`,
    code_challenge: crypto.createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256",
  };
  return { client_id, verifier, fields };
}

async function allow(userId: number, a: Awaited<ReturnType<typeof ask>>): Promise<URL> {
  const res = await form("/oauth/authorize", { ...a.fields, decision: "allow" }, {
    Cookie: await cookie(userId), "Sec-Fetch-Site": "same-origin",
  });
  expect(res.status).toBe(303);
  return new URL(res.headers.get("location")!);
}

const swap = (a: Awaited<ReturnType<typeof ask>>, code: string, over: Record<string, string> = {}) =>
  form("/oauth/token", {
    grant_type: "authorization_code", code, client_id: a.client_id,
    redirect_uri: a.fields.redirect_uri, code_verifier: a.verifier, ...over,
  });

async function connect(userId: number) {
  const a = await ask();
  const code = (await allow(userId, a)).searchParams.get("code")!;
  const tokens = (await (await swap(a, code)).json()) as { access_token: string; refresh_token: string };
  return { ...a, ...tokens, code };
}

async function client(token: string) {
  const c = new Client({ name: "test", version: "1" });
  await c.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp`), {
    requestInit: { headers: { Authorization: `Bearer ${token}` } },
  }));
  return {
    raw: c,
    call: async (name: string, args: Record<string, unknown> = {}) => {
      const result = (await c.callTool({ name, arguments: args })) as { isError?: boolean; content: { text: string }[] };
      let data: any = result.content[0]!.text;
      try { data = JSON.parse(data); } catch { /* the SDK's own wording */ }
      return { isError: Boolean(result.isError), data };
    },
  };
}

describe("getting in", () => {
  it("connects through the MCP SDK's own sign-in, start to finish", async () => {
    let info: any, tokens: any, verifier = "", sentTo: URL | undefined;
    const provider: OAuthClientProvider = {
      redirectUrl: CALLBACK,
      clientMetadata: { client_name: "Claude", redirect_uris: [CALLBACK], token_endpoint_auth_method: "none" },
      state: () => "xyz",
      clientInformation: () => info,
      saveClientInformation: (value) => { info = value; },
      tokens: () => tokens,
      saveTokens: (value) => { tokens = value; },
      redirectToAuthorization: (url) => { sentTo = url; },
      saveCodeVerifier: (value) => { verifier = value; },
      codeVerifier: () => verifier,
    };
    expect(await authorize(provider, { serverUrl: `${base}/mcp` })).toBe("REDIRECT");
    const res = await form("/oauth/authorize", { ...Object.fromEntries(sentTo!.searchParams), decision: "allow" }, {
      Cookie: await cookie(alice), "Sec-Fetch-Site": "same-origin",
    });
    const back = new URL(res.headers.get("location")!);
    expect(back.searchParams.get("error")).toBeNull();
    expect(await authorize(provider, {
      serverUrl: `${base}/mcp`, authorizationCode: back.searchParams.get("code")!,
    })).toBe("AUTHORIZED");
    expect((await (await client(tokens.access_token)).call("get_day")).isError).toBe(false);
  });

  it("points an unknown caller at the sign-in, and the sign-in at the rest", async () => {
    const res = await fetch(`${base}/mcp`, { method: "POST" });
    expect(res.status).toBe(401);
    const where = /resource_metadata="([^"]+)"/.exec(res.headers.get("www-authenticate")!)![1]!;
    const resource = (await (await fetch(where)).json()) as any;
    expect(resource.resource).toBe(`${base}/mcp`);
    const server = (await (await fetch(`${resource.authorization_servers[0]}/.well-known/oauth-authorization-server`)).json()) as any;
    expect(server.code_challenge_methods_supported).toEqual(["S256"]);
    expect(server.issuer).toBe(base);
  });

  it("only registers addresses that belong to Claude or this computer", async () => {
    for (const bad of [
      "https://evil.example/cb", "https://claude.ai.evil.example/api/mcp/auth_callback", "https://claude.ai/other",
      "http://claude.ai/api/mcp/auth_callback", "javascript:alert(1)", "http://localhost@evil.example/cb", "http://10.0.0.1/cb",
    ]) expect((await register([bad])).status, bad).toBe(400);
    expect((await register([CALLBACK, "https://evil.example/cb"])).status).toBe(400);
    expect((await register(["http://localhost/callback"])).status).toBe(201);
  });

  it("asks somebody signed out to sign in, and somebody signed in to agree", async () => {
    const a = await ask();
    const url = `${base}/oauth/authorize?${new URLSearchParams(a.fields)}`;
    expect(await (await fetch(url)).text()).toContain("Sign in to QuicKcals");
    const page = await (await fetch(url, { headers: { Cookie: await cookie(alice) } })).text();
    expect(page).toContain("Let Claude use your diary?");
    // A name somebody typed is text, not markup.
    expect(page).not.toContain("alice<b>");
  });

  it("sends nobody to an address that wasn't registered", async () => {
    const a = await ask();
    const res = await fetch(`${base}/oauth/authorize?${new URLSearchParams({ ...a.fields, redirect_uri: "https://evil.example/" })}`, { redirect: "manual" });
    expect(res.status).toBe(400);
    expect(res.headers.get("location")).toBeNull();
  });

  it("allows a program on this computer any port, and nothing else", async () => {
    const a = await ask("http://localhost:4123/callback", ["http://localhost/callback"]);
    expect((await allow(alice, a)).port).toBe("4123");
    const b = await ask("http://localhost:4123/other", ["http://localhost/callback"]);
    const res = await fetch(`${base}/oauth/authorize?${new URLSearchParams(b.fields)}`, { redirect: "manual" });
    expect(res.status).toBe(400);
  });

  it("needs the button pressed on our own page, by somebody signed in", async () => {
    const a = await ask();
    const body = { ...a.fields, decision: "allow" };
    const session = await cookie(alice);
    expect((await form("/oauth/authorize", body, { Cookie: session, "Sec-Fetch-Site": "cross-site" })).status).toBe(403);
    expect((await form("/oauth/authorize", body, { Cookie: session })).status).toBe(403);
    expect((await form("/oauth/authorize", body, { "Sec-Fetch-Site": "same-origin" })).status).toBe(401);
    const no = await form("/oauth/authorize", { ...a.fields, decision: "deny" }, { Cookie: session, "Sec-Fetch-Site": "same-origin" });
    const back = new URL(no.headers.get("location")!);
    expect(back.searchParams.get("error")).toBe("access_denied");
    expect(back.searchParams.get("state")).toBe("xyz");
  });

  it("swaps a code once, for the caller that asked", async () => {
    const a = await ask();
    const wrong = (await allow(alice, a)).searchParams.get("code")!;
    expect((await swap(a, wrong, { code_verifier: "x".repeat(43) })).status).toBe(400);
    // Spent by the wrong guess.
    expect((await swap(a, wrong)).status).toBe(400);
    const other = await ask();
    const code = (await allow(alice, a)).searchParams.get("code")!;
    expect((await swap(a, code, { client_id: other.client_id })).status).toBe(400);
    const good = (await allow(alice, a)).searchParams.get("code")!;
    expect((await swap(a, good)).status).toBe(200);
    expect(await (await swap(a, good)).json()).toEqual({ error: "invalid_grant" });
  });

  it("renews, and drops the connection when an old refresh token turns up later", async () => {
    const c = await connect(alice);
    const renew = (refresh_token: string) => form("/oauth/token", { grant_type: "refresh_token", refresh_token, client_id: c.client_id });
    const next = (await (await renew(c.refresh_token)).json()) as any;
    await expect(client(c.access_token)).rejects.toThrow();
    await client(next.access_token);
    // A retry straight away is a lost answer, not a thief.
    const retried = (await (await renew(c.refresh_token)).json()) as any;
    expect(retried.access_token).toBeTruthy();
    await prisma.claudeConnection.updateMany({ where: { userId: alice }, data: { refreshedAt: new Date(Date.now() - 120_000) } });
    expect((await renew(next.refresh_token)).status).toBe(400);
    await expect(client(retried.access_token)).rejects.toThrow();
  });

  it("stores no token anyone could use", async () => {
    const c = await connect(alice);
    const stored = JSON.stringify([await prisma.claudeConnection.findMany(), await prisma.oAuthCode.findMany()]);
    for (const value of [c.access_token, c.refresh_token, c.code]) expect(stored).not.toContain(value);
  });

  it("lets go: from Settings, and on signing out everywhere", async () => {
    const c = await connect(bob);
    const mine = { Cookie: await cookie(bob) };
    const { connections } = (await (await fetch(`${base}/api/connections`, { headers: mine })).json()) as any;
    expect(connections).toHaveLength(1);
    expect(connections[0].name).toBe("Claude");
    const url = `${base}/api/connections/${connections[0].id}`;
    expect((await fetch(url, { method: "DELETE", headers: { Cookie: await cookie(alice) } })).status).toBe(404);
    await client(c.access_token);
    expect((await fetch(url, { method: "DELETE", headers: mine })).status).toBe(204);
    await expect(client(c.access_token)).rejects.toThrow();

    const again = await connect(bob);
    await auth.revokeAllSessions(bob);
    await expect(client(again.access_token)).rejects.toThrow();
    await prisma.user.update({ where: { id: bob }, data: { sessionsValidFrom: null } });
  });
});

describe("using a diary", () => {
  it("logs, reads back, corrects and removes", async () => {
    const { raw, call } = await client((await connect(alice)).access_token);
    const { tools } = await raw.listTools();
    expect(tools.length).toBeGreaterThan(8);
    expect(tools.every((t) => t.annotations?.readOnlyHint !== undefined && t.title)).toBe(true);

    const { data } = await call("log_food", {
      items: [
        { food: "Bowl of pasta", kcal: 600, guessed: true },
        { food: "Protein bar", kcal: 200, guessed: false, protein_g: 20 },
      ],
    });
    // Her own 10% on the guess, and none on the label.
    expect(data.logged.map((f: any) => f.kcal)).toEqual([660, 200]);
    expect(data.allowance_added).toBeTruthy();

    await call("log_exercise", { exercise: "Run", kcal_burned: 300 });
    await call("log_water", { ml: 500 });
    expect((await call("log_weight", { weight_kg: 80.123 })).data.kg).toBe(80.12);

    const day = (await call("get_day")).data;
    expect(day).toMatchObject({ kcal_eaten: 860, kcal_target: 2000, kcal_left_of_target: 1140, water_ml: 500 });
    expect(day.exercise[0]).toMatchObject({ exercise: "Run", kcal_burned: 300 });

    const bar = data.logged[1].id;
    expect((await call("change_food", { id: bar, quantity: 2 })).data.changed).toMatchObject({ kcal: 400, protein_g: 40 });
    await call("delete_entry", { kind: "food", id: bar });
    await call("delete_entry", { kind: "exercise", id: day.exercise[0].id });
    expect((await call("get_day")).data).toMatchObject({ kcal_eaten: 660, exercise: [] });
    expect((await call("get_week")).data.kcal_total).toBe(660);
    expect((await call("get_progress")).data.weigh_ins).toHaveLength(1);
  });

  it("puts a past day's food on that day, and refuses one that hasn't come", async () => {
    const { call } = await client((await connect(alice)).access_token);
    const logged = await call("log_food", { date: "2026-01-05", meal: "lunch", items: [{ food: "Soup", kcal: 250, guessed: false }] });
    expect(logged.data.logged[0]).toMatchObject({ date: "2026-01-05", meal: "lunch" });
    await call("log_exercise", { exercise: "Swim", kcal_burned: 200, date: "2026-01-05" });
    const day = (await call("get_day", { date: "2026-01-05" })).data;
    expect(day.kcal_eaten).toBe(250);
    expect(day.exercise).toHaveLength(1);
    expect(await call("log_food", { date: "2999-01-01", items: [{ food: "x", kcal: 1, guessed: false }] })).toMatchObject({ isError: true });
    expect((await call("log_food", { date: "2026-02-31", items: [{ food: "x", kcal: 1, guessed: false }] })).isError).toBe(true);
    expect((await call("log_food", { items: [{ food: "x", kcal: -5, guessed: false }] })).isError).toBe(true);
  });

  it("changes targets, one at a time, and says what they were", async () => {
    const { id } = await prisma.user.create({
      data: { username: "cat", email: "cat@example.com", dailyCalorieTarget: 2000, carbsTargetG: 999, proteinOp: "min" },
    });
    const { call } = await client((await connect(id)).access_token);
    const change = async (args: Record<string, unknown>) => (await call("change_targets", args)).data;

    const first = await change({ daily_kcal: 2100, goal_weight_kg: 110, lose_kg_per_week: 0.5 });
    expect(first.before).toMatchObject({ daily_kcal: 2000, goal_weight_kg: null });
    expect(first.now).toMatchObject({ daily_kcal: 2100, goal_weight_kg: 110, lose_kg_per_week: 0.5, protein: null });
    // The profile behind it holds an address Claude is promised never to see.
    expect(JSON.stringify([first, (await call("get_targets")).data])).not.toContain("cat@");

    // Old carbs and an old "at least", from before macros were off, stay gone.
    expect((await change({ protein: { grams: 160 } })).now).toMatchObject({ protein: { grams: 160, aim: "about" }, carbs: null });
    await change({ protein: { grams: 160, aim: "at_least" }, fat: { grams: 70, aim: "at_most" } });
    expect((await change({ protein: { grams: 170 } })).now)
      .toMatchObject({ daily_kcal: 2100, protein: { grams: 170, aim: "at_least" }, fat: { grams: 70, aim: "at_most" } });
    expect((await change({ fibre: { grams: 30 }, salt: { grams: 5.5 } })).now)
      .toMatchObject({ fibre: { grams: 30, aim: "at_least" }, salt: { grams: 5.5, aim: "at_most" } });

    const split = (await change({ macro_percent: { protein: 30, carbs: 40, fat: 30 } })).now;
    expect(split).toMatchObject({ macro_percent: { protein: 30, carbs: 40, fat: 30 }, protein: { grams: 158 } });
    // Shares of nothing.
    expect(await call("change_targets", { daily_kcal: null })).toMatchObject({ isError: true });
    expect((await change({ protein: { grams: 150 } })).now).toMatchObject({ protein: { grams: 150 }, fat: null });
    expect((await change({ protein: null })).now.protein).toBeNull();
    expect((await prisma.user.findUnique({ where: { id } }))!.macroMode).toBeNull();
    expect((await change({ daily_kcal: null })).now).toMatchObject({ daily_kcal: null, goal_weight_kg: 110 });

    for (const bad of [{}, { daily_kcal: 300 }, { macros_off: true, fat: { grams: 50 } }, { macro_percent: { protein: 50, carbs: 40, fat: 30 } }]) {
      expect((await call("change_targets", bad)).isError, JSON.stringify(bad)).toBe(true);
    }
    expect((await prisma.user.findUnique({ where: { id: alice } }))!.dailyCalorieTarget).toBe(2000);
  });

  it("exports the week as a PDF, with a link that opens and one that doesn't", async () => {
    const { raw } = await client((await connect(alice)).access_token);
    const { content } = (await raw.callTool({ name: "export_week_pdf", arguments: {} })) as any;
    const about = JSON.parse(content[0].text);
    const file = Buffer.from(content[1].resource.blob, "base64");
    expect(file.subarray(0, 5).toString()).toBe("%PDF-");
    expect(content[1].resource.mimeType).toBe("application/pdf");
    expect(about.file_name).toMatch(/^QuicKcals-\d{4}-\d{2}-\d{2}\.pdf$/);
    const res = await fetch(about.download_link);
    expect(res.headers.get("content-type")).toContain("application/pdf");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(Buffer.from(await res.arrayBuffer()).equals(file)).toBe(true);
    expect((await fetch(`${base}/mcp/report/guess`)).status).toBe(404);
  });

  it("lets a report link go after fifteen minutes, and never keeps too many", async () => {
    const { heldReport, holdReport } = await import("../src/lib/reportLinks");
    const pdf = Buffer.from("x");
    const token = holdReport("a.pdf", pdf, 0);
    expect(heldReport(token, 14 * 60_000)).toBeTruthy();
    expect(heldReport(token, 15 * 60_000)).toBeNull();
    const first = holdReport("b.pdf", pdf);
    for (let i = 0; i < 40; i += 1) holdReport("c.pdf", pdf);
    expect(heldReport(first)).toBeNull();
  });

  it("never reaches anyone else's", async () => {
    const hers = await client((await connect(alice)).access_token);
    const his = await client((await connect(bob)).access_token);
    const id = (await hers.call("log_food", { items: [{ food: "Private", kcal: 1, guessed: false }] })).data.logged[0].id;
    expect((await his.call("get_day")).data.foods).toEqual([]);
    expect((await his.call("change_food", { id, kcal: 9 })).isError).toBe(true);
    expect((await his.call("delete_entry", { kind: "food", id })).isError).toBe(true);
    expect((await hers.call("get_day")).data.foods.some((f: any) => f.id === id)).toBe(true);
  });
});
