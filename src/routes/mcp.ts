import { Router } from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { consume, CONNECTOR_BURST } from "../rateLimit";
import { SCOPE, baseUrl, connectionForToken } from "../oauth";
import { messagePage } from "../oauthPages";
import { buildMcpServer } from "../mcpServer";
import { recordError } from "../errorLog";
import { heldReport } from "../lib/reportLinks";

/**
 * The address Claude talks to.
 *
 * Nothing is remembered between requests: every call carries its own token and
 * gets its own server, so a deploy in the middle of a conversation costs
 * nothing and there is no session to steal.
 */
export const mcpRouter = Router();

// Before the token check: the link is its own permission, and a browser
// following it has no token to send.
mcpRouter.get("/report/:token", (req, res) => {
  const report = heldReport(req.params.token);
  res.set("Cache-Control", "no-store").set("X-Robots-Tag", "noindex").set("Referrer-Policy", "no-referrer");
  if (!report) {
    res.status(404).type("html").send(messagePage("That link has run out", "Report links last fifteen minutes. Ask Claude for the report again."));
    return;
  }
  res.type("application/pdf").set("Content-Disposition", `attachment; filename="${report.fileName}"`).send(report.pdf);
});

mcpRouter.use(async (req, res, next) => {
  const token = /^Bearer (\S+)$/i.exec(req.headers.authorization ?? "")?.[1];
  const connection = token ? await connectionForToken(token) : null;
  if (!connection) {
    // This header is what starts the sign-in, and what tells Claude to renew.
    const where = `Bearer resource_metadata="${baseUrl()}/.well-known/oauth-protected-resource/mcp", scope="${SCOPE}"`;
    res
      .status(401)
      .set("WWW-Authenticate", token ? `${where}, error="invalid_token"` : where)
      .json({ jsonrpc: "2.0", error: { code: -32001, message: "Connect QuicKcals to continue." }, id: null });
    return;
  }
  const verdict = consume(`connector:${connection.userId}`, CONNECTOR_BURST);
  if (!verdict.allowed) {
    res.status(429).set("Retry-After", String(verdict.retryAfterSec))
      .json({ jsonrpc: "2.0", error: { code: -32002, message: "Too many requests. Wait a minute." }, id: null });
    return;
  }
  req.userId = connection.userId;
  next();
});

mcpRouter.post("/", async (req, res) => {
  const server = buildMcpServer(req.userId!);
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on("close", () => {
    void transport.close();
    void server.close();
  });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    void recordError("connector", error, req.userId);
    if (!res.headersSent) {
      res.status(500).json({ jsonrpc: "2.0", error: { code: -32603, message: "Something went wrong." }, id: null });
    }
  }
});

// There is no stream to open and no session to end.
mcpRouter.all("/", (_req, res) => {
  res.status(405).set("Allow", "POST")
    .json({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed." }, id: null });
});
