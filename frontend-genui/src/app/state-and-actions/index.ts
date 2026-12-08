// ADDED (harness): the State and actions sub-page and its variants (each its own root app; src/main.ts).
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { ChatShell, GENUI_RUNTIME_URL, type Subpage } from "../../subpages/harness";

// The provider of every variant: the page's catalog given to provideGenerativeUI (Catalogs' provider lines).
const withUI = (ui: Parameters<typeof provideGenerativeUI>[0]["ui"]): ApplicationConfig => ({
  providers: [provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), provideGenerativeUI({ ui })],
});

export const stateAndActionsPage: Subpage = {
  id: "state-and-actions",
  title: "State and actions",
  variants: [
    {
      id: "state",
      label: "App state (bind)",
      note: "Show live app state: ProductCard.inCart is bound to the cart (connectGenerativeUIState). Add p1 from the app and watch the card.",
      load: async () => {
        const [{ shopUI }, { StateDemo }] = await Promise.all([import("./state/shop-ui"), import("./demos")]);
        return { config: withUI(shopUI), root: StateDemo };
      },
    },
    {
      id: "functions",
      label: "Functions (addToCart)",
      note: "Run your code on a click: the card's Add to cart calls addToCart (registerGenerativeUIFunction); the cart changes with no message to the agent.",
      load: async () => {
        const [{ shopUI }, { FunctionsDemo }] = await Promise.all([import("./functions/shop-ui"), import("./demos")]);
        return { config: withUI(shopUI), root: FunctionsDemo };
      },
    },
    {
      id: "event",
      label: "Event to the agent (onChoose)",
      note: "Send a click to the agent: Choose becomes a visible user message and the agent answers it.",
      load: () => import("./event/plans-ui").then((m) => ({ config: withUI(m.plansUI), root: ChatShell })),
    },
    {
      id: "writable",
      label: "Writable (CheckoutForm)",
      note: "Keep what the user types: CheckoutForm.email is a model() input.",
      load: () => import("./writable/checkout-ui").then((m) => ({ config: withUI(m.checkoutUI), root: ChatShell })),
    },
  ],
};
