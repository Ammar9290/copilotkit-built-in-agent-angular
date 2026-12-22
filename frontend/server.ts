/**
 * Copilot Runtime for this harness.
 *
 * The first block is the Angular quickstart's "Create the Copilot Runtime"
 * step (https://docs.copilotkit.ai/angular), registering CopilotKit's own
 * `BuiltInAgent` as `default`. There is no separate agent process:
 * `BuiltInAgent` calls the model provider from this file.
 *
 * Everything after it is ADDED by the harness, and says so:
 * - CopilotKit Intelligence (threads), as wired in this repo before the docs
 *   changed — the Threads Drawer and Headless Threads pages need it.
 * - More agents under the names the frontend pages address (`support`,
 *   `ticketing`, `research-agent`, `weather`).
 * - A second runtime for the Built-in Agent and factory-mode pages, and one
 *   runtime per Backend-page snippet that constructs its own.
 */
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import {
  BuiltInAgent,
  CopilotKitIntelligence,
  CopilotRuntime,
} from "@copilotkit/runtime/v2";
import {
  createCopilotNodeHandler,
  createCopilotNodeListener,
} from "@copilotkit/runtime/v2/node";

import * as advancedConfiguration from "./agents/advanced-configuration";
import * as mcpServers from "./agents/mcp-servers";
import * as modelSelection from "./agents/model-selection";
import * as serverTools from "./agents/server-tools";
import * as agentRunner from "./backend/agent-runner";
import * as copilotRuntime from "./backend/copilot-runtime";
import * as customAgent from "./backend/custom-agent";
import * as runtimeEndpoints from "./backend/runtime-endpoints";
import { authListener } from "./backend/auth"; // ADDED: Authentication page
import { createTranscriptionService } from "./lib/transcription-service"; // ADDED: Voice page (generic /voice backend)

// ---------------------------------------------------------------------------
// QUICKSTART — "Create the Copilot Runtime", verbatim agent.
// ---------------------------------------------------------------------------
const quickstartAgent = () =>
  new BuiltInAgent({
    model: "openai:gpt-6-luna",
    prompt: "You are a helpful assistant for an Angular app.",
  });

// ---------------------------------------------------------------------------
// ADDED — CopilotKit Intelligence, kept from this repo's previous setup.
// ---------------------------------------------------------------------------
// Create the Intelligence client with your project API key. Keep this key on the server.
const intelligence = new CopilotKitIntelligence({
  apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
});

/**
 * The Intelligence quickstart leaves `authenticateApplicationUser` to the app.
 * This harness has no login, so it uses the fixed identity the doc allows
 * "only for a local, single-user demo".
 */
async function authenticateApplicationUser(_request: Request) {
  return { id: "local-user", name: "Local User" };
}

const runtime = new CopilotRuntime({
  agents: {
    default: quickstartAgent(),
    // ADDED — agent names the Angular pages address. Each is the quickstart
    // agent under another key, so the page's snippet runs as written:
    // `agentId="support"` (Prebuilt Components, Threads Drawer, Headless
    // Threads), `injectAgentStore("ticketing")` (Headless Interrupts),
    // `injectAgentStore("research-agent")` (Connect AG-UI agents).
    support: quickstartAgent(),
    ticketing: quickstartAgent(),
    "research-agent": quickstartAgent(),
    // ADDED — Tool Call Rendering's `registerRenderToolCall` renders a tool
    // the server owns. This is Server Tools' "Defining a tool" agent, verbatim.
    weather: serverTools.definingATool(),
  },
  // Pass the Intelligence client to the runtime
  intelligence,
  // Identify the user from a verified session or token
  identifyUser: async (request) => {
    const user = await authenticateApplicationUser(request);
    if (!user) throw new Error("Unauthorized");
    return { id: user.id, name: user.name };
  },
});

// ---------------------------------------------------------------------------
// ADDED — the Built-in Agent pages (Server Tools, MCP Servers, Model
// Selection, Advanced Configuration) and the factory-mode page show only
// `new BuiltInAgent({...})`. Every runnable snippet is registered under its own
// key on a runtime without Intelligence: registered next to Intelligence,
// this many extra agents made the browser time out joining the run's realtime
// channel on every route.
// ---------------------------------------------------------------------------
const builtInAgentPages = {
  "server-tools": serverTools.definingATool(),
  "mcp-sse": mcpServers.sseTransport(),
  "mcp-sse-auth": mcpServers.authenticationHeaders(),
  "mcp-http": mcpServers.httpTransport(),
  "mcp-multiple": mcpServers.multipleServers(),
  "mcp-collisions": mcpServers.toolNameCollisions(),
  "mcp-with-server-tools": mcpServers.combiningWithServerTools(),
  "model-openai": modelSelection.openAi(),
  "model-anthropic": modelSelection.anthropic(),
  "model-google": modelSelection.google(),
  "model-minimax": modelSelection.miniMax(),
  "model-api-key": modelSelection.apiKeyInConfiguration(),
  "model-openrouter": modelSelection.openRouter(),
  "adv-tool-choice": advancedConfiguration.toolChoice(),
  "adv-system-prompt": advancedConfiguration.systemPrompt(),
  "adv-generation": advancedConfiguration.generationParameters(),
  "adv-openai-reasoning": advancedConfiguration.openAiReasoningEffort(),
  "adv-anthropic-thinking": advancedConfiguration.anthropicAdaptiveThinking(),
  "adv-overridable": advancedConfiguration.overridableProperties(),
  "adv-message-forwarding": advancedConfiguration.messageForwarding(),
  "adv-url-download": advancedConfiguration.urlAttachments(),
  "factory-aisdk": customAgent.quickStartAiSdk(),
  "factory-custom": customAgent.quickStartCustom(),
  "factory-tools-aisdk": customAgent.withToolsAiSdk(),
  "factory-tools-custom": customAgent.withToolsCustom(),
  "factory-reasoning-aisdk": customAgent.withReasoningAiSdk(),
  "factory-system-aisdk": customAgent.withSystemPromptAiSdk(),
  "factory-props-aisdk": customAgent.withForwardedPropsAiSdk(),
};

/**
 * "User-managed MCP clients" and "Tool caching" connect to the MCP server
 * before their agent exists. If `../mcp-server` is not up yet, only those keys
 * are missing — the rest keeps serving — and the next request tries again.
 */
const lazyAgents: Record<string, () => Promise<BuiltInAgent>> = {
  "mcp-clients": mcpServers.userManagedMcpClients,
  "mcp-tool-caching": mcpServers.toolCaching,
};
const lazyResolved = new Map<string, Promise<BuiltInAgent>>();
async function resolveLazyAgents(): Promise<Record<string, BuiltInAgent>> {
  const out: Record<string, BuiltInAgent> = {};
  for (const [key, create] of Object.entries(lazyAgents)) {
    if (!lazyResolved.has(key)) lazyResolved.set(key, create());
    try {
      out[key] = await lazyResolved.get(key)!;
    } catch (error) {
      lazyResolved.delete(key);
      console.error(`[${key}] could not connect to the MCP server:`, (error as Error).message);
    }
  }
  return out;
}

/**
 * Factory mode's TanStack AI tabs. The @tanstack/ai packages are ESM-only and
 * this runtime is CommonJS, so they load through a dynamic import() of an
 * .mts file; if that fails, only these keys are missing.
 */
const tanStackAgents: Promise<Record<string, BuiltInAgent>> = import(
  "./backend/custom-agent-tanstack.mts"
)
  .then((m) => ({
    "factory-tanstack": m.quickStartTanStack(),
    "factory-tools-tanstack": m.withToolsTanStack(),
    "factory-reasoning-tanstack": m.withReasoningTanStack(),
    "factory-system-tanstack": m.withSystemPromptTanStack(),
    "factory-props-tanstack": m.withForwardedPropsTanStack(),
  }))
  .catch((error: Error) => {
    console.error("[factory-*-tanstack] could not load the TanStack AI samples:", error.message);
    return {};
  });

/**
 * Sub-agents — the backend of the doc page's live demo, ported from the
 * CopilotKit Showcase (see backend/subagents.mts). TanStack AI again, so it
 * loads the same way.
 */
const subagentsAgent: Promise<Record<string, BuiltInAgent>> = import("./backend/subagents.mts")
  .then((m) => ({ subagents: m.createSubagentsAgent() }))
  .catch((error: Error) => {
    console.error("[subagents] could not load the ported Showcase agent:", error.message);
    return {};
  });

const builtInAgentRuntime = new CopilotRuntime({
  agents: async () => ({
    ...builtInAgentPages,
    ...(await tanStackAgents),
    ...(await subagentsAgent),
    ...(await resolveLazyAgents()),
  }),
});

// ---------------------------------------------------------------------------
// Mounting.
// ---------------------------------------------------------------------------
const port = Number(process.env["PORT"] ?? 8450); // CHANGED: harness port (doc: 8200), QA-RULES §4

const listener = createCopilotNodeListener({
  runtime,
  basePath: "/api/copilotkit",
  cors: true,
});

const builtInAgentListener = createCopilotNodeListener({
  runtime: builtInAgentRuntime,
  basePath: "/api/copilotkit-builtin",
  cors: true,
});

// ---------------------------------------------------------------------------
// ADDED 2026-12-22 — runtimes for the Voice, A2UI and Authentication pages.
// ---------------------------------------------------------------------------
// Voice: the Angular page's "Voice backend setup" link opens the generic /voice
// page, whose backend is a Next.js route (`createCopilotRuntimeHandler`, basePath
// "/api/copilotkit-voice"). Ported to a Node listener; the agent is the
// quickstart's (the page's `createBuiltInAgent()` is a demo helper it never shows).
const voiceRuntime = new CopilotRuntime({
  agents: { default: quickstartAgent() },
  transcriptionService: createTranscriptionService(),
});
const voiceListener = createCopilotNodeListener({
  runtime: voiceRuntime,
  basePath: "/api/copilotkit-voice",
  cors: true,
});

// A2UI: the A2UI page shows no runtime step; the Copilot Runtime page's
// "Pass `a2ui: {}`" is used, on its own path.
const a2uiRuntime = new CopilotRuntime({
  agents: { default: quickstartAgent() },
  a2ui: {}, // enables A2UI rendering for all agents
});
const a2uiListener = createCopilotNodeListener({
  runtime: a2uiRuntime,
  basePath: "/api/copilotkit-a2ui",
  cors: true,
});

// Authentication: the page's onRequest-hook listener, under /auth so it keeps
// the page's basePath "/api/copilotkit".
const authPageListener = authListener();

// The quickstart's `createServer(createCopilotNodeListener(...)).listen(port)`,
// with more listeners routed by path.
createServer((req, res) => {
  if (req.url?.startsWith("/api/copilotkit-builtin")) return builtInAgentListener(req, res);
  if (req.url?.startsWith("/api/copilotkit-voice")) return voiceListener(req, res);
  if (req.url?.startsWith("/api/copilotkit-a2ui")) return a2uiListener(req, res);
  if (req.url?.startsWith("/auth/")) {
    req.url = req.url.slice("/auth".length);
    return authPageListener(req, res);
  }
  return listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
  console.log(`Built-in Agent pages runtime at http://localhost:${port}/api/copilotkit-builtin`);
  if (!process.env["OPENAI_API_KEY"]) {
    console.warn("OPENAI_API_KEY is not set — every openai: agent fails on its first message.");
  }
});

/**
 * ADDED — permissive CORS around a doc snippet's handler. The Backend pages'
 * samples are same-origin Next.js routes and set no CORS; here the browser on
 * :4350 calls them on their own ports, so the harness answers preflights and
 * adds the headers. The snippet's handler itself is untouched.
 */
function withCors(handle: (req: IncomingMessage, res: ServerResponse) => unknown) {
  return (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin ?? "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
    res.setHeader(
      "Access-Control-Allow-Headers",
      req.headers["access-control-request-headers"] ?? "*",
    );
    if (req.method === "OPTIONS") {
      res.writeHead(204).end();
      return;
    }
    return handle(req, res);
  };
}

/**
 * One port per Backend-page snippet that builds its own runtime, so each keeps
 * the page's `basePath: "/api/copilotkit"`. A snippet that throws while being
 * constructed is logged and skipped; the rest keep serving.
 */
export const SNIPPET_RUNTIMES: Array<{ port: number; name: string; create: () => Parameters<typeof createCopilotNodeHandler>[0] }> = [
  { port: 8452, name: "Copilot Runtime — Setting up the runtime", create: copilotRuntime.settingUpTheRuntime }, // CHANGED: harness port (doc: 8210), QA-RULES §4
  { port: 8453, name: "Copilot Runtime — The default agent", create: copilotRuntime.theDefaultAgent }, // CHANGED: harness port (doc: 8211), QA-RULES §4
  { port: 8455, name: "AgentRunner — Choosing a runner", create: agentRunner.choosingARunner }, // CHANGED: harness port (doc: 8213), QA-RULES §4
  { port: 8456, name: "AgentRunner — Bounding in-memory history", create: agentRunner.boundingInMemoryHistory }, // CHANGED: harness port (doc: 8214), QA-RULES §4
  { port: 8457, name: "AgentRunner — SqliteAgentRunner", create: agentRunner.sqliteRunner }, // CHANGED: harness port (doc: 8215), QA-RULES §4
  { port: 8458, name: "AgentRunner — onConcurrentRun: supersede", create: agentRunner.supersedeConcurrentRuns }, // CHANGED: harness port (doc: 8216), QA-RULES §4
  { port: 8459, name: "AgentRunner — MyRunner", create: agentRunner.extendingARunner }, // CHANGED: harness port (doc: 8217), QA-RULES §4
];

for (const snippet of SNIPPET_RUNTIMES) {
  try {
    const handle = createCopilotNodeHandler(snippet.create());
    createServer(withCors(handle)).listen(snippet.port, () =>
      console.log(`  ${snippet.name}: http://localhost:${snippet.port}/api/copilotkit`),
    );
  } catch (error) {
    console.error(`[${snippet.name}] failed to start:`, (error as Error).message);
  }
}

// Runtime HTTP endpoints — "Single-route mode" (Express, permissive CORS by default).
const SINGLE_ROUTE_PORT = 8451; // CHANGED: harness port (doc: 8201), QA-RULES §4
try {
  runtimeEndpoints.singleRouteMode().listen(SINGLE_ROUTE_PORT, () =>
    console.log(`  Runtime HTTP endpoints — Single-route mode (Express): http://localhost:${SINGLE_ROUTE_PORT}/api/copilotkit`),
  );
} catch (error) {
  console.error("[Single-route mode] failed to start:", (error as Error).message);
}
