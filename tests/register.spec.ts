import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { RegisterPage } from '../pages/register.page';
import { testUsers } from '../fixtures/test-users';

test.describe('Đăng ký', () => {
  test('REGISTER-001: Đăng ký tài khoản mới thành công', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const newUser = testUsers.new();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();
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

    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');

    // Kiểm tra thông báo đăng ký thành công (có 2 phần)
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    await expect(successMessage1).toBeVisible({ timeout: 10000 });
    await expect(successMessage2).toBeVisible({ timeout: 10000 });

    console.log(`✅ [REGISTER-001] Đăng ký tài khoản thành công`);

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-002: Đăng ký với số điện thoại đã tồn tại', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);

    // Tạo thông tin mới KHÔNG LƯU vào DB (chỉ để test)
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Sử dụng SĐT đã tồn tại (cố định), email mới
    await registerPage.register(
      '0869714808',        // SĐT đã tồn tại (cố định)
      tempUser.password,
      tempUser.name,
      tempUser.email,      // Email mới
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');

    // Kiểm tra thông báo lỗi về điện thoại đã tồn tại
    const phoneErrorMessage = page.getByText('Điện thoại đã được sử dụng bởi một tài khoản khác');
    const isSuccess = await phoneErrorMessage.isVisible().catch(() => false)

    if (isSuccess) {
      console.log(`✅ [REGISTER-002] Đăng ký không thành công (SĐT đã tồn tại)`);
    }

    else {
      console.warn(`⚠️  [REGISTER-002] Lỗi hệ thống: SĐT đã tồn tại vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-002] Lỗi: SĐT đã tồn tại vẫn đăng ký thành công"`).toBe(true);
    }
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-003: Đăng ký với email đã tồn tại', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);

    // Tạo thông tin mới KHÔNG LƯU vào DB (chỉ để test)
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Sử dụng email đã tồn tại (cố định), SĐT mới
    await registerPage.register(
      tempUser.phone,                        // SĐT mới
      tempUser.password,
      tempUser.name,
      'nguyenthanh08082004@gmail.com',       // Email đã tồn tại (cố định)
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');

    // Kiểm tra thông báo lỗi về email đã tồn tại
    const emailErrorMessage = page.getByText('Email đã được sử dụng bởi một tài khoản khác');
    const isSuccess = await emailErrorMessage.isVisible().catch(() => false)

    if (isSuccess) {
      console.log(`✅ [REGISTER-003] Đăng ký không thành công (Email đã tồn tại)`);
    }

    else {
      console.warn(`⚠️  [REGISTER-003] Lỗi hệ thống: Email đã tồn tại vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-003] Lỗi: Email đã tồn tại vẫn đăng ký thành công"`).toBe(true);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-004: Đăng ký thiếu số điện thoại', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Fill tất cả trừ số điện thoại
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

    // Kiểm tra vẫn ở có hiện thông báo đăng ký thành công không
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    const isSuccess = await successMessage1.isVisible().catch(() => false);

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-004] Lỗi hệ thống: Thiếu SĐT vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-004] Lỗi: Thiếu SĐT vẫn đăng ký thành công`).toBe(true);
    }

    else {
      console.log(`✅ [REGISTER-004] Đăng ký không thành công (thiếu SĐT)`);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-005: Đăng ký thiếu mật khẩu', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Fill tất cả trừ mật khẩu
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

    // Kiểm tra vẫn ở có hiện thông báo đăng ký thành công không
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    const isSuccess = await successMessage1.isVisible().catch(() => false);


    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-005] Lỗi hệ thống: Thiếu Mật khẩu vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-005] Lỗi: Thiếu Mật khẩu vẫn đăng ký thành công`).toBe(true);
    }

    else {
      console.log(`✅ [REGISTER-005] Đăng ký không thành công (thiếu Mật khẩu)`);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-006: Đăng ký thiếu họ tên', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Fill tất cả trừ họ tên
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

    // Kiểm tra vẫn ở có hiện thông báo đăng ký thành công không
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    const isSuccess = await successMessage1.isVisible().catch(() => false);

    if (isSuccess) {
      console.warn(`⚠️  [REGISTER-006] Lỗi hệ thống: Thiếu họ tên vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-006] Lỗi: Thiếu họ tên vẫn đăng ký thành công`).toBe(true);
    }

    else {
      console.log(`✅ [REGISTER-006] Đăng ký không thành công (thiếu họ tên)`);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-007: Đăng ký thiếu email', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Fill tất cả trừ email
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

    // Kiểm tra vẫn ở có hiện thông báo đăng ký thành công không
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    const isSuccess = await successMessage1.isVisible().catch(() => false);

    if (isSuccess) {
      console.warn(`✅ [REGISTER-007] Hệ thống cho phép để trống Email`);
    }

    else {
      console.log(`✅ [REGISTER-007] Đăng ký không thành công (thiếu Email)`);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-008: Đăng ký thiếu địa chỉ', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Fill tất cả trừ địa chỉ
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

    /// Kiểm tra vẫn ở có hiện thông báo đăng ký thành công không
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');

    const isSuccess = await successMessage1.isVisible().catch(() => false);

    if (isSuccess) {
      console.warn(`⚠️ [REGISTER-008] Lỗi hệ thống: Thiếu địa chỉ vẫn đăng ký thành công`);
      expect(false, `❌ [REGISTER-008] Lỗi: Thiếu địa chỉ vẫn đăng ký thành công`).toBe(true);
    }

    else {
      console.log(`✅ [REGISTER-008] Đăng ký không thành công (thiếu địa chỉ)`);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });

  test('REGISTER-009: Đăng ký với email sai định dạng', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();
    const invalidEmail = testUsers.invalidEmail(); // Random email sai định dạng

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Sử dụng email sai định dạng (random)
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
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const tempUser = testUsers.newWithoutSaving();

    // Tạo các số điện thoại sai định dạng
    const invalidPhones = [
      '08092121',         // Dưới 10 chữ số (8 chữ số)
      '01234569512',      // Trên 10 chữ số (11 chữ số)
      'abcdefghij',       // Chữ cái
      '086-971-4859',     // Có ký tự đặc biệt
    ];

    // Chọn random 1 số điện thoại sai
    const invalidPhone = invalidPhones[Math.floor(Math.random() * invalidPhones.length)];

    await homePage.goto('/');
    await page.getByRole('link', { name: ' Đăng ký' }).click();

    // Lưu URL trước khi submit
    const urlBefore = page.url();

    // Sử dụng số điện thoại sai định dạng
    await registerPage.register(
      invalidPhone,       // SĐT sai định dạng
      tempUser.password,
      tempUser.name,
      tempUser.email,
      tempUser.address,
      tempUser.country,
      tempUser.state,
      tempUser.city
    );

    // Đợi trang xử lý
    await page.waitForLoadState('domcontentloaded');

    // Kiểm tra thông báo thành công
    const successMessage1 = page.getByText('Đăng ký thành công.');
    const successMessage2 = page.getByText('Bạn có thể sử dụng thông tin');
    const isSuccess = await successMessage1.isVisible().catch(() => false);

    if (isSuccess) {
      // BUG: SĐT sai định dạng vẫn đăng ký thành công
      console.warn(`⚠️  [REGISTER-010] Lỗi hệ thống: SĐT sai định dạng "${invalidPhone}" (${invalidPhone.length} ký tự) vẫn đăng ký thành công!`);
      expect(false, `❌ [REGISTER-010] Lỗi: Trang đã Đăng ký thành công tài khoản"`).toBe(true);
    } else {
      // Hành vi đúng: Trang KHÔNG reload (validation fail ở client hoặc server trả về lỗi)
      console.log(`✅ [REGISTER-010] Đăng ký không thành công (SĐT sai định dạng: "${invalidPhone}")`);
      await expect(page).toHaveURL(/Dang-ky/);
    }

    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
  });
});
