/** Doc routes for the sidebar's Backend → Runtime group. */
import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { DocSnippetView } from '../components/doc-snippet';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';


@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/backend/copilot-runtime" />
    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo. Send each <strong>GET /info</strong> probe, then chat with “The default
          agent”.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> each <code>/info</code> lists exactly the keys of its runtime's
          <code>agents</code> map — the names the page says the frontend must use. The default-agent
          runtime answers a chat with no <code>agentId</code> at all.
        </p>
      </ui-try-it>

      <ui-panel heading="Mounted runtimes">
        <p class="mb-3 text-sm">
          The page's runtime samples are Next.js route files. Each one's body runs here inside a
          function that returns the handler, on its own port, with the page's
          <code>basePath: "/api/copilotkit"</code>.
        </p>
        <ui-source path="backend/copilot-runtime.ts" />
        <ui-doc-snippet page="angular__backend__copilot-runtime" heading="Setting up the runtime" [index]="1"
          mounted="the demo points the root provider at each runtime instead" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__backend__copilot-runtime" heading="Which name identifies an agent" [index]="0"
          reason="HttpAgent at http://localhost:8000/ — no AG-UI server runs there." />
        <ui-doc-snippet page="angular__backend__copilot-runtime" heading="A2UI" [index]="2"
          reason="Imports basicCatalog from @copilotkit/angular/a2ui and passes myCustomTheme, which the page never defines." />
        <ui-doc-snippet page="angular__backend__copilot-runtime" heading="mcpApps"
          reason="agents: { default: myAgent } — myAgent is never defined, and nothing listens on localhost:3108." />
        <ui-doc-snippet page="angular__backend__copilot-runtime" heading="Configuring the policy" [index]="0"
          reason="agents: { default: myAgent } — myAgent is never defined." />
        <ui-doc-snippet page="angular__backend__copilot-runtime" heading="Connecting to an AG-UI agent directly"
          reason="HttpAgent at http://localhost:8000 — no AG-UI server runs there." />
      </ui-panel>
    </div>
  `,
})
export class CopilotRuntimePage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/backend/runtime-endpoints" />
    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo and send each probe. Every row states what the page says should come back;
          the response is shown verbatim next to it.
        </p>
      </ui-try-it>

      <ui-panel heading="Single-route mode — mounted">
        <ui-source path="backend/runtime-endpoints.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__backend__runtime-endpoints" heading="Probing the runtime with curl"
          reason="Port 4000 — the demo probes this harness's runtimes instead." />
        <ui-doc-snippet page="angular__backend__runtime-endpoints" heading="CORS"
          reason="Options for createCopilotExpressHandler over a runtime the fragment does not construct." />
        <ui-doc-snippet page="angular__backend__runtime-endpoints" heading="Authenticating requests" [index]="1"
          reason="resolveUser and userOwnsThread are never defined." />
      </ui-panel>
    </div>
  `,
})
export class RuntimeEndpointsPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/backend/custom-agent" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo, pick a factory, and send its prompt.</p>
        <p class="mt-2">
          <strong>Pass:</strong> “The reply streams in from your backend.” <strong>Expected
          failures:</strong> every TanStack AI tab (“chat() needs a threadId”); Quick Start — Custom
          (placeholder URL, “fetch failed”); the Anthropic samples without
          <code>ANTHROPIC_API_KEY</code>.
        </p>
      </ui-try-it>

      <ui-panel heading="AI SDK and Custom tabs — mounted">
        <ui-source path="backend/custom-agent.ts" />
      </ui-panel>

      <ui-panel heading="TanStack AI tabs — mounted">
        <p class="mb-3 text-sm">
          <code>@tanstack/ai</code> and its adapters are ESM-only. This runtime is CommonJS, so these
          load through a dynamic <code>import()</code> of an <code>.mts</code> file.
        </p>
        <ui-source path="backend/custom-agent-tanstack.mts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__backend__custom-agent" heading="How It Works" [index]="1"
          reason="getApiKeyFromVault is never defined, and the streamText call contains a literal ..." />
        <ui-doc-snippet page="angular__backend__custom-agent" heading="With forwardedProps" [index]="2"
          mounted="sent with CopilotKit.updateRuntime when a forwardedProps factory is picked" />
      </ui-panel>

      <ui-callout title="Type-checks as published?" tone="warn">
        No, for every TanStack AI tab, and they fail at runtime too. With
        <code>&#64;tanstack/ai</code> 1.5.0, <code>chat()</code> requires <code>threadId</code>, which no
        sample passes: each run ends in <code>RUN_ERROR</code> “chat() needs a threadId”. The
        Anthropic adapter's <code>modelOptions</code> also has no <code>thinking</code> key. The page
        pins no TanStack version.
      </ui-callout>
    </div>
  `,
})
export class CustomAgentPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/backend/custom-ag-ui-agent" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>hello</em>.</p>
        <p class="mt-2">
          <strong>Pass:</strong> the agent replies <code>You said: hello</code> — the page's own check.
        </p>
      </ui-try-it>

      <ui-panel heading="Install">
        <ui-doc-snippet page="angular__backend__custom-ag-ui-agent" heading="Install"
          mounted="@ag-ui/client resolves to 1.0.5, the version @copilotkit/runtime depends on" />
        <p class="mt-2 text-sm">
          The page pins <code>@ag-ui/client@1.0.2</code>, but tells you to install the version your
          runtime depends on. Here that is 1.0.5, so the pinned command would install a second copy.
        </p>
      </ui-panel>

      <ui-panel heading="EchoAgent and SupportAgent">
        <ui-source path="backend/custom-ag-ui-agent.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__backend__custom-ag-ui-agent" heading="Remote agents: use \`HttpAgent\`"
          reason="process.env.AGENT_URL — no AG-UI service runs for this harness." />
      </ui-panel>
    </div>
  `,
})
export class CustomAgUiAgentPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/backend/agent-runner" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and chat with each runner's runtime.</p>
        <ul class="mt-2 list-disc space-y-1 pl-5">
          <li><strong>Choosing a runner, Bounding, MyRunner:</strong> ordinary replies.</li>
          <li>
            <strong>SqliteAgentRunner:</strong> expected to fail — the runtime log says
            <code>Cannot open database because the directory does not exist</code>.
          </li>
          <li>
            <strong>supersede:</strong> send a second message while the first reply streams. The page
            says the first run is aborted and its partial output discarded.
          </li>
        </ul>
      </ui-try-it>

      <ui-panel heading="Mounted runtimes">
        <ui-source path="backend/agent-runner.ts" />
      </ui-panel>

      <ui-panel heading="Install for SqliteAgentRunner">
        <ui-doc-snippet page="angular__backend__agent-runner" heading="Bounding in-memory history" [index]="1"
          mounted="installed with --legacy-peer-deps" />
        <p class="mt-2 text-sm">
          As written this resolves <code>better-sqlite3</code> 13, and
          <code>&#64;copilotkit/sqlite-runner</code> 1.89 declares a <code>^12.2.0</code> peer range, so
          a plain <code>npm install</code> stops with ERESOLVE.
        </p>
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__backend__agent-runner" heading="The abstraction"
          reason="Declares the abstract class shape, for reading." />
      </ui-panel>
    </div>
  `,
})
export class AgentRunnerPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/backend/ag-ui" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo with the browser console open, and send a message.</p>
        <p class="mt-2">
          <strong>Pass:</strong> the message count rises, “Agent is running…” shows while the reply
          streams, and the console logs <code>Streaming text:</code> lines.
        </p>
      </ui-try-it>

      <ui-panel heading="Accessing your agent with injectAgentStore">
        <ui-source path="src/app/features/ag-ui/agent-status.component.ts" />
      </ui-panel>

      <ui-panel heading="Subscribing to AG-UI events">
        <ui-source path="src/app/features/ag-ui/agent-events.component.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__backend__ag-ui" heading="How agents slot into the runtime"
          reason="HttpAgent at http://localhost:8000/ — no AG-UI server runs there." />
      </ui-panel>
    </div>
  `,
})
export class AgUiPage {}
