import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly emptyCartMessage: Locator;
  readonly totalPrice: Locator;
  readonly quantityInput: Locator;
  readonly removeButton: Locator;
  readonly increaseButton: Locator;
  readonly decreaseButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart-item, .product-item, [class*="cart-product"]');
    this.emptyCartMessage = page.locator(':has-text("Giỏ hàng trống"), :has-text("Cart is empty")');
    this.totalPrice = page.locator('.total-price, .cart-total, [class*="total"]');
    this.quantityInput = page.locator('input[name="quantity"], input[type="number"]');
    this.removeButton = page.locator('button:has-text("Xóa"), button:has-text("Remove"), a:has-text("Xóa")');
    this.increaseButton = page.locator('button:has-text("+"), .increase, [class*="increase"]');
    this.decreaseButton = page.locator('button:has-text("-"), .decrease, [class*="decrease"]');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeFirstItem() {
    await this.removeButton.first().click();
  }

  async increaseQuantity() {
    await this.increaseButton.first().click();
  }

  async decreaseQuantity() {
    await this.decreaseButton.first().click();
  }
}
