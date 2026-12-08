// Surfaces › When a component fails (Angular tab, src/app/app.config.ts). The page shows the
// `provideGenerativeUI({...})` call only; the config around it and `provideCopilotKit` are ADDED (the
// Catalogs page's provider lines). `MyFallback` is never shown: a stand-in.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { GENUI_RUNTIME_URL } from "../../subpages/harness"; // ADDED: harness runtime URL
import { MyFallback } from "../../subpages/stand-ins"; // ADDED: stand-in, never defined on the page
import { shopUI } from "./shop-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [ // ADDED
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), // ADDED: CHANGED runtimeUrl (doc: "/api/copilotkit"; harness runtime :8462)
provideGenerativeUI({
  ui: shopUI,
  onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
  // A component with the inputs `message` and `componentId`, and
  // `retry` if it declares it.
  errorFallback: MyFallback,
}),
  ], // ADDED
}; // ADDED
