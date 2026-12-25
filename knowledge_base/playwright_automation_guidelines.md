# Playwright Automation Guidelines

## Framework
- TypeScript + @playwright/test.
- Page Object Model: one class per page in `pages/`, tests in `tests/*.spec.ts`.
- Tests only use page object methods and properties, never raw locators.
- One `test()` per test case. The title starts with the test ID, for example `TC-SD-001: Valid login`.

## Locators (in this order of preference)
1. Role and accessible name: `page.getByRole('button', { name: 'Login' })`
2. Label or placeholder: `page.getByLabel('Username')`, `page.getByPlaceholder('Username')`
3. Exact visible text: `page.getByText('Thank you for your order!')`
4. Test ids, if the app has them: `page.getByTestId('...')` or `page.locator('[data-test="..."]')`
5. Avoid CSS classes and XPath. They break when styling changes.

Locators come from the site's locator map (`playwright/<site>/locators.json`), found on the live site.
Only write one by hand if an element is missing from the map, and mark it with
`// locator not verified`.

## Assertions
- Always use web-first assertions. They wait and retry automatically:
  - `await expect(page).toHaveURL(/inventory\.html/)`
  - `await expect(locator).toHaveText('...')`, `toContainText('...')`
  - `await expect(locator).toBeVisible()`, `not.toBeVisible()`, `toHaveCount(n)`
- Never use `page.waitForTimeout()` for waiting.
- To compare a list of values (for example prices), read them with `locator.allInnerTexts()`.

## Structure
- The base URL is set in `playwright.config.ts`. Use relative paths: `page.goto('/')`.
- Put repeated steps (like logging in) in page object methods.
- Each test must work on its own. Never rely on another test having run first.
- Each test gets a fresh browser context, so there is no shared login or cart.

## Failures
- A failing test with a clear assertion message is better than a test that hides a real bug.
- When fixing a failing script, change locators, waits or syntax. Do not change an assertion just to make a test pass when the application really behaves differently from the requirement.
