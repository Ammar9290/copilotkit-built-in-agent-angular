// ADDED (harness): root components of the Theming variants.
// Dark mode: the page's `<head>` script toggles `dark` on <html> from the system setting; the
// standard components follow ANY ancestor with `dark`, so a harness checkbox toggles the class on a
// wrapper instead (as the React harness does) and the main page's index.html stays as it is.
import { Component, signal, ViewEncapsulation } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { HarnessBar } from "../../subpages/harness";

@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat],
  template: `
    <div class="harness-shell">
      <harness-bar />
      <div class="harness-dark" [class.dark]="dark()">
        <label class="harness-toggle">
          <input type="checkbox" data-testid="dark-toggle" [checked]="dark()" (change)="dark.set(!dark())" />
          <code>dark</code> class on an ancestor
        </label>
        <div class="harness-fill"><copilot-chat /></div>
      </div>
    </div>
  `,
})
export class DarkShell {
  protected readonly dark = signal(false);
}

@Component({
  selector: "app-root",
  imports: [HarnessBar, CopilotChat],
  styleUrl: "./theming.css",
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="harness-shell">
      <harness-bar />
      <div class="harness-fill"><copilot-chat /></div>
    </div>
  `,
})
export class CssShell {}
