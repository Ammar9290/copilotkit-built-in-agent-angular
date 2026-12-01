/**
 * Harness wrapper for the Built-in Agent and Backend pages.
 *
 * SELF-DEFINED — not from the docs. Those pages show server code
 * (`new BuiltInAgent({...})`, `new CopilotRuntime({...})`) and no frontend.
 * `server.ts` registers each runnable snippet under its own agent key or its
 * own runtime; this component is a plain `copilot-chat` bound to whichever
 * one is picked. The `@for` over a one-item list re-creates the chat when the
 * pick changes, so each configuration starts from its own conversation.
 *
 * `CopilotKit` is a root singleton, so a component-level `provideCopilotKit`
 * is never read. Instead the picker points the root instance at the option's
 * runtime (and properties, for the overridable-properties and forwardedProps
 * samples) with the public `updateRuntime`, and restores the previous values
 * when it is destroyed.
 */
import { Component, DestroyRef, effect, inject, input, linkedSignal } from '@angular/core';
import { CopilotChat, CopilotKit } from '@copilotkit/angular';

export interface AgentOption {
  /** Agent key in the option's runtime. */
  id: string;
  /** Runtime URL the agent is registered on. */
  runtimeUrl: string;
  /** Doc section the snippet comes from. */
  section: string;
  /** A prompt that exercises the snippet. */
  prompt: string;
  /** Sent as the provider's `properties` while this option is picked. */
  properties?: Record<string, unknown>;
  /** What to expect, when it is not a normal reply. */
  expect?: string;
}

@Component({
  selector: 'app-agent-picker-chat',
  imports: [CopilotChat],
  host: { class: 'flex h-full min-h-0 gap-4 p-4' },
  template: `
    <nav
      class="w-72 shrink-0 overflow-y-auto rounded-lg border border-slate-200 bg-white p-3"
      aria-label="Agent configurations"
    >
      <ul class="space-y-1">
        @for (option of agents(); track option.runtimeUrl + option.id) {
          <li>
            <button
              type="button"
              class="w-full rounded-md px-3 py-2 text-left text-sm"
              [class]="
                option === selected()
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              "
              [attr.aria-pressed]="option === selected()"
              (click)="selected.set(option)"
            >
              <span class="block font-medium">{{ option.section }}</span>
              <code class="block text-xs opacity-80">{{ option.id }}</code>
            </button>
          </li>
        }
      </ul>
    </nav>

    <section class="flex min-w-0 flex-1 flex-col gap-2">
      <div class="text-sm text-slate-700">
        <p>
          Agent <code>{{ selected().id }}</code> on
          <code>{{ selected().runtimeUrl }}</code> — try:
          <em>{{ selected().prompt }}</em>
        </p>
        @if (selected().properties) {
          <p class="mt-1">
            properties: <code>{{ json(selected().properties) }}</code>
          </p>
        }
        @if (selected().expect) {
          <p class="mt-1 text-amber-900">Expected: {{ selected().expect }}</p>
        }
      </div>
      <div class="min-h-0 flex-1 rounded-lg border border-slate-200 bg-white">
        @for (option of [selected()]; track option.runtimeUrl + option.id) {
          <copilot-chat [agentId]="option.id" />
        }
      </div>
    </section>
  `,
})
export class AgentPickerChatComponent {
  readonly agents = input.required<AgentOption[]>();

  protected readonly selected = linkedSignal(() => this.agents()[0]);

  constructor() {
    const copilotKit = inject(CopilotKit);
    const previousRuntimeUrl = copilotKit.runtimeUrl();
    effect(() => {
      const option = this.selected();
      copilotKit.updateRuntime({
        runtimeUrl: option.runtimeUrl,
        properties: option.properties ?? {},
      });
    });
    inject(DestroyRef).onDestroy(() =>
      copilotKit.updateRuntime({ runtimeUrl: previousRuntimeUrl, properties: {} }),
    );
  }

  protected json(value: unknown): string {
    return JSON.stringify(value);
  }
}
