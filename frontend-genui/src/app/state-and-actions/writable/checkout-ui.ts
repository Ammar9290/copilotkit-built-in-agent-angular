// State and actions › Keep what the user types: the catalog entry (all tabs), verbatim; the catalog
// around it is harness code.
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/angular/generative-ui";
import { CheckoutForm } from "./checkout-form.component";

export const checkoutUI = createGenerativeUI({ // ADDED: harness catalog around the entry
  id: "harness/checkout@1",
  components: {
CheckoutForm: {
  component: CheckoutForm,
  props: z.object({ email: z.string().optional() }),
  writable: ["email"],
},
  },
});
