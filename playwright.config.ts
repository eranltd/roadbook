import { defineConfig } from "@playwright/test";

/** iPhone 17 Pro: 402×874 pt, @3x, touch, iOS 26 Safari UA. */
const iPhone17Pro = {
  viewport: { width: 402, height: 874 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1",
};

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    ...iPhone17Pro,
    baseURL: "http://127.0.0.1:4173",
    locale: "he-IL",
    trace: "retain-on-failure",
  },
  projects: [
    // WebKit is the engine every iPhone browser runs. Chromium stays as a second engine.
    { name: "iphone-webkit", use: { browserName: "webkit" } },
    { name: "iphone-chromium", use: { browserName: "chromium" } },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
