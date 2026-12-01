import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { DocSnippetView } from '../components/doc-snippet';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

const PAGE = 'angular';

@Component({
  selector: 'app-quickstart-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/quickstart" />

    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and send <em>Can you tell me a joke?</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the reply streams back through Copilot Runtime.
          <strong>Fail:</strong> nothing streams — check the connection panel on the Introduction
          route; the runtime is down, its <code>OPENAI_API_KEY</code> is missing, or the provider
          rejects the page's model, <code>openai:gpt-6-luna</code>.
        </p>
      </ui-try-it>

      <ui-panel heading="1 · Install CopilotKit">
        <ui-doc-snippet [page]="page" heading="Install CopilotKit" tab="npm" mounted="in package.json" />
      </ui-panel>

      <ui-panel heading="2 · Create the Copilot Runtime">
        <p class="mb-3 text-sm">
          The top of <code>server.ts</code> is this step's agent, verbatim. Below it the harness adds,
          and labels, Intelligence, more agent names the other pages address, and a runtime per
          snippet for the Built-in Agent and Backend pages.
        </p>
        <ui-doc-snippet [page]="page" heading="Create the Copilot Runtime" mounted="top of server.ts" />
        <ui-source path="server.ts" />
      </ui-panel>

      <ui-panel heading="3 · Import the styles">
        <ui-doc-snippet [page]="page" heading="Import the styles" mounted="src/styles.css" />
      </ui-panel>

      <ui-panel heading="4 · Connect to Copilot Runtime">
        <ui-source path="src/app/app.config.ts" />
      </ui-panel>

      <ui-panel heading="5 · Add the chat UI">
        <ui-source path="src/app/features/quickstart/app.ts" />
      </ui-panel>

      <ui-panel heading="6 · Run the runtime and app">
        <ui-doc-snippet [page]="page" heading="Run the runtime and app" [index]="0" mounted="npm run runtime" />
        <ui-doc-snippet [page]="page" heading="Run the runtime and app" [index]="1" mounted="npm start" />
      </ui-panel>

      <ui-callout title="Verify the runtime before blaming the frontend">
        The page's troubleshooting list says
        <code>http://localhost:8450/api/copilotkit/info</code> should return agent information. The
        Introduction route probes exactly that.
      </ui-callout>
    </div>
  `,
})
export default class QuickstartPage {
  protected readonly page = PAGE;
}
