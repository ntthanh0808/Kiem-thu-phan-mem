import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // Tắt chạy song song
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Chỉ dùng 1 worker để chạy tuần tự
  reporter: [
    ['html'],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }]
  ],
  use: {
    baseURL: 'https://linhkienchatluong.vn',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'off',
    // Delay 1 giây giữa các actions
    actionTimeout: 0,
  },
  // Delay 1 giây giữa các test
  globalTimeout: 0,
  timeout: 30000,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
