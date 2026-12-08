// ADDED (harness): the other Theming variants. Each `theme` value below is the page's, verbatim; the
// provider line around it is the one of app.config.ts.
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { GENUI_RUNTIME_URL } from "../../subpages/harness";
import { theme } from "./theme";

// The variables › GenerativeUITheme in its own file.
export const typedConfig: ApplicationConfig = {
  providers: [provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), provideGenerativeUI({ ui: standardUI, theme })],
};

// Colors for each mode, verbatim.
export const modesConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }),
    provideGenerativeUI({
      ui: standardUI,
theme: {
  "--a2ui-color-accent": "#d97706",
  dark: {
    "--a2ui-color-panel": "#1f2937",
    "--a2ui-color-surface": "#111827",
  },
},
    }),
    provideGenerativeUIChart(),
  ],
};

// The map, verbatim. The published URLs are placeholders (tiles.example.com) and will not load.
export const mapConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }),
    provideGenerativeUI({
      ui: standardUI,
theme: {
  mapStyle: "https://tiles.example.com/light.json",
  dark: { mapStyle: "https://tiles.example.com/dark.json" },
},
    }),
    provideGenerativeUIMap(),
  ],
};

// Set variables in CSS: no theme option; theming.css sets the accent on .a2ui-surface.
export const cssConfig: ApplicationConfig = {
  providers: [provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }), provideGenerativeUI({ ui: standardUI })],
};
