# Findings: CopilotKit docs, Built-in Agent + Angular

Open doc defects for https://docs.copilotkit.ai/angular/ (Angular selected, no agent backend, so the agent is CopilotKit's `BuiltInAgent`), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.6.0, `@copilotkit/runtime` 1.89.0 (`@copilotkit/core` 1.85.0), `@ag-ui/client` 1.0.5, `@angular/core` 22.1.1 · `BuiltInAgent`, model `openai:gpt-6-luna` · Node 24.19.0, npm · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/`. CI installs npm `latest` CopilotKit / AG-UI each run.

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

## Minor notes

- [Tool Call Rendering](https://docs.copilotkit.ai/angular/generative-ui/tool-rendering): the `getWeather` handler fetches `/api/weather?city=`, which the page never defines; the harness adds a plain-text stand-in on the SSR server (`frontend/src/server.ts`, `ADDED:`).
