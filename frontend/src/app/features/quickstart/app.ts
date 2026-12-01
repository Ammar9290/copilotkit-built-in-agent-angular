/**
 * Quickstart step "Add the chat UI", verbatim.
 * https://docs.copilotkit.ai/angular
 *
 * The doc mounts this as the application root (`selector: "app-root"`,
 * `src/app/app.ts`). This harness already has a root, so only the selector
 * and class name differ; the imports and template are unchanged.
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular"; // [!code highlight]

@Component({
  selector: "app-quickstart-chat",
  imports: [CopilotChat], // [!code highlight]
  template: `
    <!-- [!code highlight:3] -->
    <div style="height: 100vh">
      <copilot-chat />
    </div>
  `,
})
export class QuickstartApp {}
