/**
 * Sub-agents — the backend behind the doc page's live demo.
 * https://docs.copilotkit.ai/angular/built-in-agent/multi-agent/subagents
 *
 * PORTED from the CopilotKit Showcase, which is what the doc page embeds
 * (showcase-built-in-agent-production.up.railway.app/demos/subagents). The doc
 * shows only `subagentRoles` and `buildSubagentTools`; the rest of the demo
 * lives in these Showcase files, credited section by section below:
 *   showcase/integrations/built-in-agent/src/lib/openai-text.ts
 *   showcase/integrations/built-in-agent/src/lib/factory/subagent-tools.ts
 *   showcase/integrations/built-in-agent/src/lib/factory/demo-stream.ts
 *   showcase/integrations/built-in-agent/src/lib/factory/demo-prompts.ts
 *   showcase/integrations/built-in-agent/src/lib/factory/tanstack-factory.ts
 *
 * CHANGED from the Showcase, and only this:
 * - `forwardingFetch` / header forwarding removed — the doc says to leave it
 *   out ("The showcase uses it only to send request headers to its test
 *   server").
 * - `threadId` passed to every `chat()` call, and the sub-agent's
 *   non-streaming result unwrapped from `{ text }`. The Showcase pins
 *   @tanstack/ai 0.35.0; this repo has 1.5.0, where chat() throws
 *   "chat() needs a threadId" without one and returns an object.
 * - The Showcase's shared factory also wires other demos' tools (state tools,
 *   set_steps, set_notes, server tools). Only the sub-agent parts are ported.
 *
 * ESM-only TanStack packages, so this is an .mts file loaded by server.ts with
 * a dynamic import(), like custom-agent-tanstack.mts.
 */
import { BuiltInAgent, convertInputToTanStackAI } from "@copilotkit/runtime/v2";
import { EventType, type BaseEvent } from "@ag-ui/client";
import { chat, maxIterations, toolDefinition } from "@tanstack/ai";
import {
  openaiCompatibleText,
  type OpenAICompatibleTextConfig,
} from "@tanstack/ai-openai/compatible";
import { z } from "zod";

// ---------------------------------------------------------------------------
// showcase/integrations/built-in-agent/src/lib/openai-text.ts — verbatim.
// ---------------------------------------------------------------------------
type OpenAITextConfig = Omit<
  OpenAICompatibleTextConfig,
  "api" | "name" | "baseURL" | "apiKey"
> & {
  baseURL?: string;
  apiKey?: string;
};

/** Use Responses without the pinned SDK's closed model-name catalog. */
export function openaiText(model: string, config: OpenAITextConfig = {}) {
  return openaiCompatibleText(model, {
    ...config,
    api: "responses",
    name: "openai",
    baseURL:
      config.baseURL ??
      process.env.OPENAI_BASE_URL ??
      "https://api.openai.com/v1",
    apiKey:
      config.apiKey ??
      (process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || ""),
  });
}

// ---------------------------------------------------------------------------
// showcase/.../factory/subagent-tools.ts — the doc's snippet. CHANGED: no
// forwardingFetch; `threadId` added to the nested chat().
// ---------------------------------------------------------------------------
const subagentRoles = [
  {
    id: "research_agent",
    systemPrompt:
      "You are a research sub-agent. Given a topic, produce a concise " +
      "bulleted list of 3-5 key facts. No preamble, no closing.",
  },
  {
    id: "writing_agent",
    systemPrompt:
      "You are a writing sub-agent. Given a brief and optional source " +
      "facts, produce a polished 1-paragraph draft. Be clear and " +
      "concrete. No preamble.",
  },
  {
    id: "critique_agent",
    systemPrompt:
      "You are an editorial critique sub-agent. Given a draft, give " +
      "2-3 crisp, actionable critiques. No preamble.",
  },
] as const;

const MAX_CRITIQUE_ITERATIONS = 1;

export function buildSubagentTools(
  parentAbortController: AbortController,
  threadId: string, // CHANGED — @tanstack/ai 1.5.0 requires it
) {
  let critiqueCalls = 0;

  return subagentRoles.map((role) =>
    toolDefinition({
      name: role.id,
      description: `Delegate a task to the ${role.id.replace(/_/g, " ")}.`,
      inputSchema: z.object({
        task: z
          .string()
          .describe(`Task description for the ${role.id.replace(/_/g, " ")}`),
      }),
    }).server(async ({ task }) => {
      if (role.id === "critique_agent") {
        critiqueCalls += 1;
        if (critiqueCalls > MAX_CRITIQUE_ITERATIONS) {
          return {
            role: role.id,
            text: "Critique already provided for this draft; skipping further review.",
          };
        }
      }
      const output: unknown = await chat({
        adapter: openaiText("gpt-6-luna"),
        messages: [{ role: "user", content: task }],
        systemPrompts: [role.systemPrompt],
        abortController: parentAbortController,
        threadId: `${threadId}:${role.id}`, // CHANGED
        stream: false,
      });
      // CHANGED — on @tanstack/ai 0.35 a non-streaming chat() resolves to the
      // text; on 1.5.0 it resolves to { text, ... }.
      const text =
        typeof output === "string"
          ? output
          : String((output as { text?: unknown } | null)?.text ?? "");
      return { role: role.id, text };
    }),
  );
}

// ---------------------------------------------------------------------------
// showcase/.../factory/demo-stream.ts — verbatim.
// ---------------------------------------------------------------------------
const DEMO_AGENT_LOOP_STRATEGY = maxIterations(25);

function throwOnRunError(raw: { type?: unknown; message?: unknown }): void {
  if (raw?.type !== "RUN_ERROR") return;
  throw new Error(
    typeof raw.message === "string" ? raw.message : "TanStack AI run error",
  );
}

// ---------------------------------------------------------------------------
// showcase/.../factory/demo-prompts.ts — SUBAGENTS_PROMPT, verbatim.
// ---------------------------------------------------------------------------
const SUBAGENTS_PROMPT = `You are a supervisor coordinating three specialist sub-agents, each available as a tool:
- \`research_agent\` — gathers facts on a topic
- \`writing_agent\` — drafts prose from a brief and optional facts
- \`critique_agent\` — reviews a draft

For any substantive request, delegate rather than answering yourself: call
\`research_agent\` first, pass its facts to \`writing_agent\`, then send the draft
to \`critique_agent\` ONCE. Call each sub-agent at most once per request, and
never in parallel — wait for one to return before calling the next.

Finish with one short assistant message presenting the final result. Keep your
own commentary brief; the delegation log shows the work.`;

// ---------------------------------------------------------------------------
// showcase/.../factory/tanstack-factory.ts — the stream conversion and agent,
// cut down to what the sub-agents demo uses. This is the "agent loop" the doc
// mentions: after each delegation tool result it emits the STATE_DELTA that
// sets /delegations.
// ---------------------------------------------------------------------------
type Delegation = {
  id: string;
  sub_agent: string;
  task: string;
  status: "completed";
  result: string;
};

const SUBAGENT_TOOL_NAMES = new Set<string>(subagentRoles.map((r) => r.id));

function safeParseJSON(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function extractTask(argsJson: string | undefined): string {
  if (!argsJson) return "";
  const parsed = safeParseJSON(argsJson);
  if (parsed && typeof parsed === "object" && "task" in parsed) {
    const task = (parsed as { task: unknown }).task;
    if (typeof task === "string") return task;
  }
  return "";
}

function extractResultText(parsedContent: unknown): string {
  if (parsedContent && typeof parsedContent === "object") {
    const text = (parsedContent as { text?: unknown }).text;
    if (typeof text === "string") return text;
  }
  return typeof parsedContent === "string" ? parsedContent : "";
}

// Shallow JSON Schema → zod, for declaring frontend tools to TanStack.
function jsonSchemaToZod(schema: any): z.ZodTypeAny {
  if (!schema || typeof schema !== "object") return z.object({});
  if (schema.type === "object" && schema.properties) {
    const shape: Record<string, z.ZodTypeAny> = {};
    const required = new Set<string>(schema.required ?? []);
    for (const [key, prop] of Object.entries(schema.properties)) {
      const p = prop as any;
      let field: z.ZodTypeAny;
      switch (p?.type) {
        case "string":
          field = z.string();
          break;
        case "number":
        case "integer":
          field = z.number();
          break;
        case "boolean":
          field = z.boolean();
          break;
        case "array":
          field = z.array(z.any());
          break;
        default:
          field = z.any();
      }
      if (p?.description) field = field.describe(p.description);
      shape[key] = required.has(key) ? field : field.optional();
    }
    return z.object(shape);
  }
  return z.object({});
}

async function* convertStream(
  stream: AsyncIterable<unknown>,
  abortSignal: AbortSignal,
): AsyncGenerator<BaseEvent> {
  const messageId = crypto.randomUUID();
  const completedToolCalls = new Set<string>();
  const toolNamesById = new Map<string, string>();
  const toolArgsById = new Map<string, string>();
  const delegations: Delegation[] = [];

  for await (const chunk of stream) {
    if (abortSignal.aborted) break;
    const raw = chunk as any;
    const type = raw.type as string;
    throwOnRunError(raw);
    if (type === "RUN_FINISHED") continue;

    if (type === "TEXT_MESSAGE_CONTENT" && raw.delta != null) {
      yield { type: EventType.TEXT_MESSAGE_CHUNK, role: "assistant", messageId, delta: raw.delta as string } as BaseEvent;
    } else if (type === "TOOL_CALL_START") {
      const toolCallId = raw.toolCallId as string;
      if (completedToolCalls.has(toolCallId)) continue;
      toolNamesById.set(toolCallId, raw.toolCallName as string);
      yield { type: EventType.TOOL_CALL_START, parentMessageId: messageId, toolCallId, toolCallName: raw.toolCallName as string } as BaseEvent;
    } else if (type === "TOOL_CALL_ARGS") {
      const toolCallId = raw.toolCallId as string;
      if (completedToolCalls.has(toolCallId)) continue;
      toolArgsById.set(toolCallId, (toolArgsById.get(toolCallId) ?? "") + ((raw.delta as string) ?? ""));
      yield { type: EventType.TOOL_CALL_ARGS, toolCallId, delta: raw.delta as string } as BaseEvent;
    } else if (type === "TOOL_CALL_END") {
      const toolCallId = raw.toolCallId as string;
      if (completedToolCalls.has(toolCallId)) continue;
      completedToolCalls.add(toolCallId);
      yield { type: EventType.TOOL_CALL_END, toolCallId } as BaseEvent;
    } else if (type === "TOOL_CALL_RESULT") {
      const toolCallId = raw.toolCallId as string;
      const toolName = toolNamesById.get(toolCallId);
      const rawPayload = raw.content ?? raw.result;
      const parsedContent = typeof rawPayload === "string" ? safeParseJSON(rawPayload) : rawPayload;

      // Whole-array `add`, not an RFC-6902 append: the initial state is {},
      // so `/delegations/-` would be an unresolvable path (Showcase comment).
      if (toolName && SUBAGENT_TOOL_NAMES.has(toolName)) {
        delegations.push({
          id: toolCallId,
          sub_agent: toolName,
          task: extractTask(toolArgsById.get(toolCallId)),
          status: "completed",
          result: extractResultText(parsedContent),
        });
        yield {
          type: EventType.STATE_DELTA,
          delta: [{ op: "add", path: "/delegations", value: [...delegations] }],
        } as BaseEvent;
      }

      let serializedContent: string;
      if (typeof rawPayload === "string") {
        serializedContent = rawPayload;
      } else {
        try {
          serializedContent = JSON.stringify(rawPayload ?? null);
        } catch {
          serializedContent = "[Unserializable tool result]";
        }
      }
      yield { type: EventType.TOOL_CALL_RESULT, role: "tool", messageId: crypto.randomUUID(), toolCallId, content: serializedContent } as BaseEvent;
    }
  }
}

/** The Showcase's `subagents: createBuiltInAgent({ systemPrompt: SUBAGENTS_PROMPT })`. */
export function createSubagentsAgent() {
  return new BuiltInAgent({
    // "custom", as in the Showcase: the runtime's TanStack converter stops at
    // the first RUN_FINISHED, which cuts off the multi-turn tool loop.
    type: "custom",
    factory: async ({ input, abortController }) => {
      const { messages, systemPrompts } = convertInputToTanStackAI(input);
      const subagentTools = buildSubagentTools(abortController, input.threadId);
      const serverToolNames = new Set(subagentTools.map((t) => t.name));
      const frontendTools = (input.tools ?? [])
        .filter((t) => !serverToolNames.has(t.name))
        .map((t) =>
          toolDefinition({
            name: t.name,
            description: t.description ?? "",
            inputSchema: jsonSchemaToZod(t.parameters),
          }),
        );

      const stream = chat({
        adapter: openaiText("gpt-6-luna"),
        messages,
        systemPrompts: [SUBAGENTS_PROMPT, ...systemPrompts],
        tools: [...subagentTools, ...frontendTools],
        abortController,
        threadId: input.threadId, // CHANGED — @tanstack/ai 1.5.0 requires it
        agentLoopStrategy: DEMO_AGENT_LOOP_STRATEGY,
      } as Parameters<typeof chat>[0]);

      return convertStream(stream as AsyncIterable<unknown>, abortController.signal);
    },
  });
}
