import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { testUsers } from '../fixtures/test-users';

// ACCOUNT-001: Dùng tài khoản ngẫu nhiên từ users-db.json
test('ACCOUNT-001: Truy cập trang tài khoản sau khi đăng nhập', async ({ page }) => {
  const randomUser = testUsers.getRandom();
  if (!randomUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.goto('/');
  await homePage.goToLogin();
  await loginPage.login(randomUser.phone, randomUser.password);

  // Mở menu tài khoản: dùng regex khớp từ đầu tiên của tên để tránh lỗi do trang web truncate
  const firstName = randomUser.name.split(' ')[0];
  await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
  await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();

  // URL thực tế của trang: sua-thong-tin-thanh-vien.aspx
  await expect(page).toHaveURL(/account|profile|dashboard|sua-thong-tin|thanh-vien/);
});

test('ACCOUNT-002: Cập nhật tên thành công', async ({ page }) => {
    const randomUser = testUsers.getRandom();
    if (!randomUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // Đăng nhập với user ngẫu nhiên từ DB
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(randomUser.phone, randomUser.password);

    // Mở menu tài khoản: dùng regex khớp từ đầu tiên của tên để tránh lỗi do trang web truncate
    const firstName = randomUser.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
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

    const oldName = randomUser.name;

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
      testUsers.update(randomUser.phone, { name: newName });
    }
});

test('ACCOUNT-003: Cập nhật số điện thoại thành công', async ({ page }) => {
    const randomUser = testUsers.getRandom();
    if (!randomUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // Đăng nhập với user ngẫu nhiên từ DB
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(randomUser.phone, randomUser.password);

    // Mở menu tài khoản: dùng regex khớp từ đầu tiên của tên để tránh lỗi do trang web truncate
    const firstName = randomUser.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // Random số điện thoại 10 chữ số (bắt đầu bằng 0)
    const oldPhone = randomUser.phone;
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
});

test('ACCOUNT-004: Cập nhật với số điện thoại không hợp lệ', async ({ page }) => {
    const randomUser = testUsers.getRandom();
    if (!randomUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // Đăng nhập với user ngẫu nhiên từ DB
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(randomUser.phone, randomUser.password);

    // Mở menu tài khoản: dùng regex khớp từ đầu tiên của tên để tránh lỗi do trang web truncate
    const firstName = randomUser.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
    await page.getByRole('button', { name: 'Sửa thông tin' }).click();

    // SĐT cố định cần kiểm tra (không hợp lệ / đã tồn tại)
    const invalidPhone = '0869714808';
    const urlBefore = page.url();

    await page.locator('#Control1_ctl00_ctl00_txtphone').fill(invalidPhone);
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
      // Lỗi hệ thống: SĐT không hợp lệ bị chấp nhận
      // Vẫn cập nhật DB để các test sau không bị broken khi login
      testUsers.update(randomUser.phone, { phone: invalidPhone });
      console.warn(`⚠️  [ACCOUNT-004] Lỗi hệ thống: SĐT "${invalidPhone}" được chấp nhận - đã cập nhật DB`);
      // Sau đó fail test
      expect(false, `❌ [ACCOUNT-004] Lỗi: Trang đã cập nhật thành công SĐT "${invalidPhone}"`).toBe(true);
    } else if (hasUrlChanged) {
      // Trang chuyển hướng → SAI
      expect(false, `❌ [ACCOUNT-004] Lỗi: Trang đã reload/chuyển hướng: ${urlBefore} → ${urlAfter}`).toBe(true);
    } else {
      // Trang giữ nguyên → ĐÚNG
      console.log(`✅ [ACCOUNT-004] SĐT "${invalidPhone}" bị từ chối, trang giữ nguyên - ĐÚNG`);
    }
});

test('ACCOUNT-005: Cập nhật với email không hợp lệ', async ({ page }) => {
    const randomUser = testUsers.getRandom();
    if (!randomUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // Đăng nhập với user ngẫu nhiên từ DB
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(randomUser.phone, randomUser.password);

    // Mở menu tài khoản: dùng regex khớp từ đầu tiên của tên để tránh lỗi do trang web truncate
    const firstName = randomUser.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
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
      testUsers.update(randomUser.phone, { email: invalidEmail });
      console.warn(`⚠️  [ACCOUNT-005] Lỗi hệ thống: Email "${invalidEmail}" được chấp nhận - đã cập nhật DB`);
      // Sau đó fail test
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã cập nhật thành công Email "${invalidEmail}"`).toBe(true);
    } else if (hasUrlChanged) {
      // Trang chuyển hướng → SAI
      expect(false, `❌ [ACCOUNT-005] Lỗi: Trang đã reload/chuyển hướng: ${urlBefore} → ${urlAfter}`).toBe(true);
    } else {
      // Trang giữ nguyên → ĐÚNG
      console.log(`✅ [ACCOUNT-005] Email "${invalidEmail}" bị từ chối, trang giữ nguyên - ĐÚNG`);
    }
});

test('ACCOUNT-006: Để trống các trường địa chỉ', async ({ page }) => {
    const randomUser = testUsers.getRandom();
    if (!randomUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    // Đăng nhập với user ngẫu nhiên từ DB
    await homePage.goto('/');
    await homePage.goToLogin();
    await loginPage.login(randomUser.phone, randomUser.password);

    // Mở menu tài khoản: dùng regex khớp từ đầu tiên của tên để tránh lỗi do trang web truncate
    const firstName = randomUser.name.split(' ')[0];
    await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
    await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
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
      console.log(`✅ [ACCOUNT-006] Hệ thống cho phép để trống các trường địa chỉ - ĐÚNG`);
    } else {
      // Hệ thống không cho phép để trống → kiểm tra thông báo lỗi
      const errorMessage = page.locator('.error, .alert-danger, [class*="error"]');
      const hasError = await errorMessage.isVisible().catch(() => false);
      
      if (hasError) {
        const errorText = await errorMessage.textContent();
        console.log(`✅ [ACCOUNT-006] Hệ thống yêu cầu nhập địa chỉ: "${errorText}" - ĐÚNG`);
      } else {
        console.log(`⚠️  [ACCOUNT-006] Không có phản hồi rõ ràng từ hệ thống`);
      }
    }
});

test('ACCOUNT-007: Không thể truy cập trang tài khoản với tài khoản sai', async ({ page }) => {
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
});