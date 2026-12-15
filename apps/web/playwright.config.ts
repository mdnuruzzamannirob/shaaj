import { defineConfig, devices } from "@playwright/test";

const url = "http://127.0.0.1:4311";

export default defineConfig({
  testDir: "./test",
  use: { baseURL: url, ...devices["Desktop Chrome"] },
  webServer: {
    command: "pnpm dev --hostname 127.0.0.1 --port 4311",
    url: `${url}/design-system`,
    timeout: 90_000,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
  },
});
