/**
 * Voice — "Accept voice input", verbatim.
 * https://docs.copilotkit.ai/angular/voice
 *
 * "No component option is required to display the microphone", so the chat is
 * a plain `copilot-chat`; the mic shows only when the runtime reports
 * `audioFileTranscriptionEnabled: true` on `/info`. The page's
 * `registerRenderToolCall` block runs in this component's injection context, as
 * the page says, with the Tool Call Rendering page's `WeatherCardComponent`.
 */
import { Component, DestroyRef, inject } from "@angular/core";
import { CopilotChat, CopilotKit, registerRenderToolCall } from "@copilotkit/angular"; // ADDED: the snippet has no imports
import { z } from "zod"; // ADDED: the snippet has no imports

import { WeatherCardComponent } from "../generative-ui/weather-card.component"; // ADDED: "the renderer from Render a tool result"

@Component({
  selector: "app-voice-chat",
  imports: [CopilotChat],
  host: { class: "block h-full" },
  template: `<copilot-chat />`,
})
export class VoiceChatComponent {
  constructor() {
    // CHANGED: "Point runtimeUrl in provideCopilotKit at the runtime route that has the transcription
    // service": the generic /voice page's /api/copilotkit-voice route, served by frontend/server.ts
    // (harness port 8450, doc: 8200). The root provider is shared, so it is switched here and back on close.
    const copilotKit = inject(CopilotKit);
    const previous = copilotKit.runtimeUrl();
    copilotKit.updateRuntime({ runtimeUrl: "http://localhost:8450/api/copilotkit-voice" });
    inject(DestroyRef).onDestroy(() => copilotKit.updateRuntime({ runtimeUrl: previous }));

    registerRenderToolCall({
      name: "getWeather",
      args: z.object({ city: z.string() }),
      component: WeatherCardComponent,
    });
  }
}
