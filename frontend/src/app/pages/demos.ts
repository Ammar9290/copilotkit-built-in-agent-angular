/**
 * Chrome-free demo routes. Each one mounts exactly the feature its doc route
 * documents, with nothing but a thin back-bar above it, so a demo can be
 * screen-recorded on its own. Layout wrappers here (grids, labels) are
 * harness furniture; the doc code is in src/app/features.
 *
 * All demos share the application-root CopilotKit provider, so demos that use
 * the same agent show the same conversation.
 */
import { Component, signal } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { DemoFrame } from '../components/demo-frame';
import { AgentEventsComponent } from '../features/ag-ui/agent-events.component';
import { AgentStatusComponent } from '../features/ag-ui/agent-status.component';
import { RuntimeProbeComponent, type Probe } from '../features/backend/runtime-probe.component';
import {
  ADVANCED_CONFIGURATION_AGENTS,
  AGENT_RUNNER_AGENTS,
  COPILOT_RUNTIME_AGENTS,
  FACTORY_AGENTS,
  MCP_SERVERS_AGENTS,
  MODEL_SELECTION_AGENTS,
  RUNTIME_ENDPOINTS_AGENTS,
  SERVER_TOOLS_AGENTS,
  SNIPPET_RUNTIME,
} from '../features/built-in-agent/agent-options';
import { AgentPickerChatComponent } from '../features/built-in-agent/agent-picker-chat.component';
import { CssScopedChatComponent } from '../features/custom-look-and-feel/css-scoped-chat.component';
import { SupportChatComponent as SlotsSupportChatComponent } from '../features/custom-look-and-feel/slots-support-chat.component';
import { IncidentToolComponent } from '../features/generative-ui/incident-tool.component';
import {
  BrowserWeatherToolComponent,
  ServerWeatherRenderComponent,
} from '../features/generative-ui/weather-tools.component';
import { ApprovalChatComponent } from '../features/hitl/approval-chat.component';
import { InterruptPanelComponent } from '../features/hitl/interrupt-panel.component';
import { TicketApprovalComponent } from '../features/hitl/ticket-approval.component';
import { AppComponent as PopupAndSidebarComponent } from '../features/prebuilt-components/app.component';
import { SupportChatComponent } from '../features/prebuilt-components/support-chat.component';
import { QuickstartApp } from '../features/quickstart/app';
import { AccountContextComponent } from '../features/shared-state/account-context.component';
import { SelectionContextComponent } from '../features/shared-state/selection-context.component';
import { WorkspaceComponent } from '../features/shared-state/workspace.component';
import { ConversationsComponent } from '../features/threads/conversations.component';
import { ResumeThreadChatComponent } from '../features/threads/resume-thread-chat.component';
import { ThreadListComponent } from '../features/threads/thread-list.component';
import { BackgroundChatComponent } from '../features/frontend-tools/background-chat.component';
import { SubagentsFeatureComponent } from '../features/subagents/subagents-feature.component';
import { MediaChatComponent } from '../features/attachments/media-chat.component';
import { VoiceChatComponent } from '../features/voice/voice-chat.component';
import { AuthChatComponent } from '../features/auth/auth-chat.component';

const MAIN = 'http://localhost:8450/api/copilotkit'; // CHANGED: harness port (doc: 8200), QA-RULES §4

/** Side panel + chat: the common demo layout. */
const SPLIT = 'grid h-full min-h-0 grid-cols-[22rem_1fr] gap-4 p-4';
const PANEL = 'demo-panel overflow-y-auto rounded-lg border border-slate-200 bg-white p-4 text-sm';
const CHAT = 'min-h-0 rounded-lg border border-slate-200 bg-white';

@Component({
  imports: [DemoFrame, QuickstartApp],
  template: `<app-demo-frame backTo="/quickstart"><app-quickstart-chat /></app-demo-frame>`,
})
export class QuickstartDemo {}

@Component({
  imports: [DemoFrame, SupportChatComponent, PopupAndSidebarComponent],
  template: `
    <app-demo-frame backTo="/prebuilt-components">
      <div class="p-4">
        <app-support-chat />
        <app-popup-and-sidebar />
      </div>
    </app-demo-frame>
  `,
})
export class PrebuiltComponentsDemo {}

@Component({
  imports: [DemoFrame, CssScopedChatComponent],
  template: `
    <app-demo-frame backTo="/custom-look-and-feel/css">
      <div class="p-4"><app-css-scoped-chat /></div>
    </app-demo-frame>
  `,
})
export class CssDemo {}

@Component({
  imports: [DemoFrame, SlotsSupportChatComponent],
  template: `
    <app-demo-frame backTo="/custom-look-and-feel/slots">
      <div class="h-full"><app-support-chat /></div>
    </app-demo-frame>
  `,
})
export class SlotsDemo {}

// CHANGED: the Headless UI page's verbatim code fails `ng serve` compile with today's packages
// (FINDINGS.md #5) and took the whole app down; it is isolated in frontend-headless/ (ng serve :4351)
// so the other pages can film. This route only says so and forwards there.
@Component({
  imports: [DemoFrame],
  template: `
    <app-demo-frame backTo="/custom-look-and-feel/headless-ui">
      <p class="p-4">This demo runs in <code>frontend-headless/</code> (:4351): its verbatim code fails <code>ng serve</code> (FINDINGS.md #5).</p>
    </app-demo-frame>
  `,
})
export class HeadlessUiDemo {
  constructor() {
    if (typeof window !== 'undefined') window.location.replace('http://localhost:4351/custom-look-and-feel/headless-ui/demo');
  }
}

@Component({
  imports: [DemoFrame, ConversationsComponent],
  template: `
    <app-demo-frame backTo="/threads-drawer">
      <div class="h-full"><app-conversations /></div>
    </app-demo-frame>
  `,
})
export class ThreadsDrawerDemo {}

@Component({
  imports: [DemoFrame, ThreadListComponent, ResumeThreadChatComponent],
  template: `
    <app-demo-frame backTo="/headless-threads">
      <div class="${SPLIT}">
        <div class="${PANEL}"><app-thread-list /></div>
        <div class="${CHAT}"><app-resume-thread-chat /></div>
      </div>
    </app-demo-frame>
  `,
})
export class HeadlessThreadsDemo {}

@Component({
  imports: [DemoFrame, IncidentToolComponent],
  template: `
    <app-demo-frame backTo="/generative-ui/tool-based">
      <div class="h-full p-4"><div class="${CHAT} h-full"><app-incident-tool /></div></div>
    </app-demo-frame>
  `,
})
export class ToolBasedDemo {}

@Component({
  imports: [DemoFrame, BrowserWeatherToolComponent, ServerWeatherRenderComponent],
  template: `
    <app-demo-frame backTo="/generative-ui/tool-rendering">
      <div class="flex h-full min-h-0 flex-col gap-3 p-4">
        <div class="flex gap-2 text-sm" role="group" aria-label="Which registration">
          <button
            type="button"
            class="rounded-md border px-3 py-1"
            [class]="mode() === 'browser' ? 'bg-slate-900 text-white' : 'bg-white'"
            [attr.aria-pressed]="mode() === 'browser'"
            (click)="mode.set('browser')"
          >
            registerFrontendTool — agent <code>default</code>
          </button>
          <button
            type="button"
            class="rounded-md border px-3 py-1"
            [class]="mode() === 'server' ? 'bg-slate-900 text-white' : 'bg-white'"
            [attr.aria-pressed]="mode() === 'server'"
            (click)="mode.set('server')"
          >
            registerRenderToolCall — agent <code>weather</code>
          </button>
        </div>
        <div class="${CHAT} flex-1">
          @if (mode() === 'browser') {
            <app-browser-weather-tool />
          } @else {
            <app-server-weather-render />
          }
        </div>
      </div>
    </app-demo-frame>
  `,
})
export class ToolRenderingDemo {
  protected readonly mode = signal<'browser' | 'server'>('browser');
}

@Component({
  imports: [DemoFrame, WorkspaceComponent, CopilotChat],
  template: `
    <app-demo-frame backTo="/shared-state">
      <div class="${SPLIT}">
        <div class="${PANEL}"><app-workspace /></div>
        <div class="${CHAT}"><copilot-chat /></div>
      </div>
    </app-demo-frame>
  `,
})
export class SharedStateDemo {}

@Component({
  imports: [DemoFrame, AccountContextComponent, SelectionContextComponent, CopilotChat],
  template: `
    <app-demo-frame backTo="/shared-state/agent-readonly">
      <div class="${SPLIT}">
        <div class="${PANEL} space-y-4">
          <app-account-context />
          <app-selection-context />
        </div>
        <div class="${CHAT}"><copilot-chat /></div>
      </div>
    </app-demo-frame>
  `,
})
export class AgentReadonlyDemo {}

@Component({
  imports: [DemoFrame, ApprovalChatComponent],
  template: `
    <app-demo-frame backTo="/human-in-the-loop">
      <div class="h-full p-4"><div class="${CHAT} demo-panel h-full"><app-approval-chat /></div></div>
    </app-demo-frame>
  `,
})
export class HitlDemo {}

@Component({
  imports: [DemoFrame, InterruptPanelComponent, CopilotChat],
  template: `
    <app-demo-frame backTo="/human-in-the-loop/use-interrupt">
      <div class="${SPLIT}">
        <div class="${PANEL}">
          <app-interrupt-panel />
          <p class="text-slate-500">(The panel renders only while an interrupt is pending.)</p>
        </div>
        <div class="${CHAT}"><copilot-chat /></div>
      </div>
    </app-demo-frame>
  `,
})
export class UseInterruptDemo {}

@Component({
  imports: [DemoFrame, TicketApprovalComponent, CopilotChat],
  template: `
    <app-demo-frame backTo="/human-in-the-loop/headless">
      <div class="${SPLIT}">
        <div class="${PANEL}">
          <app-ticket-approval />
          <p class="text-slate-500">(The panel renders only while an interrupt is pending.)</p>
        </div>
        <div class="${CHAT}"><copilot-chat agentId="ticketing" /></div>
      </div>
    </app-demo-frame>
  `,
})
export class HeadlessInterruptsDemo {}

@Component({
  imports: [DemoFrame, AgentPickerChatComponent],
  template: `<app-demo-frame backTo="/server-tools"><app-agent-picker-chat [agents]="agents" /></app-demo-frame>`,
})
export class ServerToolsDemo {
  protected readonly agents = SERVER_TOOLS_AGENTS;
}

@Component({
  imports: [DemoFrame, AgentPickerChatComponent],
  template: `<app-demo-frame backTo="/mcp-servers"><app-agent-picker-chat [agents]="agents" /></app-demo-frame>`,
})
export class McpServersDemo {
  protected readonly agents = MCP_SERVERS_AGENTS;
}

@Component({
  imports: [DemoFrame, AgentPickerChatComponent],
  template: `<app-demo-frame backTo="/model-selection"><app-agent-picker-chat [agents]="agents" /></app-demo-frame>`,
})
export class ModelSelectionDemo {
  protected readonly agents = MODEL_SELECTION_AGENTS;
}

@Component({
  imports: [DemoFrame, AgentPickerChatComponent],
  template: `<app-demo-frame backTo="/advanced-configuration"><app-agent-picker-chat [agents]="agents" /></app-demo-frame>`,
})
export class AdvancedConfigurationDemo {
  protected readonly agents = ADVANCED_CONFIGURATION_AGENTS;
}

const INFO_PROBES: Probe[] = [
  {
    label: 'Main runtime — GET /info',
    method: 'GET',
    url: `${MAIN}/info`,
    docSays: 'the agents the runtime advertises, under exactly the names the frontend must use.',
    expect: 200, // ADDED 2026-12-22: status the page documents
  },
  {
    label: '"Setting up the runtime" — GET /info',
    method: 'GET',
    url: `${SNIPPET_RUNTIME.setup}/info`,
    docSays: 'the registered agents — this runtime registers none.',
    expect: 200, // ADDED 2026-12-22: status the page documents
  },
  {
    label: '"The default agent" — GET /info',
    method: 'GET',
    url: `${SNIPPET_RUNTIME.defaultAgent}/info`,
    docSays: 'a single agent under the key "default".',
    expect: 200, // ADDED 2026-12-22: status the page documents
  },
];

@Component({
  imports: [DemoFrame, AgentPickerChatComponent, RuntimeProbeComponent],
  template: `
    <app-demo-frame backTo="/backend/copilot-runtime">
      <div class="grid h-full min-h-0 grid-rows-[1fr_auto]">
        <app-agent-picker-chat [agents]="agents" />
        <app-runtime-probe class="max-h-[40vh] border-t border-slate-200" [probes]="probes" />
      </div>
    </app-demo-frame>
  `,
})
export class CopilotRuntimeDemo {
  protected readonly agents = COPILOT_RUNTIME_AGENTS;
  protected readonly probes = INFO_PROBES;
}

const ENDPOINT_PROBES: Probe[] = [
  {
    label: 'Runtime info',
    method: 'GET',
    url: `${MAIN}/info`,
    docSays: 'registered agents and their metadata. An Intelligence runtime also returns runtimeEntitlements.',
    expect: 200, // ADDED 2026-12-22: status the page documents
  },
  {
    label: 'Inspector metadata',
    method: 'GET',
    url: `${MAIN}/inspector-metadata`,
    docSays: 'optional; Intelligence-backed runtimes advertise it with inspectorMetadata: true in /info.',
  },
  {
    label: 'List threads with agentId (Intelligence)',
    method: 'GET',
    url: `${MAIN}/threads?agentId=default`,
    docSays: '{ "threads": [...], "nextCursor": ... } for the identified user.',
  },
  {
    label: 'List threads without agentId (Intelligence)',
    method: 'GET',
    url: `${MAIN}/threads`,
    docSays: 'an Intelligence runtime answers 400 when the request has no agentId.',
    expect: 400, // ADDED 2026-12-22: status the page documents
  },
  {
    label: 'List threads on a runtime without identifyUser',
    method: 'GET',
    url: `${SNIPPET_RUNTIME.runnerExplicit}/threads`,
    docSays: '403 without identifyUser unless threads: { access: "open" } is set.',
    expect: 403, // ADDED 2026-12-22: status the page documents
  },
  {
    label: 'Stop a run with an invalid body',
    method: 'POST',
    url: `${SNIPPET_RUNTIME.runnerExplicit}/agent/default/stop/no-such-thread`,
    body: { reason: 'test' },
    docSays: 'a body that carries any key other than runId is rejected with 400 and stops nothing.',
    expect: 400, // ADDED 2026-12-22: status the page documents
  },
  {
    label: 'Connect to an unregistered agent',
    method: 'POST',
    url: `${SNIPPET_RUNTIME.runnerExplicit}/agent/no-such-agent/connect`,
    body: { threadId: 't1', runId: 'r1', messages: [], tools: [], context: [], state: {}, forwardedProps: {} },
    docSays: '404 {"error":"Agent not found","message":"Agent \'<id>\' does not exist"}.',
    expect: 404, // ADDED 2026-12-22: status the page documents
  },
  {
    label: 'Single-route mode — the info envelope',
    method: 'POST',
    url: SNIPPET_RUNTIME.singleRoute,
    body: { method: 'info' },
    docSays: 'one POST {basePath} accepting a JSON envelope { method, params, body }.',
    expect: 200, // ADDED 2026-12-22: status the page documents
  },
  {
    label: 'Single-route mode — GET /info',
    method: 'GET',
    url: `${SNIPPET_RUNTIME.singleRoute}/info`,
    docSays: 'a multi-route provider against a single-route Runtime 404s on GET {basePath}/info.',
    expect: 404, // ADDED 2026-12-22: status the page documents
  },
];

@Component({
  imports: [DemoFrame, AgentPickerChatComponent, RuntimeProbeComponent],
  template: `
    <app-demo-frame backTo="/backend/runtime-endpoints">
      <div class="grid h-full min-h-0 grid-cols-[1fr_1fr]">
        <app-runtime-probe class="border-r border-slate-200" [probes]="probes" />
        <app-agent-picker-chat [agents]="agents" />
      </div>
    </app-demo-frame>
  `,
})
export class RuntimeEndpointsDemo {
  protected readonly agents = RUNTIME_ENDPOINTS_AGENTS;
  protected readonly probes = ENDPOINT_PROBES;
}

@Component({
  imports: [DemoFrame, AgentPickerChatComponent],
  template: `<app-demo-frame backTo="/backend/custom-agent"><app-agent-picker-chat [agents]="agents" /></app-demo-frame>`,
})
export class CustomAgentDemo {
  protected readonly agents = FACTORY_AGENTS;
}

@Component({
  imports: [DemoFrame, AgentPickerChatComponent],
  template: `<app-demo-frame backTo="/backend/agent-runner"><app-agent-picker-chat [agents]="agents" /></app-demo-frame>`,
})
export class AgentRunnerDemo {
  protected readonly agents = AGENT_RUNNER_AGENTS;
}

@Component({
  imports: [DemoFrame, AgentStatusComponent, AgentEventsComponent, CopilotChat],
  template: `
    <app-demo-frame backTo="/backend/ag-ui">
      <div class="${SPLIT}">
        <div class="${PANEL}">
          <app-agent-status />
          <app-agent-events />
          <p class="mt-3 text-slate-500">
            AgentEventsComponent logs to the browser console: open devtools while the agent replies.
          </p>
        </div>
        <div class="${CHAT}"><copilot-chat agentId="research-agent" /></div>
      </div>
    </app-demo-frame>
  `,
})
export class AgUiDemo {}

@Component({
  imports: [DemoFrame, BackgroundChatComponent],
  template: `<app-demo-frame backTo="/frontend-tools"><app-background-chat /></app-demo-frame>`,
})
export class FrontendToolsDemo {}

@Component({
  imports: [DemoFrame, SubagentsFeatureComponent],
  template: `<app-demo-frame backTo="/multi-agent/subagents"><app-subagents-feature /></app-demo-frame>`,
})
export class SubagentsDemo {}

// ADDED: the Components and surfaces page (React sidebar, Angular tab) runs as its own app in
// frontend-genui/ (ng serve :4352): provideGenerativeUI must be in the root providers. This route
// only forwards there.
@Component({
  imports: [DemoFrame],
  template: `
    <app-demo-frame backTo="/generative-ui/components">
      <p class="p-4">This demo runs in <code>frontend-genui/</code> (:4352).</p>
    </app-demo-frame>
  `,
})
export class ComponentsDemo {
  constructor() {
    if (typeof window !== 'undefined') window.location.replace('http://localhost:4352/');
  }
}

// ADDED 2026-12-22 (owner's page list): Multimodal Attachments, Voice, A2UI, Open Generative UI, Authentication.
@Component({
  imports: [DemoFrame, MediaChatComponent],
  template: `<app-demo-frame backTo="/multimodal-attachments"><app-media-chat /></app-demo-frame>`,
})
export class MultimodalAttachmentsDemo {}

@Component({
  imports: [DemoFrame, VoiceChatComponent],
  template: `<app-demo-frame backTo="/voice"><app-voice-chat /></app-demo-frame>`,
})
export class VoiceDemo {}

// The route gives this demo its own CopilotKit (features/a2ui/a2ui.config.ts, app.routes.ts).
@Component({
  imports: [DemoFrame, CopilotChat],
  template: `<app-demo-frame backTo="/generative-ui/a2ui"><div class="h-full"><copilot-chat /></div></app-demo-frame>`,
})
export class A2uiDemo {}

// The route takes the page's app.config.ts providers (features/open-generative-ui/app.config.ts).
@Component({
  imports: [DemoFrame, CopilotChat],
  template: `<app-demo-frame backTo="/generative-ui/open-generative-ui"><div class="h-full"><copilot-chat /></div></app-demo-frame>`,
})
export class OpenGenerativeUiDemo {}

@Component({
  imports: [DemoFrame, AuthChatComponent],
  template: `<app-demo-frame backTo="/auth"><app-auth-chat /></app-demo-frame>`,
})
export class AuthDemo {}
