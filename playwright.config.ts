import { defineConfig } from "@playwright/test";

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const origin = "http://127.0.0.1:4173";
const dev = process.env.PLAYWRIGHT_DEV === "1";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  timeout: 45_000,
  expect: { timeout: dev ? 15_000 : 5_000 },
  use: {
    baseURL: origin + prefix + "/",
    browserName: "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL,
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: dev ? "npm run dev -- --hostname 127.0.0.1 --port 4173" : "npm run preview",
    url: origin + prefix + "/",
    env: { PORT: "4173", NEXT_TELEMETRY_DISABLED: "1" },
    reuseExistingServer: !process.env.CI,
    timeout: 90_000,
  },
});
