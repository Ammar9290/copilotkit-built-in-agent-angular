/**
 * Server Tools — the page's runnable snippet.
 * https://docs.copilotkit.ai/angular/server-tools
 *
 * "Defining a tool" is verbatim below. The wrapping function exists so
 * `server.ts` can register it under its own key — the page shows only
 * `const builtInAgent = new BuiltInAgent({...})` and no runtime registration.
 *
 * Not mounted, because they call identifiers the page never defines (the route
 * page quotes them from the doc snapshot):
 * - "Multiple tools": `search`, `db`
 * - "Complex Zod schemas": `searchFlights`
 * - "Error handling": `db`
 * - "Multi-step tool calling": `searchDocs`, `createTicket`, `getUser` from the
 *   sections above, so it inherits their gaps
 */
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

// server-tools : "Defining a tool" start
export function definingATool() {
  const getWeather = defineTool({
    name: "getWeather",
    description: "Get the current weather for a location",
    parameters: z.object({
      location: z.string().describe("The location's name"),
    }),
    execute: async ({ location }) => {
      // Your implementation here
      return { temperature: 72, condition: "sunny", location };
    },
  });

  const builtInAgent = new BuiltInAgent({
    model: "openai:gpt-6-luna",
    tools: [getWeather],
    maxSteps: 2                   //Important for tool calls
  });

  return builtInAgent;
}
// server-tools : "Defining a tool" end
