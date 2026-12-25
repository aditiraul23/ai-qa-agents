import { defineConfig, devices } from '@playwright/test';
import { existsSync, readdirSync, readFileSync } from 'fs';

/**
 * One folder per site under playwright/, each with a site.json:
 *   playwright/<site>/site.json     name, baseURL, login (true/false), passwordEnv
 *   playwright/<site>/pages/        page objects
 *   playwright/<site>/tests/        specs (+ auth.setup.ts for sites with a login)
 *
 * Each site becomes a Playwright project. Sites with a login also get a "<site>-setup"
 * project that logs in once and saves the session; the site's tests depend on it,
 * so the session is fresh on every run.
 *
 * Run one site:   npx playwright test --project=saucedemo   (add --headed to watch)
 * Run one file:   npx playwright test playwright/saucedemo/tests/auth.spec.ts
 * Login only:     npx playwright test --project=saucedemo-setup
 */

// Secrets (<SITE>_PASSWORD) live in .env, which is git-ignored. Node loads it, no extra package.
if (existsSync('.env')) process.loadEnvFile('.env');

const chrome = {
  ...devices['Desktop Chrome'],
  // Uses your installed Google Chrome, so no browser download is needed.
  // PW_CHANNEL=msedge uses Edge; PW_CHANNEL=chromium uses Playwright's Chromium
  channel: process.env.PW_CHANNEL || 'chrome',
};

const sites = readdirSync('playwright', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`playwright/${d.name}/site.json`))
  .map((d) => ({
    dir: `playwright/${d.name}`,
    ...JSON.parse(readFileSync(`playwright/${d.name}/site.json`, 'utf8')),
  }));

const projects = sites.flatMap((site) => {
  const use = { ...chrome, baseURL: site.baseURL };
  const tests = { name: site.name, testDir: `${site.dir}/tests`, testMatch: '**/*.spec.ts', use };
  if (!site.login) return [tests];
  return [
    { name: `${site.name}-setup`, testDir: `${site.dir}/tests`, testMatch: /.*\.setup\.ts/, use },
    { ...tests, dependencies: [`${site.name}-setup`] },
  ];
});

export default defineConfig({
  timeout: 30_000,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects,
});
