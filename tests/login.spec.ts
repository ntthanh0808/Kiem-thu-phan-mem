import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { testUsers } from '../fixtures/test-users';

// Login tests KHÔNG dùng auth state - phải test đăng nhập thật
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Đăng nhập', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    await homePage.goto('/');
    await homePage.goToLogin();
  });

  test('LOGIN-001: Đăng nhập thành công', async ({ page }) => {
    await loginPage.login(testUsers.existing.email, testUsers.existing.password);
    await page.waitForLoadState('domcontentloaded');
    await expect(page).not.toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-002: Đăng nhập với mật khẩu sai', async ({ page }) => {
    await loginPage.login(testUsers.existing.email, testUsers.invalid.password);
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-003: Đăng nhập với tài khoản không tồn tại', async ({ page }) => {
    await loginPage.login(testUsers.invalid.email, testUsers.invalid.password);
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-004: Đăng nhập với email trống', async ({ page }) => {
    await loginPage.login('', testUsers.existing.password);
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-005: Đăng nhập với mật khẩu trống', async ({ page }) => {
    await loginPage.login(testUsers.existing.email, '');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-006: Đăng nhập với cả email và mật khẩu trống', async ({ page }) => {
    await loginPage.login('', '');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-007: Đăng xuất thành công', async ({ page }) => {
    await loginPage.login(testUsers.existing.email, testUsers.existing.password);
    await page.waitForLoadState('domcontentloaded');
    
    const firstName = testUsers.existing.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thoát khỏi tài khoản' }).click();
    
    await expect(homePage.loginLink).toBeVisible();
  });
});
