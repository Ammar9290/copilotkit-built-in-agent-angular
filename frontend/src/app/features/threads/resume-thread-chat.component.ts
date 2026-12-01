/**
 * Headless Threads — the page's one-line template, given a host.
 * https://docs.copilotkit.ai/angular/headless-threads
 *
 * The `<copilot-chat>` line is verbatim. SELF-DEFINED: the page binds
 * `selectedThreadId()` without declaring it; this host declares it as a
 * signal. Nothing sets it, because the page's ThreadListComponent only logs
 * the id it is given.
 */
import { Component, signal } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

@Component({
  selector: "app-resume-thread-chat",
  imports: [CopilotChat],
  template: `<copilot-chat agentId="support" [threadId]="selectedThreadId()" />`,
})
export class ResumeThreadChatComponent {
  readonly selectedThreadId = signal<string | undefined>(undefined);
}
