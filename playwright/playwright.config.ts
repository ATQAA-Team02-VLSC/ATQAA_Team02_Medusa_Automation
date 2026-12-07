import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir: './tests', timeout: 90000, workers: 1, retries: 0,
 reporter: [['list'], ['html', {open:'never'}]],
 use: { screenshot:'only-on-failure', video:'retain-on-failure', trace:'retain-on-failure' },
 projects: [{name:'chromium',use:{...devices['Desktop Chrome']}},{name:'firefox',use:{...devices['Desktop Firefox']}}]
});