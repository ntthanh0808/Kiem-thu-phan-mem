import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByRole('textbox', { name: 'Số điện thoại hoặc Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Mật khẩu' });
    this.loginButton = page.getByRole('button', { name: 'Đăng nhập' });
    this.errorMessage = page.locator('.error, .alert-danger, [class*="error"]');
    this.registerLink = page.locator('a:has-text("Đăng ký"), a:has-text("Register")');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async goToRegister() {
    await this.registerLink.click();
  }
}
