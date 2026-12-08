// ADDED (harness): Markdown mode › Where the UI renders: "On the page. A block with a target,
// ```a2ui target=featured, renders in <copilot-generative-ui-surface id="featured">". The page
// prints no code for it; this variant mounts that element next to the chat.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui";
import { HarnessBar } from "../../subpages/harness";

@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat, CopilotGenerativeUISurface],
  template: `
    <div class="harness-shell">
      <harness-bar />
      <div class="harness-split">
        <div class="harness-page">
          <section>
            <h2>Target <code>featured</code></h2>
            <copilot-generative-ui-surface id="featured" description="The featured area of the page." />
          </section>
        </div>
        <div class="harness-chat"><copilot-chat /></div>
      </div>
    </div>
  `,
})
export class TargetDemo {}
