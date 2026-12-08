// State and actions › Send a click to the agent. The page publishes only the `events: { onChoose }`
// block (verbatim below); the catalog and the PlanCard around it are harness code.
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/angular/generative-ui";
import { PlanCard } from "../../../subpages/stand-ins"; // ADDED: stand-in

export const plansUI = createGenerativeUI({ // ADDED: harness catalog around the events block
  id: "harness/plans@1",
  components: {
    PlanCard: {
      component: PlanCard,
      description: "One pricing plan with a Choose button.",
      props: z.object({ plan: z.string(), price: z.number().optional() }),
events: {
  onChoose: {
    description: "The user picked a plan",
    parameters: z.object({ plan: z.string() }),
  },
},
    },
  },
});
