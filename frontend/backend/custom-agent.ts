/**
 * Use any model router (factory mode) — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/backend/custom-agent
 *
 * Every sample builds `const agent = new BuiltInAgent({ type, factory })`.
 * Each one's agent construction is verbatim inside a function so `server.ts`
 * can register it under its own key on the Built-in Agent runtime. The Quick
 * Start samples also construct a `CopilotRuntime` + `createCopilotRuntimeHandler`
 * around the agent — that part is the same as Copilot Runtime's setup step and
 * is mounted there (backend/copilot-runtime.ts), so it is not repeated here.
 *
 * Expected failures, as published:
 * - Quick Start "Custom" fetches `https://your-llm-api.com/chat`, a
 *   placeholder host, so every run fails.
 * - The reasoning samples need ANTHROPIC_API_KEY.
 *
 * The TanStack AI tabs live in backend/custom-agent-tanstack.mts: the
 * @tanstack/ai packages are ESM-only, and this runtime runs as CommonJS, so
 * server.ts loads that file with a dynamic import().
 *
 * Not mounted: the async-factory fragment (`getApiKeyFromVault`, and `...`
 * inside `streamText`), quoted on the route page.
 */
import {
  BuiltInAgent,
  convertMessagesToVercelAISDKMessages,
  convertToolsToVercelAITools,
} from "@copilotkit/runtime/v2";
import { EventType, type BaseEvent } from "@ag-ui/client";
import { anthropic } from "@ai-sdk/anthropic";
import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

// custom-agent : "Quick Start" / AI SDK start
export function quickStartAiSdk() {
  const agent = new BuiltInAgent({
    type: "aisdk",
    factory: ({ input, abortSignal }) =>
      streamText({
        model: openai("gpt-6-luna"),
        messages: convertMessagesToVercelAISDKMessages(input.messages),
        abortSignal,
      }),
  });

  return agent;
}
// custom-agent : "Quick Start" / AI SDK end

// custom-agent : "Quick Start" / Custom start
export function quickStartCustom() {
  const agent = new BuiltInAgent({
    type: "custom",
    factory: async function* ({ input, abortSignal }) {
      const response = await fetch("https://your-llm-api.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: input.messages }),
        signal: abortSignal,
      });

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      const messageId = crypto.randomUUID();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        yield {
          type: EventType.TEXT_MESSAGE_CHUNK,
          role: "assistant",
          messageId,
          delta: decoder.decode(value),
        } as BaseEvent;
      }
    },
  });

  return agent;
}
// custom-agent : "Quick Start" / Custom end

// custom-agent : "With Tools" / AI SDK start
export function withToolsAiSdk() {
  const agent = new BuiltInAgent({
    type: "aisdk",
    factory: ({ input, abortSignal }) => {
      const tools = convertToolsToVercelAITools(input.tools);
      return streamText({
        model: openai("gpt-6-luna"),
        messages: convertMessagesToVercelAISDKMessages(input.messages),
        tools,
        abortSignal,
      });
    },
  });

  return agent;
}
// custom-agent : "With Tools" / AI SDK end

// custom-agent : "With Tools" / Custom start
export function withToolsCustom() {
  const agent = new BuiltInAgent({
    type: "custom",
    factory: async function* ({ input }) {
      const messageId = crypto.randomUUID();
      const toolCallId = crypto.randomUUID();

      // The LLM decides to call a tool
      yield {
        type: EventType.TOOL_CALL_START,
        parentMessageId: messageId,
        toolCallId,
        toolCallName: "getWeather",
      } as BaseEvent;

      yield {
        type: EventType.TOOL_CALL_ARGS,
        toolCallId,
        delta: JSON.stringify({ city: "San Francisco" }),
      } as BaseEvent;

      yield {
        type: EventType.TOOL_CALL_END,
        toolCallId,
      } as BaseEvent;

      // Execute the tool and return the result
      yield {
        type: EventType.TOOL_CALL_RESULT,
        role: "tool",
        messageId: crypto.randomUUID(),
        toolCallId,
        content: JSON.stringify({ temp: 72, city: "San Francisco" }),
      } as BaseEvent;

      // Text response after the tool call
      yield {
        type: EventType.TEXT_MESSAGE_CHUNK,
        role: "assistant",
        messageId,
        delta: "The weather in San Francisco is 72°F.",
      } as BaseEvent;
    },
  });

  return agent;
}
// custom-agent : "With Tools" / Custom end

// custom-agent : "With Reasoning (Thinking Models)" / AI SDK start
export function withReasoningAiSdk() {
  const agent = new BuiltInAgent({
    type: "aisdk",
    factory: ({ input, abortSignal }) =>
      streamText({
        model: anthropic("claude-sonnet-4-6"),
        providerOptions: {
          anthropic: {
            thinking: { type: "adaptive" },
            // `effort` replaces the fixed token budget used by the older
            // `{ type: "enabled", budgetTokens }` form.
            effort: "high",
          },
        },
        messages: convertMessagesToVercelAISDKMessages(input.messages),
        abortSignal,
      }),
  });

  return agent;
}
// custom-agent : "With Reasoning (Thinking Models)" / AI SDK end

// custom-agent : "With System Prompt, Context, and State" / AI SDK start
export function withSystemPromptAiSdk() {
  const agent = new BuiltInAgent({
    type: "aisdk",
    factory: ({ input, abortSignal }) => {
      const systemParts: string[] = ["You are a helpful assistant."];

      // Add context supplied by the frontend
      if (input.context?.length) {
        for (const ctx of input.context) {
          systemParts.push(`${ctx.description}:\n${ctx.value}`);
        }
      }

      // Add shared application state
      if (input.state && Object.keys(input.state).length > 0) {
        systemParts.push(
          `Application State:\n${JSON.stringify(input.state, null, 2)}`,
        );
      }

      const messages = convertMessagesToVercelAISDKMessages(input.messages);
      messages.unshift({ role: "system", content: systemParts.join("\n\n") });

      return streamText({
        model: openai("gpt-6-luna"),
        messages,
        abortSignal,
      });
    },
  });

  return agent;
}
// custom-agent : "With System Prompt, Context, and State" / AI SDK end

// custom-agent : "With forwardedProps" / AI SDK start
export function withForwardedPropsAiSdk() {
  const agent = new BuiltInAgent({
    type: "aisdk",
    factory: ({ input, abortSignal }) => {
      const props = (input.forwardedProps ?? {}) as Record<string, unknown>;

      const model = props.model === "openai/gpt-6-luna"
        ? openai("gpt-6-luna")
        : openai("gpt-6-luna");

      const temperature =
        typeof props.temperature === "number" &&
        props.temperature >= 0 && props.temperature <= 1
          ? props.temperature
          : 0.7;

      return streamText({
        model,
        temperature,
        messages: convertMessagesToVercelAISDKMessages(input.messages),
        abortSignal,
      });
    },
  });

  return agent;
}
// custom-agent : "With forwardedProps" / AI SDK end

