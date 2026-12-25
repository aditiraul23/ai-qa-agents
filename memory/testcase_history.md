# Test Case Generator: Long-Term Memory

Used by the Claude-only skill (`.claude/skills/test-case-generator/SKILL.md`).
The assistant reads this file before generating and appends one entry after each approved run.

Entry format:

```markdown
## <YYYY-MM-DD HH:MM> · <requirement file name>
- Cases: <n> (High <a>, Medium <b>, Low <c>)
- Areas covered: <short comma list>
- User feedback: <what they asked to change, or "approved as is">
```

---

## 2026-12-25 18:57 · saucedemo_checkout.txt
- Cases: 12 (High 9, Medium 3, Low 0)
- Areas covered: login, login errors, protected page, cart add/remove, price sort, checkout validation, checkout totals and complete, logout
- User feedback: approved as is
