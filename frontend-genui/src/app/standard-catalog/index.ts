// ADDED (harness): the Standard catalog sub-page and its variants (each its own root app; src/main.ts).
// Each catalog variant mounts the page's provider line with that catalog, plus the chart/map/icons
// providers of "A few things to know".
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";
import { ChatShell, GENUI_RUNTIME_URL, type Subpage } from "../../subpages/harness";

const withUI = (ui: Parameters<typeof provideGenerativeUI>[0]["ui"]): ApplicationConfig => ({
  providers: [
    provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }),
    provideGenerativeUI({ ui }),
    provideGenerativeUIChart(),
    provideGenerativeUIMap(),
    provideGenerativeUIIcons(),
  ],
});

export const standardCatalogPage: Subpage = {
  id: "standard-catalog",
  title: "Standard catalog",
  variants: [
    {
      id: "standard",
      label: "standardUI",
      note: "Use it as it is: provideGenerativeUI({ ui: standardUI }) + chart / map / icons providers.",
      load: () => import("./app.config").then((m) => ({ config: m.appConfig, root: ChatShell })),
    },
    {
      id: "extends",
      label: "extends (ProductCard)",
      note: "Add your own components: standardUI + ProductCard (stand-in component, stand-in productSchema).",
      load: () => import("./extends").then((m) => ({ config: withUI(m.appUI), root: ChatShell })),
    },
    {
      id: "omit",
      label: "omit Map/Video/HtmlView",
      note: "Drop components: the agent does not see Map, Video or HtmlView.",
      load: () => import("./omit").then((m) => ({ config: withUI(m.appUI), root: ChatShell })),
    },
    {
      id: "overrides",
      label: "overrides Card",
      note: "Replace a component: Card renders with MyCard (rounded-2xl border p-6 shadow-sm).",
      load: () => import("./overrides").then((m) => ({ config: withUI(m.appUI), root: ChatShell })),
    },
  ],
};
