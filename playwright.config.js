import { defineConfig, devices } from '@playwright/test'

const PORT = 4173
const host = '127.0.0.1'

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 60_000,
  use: {
    baseURL: `http://${host}:${PORT}`,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run preview -- --host ${host} --port ${PORT}`,
    url: `http://${host}:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})