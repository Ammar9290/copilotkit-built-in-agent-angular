// Standard catalog › Add your own components (Angular tab), verbatim. `ProductCard` and `productSchema`
// are used but never defined on the page: stand-ins.
import { StandInProductCard as ProductCard, productSchema } from "../../subpages/stand-ins"; // ADDED: stand-ins

import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  components: {
    ProductCard: { component: ProductCard, props: productSchema },
  },
});
