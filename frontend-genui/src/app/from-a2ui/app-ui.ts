// Adopt from A2UI › Convert a custom catalog › After (Angular tab), verbatim. `Airport`, `Arrow` and
// `z` are used but never defined or imported on the page: ADDED.
import { z } from "zod"; // ADDED
import { Airport, Arrow } from "../../subpages/stand-ins"; // ADDED: stand-ins

import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
