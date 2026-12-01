/**
 * CSS Customization — the feature host the page asks for.
 * https://docs.copilotkit.ai/angular/custom-look-and-feel/css
 *
 * SELF-DEFINED host. The page's CSS is verbatim in src/styles.css; it says
 * "Put a scope class on your feature host so the change stays local" but shows
 * no host. This component is that host: the `support-chat` class around the
 * prebuilt chat from Prebuilt Components' "Add an inline chat", which the page
 * names as the thing it restyles.
 */
import { Component } from "@angular/core";

import { SupportChatComponent } from "../prebuilt-components/support-chat.component";

@Component({
  selector: "app-css-scoped-chat",
  imports: [SupportChatComponent],
  host: { class: "support-chat block" },
  template: `<app-support-chat />`,
})
export class CssScopedChatComponent {}
