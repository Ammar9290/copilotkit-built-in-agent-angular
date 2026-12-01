/**
 * `ui-doc-snippet` — a code block quoted straight from the stored doc
 * snapshot (`doc-snapshot/pages`), looked up by page slug, heading, optional
 * tab, and index. Nothing is re-typed: the text is whatever the last doc-sync
 * stored. If the snippet is gone — the doc changed and the route was not
 * updated — the figure says so instead of showing stale code.
 *
 * Kept out of ui.ts so the snapshot data loads with the route pages, not with
 * the app shell.
 */
import { Component, computed, input } from '@angular/core';

import { DOC_SNIPPETS, type DocSnippet } from '../lib/generated-doc-snippets';
import { highlight, type CodeLanguage } from '../lib/highlight';

@Component({
  selector: 'ui-doc-snippet',
  template: `
    @let found = snippet();
    <figure class="code-figure code-figure--quoted">
      <figcaption class="code-figure__bar">
        <span class="code-figure__path">{{ caption() }}</span>
        <span class="code-figure__meta">
          @if (mounted()) {
            <span class="code-figure__note">{{ mounted() }}</span>
          } @else {
            <span class="code-figure__badge">not mounted</span>
          }
          <span class="code-figure__lang">{{ found?.lang ?? 'missing' }}</span>
        </span>
      </figcaption>
      @if (found) {
        <pre class="code-figure__pre"><code [innerHTML]="html()"></code></pre>
      } @else {
        <p class="p-4 text-sm font-semibold text-rose-800" role="alert">
          No code block under “{{ heading() }}”{{ tab() ? ' / ' + tab() : '' }} #{{ index() }}
          in doc-snapshot/pages/{{ page() }}.md — the doc page changed since this route was written.
        </p>
      }
    </figure>
    @if (reason()) {
      <p class="-mt-1 mb-3 text-xs text-[var(--muted)]">{{ reason() }}</p>
    }
  `,
})
export class DocSnippetView {
  /** Snapshot slug, e.g. `angular__server-tools`. */
  readonly page = input.required<string>();
  /** Heading the block sits under, without its anchor. */
  readonly heading = input.required<string>();
  readonly tab = input<string>();
  /** Which block under that heading (and tab), from 0. */
  readonly index = input(0);
  /** Why it is not mounted. */
  readonly reason = input<string>();
  /** Set when the snippet IS mounted: where it runs, replacing the badge. */
  readonly mounted = input<string>();

  protected readonly snippet = computed<DocSnippet | undefined>(
    () =>
      (DOC_SNIPPETS[this.page()] ?? []).filter(
        (s) => s.heading === this.heading() && (this.tab() === undefined || s.tab === this.tab()),
      )[this.index()],
  );
  protected readonly caption = computed(() => {
    const s = this.snippet();
    const where = [this.heading(), this.tab()].filter(Boolean).join(' · ');
    return s?.title ? `${s.title} — ${where}` : where;
  });
  protected readonly html = computed(() => {
    const s = this.snippet();
    return s ? highlight(s.code, languageForFence(s.lang)) : '';
  });
}

function languageForFence(lang: string): CodeLanguage {
  switch (lang) {
    case 'html':
      return 'xml';
    case 'css':
      return 'css';
    case 'bash':
    case 'sh':
    case 'npm':
    case 'text':
    case 'plaintext':
      return 'bash';
    case 'json':
      return 'json';
    case 'python':
    case 'py':
      return 'python';
    default:
      return 'typescript';
  }
}
