# Findings: CopilotKit docs, Built-in Agent + Angular

Open doc defects for https://docs.copilotkit.ai/angular/ (Angular selected, no agent backend, so the agent is CopilotKit's `BuiltInAgent`), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0 (`@copilotkit/core` 1.91.0), `@ag-ui/client` 1.0.5, `@angular/core` 22.3.2, `@tanstack/ai` 1.11.0 · `BuiltInAgent`, model `openai:gpt-6-luna` · Node 24.19.0, npm · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/`. CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Render agent state in your app](https://docs.copilotkit.ai/shared-state/rendering-in-app)
**#1 The Angular sidebar links a React-only page.**
- **Doc:** Shared State → "Render agent state in your app" has no Angular variant; it opens the framework-neutral page, whose frontend code is React (`useAgent`).
- **Result:** nothing an Angular reader can run. Harness note: "No Angular variant of this page exists. The doc sidebar links the framework-neutral page, whose frontend code is React (useAgent / useInterrupt / useHumanInTheLoop). Quoted, not mounted."

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/angular/human-in-the-loop/headless)
**#2 No documented BuiltInAgent setup emits an interrupt, so both interrupt UIs stay idle.**
- **Doc:** a typed `injectInterrupt` controller (useInterrupt) and `store().interruptController` on `injectAgentStore("ticketing")` (headless) that resolve or cancel a pending backend interrupt.
- **Result:** both mount and listen, but no interrupt ever arrives. Harness note: "Mounted and listening, but it stays idle: nothing on the Angular or Built-in Agent pages makes a BuiltInAgent emit an AG-UI interrupt."

### [Governed Action Approval UI](https://docs.copilotkit.ai/human-in-the-loop/governed-actions)
**#3 The Angular sidebar links a React-only page whose backend is LangGraph Python.**
- **Result:** nothing to run with Angular + Built-in Agent. Harness note: "No Angular variant of this page exists… Quoted, not mounted. The backend half is a LangGraph Python tool, not a BuiltInAgent."

### [MCP Servers](https://docs.copilotkit.ai/angular/mcp-servers)
**#4 Runs stop at the MCP tool call and never answer.**
- **Doc:** `new BuiltInAgent({ ..., mcpServers: [...] })` snippets (SSE, Streamable HTTP, user-managed clients, tool caching); none sets `maxSteps`.
- **Result:** the agent calls the MCP tool and the run ends with no reply. Harness note: "No snippet sets maxSteps, so each run stops at the MCP tool call without an answer. Dynamic authentication and Combining with mcpServers use undefined identifiers and are not mounted."
- HARNESS: the doc's placeholder MCP hosts are replaced by the local `mcp-server/` (:8460).

### [Headless UI](https://docs.copilotkit.ai/angular/custom-look-and-feel/headless-ui)
**#5 The page's headless chat does not compile with `ng serve` on today's packages.**
- **Doc:** `await this.copilotKit.core.runAgent({ agent });` (agent from `injectAgentStore("default")`), with the quickstart's `@copilotkit/angular` install.
- **Error:** `TS2739: Type 'AbstractAgent' is missing the following properties from type 'AbstractAgent': _threadId, _maxEnforcedEntries, maxEnforcedEntries` at the `runAgent` line; `ng serve` never serves the app.
- Cause: `@copilotkit/angular` 0.6.0 pins `@ag-ui/client` 1.0.2, while `@copilotkit/core` latest uses `@ag-ui/client` 1.0.5. Worked on the older lockfile (`@copilotkit/core` 1.85.0), so CI (npm `latest`) breaks where the team doc says ✅.
- HARNESS: the page runs in its own app (`frontend-headless/`, :4351, unpatched) because the compile error took the whole frontend down.

### [Sub-Agents](https://docs.copilotkit.ai/angular/multi-agent/subagents)
**#6 No delegation was logged: the supervisor never ran a sub-agent.**
- **Result:** the CI recording failed on 2026-12-07 (run 47824763855); previously ✅, set ❌ by the owner.

### [Threads Drawer](https://docs.copilotkit.ai/angular/prebuilt-components/copilot-threads-drawer)
**#7 No assistant reply in the chat (the run did not complete).**
- **Result:** the CI recording failed on 2026-12-07 (run 47824763855); previously ✅, set ❌ by the owner.

### [Components and surfaces](https://docs.copilotkit.ai/generative-ui/components)
**#8 The page's runtime does not start: `npx tsx server.ts` fails in an Angular app, and with that worked around every run fails with "chat() needs a threadId".**
- **Doc:** Angular tab, step 2: `server.ts` (`chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts, tools, abortController })`), "Start it with `npx tsx server.ts`", after `npm install @copilotkit/angular @angular/cdk @copilotkit/runtime @tanstack/ai @tanstack/ai-openai`.
- **Error:** `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in node_modules/@tanstack/ai/package.json`: an Angular app's `package.json` has no `"type": "module"`, so tsx loads `server.ts` as CommonJS and `@tanstack/ai` (1.11.0, ESM only) cannot be required. Nothing listens, and the chat's POST to the runtime fails with `net::ERR_CONNECTION_REFUSED` (probe, two runs).
- **Confirmed by harness:** the same file run as `.mts` (ESM) starts, but every run ends with `Agent execution failed: Error: chat() needs a threadId` (`@tanstack/ai` 1.x requires `threadId`; the page's `chat()` passes none), so no table and no reply. The repo keeps the verbatim `server.ts`.
- The page is in the React sidebar; its Angular tab runs in its own app (`frontend-genui/`, ng serve :4352, runtime :8461) because `provideGenerativeUI` must be in the root providers.

## Minor notes

- [Surfaces](https://docs.copilotkit.ai/generative-ui/components/surfaces) (Angular tab): `FeaturedProducts` and `ProductPage` use `Product`, which is never defined or imported (`ng serve`: TS2304), and the page never shows `ProductRow` (`./product-row.component`), `./shop-ui` (it is the Catalogs page's) or the `MyFallback` of its error config (ADDED in `frontend-genui/src/app/surfaces/`, stand-ins in `src/subpages/stand-ins.ts`).
- [Catalogs](https://docs.copilotkit.ai/generative-ui/components/catalogs) (Angular tab): "Combine catalogs" uses `cartUI`, `Hero` and `z`, never defined or imported; "Export the catalog" writes with Node's `fs` from the same module as the catalog, which a browser app cannot run (the harness shows the JSON instead).
- [State and actions](https://docs.copilotkit.ai/generative-ui/components/state-and-actions) (Angular tab): `CartState` / `CartActions` are written `@Component({ /* ... */ })`, which does not compile until a selector and template are filled in; `CartStore` (`./cart.store`) and the bound `ProductCard` are never shown; the `shop-ui.ts` snippets have no imports.
- [Adopt from A2UI](https://docs.copilotkit.ai/generative-ui/components/from-a2ui) (Angular tab): the "After" catalog uses `z`, `Airport` and `Arrow` without importing or defining them (`ng serve`: TS2304); with the import and two small components ADDED it works (local probes 3/3).

- [Components and surfaces](https://docs.copilotkit.ai/generative-ui/components) (#8): the optional `npm install chart.js maplibre-gl lucide` installs lucide 1.x, but `@copilotkit/angular` 0.7.0 wants the peer `lucide@^0.525.0`; every later `npm install` / `npm ci` stops on ERESOLVE (harness: `frontend-genui/.npmrc` legacy-peer-deps).
- [Tool Call Rendering](https://docs.copilotkit.ai/angular/generative-ui/tool-rendering): the `getWeather` handler fetches `/api/weather?city=`, which the page never defines; the harness adds a plain-text stand-in on the SSR server (`frontend/src/server.ts`, `ADDED:`).
