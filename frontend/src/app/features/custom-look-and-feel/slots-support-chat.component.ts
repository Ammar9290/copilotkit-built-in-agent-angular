/**
 * Slots (Subcomponents) — "Replace an assistant message", verbatim.
 * https://docs.copilotkit.ai/angular/custom-look-and-feel/slots
 * (src/app/support-chat.component.ts)
 *
 * Same file name and class name as Prebuilt Components' support chat on the
 * doc site; it lives under its own file name here so both can exist.
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CustomAssistantMessageComponent } from "./custom-assistant-message.component";

@Component({
  selector: "app-support-chat",
  imports: [CopilotChat],
  template: `
    <copilot-chat
      [assistantMessageComponent]="assistantMessageComponent"
      assistantMessageClass="support-answer"
    />
  `,
})
export class SupportChatComponent {
  protected readonly assistantMessageComponent =
    CustomAssistantMessageComponent;
}
