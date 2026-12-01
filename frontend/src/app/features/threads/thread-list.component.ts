/**
 * Headless Threads — "Resume a specific thread", verbatim.
 * https://docs.copilotkit.ai/angular/headless-threads
 * (src/app/thread-list.component.ts)
 *
 * `select()` only logs the id, exactly as published ("Store this id and bind
 * it to CopilotChat's threadId input"). Clicking a thread therefore does not
 * switch the chat next to it.
 */
import { Component } from "@angular/core";
import { injectThreads } from "@copilotkit/angular";

@Component({
  selector: "app-thread-list",
  template: `
    <button type="button" (click)="threads.startNewThread()">
      New conversation
    </button>

    @if (threads.isLoading()) {
      <p>Loading conversations…</p>
    } @else {
      @for (thread of threads.threads(); track thread.id) {
        <button type="button" (click)="select(thread.id)">
          {{ thread.name ?? "Untitled conversation" }}
        </button>
      }
    }

    @if (threads.listError()) {
      <button type="button" (click)="threads.refetchThreads()">Retry</button>
    }
  `,
})
export class ThreadListComponent {
  readonly threads = injectThreads({
    agentId: "support",
    limit: 20,
  });

  protected select(threadId: string): void {
    // Store this id and bind it to CopilotChat's threadId input.
    console.log(threadId);
  }
}
