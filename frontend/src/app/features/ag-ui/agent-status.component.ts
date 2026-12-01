/**
 * Connect AG-UI agents — "Accessing your agent with injectAgentStore",
 * verbatim. https://docs.copilotkit.ai/angular/backend/ag-ui
 * (src/app/agent-status.component.ts)
 *
 * `injectAgentStore("research-agent")` resolves because server.ts registers
 * a `research-agent` agent.
 */
import { Component, computed } from "@angular/core";
import { injectAgentStore } from "@copilotkit/angular";

@Component({
  selector: "app-agent-status",
  template: `
    <p>{{ messageCount() }} messages</p>
    @if (store().isRunning()) {
      <p>Agent is running…</p>
    }
  `,
})
export class AgentStatusComponent {
  readonly store = injectAgentStore("research-agent");
  readonly messageCount = computed(() => this.store().messages().length);
}
