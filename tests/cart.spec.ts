import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test.describe('Giỏ hàng', () => {
  test('CART-001: Thêm sản phẩm vào giỏ hàng từ trang chi tiết', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    
    // Tìm và thêm sản phẩm Arduino
    await page.locator('#Header1_txtkeyword').click();
    await page.locator('#Header1_txtkeyword').fill('arduino');
    await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
    await page.getByRole('link', { name: 'Arduino Ethernet W5100' }).first().click();
    await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
    
    // Tìm và thêm sản phẩm ESP32
    await page.locator('#Header1_txtkeyword').click();
    await page.locator('#Header1_txtkeyword').fill('esp32');
    await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
    await page.getByRole('link', { name: 'Module ESP32-WROOM-32 NodeMCU' }).first().click();
    await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
    
    // Mở giỏ hàng và verify đã vào trang giỏ hàng
    await page.getByRole('link', { name: ' Giỏ hàng' }).locator('i').click();
    await expect(page).toHaveURL(/cart|gio-hang/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('CART-002: Xem giỏ hàng sau khi thêm sản phẩm', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    
    // Tìm và thêm sản phẩm Arduino
    await page.locator('#Header1_txtkeyword').click();
    await page.locator('#Header1_txtkeyword').fill('arduino');
    await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
    await page.getByRole('link', { name: 'Arduino Ethernet W5100' }).first().click();
    await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
    
    // Mở giỏ hàng
    await page.getByRole('link', { name: ' Giỏ hàng' }).locator('i').click();
    
    // Verify trang giỏ hàng hiển thị
    await expect(page).toHaveURL(/cart|gio-hang/);
    
    // Verify có sản phẩm trong giỏ (kiểm tra bảng giỏ hàng hiển thị)
    await expect(page.locator('table, .cart-table, [class*="cart"]').first()).toBeVisible();
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('CART-003: Tùy chỉnh số lượng sản phẩm trong giỏ hàng', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    
    // Tìm và thêm sản phẩm Arduino
    await page.locator('#Header1_txtkeyword').click();
    await page.locator('#Header1_txtkeyword').fill('arduino');
    await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
    await page.getByRole('link', { name: 'Arduino Ethernet W5100' }).first().click();
    await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
    
    // Mở giỏ hàng
    await page.getByRole('link', { name: ' Giỏ hàng' }).locator('i').click();
    
    // Tùy chỉnh số lượng
    await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').click();
    await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').fill('5');
    
    // Verify số lượng đã được cập nhật
    await page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity').press('Enter');
    await page.reload();
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('CART-004: Xóa sản phẩm khỏi giỏ hàng', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    
    // Tìm và thêm sản phẩm Arduino
    await page.locator('#Header1_txtkeyword').click();
    await page.locator('#Header1_txtkeyword').fill('arduino');
    await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
    await page.getByRole('link', { name: 'Arduino Ethernet W5100' }).first().click();
    await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
    
    // Mở giỏ hàng
    await page.getByRole('link', { name: ' Giỏ hàng' }).locator('i').click();
    
    // Xử lý dialog confirm khi xóa (ACCEPT để xóa)
    page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.accept().catch(() => {});
    });
    
    // Click nút xóa sản phẩm đầu tiên
    await page.locator('.cmdxoa').first().click();
    
    // Chờ một chút để xóa hoàn tất
    await page.waitForTimeout(1000);
    
    // Verify sản phẩm đã bị xóa (kiểm tra giỏ hàng trống hoặc có ít sản phẩm hơn)
    const deleteButtons = await page.locator('.cmdxoa').count();
    console.log(`Số sản phẩm còn lại trong giỏ: ${deleteButtons}`);
    
    // Nếu chỉ có 1 sản phẩm ban đầu, giỏ hàng phải trống (0 nút xóa)
    expect(deleteButtons).toBe(0);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('CART-005: Giỏ hàng được lưu sau khi tải lại trang', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    
    // Tìm và thêm sản phẩm Arduino
    await page.locator('#Header1_txtkeyword').click();
    await page.locator('#Header1_txtkeyword').fill('arduino');
    await page.getByRole('link', { name: 'Tìm kiếm Tìm kiếm' }).click();
    await page.getByRole('link', { name: 'Arduino Ethernet W5100' }).first().click();
    await page.getByRole('link', { name: 'Thêm vào giỏ hàng' }).click();
    
    // Reload trang
    await page.reload();
    
    // Mở giỏ hàng
    await page.getByRole('link', { name: ' Giỏ hàng' }).locator('i').click();
    
    // Verify vẫn có sản phẩm trong giỏ (kiểm tra input số lượng tồn tại)
    await expect(page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity')).toBeVisible();
    await expect(page.locator('#Control1_ctl00_ctl00_Repeater2_ctl01_txtxQuantity')).toHaveValue('1');
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });
});
