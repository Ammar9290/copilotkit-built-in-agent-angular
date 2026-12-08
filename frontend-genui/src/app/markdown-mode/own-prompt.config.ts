// Markdown mode › Build your own prompt (Angular tab): the provider line, verbatim. The config
// around it is the one of app.config.ts (ADDED).
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL

export const ownPromptConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // ADDED
provideGenerativeUI({ ui: standardUI, transport: "markdown", sendContext: false }),
  ], // ADDED
}; // ADDED
