/**
 * Tool Call Rendering — the two registrations, verbatim.
 * https://docs.copilotkit.ai/angular/generative-ui/tool-rendering
 *
 * The page shows `registerFrontendTool({...})` and `registerRenderToolCall({...})`
 * bare. SELF-DEFINED: each runs in its own component's constructor (the
 * injection context they need), with the chat it shows up in, so only one
 * `getWeather` registration exists at a time — the page says a server tool
 * wins any name collision with a frontend tool.
 *
 * - Browser tool: the `default` agent, with the page's handler. That handler
 *   fetches `/api/weather`, which neither the page nor this app defines, so
 *   the dev server answers 302 → / and fetch follows it: the tool result is
 *   this app's own index.html.
 * - Server tool: the `weather` agent, which is Server Tools' "Defining a
 *   tool" agent. Its `getWeather` takes `location`, not the `city` this
 *   renderer's schema reads, so the card has no city to show.
 */
import { Component } from "@angular/core";
import {
  CopilotChat,
  registerFrontendTool,
  registerRenderToolCall,
} from "@copilotkit/angular";
import { z } from "zod";

import { WeatherCardComponent } from "./weather-card.component";

@Component({
  selector: "app-browser-weather-tool",
  imports: [CopilotChat],
  host: { class: "block h-full" },
  template: `<copilot-chat />`,
})
export class BrowserWeatherToolComponent {
  constructor() {
    registerFrontendTool({
      name: "getWeather",
      description: "Get the current weather for a city",
      parameters: z.object({ city: z.string() }),
      component: WeatherCardComponent,
      handler: async ({ city }, { signal }) => {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`, {
          signal,
        });
        return response.text();
      },
    });
  }
}

@Component({
  selector: "app-server-weather-render",
  imports: [CopilotChat],
  host: { class: "block h-full" },
  template: `<copilot-chat agentId="weather" />`,
})
export class ServerWeatherRenderComponent {
  constructor() {
    registerRenderToolCall({
      name: "getWeather",
      args: z.object({ city: z.string() }),
      component: WeatherCardComponent,
    });
  }
}
