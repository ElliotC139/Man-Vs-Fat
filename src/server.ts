import path from "node:path";
import express from "express";
import compression from "compression";
import cookieParser from "cookie-parser";
import multer from "multer";
import { config } from "./config";
import { ensureUploadsDir, UPLOADS_DIR } from "./lib/storage";
import { ensureSessionSecret, sessionUserId } from "./auth";
import { ensureVapidKeys } from "./push";
import { recordError } from "./errorLog";
import { authRouter } from "./routes/auth";
import { bodyRouter } from "./routes/body";
import { dataRouter } from "./routes/dataExport";
import { daysRouter } from "./routes/days";
import { diagnosticsRouter } from "./routes/diagnostics";
import { entriesRouter } from "./routes/entries";
import { exercisesRouter } from "./routes/exercises";
import { foodsRouter } from "./routes/foods";
import { foodSearchRouter } from "./routes/foodSearch";
import { matchWeeksRouter } from "./routes/matchWeeks";
import { mealsRouter } from "./routes/meals";
import { pushRouter } from "./routes/push";
import { statsRouter } from "./routes/stats";
import { teamsRouter } from "./routes/teams";
import { weighInsRouter } from "./routes/weighIns";
import { whoopRouter } from "./routes/whoop";
import { planRouter } from "./routes/plan";
import { adminRouter } from "./routes/admin";
import { suggestionsRouter } from "./routes/suggestions";
import { roadmapRouter } from "./routes/roadmap";
import { referralsRouter } from "./routes/referrals";
import { billingRouter, billingWebhookRouter } from "./routes/billing";
import { sharesRouter } from "./routes/shares";
import { connectionsRouter, oauthRouter } from "./routes/oauth";
import { mcpRouter } from "./routes/mcp";
import { startScheduler } from "./jobs/scheduler";
import { installPlanOverrides } from "./planOverrides";
import { tuneDatabase } from "./db";

ensureUploadsDir();

const app = express();

/**
 * Response headers.
 *
 * Permissions-Policy is the one that matters here: `camera=(self)` means the
 * camera can only ever be reached by this origin's own pages. Anything the
 * browser loads inside this app — a font, a script, an embedded frame — is
 * refused it outright, so granting this site the camera grants it to this site
 * and nothing else riding along inside it.
 *
 * What it cannot do is narrow the browser's own permission prompt: whether a
 * phone remembers "allow" for this site alone or for everything is a device
 * setting, and Settings > Camera & microphone says where to find it.
 */
/**
 * One app, one address.
 *
 * Fly hands the same app out on its own *.fly.dev name as well as any domain
 * pointed at it, and a domain usually answers on both the apex and the www.
 * Three addresses is three sets of cookies, three PWA installs, and a share
 * link that works or doesn't depending on which one somebody bookmarked.
 *
 * Only on when CANONICAL_HOST is set, because against a hostname that isn't
 * live yet this redirects the whole app into nothing. 308 rather than 301: it
 * preserves the method, so a POST that arrives on the wrong host is replayed
 * rather than silently turned into a GET.
 */
if (config.CANONICAL_HOST) {
  const canonical = new URL(config.APP_BASE_URL).host;
  app.use((req, res, next) => {
    const host = req.headers.host;
    // Health checks arrive without a host header, and Fly's internal checks
    // use the machine's own address — neither should be redirected away.
    if (!host || host === canonical || req.path === "/healthz") {
      next();
      return;
    }
    res.redirect(308, `${config.APP_BASE_URL}${req.originalUrl}`);
  });
}

app.use((_req, res, next) => {
  res.setHeader("Permissions-Policy", "camera=(self), microphone=(self), geolocation=(), payment=()");
  // Nothing here should ever be framed by another site — the app holds a
  // logged-in session, and a frame around it is how that gets used by someone
  // else's page.
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Content-Type-Options", "nosniff");
  // Enough for an analytics referrer, never the path of a page someone was on.
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// The app is one script and one stylesheet, 870 KB between them and about 235
// compressed. Nothing in front of this compresses for us — Fly's proxy passes
// bytes through — so on a phone signal that was most of the first load.
app.use(compression());

// Before express.json(), and only the webhook: Stripe signs the exact bytes
// it sent, so a JSON round trip re-orders keys and the signature check fails.
// The rest of billing is mounted with the other routers below, because it
// needs the cookie parser that comes after this.
app.use("/api/billing", billingWebhookRouter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static(UPLOADS_DIR));
/**
 * Static files, with the two that must never be served stale marked as such.
 *
 * express.static defaults to "public, max-age=0", which is cacheable-but-
 * immediately-stale. In practice browsers usually revalidate it, but it is
 * permission rather than instruction, and a typed navigation is exactly where
 * that liberty gets taken: entering the bare domain can be answered from the
 * disk cache while arriving from another page revalidates and gets the
 * current file. Same URL, two different builds, depending on how you got
 * there.
 *
 * sw.js is the serious one. A service worker is only replaced when the
 * browser fetches its script and sees different bytes, so a cached sw.js
 * means the old worker keeps control indefinitely — and the old worker serves
 * the old shell out of its own cache. That is how a device ends up pinned to
 * a build it can never update itself out of.
 *
 * no-cache does not mean "don't store", it means "revalidate before use", so
 * this still costs one conditional request answered with a 304. Nothing here
 * is content-hashed, so there is no version in a filename to make a longer
 * lifetime safe.
 */
/**
 * The front door.
 *
 * A signed-out visitor gets the landing page; a signed-in one gets the app.
 * Registered before express.static because that middleware resolves "/" to
 * public/index.html on its own, before any route would run.
 *
 * "?app=1" is the landing page's own way in — it forces the app even with no
 * session, which is how somebody reaches the sign-in form from a marketing
 * page. Without it there would be no route to log in on.
 *
 * no-store rather than no-cache: this URL's response depends on who is asking,
 * and a shared cache holding one answer for both is the bug that would follow.
 * public/sw.js also stops caching navigations for the same reason.
 */
app.get("/", async (req, res, next) => {
  if (req.query.app !== undefined) {
    next();
    return;
  }
  const userId = await sessionUserId(req);
  if (userId !== null) {
    next();
    return;
  }
  res.set("Cache-Control", "no-store");
  res.sendFile(path.join(process.cwd(), "public", "landing.html"));
});

app.use(express.static(path.join(process.cwd(), "public"), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith("sw.js") || filePath.endsWith(".html")) {
      res.setHeader("Cache-Control", "no-cache");
    }
  },
}));

app.use("/api/auth", authRouter);
app.use("/api/body", bodyRouter);
app.use("/api/data", dataRouter);
app.use("/api/days", daysRouter);
app.use("/api/diagnostics", diagnosticsRouter);
app.use("/api/entries", entriesRouter);
app.use("/api/exercises", exercisesRouter);
app.use("/api/foods", foodsRouter);
app.use("/api/food-search", foodSearchRouter);
app.use("/api/match-weeks", matchWeeksRouter);
app.use("/api/meals", mealsRouter);
app.use("/api/push", pushRouter);
app.use("/api/stats", statsRouter);
app.use("/api/teams", teamsRouter);
app.use("/api/weigh-ins", weighInsRouter);
app.use("/api/whoop", whoopRouter);
app.use("/api/plan", planRouter);
app.use("/api/admin", adminRouter);
app.use("/api/suggestions", suggestionsRouter);
// Unauthenticated by design — the people worth hearing from here are the ones
// who never signed up. See src/routes/roadmap.ts.
app.use("/api/roadmap", roadmapRouter);
app.use("/api/referrals", referralsRouter);
app.use("/api/billing", billingRouter);
app.use("/api/shares", sharesRouter);

// Claude's connector: its sign-in, its endpoint, and the list in Settings.
app.use(oauthRouter);
app.use("/mcp", mcpRouter);
app.use("/api/connections", connectionsRouter);

app.get("/healthz", (_req, res) => res.json({ ok: true }));

// A shared link is short and pasteable, and serves the ordinary app shell —
/**
 * The guides, at a URL without a file extension on it.
 *
 * Deliberately a route rather than express.static's `extensions` option. That
 * option would apply to the whole directory, and "/reset" is a file *and* a
 * route — the route exists to send `no-store`, because the one page whose job
 * is escaping a bad cache must never be answerable from one. Turning on
 * extension resolution would have express.static answer "/reset" first, with
 * weaker headers, and nothing would look broken until somebody needed it.
 *
 * Registered after express.static, so a real file always wins and this only
 * ever sees paths that matched nothing on disk.
 */
/**
 * The about page, without a file extension, for the same reason the guides
 * have none. Its own route rather than express.static's `extensions` option —
 * see the note on the guides route below for why that option is not used.
 */
app.get("/about", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "about.html"));
});

app.get("/guides/:slug", (req, res, next) => {
  const slug = String(req.params.slug ?? "");
  // The slug is pasted into a filesystem path, so it is allowed to be a plain
  // lowercase word and nothing else. Anything with a dot or a slash in it —
  // "..", "../../etc/passwd" — fails here rather than being cleaned up.
  if (!/^[a-z0-9-]+$/.test(slug)) {
    next();
    return;
  }
  res.sendFile(path.join(process.cwd(), "public", "guides", `${slug}.html`), (error) => {
    // A slug that matches the pattern but has no page behind it is a 404, not
    // a 500, and it belongs to the handler at the bottom of this file.
    if (error) next();
  });
});

/**
 * The recovery page, at a URL short enough to type onto a phone.
 *
 * Served with no-store so it can never itself be the stale copy: the one page
 * whose whole job is clearing a bad cache must not be answerable from one.
 * public/sw.js also refuses to intercept it, for the same reason.
 */
app.get("/reset", (_req, res) => {
  res.set("Cache-Control", "no-store, max-age=0");
  res.sendFile(path.join(process.cwd(), "public", "reset.html"));
});

// the page reads the token out of its own URL and asks the API for the items.
// Static files are matched above, so this can't shadow one.
app.get("/s/:token", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

// Reached only if nothing above matched — no API route, no static file.
app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.status(404).sendFile(path.join(process.cwd(), "public", "404.html"));
});

// Multer throws synchronously-caught errors (e.g. exceeding the upload size
// limit) that Express only reaches via the 4-arg error-handling signature —
// without this, a too-large photo previously fell through to Express's
// default HTML error page instead of a usable message.
app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (res.headersSent) {
    next(err);
    return;
  }
  if (err instanceof multer.MulterError) {
    const message = err.code === "LIMIT_FILE_SIZE" ? "That photo is too large — please use a smaller image." : err.message;
    res.status(413).json({ error: message });
    return;
  }
  // Recorded rather than only logged, so a 500 at 3am is still findable at
  // 9am (see src/errorLog.ts). Deliberately not awaited: the response
  // shouldn't wait on a database write and a webhook.
  void recordError(`request ${_req.method} ${_req.path}`, err, _req.userId);
  res.status(500).json({ error: "Something went wrong." });
});

// tuneDatabase FIRST and alone, not inside the Promise.all below.
//
// Switching journal mode takes an exclusive lock on the database, and it
// cannot get one while anything else is mid-write. Run concurrently with the
// three bootstraps underneath — each of which writes — it loses the race and
// fails with SQLITE_BUSY, the catch swallows it, and the app serves happily on
// the default journal having logged one line nobody reads. Which is exactly
// what it did until somebody started the server and looked at the log.
tuneDatabase()
  .then(() => Promise.all([ensureSessionSecret(), ensureVapidKeys(), installPlanOverrides()]))
  .then(() => {
    app.listen(config.PORT, () => {
      console.log(`QuicKcals listening on :${config.PORT} (timezone ${config.TIMEZONE})`);
      startScheduler();
    });
  })
  .catch((error) => {
    console.error("Failed to bootstrap session secret or push keys:", error);
    process.exit(1);
  });
