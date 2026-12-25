# QA Agents (Markdown-only)

Instructions for AI coding agents (Cursor, and others that read `AGENTS.md`).
Claude Code reads `CLAUDE.md`, which says the same thing.

This project has two QA agents written as Markdown instructions. They work for any website;
Swag Labs (https://www.saucedemo.com) is the worked example. You do every step yourself by
following the skill files below. Read the whole skill file before starting.

| When the user asks to... | Read and follow |
|---|---|
| generate test cases for a requirement | `.claude/skills/test-case-generator/SKILL.md` |
| generate / automate Playwright scripts for test cases | `.claude/skills/playwright-script-generator/SKILL.md` |

In Cursor the same two are also slash commands: `/test-case-generator` and
`/playwright-script-generator` (`.cursor/commands/`).

## Rules for both
- Keep replies short: show only results and the questions. Don't narrate what you read or how
  you worked.
- Follow the skill's steps in order. Always stop and ask where a step says so: approving the
  test cases, which cases to script, how to group the spec files. Never assume the answers.
- Save work as soon as it's done (locators after each page, each spec file when written), so a
  stopped session loses nothing.
- Never weaken or delete an assertion to make a test pass. Mark real app differences with
  `// POSSIBLE APP BUG:`.
- Don't edit `knowledge_base/` or `requirements/` unless the user asks.
- **Secrets:** passwords live only in `.env`. Never read `.env`, never type a password into the
  browser, never print one. Logging in is done by each site's `tests/auth.setup.ts`; you only
  run it. Test cases say "the valid password"; scripts use `password()` from the site's
  `test-data.ts`.

## Project facts
- Browser tools: the `playwright` MCP server (`.cursor/mcp.json` in Cursor, `.mcp.json` in
  Claude Code). Tool names start with `browser_`. It opens with the session in
  `playwright/.auth/mcp-session.json` (saved by the last setup).
- One folder per site: `playwright/<site>/` with `site.json`, `test-data.ts`, `locators.json`
  (cache), `pages/`, `tests/`, `runs/`. `playwright.config.ts` finds the sites itself.
- Run tests: `npx playwright test --project=<site>` or with spec file paths (add `--headed` to
  watch). Login setup runs first automatically. Runs on installed Chrome.
- Long-term memory: `memory/*.md`. Test cases: `outputs/`.
