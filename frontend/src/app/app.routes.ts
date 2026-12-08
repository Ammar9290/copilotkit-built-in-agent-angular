import { Routes, type Route } from '@angular/router';

import { AppChrome } from './components/app-chrome';

type Loader = NonNullable<Route['loadComponent']>;

const chat = (name: keyof typeof import('./pages/chat')): Loader => () =>
  import('./pages/chat').then((m) => m[name]);
const genUi = (name: keyof typeof import('./pages/generative-ui')): Loader => () =>
  import('./pages/generative-ui').then((m) => m[name]);
const inter = (name: keyof typeof import('./pages/interactivity')): Loader => () =>
  import('./pages/interactivity').then((m) => m[name]);
const bia = (name: keyof typeof import('./pages/built-in-agent')): Loader => () =>
  import('./pages/built-in-agent').then((m) => m[name]);
const backend = (name: keyof typeof import('./pages/backend')): Loader => () =>
  import('./pages/backend').then((m) => m[name]);
// ADDED 2026-12-08: Components and surfaces sub-pages (pages/genui-subpages.ts).
const genSub = (name: Exclude<keyof typeof import('./pages/genui-subpages'), 'GenuiSubpageView' | 'GenuiSubpageDemo'>): Loader => () =>
  import('./pages/genui-subpages').then((m) => m[name]);
const demo = (name: keyof typeof import('./pages/demos')): Loader => () =>
  import('./pages/demos').then((m) => m[name]);

/**
 * Doc routes render inside the sidebar chrome; demo routes render outside it,
 * so a demo can be screen-recorded with no page furniture. Paths mirror
 * `src/app/lib/nav-config.ts`.
 */
const DOC_ROUTES: Array<[path: string, page: Loader, demo?: Loader]> = [
  ['quickstart', () => import('./pages/quickstart'), demo('QuickstartDemo')],
  ['prebuilt-components', chat('PrebuiltComponentsPage'), demo('PrebuiltComponentsDemo')],
  ['custom-look-and-feel/css', chat('CssPage'), demo('CssDemo')],
  ['custom-look-and-feel/slots', chat('SlotsPage'), demo('SlotsDemo')],
  ['custom-look-and-feel/headless-ui', chat('HeadlessUiPage'), demo('HeadlessUiDemo')],
  ['threads-drawer', chat('ThreadsDrawerPage'), demo('ThreadsDrawerDemo')],
  ['headless-threads', chat('HeadlessThreadsPage'), demo('HeadlessThreadsDemo')],
  ['frontend-tools', chat('FrontendToolsPage'), demo('FrontendToolsDemo')],
  ['generative-ui/tool-based', genUi('ToolBasedPage'), demo('ToolBasedDemo')],
  ['generative-ui/tool-rendering', genUi('ToolRenderingPage'), demo('ToolRenderingDemo')],
  ['generative-ui/components', genUi('ComponentsPage'), demo('ComponentsDemo')], // ADDED: React-sidebar page, Angular tab (frontend-genui/)
  ['generative-ui/components/surfaces', genSub('SurfacesPage'), genSub('SurfacesDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/catalogs', genSub('CatalogsPage'), genSub('CatalogsDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/standard-catalog', genSub('StandardCatalogPage'), genSub('StandardCatalogDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/state-and-actions', genSub('StateAndActionsPage'), genSub('StateAndActionsDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/theming', genSub('ThemingPage'), genSub('ThemingDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/transports', genSub('TransportsPage'), genSub('TransportsDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/markdown-mode', genSub('MarkdownModePage'), genSub('MarkdownModeDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['generative-ui/components/from-a2ui', genSub('FromA2uiPage'), genSub('FromA2uiDemo')], // ADDED: React-sidebar sub-page, Angular tab (frontend-genui/)
  ['shared-state', inter('SharedStatePage'), demo('SharedStateDemo')],
  ['shared-state/rendering-in-app', inter('RenderingInAppPage')],
  ['shared-state/agent-readonly', inter('AgentReadonlyPage'), demo('AgentReadonlyDemo')],
  ['human-in-the-loop', inter('HitlPage'), demo('HitlDemo')],
  ['human-in-the-loop/use-interrupt', inter('UseInterruptPage'), demo('UseInterruptDemo')],
  ['human-in-the-loop/headless', inter('HeadlessInterruptsPage'), demo('HeadlessInterruptsDemo')],
  ['human-in-the-loop/governed-actions', inter('GovernedActionsPage')],
  ['multi-agent/subagents', inter('SubagentsPage'), demo('SubagentsDemo')],
  ['server-tools', bia('ServerToolsPage'), demo('ServerToolsDemo')],
  ['mcp-servers', bia('McpServersPage'), demo('McpServersDemo')],
  ['model-selection', bia('ModelSelectionPage'), demo('ModelSelectionDemo')],
  ['advanced-configuration', bia('AdvancedConfigurationPage'), demo('AdvancedConfigurationDemo')],
  ['backend/copilot-runtime', backend('CopilotRuntimePage'), demo('CopilotRuntimeDemo')],
  ['backend/runtime-endpoints', backend('RuntimeEndpointsPage'), demo('RuntimeEndpointsDemo')],
  ['backend/custom-agent', backend('CustomAgentPage'), demo('CustomAgentDemo')],
  ['backend/custom-ag-ui-agent', backend('CustomAgUiAgentPage'), demo('CustomAgUiAgentDemo')],
  ['backend/agent-runner', backend('AgentRunnerPage'), demo('AgentRunnerDemo')],
  ['backend/ag-ui', backend('AgUiPage'), demo('AgUiDemo')],
];

export const routes: Routes = [
  // Chrome-free demos.
  ...DOC_ROUTES.filter(([, , d]) => d).map(([path, , d]) => ({
    path: `${path}/demo`,
    loadComponent: d,
  })),

  // Doc routes, inside the sidebar chrome.
  {
    path: '',
    component: AppChrome,
    children: [
      { path: '', loadComponent: () => import('./pages/introduction') },
      ...DOC_ROUTES.map(([path, page]) => ({ path, loadComponent: page })),
      { path: 'status', loadComponent: () => import('./pages/status') },
      { path: 'doc-sync', loadComponent: () => import('./pages/doc-sync') },
      { path: '**', redirectTo: '' },
    ],
  },
];
