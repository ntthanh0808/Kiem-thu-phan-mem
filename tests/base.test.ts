import { test as base } from '@playwright/test';

// Extend base test với delay 1 giây sau mỗi test
export const test = base.extend({
  page: async ({ page }, use) => {
    await use(page);
    // Delay 1 giây sau mỗi test
    await new Promise(resolve => setTimeout(resolve, 1000));
  },
});

export { expect } from '@playwright/test';
