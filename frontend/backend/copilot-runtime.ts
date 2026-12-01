/**
 * Copilot Runtime — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/backend/copilot-runtime
 *
 * The page's runtime samples are Next.js route files
 * (`app/api/copilotkit/[[...slug]]/route.ts`) that end in
 * `export const GET = handler; export const POST = handler; …`. A route file
 * cannot exist in an Angular app, so each sample's body sits verbatim inside a
 * function that returns the `handler` instead of exporting it per method.
 * `server.ts` mounts each handler on its own port with
 * `createCopilotNodeHandler`, so the page's `basePath: "/api/copilotkit"`
 * stays exactly as written.
 *
 * Not mounted (the route page quotes them from the doc snapshot):
 * - "Which name identifies an agent": `new HttpAgent({ url:
 *   "http://localhost:8000/" })` — no AG-UI server runs there.
 * - A2UI, mcpApps, forwardHeaders: option fragments on `myAgent`, which the
 *   page never defines.
 */
import {
  BuiltInAgent,
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

// copilot-runtime : "Setting up the runtime" start
export function settingUpTheRuntime() {
  const runtime = new CopilotRuntime({
    agents: {
      // your agents go here
    },
    runner: new InMemoryAgentRunner(),
  });

  const handler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit",
  });

  // export const GET = handler; … — Next.js route exports, returned instead.
  return handler;
}
// copilot-runtime : "Setting up the runtime" end

/**
 * "The default agent" shows only the `CopilotRuntime` construction. The
 * handler is the one from "Setting up the runtime" (marked FROM SETUP STEP).
 */
// copilot-runtime : "The default agent" start
export function theDefaultAgent() {
  const runtime = new CopilotRuntime({
    agents: {
      // Frontend components use this agent unless given another agentId.
      default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
    },
  });

  // FROM SETUP STEP ("Setting up the runtime")
  const handler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit",
  });

  return handler;
}
// copilot-runtime : "The default agent" end
