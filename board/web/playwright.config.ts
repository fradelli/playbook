import { defineConfig } from "@playwright/test";

const ORIGIN = "http://localhost:5091";

export default defineConfig({
  testDir: "e2e",
  globalTeardown: "./e2e/teardown.ts",
  // The tests share one database and one administrator.
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  // E2E_BROWSER=msedge or chrome uses the installed browser, without a download.
  use: { channel: process.env.E2E_BROWSER ?? "chromium", baseURL: ORIGIN, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 800 } } },
    { name: "phone", use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
  webServer: {
    command: "node e2e/start-api.ts",
    url: `${ORIGIN}/health/ready`,
    timeout: 120_000,
    reuseExistingServer: false,
  },
});
