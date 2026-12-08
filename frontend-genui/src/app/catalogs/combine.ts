// Catalogs › Combine catalogs (Angular tab), verbatim. `cartUI` and `Hero` are used but never defined on
// the page, and `z` is used without an import: those three come from the ADDED lines below.
import { z } from "zod"; // ADDED: used by the snippet, not imported there
import { cartUI, Hero } from "../../subpages/stand-ins"; // ADDED: stand-ins, never defined on the page

import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI, cartUI],
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
