/**
 * Quickstart step "Connect to Copilot Runtime", verbatim:
 * `provideCopilotKit({ runtimeUrl: "http://localhost:8200/api/copilotkit" })`.
 * https://docs.copilotkit.ai/angular
 *
 * One provider at the application root, so a conversation started on any demo
 * route continues on every other route that uses the same agent. The router,
 * error listeners, and hydration providers belong to this harness, not to the
 * doc step.
 *
 * The Built-in Agent and Backend demos switch this root instance to their
 * own runtimes with `CopilotKit.updateRuntime` and switch it back when they
 * close (features/built-in-agent/agent-picker-chat.component.ts).
 */
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideClientHydration } from "@angular/platform-browser";
import { provideRouter, withInMemoryScrolling } from "@angular/router";
import { provideCopilotKit } from "@copilotkit/angular"; // [!code highlight]

import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: "top" })),
    provideClientHydration(),
    // [!code highlight:3]
    provideCopilotKit({
      runtimeUrl: "http://localhost:8450/api/copilotkit", // CHANGED: harness port (doc: 8200), QA-RULES §4
    }),
  ],
};
