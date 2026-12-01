/**
 * Model Selection — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/model-selection
 *
 * Each snippet's body is verbatim inside a function so `server.ts` can
 * register it under its own key. Each provider reads its key from the
 * runtime's environment (OPENAI_API_KEY, ANTHROPIC_API_KEY, GOOGLE_API_KEY,
 * MINIMAX_API_KEY, OPENROUTER_API_KEY); without it, that agent's runs fail and
 * the error appears only in the runtime log.
 *
 * Not mounted — they name placeholder models or resources, and the route page
 * quotes them from the doc snapshot:
 * - "Custom Models (AI SDK)": `openai("my-fine-tuned-model")`, and Azure's
 *   `resourceName: "my-resource"` / `azure("my-deployment")`
 * - "OpenAI-compatible providers": `https://api.example-provider.com/v1`
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai"; // [!code highlight]

// model-selection : "OpenAI" start
export function openAi() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
  });

  return agent;
}
// model-selection : "OpenAI" end

// model-selection : "Anthropic" start
export function anthropic() {
  const agent = new BuiltInAgent({
    model: "anthropic:claude-sonnet-4-6",
  });

  return agent;
}
// model-selection : "Anthropic" end

// model-selection : "Google" start
export function google() {
  const agent = new BuiltInAgent({
    model: "google:gemini-3.8-flash",
  });

  return agent;
}
// model-selection : "Google" end

// model-selection : "MiniMax" start
export function miniMax() {
  const agent = new BuiltInAgent({
    model: "minimax:MiniMax-M3",
  });

  return agent;
}
// model-selection : "MiniMax" end

// model-selection : "OpenAI-compatible endpoints" (apiKey) start
export function apiKeyInConfiguration() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    apiKey: process.env.MY_OPENAI_KEY, // [!code highlight]
  });

  return agent;
}
// model-selection : "OpenAI-compatible endpoints" (apiKey) end

// model-selection : "OpenRouter, proxies, and bring-your-own LLM" start
export function openRouter() {
  // OpenRouter: one key, hundreds of models behind an OpenAI-compatible API
  const openrouter = createOpenAI({
    // [!code highlight]
    apiKey: process.env.OPENROUTER_API_KEY, // [!code highlight]
    baseURL: "https://openrouter.ai/api/v1", // [!code highlight]
  }); // [!code highlight]

  const agent = new BuiltInAgent({
    model: openrouter.chat("anthropic/claude-sonnet-4-6"), // [!code highlight]
  });

  return agent;
}
// model-selection : "OpenRouter, proxies, and bring-your-own LLM" end
