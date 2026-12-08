/**
 * ADDED (harness) — stand-ins, NOT from the docs.
 *
 * The Components and surfaces sub-pages publish fragments that use app pieces they never define
 * (`Product`, `ProductRow`, `CartStore`, `cartUI`, `Hero`, `Panel`, `productSchema`, the
 * `ProductCard` of some catalogs, `MyFallback`, `Airport`, `Arrow`). Each one below is the smallest
 * thing that lets the published snippet run. Every use site imports from this file, so doc code and
 * harness code can be told apart by the import alone. (React precedent:
 * built-in-agent/react frontend/src/app/generative-ui/components/_shared/stand-ins.tsx.)
 */
import { Component, Injectable, inject, input, signal } from "@angular/core";
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/angular/generative-ui";

/** Stand-in: `Product` is used by Surfaces but never defined there. */
export interface Product {
  id: string;
  name: string;
  price: number;
}

/** Stand-in: sample data for the page's own product row. */
export const PRODUCTS: Product[] = [
  { id: "p1", name: "Trail Runner", price: 120 },
  { id: "p2", name: "City Sneaker", price: 85 },
  { id: "p3", name: "Track Spike", price: 140 },
];

/** Stand-in: `ProductRow` (`./product-row.component`), the fallback on Surfaces, is never shown. */
@Component({
  selector: "app-product-row",
  template: `
    <div data-testid="product-row-fallback" class="harness-row">
      @for (p of products(); track p.id) {
        <div class="harness-tile">
          <p><strong>{{ p.name }}</strong></p>
          <p>{{ "$" + p.price }}</p>
          <p class="harness-muted">(app's own row)</p>
        </div>
      }
    </div>
  `,
})
export class ProductRow {
  readonly products = input.required<Product[]>();
}

/** Stand-in: `CartStore` (`./cart.store`) is used by State and actions but never shown. */
@Injectable({ providedIn: "root" })
export class CartStore {
  readonly items = signal<{ productId: string; quantity: number }[]>([]);

  addItem(productId: string, quantity: number) {
    this.items.update((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (!found) return [...prev, { productId, quantity }];
      return prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i));
    });
  }
}

/** Stand-in: shows the cart (app state) so a click's effect is visible. */
@Component({
  selector: "harness-cart-view",
  template: `
    <div data-testid="cart-view" class="harness-tile">
      <p><strong>Cart (app state, outside the agent)</strong></p>
      @if (cart.items().length === 0) {
        <p class="harness-muted">Empty</p>
      } @else {
        <ul>
          @for (i of cart.items(); track i.productId) {
            <li><code>{{ i.productId }} × {{ i.quantity }}</code></li>
          }
        </ul>
      }
      <button type="button" (click)="cart.addItem('p1', 1)">Add p1 from the app</button>
    </div>
  `,
})
export class CartView {
  protected readonly cart = inject(CartStore);
}

/** Stand-in: `Hero` is used by Catalogs › Combine catalogs but never defined. */
@Component({
  selector: "app-hero",
  template: `<h2 class="harness-hero">{{ title() }}</h2>`,
})
export class Hero {
  readonly title = input.required<string>();
}

/** Stand-in: a cart badge component for the stand-in `cartUI`. */
@Component({
  selector: "app-cart-badge",
  template: `<span data-testid="cart-badge" class="harness-badge">Cart: {{ count() }}</span>`,
})
export class CartBadge {
  readonly count = input.required<number>();
}

/** Stand-in: `cartUI` is used by Catalogs › Combine catalogs but never defined. */
export const cartUI = createGenerativeUI({
  id: "acme/cart@1",
  components: {
    CartBadge: {
      component: CartBadge,
      description: "A small badge with the number of items in the cart.",
      props: z.object({ count: z.number() }),
    },
  },
});

/** Stand-in: `Panel` is used by Catalogs › Positional parameter order but never defined. */
@Component({
  selector: "app-panel",
  template: `<section class="harness-tile" [style.border-color]="color()"><h3>{{ title() }}</h3></section>`,
})
export class Panel {
  readonly title = input.required<string>();
  readonly color = input<string>();
}

/** Stand-in: `productSchema` is used by Standard catalog › Add your own components but never defined. */
export const productSchema = z.object({ name: z.string(), price: z.number() });

/** Stand-in: a `ProductCard` for catalogs whose page names one but prints none. */
@Component({
  selector: "harness-product-card",
  template: `
    <article data-testid="stand-in-product-card" class="harness-tile">
      <h4>{{ name() }}</h4>
      @if (price() !== undefined) {
        <p>{{ "$" + price() }}</p>
      }
      @if (productId() !== undefined) {
        <p><code>{{ productId() }}</code></p>
      }
      @if (inCart() !== undefined) {
        <p data-testid="in-cart">In cart: {{ inCart() }}</p>
      }
    </article>
  `,
})
export class StandInProductCard {
  readonly name = input<string>();
  readonly price = input<number>();
  readonly productId = input<string>();
  readonly inCart = input<number>();
}

/** Stand-in: `MyFallback`, the `errorFallback` of Surfaces › When a component fails, is never shown. */
@Component({
  selector: "app-my-fallback",
  template: `<button type="button" (click)="retry()?.()">Try again</button>`,
})
export class MyFallback {
  readonly message = input<string>();
  readonly componentId = input<string>();
  readonly retry = input<() => void>();
}

/** Stand-in: `Airport` is used by Adopt from A2UI but never defined. */
@Component({
  selector: "app-airport",
  template: `
    <div data-testid="airport" class="harness-tile">
      <p class="harness-hero">{{ code() }}</p>
      <p class="harness-muted">{{ city() }}</p>
    </div>
  `,
})
export class Airport {
  readonly code = input.required<string>();
  readonly city = input.required<string>();
}

/** Stand-in: `Arrow` is used by Adopt from A2UI but never defined. */
@Component({
  selector: "app-arrow",
  template: `<span data-testid="arrow" class="harness-hero">→</span>`,
})
export class Arrow {}

/** Stand-in: a plan card for State and actions › Send a click to the agent (the page shows only `events`). */
@Component({
  selector: "harness-plan-card",
  template: `
    <article data-testid="plan-card" class="harness-tile">
      <h4>{{ plan() }}</h4>
      @if (price() !== undefined) {
        <p>{{ "$" + price() }} / month</p>
      }
      @if (onChoose(); as choose) {
        <button type="button" (click)="choose({ plan: plan() })">Choose {{ plan() }}</button>
      }
    </article>
  `,
})
export class PlanCard {
  readonly plan = input.required<string>();
  readonly price = input<number>();
  readonly onChoose = input<(args: { plan: string }) => unknown>();
}
