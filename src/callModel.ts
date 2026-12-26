import type Anthropic from "@anthropic-ai/sdk";
import type { Message, MessageCreateParamsNonStreaming } from "@anthropic-ai/sdk/resources/messages";
import { config } from "./config";
import { recordError } from "./errorLog";
import { modelRequestOptions } from "./modelRequest";

/**
 * Asking Claude, and carrying on when a model has been retired.
 *
 * Models stop answering on a date set by someone else. On 30 November 2026
 * the paid tiers' model did, and every estimate failed until a person noticed
 * and deployed a new default — a day of "couldn't be estimated" for something
 * another model, already configured and already paid for, could have answered.
 *
 * So a model that no longer exists hands over to the other one this
 * deployment is configured with. It is recorded as an error every time the
 * process first meets it, because running on the understudy is a fault to
 * fix, not a state to live in.
 */

/** Models this process has been told don't exist, so each is asked once. */
const retired = new Set<string>();

/** For tests, which share one module between cases. */
export function forgetRetiredModels(): void {
  retired.clear();
}

function statusOf(error: unknown): number | undefined {
  const status = (error as { status?: unknown } | null)?.status;
  return typeof status === "number" ? status : undefined;
}

/**
 * Whether asking again would get the same answer.
 *
 * A bad request, a bad key or a missing model is not going to improve in the
 * next seven seconds, and somebody is holding their phone while it fails.
 * Rate limits, overloads and dropped connections do clear, so those retry.
 */
export function isPermanentFailure(error: unknown): boolean {
  const status = statusOf(error);
  return status === 400 || status === 401 || status === 403 || status === 404;
}

/** The model that was asked for, then anything else this deployment has. */
function candidates(model: string): string[] {
  const all = [model, config.ANTHROPIC_MODEL, config.ANTHROPIC_MODEL_FREE].filter(
    (m): m is string => typeof m === "string" && m.length > 0,
  );
  const unique = [...new Set(all)];
  const live = unique.filter((m) => !retired.has(m));
  // Everything known to be gone: ask anyway, so the caller gets the real
  // error rather than an empty list, and a model that comes back is found.
  return live.length > 0 ? live : unique;
}

/**
 * One request, answered by `model` if it still exists.
 *
 * Returns the model that actually answered, because that is what the spend
 * meter has to price.
 */
export async function callModel(
  client: Anthropic,
  model: string,
  params: Omit<MessageCreateParamsNonStreaming, "model" | "thinking" | "output_config">,
): Promise<{ message: Message; model: string }> {
  const order = candidates(model);
  let lastError: unknown;
  for (const candidate of order) {
    try {
      const message = await client.messages.create({
        ...params,
        ...modelRequestOptions(candidate),
        model: candidate,
      });
      return { message, model: candidate };
    } catch (error) {
      if (statusOf(error) !== 404) throw error;
      lastError = error;
      if (!retired.has(candidate)) {
        retired.add(candidate);
        void recordError("modelRetired", new Error(`Claude model "${candidate}" was not found. Set ANTHROPIC_MODEL to a current one.`));
      }
    }
  }
  throw lastError;
}
