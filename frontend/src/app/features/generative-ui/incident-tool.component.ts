/**
 * Components as Tools — the `registerComponent({...})` call, verbatim.
 * https://docs.copilotkit.ai/angular/generative-ui/tool-based
 *
 * The page shows the call bare. It has to run in an injection context, so
 * SELF-DEFINED: this component's constructor is that context, and its
 * template is the default-agent chat the registration shows up in. The
 * imports are the ones the call needs.
 */
import { Component } from "@angular/core";
import { CopilotChat, registerComponent } from "@copilotkit/angular";
import { z } from "zod";

import { IncidentCardComponent } from "./incident-card.component";

@Component({
  selector: "app-incident-tool",
  imports: [CopilotChat],
  host: { class: "block h-full" },
  template: `<copilot-chat />`,
})
export class IncidentToolComponent {
  constructor() {
    registerComponent({
      name: "show_incident",
      description: "Show one incident from the incident table.",
      parameters: z.object({
        id: z.string().describe("The incident id, such as INC-4711"),
        severity: z.string().describe("One of sev1, sev2, sev3"),
      }),
      component: IncidentCardComponent,
    });
  }
}
