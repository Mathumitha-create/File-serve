import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests/e2e', timeout: 45000, fullyParallel: false, workers: 1,
  use: { baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:5173', channel: 'chrome', headless: true, launchOptions: { args: ['--no-sandbox'] }, screenshot:'only-on-failure', trace:'retain-on-failure' },
  reporter: 'list', outputDir: './test-results',
})
