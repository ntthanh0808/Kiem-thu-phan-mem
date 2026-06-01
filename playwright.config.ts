import { defineConfig, devices } from '@playwright/test';
import * as fs from 'fs';

// Kiểm tra xem file auth có tồn tại không
const authFile = '.auth/user.json';
const hasAuthFile = fs.existsSync(authFile);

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
    actionTimeout: 0,
  },
  globalTimeout: 0,
  timeout: 30000,
  projects: [
    // Setup project - chạy trước để đăng nhập
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',  // Match ở root hoặc bất kỳ đâu
    },
    // Chromium - chỉ dùng authenticated state nếu file tồn tại
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Chỉ sử dụng storage state nếu file đã tồn tại
        ...(hasAuthFile ? { storageState: authFile } : {}),
      },
      dependencies: ['setup'],
    },
    // Firefox - chỉ dùng authenticated state nếu file tồn tại
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        // Chỉ sử dụng storage state nếu file đã tồn tại
        ...(hasAuthFile ? { storageState: authFile } : {}),
      },
      dependencies: ['setup'],
    },
  ],
});
