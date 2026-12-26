import { beforeEach, describe, expect, it, vi } from "vitest";

const recordError = vi.hoisted(() => vi.fn());
vi.mock("../src/errorLog", () => ({ recordError }));
vi.mock("../src/config", () => ({
  config: { ANTHROPIC_MODEL: "paid-model", ANTHROPIC_MODEL_FREE: "free-model" },
}));

import { callModel, forgetRetiredModels, isPermanentFailure } from "../src/callModel";

const fail = (status?: number) => Object.assign(new Error("no"), status ? { status } : {});
const params = { max_tokens: 10, messages: [{ role: "user" as const, content: "x" }] };
const client = (create: any) => ({ messages: { create } }) as any;

describe("callModel", () => {
  beforeEach(() => {
    recordError.mockReset();
    forgetRetiredModels();
  });

  it("hands a retired model's request to the other configured one, and says who answered", async () => {
    const create = vi.fn(async ({ model }: any) => {
      if (model === "paid-model") throw fail(404);
      return { content: [] };
    });
    const result = await callModel(client(create), "paid-model", params);
    // The meter prices whichever model did the work.
    expect(result.model).toBe("free-model");
    expect(recordError).toHaveBeenCalledTimes(1);

    // Known to be gone now, so it isn't asked or reported again.
    await callModel(client(create), "paid-model", params);
    expect(create.mock.calls.map((c) => c[0].model)).toEqual(["paid-model", "free-model", "free-model"]);
    expect(recordError).toHaveBeenCalledTimes(1);
  });

  it("does not switch models over a failure that isn't the model's", async () => {
    const create = vi.fn(async () => { throw fail(529); });
    await expect(callModel(client(create), "paid-model", params)).rejects.toMatchObject({ status: 529 });
    expect(create).toHaveBeenCalledTimes(1);
  });

  it("gives the real error back when every model is gone, every time", async () => {
    const create = vi.fn(async () => { throw fail(404); });
    await expect(callModel(client(create), "paid-model", params)).rejects.toMatchObject({ status: 404 });
    await expect(callModel(client(create), "paid-model", params)).rejects.toMatchObject({ status: 404 });
  });

  it("knows which failures are worth waiting out", () => {
    expect([400, 401, 403, 404].every((s) => isPermanentFailure(fail(s)))).toBe(true);
    expect([429, 500, 529, undefined].some((s) => isPermanentFailure(fail(s)))).toBe(false);
  });
});
