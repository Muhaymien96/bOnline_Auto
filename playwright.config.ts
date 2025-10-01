import { defineConfig, devices } from '@playwright/test';
import allure from 'allure-playwright';

export default defineConfig({
  testDir: './tests',                     // Folder with test files
  timeout: 30 * 1000,                     // 30s per test
  expect: {
    timeout: 5000,                        // 5s max for expect assertions
  },
  fullyParallel: true,                    // Run tests in parallel
  forbidOnly: !!process.env.CI,           // Fail CI if "test.only" is left in
  retries: process.env.CI ? 2 : 0,       // Retry on CI only
  workers: process.env.CI ? 2 : undefined,// Parallel workers
  reporter: [
    ['list'],                              // Console output
    ['html', { open: 'never' }],          // HTML report (open manually)
    ['json', { outputFile: 'reports/report.json' }], // JSON report
    ['allure-playwright', {                // Allure reporter
      outputFolder: 'allure-results',
      detail: true,
      suiteTitle: true,
    }],
  ],

  use: {
    actionTimeout: 10000,                  // Max time per action
    baseURL: 'https://mybonline.bonline-testing.xyz/',        // Base URL for tests
    trace: 'on-first-retry',               // Collect trace on first retry
    screenshot: 'only-on-failure',         // Save screenshot on failure
    video: 'retain-on-failure',            // Record video on failure
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], headless: false },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], headless: false },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], headless: false },
    },
    // Mobile viewports:
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'], headless: false },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'], headless: false },
    },
  ],

  outputDir: 'test-results/',             // Where test artifacts go
});
