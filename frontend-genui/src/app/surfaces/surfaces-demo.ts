/**
 * Surfaces, assembled from the page's Angular snippets (as the React harness does):
 * - the providers are "When a component fails" (app.config.ts);
 * - `<app-featured-products>` is "Add a page target" (and "Limit the components");
 * - the `sidebar-notes` target is "Scroll to the surface" (`[autoScroll]="false"`);
 * - `<app-product-page>` is "One target for each item";
 * - surfaces.css is the sticky-header `scroll-margin-top` rule.
 * Harness-only: the product picker, the headings, and the page + chat layout.
 */
import { Component, signal, computed, ViewEncapsulation } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui";
import { HarnessBar } from "../../subpages/harness";
import { PRODUCTS } from "../../subpages/stand-ins";
import { FeaturedProducts } from "./featured-products.component";
import { ProductPage } from "./product-page.component";

@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat, CopilotGenerativeUISurface, FeaturedProducts, ProductPage],
  styleUrl: "./surfaces.css",
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="harness-shell">
      <harness-bar />
      <div class="harness-split">
        <div class="harness-page">
          <section>
            <h2>Featured Products: target <code>featured</code></h2>
            <app-featured-products [products]="products" />
          </section>
          <section>
            <h2>Product page: target <code>recommendations-{{ product().id }}</code></h2>
            <div class="harness-buttons">
              @for (p of products; track p.id) {
                <button type="button" [class.active]="p.id === product().id" (click)="productId.set(p.id)">{{ p.name }}</button>
              }
            </div>
            <p>Viewing <strong>{{ product().name }}</strong> ({{ "$" + product().price }})</p>
            <app-product-page [product]="product()" />
          </section>
          <section>
            <h2>Notes: target <code>sidebar-notes</code> (no auto-scroll)</h2>
            <copilot-generative-ui-surface id="sidebar-notes" [autoScroll]="false" />
          </section>
        </div>
        <div class="harness-chat"><copilot-chat /></div>
      </div>
    </div>
  `,
})
export class SurfacesDemo {
  protected readonly products = PRODUCTS;
  protected readonly productId = signal(PRODUCTS[0].id);
  protected readonly product = computed(() => PRODUCTS.find((p) => p.id === this.productId()) ?? PRODUCTS[0]);
}
