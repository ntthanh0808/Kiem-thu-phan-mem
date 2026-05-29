import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductPage extends BasePage {
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly quantityInput: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('h1, .product-name, .product-title');
    this.productPrice = page.locator('.product-price, .price, [class*="price"]');
    this.addToCartButton = page.locator('button:has-text("Thêm vào giỏ"), button:has-text("Add to cart")');
    this.quantityInput = page.locator('input[name="quantity"], input[type="number"]');
    this.successMessage = page.locator('.success, .alert-success, [class*="success"]');
  }

  async addToCart(quantity: number = 1) {
    if (await this.quantityInput.isVisible()) {
      await this.quantityInput.fill(quantity.toString());
    }
    await this.addToCartButton.click();
  }
}
