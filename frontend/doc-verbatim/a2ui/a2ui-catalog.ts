// A2UI — "Use existing web components", verbatim (src/app/a2ui-catalog.ts).
// https://docs.copilotkit.ai/angular/generative-ui/a2ui
// Quoted, not mounted: AcmeBadge and PanelComponent are never defined on the page. Kept outside src/
// so ng serve does not compile it.
import { ChildListSchema, createAngularCatalog } from "@copilotkit/angular/a2ui";
import { z } from "zod";

const catalog = createAngularCatalog(
  {
    Badge: { props: z.object({ label: z.string() }) },
    Panel: { props: z.object({ children: ChildListSchema }) },
  },
  {
    Badge: { tagName: "acme-badge", element: AcmeBadge },
    Panel: PanelComponent,
  },
  { includeBasicCatalog: true },
);
