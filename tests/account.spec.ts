import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { testUsers } from '../fixtures/test-users';

// Helper function: Kiểm tra thông báo cập nhật thành công
async function checkUpdateSuccess(page: any): Promise<boolean> {
  const successText = page.getByText('Thông tin đã được thay đổi');
  return await successText
    .waitFor({ state: 'visible', timeout: 5000 })
    .then(() => true)
    .catch(() => false);
}

// Helper function: Điều hướng vào trang tài khoản (dùng cho tất cả tests)
async function goToAccountPage(page: any) {
  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  const homePage = new HomePage(page);
  await homePage.goto('/');

  const firstName = firstUser.name.split(' ')[0];
  await page.getByRole('link', { name: new RegExp(firstName, 'i') }).first().click();
  await page.getByRole('link', { name: 'Thông tin tài khoản' }).click();
}

// ACCOUNT-001: Dùng tài khoản đầu tiên từ users-db.json
test('ACCOUNT-001: Truy cập trang tài khoản sau khi đăng nhập', async ({ page }) => {
  await goToAccountPage(page);

  // URL thực tế của trang: sua-thong-tin-thanh-vien.aspx
  await expect(page).toHaveURL(/account|profile|dashboard|sua-thong-tin|thanh-vien/);

});

test('ACCOUNT-002: Cập nhật tên thành công', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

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
  await page.locator('#Control1_ctl00_ctl00_ddlgioithinh').selectOption('Nam');
  await page.getByRole('textbox', { name: 'Ngày / Tháng / Năm' }).click();
  await page.getByRole('textbox', { name: 'Ngày / Tháng / Năm' }).fill('12/12/2003');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  const isSuccess = await checkUpdateSuccess(page);

  if (isSuccess) {
    console.log(`✅ [ACCOUNT-002] Cập nhật tên thành công: "${newName}"`);
    testUsers.update(firstUser.phone, { name: newName });
  } else {
    console.log(`⚠️ [ACCOUNT-002] Lỗi hệ thống: Cập nhật tên không thành công`);
    expect(false, `❌ [ACCOUNT-002] Lỗi: Cập nhật tên không thành công`).toBe(true);
  }

});

test('ACCOUNT-003: Để trống họ tên', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  await page.locator('#Control1_ctl00_ctl00_txtname').fill('');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  const isSuccess = await checkUpdateSuccess(page);

  if (isSuccess) {
    await page.locator('#Control1_ctl00_ctl00_txtname').fill('Nguyễn Văn A');
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();
    testUsers.update(firstUser.phone, { name: 'Nguyễn Văn A' });
    console.log(`⚠️ [ACCOUNT-003] Lỗi hệ thống: Họ tên để trống vẫn chấp nhận`);
    expect(false, `❌ [ACCOUNT-003] Lỗi: Họ tên để trống vẫn chấp nhận`).toBe(true);
  } else {
    console.log(`✅ [ACCOUNT-003] Hệ thống không chấp nhận để trống họ tên`);
  }
});

test('ACCOUNT-004: Cập nhật số điện thoại thành công', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  const oldPhone = firstUser.phone;
  const newPhone = '0' + Math.floor(Math.random() * 1_000_000_000).toString().padStart(9, '0');

  await page.locator('#Control1_ctl00_ctl00_txtphone').fill(newPhone);
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  const isSuccess = await checkUpdateSuccess(page);

  if (isSuccess) {
    console.log(`✅ [ACCOUNT-004] Cập nhật SĐT thành công: ${oldPhone} → ${newPhone}`);
    testUsers.update(oldPhone, { phone: newPhone });
  } else {
    console.log(`⚠️ [ACCOUNT-004] Lỗi hệ thống: Cập nhật SĐT không thành công`);
    expect(false, `❌ [ACCOUNT-004] Lỗi: Cập nhật SĐT không thành công`).toBe(true);
  }

});

test('ACCOUNT-005: Cập nhật với số điện thoại đã tồn tại', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  const invalidPhone = '0869714808';
  await page.locator('#Control1_ctl00_ctl00_txtphone').fill(invalidPhone);
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  await page.waitForTimeout(1000);

  const hasSuccess = await checkUpdateSuccess(page);

  if (hasSuccess) {
    testUsers.update(firstUser.phone, { phone: invalidPhone });
    console.warn(`⚠️  [ACCOUNT-005] Lỗi hệ thống: SĐT tồn tại được chấp nhận`);
    expect(false, `❌ [ACCOUNT-005] Lỗi: Cập nhật thành công SĐT đã tồn tại`).toBe(true);
  } else {
    console.log(`✅ [ACCOUNT-005] SĐT "${invalidPhone}" bị từ chối`);
  }

});

test('ACCOUNT-006: Để trống số điện thoại', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  const oldPhone = firstUser.phone;

  await page.locator('#Control1_ctl00_ctl00_txtphone').fill('');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  const isSuccess = await checkUpdateSuccess(page);

  if (isSuccess) {
    await page.locator('#Control1_ctl00_ctl00_txtphone').fill('0123654124');
    await page.getByRole('button', { name: 'Lưu thông tin' }).click();
    testUsers.update(oldPhone, { phone: '0123654124' });
    console.log(`⚠️ [ACCOUNT-006] Lỗi hệ thống: Cho phép để trống số điện thoại`);
    expect(false, `❌ [ACCOUNT-006] Lỗi: Cho phép để trống số điện thoại`).toBe(true);
  } else {
    console.log(`✅ [ACCOUNT-006] Hệ thống không chấp nhận để trống số điện thoại`);
  }

});

test('ACCOUNT-007: Cập nhật email thành công', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  // Random email mới (đảm bảo chưa tồn tại)
  const timestamp = Date.now();
  const randomNum = Math.floor(Math.random() * 10000);
  const newEmail = `testuser${timestamp}${randomNum}@example.com`;
  const oldEmail = firstUser.email || 'N/A';

  await page.locator('#Control1_ctl00_ctl00_txtemail').fill(newEmail);
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  const isSuccess = await checkUpdateSuccess(page);

  if (isSuccess) {
    console.log(`✅ [ACCOUNT-007] Cập nhật email thành công: "${newEmail}"`);
    testUsers.update(firstUser.phone, { email: newEmail });
  } else {
    console.warn(`⚠️ [ACCOUNT-007] Lỗi hệ thống: Cập nhật Email không thành công`);
    expect(false, `❌ [ACCOUNT-007] Lỗi: Cập nhật Email không thành công`).toBe(true);
  }

});

test('ACCOUNT-008: Cập nhật với email đã tồn tại', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  const invalidEmail = 'nguyenthanh08082004@gmail.com';
  await page.locator('#Control1_ctl00_ctl00_txtemail').fill(invalidEmail);
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  await page.waitForTimeout(1000);

  const hasSuccess = await checkUpdateSuccess(page);

  if (hasSuccess) {
    testUsers.update(firstUser.phone, { email: invalidEmail });
    console.warn(`⚠️  [ACCOUNT-008] Lỗi hệ thống: Email tồn tại được chấp nhận`);
    expect(false, `❌ [ACCOUNT-008] Lỗi: Cập nhật thành công Email đã tồn tại`).toBe(true);
  } else {
    console.log(`✅ [ACCOUNT-008] Email "${invalidEmail}" bị từ chối`);
  }
});

test('ACCOUNT-009: Để trống email', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  await page.locator('#Control1_ctl00_ctl00_txtemail').fill('');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  await page.waitForTimeout(1000);

  const hasSuccess = await checkUpdateSuccess(page);

  if (hasSuccess) {
    console.log(`✅ [ACCOUNT-009] Hệ thống cho phép để trống Email`);
    testUsers.update(firstUser.phone, { email: '' });
  } else {
    console.warn(`⚠️ [ACCOUNT-009] Hệ thống không cho phép để trống Email`);
  }
});

test('ACCOUNT-010: Cập nhật địa chỉ thành công', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');
  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  // Chọn địa chỉ mới (Việt Nam > Hồ Chí Minh > Quận 1)
  await page.locator('#Control1_ctl00_ctl00_ddlcountry').selectOption({ label: 'Hà Nội' });

  // Chờ dropdown tỉnh/thành load
  await page.waitForTimeout(2000);
  await page.locator('#Control1_ctl00_ctl00_ddlstate').selectOption({ label: 'quận Ba Đình' });

  // Chờ dropdown quận/huyện load
  await page.waitForTimeout(2000);
  await page.locator('#Control1_ctl00_ctl00_ddlcity').selectOption({ label: 'phường Điện Biên' });

  // Điền địa chỉ chi tiết
  await page.locator('#Control1_ctl00_ctl00_txtaddress').fill('số 1 Hùng Vương, Điện Biên, Ba Đình, Hà Nội');

  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  const isSuccess = await checkUpdateSuccess(page);

  if (isSuccess) {
    console.log(`✅ [ACCOUNT-010] Cập nhật địa chỉ thành công`);
    testUsers.update(firstUser.phone, { address: 'số 1 Hùng Vương, Điện Biên, Ba Đình, Hà Nội' });
  } else {
    console.warn(`⚠️  [ACCOUNT-010] Lỗi hệ thống: Cập nhật địa chỉ không thành công`);
    expect(false, `❌ [ACCOUNT-010] Lỗi: Cập nhật địa chỉ không thành công`).toBe(true);
  }

});


test('ACCOUNT-011: Để trống địa chỉ', async ({ page }) => {
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');
  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  // Xóa các trường địa chỉ (select option '0' = không chọn)
  await page.locator('#Control1_ctl00_ctl00_ddlcountry').selectOption('0');
  await page.locator('#Control1_ctl00_ctl00_ddlstate').selectOption('0');
  await page.locator('#Control1_ctl00_ctl00_ddlcity').selectOption('0');

  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  await page.waitForTimeout(1000);

  const hasSuccess = await checkUpdateSuccess(page);

  if (hasSuccess) {
    console.log(`⚠️ [ACCOUNT-011] Hệ thống cho phép để trống các trường địa chỉ`);
  } else {
    console.log(`✅ [ACCOUNT-011] Hệ thống yêu cầu nhập địa chỉ`);
  }

});

test('ACCOUNT-012: Chưa đăng nhập không xem được thông tin tài khoản', async ({ page, context }) => {
  // Xóa tất cả cookies và storage để đảm bảo không có session
  await context.clearCookies();
  await page.goto('https://linhkienchatluong.vn/');
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  // Truy cập trực tiếp URL trang tài khoản mà không đăng nhập
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  await page.waitForTimeout(1000);

  const currentUrl = page.url();

  // Kiểm tra có bị redirect về trang login không
  const isRedirectedToLogin = currentUrl === 'https://linhkienchatluong.vn/Dang-nhap.aspx';

  // Kiểm tra có ở trang home không (một số website redirect về home)
  const isAtHome = currentUrl === 'https://linhkienchatluong.vn/' ||
    currentUrl === 'https://linhkienchatluong.vn';

  // Kiểm tra form đăng nhập có xuất hiện không
  const loginForm = page.locator('form').filter({ has: page.getByRole('textbox', { name: 'Số điện thoại hoặc Email' }) || page.getByRole('textbox', { name: 'Mật khẩu' }) });
  const hasLoginForm = await loginForm.isVisible().catch(() => false);

  // Kiểm tra có thể xem thông tin tài khoản không (LỖI BẢO MẬT)
  const accountInfoFields = page.locator('#Control1_ctl00_ctl00_txtname, #Control1_ctl00_ctl00_txtphone, #Control1_ctl00_ctl00_txtemail');
  const canSeeAccountInfo = await accountInfoFields.first().isVisible().catch(() => false);

  if (isRedirectedToLogin) {
    console.log(`✅ [ACCOUNT-012] Bị redirect về trang đăng nhập khi chưa đăng nhập`);
    expect(isRedirectedToLogin).toBe(true);
  } else if (isAtHome) {
    console.log(`✅ [ACCOUNT-012] Bị redirect về trang chủ khi chưa đăng nhập`);
    expect(isAtHome).toBe(true);
  } else if (hasLoginForm) {
    console.log(`✅ [ACCOUNT-012] Hiển thị yêu cầu đăng nhập hoặc form đăng nhập`);
    expect(hasLoginForm).toBe(true);
  } else if (canSeeAccountInfo) {
    // LỖI BẢO MẬT NGHIÊM TRỌNG: Có thể xem thông tin tài khoản khi chưa đăng nhập
    console.error(`❌ [ACCOUNT-012] LỖI BẢO MẬT: Có thể xem thông tin tài khoản khi chưa đăng nhập!`);
    expect(false, `❌ [ACCOUNT-012] Lỗi bảo mật: Hệ thống cho phép xem thông tin tài khoản khi chưa đăng nhập`).toBe(true);
  } else {
    // Trang hiển thị nhưng không có thông tin nhạy cảm
    console.log(`✅ [ACCOUNT-012] Không thể xem thông tin tài khoản khi chưa đăng nhập`);
  }

});
