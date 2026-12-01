/**
 * Runtime HTTP endpoints — the page's runnable snippet.
 * https://docs.copilotkit.ai/angular/backend/runtime-endpoints
 *
 * "Single-route mode" is a complete Express server (`server.ts (Express)`),
 * verbatim below except that the snippet never calls `app.listen`: the
 * function returns `app` and `server.ts` listens on its own port, so the
 * page's `basePath: "/api/copilotkit"` stays as written.
 *
 * Not mounted (quoted from the doc snapshot on the route page):
 * - "CORS" and "Authenticating requests": `createCopilotExpressHandler({...})`
 *   option fragments over a `runtime` they do not construct; the
 *   `onBeforeHandler` sample also calls `resolveUser` and `userOwnsThread`,
 *   which the page never defines.
 */
import express from "express";
import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { createCopilotExpressHandler } from "@copilotkit/runtime/v2/express";

// runtime-endpoints : "Single-route mode" start
export function singleRouteMode() {
  const runtime = new CopilotRuntime({
    agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  });

  const app = express();
  app.use(
    createCopilotExpressHandler({
      runtime,
      basePath: "/api/copilotkit",
      mode: "single-route",
    }),
  );

  return app;
}
// runtime-endpoints : "Single-route mode" end
