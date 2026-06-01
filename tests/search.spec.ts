import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { SearchPage } from '../pages/search.page';
import { searchKeywords } from '../fixtures/products';

test.describe('Tìm kiếm sản phẩm', () => {
  let homePage: HomePage;
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchPage = new SearchPage(page);
    await homePage.goto('/');
  });

  test('SEARCH-001: Tìm kiếm sản phẩm có tồn tại', async ({ page }) => {
    await homePage.search(searchKeywords.valid);
    await page.waitForSelector('a[href*="_sp"]', { timeout: 10000 });
    
    const productCount = await searchPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('SEARCH-002: Tìm kiếm sản phẩm không tồn tại', async ({ page }) => {
    await homePage.search(searchKeywords.invalid);
    await page.waitForLoadState('domcontentloaded');
    await expect(searchPage.noResultsMessage).toBeVisible({ timeout: 10000 });
  });

  test('SEARCH-003: Tìm kiếm với chuỗi rỗng', async ({ page }) => {
    await homePage.search(searchKeywords.empty);
    await expect(page).not.toHaveURL(/error|500/);
  });

  test('SEARCH-004: Tìm kiếm với ký tự đặc biệt', async ({ page }) => {
    await homePage.search(searchKeywords.specialChars);
    await expect(page).not.toHaveURL(/error|500/);
  });

  test('SEARCH-005: Mở chi tiết sản phẩm từ kết quả tìm kiếm', async ({ page }) => {
    await homePage.search(searchKeywords.valid);
    await page.waitForSelector('a[href*="_sp"]', { timeout: 10000 });
    await searchPage.clickFirstProduct();
    await expect(page).toHaveURL(/_sp\d+_ct\d+\.aspx/);
  });
});
