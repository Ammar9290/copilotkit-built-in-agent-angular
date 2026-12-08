// ADDED (harness): the Transports sub-page and its variants (each its own root app; src/main.ts).
import { ChatShell, type Subpage } from "../../subpages/harness";

export const transportsPage: Subpage = {
  id: "transports",
  title: "Transports",
  variants: [
    { id: "tool", label: "Tool (default)", note: "The agent calls render_ui; the runtime checks each operation while it streams.", load: () => import("./configs").then((m) => ({ config: m.toolConfig, root: ChatShell })) },
    { id: "markdown", label: "Markdown", note: "No render_ui tool: the agent writes ```a2ui blocks in its reply and the chat renders them.", load: () => import("./configs").then((m) => ({ config: m.markdownConfig, root: ChatShell })) },
    { id: "agent-ids", label: 'agentIds: ["shop"]', note: "Only agent 'shop' gets generative UI. This chat talks to 'default', so it gets no catalog, guide or render_ui.", load: () => import("./configs").then((m) => ({ config: m.agentIdsConfig, root: ChatShell })) },
    { id: "runtime-true", label: "Runtime generativeUI: true", note: "Same tool-transport provider, against a runtime that adds render_ui to every run (/api/copilotkit-transports).", load: () => import("./configs").then((m) => ({ config: m.runtimeTrueConfig, root: ChatShell })) },
  ],
};
