/**
 * ADDED (harness, 2026-12-08) — NOT from the docs.
 *
 * The Components and surfaces sub-pages each publish their own `provideGenerativeUI(...)` (a
 * catalog, a theme, a transport). provideGenerativeUI must be in the ROOT providers ("the chat
 * resolves its renderers from the root injector"), so every sub-page, and every variant of one, is
 * bootstrapped as its own root application: src/main.ts picks the app config by URL path, and the
 * variant bar below switches variants with a full page load.
 *
 *   /                                   the main page (src/app/app.config.ts, unchanged)
 *   /<sub>[/<variant>]                  a sub-page (src/app/<sub>/...)
 *   /generative-ui/components/<sub>/demo[/<variant>]   the same, the recorder's demo URL shape
 */
import { ApplicationConfig, Component, InjectionToken, Type, inject, input } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

/**
 * Harness glue: the sub-pages' runtime. The pages write `runtimeUrl: "/api/copilotkit"` (a same-origin
 * route); this Angular app has no server route, so they point at the harness runtime on :8462
 * (frontend-genui/harness-runtime.ts: the Angular quickstart's BuiltInAgent). React precedent:
 * built-in-agent/react points these sub-pages at its own `/api/copilotkit-genui-components` route.
 */
export const GENUI_RUNTIME_URL = "http://localhost:8462/api/copilotkit";
/** Transports › Tool transport: the page's `generativeUI: true` runtime, same process. */
export const TRANSPORTS_RUNTIME_URL = "http://localhost:8462/api/copilotkit-transports";

export interface SubpageApp {
  config: ApplicationConfig;
  root: Type<unknown>;
}

export interface Variant {
  id: string;
  label: string;
  note: string;
  load: () => Promise<SubpageApp>;
}

export interface Subpage {
  id: string;
  title: string;
  variants: Variant[];
}

/** `/<sub>/<variant>` or `/generative-ui/components/<sub>/demo/<variant>` -> [sub, variant]. */
export function parsePath(pathname: string): [string | undefined, string | undefined] {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "generative-ui" && parts[1] === "components") parts.splice(0, 2);
  const sub = parts.shift();
  if (parts[0] === "demo") parts.shift();
  return [sub, parts[0]];
}

export function currentVariant(): { sub?: string; variant?: string } {
  const [sub, variant] = parsePath(location.pathname);
  return { sub, variant };
}

/** What src/main.ts tells the root component about the page it bootstrapped. */
export interface SubpageMeta {
  page: string;
  title: string;
  variants: Array<{ id: string; label: string }>;
  active: string;
  note: string;
}
export const SUBPAGE_META = new InjectionToken<SubpageMeta>("SUBPAGE_META");

/** Harness chrome: the variant links of a sub-page (full page loads: each variant is its own root app). */
@Component({
  selector: "harness-variant-bar",
  template: `
    <nav class="harness-bar" aria-label="Variants">
      <strong>{{ title() }}</strong>
      @for (v of variants(); track v.id) {
        <a [href]="'/' + page() + '/' + v.id" [class.active]="v.id === active()" [attr.data-variant]="v.id">{{ v.label }}</a>
      }
    </nav>
    @if (note()) {
      <p class="harness-note">{{ note() }}</p>
    }
  `,
})
export class VariantBar {
  readonly page = input.required<string>();
  readonly title = input.required<string>();
  readonly variants = input.required<Array<{ id: string; label: string }>>();
  readonly active = input.required<string>();
  readonly note = input<string>();
}

/** Harness chrome: the variant bar of the current page, from SUBPAGE_META. */
@Component({
  selector: "harness-bar",
  imports: [VariantBar],
  template: `
    <harness-variant-bar
      [page]="meta.page"
      [title]="meta.title"
      [variants]="meta.variants"
      [active]="meta.active"
      [note]="meta.note"
    />
  `,
})
export class HarnessBar {
  protected readonly meta = inject(SUBPAGE_META);
}

/** Harness layout: the variant bar over a full-height chat (a variant whose doc code is only a provider). */
@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat],
  template: `
    <div class="harness-shell">
      <harness-bar />
      <div class="harness-fill"><copilot-chat /></div>
    </div>
  `,
})
export class ChatShell {}
