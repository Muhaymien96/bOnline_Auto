import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',                     // Folder with test files
  timeout: 30 * 1000,                     // 30s per test
  expect: {
    timeout: 5000,                        // 5s max for expect assertions
  },
  fullyParallel: true,                    // Run tests in parallel
  forbidOnly: !!process.env.CI,           // Fail CI if "test.only" is left in
  retries: process.env.CI ? 2 : 0,        // Retry on CI only
  workers: process.env.CI ? 2 : undefined,// Parallel workers
  reporter: [
    ['list'],                             // Console output
    ['html', { open: 'never' }],          // HTML report
    ['json', { outputFile: 'reports/report.json' }], // JSON report
    ['allure-playwright'],              // Uncomment if you use Allure
  ],

  use: {
    actionTimeout: 0,                     // No limit for actions
    baseURL: 'https://example.com',       // Base URL for tests
    trace: 'on-first-retry',              // Collect trace on retry
    screenshot: 'only-on-failure',        // Save screenshot on failure
    video: 'retain-on-failure',           // Record video on failure
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // Mobile viewports:
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  outputDir: 'test-results/',             // Where test artifacts go
});
