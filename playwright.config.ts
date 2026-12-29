import { defineConfig } from "@playwright/test";

const host = "127.0.0.1";
const port = 4325;
const baseURL = `http://${host}:${port}`;

export default defineConfig({
  testDir: "./tests/portfolio",
  use: {
    baseURL,
    browserName: "chromium",
  },
  webServer: {
    command: `npm run build && npm run preview -- --host ${host} --port ${port} --ignore-lock`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
