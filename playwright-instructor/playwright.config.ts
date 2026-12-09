import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Order creation, capture and cancellation require explicit staging approval.
  testIgnore: process.env.ALLOW_TEST_ORDER === 'true' ? [] : ['**/checkout.spec.ts', '**/admin-order.spec.ts', '**/full-e2e-smoke.spec.ts'],
  timeout: 90_000,
  expect: { timeout: 20_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.MEDUSA_STOREFRONT_URL || 'https://atqaa-medusa-storefront.vercel.app',
    navigationTimeout: 45_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
