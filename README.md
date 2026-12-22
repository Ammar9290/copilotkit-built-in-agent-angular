# CopilotKit + Angular — built-in agent harness

A navigable test harness for the CopilotKit docs as they read with the
**Angular** frontend selected and no agent backend selected, so the backend is
CopilotKit's own **built-in agent**. Every page in the doc sidebar's sections
below is a route. Each route runs the page's code as published, or quotes it
from the stored doc snapshot and says why it cannot run. Nothing is fixed: a
snippet that fails as published fails here too, and the route says so.

The docs start at https://docs.copilotkit.ai/quickstart. With Angular
selected, each sidebar link resolves to its `/angular/...` page. A2UI and Open
Generative UI are not in the sidebar; the Generative UI overview links them.

| Sidebar | Route | Doc page |
| --- | --- | --- |
| Getting Started | `/quickstart` | `/angular` |
| Chat | `/prebuilt-components` | `/angular/prebuilt-components` |
| | `/custom-look-and-feel/css` | `/angular/custom-look-and-feel/css` |
| | `/custom-look-and-feel/slots` | `/angular/custom-look-and-feel/slots` |
| | `/custom-look-and-feel/headless-ui` | `/angular/custom-look-and-feel/headless-ui` |
| | `/multimodal-attachments` | `/angular/multimodal-attachments` |
| | `/voice` | `/angular/voice` |
| Chat → Threads | `/threads-drawer` | `/angular/prebuilt-components/copilot-threads-drawer` |
| | `/headless-threads` | `/angular/headless-threads` |
| Chat | `/frontend-tools` | `/angular/frontend-tools` |
| Generative UI → Controlled | `/generative-ui/tool-based` | `/angular/generative-ui/tool-based` |
| | `/generative-ui/tool-rendering` | `/angular/generative-ui/tool-rendering` |
| Generative UI (linked from the overview) | `/generative-ui/a2ui` | `/angular/generative-ui/a2ui` |
| | `/generative-ui/open-generative-ui` | `/angular/generative-ui/open-generative-ui` |
| Interactivity → Shared state | `/shared-state` | `/angular/shared-state` |
| | `/shared-state/agent-readonly` | `/angular/shared-state/agent-readonly` |
| Interactivity → Human-in-the-loop | `/human-in-the-loop` | `/angular/human-in-the-loop` |
| | `/human-in-the-loop/use-interrupt` | `/angular/human-in-the-loop/useInterrupt` |
| | `/human-in-the-loop/headless` | `/angular/human-in-the-loop/headless` |
| Agent capabilities | `/multi-agent/subagents` | `/angular/multi-agent/subagents` |
| Built-in Agent | `/server-tools` | `/angular/server-tools` |
| | `/mcp-servers` | `/angular/mcp-servers` |
| | `/model-selection` | `/angular/model-selection` |
| | `/advanced-configuration` | `/angular/advanced-configuration` |
| Backend → Runtime | `/backend/copilot-runtime` | `/angular/backend/copilot-runtime` |
| | `/backend/runtime-endpoints` | `/angular/backend/runtime-endpoints` |
| | `/backend/custom-agent` ("Use any model router") | `/angular/backend/custom-agent` |
| | `/backend/agent-runner` | `/angular/backend/agent-runner` |
| | `/backend/ag-ui` | `/angular/backend/ag-ui` |
| Backend | `/auth` | `/angular/auth` |

`/status` in the app shows the same list with each route's status and notes.

## Architecture

```
Browser (Angular 22, zoneless)  ·  ng serve :4350
  |  @copilotkit/angular — provideCopilotKit, copilot-chat, signal APIs
  v
Node · frontend/server.ts
  :8450/api/copilotkit          quickstart `default` agent, plus `support`,
                                `ticketing`, `research-agent`, `weather`   (Intelligence)
  :8450/api/copilotkit-builtin  one agent per Built-in Agent / factory-mode snippet
  :8450/api/copilotkit-voice    Voice: runtime with a transcription service
  :8450/api/copilotkit-a2ui     A2UI: runtime with a2ui: {}
  :8450/auth/api/copilotkit     Authentication: the page's onRequest-hook listener
  :8452-8459/api/copilotkit     one runtime per Backend-page snippet that builds its own (8454 unused)
  :8451/api/copilotkit          Express single-route sample
  |  OPENAI_API_KEY (and other provider keys) from this process's environment
  v
Model  (openai:gpt-6-luna, as the docs write it)

MCP server · mcp-server/server.ts · :8460     stand-in for the MCP page's placeholder hosts
```

There is no agent process. `BuiltInAgent` is the agent, and it calls the model
provider from inside the runtime. As the Angular quickstart says, the runtime
runs as its own Node process, so the browser never holds the model key.

- **Main runtime** (`/api/copilotkit`). The quickstart's agent verbatim, plus
  CopilotKit Intelligence (for threads) and four more agent names that the
  Angular pages address: `support`, `ticketing`, `research-agent`, and
  `weather`. `weather` is Server Tools' "Defining a tool" agent, which
  Tool Call Rendering's `registerRenderToolCall` needs.
- **Built-in Agent runtime** (`/api/copilotkit-builtin`, no Intelligence).
  Every runnable `new BuiltInAgent({...})` snippet is registered under its own
  key. With this many agents on the Intelligence runtime, the browser timed out
  joining the run's realtime channel on every route.
- **Snippet runtimes** (ports 8452–8459, 8451). Each Backend-page sample that
  constructs its own `CopilotRuntime` gets its own port, so the page's
  `basePath: "/api/copilotkit"` stays as written. These samples are same-origin
  Next.js routes that set no CORS, so `server.ts` wraps them in a marked CORS
  shim.

The Built-in Agent and Backend demos use one picker
(`features/built-in-agent/agent-picker-chat.component.ts`). It points the root
`CopilotKit` at the picked runtime, with any `properties`, via
`CopilotKit.updateRuntime`, and restores the original when you leave.

## Prerequisites

- Node `^22.22.3 || ^24.15.0 || >=26.0.0` (the Angular 22 engine range)
- An OpenAI API key
- A CopilotKit Intelligence project key, for the Threads routes
- Optional: Anthropic, Google, MiniMax, and OpenRouter keys, for the agents
  that use them

## Start the project

```bash
cd frontend && npm install --legacy-peer-deps
cd ../mcp-server && npm install
cd ../frontend && cp example.env .env   # then fill in the keys
npm run dev
```

`npm run dev` starts the runtime, `ng serve`, and the MCP server under
`concurrently`. Open **http://localhost:4350**. The Introduction route runs a
live connection check against the runtime.

`--legacy-peer-deps` is needed for two reasons. First, an optional LangChain
peer of `@copilotkit/runtime` wants zod 3. Second, the AgentRunner page's
`npm install @copilotkit/sqlite-runner better-sqlite3` resolves better-sqlite3
13, against sqlite-runner's `^12.2.0` peer range.

## Configuration

| Variable | Used by |
| --- | --- |
| `OPENAI_API_KEY` | Every `openai:` / `openai/` agent. Required. |
| `CPK_INTELLIGENCE_API_KEY` | The main runtime's Intelligence client (threads). |
| `ANTHROPIC_API_KEY` | `model-anthropic`, `adv-anthropic-thinking`, `adv-overridable` (its override picks Anthropic), the factory reasoning samples, `factory-props-tanstack`. |
| `GOOGLE_API_KEY` | `model-google`. Read as the page says, although the missing-key error names `GOOGLE_GENERATIVE_AI_API_KEY`. |
| `MINIMAX_API_KEY` | `model-minimax`. |
| `OPENROUTER_API_KEY` | `model-openrouter`. **Unset, the sample sends `OPENAI_API_KEY` to openrouter.ai.** |
| `MY_OPENAI_KEY` | `model-api-key`. Unset, it falls back to `OPENAI_API_KEY`. |
| `MCP_API_KEY`, `DB_MCP_KEY` | MCP auth-header samples. Unset, they send `Bearer undefined`. |
| `MCP_SERVER_URL`, `MCP_PORT` | Where the MCP samples find `mcp-server/` (default `http://localhost:8460`). |

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Runtime + `ng serve` + MCP server. |
| `npm run runtime` | `server.ts` alone (`tsx --env-file=.env`). |
| `npm run mcp` | The local MCP server alone. |
| `npm start` | Angular dev server alone. |
| `npm run build` | Production build into `dist/`. |
| `npm run gen:sources` | Re-snapshots the source files the routes display, and extracts every code block from `doc-snapshot/pages` into `generated-doc-snippets.ts`. Runs before `start` and `build`. |

## How the code is laid out

| Path | What lives there |
| --- | --- |
| `frontend/server.ts` | Every runtime. The quickstart block is verbatim; everything after it is marked ADDED. |
| `frontend/agents/<page>.ts` | Built-in Agent pages' runnable snippets, verbatim, one function per snippet. |
| `frontend/backend/<page>.ts` | Backend pages' runnable snippets, verbatim. The TanStack AI tabs are in `custom-agent-tanstack.mts` (see findings). |
| `mcp-server/server.ts` | Self-defined MCP server standing in for the MCP page's placeholder hosts. |
| `frontend/src/app/features/<topic>/` | The Angular doc snippets, verbatim. A file is marked SELF-DEFINED where the page shows a bare call that needs a host. |
| `frontend/src/app/pages/` | One doc route per page: pass/fail steps, the running source, quoted unmounted snippets, findings. |
| `frontend/src/app/lib/nav-config.ts` | One entry per route. The nav, route headers, `/status`, and doc-sync all read from it. |
| `frontend/src/app/components/doc-snippet.ts` | `ui-doc-snippet`, which quotes a code block from the doc snapshot by page, heading, tab, and index. A snippet that disappears upstream renders as an error, not stale code. |

## Doc findings

Everything below was observed against this stack: `@copilotkit/angular`
0.6.0 and `@copilotkit/runtime` 1.89.0 (as reported by `/info`).

**Chat and Generative UI**
- **Frontend Tools:** the page's only snippet is a Showcase excerpt with no
  imports, and it uses `resolveGradient` and `BackgroundToolArgs` without
  defining them. The harness adds the imports and minimal versions of both
  (marked ADDED); `createBackgroundTool` itself is verbatim.
- **Tool Call Rendering:** the browser handler fetches `/api/weather`, which no
  page defines. `ng serve` answers 302 → `/`, so the tool result is the app's
  HTML shell. The render-only variant needs a server `getWeather({ city })`,
  but the only server `getWeather` in the docs (Server Tools) takes `location`.
- **Headless Threads:** `select()` only logs the id, so a clicked thread never
  reaches the chat's `threadId`.
- **Render agent state in your app, Governed Action Approval UI:** no Angular
  variant. Both are React-only, and Governed Actions' agent is LangGraph Python.
- **Sub-agents:** the Angular page skips its backend snippets ("no agent
  framework selected"). The Built-in Agent excerpt imports Showcase-only files.
  The Angular excerpt uses `readDelegations`, `subAgentRendererConfig`, and
  `this.feature` without defining them.
- **Pausing the Agent for Input, Headless Interrupts:** both mount but stay
  idle. No documented `BuiltInAgent` configuration emits an interrupt.

**Built-in Agent**
- **Server Tools:** only "Defining a tool" runs, and it passes the page's
  check (72 degrees and sunny). The other samples call `search`, `db`, and
  `searchFlights`, which are never defined.
- **MCP Servers:** no snippet sets `maxSteps`. Every run ends right after
  `TOOL_CALL_RESULT` with no answer, the server-tool combination included.
  Collisions give `staging_search` / `production_search`, as documented.
  `mcpClients: [client]` does not type-check (the `@ai-sdk/mcp` tool set is not
  assignable to `MCPClientProvider`), but it runs.
- **Model Selection:** with `OPENROUTER_API_KEY` unset, the OpenRouter sample
  sends `OPENAI_API_KEY` to openrouter.ai, and OpenRouter rejects it by name.
  `apiKey: process.env.MY_OPENAI_KEY` silently falls back to
  `OPENAI_API_KEY`.
- **Advanced Configuration:** on `gpt-6-luna` the AI SDK drops seven
  generation parameters: `temperature`, `topP`, `topK`, `presencePenalty`,
  `frequencyPenalty`, `stopSequences`, and `seed`. The page names only
  `topK`. "Overridable properties" shows a React `<CopilotKitProvider>` on
  the Angular page.

**Backend**
- **Use any model router:** every TanStack AI tab fails with `RUN_ERROR`
  "chat() needs a threadId" on `@tanstack/ai` 1.5.0, and none type-checks.
  The page pins no version. The packages are also ESM-only, so they cannot be
  imported statically from a CommonJS runtime. The Custom quick start fetches
  a placeholder host.
- **Runtime HTTP endpoints:** single-route mode answers `GET /info` with 404.
  Only the `POST {"method":"info"}` envelope works. The page says the Angular
  SDK negotiates the transport from the info response, and the demo's chat
  tests whether it does. Every other documented status (403, 400, 404)
  matched.
- **AgentRunner and persistence:** the SQLite install line conflicts on peers,
  and `dbPath: "./data/threads.db"` fails with "Cannot open database because
  the directory does not exist".

## Doc drift detection

`/doc-sync` keeps this repo honest about the docs it mirrors. Press **Sync docs now** (on the landing page or on `/doc-sync`) and it fetches the markdown source behind all 28 tracked doc pages, diffs each against the copy stored in `doc-snapshot/`, replaces that copy, and reports what moved — ranked by whether the change can actually break an implementation.

Doc pages are fetched by appending `.md` to their URL, which returns the authored MDX rather than the rendered HTML. Every response is checked for `text/markdown` before it is allowed near the snapshot: a URL that misses the markdown handler still answers `200` with the HTML app shell, and writing that in would destroy the baseline. A run commits all pages or none.

**Severity is decided by where the edit landed**, not how big it was:

| Level | Trigger |
|---|---|
| **High** | a changed line inside a fenced code block, a changed fence count, or a page that now 404s and is gone from the sitemap |
| **Medium** | a changed heading, changed frontmatter `title`/`description`, or prose in the same section as changed code |
| **Low** | other prose |

**Sections checked** lists every tracked page in nav order with a mark — `✓` unchanged, `!` changed, `+` stored, `✗` 404, `~` unstable, `·` not checked. Expanding a row shows the comparison: for a changed page the diff (`−` existing snapshot, `+` newly fetched), and for an unchanged one the two matching hashes, which is the evidence the check ran.

**`doc-snapshot/CHANGELOG.md`** is the record that survives a re-sync. Because syncing replaces the copy it just compared against, the run *after* a change reports nothing — so the changelog is written at the moment of discovery and never rewritten later. Only changed pages are recorded; a clean run does not touch the file. It keeps the three most recent dated entries, counted rather than aged.

**One sync date.** `syncedAt` in `doc-snapshot/manifest.json`, rewritten on every run. There is no hand-maintained date to keep in step with it.

### How it is wired on Angular

Angular has no server-action equivalent, so the boundary is plain HTTP. Everything that fetches docs or touches the snapshot lives in `frontend/src/app/lib/doc-sync/` and is imported **only** from `frontend/src/server.ts`, which exposes two endpoints:

| Endpoint | Purpose |
|---|---|
| `GET /api/doc-sync` | current manifest summary + the latest report |
| `POST /api/doc-sync/run` | runs the sync, returns the result |

They sit on the SSR server rather than the Copilot Runtime because that is the Angular app's own server: `ng serve` routes through it in development (`ssr.entry` in `angular.json`) and it ships in `dist/`, so the button works in both without a second process. The browser half is `DocSyncClient`, a root-provided service holding signals — nothing in the browser bundle imports `node:fs`, which the build verifies by never resolving those modules into `dist/browser`.

**To test it**, edit any `doc-snapshot/pages/*.md` file and press the button — a line inside a code fence for High, a `##` heading for Medium, a sentence for Low. The comparison reads the stored file itself, so nothing else needs changing. Both `/doc-sync` and the changelog label the result as a local snapshot edit rather than upstream drift.

Commit `doc-snapshot/` — `pages/`, `manifest.json` and `CHANGELOG.md` are the baseline every diff is taken against. `reports/` is gitignored.

> **Note** — this repo's `DOCS_ROOT` is the whole `/angular` section, so the sitemap check reports every uncovered Angular doc page. The first sync folds them into `manifest.json`'s `knownUnmapped`; prune that list as you add routes.

---

