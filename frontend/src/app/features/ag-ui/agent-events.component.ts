/**
 * Connect AG-UI agents — "Subscribing to AG-UI events".
 * https://docs.copilotkit.ai/angular/backend/ag-ui
 *
 * The page shows class members only (a field, the store, a constructor). They
 * are verbatim below. SELF-DEFINED: the @Component around them, the imports
 * they need, and an empty template — the snippet logs to the browser console
 * and renders nothing.
 */
import { Component, DestroyRef, inject } from "@angular/core";
import { injectAgentStore } from "@copilotkit/angular";

@Component({
  selector: "app-agent-events",
  template: ``,
})
export class AgentEventsComponent {
  private readonly destroyRef = inject(DestroyRef);
  readonly store = injectAgentStore("research-agent");

  constructor() {
    const subscription = this.store().agent.subscribe({
      onTextMessageContentEvent({ textMessageBuffer }) {
        console.log("Streaming text:", textMessageBuffer);
      },
      onToolCallEndEvent({ toolCallName, toolCallArgs }) {
        console.log("Tool called:", toolCallName, toolCallArgs);
      },
      onStateChanged({ agent }) {
        console.log("State changed:", agent.state);
      },
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
