// Transports (Angular tab). Each config is one provider line of the page, verbatim; the
// `provideCopilotKit` line and the config around it are ADDED (the Catalogs page's provider lines).
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { GENUI_RUNTIME_URL, TRANSPORTS_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URLs

// Tool transport.
export const toolConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // ADDED
provideGenerativeUI({ ui: standardUI }),
  ], // ADDED
}; // ADDED

// Markdown transport.
export const markdownConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // ADDED
provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
  ], // ADDED
}; // ADDED

// Only some agents. This chat talks to `default`, so it gets no catalog, guide or render_ui.
export const agentIdsConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // ADDED
provideGenerativeUI({ ui: standardUI, agentIds: ["shop"] }),
  ], // ADDED
}; // ADDED

// Tool transport against the page's runtime with `generativeUI: true` (frontend-genui/harness-runtime.ts).
export const runtimeTrueConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: TRANSPORTS_RUNTIME_URL }), // ADDED
provideGenerativeUI({ ui: standardUI }),
  ], // ADDED
}; // ADDED
