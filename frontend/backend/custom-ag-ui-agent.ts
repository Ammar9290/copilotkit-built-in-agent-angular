/**
 * Write your own AG-UI agent — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/backend/custom-ag-ui-agent
 *
 * `EchoAgent` (lib/echo-agent.ts) and `SupportAgent` (lib/support-agent.ts) are
 * verbatim. "Register it in the runtime" is a Next.js route file; its body sits
 * inside a function that returns the `handler` instead of exporting it per
 * method, and `server.ts` mounts it on its own port.
 *
 * `SupportAgent` is compiled here but not registered: its constructor takes a
 * `SupportClient`, and the page defines only the interface, never an
 * implementation.
 *
 * Not mounted: "Remote agents: use HttpAgent" reads `process.env.AGENT_URL`
 * for an AG-UI service this harness does not run.
 */
import {
  AbstractAgent,
  EventType,
  type BaseEvent,
  type RunAgentInput,
} from "@ag-ui/client";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import { Observable } from "rxjs";

// custom-ag-ui-agent : "A minimal agent" (lib/echo-agent.ts) start
export class EchoAgent extends AbstractAgent {
  run(input: RunAgentInput): Observable<BaseEvent> {
    return new Observable<BaseEvent>((subscriber) => {
      const { threadId, runId } = input;
      const last = input.messages.at(-1);
      const text = typeof last?.content === "string" ? last.content : "";
      const messageId = crypto.randomUUID();

      subscriber.next({ type: EventType.RUN_STARTED, threadId, runId });
      subscriber.next({ type: EventType.TEXT_MESSAGE_START, messageId, role: "assistant" });
      subscriber.next({ type: EventType.TEXT_MESSAGE_CONTENT, messageId, delta: `You said: ${text}` });
      subscriber.next({ type: EventType.TEXT_MESSAGE_END, messageId });
      subscriber.next({ type: EventType.RUN_FINISHED, threadId, runId });
      subscriber.complete();
    });
  }
}
// custom-ag-ui-agent : "A minimal agent" end

// custom-ag-ui-agent : "Register it in the runtime" start
export function registerItInTheRuntime() {
  const runtime = new CopilotRuntime({
    agents: { default: new EchoAgent() },
    runner: new InMemoryAgentRunner(),
  });

  const handler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit",
  });

  // export const GET = handler; … — Next.js route exports, returned instead.
  return handler;
}
// custom-ag-ui-agent : "Register it in the runtime" end

// custom-ag-ui-agent : "Override clone…" (lib/support-agent.ts) start
export interface SupportClient {
  answer(question: string, signal: AbortSignal): Promise<string>;
}

export class SupportAgent extends AbstractAgent {
  constructor(private client: SupportClient) {
    super();
  }

  override clone(): SupportAgent {
    const copy = super.clone() as SupportAgent;
    copy.client = this.client;
    return copy;
  }

  run(input: RunAgentInput): Observable<BaseEvent> {
    return new Observable<BaseEvent>((subscriber) => {
      const controller = new AbortController();
      const { threadId, runId } = input;
      const last = input.messages.at(-1);
      const question = typeof last?.content === "string" ? last.content : "";

      subscriber.next({ type: EventType.RUN_STARTED, threadId, runId });
      this.client
        .answer(question, controller.signal)
        .then((answer) => {
          const messageId = crypto.randomUUID();
          subscriber.next({ type: EventType.TEXT_MESSAGE_START, messageId, role: "assistant" });
          subscriber.next({ type: EventType.TEXT_MESSAGE_CONTENT, messageId, delta: answer });
          subscriber.next({ type: EventType.TEXT_MESSAGE_END, messageId });
          subscriber.next({ type: EventType.RUN_FINISHED, threadId, runId });
          subscriber.complete();
        })
        .catch((error) => subscriber.error(error));

      return () => controller.abort();
    });
  }
}
// custom-ag-ui-agent : "Override clone…" end
