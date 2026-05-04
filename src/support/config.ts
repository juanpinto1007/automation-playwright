import { LaunchOptions } from '@playwright/test';

const browserOptions: LaunchOptions = {
  slowMo: 800,
  headless: false,
};

export const config = {
  use: {
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  browser: process.env.BROWSER || 'chromium',
  browserOptions,
  IMG_THRESHOLD: { threshold: 0.4 },
  defaultTags: '@ignore',
};
