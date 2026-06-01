import { test as setup } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { testUsers } from '../fixtures/test-users';

const authFile = '.auth/user.json';

setup('authenticate', async ({ page }) => {
  const firstUser = testUsers.getFirst();
  if (!firstUser) {
    throw new Error('Không tìm thấy tài khoản nào trong users-db.json');
  }

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  // Đăng nhập
  await homePage.goto('/');
  await homePage.goToLogin();
  await loginPage.login(firstUser.phone, firstUser.password);

  // Chờ đăng nhập thành công
  await page.waitForLoadState('domcontentloaded');
  
  // Verify đã đăng nhập (kiểm tra có tên user hiển thị)
  const firstName = firstUser.name.split(' ')[0];
  await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().waitFor({ timeout: 10000 });

  // Lưu authentication state
  await page.context().storageState({ path: authFile });
  
  console.log('✅ Đã đăng nhập và lưu session vào', authFile);
});
