// Open Generative UI — src/app/app.config.ts, verbatim except the runtime URL.
// https://docs.copilotkit.ai/angular/generative-ui/open-generative-ui
// HARNESS: mounted as the providers of the generative-ui/open-generative-ui/demo route (app.routes.ts)
// with its own CopilotKit instance, so it acts as that route's app root and the other demos keep theirs.
import { ApplicationConfig } from "@angular/core";
import {
  provideCopilotKit,
  type SandboxFunction,
} from "@copilotkit/angular";
import { z } from "zod";

const dashboardFilterParameters = z.object({ filter: z.string() });

const setDashboardFilter: SandboxFunction = {
  name: "setDashboardFilter",
  description: "Set the active dashboard filter",
  parameters: dashboardFilterParameters,
  handler: async (args) => {
    const { filter } = dashboardFilterParameters.parse(args);
    sessionStorage.setItem("dashboard-filter", filter);
    return { applied: filter };
  },
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({
      runtimeUrl: "http://localhost:8450/api/copilotkit", // CHANGED: harness port (doc: "/api/copilotkit"; ng serve has no proxy)
      openGenerativeUI: {
        sandboxFunctions: [setDashboardFilter],
      },
    }),
  ],
};
