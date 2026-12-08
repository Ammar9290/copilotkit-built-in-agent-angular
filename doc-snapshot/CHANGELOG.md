# Doc drift changelog

What the CopilotKit docs changed under this repo, written by the sync on
`/doc-sync`. Only pages that actually moved are recorded — a sync that finds
everything unchanged writes nothing here at all.

## 2026-12-08 (Components and surfaces sub-pages)

- https://docs.copilotkit.ai/generative-ui/components/surfaces: NEW new (+426 / -0)
- https://docs.copilotkit.ai/generative-ui/components/catalogs: NEW new (+564 / -0)
- https://docs.copilotkit.ai/generative-ui/components/standard-catalog: NEW new (+234 / -0)
- https://docs.copilotkit.ai/generative-ui/components/state-and-actions: NEW new (+565 / -0)
- https://docs.copilotkit.ai/generative-ui/components/theming: NEW new (+202 / -0)
- https://docs.copilotkit.ai/generative-ui/components/transports: NEW new (+140 / -0)
- https://docs.copilotkit.ai/generative-ui/components/markdown-mode: NEW new (+187 / -0)
- https://docs.copilotkit.ai/generative-ui/components/from-a2ui: NEW new (+277 / -0)

## 2026-12-08 (https://docs.copilotkit.ai/generative-ui/components)

- https://docs.copilotkit.ai/generative-ui/components: NEW new (+793 / -0)

## 2026-12-07

- https://docs.copilotkit.ai/human-in-the-loop/governed-actions: LOW prose (+1 / -1)

## 2026-12-02

- sidebar: baseline saved (38 pages)

Holds the 3 most recent dated entries. When a change lands on a fourth
date, the oldest entry is dropped. Entries are counted, not aged, so a gap of
weeks between changes does not expire anything.

## 2026-11-19

### 18:34 UTC — 1 page, highest severity none

**Info — Sub-agents**

`/angular/built-in-agent/multi-agent/subagents` · route `/multi-agent/subagents`

Now tracked for the first time.

---

## 2026-08-18

### 06:36 UTC — 1 page, highest severity high

**High — Human-in-the-loop and interrupts** · _local snapshot edit, not an upstream change_

`/angular/guides/human-in-the-loop` · route `/human-in-the-loop` · under “Register a decision tool”

4 code lines, 3 prose lines changed.

````diff
+ The renderer receives a `toolCall` signal. Call `respond(result)` once the user
+ has made a choice.
+ 
+ type ApprovalArgs = {
+ action: string;
+ reason: string;
+ };
````
