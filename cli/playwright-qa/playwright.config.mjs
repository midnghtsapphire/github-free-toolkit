import { defineConfig } from '@playwright/test';

const sampleURL = 'http://127.0.0.1:4179';
const targetURL = process.env.QA_BASE_URL;
const chromiumPath = process.env.QA_CHROMIUM_PATH;

export default defineConfig({
  testDir: './checks',
  reporter: 'list',
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.CI ? 1 : undefined,
  outputDir: './test-results',
  use: {
    baseURL: targetURL || sampleURL,
    browserName: 'chromium',
    launchOptions: chromiumPath ? { executablePath: chromiumPath } : {},
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: targetURL ? undefined : {
    command: 'node sample-site.mjs',
    url: sampleURL,
    reuseExistingServer: false,
  },
});
