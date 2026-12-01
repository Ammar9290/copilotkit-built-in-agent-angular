/** Doc routes for the sidebar's Interactivity and Agent capabilities groups. */
import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { DocSnippetView } from '../components/doc-snippet';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';


@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/shared-state" />
    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo. Click <strong>Mark high priority</strong>, then ask the agent
          <em>What is the current priority?</em>
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the panel shows “Priority: high” and the agent answers “high” — the
          page's own check. <strong>Fail:</strong> the agent does not know the priority: the state did
          not reach the run.
        </p>
      </ui-try-it>
      <ui-panel heading="Read agent state">
        <ui-source path="src/app/features/shared-state/workspace.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class SharedStatePage {}

@Component({
  imports: [RouteHeader, Panel, Callout, DocSnippetView],
  template: `
    <app-route-header path="/shared-state/rendering-in-app" />
    <div class="space-y-6">
      <ui-callout title="No Angular version" tone="warn">
        With Angular selected, the doc sidebar still links this page, and every sample on it is React
        (<code>useAgent</code>, <code>useEffect</code>, <code>&lt;CopilotKit&gt;</code>). Nothing is
        mounted. The Angular equivalent of reading <code>agent.state</code> is Shared State's
        <code>injectAgentStore</code>, which runs on that route.
      </ui-callout>
      <ui-panel heading="The page's samples">
        <ui-doc-snippet page="shared-state__rendering-in-app" heading="The pattern" reason="React." />
        <ui-doc-snippet page="shared-state__rendering-in-app" heading="Put it anywhere in your layout" reason="React." />
        <ui-doc-snippet page="shared-state__rendering-in-app" heading="Writing back from the main view" reason="React." />
      </ui-panel>
    </div>
  `,
})
export class RenderingInAppPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/shared-state/agent-readonly" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and ask <em>What is my name, my timezone, and the selected record?</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> Ada, America/Los_Angeles, record-42. Click
          <strong>Use London time</strong> and ask again: the timezone is now Europe/London.
          <strong>Fail:</strong> the agent does not know them, or keeps the old timezone.
        </p>
      </ui-try-it>
      <ui-panel heading="Send read-only application context">
        <ui-source path="src/app/features/shared-state/account-context.component.ts" />
      </ui-panel>
      <ui-panel heading="Bind context in a template">
        <ui-source path="src/app/features/shared-state/selection-context.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class AgentReadonlyPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/human-in-the-loop" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Delete all my files. Ask me for approval first.</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the approval card appears in the chat; click
          <strong>Approve</strong> and the agent continues with <code>{{ '{' }} approved: true {{ '}' }}</code>
          — the page's own check. <strong>Fail:</strong> the agent answers without calling
          <code>requestApproval</code>.
        </p>
      </ui-try-it>
      <ui-panel heading="Register a decision tool">
        <ui-source path="src/app/features/hitl/approval-card.component.ts" />
        <ui-source path="src/app/features/hitl/approval-tools.service.ts" />
        <p class="mt-3 text-sm">
          The service is a plain <code>&#64;Injectable()</code>, so something must provide and inject
          it. The page says “from the component or service that owns the decision UI”; this harness
          component does both:
        </p>
        <ui-source path="src/app/features/hitl/approval-chat.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class HitlPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/human-in-the-loop/use-interrupt" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and chat with the <code>default</code> agent.</p>
        <p class="mt-2">
          <strong>Expected:</strong> the panel stays empty. The controller is subscribed, but nothing
          in these docs makes a <code>BuiltInAgent</code> emit an AG-UI interrupt or a legacy
          <code>on_interrupt</code> event. <strong>Fail:</strong> an error from
          <code>injectInterrupt</code>, or anything rendered without an interrupt.
        </p>
      </ui-try-it>
      <ui-panel heading="Handle an interrupt with a typed controller">
        <ui-source path="src/app/features/hitl/interrupt-panel.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class UseInterruptPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/human-in-the-loop/headless" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and chat with the <code>ticketing</code> agent.</p>
        <p class="mt-2">
          <strong>Expected:</strong> the panel stays empty, for the same reason as Pausing the Agent
          for Input. <strong>Fail:</strong> “Agent 'ticketing' not found”, or an error from the store.
        </p>
      </ui-try-it>
      <ui-panel heading="Handle an interrupt from the store">
        <ui-source path="src/app/features/hitl/ticket-approval.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class HeadlessInterruptsPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, DocSnippetView],
  template: `
    <app-route-header path="/human-in-the-loop/governed-actions" />
    <div class="space-y-6">
      <ui-callout title="No Angular version" tone="warn">
        The doc sidebar links this page with Angular selected. Its frontend samples are React
        (<code>useInterrupt</code>, <code>useHumanInTheLoop</code>) and its agent sample is a
        LangGraph Python tool. Nothing is mounted.
      </ui-callout>
      <ui-panel heading="The page's samples">
        <ui-doc-snippet page="human-in-the-loop__governed-actions" heading="Action envelope" reason="Type only." />
        <ui-doc-snippet page="human-in-the-loop__governed-actions" heading="Inline approval with \`useInterrupt\`" [index]="0" reason="React." />
        <ui-doc-snippet page="human-in-the-loop__governed-actions" heading="Inline approval with \`useInterrupt\`" [index]="1" reason="LangGraph Python, not a BuiltInAgent." />
        <ui-doc-snippet page="human-in-the-loop__governed-actions" heading="Tool-call approval with \`useHumanInTheLoop\`" reason="React." />
      </ui-panel>
    </div>
  `,
})
export class GovernedActionsPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/multi-agent/subagents" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Write a short paragraph about why Angular signals matter.</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the supervisor calls Researcher, then Writer, then Critic, one at a
          time. Each shows as a card in the chat while it works, and the delegation log on the left
          grows by one entry per call, with its task and result. A short final answer follows.
          <strong>Fail:</strong> the supervisor answers by itself with no delegations, or the log
          stays at “0 calls” while cards appear in the chat.
        </p>
      </ui-try-it>

      <ui-callout title="Where this demo comes from">
        <p>
          The doc page's live demo is the CopilotKit Showcase app, and the page's snippets are
          excerpts of its source. The parts the page only describes — the agent loop that emits the
          <code>/delegations</code> state delta, the supervisor prompt, the delegation log and the
          sub-agent cards — are ported here from that source, credited file by file:
          <code>showcase/integrations/built-in-agent</code> (backend) and
          <code>showcase/angular/src/app/features/agent-state</code> (frontend).
        </p>
        <p class="mt-2">
          Changed for this repo only: the Showcase pins <code>&#64;tanstack/ai</code> 0.35.0; here it
          is 1.5.0, so every <code>chat()</code> gets a <code>threadId</code> and a non-streaming result
          is unwrapped from <code>{{ '{' }} text {{ '}' }}</code>. The header-forwarding helper is
          dropped, as the page says to.
        </p>
      </ui-callout>

      <ui-panel heading="Backend — mounted as the subagents agent">
        <ui-source path="backend/subagents.mts" />
      </ui-panel>

      <ui-panel heading="Frontend — mounted">
        <ui-source path="src/app/features/subagents/subagents-feature.component.ts" />
        <ui-source path="src/app/features/subagents/subagent-renderer-config.ts" />
        <ui-source path="src/app/features/subagents/agent-state-model.ts" />
        <ui-source path="src/app/features/subagents/agent-state-cards.ts" />
      </ui-panel>

      <ui-panel heading="The page's snippets, as published">
        <ui-doc-snippet page="angular__built-in-agent__multi-agent__subagents" heading="Setting up sub-agents"
          mounted="backend/subagents.mts" />
        <ui-doc-snippet page="angular__built-in-agent__multi-agent__subagents" heading="Exposing sub-agents as tools"
          mounted="backend/subagents.mts, without forwardingFetch, with threadId" />
        <ui-doc-snippet page="angular__built-in-agent__multi-agent__subagents" heading="Rendering a live delegation log"
          mounted="the @region in subagents-feature.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class SubagentsPage {}
