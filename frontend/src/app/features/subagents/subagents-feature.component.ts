/**
 * Sub-agents — the Angular demo.
 * https://docs.copilotkit.ai/angular/built-in-agent/multi-agent/subagents
 *
 * PORTED from the CopilotKit Showcase's
 * showcase/angular/src/app/features/agent-state/agent-state-feature.component.ts.
 * The region between the `@region` markers is the doc page's excerpt,
 * verbatim. CHANGED from the Showcase, and only this:
 * - The Showcase component serves several demos, chosen by route data
 *   (`feature`) and resolving the agent id with `agentIdForCurrentIntegration`.
 *   Here it is the sub-agents demo only: `feature` is fixed to "subagents" and
 *   `agentId` is "subagents", the key server.ts registers.
 * - Its Showcase shell (`FeatureHeaderComponent`, `ShowcaseChatHostComponent`)
 *   is replaced by a plain `<copilot-chat>` bound to that agent.
 * - That agent lives on this harness's Built-in Agent runtime, so the root
 *   CopilotKit is pointed there for the component's lifetime, as the other
 *   Built-in Agent demos do.
 */
import { Component, computed, DestroyRef, inject } from "@angular/core";
import {
  CopilotChat,
  CopilotKit,
  injectAgentStore,
  registerRenderToolCall,
} from "@copilotkit/angular";

import { DelegationLogComponent } from "./agent-state-cards";
import type { SubAgentName } from "./agent-state-model";
import { readDelegations } from "./agent-state-model";
import { subAgentRendererConfig } from "./subagent-renderer-config";

const BUILT_IN_AGENT_RUNTIME_URL = "http://localhost:8450/api/copilotkit-builtin"; // CHANGED: harness port (doc: 8200), QA-RULES §4

/** HARNESS — switch the root CopilotKit to the runtime that serves `subagents`. */
function useBuiltInAgentRuntime(): void {
  const copilotKit = inject(CopilotKit);
  const previous = copilotKit.runtimeUrl();
  copilotKit.updateRuntime({ runtimeUrl: BUILT_IN_AGENT_RUNTIME_URL });
  inject(DestroyRef).onDestroy(() => copilotKit.updateRuntime({ runtimeUrl: previous }));
}

@Component({
  selector: "app-subagents-feature",
  imports: [DelegationLogComponent, CopilotChat],
  host: { class: "block h-full" },
  template: `
    <main class="agent-state-page subagents">
      <aside aria-label="Live supervisor delegation state">
        <showcase-delegation-log [delegations]="delegations()" />
      </aside>
      <section class="chat-surface" aria-label="CopilotKit assistant">
        <copilot-chat [agentId]="agentId" />
      </section>
    </main>
  `,
  styles: `
    .agent-state-page {
      height: 100%;
      min-height: 0;
      background: light-dark(#eef3f7, #0a0a0a);
    }
    .chat-surface {
      min-width: 0;
      height: 100%;
      background: light-dark(#fff, #191a1e);
    }
    .subagents {
      display: grid;
      grid-template-columns: minmax(18rem, 0.85fr) minmax(0, 1.35fr);
      gap: 1rem;
      padding: 1rem;
    }
    .subagents aside {
      min-width: 0;
      overflow: auto;
    }
    .subagents .chat-surface {
      overflow: hidden;
      border: 1px solid light-dark(#d8e0ea, #303136);
      border-radius: 1rem;
    }
    @media (max-width: 52rem) {
      .subagents {
        grid-template-columns: 1fr;
        grid-template-rows: auto minmax(30rem, 55vh);
        overflow: auto;
      }
    }
  `,
})
export class SubagentsFeatureComponent {
  // CHANGED — fixed to the sub-agents demo (the Showcase reads route data).
  protected readonly feature = "subagents" as string;
  // CHANGED — the agent key server.ts registers.
  protected readonly agentId = "subagents";
  // HARNESS — must run before the store resolves the agent.
  private readonly runtime = useBuiltInAgentRuntime();

  // @region[subagent-delegation-state]
  private readonly agentStore = injectAgentStore(this.agentId);
  protected readonly delegations = computed(() =>
    readDelegations(this.agentStore().state()),
  );

  constructor() {
    if (this.feature === "subagents") {
      this.registerSubAgent("research_agent");
      this.registerSubAgent("writing_agent");
      this.registerSubAgent("critique_agent");
    }
  }

  private registerSubAgent(name: SubAgentName): void {
    registerRenderToolCall(subAgentRendererConfig(name));
  }
  // @endregion[subagent-delegation-state]
}
