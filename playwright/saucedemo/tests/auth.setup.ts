import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users, password, authFile, mcpSessionFile } from '../test-data';

/**
 * The "saucedemo-setup" project: runs automatically before the saucedemo tests.
 * Logs in once with the password from .env and saves the session. Tests and
 * Playwright MCP reuse it, so nothing else (and no AI) ever needs the password.
 * Sessions expire, so this runs again before every test run.
 */
setup('log in as standard_user and save the session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard, password());
  await expect(page).toHaveURL(/inventory\.html/);

  await page.context().storageState({ path: authFile });
  await page.context().storageState({ path: mcpSessionFile });
});
