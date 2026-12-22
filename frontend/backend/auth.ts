/**
 * Authentication — "Validate every runtime request" (verbatim block below).
 * https://docs.copilotkit.ai/angular/auth
 *
 * ADDED: the page shows only the `createCopilotNodeListener(...)` call; `runtime`
 * and `verifySession` are not on it. `runtime` is the quickstart's runtime
 * (default BuiltInAgent), and `verifySession` accepts the Showcase's demo token
 * (the page's DEMO_AUTH_HEADERS). server.ts serves this listener under /auth on
 * 8450, so it keeps the page's basePath "/api/copilotkit".
 */
import { BuiltInAgent, CopilotRuntime } from "@copilotkit/runtime/v2"; // ADDED
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

// ADDED: the quickstart's runtime and agent.
const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({
      model: "openai:gpt-6-luna",
      prompt: "You are a helpful assistant for an Angular app.",
    }),
  },
});
// ADDED: the page never defines verifySession; accept the Showcase's demo token only.
const verifySession = async (token: string) => (token === "demo-token-123" ? { userId: "demo" } : null);

export function authListener() {
  const listener = createCopilotNodeListener({
    runtime,
    basePath: "/api/copilotkit",
    cors: true,
    hooks: {
      onRequest: async ({ request }) => {
        const token = request.headers
          .get("authorization")
          ?.replace(/^Bearer\s+/i, "");
        const session = token ? await verifySession(token) : null;

        if (!session) {
          throw new Response("Unauthorized", { status: 401 });
        }
      },
    },
  });
  return listener;
}
