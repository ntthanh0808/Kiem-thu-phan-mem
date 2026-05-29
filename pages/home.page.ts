import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly loginLink: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#Header1_txtkeyword');
    this.searchButton = page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' });
    this.loginLink = page.getByRole('link', { name: 'Đăng nhập' }).first();
    this.cartIcon = page.locator('a[href*="cart"], a:has-text("Giỏ hàng")');
  }

  async search(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async goToLogin() {
    await this.loginLink.click();
  }
}
