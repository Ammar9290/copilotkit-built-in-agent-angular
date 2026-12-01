/**
 * MCP Servers — the page's runnable snippets.
 * https://docs.copilotkit.ai/angular/mcp-servers
 *
 * Each snippet's body is verbatim inside a function, so `server.ts` can
 * register it under its own key; the page shows no runtime registration.
 *
 * The one change to every snippet is the URL. The page points at placeholder
 * hosts (`https://my-mcp-server.example.com/sse`, …); here each one is the same
 * path on the harness's own MCP server (`../mcp-server`), with the
 * placeholder's subdomain as the first path segment, so the mapping stays
 * readable: `https://search-mcp.example.com/sse` → `${MCP}/search-mcp/sse`.
 *
 * Nothing else is changed. In particular no snippet sets `maxSteps`, so each
 * agent keeps the default of 1 and a run ends as soon as the model calls an MCP
 * tool — the tool result arrives, but no answer follows. That is the page as
 * published (the Server Tools page sets `maxSteps: 2` and calls it "Important
 * for tool calls"; this page never mentions it).
 *
 * Not mounted, because they use identifiers the page never defines:
 * - "Dynamic authentication": `isTokenExpired`, `currentClient`,
 *   `makeTransport`, `getFreshToken`
 * - "Combining with mcpServers": `persistentClient`
 */
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { createMCPClient } from "@ai-sdk/mcp";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { z } from "zod";

/** Base URL of `../mcp-server`. Replaces the page's placeholder hosts. */
const MCP = process.env["MCP_SERVER_URL"] ?? "http://localhost:8460"; // CHANGED: harness port (doc: 8300), QA-RULES §4

// mcp-servers : "SSE transport" start
export function sseTransport() {
  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpServers: [
      {
        type: "sse", // [!code highlight]
        url: `${MCP}/my-mcp-server/sse`,
      },
    ],
  });

  return builtInAgent;
}
// mcp-servers : "SSE transport" end

// mcp-servers : "Authentication headers" start
export function authenticationHeaders() {
  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpServers: [
      {
        type: "sse",
        url: `${MCP}/my-mcp-server/sse`,
        headers: { // [!code highlight:3]
          Authorization: `Bearer ${process.env.MCP_API_KEY}`,
        },
      },
    ],
  });

  return builtInAgent;
}
// mcp-servers : "Authentication headers" end

// mcp-servers : "HTTP transport" start
export function httpTransport() {
  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpServers: [
      {
        type: "http", // [!code highlight]
        url: `${MCP}/my-mcp-server/mcp`,
      },
    ],
  });

  return builtInAgent;
}
// mcp-servers : "HTTP transport" end

// mcp-servers : "Multiple servers" start
export function multipleServers() {
  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpServers: [
      {
        type: "sse",
        url: `${MCP}/search-mcp/sse`,
      },
      {
        type: "sse",
        url: `${MCP}/db-mcp/sse`,
        headers: { Authorization: `Bearer ${process.env.DB_MCP_KEY}` },
      },
      {
        type: "http",
        url: `${MCP}/analytics-mcp/mcp`,
      },
    ],
  });

  return builtInAgent;
}
// mcp-servers : "Multiple servers" end

// mcp-servers : "Tool name collisions" start
export function toolNameCollisions() {
  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpServers: [
      { type: "http", url: `${MCP}/staging/mcp`, name: "staging" }, // [!code highlight]
      { type: "http", url: `${MCP}/prod/mcp`, name: "production" }, // [!code highlight]
    ],
  });
  // Both servers expose `search`, so the model sees `staging_search` and `production_search`.

  return builtInAgent;
}
// mcp-servers : "Tool name collisions" end

// mcp-servers : "Combining with server tools" start
export function combiningWithServerTools() {
  const customTool = defineTool({
    name: "getUser",
    description: "Get the current user",
    parameters: z.object({}),
    execute: async () => {
      return { name: "Jane", role: "Admin" };
    },
  });

  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    tools: [customTool], // Your custom tools
    mcpServers: [        // Plus tools from MCP servers
      { type: "sse", url: `${MCP}/search-mcp/sse` },
    ],
  });

  return builtInAgent;
}
// mcp-servers : "Combining with server tools" end

/**
 * "User-managed MCP clients" uses top-level `await`. At module scope that would
 * make importing this file wait on the MCP server, and take the whole runtime
 * down when it is not running. The body runs inside an async function instead;
 * `server.ts` awaits it lazily, so only this agent depends on the MCP server.
 */
// mcp-servers : "User-managed MCP clients" start
export async function userManagedMcpClients() {
  // Create a persistent client at startup
  const transport = new StreamableHTTPClientTransport(
    new URL(`${MCP}/my-mcp-server/mcp`),
  );
  const client = await createMCPClient({ transport });

  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpClients: [client], // [!code highlight]
  });

  return builtInAgent;
}
// mcp-servers : "User-managed MCP clients" end

/**
 * "Tool caching" starts with `createMCPClient({ transport })`, where
 * `transport` is the one declared in the "User-managed MCP clients" snippet
 * just above it on the page. That declaration is repeated here (marked FROM
 * PREVIOUS SNIPPET); the rest is verbatim.
 */
// mcp-servers : "Tool caching" start
export async function toolCaching() {
  // FROM PREVIOUS SNIPPET ("User-managed MCP clients")
  const transport = new StreamableHTTPClientTransport(
    new URL(`${MCP}/my-mcp-server/mcp`),
  );

  const client = await createMCPClient({ transport });

  let cachedTools: Awaited<ReturnType<typeof client.tools>> | null = null;
  const warmupPromise = client.tools().then(tools => { cachedTools = tools; });

  const provider = {
    async tools() {
      if (cachedTools) return cachedTools;
      await warmupPromise;
      return cachedTools!;
    },
  };

  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    mcpClients: [provider], // [!code highlight]
  });

  return builtInAgent;
}
// mcp-servers : "Tool caching" end
