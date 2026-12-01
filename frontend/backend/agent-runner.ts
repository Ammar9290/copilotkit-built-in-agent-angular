/**
 * AgentRunner and persistence — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/backend/agent-runner
 *
 * A runner belongs to a `CopilotRuntime`, not to an agent, so each snippet
 * gets a runtime of its own; `server.ts` mounts each on its own port with the
 * page's `basePath: "/api/copilotkit"`.
 *
 * The page's runtime samples construct the runtime but no handler. Each one
 * here adds the handler from Copilot Runtime's setup step (marked FROM COPILOT
 * RUNTIME SETUP). "Handling a second run on a busy thread" and "Extending a
 * runner" construct only a runner; they also get the agents map from
 * "Choosing a runner" (marked FROM "CHOOSING A RUNNER").
 *
 * Process-global limits, as the page warns: every `InMemoryAgentRunner` in
 * the process shares one store, and the last runner constructed with limits
 * sets them for all. "Bounding in-memory history" therefore applies its
 * limits to every in-memory runtime in this process — including the Built-in
 * Agent runtime in `server.ts`.
 *
 * Not mounted: "The abstraction" declares the abstract class shape, not code.
 */
import {
  CopilotRuntime,
  BuiltInAgent,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";

/** FROM COPILOT RUNTIME SETUP — the page constructs no handler. */
function handlerFor(runtime: CopilotRuntime) {
  return createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit",
  });
}

// agent-runner : "Choosing a runner" start
export function choosingARunner() {
  const runtime = new CopilotRuntime({
    agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
    // Explicit, but this is also the default if omitted:
    runner: new InMemoryAgentRunner(),
  });

  return handlerFor(runtime);
}
// agent-runner : "Choosing a runner" end

// agent-runner : "Bounding in-memory history" start
export function boundingInMemoryHistory() {
  const runtime = new CopilotRuntime({
    agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
    runner: new InMemoryAgentRunner({
      maxThreads: 200,
      maxRunsPerThread: 50,
      maxBytes: 128 * 1024 ** 2, // 128 MiB
    }),
  });

  return handlerFor(runtime);
}
// agent-runner : "Bounding in-memory history" end

// agent-runner : "Bounding in-memory history" (SqliteAgentRunner) start
export function sqliteRunner() {
  const runtime = new CopilotRuntime({
    agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
    runner: new SqliteAgentRunner({ dbPath: "./data/threads.db" }),
  });

  return handlerFor(runtime);
}
// agent-runner : "Bounding in-memory history" (SqliteAgentRunner) end

// agent-runner : "Handling a second run on a busy thread" start
export function supersedeConcurrentRuns() {
  const runner = new InMemoryAgentRunner({ onConcurrentRun: "supersede" });

  // FROM "CHOOSING A RUNNER" — the snippet constructs only the runner.
  const runtime = new CopilotRuntime({
    agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
    runner,
  });

  return handlerFor(runtime);
}
// agent-runner : "Handling a second run on a busy thread" end

// agent-runner : "Extending a runner for a custom backend" start
export class MyRunner extends InMemoryAgentRunner {
  override run(request: Parameters<InMemoryAgentRunner["run"]>[0]) {
    // persist request.threadId / input here, then delegate
    return super.run(request);
  }

  override connect(request: Parameters<InMemoryAgentRunner["connect"]>[0]) {
    // re-hydrate the thread from your store before re-attaching
    return super.connect(request);
  }
}
// agent-runner : "Extending a runner for a custom backend" end

export function extendingARunner() {
  // FROM "CHOOSING A RUNNER" — the snippet defines only the class.
  const runtime = new CopilotRuntime({
    agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
    runner: new MyRunner(),
  });

  return handlerFor(runtime);
}
