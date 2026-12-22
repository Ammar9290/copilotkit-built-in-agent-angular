/**
 * A2UI — the page's provider snippet as far as it can be mounted.
 * https://docs.copilotkit.ai/angular/generative-ui/a2ui
 *
 * The page passes `catalog: productCatalog`, which it never defines (FINDINGS.md #9). Without that
 * line this is the page's `provideCopilotKit` call; the verbatim one is in doc-verbatim/a2ui/.
 * The page says: "A catalog is required: without one, A2UI stays off even when the runtime enables
 * it". The runtime here does enable it (`a2ui: {}` from the Copilot Runtime page, frontend/server.ts).
 */
import { CopilotKit, provideCopilotKit } from "@copilotkit/angular";

export const a2uiProviders = [
  provideCopilotKit({
    runtimeUrl: "http://localhost:8450/api/copilotkit-a2ui", // CHANGED: harness runtime with a2ui: {} (doc: "/api/copilotkit")
    a2ui: {
      // catalog: productCatalog, — CHANGED: removed, productCatalog is never defined on the page
      recovery: { showAfterMs: 2_000, showAfterAttempts: 2 },
    },
  }),
  CopilotKit, // ADDED: a route-level CopilotKit instance, so the demo route reads this config like an app root
];
