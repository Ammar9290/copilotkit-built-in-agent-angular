/**
 * Headless Interrupts — "Handle an interrupt from the store", verbatim.
 * https://docs.copilotkit.ai/angular/human-in-the-loop/headless
 * (src/app/ticket-approval.component.ts)
 *
 * `injectAgentStore("ticketing")` resolves because server.ts registers a
 * `ticketing` agent.
 */
import { Component } from "@angular/core";
import { injectAgentStore } from "@copilotkit/angular";

@Component({
  selector: "app-ticket-approval",
  template: `
    @let interrupts = store().interruptController;

    @if (interrupts.hasInterrupt()) {
      <section>
        <p>{{ interrupts.interrupt()?.message }}</p>
        <button type="button" (click)="interrupts.resolve({ approved: true })">
          Approve
        </button>
        <button type="button" (click)="interrupts.cancel()">Reject</button>
      </section>
    }
  `,
})
export class TicketApprovalComponent {
  protected readonly store = injectAgentStore("ticketing");
}
