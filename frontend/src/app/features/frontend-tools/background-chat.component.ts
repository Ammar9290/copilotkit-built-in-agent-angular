/**
 * Frontend Tools — the registration the page describes in prose:
 * "Register that config from a component or service with
 * `registerFrontendTool(createBackgroundTool(background))`."
 * https://docs.copilotkit.ai/angular/frontend-tools
 *
 * SELF-DEFINED host: the component that owns the `background` signal, binds
 * it to its own style, and holds the default-agent chat that calls the tool.
 * The registration is removed when this component is destroyed.
 */
import { Component, signal } from "@angular/core";
import { CopilotChat, registerFrontendTool } from "@copilotkit/angular";

import { createBackgroundTool, DEFAULT_BACKGROUND } from "./tool-feature-model";

@Component({
  selector: "app-background-chat",
  imports: [CopilotChat],
  host: { class: "block h-full p-4", "[style.background]": "background()" },
  template: `
    <div class="h-full rounded-lg border border-slate-200 bg-white">
      <copilot-chat />
    </div>
  `,
})
export class BackgroundChatComponent {
  protected readonly background = signal(DEFAULT_BACKGROUND);

  constructor() {
    registerFrontendTool(createBackgroundTool(this.background));
  }
}
