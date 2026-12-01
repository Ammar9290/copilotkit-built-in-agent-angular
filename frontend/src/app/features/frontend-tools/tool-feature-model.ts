/**
 * Frontend Tools — "Register a browser tool".
 * https://docs.copilotkit.ai/angular/frontend-tools
 * (features/tools/tool-feature-model.ts)
 *
 * `createBackgroundTool` is verbatim. The page quotes it from the Showcase
 * without its imports or the two names it uses, so everything above the
 * marker is ADDED to make it compile:
 * - imports for `WritableSignal`, `FrontendToolConfig`, and `z`;
 * - `BackgroundToolArgs`, typed from the tool's own zod schema;
 * - `resolveGradient`, a minimal stand-in — the page never shows the real one.
 */
import { type WritableSignal } from "@angular/core";
import { type FrontendToolConfig } from "@copilotkit/angular";
import { z } from "zod";

// ADDED — matches the tool's `parameters` schema below.
export type BackgroundToolArgs = {
  background?: string;
  color?: string;
};

// ADDED — minimal stand-in: a gradient passes through, a bare color becomes a
// flat gradient, nothing becomes a neutral default.
export const DEFAULT_BACKGROUND = "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)";
export function resolveGradient(value: string | undefined): string {
  const raw = value?.trim();
  if (!raw) return DEFAULT_BACKGROUND;
  return raw.includes("gradient(") ? raw : `linear-gradient(180deg, ${raw} 0%, ${raw} 100%)`;
}

// ---- verbatim from the page below this line ----

/** Create the frontend tool that applies a requested CSS gradient. */
export function createBackgroundTool(
  background: WritableSignal<string>,
): FrontendToolConfig<BackgroundToolArgs> {
  return {
    name: "change_background",
    description: "Change the application background to a CSS gradient.",
    parameters: z.object({
      background: z.string().optional(),
      color: z.string().optional(),
    }),
    handler: async (args) => {
      const next = resolveGradient(args.background ?? args.color);
      background.set(next);
      return { background: next };
    },
  };
}
