import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
// ADDED: the page's optional step, given in prose only ("Then add provideGenerativeUIChart(),
// provideGenerativeUIMap() and provideGenerativeUIIcons() from the /chart, /map and /icons entries
// of @copilotkit/angular/generative-ui"); the page shows no code for where they go.
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8461/api/copilotkit" }), // CHANGED: harness port (doc: 8200), QA-RULES §4
    provideGenerativeUI({ ui: standardUI }),
    provideGenerativeUIChart(), // ADDED: optional step (prose), see above
    provideGenerativeUIMap(), // ADDED: optional step (prose), see above
    provideGenerativeUIIcons(), // ADDED: optional step (prose), see above
  ],
};
