// ADDED (harness): the Surfaces sub-page (its own root app; src/main.ts).
import type { Subpage } from "../../subpages/harness";

export const surfacesPage: Subpage = {
  id: "surfaces",
  title: "Surfaces",
  variants: [
    {
      id: "targets",
      label: "Page targets",
      note: "featured (shopUI, ProductGrid/ProductCard only, fallback = the app's row) · recommendations-<id> · sidebar-notes (no auto-scroll). Provider: errorFallback MyFallback + onError.",
      load: async () => {
        const [{ appConfig }, { SurfacesDemo }] = await Promise.all([import("./app.config"), import("./surfaces-demo")]);
        return { config: appConfig, root: SurfacesDemo };
      },
    },
  ],
};
