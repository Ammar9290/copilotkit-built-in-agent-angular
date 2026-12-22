// A2UI — "Choose a schema strategy", verbatim (features/a2ui/a2ui-definitions.ts).
// https://docs.copilotkit.ai/angular/generative-ui/a2ui
// Quoted, not mounted: z, dynamicString and A2UICatalogDefinitions are never imported or defined on
// the page, and no component implements these definitions. Kept outside src/ so ng serve does not
// compile it.
export const fixedDefinitions = {
  Card: { props: z.object({ child: z.string() }) },
  Title: { props: z.object({ text: dynamicString }) },
  Airport: { props: z.object({ code: dynamicString }) },
  Arrow: { props: z.object({}) },
  AirlineBadge: { props: z.object({ name: dynamicString }) },
  PriceTag: { props: z.object({ amount: dynamicString }) },
  Button: {
    props: z.object({
      child: z.string(),
      variant: z.enum(["primary", "secondary", "ghost"]).optional(),
      action: z.unknown().optional(),
    }),
  },
} satisfies A2UICatalogDefinitions;
