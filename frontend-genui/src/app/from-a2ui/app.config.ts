// Adopt from A2UI › Before and after › After (Angular tab), verbatim apart from runtimeUrl. The
// config around it is ADDED. ("Before", `a2ui: { catalog: myCatalog }`, is the old a2ui renderer and
// is not mounted.)
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL
import { appUI } from "./app-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // CHANGED: runtimeUrl (doc: "/api/copilotkit"; harness runtime :8462)
provideGenerativeUI({ ui: appUI }),
  ], // ADDED
}; // ADDED
