import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { SearchPage } from '../pages/search.page';
import { searchKeywords } from '../fixtures/products';

test.describe('Tìm kiếm sản phẩm', () => {
  test('SEARCH-001: Tìm kiếm sản phẩm có tồn tại', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    
    // Đợi có ít nhất 1 sản phẩm xuất hiện
    await page.waitForSelector('a[href*="_sp"]', { timeout: 10000 });
    
    const productCount = await searchPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('SEARCH-002: Tìm kiếm sản phẩm không tồn tại', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.invalid);
    
    // Đợi trang kết quả load xong
    await page.waitForLoadState('domcontentloaded');
    
    await expect(searchPage.noResultsMessage).toBeVisible({ timeout: 10000 });
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('SEARCH-003: Tìm kiếm với chuỗi rỗng', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.empty);
    
    // Verify không bị lỗi server
    await expect(page).not.toHaveURL(/error|500/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('SEARCH-004: Tìm kiếm với ký tự đặc biệt', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.specialChars);
    
    // Verify không bị lỗi server
    await expect(page).not.toHaveURL(/error|500/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('SEARCH-005: Mở chi tiết sản phẩm từ kết quả tìm kiếm', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    
    await homePage.goto('/');
    await homePage.search(searchKeywords.valid);
    
    // Đợi có sản phẩm xuất hiện
    await page.waitForSelector('a[href*="_sp"]', { timeout: 10000 });
    
    // Click vào sản phẩm đầu tiên
    await searchPage.clickFirstProduct();
    
    // Verify đã vào trang chi tiết sản phẩm
    await expect(page).toHaveURL(/_sp\d+_ct\d+\.aspx/);
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('SEARCH-006: Từ khóa vẫn được giữ sau khi tìm kiếm', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const keyword = searchKeywords.valid;
    
    await homePage.goto('/');
    await homePage.search(keyword);
    
    // Đợi trang kết quả load
    await page.waitForLoadState('domcontentloaded');
    
    // Kiểm tra từ khóa được giữ trong ô tìm kiếm hoặc hiển thị trên trang
    const searchInputValue = await searchPage.getSearchInputValue();
    const keywordText = await searchPage.getSearchKeywordText();
    
    const hasKeywordInInput = searchInputValue.toLowerCase().includes(keyword.toLowerCase());
    const hasKeywordInTitle = keywordText.toLowerCase().includes(keyword.toLowerCase());
    
    // Verify ít nhất một trong hai nơi có từ khóa
    expect(hasKeywordInInput || hasKeywordInTitle).toBeTruthy();
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });
});
