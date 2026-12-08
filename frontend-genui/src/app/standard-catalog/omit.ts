// Standard catalog › Drop components (all tabs), verbatim. Imports ADDED.
import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});
