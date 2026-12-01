import type { MessageCreateParamsNonStreaming, ThinkingConfigParam } from "@anthropic-ai/sdk/resources/messages";

/**
 * Per-model settings for the calls this app makes.
 *
 * Every one of them asks for a small block of JSON — a meal's figures, an
 * exercise's burn, a recipe's lines, a week's notes — under a tight
 * max_tokens, mostly with someone waiting on a phone for the answer. The
 * older models answer that straight away. Newer ones think first unless told
 * not to, and thinking counts against max_tokens: an exercise estimate's
 * hundred tokens spent thinking leaves no text, and the estimate fails.
 *
 * So a model listed here gets what keeps it answering directly, and one that
 * isn't gets nothing extra — the plain request every model has always
 * accepted. That matters because the same call serves every tier: the free
 * tier's Haiku 4.5 rejects an `effort` it doesn't support.
 */
export function modelRequestOptions(
  model: string,
): Pick<MessageCreateParamsNonStreaming, "thinking" | "output_config"> {
  if (model === "claude-sonnet-5-5" || model.startsWith("claude-sonnet-5-5-")) {
    return {
      // No extended thinking, the way Sonnet 4.5 ran. `disabled` is a 400 on
      // this model; `between_tools` is its off switch. The installed SDK's
      // types predate the value, so it is cast rather than left out.
      thinking: { type: "between_tools" } as unknown as ThinkingConfigParam,
      // The API's default, stated: `between_tools` is refused above `high`.
      output_config: { effort: "high" },
    };
  }
  return {};
}
