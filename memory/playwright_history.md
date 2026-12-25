# Playwright Script Generator: Long-Term Memory

Used by `.claude/skills/playwright-script-generator/SKILL.md`.
The assistant reads this file before writing scripts and appends one entry after each run.
The "Lessons" lines are fixes that worked, so the same mistake is not made twice.
(The locators themselves are cached per site in `playwright/<site>/locators.json`.)

Entry format:

```markdown
## <YYYY-MM-DD HH:MM> · <site> · <csv name>
- Cases: <IDs> · Specs: <files> · Result: <x>/<y> passed
- Lessons: <fixes that worked, or "none">
```

---

## 2026-12-25 19:17 · saucedemo · test_cases_20261225_185732.csv
- Cases: TC-AUTH-001 · Specs: auth.spec.ts · Result: 1/1 passed
- Lessons: Products title is a `<span data-test="title">` with no role, so use `[data-test="title"]`; explore logged-in pages with the session saved by auth.setup.ts, never by typing the password
