/** Doc routes for the sidebar's Chat group. */
import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { DocSnippetView } from '../components/doc-snippet';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';


@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/prebuilt-components" />
    <div class="space-y-6">
      <ui-try-it>
        <p>
          Open the demo. Send a message in the inline chat, then click the popup launcher button and
          send one there.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> the inline chat answers (agent <code>support</code>); the popup opens
          and its message gets a reply in the popup, as the page says. Escape closes it and focus
          returns to the launcher.
          <strong>Fail:</strong> “Agent 'support' not found” — the runtime is not the one in
          <code>server.ts</code>.
        </p>
      </ui-try-it>

      <ui-panel heading="Add an inline chat">
        <ui-source path="src/app/features/prebuilt-components/support-chat.component.ts" />
        <ui-doc-snippet page="angular__prebuilt-components" heading="Add an inline chat" [index]="1" mounted="src/styles.css (Quickstart)" />
      </ui-panel>

      <ui-panel heading="Use a popup or sidebar">
        <ui-source path="src/app/features/prebuilt-components/app.component.ts" />
        <p class="mt-3 text-sm">
          Both <code>open</code> models start <code>false</code>, and the page binds no control of its
          own to either: whatever opens them is the components' built-in launcher. Check that the
          docked sidebar can be opened at all, and that it shifts the page margin while open.
        </p>
      </ui-panel>
    </div>
  `,
})
export class PrebuiltComponentsPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/custom-look-and-feel/css" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send a message.</p>
        <p class="mt-2">
          <strong>Pass:</strong> your message renders white on blue with rounded corners; the reply
          renders dark blue on a pale-blue panel. <strong>Fail:</strong> default styling — the
          <code>.copilotKitUserMessage</code> / <code>.copilotKitAssistantMessage</code> classes are
          not on the rendered messages.
        </p>
      </ui-try-it>

      <ui-panel heading="Scope CSS changes">
        <ui-doc-snippet page="angular__custom-look-and-feel__css" heading="Scope CSS changes" mounted="end of src/styles.css" />
        <p class="mt-3 text-sm">
          The page says to put a scope class on the feature host but shows none. The harness host:
        </p>
        <ui-source path="src/app/features/custom-look-and-feel/css-scoped-chat.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class CssPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/custom-look-and-feel/slots" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Say hello in five words.</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> each reply renders inside an <code>&lt;article class="answer"&gt;</code>
          with an “Assistant” label, and the element carries <code>support-answer</code>.
          <strong>Fail:</strong> the default assistant bubble.
        </p>
      </ui-try-it>

      <ui-panel heading="Replace an assistant message">
        <ui-source path="src/app/features/custom-look-and-feel/custom-assistant-message.component.ts" />
        <ui-source path="src/app/features/custom-look-and-feel/slots-support-chat.component.ts" />
      </ui-panel>

      <ui-callout title="What the page leaves open" tone="warn">
        The replacement renders <code>message().content</code> as plain text, so markdown in a reply
        shows as raw characters. The page's chat here binds no <code>agentId</code>, so it talks to
        <code>default</code>, unlike Prebuilt Components' chat of the same name.
      </ui-callout>
    </div>
  `,
})
export class SlotsPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/custom-look-and-feel/headless-ui" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo, type a message, and click <strong>Send</strong>.</p>
        <p class="mt-2">
          <strong>Pass:</strong> your message appears, then “Agent is working…”, then the agent's
          reply — exactly the page's “Type a message and click Send” check.
          <strong>Fail:</strong> nothing after your message — <code>runAgent</code> threw; the page
          adds no error handling, so look in the browser console.
        </p>
      </ui-try-it>
      <ui-panel heading="Build a headless chat">
        <ui-source path="../frontend-headless/src/app/features/custom-look-and-feel/headless-chat.component.ts" /><!-- CHANGED: isolated app, FINDINGS.md #5 -->
      </ui-panel>
    </div>
  `,
})
export class HeadlessUiPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/threads-drawer" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo.</p>
        <p class="mt-2">
          <strong>Pass (licensed):</strong> the drawer lists the <code>support</code> agent's threads
          and switching one reloads the chat. <strong>Pass (unlicensed):</strong> the drawer renders
          its locked state — the page says it “shows its locked state when that feature is
          unavailable”. <strong>Fail:</strong> an error instead of either.
        </p>
      </ui-try-it>
      <ui-panel heading="Threads Drawer">
        <ui-source path="src/app/features/threads/conversations.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class ThreadsDrawerPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/headless-threads" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo, send a message in the chat, then click <strong>New conversation</strong>.</p>
        <p class="mt-2">
          <strong>Pass:</strong> with Intelligence, the list shows the thread; clicking it logs its id
          to the console. <strong>Expected gap:</strong> clicking does not switch the chat — the page's
          <code>select()</code> only logs. Without Intelligence the list stays empty or shows Retry.
        </p>
      </ui-try-it>

      <ui-panel heading="Resume a specific thread">
        <ui-doc-snippet page="angular__headless-threads" heading="Resume a specific thread" [index]="0"
          mounted="features/threads/resume-thread-chat.component.ts" />
        <ui-source path="src/app/features/threads/resume-thread-chat.component.ts" />
        <ui-source path="src/app/features/threads/thread-list.component.ts" />
      </ui-panel>
    </div>
  `,
})
export class HeadlessThreadsPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/frontend-tools" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Change the background to a sunset gradient.</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the agent calls <code>change_background</code> and the area around
          the chat changes to the gradient it chose. <strong>Fail:</strong> a text answer and no
          tool call.
        </p>
      </ui-try-it>

      <ui-panel heading="Register a browser tool — as published">
        <ui-doc-snippet
          page="angular__frontend-tools"
          heading="Register a browser tool"
          mounted="with added imports and helpers, below"
        />
      </ui-panel>

      <ui-panel heading="Mounted">
        <p class="mb-3 text-sm">
          The page's snippet has no imports and uses <code>resolveGradient</code> and
          <code>BackgroundToolArgs</code> without defining them. The harness adds the imports and
          minimal versions of both, marked ADDED; <code>createBackgroundTool</code> is unchanged.
        </p>
        <ui-source path="src/app/features/frontend-tools/tool-feature-model.ts" />
        <ui-source path="src/app/features/frontend-tools/background-chat.component.ts" />
      </ui-panel>

      <ui-callout title="Still from the page, not verified here" tone="warn">
        <code>resolveGradient</code> is a stand-in: the page calls this “the live Showcase example”
        but links no source, so the real helper's behavior is unknown.
      </ui-callout>
    </div>
  `,
})
export class FrontendToolsPage {}
