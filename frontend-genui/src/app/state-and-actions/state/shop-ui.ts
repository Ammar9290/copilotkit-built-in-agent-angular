// State and actions › Show live app state (Angular tab, src/app/shop-ui.ts), verbatim. The snippet has
// no imports, and its `ProductCard` is never shown for Angular (only "reads the bound prop as a normal
// input"): the imports and a stand-in card are ADDED.
import { z } from "zod"; // ADDED
import { createGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { StandInProductCard as ProductCard } from "../../../subpages/stand-ins"; // ADDED: stand-in

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
    },
  },
});
