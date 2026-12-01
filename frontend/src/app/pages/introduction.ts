import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BackendHealth } from '../components/backend-health';
import { DocDriftPanel } from '../components/doc-drift-panel';
import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode } from '../components/ui';
import { NAV } from '../lib/nav-config';

@Component({
  selector: 'app-introduction-page',
  imports: [
    RouterLink,
    RouteHeader,
    BackendHealth,
    DocDriftPanel,
    Panel,
    Callout,
    SourceCode,
  ],
  template: `
    <app-route-header path="/" />

    <div class="space-y-6">
      <app-backend-health />

      <doc-drift-panel />

      <ui-panel heading="What this is">
        <p class="text-sm text-slate-700">
          A navigable test harness for the CopilotKit docs as they read with the Angular frontend
          selected and no agent backend selected — so the backend is CopilotKit's own built-in agent.
          Every page in the doc sidebar's Chat, Generative UI, Interactivity, Agent capabilities,
          Built-in Agent, and Backend sections is a route, and each route runs the page's code as
          published, or quotes it from the stored doc snapshot and says why it cannot run.
        </p>
        <p class="mt-3 text-sm text-slate-700">
          Routes with a live feature are split in two: the route itself holds the notes, pass/fail
          criteria, and the exact source that runs, and
          <code class="rounded bg-slate-100 px-1">&lt;route&gt;/demo</code>
          holds just the running feature with no page chrome.
        </p>
      </ui-panel>

      <ui-panel heading="Architecture">
        <pre
          class="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100"
        ><code>Browser (Angular 22, zoneless)
  &#124;  &#64;copilotkit/angular — provideCopilotKit, copilot-chat, signal APIs
  v
Node · frontend/server.ts
  :8450/api/copilotkit           quickstart default agent + support, ticketing,
                                 research-agent, weather   (Intelligence)
  :8450/api/copilotkit-builtin   one agent per Built-in Agent / factory-mode snippet
  :8452-8459/api/copilotkit      one runtime per Backend-page snippet
  :8451/api/copilotkit           Express single-route sample
  &#124;  OPENAI_API_KEY (and other provider keys) from this process's environment
  v
Model  (openai:gpt-6-luna, as the docs write it)

MCP server · mcp-server/server.ts · :8460   stand-in for the MCP page's hosts</code></pre>

        <p class="mt-3 text-sm text-slate-700">
          There is no agent process to run: <code>BuiltInAgent</code> is the agent, and it calls the
          model provider from inside the runtime. Angular runs the runtime as its own Node process, as
          the Angular quickstart says, so the browser never holds the model key.
        </p>
      </ui-panel>

      <ui-callout title="The runtime must be running">
        The chat will not stream if it is down. Start it with
        <code>npm run runtime</code> from <code>frontend/</code>, with
        <code>OPENAI_API_KEY</code> exported — or run <code>npm run dev</code> to start it alongside
        <code>ng serve</code>.
      </ui-callout>

      <ui-panel heading="Routes">
        <ul class="space-y-4 text-sm">
          @for (group of nav; track group.title) {
            <li>
              <p class="font-semibold text-slate-900">{{ group.title }}</p>
              <ul class="mt-1 space-y-1">
                @for (route of group.routes; track route.path) {
                  <li>
                    <a
                      [routerLink]="route.path"
                      class="text-blue-700 underline decoration-dotted"
                      >{{ route.title }}</a
                    >
                    <span class="text-slate-600"> — {{ route.summary }}</span>
                  </li>
                }
              </ul>
            </li>
          }
        </ul>
      </ui-panel>

      <ui-panel heading="The runtime binding">
        <p class="mb-3 text-sm text-slate-700">
          This is the one file that stands between the browser and the model. It is read off disk at
          build time, so what you see is what runs.
        </p>
        <ui-source path="server.ts" />
      </ui-panel>
    </div>
  `,
})
export default class IntroductionPage {
  protected readonly nav = NAV;
}
