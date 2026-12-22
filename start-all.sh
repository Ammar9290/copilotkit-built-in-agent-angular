#!/usr/bin/env bash
# HARNESS: starts every Built-in Agent + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8460 MCP server (mcp-server/server.ts; doc: 8300), stand-in for the MCP Servers page's hosts
#   8450 Copilot Runtime (frontend/server.ts; doc: 8200): /api/copilotkit, /api/copilotkit-builtin
#   8451 Express single-route sample (doc: 8201); 8452-8459 Backend-page snippet runtimes (doc: 8210-8217)
#   4350 ng serve (doc: 4200; angular.json serve.options.port)
#   4351 ng serve for frontend-headless/ (Headless UI page only: its verbatim code fails to compile with
#        today's packages, FINDINGS.md #5, so it runs apart and the other pages still build)
#   4352 ng serve for frontend-genui/ (Components and surfaces page only: provideGenerativeUI must be in the
#        root providers, so the page's Angular tab runs as its own app; ADDED 2026-12-08)
#   8461 the page's own Copilot Runtime (frontend-genui/server.ts; doc: 8200)
#   8462 the Components and surfaces SUB-PAGES' runtime (frontend-genui/harness-runtime.ts: the quickstart's
#        BuiltInAgent; the sub-pages publish no server; ADDED 2026-12-08). frontend-genui/ also serves the
#        sub-pages, one root app per sub-page (src/main.ts picks it from the URL path)
# No agent process: BuiltInAgent runs inside the runtime. Keys: frontend/.env (OPENAI_API_KEY,
# CPK_INTELLIGENCE_API_KEY); see frontend/example.env. A missing .env starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs
# ADDED 2026-12-22: the AgentRunner page's SqliteAgentRunner uses dbPath "./data/threads.db" and never says to
# create ./data; without it the runner fails to start ("Cannot open database because the directory does not exist").
mkdir -p frontend/data

(cd mcp-server && npx tsx server.ts > ../logs/mcp-8460.log 2>&1) &
(cd frontend && npx tsx --env-file-if-exists=.env server.ts > ../logs/runtime-8450.log 2>&1) &
(cd frontend && npm start -- --port 4350 > ../logs/angular-4350.log 2>&1) &
(cd frontend-headless && npm start > ../logs/angular-headless-4351.log 2>&1) &  # HARNESS: isolated Headless UI app
(cd frontend-genui && npx tsx --env-file-if-exists=../frontend/.env server.ts > ../logs/genui-runtime-8461.log 2>&1) &  # ADDED: Components and surfaces runtime
(cd frontend-genui && npx tsx --env-file-if-exists=../frontend/.env harness-runtime.ts > ../logs/genui-subpages-8462.log 2>&1) &  # ADDED: Components and surfaces sub-pages runtime
(cd frontend-genui && npm start > ../logs/angular-genui-4352.log 2>&1) &  # ADDED: Components and surfaces app
wait
