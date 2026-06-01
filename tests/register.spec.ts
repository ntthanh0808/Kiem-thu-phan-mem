import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { RegisterPage } from '../pages/register.page';
import { testUsers } from '../fixtures/test-users';

// Register tests KHÔNG dùng auth state - phải test đăng ký khi chưa đăng nhập
test.use({ storageState: { cookies: [], origins: [] } });

// Helper function: Kiểm tra đăng ký thành công
async function checkRegistrationSuccess(page: any): Promise<boolean> {
  const successMessage1 = page.getByText('Đăng ký thành công.');
  return await successMessage1.isVisible().catch(() => false);
}

test.describe('Đăng ký', () => {
  let homePage: HomePage;
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    registerPage = new RegisterPage(page);
    await page.goto('https://linhkienchatluong.vn/Dang-ky.aspx');
  });

  test('REGISTER-001: Đăng ký tài khoản mới thành công', async ({ page }) => {
    const newUser = testUsers.new();
    await registerPage.register(
      newUser.phone,
      newUser.password,
      newUser.name,
      newUser.email,
      newUser.address,
      newUser.country,
      newUser.state,
      newUser.city
    );

    await page.waitForLoadState('domcontentloaded');

    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    await expect(successMessage1).toBeVisible({ timeout: 10000 });
    await expect(successMessage2).toBeVisible({ timeout: 10000 });

    console.log(`✅ [REGISTER-001] Đăng ký tài khoản thành công`);
  });

  test('REGISTER-002: Đăng ký với số điện thoại đã tồn tại', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.register(
      '0869714808',
      tempUser.password,
      tempUser.name,
      tempUser.email,
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    await page.waitForLoadState('domcontentloaded');

    const phoneErrorMessage = page.getByText('Điện thoại đã được sử dụng bởi một tài khoản khác');
    const isSuccess = await phoneErrorMessage.isVisible().catch(() => false);

    if (isSuccess) {
      console.log(`✅ [REGISTER-002] Đăng ký không thành công (SĐT đã tồn tại)`);
    } else {
      console.warn(`⚠️  [REGISTER-002] Lỗi hệ thống: SĐT đã tồn tại vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-002] Lỗi: SĐT đã tồn tại vẫn đăng ký thành công"`).toBe(true);
    }
  });

  test('REGISTER-003: Đăng ký với email đã tồn tại', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.register(
      tempUser.phone,
      tempUser.password,
      tempUser.name,
      'nguyenthanh08082004@gmail.com',
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    await page.waitForLoadState('domcontentloaded');

    const emailErrorMessage = page.getByText('Email đã được sử dụng bởi một tài khoản khác');
    const isSuccess = await emailErrorMessage.isVisible().catch(() => false);

    if (isSuccess) {
      console.log(`✅ [REGISTER-003] Đăng ký không thành công (Email đã tồn tại)`);
    } else {
      console.warn(`⚠️  [REGISTER-003] Lỗi hệ thống: Email đã tồn tại vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-003] Lỗi: Email đã tồn tại vẫn đăng ký thành công"`).toBe(true);
    }
  });

  test('REGISTER-004: Đăng ký thiếu số điện thoại', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.fillPartialForm({
      password: tempUser.password,
      name: tempUser.name,
      email: tempUser.email,
      address: tempUser.address,
      country: tempUser.country,
      state: tempUser.state,
      city: tempUser.city,
    });
    await registerPage.clickRegister();

    const isSuccess = await checkRegistrationSuccess(page);

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-004] Lỗi hệ thống: Thiếu SĐT vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-004] Lỗi: Thiếu SĐT vẫn đăng ký thành công`).toBe(true);
    } else {
      console.log(`✅ [REGISTER-004] Đăng ký không thành công (thiếu SĐT)`);
    }
  });

  test('REGISTER-005: Đăng ký thiếu mật khẩu', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.fillPartialForm({
      phone: tempUser.phone,
      name: tempUser.name,
      email: tempUser.email,
      address: tempUser.address,
      country: tempUser.country,
      state: tempUser.state,
      city: tempUser.city,
    });
    await registerPage.clickRegister();

    const isSuccess = await checkRegistrationSuccess(page);

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-005] Lỗi hệ thống: Thiếu Mật khẩu vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-005] Lỗi: Thiếu Mật khẩu vẫn đăng ký thành công`).toBe(true);
    } else {
      console.log(`✅ [REGISTER-005] Đăng ký không thành công (thiếu Mật khẩu)`);
    }
  });

  test('REGISTER-006: Đăng ký thiếu họ tên', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.fillPartialForm({
      phone: tempUser.phone,
      password: tempUser.password,
      email: tempUser.email,
      address: tempUser.address,
      country: tempUser.country,
      state: tempUser.state,
      city: tempUser.city,
    });
    await registerPage.clickRegister();

    const isSuccess = await checkRegistrationSuccess(page);

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-006] Lỗi hệ thống: Thiếu họ tên vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-006] Lỗi: Thiếu họ tên vẫn đăng ký thành công`).toBe(true);
    } else {
      console.log(`✅ [REGISTER-006] Đăng ký không thành công (thiếu họ tên)`);
    }
  });

  test('REGISTER-007: Đăng ký thiếu email', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.fillPartialForm({
      phone: tempUser.phone,
      password: tempUser.password,
      name: tempUser.name,
      address: tempUser.address,
      country: tempUser.country,
      state: tempUser.state,
      city: tempUser.city,
    });
    await registerPage.clickRegister();

    const isSuccess = await checkRegistrationSuccess(page);

    if (isSuccess) {
      console.warn(`✅ [REGISTER-007] Hệ thống cho phép để trống Email`);
    } else {
      console.log(`✅ [REGISTER-007] Đăng ký không thành công (thiếu Email)`);
    }
  });

  test('REGISTER-008: Đăng ký thiếu địa chỉ', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.fillPartialForm({
      phone: tempUser.phone,
      password: tempUser.password,
      name: tempUser.name,
      email: tempUser.email,
      country: tempUser.country,
      state: tempUser.state,
      city: tempUser.city,
    });
    await registerPage.clickRegister();

    const isSuccess = await checkRegistrationSuccess(page);

    if (isSuccess) {
      console.warn(`⚠️ [REGISTER-008] Lỗi hệ thống: Thiếu địa chỉ vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-008] Lỗi: Thiếu địa chỉ vẫn đăng ký thành công`).toBe(true);
    } else {
      console.log(`✅ [REGISTER-008] Đăng ký không thành công (thiếu địa chỉ)`);
    }
  });

  test('REGISTER-009: Đăng ký với email sai định dạng', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();
    const invalidEmail = testUsers.invalidEmail();

    await registerPage.register(
      tempUser.phone,
      tempUser.password,
      tempUser.name,
      invalidEmail, // Email sai định dạng (random)
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');

    // EXPECTED: Hệ thống nên từ chối email sai định dạng
    // ACTUAL: BUG - Hệ thống KHÔNG validate email format ở server, vẫn đăng ký thành công
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    const isSuccess = await successMessage1.isVisible().catch(() => false)

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-009] Lỗi hệ thống: Email sai định dạng "${invalidEmail}" vẫn được chấp nhận`);
      expect(false, `❌ [REGISTER-009] Lỗi: Trang đã Đăng ký thành công tài khoản"`).toBe(true);
    }

    else {
      await expect(page).toHaveURL(/Dang-ky/);
      console.log(`✅ [REGISTER-005] Đăng ký không thành công (Email sai định dạng: "${invalidEmail}")`);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-010: Đăng ký với số điện thoại sai định dạng', async ({ page }) => {
    const tempUser = testUsers.newWithoutSaving();

    await registerPage.register(
      '0123@45#$',
      tempUser.password,
      tempUser.name,
      tempUser.email,
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    await page.waitForLoadState('domcontentloaded');

    const isSuccess = await checkRegistrationSuccess(page);

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-010] Lỗi hệ thống: SĐT sai định dạng vẫn đăng ký thành công!`);
      expect(false, `❌ [REGISTER-010] Lỗi: Trang đã Đăng ký thành công tài khoản"`).toBe(true);
    } else {
      console.log(`✅ [REGISTER-010] Đăng ký không thành công (SĐT sai định dạng)`);
      await expect(page).toHaveURL(/Dang-ky/);
    }
  });
});
