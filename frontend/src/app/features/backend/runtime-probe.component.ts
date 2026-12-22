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
  /** ADDED 2026-12-22: the HTTP status the page documents, when it names one (the recorder checks it). */
  expect?: number;
}

interface ProbeResult {
  status: string;
  body: string;
  /** Numeric status, or "network" (ADDED 2026-12-22, read by the recorder). */
  code: string;
}

@Component({
  selector: 'app-runtime-probe',
  host: { class: 'block space-y-3 overflow-y-auto p-4' },
  template: `
    <div data-testid="http-probe">
    <button
      type="button"
      class="mb-3 rounded-md bg-indigo-600 px-3 py-1 text-sm font-medium text-white hover:bg-indigo-500"
      (click)="sendAll()"
    >
      Run all
    </button>
    @for (probe of probes(); track probe.label; let i = $index) {
      <section
        class="mb-3 rounded-lg border border-slate-200 bg-white p-3 text-sm"
        [attr.data-probe]="probe.label"
        [attr.data-expect]="probe.expect ?? ''"
        [attr.data-status]="results()[i]?.code ?? ''"
      >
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
        <p class="mt-2 text-xs text-slate-600">
          Doc says: {{ probe.docSays }}
          @if (probe.expect) {
            <strong>(expected {{ probe.expect }})</strong>
          }
        </p>
        @if (results()[i]; as result) {
          <p class="mt-2 font-mono text-xs font-semibold">{{ result.status }}</p>
          <pre class="mt-1 max-h-64 overflow-auto rounded bg-slate-900 p-2 text-xs text-slate-100">{{ result.body }}</pre>
        }
      </section>
    }
    </div>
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
      result = { status: `${response.status} ${response.statusText}`, body: pretty(text), code: String(response.status) };
    } catch (error) {
      result = { status: 'network error', body: String(error), code: 'network' };
    }
    this.results.update((all) => ({ ...all, [index]: result }));
  }

  /** ADDED 2026-12-22: send every probe in order. */
  protected async sendAll(): Promise<void> {
    const all = this.probes();
    for (let i = 0; i < all.length; i++) await this.send(i, all[i]);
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
