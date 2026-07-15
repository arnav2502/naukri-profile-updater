import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    headless: false,
    viewport: { width: 1366, height: 768 },
    actionTimeout: 30000,
    navigationTimeout: 60000
  },

  reporter: 'html'
});