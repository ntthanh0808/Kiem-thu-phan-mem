import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

// Helper function: Tìm kiếm và thêm sản phẩm vào giỏ hàng
async function searchAndAddProduct(page: any, keyword: string, productName: string) {
  await page.locator('#Header1_txtkeyword').click();
  await page.locator('#Header1_txtkeyword').fill(keyword);
  await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
  await page.getByRole('link', { name: productName }).first().click();
  await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
}

// Helper function: Mở giỏ hàng
async function openCart(page: any) {
  await page.getByRole('link', { name: ' Giỏ hàng' }).locator('i').click();
  await expect(page).toHaveURL(/cart|gio-hang/);
}

test.describe('Giỏ hàng', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto('/');
  });

  test('CART-001: Thêm sản phẩm vào giỏ hàng từ trang chi tiết', async ({ page }) => {
    await searchAndAddProduct(page, 'arduino', 'Arduino Ethernet W5100');
    await searchAndAddProduct(page, 'esp32', 'Module ESP32-WROOM-32 NodeMCU');
    await openCart(page);
  });

  test('CART-002: Xem giỏ hàng sau khi thêm sản phẩm', async ({ page }) => {
    await searchAndAddProduct(page, 'arduino', 'Arduino Ethernet W5100');
    await openCart(page);
    await expect(page.locator('table, .cart-table, [class*="cart"]').first()).toBeVisible();
  });

  test('CART-003: Tùy chỉnh số lượng sản phẩm trong giỏ hàng', async ({ page }) => {
    await searchAndAddProduct(page, 'arduino', 'Arduino Ethernet W5100');
    await openCart(page);

    await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').click();
    await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').fill('5');
    await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').press('Enter');
    await page.reload();
  });

  test('CART-004: Xóa sản phẩm khỏi giỏ hàng', async ({ page }) => {
    await searchAndAddProduct(page, 'arduino', 'Arduino Ethernet W5100');
    await openCart(page);

    // Chờ giỏ hàng load và có nút xóa xuất hiện
    await page.locator('.cmdxoa').first().waitFor({ state: 'visible', timeout: 5000 });

    // Đếm số sản phẩm TRƯỚC khi xóa
    const beforeCount = await page.locator('.cmdxoa').count();
    console.log(`Số sản phẩm trước khi xóa: ${beforeCount}`);

    // Đảm bảo có ít nhất 1 sản phẩm trong giỏ
    if (beforeCount === 0) {
      throw new Error('Giỏ hàng trống, không thể test xóa sản phẩm');
    }

    page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.accept().catch(() => { });
    });

    await page.locator('.cmdxoa').first().click();
    await page.waitForTimeout(1000);
    
    // Đếm số sản phẩm SAU khi xóa
    const afterCount = await page.locator('.cmdxoa').count();
    console.log(`Số sản phẩm sau khi xóa: ${afterCount}`);
    
    // Verify: Số sản phẩm sau = Số sản phẩm trước - 1
    expect(afterCount).toBe(beforeCount - 1);
  });

  test('CART-005: Giỏ hàng được lưu sau khi tải lại trang', async ({ page }) => {
    await searchAndAddProduct(page, 'arduino', 'Arduino Ethernet W5100');
    await openCart(page);

    // Lấy số lượng sản phẩm TRƯỚC khi reload
    const quantityBefore = await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').inputValue();
    console.log(`Số lượng trước khi reload: ${quantityBefore}`);

    // Reload trang
    await page.reload();
    await openCart(page);

    // Verify sản phẩm vẫn còn trong giỏ
    await expect(page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity')).toBeVisible();
    
    // Lấy số lượng sản phẩm SAU khi reload
    const quantityAfter = await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').inputValue();
    console.log(`Số lượng sau khi reload: ${quantityAfter}`);

    // Verify số lượng không thay đổi sau khi reload
    expect(quantityAfter).toBe(quantityBefore);
  });
});
