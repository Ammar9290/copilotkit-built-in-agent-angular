/**
 * Multimodal Attachments — "Enable attachments", verbatim.
 * https://docs.copilotkit.ai/angular/multimodal-attachments
 * (src/app/media-chat.component.ts)
 *
 * Without `onUpload`, files are read as base64 and travel inline with the
 * message to the quickstart's `default` BuiltInAgent (openai:gpt-6-luna).
 */
import { Component } from "@angular/core";
import {
  CopilotChat,
  type AttachmentsConfig,
} from "@copilotkit/angular";

@Component({
  selector: "app-media-chat",
  imports: [CopilotChat],
  host: { class: "block h-full" }, // ADDED: fills the demo frame
  template: `
    <copilot-chat [attachments]="attachments" />
  `,
})
export class MediaChatComponent {
  protected readonly attachments: AttachmentsConfig = {
    enabled: true,
    accept: "image/*,application/pdf",
    maxSize: 10 * 1024 * 1024,
    onUploadFailed: (error) => {
      console.error(error.reason, error.message);
    },
  };
}
