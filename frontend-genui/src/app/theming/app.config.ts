// Theming (Angular tab, src/app/app.config.ts). The page shows the `provideGenerativeUI({...})` call;
// the config around it and `provideCopilotKit` are ADDED.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL

export const appConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // ADDED: CHANGED runtimeUrl (doc: "/api/copilotkit"; harness runtime :8462)
provideGenerativeUI({
  ui: standardUI,
  theme: {
    "--a2ui-color-accent": "#d97706",
    "--a2ui-font-family": "Inter, sans-serif",
    "--a2ui-radius-md": "10px",
  },
}),
  ], // ADDED
}; // ADDED
