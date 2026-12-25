# QA Agents in Markdown: Test Cases + Playwright Scripts

Two QA agents built **only from Markdown instructions**: no Python, no LangChain, no API key.
You open this folder in **Claude Code** or **Cursor**, and the AI assistant does the work by
following the instructions step by step.

1. **Test Case Generator**: requirement → reviewed test cases (CSV + JSON)
2. **Playwright Script Generator**: test cases → TypeScript Playwright suite (Page Object Model)
   that is run and self-healed against the live site

Works for **any website**. Worked example: [Swag Labs (saucedemo.com)](https://www.saucedemo.com):
login, cart, sorting, checkout and logout.

It is the companion to my Python project **`agentic`**, which builds the same two agents from
scratch with LangGraph, LangChain, ChromaDB and LLM API calls. Same steps, two ways of building.

## How it works

```
requirements/saucedemo_checkout.txt
        │
        ▼  Agent 1: test-case-generator
  read requirement → read knowledge base (RAG) → recall memory → write cases
  → validate & retry → YOU APPROVE → save outputs/test_cases_<time>.csv → update memory
        │
        ▼  Agent 2: playwright-script-generator
  load CSV → new site? set up its folder + login (YOU ADD the password to .env, once)
  → YOU PICK the cases → YOU PICK the spec grouping → read guidelines (RAG)
  → locators: reuse cache, explore the live site with Playwright MCP only for what's missing
  → write one spec at a time (saved right away) → npx playwright test
  → fix failures (max 2 attempts) → report + memory
```

## Markdown version vs Python version

| | This project (Markdown) | `agentic` (Python) |
|---|---|---|
| What I built | Instructions for an existing agent (Claude Code / Cursor) | The agent itself |
| The AI | The assistant's own model | Any LLM over its API (Groq, OpenAI, Claude, Gemini) |
| Workflow | Numbered steps in `SKILL.md` | LangGraph nodes and edges |
| RAG | The assistant reads `knowledge_base/` | ChromaDB vector search |
| Short-term memory | The chat itself | LangGraph state |
| Long-term memory | `memory/*.md` files | ChromaDB memory collection |
| Locator cache | `playwright/<site>/locators.json` | `playwright_output/locators.json` |
| Browser | Playwright MCP (`.mcp.json`) | Playwright MCP through `langchain-mcp-adapters` |
| Human in the loop | The assistant asks in chat | `input()` prompts in the terminal |
| Validation | Rules the assistant checks itself | Code checks and retries |
| Runs without a person | No | Yes (scripts, CI) |

**When to use which:** the Markdown version is fastest to build and change (edit a text file).
The Python version gives full control: any model, exact retry logic, runs in CI.

## Setup (once)

Needs [Node.js](https://nodejs.org) and Google Chrome.

```powershell
npm install
```

That installs `@playwright/test` (runs the tests) and `@playwright/mcp` (browser tools for
the assistant). Tests run on your installed Chrome, so there is no browser download.

Then create your local secrets file and set `SAUCEDEMO_PASSWORD` (the demo password is shown
on the saucedemo.com login page). `.env` is git-ignored, so it never reaches GitHub.

```powershell
Copy-Item .env.example .env
```

## How to run

### Claude Code
1. Open this folder in Claude Code and approve the `playwright` MCP server when asked.
2. Type `/test-case-generator`, review the preview and approve.
3. Say yes when it offers scripts, or type `/playwright-script-generator`.
   Answer its two questions: which cases (`all` or IDs) and how to group the specs.

> `.mcp.json` uses `cmd /c npx` for Windows. On macOS/Linux, change it to `"command": "npx"`
> and drop `"/c", "npx"` from `args`.

### Another website
Put its requirement in `requirements/` (with the site's URL), optionally add
`knowledge_base/<site>_app_guide.md` (test users, pages, exact messages), and run the two
commands. On the first run Agent 2 creates `playwright/<site>/`, writes the login setup and
asks you to add `<SITE>_PASSWORD` to `.env`. That is the only thing you type.

### Cursor
1. Open this folder in Cursor and enable the `playwright` MCP server (Settings > MCP).
2. In Agent chat type `/test-case-generator`, review and approve, then
   `/playwright-script-generator` (or just ask in plain words: "generate test cases for
   saucedemo_checkout", "generate Playwright scripts for the test cases").
   `.cursor/commands/`, `.cursor/rules/qa-agents.mdc` and `AGENTS.md` all point Cursor to the
   same `SKILL.md` files, so both tools follow one set of instructions.

### Run the generated suite yourself
Login setup runs first automatically.
```powershell
npx playwright test --project=saucedemo
```
```powershell
npx playwright test --project=saucedemo --headed
```
```powershell
npx playwright show-report
```

## Folder layout

```
.claude/skills/test-case-generator/SKILL.md          Agent 1 instructions (single source)
.claude/skills/playwright-script-generator/SKILL.md  Agent 2 instructions (single source)
CLAUDE.md                                            project rules for Claude Code
AGENTS.md                                            project rules for Cursor (and other agents)
.cursor/commands/*.md                                Cursor slash commands -> the SKILL.md files
.cursor/rules/qa-agents.mdc                          Cursor rule -> the SKILL.md files
.mcp.json, .cursor/mcp.json                          Playwright MCP server (browser tools)
requirements/                                        input requirements
knowledge_base/                                      guidelines + app guide (RAG source)
memory/testcase_history.md                           Agent 1 long-term memory
memory/playwright_history.md                         Agent 2 long-term memory (lessons from fixes)
outputs/                                             generated test cases (CSV + JSON)
playwright/<site>/site.json                          site settings: base URL, login, password variable
playwright/<site>/test-data.ts                       test users and form data; password from .env
playwright/<site>/locators.json                      locator cache (grows, never refetched)
playwright/<site>/pages/, tests/                     page objects, specs, auth.setup.ts (login)
playwright/<site>/runs/<time>/report.md              run reports
playwright/.auth/                                    saved login sessions (git-ignored)
.env.example                                         template for .env (secrets, git-ignored)
playwright.config.ts, package.json                   Playwright setup (finds every site folder)
```

## Design choices (and why)

- **Real locators first, then scripts.** The agent clicks through the live site and records
  the locators Playwright actually used, so scripts are right the first time. Writing
  placeholder scripts and fixing them later would cost a fix cycle per wrong guess.
- **Locator cache.** Every locator found is saved to `playwright/<site>/locators.json` straight
  away, even if the run stops. The next run reuses it and only explores what's missing.
- **Any website, one folder each.** `playwright.config.ts` turns every `playwright/<site>/`
  folder into a Playwright project. Adding a site means adding a folder; the agent does that.
- **One spec file at a time, saved right away.** Small steps fit any model's limits, and a
  stopped run picks up where it left off (finished specs are reused).
- **Human in the loop at every decision**: approve the test cases, pick the cases to script,
  pick the spec grouping.
- **Self-healing with guard rails.** At most 2 fix attempts; fixes may change locators, waits
  and syntax, but never weaken an assertion. Real app differences are marked
  `// POSSIBLE APP BUG` instead of hidden.
- **Only this run's specs are run**, so old files never break a new run.
- **No secrets in test cases or code.** Test cases say "Enter the valid password"; scripts call
  `password()` from the site's `test-data.ts`, which reads `<SITE>_PASSWORD` from `.env`
  (git-ignored). All test data lives in one file, so specs have no hard-coded values.
- **The AI never handles the password.** Each site has an `auth.setup.ts` (a Playwright setup
  project) that logs in from `.env` and saves the session. Tests depend on it, so it runs
  before every test run and the session is always fresh. Playwright MCP opens with the same
  saved session, so the agent explores pages behind login without ever seeing the password.
