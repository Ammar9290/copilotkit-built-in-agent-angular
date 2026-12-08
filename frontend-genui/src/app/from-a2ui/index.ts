// ADDED (harness): the Adopt from A2UI sub-page (its own root app; src/main.ts).
import { ChatShell, type Subpage } from "../../subpages/harness";

export const fromA2uiPage: Subpage = {
  id: "from-a2ui",
  title: "Adopt from A2UI",
  variants: [
    { id: "after", label: "After: provideGenerativeUI({ ui: appUI })", note: "The converted flights catalog: standardUI + Airport + Arrow (stand-in components).", load: () => import("./app.config").then((m) => ({ config: m.appConfig, root: ChatShell })) },
  ],
};
