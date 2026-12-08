import { Component, computed, signal } from "@angular/core";
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/angular/generative-ui";
import { HarnessBar } from "../../subpages/harness";
import { Panel } from "../../subpages/stand-ins"; // ADDED: stand-in, never defined on the page
import { appUI } from "./combine";

// Catalogs › Export the catalog for other A2UI tools (Angular tab):
import { exportA2UICatalog } from "@copilotkit/angular/generative-ui";

// Catalogs › Positional parameter order, verbatim (`Panel` is a stand-in).
const ui = createGenerativeUI({
  id: "acme/panel@1",
  components: {
    Panel: {
      component: Panel,
      props: z.object({ title: z.string(), color: z.string().optional() }),
      slots: { children: "multiple" },
      parameterOrder: ["title", "children"],
    },
  },
});

// Catalogs › Who may call a function. The page publishes only the `functions: { … }` block; the
// catalog around it is harness code.
const functionsUI = createGenerativeUI({ // ADDED: harness catalog around the functions block
  id: "harness/functions@1",
  functions: {
    addToCart: { parameters: z.object({ productId: z.string() }), allowedCallers: "rendererOrAgent", returnType: "object" },
    track: { parameters: z.object({ event: z.string() }), returnType: "void" },
    reload: { parameters: z.object({}), allowedCallers: "agentOnly" },
  },
  components: {},
});

/**
 * The page writes the export to disk with `fs.writeFileSync`, which a browser cannot do; this view
 * shows the same JSON instead (harness change, as in the React harness). The call itself is as
 * published.
 */
@Component({
  selector: "app-root",
  imports: [HarnessBar],
  template: `
    <div class="harness-shell">
      <harness-bar />
      <div class="harness-buttons">
        <button type="button" (click)="which.set('app')" [class.active]="which() === 'app'">appUI (Combine catalogs)</button>
        <button type="button" (click)="which.set('panel')" [class.active]="which() === 'panel'">Panel with parameterOrder</button>
        <button type="button" (click)="which.set('functions')" [class.active]="which() === 'functions'">functions with allowedCallers</button>
      </div>
      <pre data-testid="catalog-export" class="harness-fill harness-pre">{{ json() }}</pre>
    </div>
  `,
})
export class ExportView {
  protected readonly which = signal<"app" | "panel" | "functions">("app");
  protected readonly json = computed(() => {
    const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
    // fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2)); // CHANGED: no fs in a browser; shown below instead
    const which = this.which();
    const picked = which === "app" ? catalog : which === "panel" ? exportA2UICatalog(ui) : exportA2UICatalog(functionsUI);
    return JSON.stringify(picked, null, 2);
  });
}
