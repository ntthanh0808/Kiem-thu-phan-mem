import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class SearchPage extends BasePage {
  readonly productList: Locator;
  readonly productItems: Locator;
  readonly noResultsMessage: Locator;
  readonly searchKeyword: Locator;

  constructor(page: Page) {
    super(page);
    this.productList = page.locator('.product-list, .products, [class*="product"], .item-list');
    // Tìm tất cả link có href chứa _sp hoặc _ct (link sản phẩm)
    this.productItems = page.locator('a[href*="_sp"]');
    this.noResultsMessage = page.locator('p:has-text("Rất tiếc, không tìm thấy")').first();
    this.searchKeyword = page.locator('.search-keyword, h1, .page-title');
  }

  async getProductCount(): Promise<number> {
    // Đếm số lượng link sản phẩm duy nhất (mỗi sản phẩm có thể có nhiều link)
    const count = await this.productItems.count();
    // Chia cho 2 vì mỗi sản phẩm có 2 link (ảnh và tên)
    return Math.floor(count / 2);
  }

  async clickFirstProduct() {
    await this.productItems.first().click();
  }

  async getSearchInputValue(): Promise<string> {
    const searchInput = this.page.locator('#Header1_txtkeyword');
    return await searchInput.inputValue();
  }

  async getSearchKeywordText(): Promise<string> {
    return await this.searchKeyword.textContent() || '';
  }
}
