/** Doc routes for the sidebar's Generative UI → Controlled group. */
import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';


@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/generative-ui/tool-based" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Show me incident INC-4711, severity sev1.</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the agent calls <code>show_incident</code> and the card renders
          <strong>INC-4711</strong> and <strong>sev1</strong> — “Loading incident…” first while the
          call streams. <strong>Fail:</strong> a text answer and no card.
        </p>
      </ui-try-it>

      <ui-panel heading="Let the agent display one of your components">
        <ui-source path="src/app/features/generative-ui/incident-card.component.ts" />
        <ui-source path="src/app/features/generative-ui/incident-tool.component.ts" />
      </ui-panel>

      <ui-callout title="As the page warns" tone="warn">
        The model fills these props from what it knows. Ask for an incident that does not exist and
        the card renders it just as confidently — the page's advice is to share the real records with
        <code>CopilotKitAgentContext</code>, which this snippet does not do.
      </ui-callout>
    </div>
  `,
})
export class ToolBasedPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/generative-ui/tool-rendering" />
    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo and send <em>What's the weather in Paris?</em> once with each registration
          selected.
        </p>
        <p class="mt-2">
          The page's check: the card shows “Loading weather for Paris”, then the city and the tool
          result.
        </p>
        <ul class="mt-2 list-disc space-y-1 pl-5">
          <li>
            <strong>registerFrontendTool:</strong> “Loading weather for Paris”, then
            <strong>Paris</strong> and the handler's result. Expected deviation: the result is the
            response to <code>GET /api/weather?city=Paris</code>, an endpoint the page never defines.
            The dev server answers it with a 302 to <code>/</code>, <code>fetch</code> follows it, and
            the result is this app's own HTML shell.
          </li>
          <li>
            <strong>registerRenderToolCall:</strong> the <code>weather</code> agent's server tool runs.
            Expected deviation: its arguments are <code>{{ '{' }} location {{ '}' }}</code>, not
            <code>{{ '{' }} city {{ '}' }}</code>, so the card reads <code>args.city</code> as empty.
          </li>
        </ul>
      </ui-try-it>

      <ui-panel heading="Render a tool result">
        <ui-source path="src/app/features/generative-ui/weather-card.component.ts" />
        <ui-source path="src/app/features/generative-ui/weather-tools.component.ts" />
      </ui-panel>

      <ui-panel heading="The server tool the render-only registration needs">
        <p class="mb-3 text-sm">
          The page says to use <code>registerRenderToolCall</code> “when the tool runs on the server”
          but shows no server tool. The <code>weather</code> agent is Server Tools' “Defining a tool”,
          unchanged — the only server <code>getWeather</code> in these docs.
        </p>
        <ui-source path="agents/server-tools.ts" />
      </ui-panel>
    </div>
  `,
})
export class ToolRenderingPage {}

// ADDED 2026-12-08 (owner's request): https://docs.copilotkit.ai/generative-ui/components is in the
// React sidebar and carries an Angular tab. Its code runs as its own app in frontend-genui/, because
// provideGenerativeUI must be in the root providers and would change every other page here.
@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/generative-ui/components" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Compare the Starter, Team, and Enterprise plans in a table</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> a table component renders in the agent's reply, filling in while it
          streams. <strong>Fail:</strong> a plain text or markdown answer and no component.
        </p>
      </ui-try-it>

      <ui-callout title="Where this runs">
        The page's Angular tab is a whole app: <code>provideGenerativeUI</code> must be in the root
        providers. It runs alone in <code>frontend-genui/</code> (ng serve :4352) with the page's own
        <code>server.ts</code> (:8461; doc: 8200). The demo link forwards there.
      </ui-callout>

      <ui-panel heading="Step 2: the runtime and an agent (server.ts)">
        <ui-source path="../frontend-genui/server.ts" />
      </ui-panel>

      <ui-panel heading="Step 3: turn on generative UI">
        <ui-source path="../frontend-genui/src/app/app.config.ts" />
        <ui-source path="../frontend-genui/src/styles.css" />
        <ui-source path="../frontend-genui/src/app/app.ts" />
      </ui-panel>
    </div>
  `,
})
export class ComponentsPage {}
