/** Small presentational primitives shared by every route page. */
import { Component, computed, input, signal } from '@angular/core';

import { readSource } from '../lib/generated-sources';
import {
  highlight,
  languageForPath,
  type CodeLanguage,
} from '../lib/highlight';

@Component({
  selector: 'ui-panel',
  template: `
    <section
      class="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_1px_2px_rgb(13_21_38/0.04),0_8px_24px_-20px_rgb(13_21_38/0.35)]"
    >
      @if (heading()) {
        <h2 class="mb-3 text-base font-semibold text-[var(--ink)]">
          {{ heading() }}
        </h2>
      }
      <div class="text-[var(--ink-soft)]">
        <ng-content />
      </div>
    </section>
  `,
})
export class Panel {
  readonly heading = input<string>();
}

@Component({
  selector: 'ui-callout',
  template: `
    <aside
      class="rounded-lg border border-l-4 p-4 text-sm"
      [class]="tone() === 'warn' ? warnClasses : infoClasses"
    >
      @if (title()) {
        <p class="mb-1 font-semibold">{{ title() }}</p>
      }
      <ng-content />
    </aside>
  `,
})
export class Callout {
  readonly title = input<string>();
  readonly tone = input<'info' | 'warn'>('info');

  protected readonly infoClasses =
    'border-indigo-200 border-l-indigo-500 bg-indigo-50/70 text-indigo-950';
  protected readonly warnClasses =
    'border-amber-200 border-l-amber-500 bg-amber-50/80 text-amber-950';
}

/** Pass/fail instructions for a manual tester. */
@Component({
  selector: 'ui-try-it',
  template: `
    <div
      class="rounded-lg border border-[var(--line-strong)] bg-[var(--surface-sunken)] p-4 text-sm text-[var(--ink-soft)]"
    >
      <p
        class="mb-1 flex items-center gap-2 font-semibold text-[var(--accent-ink)]"
      >
        <span
          class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          aria-hidden="true"
        ></span>
        Try it
      </p>
      <ng-content />
    </div>
  `,
})
export class TryIt {}

export { StatusBadge } from './status-badge';

/**
 * Renders a repo file verbatim, read from the generated source map so the code
 * on the page is byte-identical to the code that runs.
 */
@Component({
  selector: 'ui-source',
  template: `
    <figure class="code-figure">
      <figcaption class="code-figure__bar">
        <span class="code-figure__path">{{ path() }}</span>
        <span class="code-figure__meta">
          @if (note()) {
            <span class="code-figure__note">{{ note() }}</span>
          }
          <span class="code-figure__lang">{{ language() }}</span>
          <button
            type="button"
            class="code-figure__copy"
            [attr.aria-label]="'Copy ' + path() + ' to the clipboard'"
            (click)="copy()"
          >
            {{ copied() ? 'Copied' : 'Copy' }}
          </button>
        </span>
      </figcaption>
      <pre class="code-figure__pre"><code [innerHTML]="html()"></code></pre>
    </figure>
  `,
})
export class SourceCode {
  /** Repo-relative path, e.g. `src/app/features/quickstart/quickstart-chat.ts`. */
  readonly path = input.required<string>();
  readonly note = input<string>();

  protected readonly copied = signal(false);
  protected readonly body = computed(() => readSource(this.path()));
  protected readonly language = computed(() => languageForPath(this.path()));
  protected readonly html = computed(() =>
    highlight(this.body(), this.language()),
  );

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.body());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      // Clipboard permission denied — the code is selectable either way.
    }
  }
}

/** A code sample quoted from the docs that this repo does not mount. */
@Component({
  selector: 'ui-doc-sample',
  template: `
    <figure class="code-figure code-figure--quoted">
      <figcaption class="code-figure__bar">
        <span class="code-figure__path">{{ caption() }}</span>
        <span class="code-figure__meta">
          <span class="code-figure__badge">not mounted</span>
          <span class="code-figure__lang">{{ language() }}</span>
        </span>
      </figcaption>
      <pre class="code-figure__pre"><code [innerHTML]="html()"></code></pre>
    </figure>
  `,
})
export class DocSample {
  readonly caption = input.required<string>();
  readonly code = input.required<string>();
  readonly language = input<CodeLanguage>('typescript');

  protected readonly html = computed(() =>
    highlight(this.code(), this.language()),
  );
}
