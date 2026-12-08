// ADDED (harness): the Catalogs sub-page and its variants (each its own root app; src/main.ts).
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { ChatShell, GENUI_RUNTIME_URL, type Subpage } from "../../subpages/harness";

export const catalogsPage: Subpage = {
  id: "catalogs",
  title: "Catalogs",
  variants: [
    {
      id: "shop",
      label: "shopUI",
      note: "Create a catalog: ProductGrid + ProductCard only (src/app/catalogs/app.config.ts).",
      load: () => import("./app.config").then((m) => ({ config: m.appConfig, root: ChatShell })),
    },
    {
      id: "combine",
      label: "appUI (extends)",
      note: "Combine catalogs: standardUI + cartUI (stand-in) + Hero (stand-in), given to the provider line of the page.",
      load: () =>
        import("./combine").then((m) => ({
          config: {
            providers: [
              provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }),
              provideGenerativeUI({ ui: m.appUI }),
            ],
          } satisfies ApplicationConfig,
          root: ChatShell,
        })),
    },
    {
      id: "schemas",
      label: "zod vs Valibot",
      note: "Pick a schema library: one component per library, same props.",
      load: () =>
        import("./schema-libraries").then((m) => ({
          config: {
            providers: [
              provideCopilotKit({ runtimeUrl: GENUI_RUNTIME_URL }),
              provideGenerativeUI({ ui: m.schemaLibrariesUI }),
            ],
          } satisfies ApplicationConfig,
          root: ChatShell,
        })),
    },
    {
      id: "export",
      label: "exportA2UICatalog",
      note: "Export the catalog: the A2UI 1.0 catalog definition JSON, computed in the browser.",
      load: () => import("./export-view").then((m) => ({ config: { providers: [] }, root: m.ExportView })),
    },
  ],
};
