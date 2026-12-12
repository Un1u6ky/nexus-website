import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.NEXUS_TEST_URL || "http://127.0.0.1:4321";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 3,
  timeout: 45_000,
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "Chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "Firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "WebKit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: process.env.NEXUS_TEST_URL
    ? undefined
    : {
        command: "npm run preview -- --host 127.0.0.1 --ignore-lock",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
