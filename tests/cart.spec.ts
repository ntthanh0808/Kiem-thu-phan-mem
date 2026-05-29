import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { SearchPage } from '../pages/search.page';
import { ProductPage } from '../pages/product.page';
import { CartPage } from '../pages/cart.page';
import { searchKeywords } from '../fixtures/products';

test.describe('Giỏ hàng', () => {
  test('CART-001: Thêm sản phẩm vào giỏ hàng từ trang chi tiết @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    await searchPage.clickFirstProduct();
    await productPage.addToCart();
    
    await homePage.cartIcon.click();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('CART-003: Xem giỏ hàng sau khi thêm sản phẩm', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    await searchPage.clickFirstProduct();
    await productPage.addToCart();
    await homePage.cartIcon.click();
    
    await expect(cartPage.cartItems.first()).toBeVisible();
    await expect(cartPage.totalPrice).toBeVisible();
  });

  test('CART-004: Tăng số lượng sản phẩm trong giỏ hàng', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    await searchPage.clickFirstProduct();
    await productPage.addToCart();
    await homePage.cartIcon.click();
    
    await cartPage.increaseQuantity();
    await page.waitForTimeout(1000);
    
    await expect(cartPage.totalPrice).toBeVisible();
  });

  test('CART-005: Giảm số lượng sản phẩm trong giỏ hàng', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    await searchPage.clickFirstProduct();
    await productPage.addToCart(2);
    await homePage.cartIcon.click();
    
    await cartPage.decreaseQuantity();
    await page.waitForTimeout(1000);
    
    await expect(cartPage.totalPrice).toBeVisible();
  });

  test('CART-006: Xóa sản phẩm khỏi giỏ hàng', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    await searchPage.clickFirstProduct();
    await productPage.addToCart();
    await homePage.cartIcon.click();
    
    await cartPage.removeFirstItem();
    await page.waitForTimeout(1000);
    
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(0);
  });

  test('CART-008: Giỏ hàng được lưu sau khi tải lại trang', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    await searchPage.clickFirstProduct();
    await productPage.addToCart();
    
    await page.reload();
    await homePage.cartIcon.click();
    
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });
});
