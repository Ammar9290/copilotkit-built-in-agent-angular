/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take (the Quickstart).
 * Built-in Agent + Angular (BIA). Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  BACKEND_ACTIONS,
  runA2uiAction,
  runAttachmentsAction,
  runAuthPageAction,
  runOpenGenUiAction,
  runVoicePageAction,
  runAgentReadonlyAction,
  runCssAction,
  runFrontendToolsAction,
  runGenuiSurfaceAction,
  runHeadlessThreadsAction,
  runHeadlessUiAction,
  runHitlPageAction,
  runInterruptAction,
  runPrebuiltAction,
  runSharedStatePageAction,
  runSlotsAction,
  runSubagentsPageAction,
  runThreadsDrawerAction,
  runToolBasedAction,
  runToolRenderingAction,
} from './bia.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'prebuilt-components': runPrebuiltAction,
  'clf-css': runCssAction,
  'clf-slots': runSlotsAction,
  'clf-headless-ui': runHeadlessUiAction,
  'threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'frontend-tools': runFrontendToolsAction,
  'gen-ui-tool-based': runToolBasedAction,
  'gen-ui-tool-rendering': runToolRenderingAction,
  'shared-state': runSharedStatePageAction,
  'agent-readonly': runAgentReadonlyAction,
  'human-in-the-loop': runHitlPageAction,
  'use-interrupt': runInterruptAction,
  'headless-interrupts': runInterruptAction,
  'multi-agent-subagents': runSubagentsPageAction,
  // ADDED 2026-12-08: Components and surfaces sub-pages answer with a surface (often no text).
  'generative-ui-components-surfaces': runGenuiSurfaceAction,
  'generative-ui-components-catalogs': runGenuiSurfaceAction,
  'generative-ui-components-standard-catalog': runGenuiSurfaceAction,
  'generative-ui-components-state-and-actions': runGenuiSurfaceAction,
  'generative-ui-components-theming': runGenuiSurfaceAction,
  'generative-ui-components-transports': runGenuiSurfaceAction,
  'generative-ui-components-markdown-mode': runGenuiSurfaceAction,
  'generative-ui-components-from-a2ui': runGenuiSurfaceAction,
  // ADDED 2026-12-22 (owner's page list).
  'multimodal-attachments': runAttachmentsAction,
  voice: runVoicePageAction,
  'generative-ui-a2ui': runA2uiAction,
  'generative-ui-open-generative-ui': runOpenGenUiAction,
  auth: runAuthPageAction,
  // Backend pages taken out of the QA-RULES §9 exclusion by the owner: chat + probe panel / AG-UI readouts.
  ...BACKEND_ACTIONS,
};

// server-tools / model-selection / advanced-configuration: app-agent-picker-chat preselects its first
// option (linkedSignal), so the standard prompt-and-reply take needs no agent-select step.

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // ng serve loads lazy route chunks on demand, so markup can be on screen before it is wired.
  await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
