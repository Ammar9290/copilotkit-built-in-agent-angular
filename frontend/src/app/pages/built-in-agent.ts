/** Doc routes for the sidebar's Built-in Agent group. */
import { Component } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { DocSnippetView } from '../components/doc-snippet';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';


@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/server-tools" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and ask <em>What is the weather in Paris?</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the agent calls <code>getWeather</code> and replies that it is 72
          degrees and sunny — the page's own check. <strong>Fail:</strong> a tool call and no reply
          (<code>maxSteps</code> not applied), or no tool call at all.
        </p>
      </ui-try-it>

      <ui-panel heading="Defining a tool — mounted as server-tools">
        <ui-source path="agents/server-tools.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__server-tools" heading="Multiple tools"
          reason="Calls search() and db.tickets.create(), which the page never defines." />
        <ui-doc-snippet page="angular__server-tools" heading="Complex Zod schemas"
          reason="Calls searchFlights(), which the page never defines." />
        <ui-doc-snippet page="angular__server-tools" heading="Error handling"
          reason="Calls db.users.findByEmail(); db is never defined." />
        <ui-doc-snippet page="angular__server-tools" heading="Multi-step tool calling"
          reason="Uses searchDocs, createTicket, and getUser from the three sections above, so it inherits their gaps." />
      </ui-panel>
    </div>
  `,
})
export class ServerToolsPage {}

@Component({
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/mcp-servers" />
    <div class="space-y-6">
      <ui-try-it>
        <p>
          Start <code>../mcp-server</code> (<code>npm run dev</code> does). Open the demo, pick a
          configuration, and send its prompt.
        </p>
        <p class="mt-2">
          <strong>Expected for every configuration, as published:</strong> the model calls the MCP
          tool, the tool result arrives, and the run ends with no answer — no snippet sets
          <code>maxSteps</code>, so it stays at 1. <strong>Tool name collisions:</strong> the tool
          list names <code>staging_search</code> and <code>production_search</code>, as the page says.
          <strong>Multiple servers:</strong> <code>mcp1_search</code>, <code>mcp2_search</code>,
          <code>mcp3_search</code> — every stand-in server exposes <code>search</code>.
          <strong>MCP server down:</strong> the page says an unreachable <code>mcpServers</code> entry
          is skipped with a <code>[CopilotKit] MCP server ... failed to connect</code> log line and the
          run continues without its tools.
        </p>
      </ui-try-it>

      <ui-panel heading="Mounted snippets">
        <p class="mb-3 text-sm">
          Every placeholder host becomes a path on the local MCP server; nothing else changes.
          “Tool caching” reuses the <code>transport</code> declared in the snippet above it on the
          page.
        </p>
        <ui-source path="agents/mcp-servers.ts" />
        <ui-source path="../mcp-server/server.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__mcp-servers" heading="Dynamic authentication"
          reason="isTokenExpired, currentClient, makeTransport, and getFreshToken are never defined." />
        <ui-doc-snippet page="angular__mcp-servers" heading="Combining with mcpServers"
          reason="persistentClient is never defined." />
      </ui-panel>

      <ui-callout title="Type-checks as published?" tone="warn">
        No. <code>mcpClients: [client]</code> (User-managed MCP clients) and
        <code>mcpClients: [provider]</code> (Tool caching) fail to type-check:
        <code>@ai-sdk/mcp</code>'s <code>MCPClient</code> tool set is not assignable to the runtime's
        <code>MCPClientProvider</code>. They still run.
      </ui-callout>
    </div>
  `,
})
export class McpServersPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/model-selection" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo, pick a provider, and ask <em>Which model are you?</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> a reply from that provider. <strong>Missing key:</strong> the run ends
          in <code>RUN_ERROR</code> and the provider error is in the runtime log.
          <strong>OpenRouter without its key:</strong> <code>createOpenAI</code> falls back to
          <code>OPENAI_API_KEY</code> and sends it to openrouter.ai — verified from OpenRouter's own
          rejection message.
        </p>
      </ui-try-it>

      <ui-panel heading="Mounted snippets">
        <ui-source path="agents/model-selection.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__model-selection" heading="Custom Models (AI SDK)" [index]="1"
          reason='openai("my-fine-tuned-model") names a placeholder model.' />
        <ui-doc-snippet page="angular__model-selection" heading="Custom Models (AI SDK)" [index]="2"
          reason='resourceName "my-resource" and deployment "my-deployment" are placeholders; @ai-sdk/azure is not installed.' />
        <ui-doc-snippet page="angular__model-selection" heading="OpenAI-compatible providers: use \`provider.chat(model)\`"
          reason="https://api.example-provider.com/v1 is a placeholder host." />
      </ui-panel>
    </div>
  `,
})
export class ModelSelectionPage {}

@Component({
  imports: [RouteHeader, Panel, TryIt, SourceCode, DocSnippetView],
  template: `
    <app-route-header path="/advanced-configuration" />
    <div class="space-y-6">
      <ui-try-it>
        <p>Open the demo and run each configuration's prompt.</p>
        <ul class="mt-2 list-disc space-y-1 pl-5">
          <li><strong>System prompt:</strong> the answer mentions Acme Corp.</li>
          <li>
            <strong>Generation parameters:</strong> a normal reply. The page says unsupported
            parameters “are ignored” and names <code>topK</code>; on <code>gpt-6-luna</code> the runtime
            log shows seven dropped — <code>temperature</code>, <code>topP</code>, <code>topK</code>,
            <code>presencePenalty</code>, <code>frequencyPenalty</code>, <code>stopSequences</code>,
            <code>seed</code>.
          </li>
          <li>
            <strong>Overridable properties:</strong> the harness sends the page's
            <code>properties</code> (<code>model: "anthropic:claude-sonnet-4-6"</code>), so the run
            uses Anthropic and needs <code>ANTHROPIC_API_KEY</code>.
          </li>
          <li>
            <strong>URL attachments:</strong> applies only to an image or file attached by URL. A URL
            typed into the message is plain text and is not downloaded. For an attachment on a host
            outside <code>allowedHosts</code>, the page says the server logs the refusal with a
            <code>[BuiltInAgent]</code> prefix.
          </li>
        </ul>
      </ui-try-it>

      <ui-panel heading="Mounted snippets">
        <ui-source path="agents/advanced-configuration.ts" />
      </ui-panel>

      <ui-panel heading="Quoted, not mounted">
        <ui-doc-snippet page="angular__advanced-configuration" heading="Multi-step tool calling"
          reason="tools: [searchDocs, createTicket] — neither is defined on this page." />
        <ui-doc-snippet page="angular__advanced-configuration" heading="Overridable properties" [index]="1"
          reason="React (CopilotKitProvider) on the Angular page. The harness sends the same properties with CopilotKit.updateRuntime." />
        <ui-doc-snippet page="angular__advanced-configuration" heading="URL attachments" [index]="1"
          reason="A factory: fragment with streamText({ // ... }), not a statement." />
      </ui-panel>
    </div>
  `,
})
export class AdvancedConfigurationPage {}
