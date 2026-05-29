import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class AccountPage extends BasePage {
  readonly nameInput: Locator;
  readonly phoneInput: Locator;
  readonly emailDisplay: Locator;
  readonly saveButton: Locator;
  readonly successMessage: Locator;
  readonly errorMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('input[name="name"], input[name="fullname"]');
    this.phoneInput = page.locator('input[name="phone"], input[type="tel"]');
    this.emailDisplay = page.locator('input[name="email"], .email, [class*="email"]');
    this.saveButton = page.locator('button[type="submit"]:has-text("Lưu"), button:has-text("Save")');
    this.successMessage = page.locator('.success, .alert-success, [class*="success"]');
    this.errorMessage = page.locator('.error, .alert-danger, [class*="error"]');
    this.logoutButton = page.locator('a:has-text("Đăng xuất"), a:has-text("Logout")');
  }

  async updateProfile(name: string, phone: string) {
    await this.nameInput.fill(name);
    await this.phoneInput.fill(phone);
    await this.saveButton.click();
  }

  async logout() {
    // Click vào menu user (tìm link có chứa "Thoát khỏi tài khoản" trong menu)
    const logoutLink = this.page.getByRole('link', { name: 'Thoát khỏi tài khoản' });
    
    // Nếu menu chưa mở, click vào user menu trước
    const isLogoutVisible = await logoutLink.isVisible().catch(() => false);
    if (!isLogoutVisible) {
      // Click vào dropdown user menu (thường là div hoặc link chứa tên user)
      const userMenu = this.page.locator('.user-menu, .account-menu, [class*="user"], [class*="account"]').first();
      await userMenu.click();
    }
    
    // Click vào "Thoát khỏi tài khoản"
    await logoutLink.click();
  }
}
