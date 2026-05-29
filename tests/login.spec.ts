import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { AccountPage } from '../pages/account.page';
import { testUsers } from '../fixtures/test-users';

test.describe('Đăng nhập', () => {
  test('LOGIN-001: Đăng nhập thành công', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.existing.email, testUsers.existing.password);
    
    // Đợi navigation hoàn tất
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra không còn ở trang đăng nhập
    await expect(page).not.toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-002: Đăng nhập với mật khẩu sai', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.existing.email, testUsers.invalid.password);
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (đăng nhập thất bại)
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-003: Đăng nhập với tài khoản không tồn tại', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.invalid.email, testUsers.invalid.password);
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (đăng nhập thất bại)
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-004: Đăng xuất thành công', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const accountPage = new AccountPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.existing.email, testUsers.existing.password);
    await accountPage.logout();
    
    await expect(homePage.loginLink).toBeVisible();
  });

  test('LOGIN-005: Đăng nhập với email trống', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login('', testUsers.existing.password);
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (validation fail)
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-006: Đăng nhập với mật khẩu trống', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.existing.email, '');
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (validation fail)
    await expect(page).toHaveURL(/Dang-nhap/);
  });

  test('LOGIN-007: Đăng nhập với cả email và mật khẩu trống', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login('', '');
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (validation fail)
    await expect(page).toHaveURL(/Dang-nhap/);
  });
});
