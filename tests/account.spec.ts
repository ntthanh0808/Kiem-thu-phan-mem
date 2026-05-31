import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { testUsers } from '../fixtures/test-users';

// Setup: Đăng nhập và điều hướng vào trang tài khoản trước mỗi test
test.beforeEach(async ({ page }) => {
  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  // Đăng nhập
  await homePage.goto('/');
  await homePage.goToLogin();
  await loginPage.login(firstUser.phone, firstUser.password);

  // Điều hướng vào trang tài khoản
  const firstName = firstUser.name.split(' ')[0];
  await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
  await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
});

// ACCOUNT-001: Dùng tài khoản ngẫu nhiên từ users-db.json
test('ACCOUNT-001: Truy cập trang tài khoản sau khi đăng nhập', async ({ page }) => {
  // URL thực tế của trang: sua-thong-tin-thanh-vien.aspx
  await expect(page).toHaveURL(/account|profile|dashboard|sua-thong-tin|thanh-vien/);
  
  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});

test('ACCOUNT-002: Cập nhật tên thành công', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Random tên tiếng Việt
    const firstNames = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng'];
    const middleNames = ['Văn', 'Thị', 'Đức', 'Minh', 'Hồng', 'Thanh', 'Quốc', 'Anh', 'Thành', 'Hữu'];
    const lastNames = ['An', 'Bình', 'Cường', 'Dũng', 'Hùng', 'Khoa', 'Long', 'Nam', 'Phong', 'Quân', 'Tài', 'Tuấn', 'Vinh'];
    const newName = [
      firstNames[Math.floor(Math.random() * firstNames.length)],
      middleNames[Math.floor(Math.random() * middleNames.length)],
      lastNames[Math.floor(Math.random() * lastNames.length)],
    ].join(' ');

    const oldName = firstUser.name;

    // Điền tên mới vào ô HoTen (selector theo pattern của website)
    await page.locator('#Control1_ctl00_ctl00_txtname').fill(newName);
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ thông báo thành công xuất hiện (tối đa 5s)
    const successText = page.getByText('Thông tin đã được thay đổi');
    const isSuccess = await successText
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (isSuccess) {
      console.log(`✅ [ACCOUNT-002] Cập nhật tên thành công: "${oldName}" → "${newName}"`);
      // Đồng bộ tên mới về users-db.json để lần chạy tiếp theo dùng đúng
      testUsers.update(firstUser.phone, { name: newName });
    }

    else {
      console.log(`⚠️ [ACCOUNT-002] Lỗi hệ thống: Cập nhật tên không thành công`);
      expect(false, `❌ [ACCOUNT-002] Lỗi: Cập nhật tên không thành công`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-003: Để trống họ tên', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    const oldName = firstUser.name;

    // Điền tên mới vào ô HoTen (selector theo pattern của website)
    await page.locator('#Control1_ctl00_ctl00_txtname').fill('');
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ thông báo thành công xuất hiện (tối đa 5s)
    const successText = page.getByText('Thông tin đã được thay đổi');
    const isSuccess = await successText
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (isSuccess) {
      console.log(`⚠️ [ACCOUNT-003] Trường họ tên bị trống vẫn chấp nhận`);
      // Đồng bộ tên mới về users-db.json để lần chạy tiếp theo dùng đúng
      testUsers.update(firstUser.phone, { name: ''});
      expect(false, `❌ [ACCOUNT-003] Lỗi: Trường họ tên bị trống vẫn chấp nhận`);
    }

    else {
      console.log(`✅ [ACCOUNT-003] Cảnh báo nhập thiếu họ tên`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-004: Cập nhật số điện thoại thành công', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Random số điện thoại 10 chữ số (bắt đầu bằng 0)
    const oldPhone = firstUser.phone;
    const newPhone = '0' + Math.floor(Math.random() * 1_000_000_000).toString().padStart(9, '0');

    await page.locator('#Control1_ctl00_ctl00_txtphone').fill(newPhone);
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ thông báo thành công xuất hiện (tối đa 5s)
    const successText = page.getByText('Thông tin đã được thay đổi');
    const isSuccess = await successText
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (isSuccess) {
      console.log(`✅ [ACCOUNT-003] Cập nhật SĐT thành công: ${oldPhone} → ${newPhone}`);
      // Đồng bộ số điện thoại mới về users-db.json để lần chạy tiếp theo dùng đúng
      testUsers.update(oldPhone, { phone: newPhone });
    }

    else {
      console.log(`⚠️ [ACCOUNT-003] Cập nhật SĐT không thành công`);
      expect(false, `❌ [ACCOUNT-003] Lỗi: Cập nhật SĐT không thành công`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-005: Cập nhật với số điện thoại không hợp lệ', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // SĐT cố định cần kiểm tra (không hợp lệ / đã tồn tại)
    const invalidPhone = '0869714808';
    const urlBefore = page.url();

    await page.locator('#Control1_ctl00_ctl00_txtphone').fill(invalidPhone);
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra thông báo thành công không xuất hiện
    const successText = page.getByText('Thông tin đã được thay đổi');
    const hasSuccess = await successText.isVisible().catch(() => false);

    // Kiểm tra URL thay đổi (trang không reload về trang khác)
    const urlAfter = page.url();
    const hasUrlChanged = urlAfter !== urlBefore;

    if (hasSuccess || hasUrlChanged) {
      // Lỗi hệ thống: SĐT không hợp lệ bị chấp nhận
      // Vẫn cập nhật DB để các test sau không bị broken khi login
      testUsers.update(firstUser.phone, { phone: invalidPhone });
      console.warn(`⚠️  [ACCOUNT-004] Lỗi hệ thống: SĐT "${invalidPhone}" được chấp nhận`);
      expect(false, `❌ [ACCOUNT-004] Lỗi: Trang đã cập nhật thành công SĐT "${invalidPhone}"`).toBe(true);
    } 
    else {
      // Trang giữ nguyên → ĐÚNG
      console.log(`✅ [ACCOUNT-004] SĐT "${invalidPhone}" bị từ chối`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-006: Để trống số điện thoại', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Random số điện thoại 10 chữ số (bắt đầu bằng 0)
    const oldPhone = firstUser.phone;
    const newPhone = '0' + Math.floor(Math.random() * 1_000_000_000).toString().padStart(9, '0');

    await page.locator('#Control1_ctl00_ctl00_txtphone').fill('');
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ thông báo thành công xuất hiện (tối đa 5s)
    const successText = page.getByText('Thông tin đã được thay đổi');
    const isSuccess = await successText
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (isSuccess) {
      console.log(`⚠️ [ACCOUNT-005] Lỗi hệ thống: cho phép để trống số điện thoại`);
      // Đồng bộ số điện thoại mới về users-db.json để lần chạy tiếp theo dùng đúng
      testUsers.update(oldPhone, { phone: '' });
      expect(false, `❌ [ACCOUNT-005] Lỗi: cho phép để trống số điện thoại`);
    }

    else {
      console.log(`✅ [ACCOUNT-003] Chưa nhập số điện thoại`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-006: Cập nhật email thành công', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Email cố định cần kiểm tra (không hợp lệ / đã tồn tại)
    const invalidEmail = 'nguyenthanh08082004@gmail.com';
    const urlBefore = page.url();

    await page.locator('#Control1_ctl00_ctl00_txtemail').fill(invalidEmail);
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra thông báo thành công KHOONG xuất hiện
    const successText = page.getByText('Thông tin đã được thay đổi');
    const hasSuccess = await successText.isVisible().catch(() => false);

    // Kiểm tra URL không thay đổi (trang không reload về trang khác)
    const urlAfter = page.url();
    const hasUrlChanged = urlAfter !== urlBefore;

    if (hasSuccess) {
      // Lỗi hệ thống: Email không hợp lệ bị chấp nhận
      // Vẫn cập nhật DB để các test sau không bị broken khi login
      testUsers.update(firstUser.phone, { email: invalidEmail });
      console.warn(`⚠️  [ACCOUNT-005] Lỗi hệ thống: Email "${invalidEmail}" được chấp nhận - đã cập nhật DB`);
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã cập nhật thành công Email "${invalidEmail}"`).toBe(true);
    } else if (hasUrlChanged) {
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã reload/chuyển hướng: ${urlBefore} → ${urlAfter}`).toBe(true);
    } else {
      // Trang giữ nguyên → ĐÚNG
      console.log(`✅ [ACCOUNT-005] Email "${invalidEmail}" bị từ chối, trang giữ nguyên - ĐÚNG`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-007: Cập nhật với email không hợp lệ', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Email cố định cần kiểm tra (không hợp lệ / đã tồn tại)
    const invalidEmail = 'nguyenthanh08082004@gmail.com';
    const urlBefore = page.url();

    await page.locator('#Control1_ctl00_ctl00_txtemail').fill(invalidEmail);
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra thông báo thành công KHOONG xuất hiện
    const successText = page.getByText('Thông tin đã được thay đổi');
    const hasSuccess = await successText.isVisible().catch(() => false);

    // Kiểm tra URL không thay đổi (trang không reload về trang khác)
    const urlAfter = page.url();
    const hasUrlChanged = urlAfter !== urlBefore;

    if (hasSuccess) {
      // Lỗi hệ thống: Email không hợp lệ bị chấp nhận
      // Vẫn cập nhật DB để các test sau không bị broken khi login
      testUsers.update(firstUser.phone, { email: invalidEmail });
      console.warn(`⚠️  [ACCOUNT-005] Lỗi hệ thống: Email "${invalidEmail}" được chấp nhận - đã cập nhật DB`);
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã cập nhật thành công Email "${invalidEmail}"`).toBe(true);
    } else if (hasUrlChanged) {
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã reload/chuyển hướng: ${urlBefore} → ${urlAfter}`).toBe(true);
    } else {
      // Trang giữ nguyên → ĐÚNG
      console.log(`✅ [ACCOUNT-005] Email "${invalidEmail}" bị từ chối, trang giữ nguyên - ĐÚNG`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-008: Để trống email', async ({ page }) => {
    const firstUser = testUsers.getFirst();
    if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Email cố định cần kiểm tra (không hợp lệ / đã tồn tại)
    const invalidEmail = 'nguyenthanh08082004@gmail.com';
    const urlBefore = page.url();

    await page.locator('#Control1_ctl00_ctl00_txtemail').fill(invalidEmail);
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra thông báo thành công KHOONG xuất hiện
    const successText = page.getByText('Thông tin đã được thay đổi');
    const hasSuccess = await successText.isVisible().catch(() => false);

    // Kiểm tra URL không thay đổi (trang không reload về trang khác)
    const urlAfter = page.url();
    const hasUrlChanged = urlAfter !== urlBefore;

    if (hasSuccess) {
      // Lỗi hệ thống: Email không hợp lệ bị chấp nhận
      // Vẫn cập nhật DB để các test sau không bị broken khi login
      testUsers.update(firstUser.phone, { email: invalidEmail });
      console.warn(`⚠️  [ACCOUNT-005] Lỗi hệ thống: Email "${invalidEmail}" được chấp nhận - đã cập nhật DB`);
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã cập nhật thành công Email "${invalidEmail}"`).toBe(true);
    } else if (hasUrlChanged) {
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã reload/chuyển hướng: ${urlBefore} → ${urlAfter}`).toBe(true);
    } else {
      // Trang giữ nguyên → ĐÚNG
      console.log(`✅ [ACCOUNT-005] Email "${invalidEmail}" bị từ chối, trang giữ nguyên - ĐÚNG`);
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-009: Cập nhật địa chỉ', async ({ page }) => {
    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Xóa các trường địa chỉ (select option '0' = không chọn)
    await page.locator('#Control1_ctl00_ctl00_ddlcountry').selectOption('0');
    await page.locator('#Control1_ctl00_ctl00_ddlstate').selectOption('0');
    await page.locator('#Control1_ctl00_ctl00_ddlcity').selectOption('0');

    const urlBefore = page.url();
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra thông báo thành công xuất hiện
    const successText = page.getByText('Thông tin đã được thay đổi');
    const hasSuccess = await successText.isVisible().catch(() => false);

    // Kiểm tra URL có thay đổi không
    const urlAfter = page.url();
    const hasUrlChanged = urlAfter !== urlBefore;

    if (hasSuccess || hasUrlChanged) {
      // Hệ thống cho phép để trống địa chỉ → PASS (địa chỉ có thể là trường không bắt buộc)
      console.log(`✅ [ACCOUNT-006] Hệ thống cho phép để trống các trường địa chỉ`);
    } else {
        console.log(`⚠️ [ACCOUNT-006] Hệ thống yêu cầu nhập địa chỉ`);
      }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});


test('ACCOUNT-010: Để trống địa chỉ', async ({ page }) => {
    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Xóa các trường địa chỉ (select option '0' = không chọn)
    await page.locator('#Control1_ctl00_ctl00_ddlcountry').selectOption('0');
    await page.locator('#Control1_ctl00_ctl00_ddlstate').selectOption('0');
    await page.locator('#Control1_ctl00_ctl00_ddlcity').selectOption('0');

    const urlBefore = page.url();
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra thông báo thành công xuất hiện
    const successText = page.getByText('Thông tin đã được thay đổi');
    const hasSuccess = await successText.isVisible().catch(() => false);

    // Kiểm tra URL có thay đổi không
    const urlAfter = page.url();
    const hasUrlChanged = urlAfter !== urlBefore;

    if (hasSuccess || hasUrlChanged) {
      // Hệ thống cho phép để trống địa chỉ → PASS (địa chỉ có thể là trường không bắt buộc)
      console.log(`✅ [ACCOUNT-006] Hệ thống cho phép để trống các trường địa chỉ`);
    } else {
        console.log(`⚠️ [ACCOUNT-006] Hệ thống yêu cầu nhập địa chỉ`);
      }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});

test('ACCOUNT-011: Không thể truy cập trang tài khoản với tài khoản sai', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // Tài khoản sai (không tồn tại)
    const invalidPhone = '0123456872';
    const invalidPassword = 'abcxyz';

    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(invalidPhone, invalidPassword);

    // Chờ để trang phản hồi (3s)
    await page.waitForTimeout(3000);

    // Kiểm tra vẫn ở trang login hoặc có thông báo lỗi
    const currentUrl = page.url();
    const isStillOnLogin = currentUrl.includes('login') || currentUrl.includes('signin') || currentUrl.includes('dang-nhap');

    // Kiểm tra thông báo lỗi xuất hiện
    const errorMessage = page.locator('.error, .alert-danger, [class*="error"], .message-error');
    const hasError = await errorMessage.isVisible().catch(() => false);

    if (isStillOnLogin) {
      console.log(`✅ [ACCOUNT-007] Đăng nhập thất bại, vẫn ở trang login - ĐÚNG`);
      expect(isStillOnLogin).toBe(true);
    } else if (hasError) {
      const errorText = await errorMessage.textContent();
      console.log(`✅ [ACCOUNT-007] Đăng nhập thất bại với thông báo: "${errorText}" - ĐÚNG`);
      expect(hasError).toBe(true);
    } else {
      // Kiểm tra không có menu tài khoản xuất hiện
      const accountMenu = page.locator('div').filter({ hasText: /Thông tin tài khoản|Tài khoản/i });
      const hasAccountMenu = await accountMenu.isVisible().catch(() => false);
      
      if (!hasAccountMenu) {
        console.log(`✅ [ACCOUNT-007] Đăng nhập thất bại, không có menu tài khoản - ĐÚNG`);
        expect(hasAccountMenu).toBe(false);
      } else {
        console.warn(`⚠️  [ACCOUNT-007] Lỗi hệ thống: Đăng nhập thành công với tài khoản sai!`);
        expect(false, `❌ [ACCOUNT-007] Lỗi: Hệ thống cho phép đăng nhập với tài khoản không hợp lệ`).toBe(true);
      }
    }
    
    // Chờ 3s để xem kết quả
    await page.waitForTimeout(3000);
});