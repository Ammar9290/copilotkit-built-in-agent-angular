/**
 * SELF-DEFINED — a browser-side stand-in for the `curl` probes on the Copilot
 * Runtime and Runtime HTTP endpoints pages. Each row sends one request to a
 * runtime this harness mounts and shows the status and body verbatim, so a
 * documented route can be checked against what the runtime actually serves.
 */
import { Component, input, signal } from '@angular/core';

export interface Probe {
  label: string;
  method: 'GET' | 'POST';
  url: string;
  body?: unknown;
  /** What the doc page says should come back. */
  docSays: string;
}

interface ProbeResult {
  status: string;
  body: string;
}

@Component({
  selector: 'app-runtime-probe',
  host: { class: 'block space-y-3 overflow-y-auto p-4' },
  template: `
    @for (probe of probes(); track probe.label; let i = $index) {
      <section class="rounded-lg border border-slate-200 bg-white p-3 text-sm">
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="rounded-md bg-slate-900 px-3 py-1 font-medium text-white hover:bg-slate-700"
            (click)="send(i, probe)"
          >
            Send
          </button>
          <span class="font-semibold text-slate-900">{{ probe.label }}</span>
          <code class="text-xs break-all text-slate-600">{{ probe.method }} {{ probe.url }}</code>
        </div>
        @if (probe.body !== undefined) {
          <pre class="mt-2 overflow-x-auto rounded bg-slate-50 p-2 text-xs">{{ json(probe.body) }}</pre>
        }
        <p class="mt-2 text-xs text-slate-600">Doc says: {{ probe.docSays }}</p>
        @if (results()[i]; as result) {
          <p class="mt-2 font-mono text-xs font-semibold">{{ result.status }}</p>
          <pre class="mt-1 max-h-64 overflow-auto rounded bg-slate-900 p-2 text-xs text-slate-100">{{ result.body }}</pre>
        }
      </section>
    }
  `,
})
export class RuntimeProbeComponent {
  readonly probes = input.required<Probe[]>();
  protected readonly results = signal<Record<number, ProbeResult>>({});

  protected async send(index: number, probe: Probe): Promise<void> {
    let result: ProbeResult;
    try {
      const response = await fetch(probe.url, {
        method: probe.method,
        headers: probe.body === undefined ? undefined : { 'Content-Type': 'application/json' },
        body: probe.body === undefined ? undefined : JSON.stringify(probe.body),
      });
      const text = await response.text();
      result = { status: `${response.status} ${response.statusText}`, body: pretty(text) };
    } catch (error) {
      result = { status: 'network error', body: String(error) };
    }
    this.results.update((all) => ({ ...all, [index]: result }));
  }

  protected json(value: unknown): string {
    return JSON.stringify(value, null, 2);
  }
}

function pretty(text: string): string {
  try {
    return JSON.stringify(JSON.parse(text), null, 2).slice(0, 4000);
  } catch {
    return text.slice(0, 4000);
  }
}
