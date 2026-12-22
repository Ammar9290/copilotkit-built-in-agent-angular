// A2UI — the provider snippet, verbatim (src/app/app.config.ts).
// https://docs.copilotkit.ai/angular/generative-ui/a2ui
// Quoted, not mounted as written: productCatalog is never defined on the page (FINDINGS.md #9). The
// demo mounts it without that line (src/app/features/a2ui/a2ui.config.ts). Kept outside src/ so
// ng serve does not compile it.
provideCopilotKit({
  runtimeUrl: "/api/copilotkit",
  a2ui: {
    catalog: productCatalog,
    recovery: { showAfterMs: 2_000, showAfterAttempts: 2 },
  },
});
