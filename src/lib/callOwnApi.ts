import http from "node:http";
import { config } from "../config";
import { createSessionToken, SESSION_COOKIE_NAME } from "../auth";

/**
 * Asks this app's own API a question on somebody's behalf.
 *
 * The connector does what the screens do, so it goes through the same doors.
 * The rules live in the routes (which week a Monday afternoon belongs to, that
 * a row is yours before you may change it, what a figure may be), and a second
 * copy of them here would be the one that went out of date.
 *
 * The session it uses lasts a minute and never leaves this process.
 */
export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

async function send(userId: number, method: string, path: string, body?: unknown, timeout = 30_000) {
  const session = await createSessionToken(userId, 60_000);
  const payload = body === undefined ? undefined : JSON.stringify(body);
  return new Promise<{ status: number; body: Buffer }>((resolve, reject) => {
    const request = http.request(
      {
        host: "127.0.0.1",
        port: config.PORT,
        method,
        path,
        timeout,
        headers: {
          // The canonical host, or the one-address redirect would send this
          // out to the public site and back.
          host: new URL(config.APP_BASE_URL).host,
          cookie: `${SESSION_COOKIE_NAME}=${session}`,
          ...(payload === undefined
            ? {}
            : { "content-type": "application/json", "content-length": String(Buffer.byteLength(payload)) }),
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk: Buffer) => chunks.push(chunk));
        response.on("error", reject);
        response.on("end", () => resolve({ status: response.statusCode ?? 500, body: Buffer.concat(chunks) }));
      },
    );
    request.on("timeout", () => request.destroy(new Error("timed out")));
    request.on("error", reject);
    request.end(payload);
  });
}

function readJson(status: number, text: string): unknown {
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new ApiError(status, "QuicKcals gave an answer that couldn't be read.");
  }
  if (status >= 400) {
    const error = (data as { error?: unknown } | null)?.error;
    throw new ApiError(status, typeof error === "string" ? error : error ? JSON.stringify(error) : "Something went wrong.");
  }
  return data;
}

export async function callOwnApi<T>(userId: number, method: string, path: string, body?: unknown): Promise<T> {
  const answer = await send(userId, method, path, body);
  return readJson(answer.status, answer.body.toString("utf8")) as T;
}

/** The same, for an answer that is a file. */
export async function fetchOwnFile(userId: number, path: string, timeoutMs: number): Promise<Buffer> {
  const answer = await send(userId, "GET", path, undefined, timeoutMs);
  if (answer.status >= 400) readJson(answer.status, answer.body.toString("utf8"));
  return answer.body;
}
