/**
 * Use any model router (factory mode) — the TanStack AI tabs.
 * https://docs.copilotkit.ai/angular/backend/custom-agent
 *
 * Verbatim agent constructions, one function per tab, like
 * backend/custom-agent.ts. They live apart because @tanstack/ai,
 * @tanstack/ai-openai and @tanstack/ai-anthropic are ESM-only ("exports" has
 * only an "import" condition) while this runtime runs as CommonJS: a static
 * import here would stop the whole runtime from starting. server.ts loads this
 * file with a dynamic import() and registers these agents only if it loads.
 *
 * As published, none of the TanStack samples type-checks against
 * @tanstack/ai 1.5.0: chat() requires threadId, which no sample passes, and
 * the Anthropic adapter's modelOptions has no "thinking" key.
 */
import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { chat, toolDefinition } from "@tanstack/ai";
import { anthropicText } from "@tanstack/ai-anthropic";
import { openaiText } from "@tanstack/ai-openai";
import { z } from "zod";

// custom-agent : "Quick Start" / TanStack AI start
export function quickStartTanStack() {
  const agent = new BuiltInAgent({
    type: "tanstack",
    factory: ({ input, abortController }) => {
      const { messages, systemPrompts } = convertInputToTanStackAI(input);
      return chat({
        adapter: openaiText("gpt-6-luna"),
        messages,
        systemPrompts,
        abortController,
      });
    },
  });

  return agent;
}
// custom-agent : "Quick Start" / TanStack AI end


// custom-agent : "With Tools" / TanStack AI start
export function withToolsTanStack() {
  const getWeather = toolDefinition({
    name: "getWeather",
    description: "Get the weather for a city",
    inputSchema: z.object({ city: z.string() }),
  }).server(async ({ city }) => ({ temp: 72, city }));

  const agent = new BuiltInAgent({
    type: "tanstack",
    factory: ({ input, abortController }) => {
      const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
      return chat({
        adapter: openaiText("gpt-6-luna"),
        messages,
        systemPrompts,
        tools: [...tools, getWeather],
        abortController,
      });
    },
  });

  return agent;
}
// custom-agent : "With Tools" / TanStack AI end


// custom-agent : "With Reasoning (Thinking Models)" / TanStack AI start
export function withReasoningTanStack() {
  const agent = new BuiltInAgent({
    type: "tanstack",
    factory: ({ input, abortController }) => {
      const { messages, systemPrompts } = convertInputToTanStackAI(input);
      return chat({
        adapter: anthropicText("claude-sonnet-4-6"),
        messages,
        systemPrompts,
        modelOptions: {
          thinking: { type: "adaptive", display: "summarized" },
        },
        abortController,
      });
    },
  });

  return agent;
}
// custom-agent : "With Reasoning (Thinking Models)" / TanStack AI end


// custom-agent : "With System Prompt, Context, and State" / TanStack AI start
export function withSystemPromptTanStack() {
  const agent = new BuiltInAgent({
    type: "tanstack",
    factory: ({ input, abortController }) => {
      // convertInputToTanStackAI automatically extracts system/developer messages,
      // context, and state into the systemPrompts array
      const { messages, systemPrompts } = convertInputToTanStackAI(input);

      // Add your own system prompt at the beginning
      systemPrompts.unshift("You are a helpful assistant.");

      return chat({
        adapter: openaiText("gpt-6-luna"),
        messages,
        systemPrompts,
        abortController,
      });
    },
  });

  return agent;
}
// custom-agent : "With System Prompt, Context, and State" / TanStack AI end


// custom-agent : "With forwardedProps" / TanStack AI start
export function withForwardedPropsTanStack() {
  const agent = new BuiltInAgent({
    type: "tanstack",
    factory: ({ input, abortController }) => {
      const props = (input.forwardedProps ?? {}) as Record<string, unknown>;
      const { messages, systemPrompts } = convertInputToTanStackAI(input);

      const adapter =
        props.model === "anthropic/claude-sonnet-4-6"
          ? anthropicText("claude-sonnet-4-6")
          : openaiText("gpt-6-luna");

      const modelOptions: Record<string, unknown> = {};
      if (
        typeof props.temperature === "number" &&
        props.temperature >= 0 && props.temperature <= 1
      )
        modelOptions.temperature = props.temperature;

      return chat({
        adapter,
        messages,
        systemPrompts,
        modelOptions,
        abortController,
      });
    },
  });

  return agent;
}
// custom-agent : "With forwardedProps" / TanStack AI end
