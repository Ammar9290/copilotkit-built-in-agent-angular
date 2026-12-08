# Built-in Agent + angular harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Built-in Agent (angular): https://docs.copilotkit.ai/angular. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **4350**: frontend (ng serve)
  - **4351**: ng serve for frontend-headless/ (Headless UI page only)
  - **4352**: ng serve for frontend-genui/ (Components and surfaces page only (React-sidebar page, Angular tab, own app); provideGenerativeUI is root-only)
  - **8450**: Copilot Runtime (frontend/server.ts): /api/copilotkit (Intelligence) and /api/copilotkit-builtin
  - **8451**: Express single-route sample runtime
  - **8452**: snippet runtime: Copilot Runtime — Setting up the runtime
  - **8453**: snippet runtime: Copilot Runtime — The default agent
  - **8454**: snippet runtime: Write your own AG-UI agent — Register it in the runtime
  - **8455**: snippet runtime: AgentRunner — Choosing a runner
  - **8456**: snippet runtime: AgentRunner — Bounding in-memory history
  - **8457**: snippet runtime: AgentRunner — SqliteAgentRunner
  - **8458**: snippet runtime: AgentRunner — onConcurrentRun: supersede
  - **8459**: snippet runtime: AgentRunner — MyRunner
  - **8460**: MCP server (mcp-server/server.ts), stand-in for the MCP Servers page's hosts
  - **8461**: Components and surfaces: the doc's own server.ts (frontend-genui/server.ts; doc: 8200), BuiltInAgent + TanStack AI
  - **8462**: Components and surfaces sub-pages runtime (frontend-genui/harness-runtime.ts; the quickstart's BuiltInAgent)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Angular has no server route, so the Copilot Runtime is its own Node process (`frontend/server.ts`, 8450); the browser posts to it across origins.
- No agent process: BuiltInAgent runs inside the runtime and calls the model (openai:gpt-6-luna, as the docs write it).
- Each doc page is a route in `frontend/` with a chrome-free `/<route>/demo`.
- The Headless UI page runs alone in `frontend-headless/` (4351): its verbatim code fails `ng serve` (FINDINGS.md #5).
- Page statuses are taken from the team QA doc, not probed.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
