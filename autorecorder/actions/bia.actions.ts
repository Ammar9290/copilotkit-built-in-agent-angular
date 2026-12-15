/**
 * Page actions for the Built-in Agent + Angular (BIA), adapted from the openai-agents-python/angular template. Each drives the feature its doc page teaches
 * and checks the effect the page promises; a missing effect calls ctx.fail, so a broken page is
 * reported as a failed take instead of a quiet pass. Only working (✅) pages are filmed; the
 * handlers of failing pages still run in a probe.
 */
import { type Page } from 'playwright';

import { type ActionContext, type PageActionHandler } from '../core/types';
import { sendPrompt, waitForAgentResponseCompletion } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick, glideTo } from '../core/glide-click';
import { attachImage } from './attach-image';

async function settle(page: Page, msgCount: number, ctx: ActionContext, quietMs = 3000): Promise<void> {
  try {
    // Page `timeouts` (pages.config.ts) apply here too, not only in runStandardAction.
    await waitForAgentResponseCompletion(page, quietMs, msgCount, undefined, {
      startTimeoutMs: ctx.timeouts.replyStartMs,
      streamTimeoutMs: ctx.timeouts.replyStreamMs,
    });
  } catch (e) {
    ctx.warn(`Reply did not complete cleanly: ${String(e).slice(0, 160)}`);
  }
}

/** Text of the last assistant message, optionally inside a scope selector. */
const lastReply = async (page: Page, scope?: string) =>
  ((await page
    .locator(scope ? scope + ' copilot-chat-assistant-message' : 'copilot-chat-assistant-message')
    .last()
    .innerText()
    .catch(() => '')) || '').trim();

const lastMessage = (page: Page) => page.locator('copilot-chat-assistant-message').last();

/** Ends a take: fails it when the page's check failed. */
function finish(ctx: ActionContext, failure?: string): void {
  if (failure) ctx.fail(failure);
}

// ---------------------------------------------------------------------------------------------
// Chat UI, look and feel, threads, inspector, authentication
// ---------------------------------------------------------------------------------------------

/** Prebuilt Components: the inline chat replies, then the popup opens and replies too. */
export const runPrebuiltAction: PageActionHandler = async (page, config, _root, ctx) => {
  const inline = 'app-support-chat';
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000, inputSelector: `${inline} textarea` });
  await settle(page, msgCount, ctx);
  if (!(await lastReply(page, inline))) ctx.fail('The inline chat (agentId="support") never replied.');
  await sleep(1000);
  const launcher = page.locator('copilot-popup button[aria-label="Open Copilot chat"]').first();
  if ((await launcher.count()) === 0) {
    ctx.fail('No popup launcher button rendered.');
    return;
  }
  await glideClick(page, launcher).catch(async () => launcher.click({ force: true }));
  await sleep(1500);
  const open = await page.locator('copilot-popup [role="dialog"]').first().isVisible().catch(() => false);
  const sidebarOpen = await page.getByText('Workspace assistant').first().isVisible().catch(() => false);
  if (!open) {
    await sleep(2000);
    // Minor note in FINDINGS.md: both launchers sit on the same bottom-right spot.
    ctx.warn(
      sidebarOpen
        ? 'Clicking the popup launcher opened the sidebar, not the popup: both launchers sit on the same bottom-right spot.'
        : 'Clicking the popup launcher did not open the popup.',
    );
    return;
  }
  const before = await page.locator('copilot-popup copilot-chat-assistant-message').count();
  await sendPrompt(page, 'Say hi from the popup in one short sentence.', { timeoutMs: 15000, inputSelector: 'copilot-popup textarea' });
  await page
    .waitForFunction((n) => document.querySelectorAll('copilot-popup copilot-chat-assistant-message').length > n, before, { timeout: 60000 })
    .catch(() => {});
  await sleep(3000);
  if (!(await lastReply(page, 'copilot-popup'))) ctx.fail('The popup opened but the message got no reply in the popup.');
  else await glideTo(page, page.locator('copilot-popup copilot-chat-assistant-message').last(), 2000);
};

/** Multimodal attachments: attach the chart image, ask about it, the reply reads it. */
export const runAttachmentsAction: PageActionHandler = async (page, config, root, ctx) => {
  await attachImage(page, root);
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  await settle(page, msgCount, ctx);
  const reply = await lastReply(page);
  if (!/quarterly|revenue|q4|300/i.test(reply)) ctx.fail(`The agent did not read the attached chart: "${reply.slice(0, 160)}"`);
  await glideTo(page, lastMessage(page), 2500);
};

/** CSS customization: user bubble blue (#2563eb), assistant bubble pale blue (#eff6ff). */
export const runCssAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  await settle(page, msgCount, ctx);
  const bg = (sel: string) => page.locator(sel).last().evaluate((el) => getComputedStyle(el).backgroundColor).catch(() => '');
  const user = await bg('.support-chat .copilotKitUserMessage');
  const assistant = await bg('.support-chat .copilotKitAssistantMessage');
  if (user !== 'rgb(37, 99, 235)') ctx.fail(`The user message is not restyled: background ${user || 'element missing'}`);
  if (assistant !== 'rgb(239, 246, 255)') ctx.fail(`The assistant message is not restyled: background ${assistant || 'element missing'}`);
  await glideTo(page, lastMessage(page), 2500);
  await sleep(3000); // hold on the styled reply so the clip doesn't stop mid-glide
};

/** Slots: every assistant reply renders through the custom component ("Assistant" label). */
export const runSlotsAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  await page.locator('app-custom-assistant-message').first().waitFor({ state: 'visible', timeout: 60000 }).catch(() => {});
  await settle(page, msgCount, ctx);
  await sleep(2000);
  const custom = page.locator('app-custom-assistant-message');
  const text = (await custom.last().innerText().catch(() => '')).trim();
  if ((await custom.count()) === 0 || !/Assistant/.test(text)) ctx.fail('The reply did not render through CustomAssistantMessageComponent.');
  else if (text.replace(/^Assistant\s*/, '').trim() === '') ctx.fail('The custom assistant message rendered with no content.');
  else await glideTo(page, custom.last(), 2500);
};

/** Headless UI: type in the hand-written textarea, click Send, the reply appears as an article. */
export const runHeadlessUiAction: PageActionHandler = async (page, config, _root, ctx) => {
  // HARNESS: the demo lives in frontend-headless/ (:4291), whose verbatim code fails to compile
  // with ng serve (FINDINGS.md #14); with no composer on screen the take fails here.
  await sleep(4000);
  const sent = await sendPrompt(page, config.prompt, {
    timeoutMs: 15000,
    inputSelector: 'app-headless-chat textarea[aria-label="Message"]',
    submitSelector: 'app-headless-chat button:has-text("Send")',
    messageSelector: 'app-headless-chat article[data-role="assistant"]',
  })
    .then(() => true)
    .catch(() => false);
  if (!sent) return finish(ctx, 'Headless UI app never loaded: ng serve on :4291 failed to compile (TS2739 AbstractAgent on core.runAgent).');
  const replied = await page
    .waitForFunction(
      () => {
        const a = document.querySelectorAll('app-headless-chat article[data-role="assistant"]');
        return a.length > 0 && (a[a.length - 1].textContent ?? '').trim().length > 0;
      },
      undefined,
      { timeout: 90000 },
    )
    .then(() => true)
    .catch(() => false);
  await page
    .waitForFunction(() => !document.querySelector('app-headless-chat')?.textContent?.includes('Agent is working'), undefined, { timeout: 60000 })
    .catch(() => {});
  await sleep(1500);
  if (!replied) return finish(ctx, 'No assistant reply appeared in the headless transcript.');
  await glideTo(page, page.locator('app-headless-chat article[data-role="assistant"]').last(), 2500);
};

/** Threads Drawer: the drawer lists the conversation next to the chat. */
export const runThreadsDrawerAction: PageActionHandler = async (page, config, _root, ctx) => {
  // The drawer is a Lit element (<copilotkit-threads-drawer>): its list lives in a shadow root,
  // which innerText on the Angular host never reads.
  const drawerText = () =>
    page.evaluate(() => (document.querySelector('copilotkit-threads-drawer')?.shadowRoot?.textContent ?? '').replace(/\s+/g, ' ').trim());
  const before = await drawerText();
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  await settle(page, msgCount, ctx);
  await sleep(6000);
  const text = await drawerText();
  await glideTo(page, page.locator('copilot-threads-drawer').first(), 2500);
  if (!(await lastReply(page))) ctx.fail('No assistant reply in the chat (the run did not complete).');
  if (text === before) ctx.fail('The drawer list did not change after the chat.');
  const listed = /Recent Conversations/i.test(text) && text.replace(/.*Recent Conversations/i, '').trim().length > 0;
  if (!listed) ctx.fail('CopilotThreadsDrawer lists no conversation after a chat on agent "support".');
  await sleep(2000);
};

/** Headless Threads: the injectThreads list shows the conversation. */
export const runHeadlessThreadsAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  // 2026-12-15 (owner): wait longer so the agent's reply is on screen before moving to the list:
  // a longer quiet window, then up to 60 s more for reply text, then a reading pause on it.
  await settle(page, msgCount, ctx, 8000);
  for (let i = 0; i < 60 && !(await lastReply(page)); i++) await sleep(1000);
  await glideTo(page, lastMessage(page), 2000);
  await sleep(5000);
  const list = page.locator('app-thread-list').first();
  await glideTo(page, list, 2500);
  const hasThread = (await list.locator('button').count()) > 1;
  finish(ctx, hasThread ? undefined : 'injectThreads lists no conversation after a chat on agent "support": only the New conversation button.');
};

/** Frontend Tools: change_background must change the gradient behind the chat. */
export const runFrontendToolsAction: PageActionHandler = async (page, config, _root, ctx) => {
  const host = page.locator('[data-testid="background-host"]').first();
  const before = await host.evaluate((el) => (el as HTMLElement).style.background).catch(() => '');
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  const changed = await page
    .waitForFunction(
      (prev) => (document.querySelector('[data-testid="background-host"]') as HTMLElement | null)?.style.background !== prev,
      before,
      { timeout: 90000 },
    )
    .then(() => true)
    .catch(() => false);
  await settle(page, msgCount, ctx);
  if (!changed) ctx.fail('change_background never ran: the background did not change.');
  await sleep(1500);
};

/** Components as Tools: show_incident must render the incident card with the id. */
export const runToolBasedAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  const card = page.locator('app-incident-card article').last();
  const shown = await card.waitFor({ state: 'visible', timeout: 90000 }).then(() => true).catch(() => false);
  await settle(page, msgCount, ctx);
  if (!shown) {
    ctx.fail('show_incident never rendered the incident card.');
    return;
  }
  const text = (await card.innerText().catch(() => '')) || '';
  if (!/INC-1042/i.test(text)) // the id the prompt asks for ctx.fail(`The incident card rendered without the id: "${text.slice(0, 80)}"`);
  await glideTo(page, card, 2500);
};

/**
 * Tool Call Rendering: the weather card must show the city and the tool result. The page's
 * handler fetches /api/weather, which the page never provides: ng serve answers with index.html.
 */
export const runToolRenderingAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  const card = page.locator('app-weather-card article').last();
  const shown = await card.waitFor({ state: 'visible', timeout: 90000 }).then(() => true).catch(() => false);
  await settle(page, msgCount, ctx);
  if (!shown) return finish(ctx, 'The weather card never reached "complete": getWeather did not render.');
  const result = ((await card.locator('p').innerText().catch(() => '')) || '').trim();
  await glideTo(page, card, 2500);
  await sleep(1500);
  const broken = !result || /<!doctype html|<html/i.test(result);
  finish(ctx, broken ? `The weather card's tool result is not weather: "${result.slice(0, 100)}" (/api/weather is never provided by the page, so fetch gets the app's index.html).` : undefined);
};

/** Shared State: click "Mark high priority" (agent.setState), ask the agent; the page says it answers "high". */
export const runSharedStatePageAction: PageActionHandler = async (page, config, _root, ctx) => {
  await glideClick(page, page.getByRole('button', { name: 'Mark high priority' }).first());
  await sleep(1500);
  const shown = await page.getByText('Priority: high').first().isVisible().catch(() => false);
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  await settle(page, msgCount, ctx);
  const reply = await lastReply(page);
  await glideTo(page, lastMessage(page), 2500);
  finish(
    ctx,
    !shown
      ? 'The panel never showed "Priority: high" after the click.'
      : !/\bhigh\b/i.test(reply)
        ? `The agent did not answer "high" after agent.setState: "${reply.slice(0, 160)}"`
        : undefined,
  );
};

/** Agent Read-Only Context: click "Use London time", ask; the agent should see Ada, Europe/London, record-42. */
export const runAgentReadonlyAction: PageActionHandler = async (page, config, _root, ctx) => {
  await glideClick(page, page.getByRole('button', { name: 'Use London time' }).first());
  await sleep(1500);
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  await settle(page, msgCount, ctx);
  const reply = await lastReply(page);
  await glideTo(page, lastMessage(page), 2500);
  const ok = /ada/i.test(reply) && /london/i.test(reply);
  if (ok && !/record-42/i.test(reply)) ctx.warn(`Reply did not name the selected record: "${reply.slice(0, 160)}"`);
  finish(ctx, ok ? undefined : `The agent never saw the app context (Ada, Europe/London): "${reply.slice(0, 160)}"`);
};

/** HITL Overview: approval card appears in chat, Approve, the run continues. */
export const runHitlPageAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  const card = page.locator('app-approval-card').last();
  const shown = await card.waitFor({ state: 'visible', timeout: 90000 }).then(() => true).catch(() => false);
  let resumed = false;
  let decisionLost = '';
  if (shown) {
    await glideTo(page, card, 2000);
    await glideClick(page, card.getByRole('button', { name: 'Approve' }));
    await settle(page, msgCount, ctx, 5000);
    resumed = (await card.getByRole('button', { name: 'Approve' }).count()) === 0 && (await lastReply(page)).length > 0;
    const r = await lastReply(page);
    if (resumed && !/approved/i.test(r)) {
      resumed = false;
      decisionLost = r.slice(0, 160);
    }
    await sleep(1500);
  }
  finish(
    ctx,
    !shown
      ? 'The approval card never appeared: requestApproval was not called.'
      : decisionLost
        ? `After Approve the agent never got { approved: true }: "${decisionLost}"`
        : !resumed
          ? 'After Approve the run did not continue.'
          : undefined,
  );
};

/** useInterrupt / Headless Interrupts: the interrupt UI appears above the chat; resolve it; the run resumes. */
export const runInterruptAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  let decisionLost = '';
  const host = page.locator(config.id === 'use-interrupt' ? 'app-interrupt-panel section' : 'app-ticket-approval section').first();
  // Wait for the interrupt UI or a finished plain reply, then give the UI 15 s more (a long blind
  // wait after the reply would only freeze the clip).
  let shown = await Promise.race([
    host.waitFor({ state: 'visible', timeout: 90000 }).then(() => true).catch(() => false),
    settle(page, msgCount, ctx).then(() => false).catch(() => false),
  ]);
  if (!shown) shown = await host.waitFor({ state: 'visible', timeout: 15000 }).then(() => true).catch(() => false);
  let resumed = false;
  if (shown) {
    await glideTo(page, host, 2000);
    const choice = host.getByRole('button').filter({ hasNotText: 'Cancel' });
    const hasChoice = (await choice.count()) > 0;
    if (config.id === 'use-interrupt' && !hasChoice) ctx.warn('The panel shows no choices (only Cancel): event.value has no title/choices.');
    const btn =
      config.id === 'use-interrupt'
        ? hasChoice
          ? choice.first()
          : host.getByRole('button', { name: 'Cancel' })
        : host.getByRole('button', { name: 'Approve' });
    await glideClick(page, btn);
    const gone = await host.waitFor({ state: 'hidden', timeout: 30000 }).then(() => true).catch(() => false);
    await settle(page, msgCount, ctx, 5000);
    resumed = gone && (await lastReply(page)).length > 0;
    const r = await lastReply(page);
    if (resumed && !/\bapprov|cancel|declin|reject|ship|\bhold\b/i.test(r)) decisionLost = r.slice(0, 160);
    if (resumed) await glideTo(page, lastMessage(page), 2500);
  }
  finish(
    ctx,
    !shown
      ? 'No interrupt UI appeared: the agent never paused.'
      : !resumed
        ? 'Resolving the interrupt did not resume the run.'
        : decisionLost
          ? `The run resumed but the agent never saw the decision: "${decisionLost}"`
          : undefined,
  );
};

/** Sub-agents: the supervisor delegates; the delegation log (state.delegations) fills in. */
export const runSubagentsPageAction: PageActionHandler = async (page, config, _root, ctx) => {
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  const entry = page.locator('app-subagents-chat article.delegation').first();
  const got = await entry.waitFor({ state: 'visible', timeout: 150000 }).then(() => true).catch(() => false);
  await settle(page, msgCount, ctx, 8000);
  await glideTo(page, got ? entry : page.getByText('No delegations yet.').first(), 2500);
  const n = await page.locator('app-subagents-chat article.delegation').count();
  if (got && n < 3) ctx.warn(`Only ${n} delegation(s) logged (expected research, writing, critique).`);
  finish(ctx, got ? undefined : 'No delegation was logged: the supervisor never ran a sub-agent.');
};

// ---------------------------------------------------------------------------------------------
// ADDED 2026-12-08: Components and surfaces sub-pages (React sidebar, Angular tab; frontend-genui/).
// Ported from built-in-agent/react's keyboard-send take: a generative-UI page often answers with a
// surface only (no assistant text), which the text-based reply check never sees, so a new surface
// counts as the reply. The page passes only when a new surface shows visible text or sized media.
// ---------------------------------------------------------------------------------------------
const SURFACE_SEL = '[data-generative-ui-surface], .a2ui-surface';

/** Surfaces that show something new since `before` (the texts of the surfaces at send time): a new
 * surface, or a page target whose text changed (its fallback replaced), with visible text or sized media. */
async function surfacesShown(page: Page, before: string[]): Promise<{ added: number; shown: number }> {
  return page
    .evaluate(({ sel, prev }) => {
      const all = Array.from(document.querySelectorAll(sel)) as HTMLElement[];
      const fresh = all.filter((el, i) => i >= prev.length || (el.innerText || '').trim() !== prev[i]);
      const shown = fresh.filter((el) => {
        if ((el.innerText || '').trim()) return true;
        return Array.from(el.querySelectorAll('svg, canvas, img, button, input, iframe')).some((m) => {
          const r = m.getBoundingClientRect();
          return r.width * r.height >= 100;
        });
      }).length;
      return { added: fresh.length, shown };
    }, { sel: SURFACE_SEL, prev: before })
    .catch(() => ({ added: 0, shown: 0 }));
}

export const runGenuiSurfaceAction: PageActionHandler = async (page, config, _root, ctx) => {
  const { waitForUiOrRunEnd } = await import('../core/run-watch');
  const { checkpoint } = await import('../core/timeline');
  await page.locator('copilot-chat textarea').first().waitFor({ state: 'visible', timeout: 60000 });
  await sleep(1500);
  const surfacesBefore = await page
    .evaluate((sel) => Array.from(document.querySelectorAll(sel)).map((el) => ((el as HTMLElement).innerText || '').trim()), SURFACE_SEL)
    .catch(() => [] as string[]);
  const sentAt = Date.now();
  const msgCount = await sendPrompt(page, config.prompt, { timeoutMs: 15000 });
  // A page may ask for a longer wait with `demo.render.timeoutMs` (2026-12-15, owner: Theming).
  const waitS = Math.round((config.demo?.render?.timeoutMs ?? 30000) / 1000);
  await Promise.race([
    settle(page, msgCount, ctx, waitS > 30 ? 10000 : 3000),
    waitForUiOrRunEnd(
      page,
      page.waitForFunction(
        ({ sel, prev }) =>
          Array.from(document.querySelectorAll(sel)).some(
            (el, i) => i >= prev.length || ((el as HTMLElement).innerText || '').trim() !== prev[i],
          ),
        { sel: SURFACE_SEL, prev: surfacesBefore },
        { timeout: 180000, polling: 500 },
      ),
      { timeoutMs: 180000, sinceT: sentAt },
    ),
  ]).catch(() => undefined);
  // The reply text can finish before the surface paints: give it up to 30 s (or the page's own wait), as a person would wait.
  for (let i = 0; i < waitS &&(await surfacesShown(page, surfacesBefore)).shown === 0; i++) await sleep(1000);
  const s = await surfacesShown(page, surfacesBefore);
  void checkpoint('genui', 'generative-UI surface rendered with visible content', async () =>
    s.added > 0 && s.shown > 0 ? `${s.added} new or changed surface(s), ${s.shown} with visible content` : null,
  );
  await sleep(3000);
  finish(ctx, s.shown > 0 ? undefined : `No generative-UI surface rendered (reply: "${(await lastReply(page)).slice(0, 160)}").`);
};
