// Standard catalog › "Use it as it is" (Angular tab, src/app/app.config.ts). The page shows the import
// and the `providers: [...]` lines; the config around them is ADDED.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: used by the snippet, not imported there
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL
// ADDED: "A few things to know" (prose only): Map needs provideGenerativeUIMap(), Chart and Icon need
// provideGenerativeUIChart() and provideGenerativeUIIcons(), from the /map, /chart and /icons entries.
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED
providers: [
  provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // CHANGED: runtimeUrl (doc: "/api/copilotkit"; harness runtime :8462)
  provideGenerativeUI({ ui: standardUI }),
  provideGenerativeUIChart(), // ADDED: prose step, see above
  provideGenerativeUIMap(), // ADDED: prose step, see above
  provideGenerativeUIIcons(), // ADDED: prose step, see above
],
}; // ADDED
