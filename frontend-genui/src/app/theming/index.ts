// ADDED (harness): the Theming sub-page and its variants (each its own root app; src/main.ts).
import { ChatShell, type Subpage } from "../../subpages/harness";

export const themingPage: Subpage = {
  id: "theming",
  title: "Theming",
  variants: [
    {
      id: "brand",
      label: "theme option",
      note: "Accent #d97706, Inter, radius-md 10px: the provider as published (src/app/theming/app.config.ts).",
      load: () => import("./app.config").then((m) => ({ config: m.appConfig, root: ChatShell })),
    },
    {
      id: "typed",
      label: "GenerativeUITheme file",
      note: "theme.ts: only the accent, typed with GenerativeUITheme.",
      load: () => import("./variants").then((m) => ({ config: m.typedConfig, root: ChatShell })),
    },
    {
      id: "dark",
      label: "Dark mode + per-mode colors",
      note: "Colors for each mode: accent everywhere, panel/surface replaced only in dark. Toggle the checkbox.",
      load: async () => {
        const [v, d] = await Promise.all([import("./variants"), import("./demos")]);
        return { config: v.modesConfig, root: d.DarkShell };
      },
    },
    {
      id: "map",
      label: "mapStyle",
      note: "The map: a MapLibre style per mode. The published URLs are placeholders (tiles.example.com) and will not load.",
      load: async () => {
        const [v, d] = await Promise.all([import("./variants"), import("./demos")]);
        return { config: v.mapConfig, root: d.DarkShell };
      },
    },
    {
      id: "css",
      label: "CSS variables",
      note: "No theme option: the accent comes from theming.css on .a2ui-surface.",
      load: async () => {
        const [v, d] = await Promise.all([import("./variants"), import("./demos")]);
        return { config: v.cssConfig, root: d.CssShell };
      },
    },
  ],
};
