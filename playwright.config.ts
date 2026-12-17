import { defineConfig, devices } from "@playwright/test";

const PORT = 3300;

/**
 * E2E tests run against a production build with the built-in sample data
 * (design-preview flags), so no database is needed.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
    env: {
      DEMO_MODE: "true",
      HOMEPAGE_DESIGN_PREVIEW: "true",
      BUSINESS_LISTINGS_DESIGN_PREVIEW: "true",
      COMMERCIAL_PROPERTY_DESIGN_PREVIEW: "true",
      FRANCHISE_DESIGN_PREVIEW: "true",
    },
  },
});
