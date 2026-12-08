// Catalogs › Create a catalog › "Then give it to the provider" (Angular tab, src/app/app.config.ts).
// The page shows the `providers: [...]` lines only; the imports and the `appConfig` around them are ADDED.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the providers lines
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: the page shows only the providers lines
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED: the page shows only the providers lines
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL
import { shopUI } from "./shop-ui"; // ADDED: the page shows only the providers lines

export const appConfig: ApplicationConfig = { // ADDED: the page shows only the providers lines
providers: [
  provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // CHANGED: runtimeUrl (doc: "/api/copilotkit"; harness runtime :8462)
  provideGenerativeUI({ ui: shopUI }),
],
}; // ADDED
