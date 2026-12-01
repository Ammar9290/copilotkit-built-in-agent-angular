/**
 * Prebuilt Components — "Add an inline chat", verbatim.
 * https://docs.copilotkit.ai/angular/prebuilt-components
 * (src/app/support-chat.component.ts)
 *
 * `agentId="support"` resolves because server.ts registers a `support` agent.
 */
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

@Component({
  selector: "app-support-chat",
  imports: [CopilotChat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="chat-shell" aria-label="Support assistant">
      <copilot-chat agentId="support" />
    </section>
  `,
  styles: `
    .chat-shell {
      height: min(48rem, 80vh);
      overflow: hidden;
      border: 1px solid #dbe3eb;
      border-radius: 1rem;
    }
  `,
})
export class SupportChatComponent {}
