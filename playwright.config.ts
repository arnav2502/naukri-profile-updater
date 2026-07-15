import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 120000,

  use: {
    browserName: 'chromium',
    channel: 'chrome',
    headless: true,

    viewport: {
      width: 1366,
      height: 768
    },

    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',

    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata',

    ignoreHTTPSErrors: true
  }
});