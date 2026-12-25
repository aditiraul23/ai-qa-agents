/**
 * Test data for the saucedemo suite. Tests and page objects import from here,
 * so no value is hard-coded in a spec, and the password never appears in code.
 *
 * The password comes from SAUCEDEMO_PASSWORD (site.json "passwordEnv"),
 * loaded from .env by playwright.config.ts. See .env.example.
 */

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
  error: 'error_user',
  visual: 'visual_user',
};

export function password(): string {
  const value = process.env.SAUCEDEMO_PASSWORD;
  if (!value) {
    throw new Error('SAUCEDEMO_PASSWORD is not set. Copy .env.example to .env and fill it in.');
  }
  return value;
}

/**
 * Saved login session, written by tests/auth.setup.ts before every run (git-ignored).
 * Tests that don't test login itself start logged in: test.use({ storageState: authFile }).
 */
export const authFile = 'playwright/.auth/saucedemo.json';

/** The session Playwright MCP opens with, so the AI explores pages behind login without the password. */
export const mcpSessionFile = 'playwright/.auth/mcp-session.json';

/** A password that is wrong on purpose, for negative tests. Not a secret. */
export const invalidPassword = 'invalid_password';

export const checkoutInfo = {
  firstName: 'Test',
  lastName: 'User',
  postalCode: '12345',
};
