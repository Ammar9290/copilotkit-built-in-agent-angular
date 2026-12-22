/**
 * ADDED 2026-12-22 (owner's page list): doc routes for Multimodal Attachments, Voice, A2UI,
 * Open Generative UI and Authentication.
 */
import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/multimodal-attachments" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo, attach an image with the composer's attachment button, and ask about it.</p>
        <p class="mt-2"><strong>Pass:</strong> the reply describes what is in the image.</p>
      </ui-try-it>
      <ui-panel heading="Enable attachments">
        <ui-source path="src/app/features/attachments/media-chat.component.ts" />
      </ui-panel>
      <ui-panel heading="Send media programmatically — quoted, not mounted">
        <ui-source path="doc-verbatim/attachments/media-model.ts" />
      </ui-panel>
      <ui-callout title="Configure attachments" tone="info">
        The Showcase's <code>MULTIMODAL_ATTACHMENTS</code> config is the same object as the one mounted above,
        without <code>onUploadFailed</code>.
      </ui-callout>
    </div>
  `,
})
export class MultimodalAttachmentsPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/voice" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo, click the mic, say <em>What is the weather in Tokyo?</em>, and click it again.</p>
        <p class="mt-2"><strong>Pass:</strong> the transcript appears in the composer; send it and the agent replies.</p>
      </ui-try-it>
      <ui-panel heading="Accept voice input">
        <ui-source path="src/app/features/voice/voice-chat.component.ts" />
      </ui-panel>
      <ui-panel heading="Voice backend setup (generic /voice page)">
        <ui-source path="lib/transcription-service.ts" />
        <ui-source path="server.ts" note="voiceRuntime / voiceListener: the generic page's Next.js route as a Node listener" />
      </ui-panel>
      <ui-callout title="Where the backend comes from" tone="warn">
        The Angular page's "Voice backend setup" link opens the framework-neutral <code>/voice</code> page,
        whose only server is a Next.js route. It is ported here to the Node listener this app already runs.
      </ui-callout>
    </div>
  `,
})
export class VoicePage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/generative-ui/a2ui" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and ask the agent to show a flight with one of your catalog components.</p>
        <p class="mt-2"><strong>Pass:</strong> the chat renders an A2UI surface from the catalog.</p>
      </ui-try-it>
      <ui-panel heading="Mounted (catalog line removed)">
        <ui-source path="src/app/features/a2ui/a2ui.config.ts" />
      </ui-panel>
      <ui-panel heading="Quoted, not mounted">
        <ui-source path="doc-verbatim/a2ui/app.config.ts" />
        <ui-source path="doc-verbatim/a2ui/a2ui-definitions.ts" />
        <ui-source path="doc-verbatim/a2ui/a2ui-catalog.ts" />
      </ui-panel>
      <ui-callout title="productCatalog is never defined" tone="warn">
        The provider passes <code>catalog: productCatalog</code>, and the page says A2UI stays off without a
        catalog. Neither <code>productCatalog</code> nor <code>dynamicString</code>, <code>AcmeBadge</code> or
        <code>PanelComponent</code> is defined anywhere on the page (FINDINGS.md #9).
      </ui-callout>
    </div>
  `,
})
export class A2uiPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/generative-ui/open-generative-ui" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and ask for a small interactive UI with filter buttons.</p>
        <p class="mt-2">
          <strong>Pass:</strong> a sandboxed iframe renders in the chat; clicking a button calls
          <code>setDashboardFilter</code> (sessionStorage <code>dashboard-filter</code>).
        </p>
      </ui-try-it>
      <ui-panel heading="src/app/app.config.ts">
        <ui-source path="src/app/features/open-generative-ui/app.config.ts" />
      </ui-panel>
    </div>
  `,
})
export class OpenGenerativeUiPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode],
  template: `
    <app-route-header path="/auth" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo. Signed out, send a message; then click <strong>Sign in</strong> and send again.</p>
        <p class="mt-2">
          <strong>Pass:</strong> signed out the runtime answers 401 and nothing comes back; signed in the agent replies.
        </p>
      </ui-try-it>
      <ui-panel heading="Update the runtime connection after sign-in">
        <ui-source path="src/app/features/auth/auth-chat.component.ts" />
      </ui-panel>
      <ui-panel heading="Validate every runtime request">
        <ui-source path="backend/auth.ts" />
      </ui-panel>
      <ui-panel heading="Send the current session — quoted, not mounted">
        <ui-source path="doc-verbatim/auth/app.config.ts" />
      </ui-panel>
    </div>
  `,
})
export class AuthPage {}
