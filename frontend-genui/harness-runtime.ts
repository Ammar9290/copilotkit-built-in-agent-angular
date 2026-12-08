/**
 * ADDED (harness, 2026-12-08): the Copilot Runtime of the Components and surfaces SUB-PAGES (Surfaces,
 * Catalogs, Standard catalog, State and actions, Theming, Transports, Markdown mode, Adopt from A2UI).
 *
 * The sub-pages publish no server code: they build on the app of the main page. The main page's own
 * server.ts (:8461) does not start (FINDINGS.md #8), so, as the React harness points its sub-pages at
 * the repo's own runtime route, the sub-pages here run on this repo's own agent: the Angular
 * quickstart's BuiltInAgent (frontend/server.ts, "Create the Copilot Runtime"), copied unchanged. It is
 * its own process on :8462 because frontend/server.ts also starts eight snippet runtimes and the
 * Intelligence client, none of which these pages use.
 *
 *   /api/copilotkit             every sub-page (runtime with no generativeUI option: the default,
 *                               "for every run that carries a tool-transport catalog")
 *   /api/copilotkit-transports  Transports › Tool transport: the page's `generativeUI: true` runtime
 */
import { createServer } from "node:http";
import { BuiltInAgent, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

// The Angular quickstart's agent (frontend/server.ts), unchanged.
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  prompt: "You are a helpful assistant for an Angular app.",
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
});

// Transports › Tool transport (app/api/copilotkit/route.ts on the page), verbatim.
const transportsRuntime = new CopilotRuntime({
  agents: { default: agent },
  generativeUI: true,
});

const listener = createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true });
const transportsListener = createCopilotNodeListener({
  runtime: transportsRuntime,
  basePath: "/api/copilotkit-transports",
  cors: true,
});

const port = Number(process.env["PORT"] ?? 8462); // HARNESS: sub-pages runtime port (QA-RULES §4)

createServer((req, res) =>
  req.url?.startsWith("/api/copilotkit-transports") ? transportsListener(req, res) : listener(req, res),
).listen(port, () => {
  console.log(`Components and surfaces sub-pages runtime at http://localhost:${port}/api/copilotkit`);
  console.log(`  Transports (generativeUI: true) at http://localhost:${port}/api/copilotkit-transports`);
  if (!process.env["OPENAI_API_KEY"]) console.warn("OPENAI_API_KEY is not set: every run fails.");
});
