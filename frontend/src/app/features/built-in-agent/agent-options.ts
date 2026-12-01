/**
 * The agent configurations each Built-in Agent and Backend demo can bind to.
 * Every `id` is an agent key, and every `runtimeUrl` a runtime, that
 * `server.ts` registers from a verbatim snippet in `agents/` or `backend/`.
 */
import type { AgentOption } from './agent-picker-chat.component';

/** `/api/copilotkit-builtin` — the Built-in Agent pages and factory mode. */
export const BUILT_IN = 'http://localhost:8450/api/copilotkit-builtin'; // CHANGED: harness port (doc: 8200), QA-RULES §4
/** One runtime per Backend-page snippet that constructs its own (see server.ts). */
export const SNIPPET_RUNTIME = {
  setup: 'http://localhost:8452/api/copilotkit', // CHANGED: harness port (doc: 8210), QA-RULES §4
  defaultAgent: 'http://localhost:8453/api/copilotkit', // CHANGED: harness port (doc: 8211), QA-RULES §4
  echo: 'http://localhost:8454/api/copilotkit', // CHANGED: harness port (doc: 8212), QA-RULES §4
  runnerExplicit: 'http://localhost:8455/api/copilotkit', // CHANGED: harness port (doc: 8213), QA-RULES §4
  runnerBounded: 'http://localhost:8456/api/copilotkit', // CHANGED: harness port (doc: 8214), QA-RULES §4
  runnerSqlite: 'http://localhost:8457/api/copilotkit', // CHANGED: harness port (doc: 8215), QA-RULES §4
  runnerSupersede: 'http://localhost:8458/api/copilotkit', // CHANGED: harness port (doc: 8216), QA-RULES §4
  runnerCustom: 'http://localhost:8459/api/copilotkit', // CHANGED: harness port (doc: 8217), QA-RULES §4
  singleRoute: 'http://localhost:8451/api/copilotkit', // CHANGED: harness port (doc: 8201), QA-RULES §4
} as const;

const MAX_STEPS_1 =
  'the model calls the MCP tool and the run ends there — maxSteps is never set, so no answer follows the tool result.';

export const SERVER_TOOLS_AGENTS: AgentOption[] = [
  {
    id: 'server-tools',
    runtimeUrl: BUILT_IN,
    section: 'Defining a tool',
    prompt: 'What is the weather in Paris?',
  },
];

export const MCP_SERVERS_AGENTS: AgentOption[] = [
  { id: 'mcp-sse', runtimeUrl: BUILT_IN, section: 'SSE transport', prompt: 'Search for "angular".', expect: MAX_STEPS_1 },
  { id: 'mcp-sse-auth', runtimeUrl: BUILT_IN, section: 'Authentication headers', prompt: 'Search for "angular".', expect: MAX_STEPS_1 },
  { id: 'mcp-http', runtimeUrl: BUILT_IN, section: 'HTTP transport', prompt: 'Search for "angular".', expect: MAX_STEPS_1 },
  {
    id: 'mcp-multiple',
    runtimeUrl: BUILT_IN,
    section: 'Multiple servers',
    prompt: 'List the exact names of every tool you have.',
    expect: 'mcp1_search, mcp2_search, mcp3_search — all three stand-in servers expose search, so every copy gets the positional prefix.',
  },
  {
    id: 'mcp-collisions',
    runtimeUrl: BUILT_IN,
    section: 'Tool name collisions',
    prompt: 'List the exact names of every tool you have.',
  },
  {
    id: 'mcp-with-server-tools',
    runtimeUrl: BUILT_IN,
    section: 'Combining with server tools',
    prompt: 'Who is the current user?',
    expect: 'getUser runs and returns Jane / Admin, then the run ends with no answer (maxSteps 1).',
  },
  {
    id: 'mcp-clients',
    runtimeUrl: BUILT_IN,
    section: 'User-managed MCP clients',
    prompt: 'Search for "angular".',
    expect: `only registered while ../mcp-server is running; then ${MAX_STEPS_1}`,
  },
  {
    id: 'mcp-tool-caching',
    runtimeUrl: BUILT_IN,
    section: 'Tool caching',
    prompt: 'Search for "angular".',
    expect: `only registered while ../mcp-server is running; then ${MAX_STEPS_1}`,
  },
];

export const MODEL_SELECTION_AGENTS: AgentOption[] = [
  { id: 'model-openai', runtimeUrl: BUILT_IN, section: 'OpenAI', prompt: 'Which model are you?' },
  {
    id: 'model-anthropic',
    runtimeUrl: BUILT_IN,
    section: 'Anthropic',
    prompt: 'Which model are you?',
    expect: 'needs ANTHROPIC_API_KEY in the runtime environment; without it the chat shows no reply and the error is only in the runtime log.',
  },
  {
    id: 'model-google',
    runtimeUrl: BUILT_IN,
    section: 'Google',
    prompt: 'Which model are you?',
    expect: 'needs GOOGLE_API_KEY (verified to be read). When it is missing, the error names GOOGLE_GENERATIVE_AI_API_KEY instead.',
  },
  {
    id: 'model-minimax',
    runtimeUrl: BUILT_IN,
    section: 'MiniMax',
    prompt: 'Which model are you?',
    expect: 'needs MINIMAX_API_KEY.',
  },
  {
    id: 'model-api-key',
    runtimeUrl: BUILT_IN,
    section: 'OpenAI-compatible endpoints — apiKey',
    prompt: 'Say hello.',
    expect: 'reads MY_OPENAI_KEY. Unset, it falls back to OPENAI_API_KEY (verified), so a reply does not prove the key was used.',
  },
  {
    id: 'model-openrouter',
    runtimeUrl: BUILT_IN,
    section: 'OpenRouter, proxies, and bring-your-own LLM',
    prompt: 'Which model are you?',
    expect: 'needs OPENROUTER_API_KEY. Unset, createOpenAI falls back to OPENAI_API_KEY and sends your OpenAI key to openrouter.ai, which rejects it.',
  },
];

export const ADVANCED_CONFIGURATION_AGENTS: AgentOption[] = [
  { id: 'adv-tool-choice', runtimeUrl: BUILT_IN, section: 'Tool choice', prompt: 'Say hello.' },
  {
    id: 'adv-system-prompt',
    runtimeUrl: BUILT_IN,
    section: 'System prompt',
    prompt: 'Who do you work for?',
  },
  {
    id: 'adv-generation',
    runtimeUrl: BUILT_IN,
    section: 'Generation parameters',
    prompt: 'Write one sentence about Angular.',
    expect: 'a reply. On gpt-6-luna the runtime log shows the AI SDK dropping temperature, topP, topK, presencePenalty, frequencyPenalty, stopSequences, and seed — the page names only topK.',
  },
  {
    id: 'adv-openai-reasoning',
    runtimeUrl: BUILT_IN,
    section: 'Provider-specific options — OpenAI',
    prompt: 'How many r are in strawberry?',
  },
  {
    id: 'adv-anthropic-thinking',
    runtimeUrl: BUILT_IN,
    section: 'Provider-specific options — Anthropic',
    prompt: 'How many r are in strawberry?',
    expect: 'needs ANTHROPIC_API_KEY.',
  },
  {
    id: 'adv-overridable',
    runtimeUrl: BUILT_IN,
    section: 'Overridable properties',
    prompt: 'Which model are you?',
    // The page's React snippet: properties={{ model: "anthropic:claude-sonnet-4-6" }}
    properties: { model: 'anthropic:claude-sonnet-4-6' },
    expect: 'the frontend overrides model with Anthropic, so this needs ANTHROPIC_API_KEY.',
  },
  {
    id: 'adv-message-forwarding',
    runtimeUrl: BUILT_IN,
    section: 'Message forwarding',
    prompt: 'Say hello.',
  },
  {
    id: 'adv-url-download',
    runtimeUrl: BUILT_IN,
    section: 'URL attachments',
    prompt: 'Attach an image by URL, then ask what it shows.',
    expect: 'urlDownload applies only to an attachment given by URL. A URL typed into the message is plain text and is never downloaded.',
  },
];

const PROPS = { model: 'anthropic/claude-sonnet-4-6', temperature: 0.3 };

export const FACTORY_AGENTS: AgentOption[] = [
  { id: 'factory-aisdk', runtimeUrl: BUILT_IN, section: 'Quick Start — AI SDK', prompt: 'Say hello.' },
  {
    id: 'factory-tanstack',
    runtimeUrl: BUILT_IN,
    section: 'Quick Start — TanStack AI',
    prompt: 'Say hello.',
    expect: 'fails: RUN_ERROR "chat() needs a threadId" — @tanstack/ai 1.5.0 requires a threadId the sample never passes.',
  },
  {
    id: 'factory-custom',
    runtimeUrl: BUILT_IN,
    section: 'Quick Start — Custom',
    prompt: 'Say hello.',
    expect: 'fails: the factory fetches https://your-llm-api.com/chat, a placeholder host.',
  },
  {
    id: 'factory-tools-aisdk',
    runtimeUrl: BUILT_IN,
    section: 'With Tools — AI SDK',
    prompt: 'Say hello.',
  },
  {
    id: 'factory-tools-tanstack',
    runtimeUrl: BUILT_IN,
    section: 'With Tools — TanStack AI',
    prompt: 'What is the weather in Paris?',
    expect: 'fails: RUN_ERROR "chat() needs a threadId".',
  },
  {
    id: 'factory-tools-custom',
    runtimeUrl: BUILT_IN,
    section: 'With Tools — Custom',
    prompt: 'Anything at all.',
    expect: 'the factory ignores the input: a getWeather call for San Francisco, then "The weather in San Francisco is 72°F."',
  },
  {
    id: 'factory-reasoning-aisdk',
    runtimeUrl: BUILT_IN,
    section: 'With Reasoning — AI SDK',
    prompt: 'How many r are in strawberry?',
    expect: 'needs ANTHROPIC_API_KEY.',
  },
  {
    id: 'factory-reasoning-tanstack',
    runtimeUrl: BUILT_IN,
    section: 'With Reasoning — TanStack AI',
    prompt: 'How many r are in strawberry?',
    expect: 'needs ANTHROPIC_API_KEY.',
  },
  {
    id: 'factory-system-aisdk',
    runtimeUrl: BUILT_IN,
    section: 'With System Prompt, Context, and State — AI SDK',
    prompt: 'What are your instructions?',
  },
  {
    id: 'factory-system-tanstack',
    runtimeUrl: BUILT_IN,
    section: 'With System Prompt, Context, and State — TanStack AI',
    prompt: 'What are your instructions?',
    expect: 'fails: RUN_ERROR "chat() needs a threadId".',
  },
  {
    id: 'factory-props-aisdk',
    runtimeUrl: BUILT_IN,
    section: 'With forwardedProps — AI SDK',
    prompt: 'Say hello.',
    expect: 'a normal OpenAI reply: both branches of the sample\'s model check pick openai("gpt-6-luna"), so the forwarded model changes nothing.',
    // The page's Angular snippet: provideCopilotKit({ properties: {...} })
    properties: PROPS,
  },
  {
    id: 'factory-props-tanstack',
    runtimeUrl: BUILT_IN,
    section: 'With forwardedProps — TanStack AI',
    prompt: 'Say hello.',
    properties: PROPS,
    expect: 'model "anthropic/claude-sonnet-4-6" selects the Anthropic adapter, so this needs ANTHROPIC_API_KEY; with a key it would still reach chat() without a threadId.',
  },
];

export const COPILOT_RUNTIME_AGENTS: AgentOption[] = [
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.defaultAgent,
    section: 'The default agent',
    prompt: 'Say hello.',
  },
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.setup,
    section: 'Setting up the runtime',
    prompt: 'Say hello.',
    expect: 'the agents map is empty ("your agents go here"), so there is no default agent to chat with.',
  },
];

export const RUNTIME_ENDPOINTS_AGENTS: AgentOption[] = [
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.singleRoute,
    section: 'Single-route mode (Express)',
    prompt: 'Say hello.',
    expect:
      'the page says the Angular SDK negotiates the transport from the runtime info response. This runtime answers GET /info with 404 (only the POST {"method":"info"} envelope works), so this chat tests whether the client finds the envelope on its own.',
  },
];

export const CUSTOM_AG_UI_AGENTS: AgentOption[] = [
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.echo,
    section: 'Register it in the runtime — EchoAgent',
    prompt: 'hello',
    expect: 'You said: hello',
  },
];

export const AGENT_RUNNER_AGENTS: AgentOption[] = [
  { id: 'default', runtimeUrl: SNIPPET_RUNTIME.runnerExplicit, section: 'Choosing a runner', prompt: 'Say hello.' },
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.runnerBounded,
    section: 'Bounding in-memory history',
    prompt: 'Say hello.',
  },
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.runnerSqlite,
    section: 'SqliteAgentRunner',
    prompt: 'Say hello.',
    expect: 'fails to start: dbPath "./data/threads.db" names a directory the page never creates.',
  },
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.runnerSupersede,
    section: 'Handling a second run on a busy thread',
    prompt: 'Write a long story, then send a second message while it streams.',
  },
  {
    id: 'default',
    runtimeUrl: SNIPPET_RUNTIME.runnerCustom,
    section: 'Extending a runner — MyRunner',
    prompt: 'Say hello.',
  },
];
