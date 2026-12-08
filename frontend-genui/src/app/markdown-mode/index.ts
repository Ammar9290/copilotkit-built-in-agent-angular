// ADDED (harness): the Markdown mode sub-page and its variants (each its own root app; src/main.ts).
import { ChatShell, type Subpage } from "../../subpages/harness";

export const markdownModePage: Subpage = {
  id: "markdown-mode",
  title: "Markdown mode",
  variants: [
    { id: "chat", label: "Turn it on", note: "transport: \"markdown\": the agent writes ```a2ui blocks in its reply; the chat renders each as a surface.", load: () => import("./app.config").then((m) => ({ config: m.appConfig, root: ChatShell })) },
    { id: "target", label: "Page target", note: "A block with target=featured renders in <copilot-generative-ui-surface id=\"featured\"> on the page.", load: async () => { const [c, d] = await Promise.all([import("./app.config"), import("./demos")]); return { config: c.appConfig, root: d.TargetDemo }; } },
    { id: "own-prompt", label: "sendContext: false", note: "Build your own prompt: no context entries are sent; the built-in agent then gets no catalog or guide.", load: () => import("./own-prompt.config").then((m) => ({ config: m.ownPromptConfig, root: ChatShell })) },
  ],
};
