/**
 * HITL Overview — the component that owns the decision UI.
 * https://docs.copilotkit.ai/angular/human-in-the-loop
 *
 * SELF-DEFINED. The page says "Register the tool from the component or
 * service that owns the decision UI" and shows ApprovalToolsService with a
 * plain `@Injectable()` (not providedIn root), so something has to provide
 * and inject it. This component does both, and holds the chat where the
 * approval card appears.
 */
import { Component, inject } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

import { ApprovalToolsService } from "./approval-tools.service";

@Component({
  selector: "app-approval-chat",
  imports: [CopilotChat],
  providers: [ApprovalToolsService],
  host: { class: "block h-full" },
  template: `<copilot-chat />`,
})
export class ApprovalChatComponent {
  private readonly approvalTools = inject(ApprovalToolsService);
}
