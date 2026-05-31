import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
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
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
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
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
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
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('LOGIN-004: Đăng nhập với email trống', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login('', testUsers.existing.password);
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (validation fail)
    await expect(page).toHaveURL(/Dang-nhap/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('LOGIN-005: Đăng nhập với mật khẩu trống', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.existing.email, '');
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (validation fail)
    await expect(page).toHaveURL(/Dang-nhap/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('LOGIN-006: Đăng nhập với cả email và mật khẩu trống', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login('', '');
    
    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra vẫn ở trang đăng nhập (validation fail)
    await expect(page).toHaveURL(/Dang-nhap/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('LOGIN-007: Đăng xuất thành công', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(testUsers.existing.email, testUsers.existing.password);
    
    // Đợi đăng nhập thành công
    await page.waitForLoadState('domcontentloaded');
    
    // Lấy tên từ testUsers.existing
    const firstName = testUsers.existing.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thoát khỏi tài khoản' }).click();
    
    // Verify đã đăng xuất (nút Đăng nhập xuất hiện)
    await expect(homePage.loginLink).toBeVisible();
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });
});
