// Markdown mode › Turn it on (Angular tab, src/app/app.config.ts). The page shows the imports and the
// `providers: [...]` lines; the config around them is ADDED.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED
providers: [
  provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // CHANGED: runtimeUrl (doc: "/api/copilotkit"; harness runtime :8462)
  provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
],
}; // ADDED
