import { defineConfig } from '@playwright/test';
const port = '3002';
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  use: { baseURL, browserName: 'chromium', channel: 'chromium' },
  webServer: {
    command: 'bun scripts/serve.mjs',
    url: baseURL,
    env: { PORT: port },
    reuseExistingServer: false,
  },
});
