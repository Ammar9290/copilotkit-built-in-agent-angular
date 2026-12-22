/**
 * The nav, every route header, the demo links, `/status`, and the doc-sync
 * corpus all read from here, so a doc page and its implementation status are
 * described exactly once.
 *
 * Groups mirror the sidebar at https://docs.copilotkit.ai/quickstart with the
 * Angular framework selected and no agent backend selected (so the backend is
 * CopilotKit's own BuiltInAgent). Every page links to its `/angular/...`
 * variant.
 */

/**
 * There is exactly one doc-sync date in this repo, and it is not here: it is
 * `syncedAt` in `doc-snapshot/manifest.json`, written every time the sync
 * button runs. `/doc-sync` is the single place that answers "how current are
 * these docs".
 */
export const DOCS_ROOT = 'https://docs.copilotkit.ai/angular';

/**
 * working   — implemented and exercisable against the local stack.
 * partial   — implemented, but something outside this repo limits it
 *             (a premium license, a missing key, a runtime capability), or
 *             only some of the page's snippets can run.
 * reference — intentionally not a live feature; notes surface only.
 * broken    — the page's code cannot run as published.
 */
export type RouteStatus = 'working' | 'partial' | 'reference' | 'broken' | 'not-started';

export interface RouteMeta {
  /** App route path. */
  path: string;
  /** Nav label — the doc sidebar's label. */
  title: string;
  /** Doc page this route tests, relative to docs.copilotkit.ai. */
  docPath: string;
  /** One-line description in our own words. */
  summary: string;
  status: RouteStatus;
  /** Shown in the route header when the status is not plain "working". */
  statusNote?: string;
  /** Feature requires a CopilotKit Intelligence license. */
  premium?: boolean;
  /**
   * This route owns a live interactive surface, which lives at `<path>/demo`
   * rather than on the page itself. The doc route keeps the explanation and the
   * source; the demo route is chrome-free so it can be screen-recorded alone.
   */
  hasDemo?: boolean;
}

/** Where a route's interactive demo lives, if it has one. */
export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === '/' ? '/demo' : `${route.path}/demo`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

export const NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    routes: [
      {
        path: '/',
        title: 'Introduction',
        docPath: '/angular',
        summary: 'What this harness covers, how its processes fit together, and a live connection check.',
        status: 'reference',
        statusNote: 'Landing page — orientation and a live connection check.',
      },
      {
        path: '/quickstart',
        hasDemo: true,
        title: 'Quickstart',
        docPath: '/angular',
        summary:
          'A Node Copilot Runtime registering a default BuiltInAgent, provideCopilotKit, the package stylesheet, and one copilot-chat.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Chat',
    routes: [
      {
        path: '/prebuilt-components',
        hasDemo: true,
        title: 'Prebuilt Components',
        docPath: '/angular/prebuilt-components',
        summary: 'An inline copilot-chat bound to the support agent, plus a popup and a docked sidebar with two-way open.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/css',
        hasDemo: true,
        title: 'CSS Customization',
        docPath: '/angular/custom-look-and-feel/css',
        summary: 'Scoped CSS on the chat’s stable message classes under a .support-chat host.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/slots',
        hasDemo: true,
        title: 'Slots (Subcomponents)',
        docPath: '/angular/custom-look-and-feel/slots',
        summary: 'A standalone component passed as assistantMessageComponent, plus assistantMessageClass.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/headless-ui',
        hasDemo: true,
        title: 'Headless UI',
        docPath: '/angular/custom-look-and-feel/headless-ui',
        summary: 'A transcript and composer rendered from injectAgentStore, run through CopilotKitCore.runAgent.',
        status: 'working',
      },
      {
        // ADDED 2026-12-22 (owner's page list)
        path: '/multimodal-attachments',
        hasDemo: true,
        title: 'Multimodal Attachments',
        docPath: '/angular/multimodal-attachments',
        summary: 'copilot-chat with an AttachmentsConfig: file picker, drag and drop and paste; files go inline as base64.',
        status: 'working',
      },
      {
        // ADDED 2026-12-22 (owner's page list)
        path: '/voice',
        hasDemo: true,
        title: 'Voice',
        docPath: '/angular/voice',
        summary: 'The composer mic on a runtime with a transcription service, plus a getWeather renderer.',
        status: 'working',
        statusNote:
          'The page links its backend setup to the generic /voice page (Next.js route only); ported to the Node runtime here. Needs OPENAI_TRANSCRIPTION_API_KEY.',
      },
    ],
  },
  {
    title: 'Chat — Threads',
    routes: [
      {
        path: '/threads-drawer',
        hasDemo: true,
        title: 'Threads Drawer',
        docPath: '/angular/prebuilt-components/copilot-threads-drawer',
        summary: 'copilot-threads-drawer beside copilot-chat under one provideCopilotChatConfiguration.',
        status: 'partial',
        premium: true,
        statusNote:
          'The drawer reads the platform’s threads license feature. With CPK_INTELLIGENCE_API_KEY set and licensed it lists threads; otherwise it renders its locked state, which is the documented fallback.',
      },
      {
        path: '/headless-threads',
        hasDemo: true,
        title: 'Headless Threads',
        docPath: '/angular/headless-threads',
        summary: 'A thread list on injectThreads, and copilot-chat resumed through its threadId input.',
        status: 'partial',
        premium: true,
        statusNote:
          'Thread data comes from Intelligence. The page’s select() only logs the id ("Store this id and bind it…"), so clicking a thread does not switch the chat as published.',
      },
    ],
  },
  {
    title: 'Chat — Frontend Tools',
    routes: [
      {
        path: '/frontend-tools',
        hasDemo: true,
        title: 'Frontend Tools',
        docPath: '/angular/frontend-tools',
        summary: 'registerFrontendTool with a typed config around a writable signal.',
        status: 'partial',
        statusNote:
          'The page’s only snippet is a Showcase excerpt with no imports, and it uses resolveGradient and BackgroundToolArgs without defining them. The harness adds the imports and minimal versions of both (marked ADDED); createBackgroundTool is verbatim.',
      },
    ],
  },
  {
    title: 'Generative UI — Controlled',
    routes: [
      {
        path: '/generative-ui/tool-based',
        hasDemo: true,
        title: 'Components as Tools',
        docPath: '/angular/generative-ui/tool-based',
        summary: 'registerComponent: a standalone incident card the agent calls as a display-only tool.',
        status: 'working',
      },
      {
        path: '/generative-ui/tool-rendering',
        hasDemo: true,
        title: 'Tool Call Rendering',
        docPath: '/angular/generative-ui/tool-rendering',
        summary: 'A weather card rendered for a browser tool (registerFrontendTool) and for a server tool (registerRenderToolCall).',
        status: 'partial',
        statusNote:
          'Both snippets mount. The browser handler fetches /api/weather, which nothing on the page defines; the dev server redirects it to /, so the tool result is this app’s HTML shell. The server variant needs a server getWeather taking city; the Server Tools page’s getWeather takes location, so the card shows no city.',
      },
      {
        // ADDED 2026-12-22 (owner's page list); linked from the Generative UI overview
        path: '/generative-ui/a2ui',
        hasDemo: true,
        title: 'A2UI',
        docPath: '/angular/generative-ui/a2ui',
        summary: 'provideCopilotKit a2ui: a typed catalog, Custom Element entries, catalog CSS and recovery thresholds.',
        status: 'broken',
        statusNote:
          'The provider passes catalog: productCatalog, which the page never defines (nor dynamicString, AcmeBadge, PanelComponent); without a catalog A2UI stays off (FINDINGS.md #9).',
      },
      {
        // ADDED 2026-12-22 (owner's page list); linked from the Generative UI overview
        path: '/generative-ui/open-generative-ui',
        hasDemo: true,
        title: 'Open Generative UI',
        docPath: '/angular/generative-ui/open-generative-ui',
        summary: 'openGenerativeUI in provideCopilotKit: sandboxed HTML/CSS/JS in the chat with one host function.',
        status: 'broken',
        statusNote:
          'The agent calls generateSandboxedUi and the tool renderer mounts, but no sandbox ever renders: the page shows only the frontend opt-in, never the runtime side (FINDINGS.md #10).',
      },
    ],
  },
  {
    // ADDED 2026-12-08 (owner's request): the page is in the React sidebar, and its tabs carry Angular code.
    title: 'Generative UI — Components and surfaces',
    routes: [
      {
        path: '/generative-ui/components',
        hasDemo: true,
        title: 'Components and surfaces',
        docPath: '/generative-ui/components',
        summary:
          'The page’s Angular tab: its own Node runtime (BuiltInAgent factory mode, TanStack AI) and an app with provideGenerativeUI({ ui: standardUI }) in the root providers.',
        status: 'broken',
        statusNote:
          'The page’s server.ts does not start with npx tsx in an Angular app (@tanstack/ai is ESM only); run as ESM, every run fails with “chat() needs a threadId” (FINDINGS.md #8). provideGenerativeUI must be in the root providers, so the page runs as its own Angular app in frontend-genui/ (ng serve :4352, runtime :8461); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/surfaces',
        hasDemo: true,
        title: 'Surfaces',
        docPath: '/generative-ui/components/surfaces',
        summary: 'Page targets (<copilot-generative-ui-surface>) next to the chat: featured row with fallback, one target per product, a target with no auto-scroll; errorFallback + onError.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/catalogs',
        hasDemo: true,
        title: 'Catalogs',
        docPath: '/generative-ui/components/catalogs',
        summary: 'createGenerativeUI catalogs: shopUI, extends, zod vs Valibot, exportA2UICatalog with parameterOrder and functions.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/standard-catalog',
        hasDemo: true,
        title: 'Standard catalog',
        docPath: '/generative-ui/components/standard-catalog',
        summary: 'standardUI as it is, with extends, omit and overrides.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/state-and-actions',
        hasDemo: true,
        title: 'State and actions',
        docPath: '/generative-ui/components/state-and-actions',
        summary: 'App state (bind + connectGenerativeUIState), functions (registerGenerativeUIFunction), an event sent to the agent, a writable model() input.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/theming',
        hasDemo: true,
        title: 'Theming',
        docPath: '/generative-ui/components/theming',
        summary: 'The theme option, a GenerativeUITheme file, dark-mode colors, mapStyle and CSS variables.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/transports',
        hasDemo: true,
        title: 'Transports',
        docPath: '/generative-ui/components/transports',
        summary: 'Tool and markdown transports, agentIds, and a runtime with generativeUI: true.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/markdown-mode',
        hasDemo: true,
        title: 'Markdown mode',
        docPath: '/generative-ui/components/markdown-mode',
        summary: 'transport: "markdown": a2ui blocks in the reply; a page target; sendContext: false.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
      {
        // ADDED 2026-12-08 (owner's request): React-sidebar sub-page, Angular tab.
        path: '/generative-ui/components/from-a2ui',
        hasDemo: true,
        title: 'Adopt from A2UI',
        docPath: '/generative-ui/components/from-a2ui',
        summary: 'The converted flights catalog (standardUI + Airport + Arrow) given to provideGenerativeUI.',
        status: 'working',
        statusNote: 'Runs in frontend-genui/ (ng serve :4352) as its own root app, on the harness runtime :8462 (the page publishes no server); the demo link forwards there.',
      },
    ],
  },
  {
    title: 'Interactivity — Shared state',
    routes: [
      {
        path: '/shared-state',
        hasDemo: true,
        title: 'Shared State',
        docPath: '/angular/shared-state',
        summary: 'injectAgentStore state read through signals, written with agent.setState.',
        status: 'working',
      },
      {
        path: '/shared-state/agent-readonly',
        hasDemo: true,
        title: 'Agent Read-Only Context',
        docPath: '/angular/shared-state/agent-readonly',
        summary: 'connectAgentContext with signal accessors, and the CopilotKitAgentContext directive.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Interactivity — Human-in-the-loop',
    routes: [
      {
        path: '/human-in-the-loop',
        hasDemo: true,
        title: 'HITL Overview',
        docPath: '/angular/human-in-the-loop',
        summary: 'registerHumanInTheLoop with a typed approval card that answers through respond().',
        status: 'working',
      },
      {
        path: '/human-in-the-loop/use-interrupt',
        hasDemo: true,
        title: 'Pausing the Agent for Input',
        docPath: '/angular/human-in-the-loop/useInterrupt',
        summary: 'A typed injectInterrupt controller that resolves or cancels a pending backend interrupt.',
        status: 'partial',
        statusNote:
          'Mounted and listening, but it stays idle: nothing on the Angular or Built-in Agent pages makes a BuiltInAgent emit an AG-UI interrupt.',
      },
      {
        path: '/human-in-the-loop/headless',
        hasDemo: true,
        title: 'Headless Interrupts',
        docPath: '/angular/human-in-the-loop/headless',
        summary: 'store().interruptController on injectAgentStore("ticketing").',
        status: 'partial',
        statusNote:
          'Mounted against a "ticketing" agent the harness registers, and idle for the same reason as Pausing the Agent for Input: no documented BuiltInAgent configuration emits an interrupt.',
      },
    ],
  },
  {
    title: 'Agent capabilities',
    routes: [
      {
        path: '/multi-agent/subagents',
        hasDemo: true,
        title: 'Sub-agents',
        docPath: '/angular/built-in-agent/multi-agent/subagents',
        summary: 'A supervisor delegating to research, writing, and critique sub-agents, with a live delegation log.',
        status: 'partial',
        statusNote:
          'The page shows excerpts of the CopilotKit Showcase app it embeds as its live demo. The demo here is ported from that Showcase source (credited per file). Adapted for @tanstack/ai 1.5.0: the Showcase pins 0.35.0, and the page’s own snippet fails on 1.5.0 with "chat() needs a threadId".',
      },
    ],
  },
  {
    title: 'Built-in Agent',
    routes: [
      {
        path: '/server-tools',
        hasDemo: true,
        title: 'Server Tools',
        docPath: '/angular/server-tools',
        summary: 'defineTool server tools on a BuiltInAgent, executed in the runtime.',
        status: 'partial',
        statusNote:
          'Only "Defining a tool" runs. Multiple tools, Error handling, and Complex Zod schemas call search, db, and searchFlights, which the page never defines; Multi-step reuses those tools.',
      },
      {
        path: '/mcp-servers',
        hasDemo: true,
        title: 'MCP Servers',
        docPath: '/angular/mcp-servers',
        summary: 'BuiltInAgent connected to MCP servers over SSE and Streamable HTTP, plus user-managed clients and tool caching.',
        status: 'partial',
        statusNote:
          'Placeholder hosts are replaced by the local mcp-server/. No snippet sets maxSteps, so each run stops at the MCP tool call without an answer. Dynamic authentication and Combining with mcpServers use undefined identifiers and are not mounted.',
      },
      {
        path: '/model-selection',
        hasDemo: true,
        title: 'Model Selection',
        docPath: '/angular/model-selection',
        summary: 'One BuiltInAgent per provider string, an explicit apiKey, and an OpenRouter LanguageModel.',
        status: 'partial',
        statusNote:
          'OpenAI runs. Anthropic, Google, MiniMax, and OpenRouter need their own keys. With OPENROUTER_API_KEY unset, the OpenRouter sample sends OPENAI_API_KEY to openrouter.ai. Custom Models, Azure, and the provider.chat sample use placeholder models or resources and are quoted only.',
      },
      {
        path: '/advanced-configuration',
        hasDemo: true,
        title: 'Advanced Configuration',
        docPath: '/angular/advanced-configuration',
        summary: 'Tool choice, system prompt, generation parameters, provider options, overridable properties, message forwarding, and URL downloads.',
        status: 'partial',
        statusNote:
          'Multi-step tool calling uses searchDocs and createTicket, not defined here. On the page’s gpt-6-luna, seven generation parameters are dropped as unsupported; the page names only topK. Overridable properties shows a React CopilotKitProvider on the Angular page; the harness sends the same properties through CopilotKit.updateRuntime.',
      },
    ],
  },
  {
    title: 'Backend — Runtime',
    routes: [
      {
        path: '/backend/copilot-runtime',
        hasDemo: true,
        title: 'Copilot Runtime',
        docPath: '/angular/backend/copilot-runtime',
        summary: 'The runtime setup, the default agent, agents-map keys as routing names, and /info.',
        status: 'partial',
        statusNote:
          'The setup and default-agent runtimes are mounted on this harness’s Node server instead of a Next.js route. Middleware, header forwarding, and direct HttpAgent connections are quoted: they need an external agent at localhost:8000.',
      },
      {
        path: '/backend/runtime-endpoints',
        hasDemo: true,
        title: 'Runtime HTTP endpoints',
        docPath: '/angular/backend/runtime-endpoints',
        summary: 'Live probes of the multi-route endpoints, the thread routes, and the Express single-route envelope.',
        status: 'partial',
        statusNote:
          'The Express single-route sample is mounted on its own port. The onBeforeHandler sample uses resolveUser and userOwnsThread, which the page never defines.',
      },
      {
        path: '/backend/custom-agent',
        hasDemo: true,
        title: 'Use any model router',
        docPath: '/angular/backend/custom-agent',
        summary: 'BuiltInAgent factory mode over the AI SDK, TanStack AI, and a custom event generator.',
        status: 'broken',
        statusNote:
          'The AI SDK tabs run. Every TanStack AI tab fails with "chat() needs a threadId" (@tanstack/ai 1.11.0; FINDINGS.md #11). The Custom quick start fetches https://your-llm-api.com, a placeholder. Reasoning samples need ANTHROPIC_API_KEY.',
      },
      {
        path: '/backend/agent-runner',
        hasDemo: true,
        title: 'AgentRunner and persistence',
        docPath: '/angular/backend/agent-runner',
        summary: 'InMemoryAgentRunner explicit and bounded, SqliteAgentRunner, onConcurrentRun, and a subclassed runner.',
        status: 'partial',
        statusNote:
          'Each runner gets its own runtime. The page’s install line (npm install @copilotkit/sqlite-runner better-sqlite3) resolves better-sqlite3 13, which conflicts with sqlite-runner’s ^12.2.0 peer range. Installed anyway, SqliteAgentRunner fails to start until ./data exists: its dbPath "./data/threads.db" names a directory the page never creates (start-all.sh creates it, ADDED).',
      },
      {
        path: '/backend/ag-ui',
        hasDemo: true,
        title: 'Connect AG-UI agents',
        docPath: '/angular/backend/ag-ui',
        summary: 'injectAgentStore on "research-agent", an AG-UI event subscription, and the proxy pattern.',
        status: 'partial',
        statusNote:
          'The two Angular components run against a "research-agent" the harness registers. The HttpAgent at localhost:8000 is quoted: there is no AG-UI server there.',
      },
      {
        // ADDED 2026-12-22 (owner's page list; in the Backend section of the sidebar)
        path: '/auth',
        hasDemo: true,
        title: 'Authentication',
        docPath: '/angular/auth',
        summary: 'Bearer headers through CopilotKit.updateRuntime, and an onRequest hook that rejects requests without a valid session.',
        status: 'working',
        statusNote: 'readSessionToken() and verifySession() are never defined on the page; the demo uses the Showcase token demo-token-123.',
      },
    ],
  },
  {
    title: 'Doc Sync',
    routes: [
      {
        path: '/doc-sync',
        title: 'Doc drift',
        docPath: '/angular',
        summary:
          'Re-fetches the markdown behind every tracked doc page and diffs it against the stored snapshot, flagging changes inside code blocks.',
        status: 'reference',
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: Pick<RouteMeta, 'docPath'>): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: 'Working',
  partial: 'Partial',
  reference: 'Reference',
  broken: 'Broken',
  'not-started': 'Not started',
};
