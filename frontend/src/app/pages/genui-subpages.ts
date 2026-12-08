/**
 * ADDED 2026-12-08 (owner's request): the Components and surfaces SUB-PAGES
 * (https://docs.copilotkit.ai/generative-ui/components/<sub>). They are in the React sidebar and carry
 * Angular tab code. Each one needs its own root `provideGenerativeUI`, so the code runs in
 * frontend-genui/ (ng serve :4352), one root app per sub-page (frontend-genui/src/main.ts), on the
 * harness runtime :8462 (frontend-genui/harness-runtime.ts, the Angular quickstart's BuiltInAgent).
 * These routes show the notes and the code; the demo routes forward to :4352.
 */
import { Component, computed, input } from '@angular/core';

import { DemoFrame } from '../components/demo-frame';
import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

interface SubpageInfo {
  prompt: string;
  pass: string;
  files: string[];
}

const G = '../frontend-genui/src/app/';
const COMMON = ['../frontend-genui/src/subpages/stand-ins.ts', '../frontend-genui/harness-runtime.ts'];

const GENUI_SUBPAGES: Record<string, SubpageInfo> = {
  surfaces: {
    prompt: 'Show three running shoes under $100 in the Featured Products row (make up names, prices and image URLs)',
    pass: 'The Featured Products row (target featured) swaps the app’s own row for a ProductGrid of ProductCards.',
    files: ['featured-products.component.ts', 'product-page.component.ts', 'app.config.ts', 'surfaces-demo.ts', 'surfaces.css'].map((f) => G + 'surfaces/' + f),
  },
  catalogs: {
    prompt: 'Show me three running shoes in a product grid',
    pass: 'A ProductGrid of ProductCards (image, name, price) renders in the chat. Other variants: appUI (extends), zod vs Valibot, exportA2UICatalog.',
    files: ['shop-ui.ts', 'app.config.ts', 'combine.ts', 'schema-libraries.ts', 'export-view.ts'].map((f) => G + 'catalogs/' + f),
  },
  'standard-catalog': {
    prompt: 'Build a pricing configurator: a seats slider, an annual-billing checkbox and the computed total',
    pass: 'Standard components (slider, checkbox, text) render in the chat. Other variants: extends, omit, overrides.',
    files: ['app.config.ts', 'extends.ts', 'omit.ts', 'overrides.ts'].map((f) => G + 'standard-catalog/' + f),
  },
  'state-and-actions': {
    prompt: 'Show a ProductCard for productId p1 named Trail Runner',
    pass: 'A ProductCard renders with “In cart” bound to the app’s cart. Other variants: functions (Add to cart), event (onChoose), writable (CheckoutForm).',
    files: ['state/shop-ui.ts', 'state/cart-state.component.ts', 'functions/shop-ui.ts', 'functions/cart-actions.component.ts', 'functions/product-card.component.ts', 'event/plans-ui.ts', 'writable/checkout-form.component.ts', 'writable/checkout-ui.ts'].map((f) => G + 'state-and-actions/' + f),
  },
  theming: {
    prompt: 'Show a card with a slider for seats, a checkbox and a primary button',
    pass: 'The standard components render with the amber accent (#d97706). Other variants: theme file, dark mode, mapStyle, CSS variables.',
    files: ['app.config.ts', 'theme.ts', 'variants.ts', 'theming.css', 'demos.ts'].map((f) => G + 'theming/' + f),
  },
  transports: {
    prompt: 'Compare the Starter ($9), Team ($29) and Enterprise ($99) plans in a table',
    pass: 'A table renders through the render_ui tool. Other variants: markdown, agentIds, runtime generativeUI: true.',
    files: [G + 'transports/configs.ts'],
  },
  'markdown-mode': {
    prompt: 'Give me a plan estimator with a seats slider and the monthly price',
    pass: 'The reply holds an a2ui block rendered as a live surface (no render_ui tool call).',
    files: ['app.config.ts', 'own-prompt.config.ts', 'demos.ts'].map((f) => G + 'markdown-mode/' + f),
  },
  'from-a2ui': {
    prompt: 'Show my flight from SFO (San Francisco) to JFK (New York): two Airports with an Arrow between them, in a Row',
    pass: 'Two Airport components with an Arrow between them render in a Row.',
    files: ['app-ui.ts', 'app.config.ts'].map((f) => G + 'from-a2ui/' + f),
  },
};

@Component({
  selector: 'app-genui-subpage',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header [path]="'/generative-ui/components/' + sub()" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>{{ info().prompt }}</em></p>
        <p class="mt-2"><strong>Pass:</strong> {{ info().pass }}</p>
      </ui-try-it>
      <ui-callout title="Where this runs">
        The page's Angular tab needs its own root <code>provideGenerativeUI</code>, so it runs in
        <code>frontend-genui/</code> (ng serve :4352) as its own root app, on the harness runtime :8462 (the
        Angular quickstart's BuiltInAgent; the page publishes no server). The demo link forwards there.
      </ui-callout>
      <ui-panel heading="The page's code">
        @for (f of files(); track f) {
          <ui-source [path]="f" />
        }
      </ui-panel>
    </div>
  `,
})
export class GenuiSubpageView {
  readonly sub = input.required<string>();
  protected readonly info = computed(() => GENUI_SUBPAGES[this.sub()]);
  protected readonly files = computed(() => [...this.info().files, ...COMMON]);
}

@Component({
  selector: 'app-genui-subpage-demo',
  imports: [DemoFrame],
  template: `
    <app-demo-frame [backTo]="'/generative-ui/components/' + sub()">
      <p class="p-4">This demo runs in <code>frontend-genui/</code> (:4352).</p>
    </app-demo-frame>
  `,
})
export class GenuiSubpageDemo {
  readonly sub = input.required<string>();
  constructor() {
    // Forward to the sub-page's own root app (frontend-genui/src/main.ts), from the URL of this route.
    if (typeof window !== 'undefined') {
      const sub = window.location.pathname.split('/').filter(Boolean)[2];
      window.location.replace(`http://localhost:4352/${sub}`);
    }
  }
}

@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="surfaces" />` })
export class SurfacesPage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="catalogs" />` })
export class CatalogsPage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="standard-catalog" />` })
export class StandardCatalogPage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="state-and-actions" />` })
export class StateAndActionsPage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="theming" />` })
export class ThemingPage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="transports" />` })
export class TransportsPage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="markdown-mode" />` })
export class MarkdownModePage {}
@Component({ imports: [GenuiSubpageView], template: `<app-genui-subpage sub="from-a2ui" />` })
export class FromA2uiPage {}

@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="surfaces" />` })
export class SurfacesDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="catalogs" />` })
export class CatalogsDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="standard-catalog" />` })
export class StandardCatalogDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="state-and-actions" />` })
export class StateAndActionsDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="theming" />` })
export class ThemingDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="transports" />` })
export class TransportsDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="markdown-mode" />` })
export class MarkdownModeDemo {}
@Component({ imports: [GenuiSubpageDemo], template: `<app-genui-subpage-demo sub="from-a2ui" />` })
export class FromA2uiDemo {}
