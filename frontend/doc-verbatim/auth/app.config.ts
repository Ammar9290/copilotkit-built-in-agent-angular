// Authentication — "Send the current session", verbatim (src/app/app.config.ts).
// https://docs.copilotkit.ai/angular/auth
// Quoted, not mounted: readSessionToken() is never defined on the page. The demo sends the same
// header through the page's updateRuntime snippet (src/app/features/auth/auth-chat.component.ts).
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({
      runtimeUrl: "/api/copilotkit",
      headers: {
        Authorization: `Bearer ${readSessionToken()}`,
      },
    }),
  ],
};
