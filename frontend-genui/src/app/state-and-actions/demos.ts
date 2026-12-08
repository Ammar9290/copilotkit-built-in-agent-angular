// ADDED (harness): root components of the State and actions variants: the variant bar, the page's
// state / function components (CartState, CartActions), the app's cart (stand-in view) and the chat.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { HarnessBar } from "../../subpages/harness";
import { CartView } from "../../subpages/stand-ins";
import { CartState } from "./state/cart-state.component";
import { CartActions } from "./functions/cart-actions.component";

@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat, CartView, CartState],
  template: `
    <div class="harness-shell">
      <harness-bar />
      <app-cart-state />
      <div class="harness-split">
        <div class="harness-page"><harness-cart-view /></div>
        <div class="harness-chat"><copilot-chat /></div>
      </div>
    </div>
  `,
})
export class StateDemo {}

@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat, CartView, CartActions],
  template: `
    <div class="harness-shell">
      <harness-bar />
      <app-cart-actions />
      <div class="harness-split">
        <div class="harness-page"><harness-cart-view /></div>
        <div class="harness-chat"><copilot-chat /></div>
      </div>
    </div>
  `,
})
export class FunctionsDemo {}
