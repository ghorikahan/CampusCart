import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60000,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.PLAYWRIGHT_TEST_BASE_URL || "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
    env: {
      MONGODB_URI: process.env.MONGODB_URI_TEST || "mongodb://localhost:27017/campuscart_test",
      MONGODB_URI_TEST: process.env.MONGODB_URI_TEST || "mongodb://localhost:27017/campuscart_test",
      USE_TEST_DB: "true",
      AUTH_TRUST_HOST: "true",
      AUTH_SECRET: process.env.AUTH_SECRET || "development_secret_change_in_production",
      PORT: "3000",
    },
  },
});
