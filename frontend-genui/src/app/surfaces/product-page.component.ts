// Surfaces › One target for each item (Angular tab), verbatim. The page shows the component without
// its imports; they are ADDED.
import { Component, input } from "@angular/core"; // ADDED: imports the snippet needs
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui"; // ADDED: imports the snippet needs
import type { Product } from "../../subpages/stand-ins"; // ADDED: `Product` is never defined on the page

@Component({
  selector: "app-product-page",
  imports: [CopilotGenerativeUISurface],
  template: `
    <copilot-generative-ui-surface
      [id]="'recommendations-' + product().id"
      [description]="recommendationsDescription(product())"
    />
  `,
})
export class ProductPage {
  readonly product = input.required<Product>();

  protected recommendationsDescription({ name }: Product) {
    return `The "You might also like" row under ${name}. Show related products here. Never include ${name} itself.`;
  }
}
