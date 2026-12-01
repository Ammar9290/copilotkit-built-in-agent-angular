/**
 * Advanced Configuration — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/advanced-configuration
 *
 * Each snippet's body is verbatim inside a function so `server.ts` can
 * register it under its own key.
 *
 * Not mounted:
 * - "Multi-step tool calling": `tools: [searchDocs, createTicket]`, neither
 *   defined on this page (they are Server Tools' undefined-helper snippets).
 * - The "URL attachments" factory fragment (`factory: (ctx) => streamText(...)`)
 *   is a partial object literal, not a statement.
 *
 * "Overridable properties" shows its frontend half as a React
 * `<CopilotKitProvider properties={...}>` on this Angular page. The harness
 * sends the same `properties` object with `CopilotKit.updateRuntime` when that
 * agent is picked (see features/built-in-agent/agent-options.ts).
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

// advanced-configuration : "Tool choice" start
export function toolChoice() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    toolChoice: "auto",       // Let the model decide (default)
    // toolChoice: "required", // Force the model to call a tool
    // toolChoice: "none",     // Disable tool calling
    // toolChoice: { type: "tool", toolName: "searchDocs" }, // Force a specific tool
  });

  return agent;
}
// advanced-configuration : "Tool choice" end

// advanced-configuration : "System prompt" start
export function systemPrompt() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    prompt: "You are a customer support agent for Acme Corp. Be concise and helpful. Always check the knowledge base before answering.", // [!code highlight]
  });

  return agent;
}
// advanced-configuration : "System prompt" end

// advanced-configuration : "Generation parameters" start
export function generationParameters() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    temperature: 0.7,        // Creativity (0 = deterministic, 1+ = creative)
    topP: 0.9,               // Nucleus sampling
    topK: 40,                // Top-K sampling (provider-dependent)
    maxOutputTokens: 4096,   // Maximum tokens in the response
    presencePenalty: 0.1,    // Penalize repeated topics
    frequencyPenalty: 0.1,   // Penalize repeated tokens
    stopSequences: ["END"],  // Stop generation at these sequences
    seed: 42,                // Deterministic output (provider-dependent)
    maxRetries: 3,           // Retry on transient failures
  });

  return agent;
}
// advanced-configuration : "Generation parameters" end

// advanced-configuration : "Provider-specific options" (OpenAI) start
export function openAiReasoningEffort() {
  // OpenAI reasoning models (`gpt-6-luna`) with reasoning effort
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    providerOptions: { // [!code highlight:3]
      openai: { reasoningEffort: "high" },
    },
  });

  return agent;
}
// advanced-configuration : "Provider-specific options" (OpenAI) end

// advanced-configuration : "Provider-specific options" (Anthropic) start
export function anthropicAdaptiveThinking() {
  // Anthropic with adaptive thinking
  const agent = new BuiltInAgent({
    model: "anthropic:claude-sonnet-4-6",
    providerOptions: { // [!code highlight:3]
      anthropic: { thinking: { type: "adaptive" }, effort: "high" },
    },
  });

  return agent;
}
// advanced-configuration : "Provider-specific options" (Anthropic) end

// advanced-configuration : "Overridable properties" start
export function overridableProperties() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    temperature: 0.5,
    overridableProperties: ["model", "temperature", "prompt"], // [!code highlight]
  });

  return agent;
}
// advanced-configuration : "Overridable properties" end

// advanced-configuration : "Message forwarding" start
export function messageForwarding() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    forwardSystemMessages: true,    // Forward system-role messages
    forwardDeveloperMessages: true, // Forward developer-role messages (as system messages)
  });

  return agent;
}
// advanced-configuration : "Message forwarding" end

// advanced-configuration : "URL attachments" start
export function urlAttachments() {
  const agent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    urlDownload: { // [!code highlight:4]
      allowedHosts: ["cdn.example.com", "*.example-uploads.com"],
      maxBytes: 10 * 1024 * 1024,
    },
  });

  return agent;
}
// advanced-configuration : "URL attachments" end
