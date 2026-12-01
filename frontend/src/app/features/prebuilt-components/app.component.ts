/**
 * Prebuilt Components — "Use a popup or sidebar", verbatim.
 * https://docs.copilotkit.ai/angular/prebuilt-components
 * (src/app/app.component.ts)
 *
 * The doc mounts this as the application root (`selector: "app-root"`). This
 * harness already has a root, so only the selector differs.
 */
import { Component, signal } from "@angular/core";
import { CopilotPopup, CopilotSidebar } from "@copilotkit/angular";

@Component({
  selector: "app-popup-and-sidebar",
  imports: [CopilotPopup, CopilotSidebar],
  template: `
    <copilot-popup
      [(open)]="popupOpen"
      title="Support assistant"
      [clickOutsideToClose]="true"
    />

    <copilot-sidebar
      [(open)]="sidebarOpen"
      mode="docked"
      position="right"
      title="Workspace assistant"
      [width]="480"
    />
  `,
})
export class AppComponent {
  readonly popupOpen = signal(false);
  readonly sidebarOpen = signal(false);
}
