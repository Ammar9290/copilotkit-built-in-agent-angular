/**
 * Catalogs › Pick a schema library. The page publishes only the `props:` line for each library; the
 * catalog around them (ids, component, description) is harness code so both lines run side by side,
 * as in the React harness. The two `props` values and their imports are verbatim.
 */
import { z } from "zod";
import * as v from "valibot";
import { toStandardJsonSchema } from "@valibot/to-json-schema";
import { createGenerativeUI } from "@copilotkit/angular/generative-ui";
import { StandInProductCard } from "../../subpages/stand-ins"; // ADDED: stand-in component

export const schemaLibrariesUI = createGenerativeUI({ // ADDED: harness catalog around the two props lines
  id: "harness/schema-libraries@1",
  components: {
    ZodProduct: {
      component: StandInProductCard,
      description: "A product card whose props are declared with zod.",
      props: z.object({ name: z.string(), price: z.number() }),
    },
    ValibotProduct: {
      component: StandInProductCard,
      description: "A product card whose props are declared with Valibot.",
      props: toStandardJsonSchema(v.object({ name: v.string(), price: v.number() })),
    },
  },
});
