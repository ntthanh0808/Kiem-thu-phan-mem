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
    expect(false, `❌ [ACCOUNT-002] Lỗi: Cập nhật tên không thành công`).toBe(true);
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
    console.log(`⚠️ [ACCOUNT-003] Lỗi hệ thống: Họ tên bị trống vẫn chấp nhận`);
    // Đồng bộ tên mới về users-db.json để lần chạy tiếp theo dùng đúng
    testUsers.update(firstUser.phone, { name: '' });
    expect(false, `❌ [ACCOUNT-003] Lỗi: Họ tên bị trống vẫn chấp nhận`).toBe(true);
  }

  else {
    console.log(`✅ [ACCOUNT-003] Hệ thống không chấp nhận để trống họ tên`);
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
    console.log(`✅ [ACCOUNT-004] Cập nhật SĐT thành công: ${oldPhone} → ${newPhone}`);
    // Đồng bộ số điện thoại mới về users-db.json để lần chạy tiếp theo dùng đúng
    testUsers.update(oldPhone, { phone: newPhone });
  }

  else {
    console.log(`⚠️ [ACCOUNT-004] Lỗi hệ thống: Cập nhật SĐT không thành công`);
    expect(false, `❌ [ACCOUNT-004] Lỗi: Cập nhật SĐT không thành công`).toBe(true);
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
    console.warn(`⚠️  [ACCOUNT-005] Lỗi hệ thống: SĐT "${invalidPhone}" được chấp nhận`);
    expect(false, `❌ [ACCOUNT-005] Lỗi: Cập nhật SĐT thành công"${invalidPhone}"`).toBe(true);
  }
  else {
    // Trang giữ nguyên → ĐÚNG
    console.log(`✅ [ACCOUNT-005] SĐT "${invalidPhone}" bị từ chối`);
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
    console.log(`⚠️ [ACCOUNT-006] Lỗi hệ thống: Cho phép để trống số điện thoại`);
    // Đồng bộ số điện thoại mới về users-db.json để lần chạy tiếp theo dùng đúng
    testUsers.update(oldPhone, { phone: '' });
    expect(false, `❌ [ACCOUNT-006] Lỗi: Cho phép để trống số điện thoại`).toBe(true);
  }

  else {
    console.log(`✅ [ACCOUNT-006] Hệ thống không chấp nhận để trống số điện thoại`);
  }

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});

test('ACCOUNT-007: Cập nhật email thành công', async ({ page }) => {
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

  // Chờ thông báo thành công xuất hiện (tối đa 5s)
  const successText = page.getByText('Thông tin đã được thay đổi');
  const isSuccess = await successText
    .waitFor({ state: 'visible', timeout: 5000 })
    .then(() => true)
    .catch(() => false);

  if (isSuccess) {
    console.log(`✅ [ACCOUNT-007] Cập nhật email thành công: "${oldEmail}" → "${newEmail}"`);
    // Đồng bộ email mới về users-db.json để lần chạy tiếp theo dùng đúng
    testUsers.update(firstUser.phone, { email: newEmail });
  } else {
    console.warn(`⚠️ [ACCOUNT-007] Lỗi hệ thống: Cập nhật Email không thành công`);
    expect(false, `❌ [ACCOUNT-007] Lỗi: Cập nhật Email không thành công`).toBe(true);
  }

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});

test('ACCOUNT-008: Cập nhật với email không hợp lệ', async ({ page }) => {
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
    console.warn(`⚠️  [ACCOUNT-008] Lỗi hệ thống: Email "${invalidEmail}" được chấp nhận`);
    expect(false, `❌ [ACCOUNT-008] Lỗi: Cập nhật Email thành công "${invalidEmail}"`).toBe(true);
  } else {
    // Trang giữ nguyên → ĐÚNG
    console.log(`✅ [ACCOUNT-008] Email "${invalidEmail}" bị từ chối`);
  }

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});

test('ACCOUNT-009: Để trống email', async ({ page }) => {
  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  const urlBefore = page.url();

  await page.locator('#Control1_ctl00_ctl00_txtemail').fill('');
  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  // Chờ để trang phản hồi (3s)
  await page.waitForTimeout(3000);

  // Kiểm tra thông báo thành công KHOONG xuất hiện
  const successText = page.getByText('Thông tin đã được thay đổi');
  const hasSuccess = await successText.isVisible().catch(() => false);

  // Kiểm tra URL không thay đổi (trang không reload về trang khác)
  const urlAfter = page.url();
  const hasUrlChanged = urlAfter !== urlBefore;

  if (hasSuccess || hasUrlChanged) {
    // Lỗi hệ thống: Email không hợp lệ bị chấp nhận
    // Vẫn cập nhật DB để các test sau không bị broken khi login
    console.warn(`✅ [ACCOUNT-009] Hệ thống cho phép để trống Email`);
    testUsers.update(firstUser.phone, { email: '' });
  }
  else {
    console.warn(`⚠️ [ACCOUNT-009] Hệ thống không cho phép để trống Email`);
  }

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});

test('ACCOUNT-010: Cập nhật địa chỉ thành công', async ({ page }) => {
  const firstUser = testUsers.getFirst();
  if (!firstUser) throw new Error('Không tìm thấy tài khoản nào trong users-db.json');

  await page.getByRole('button', { name: 'Sửa thông tin' }).click();

  // Chọn địa chỉ mới (Việt Nam > Hồ Chí Minh > Quận 1)
  await page.locator('#Control1_ctl00_ctl00_ddlcountry').selectOption({ label: 'Hà Nội' });

  // Chờ dropdown tỉnh/thành load
  await page.waitForTimeout(1000);
  await page.locator('#Control1_ctl00_ctl00_ddlstate').selectOption({ label: 'quận Ba Đình' });

  // Chờ dropdown quận/huyện load
  await page.waitForTimeout(1000);
  await page.locator('#Control1_ctl00_ctl00_ddlcity').selectOption({ label: 'phường Điện Biên' });

  // Điền địa chỉ chi tiết
  await page.locator('#Control1_ctl00_ctl00_txtaddress').fill('số 1 Hùng Vương, Điện Biên, Ba Đình, Hà Nội');

  await page.getByRole('button', { name: 'Lưu thông tin' }).click();

  // Chờ thông báo thành công xuất hiện (tối đa 5s)
  const successText = page.getByText('Thông tin đã được thay đổi');
  const isSuccess = await successText
    .waitFor({ state: 'visible', timeout: 5000 })
    .then(() => true)
    .catch(() => false);

  if (isSuccess) {
    console.log(`✅ [ACCOUNT-010] Cập nhật địa chỉ thành công`);
    // Đồng bộ địa chỉ mới về users-db.json
    testUsers.update(firstUser.phone, { address: 'số 1 Hùng Vương, Điện Biên, Ba Đình, Hà Nội' });
  } else {
    console.warn(`⚠️  [ACCOUNT-010] Lỗi hệ thống: Cập nhật địa chỉ không thành công`);
    expect(false, `❌ [ACCOUNT-010] Lỗi: Cập nhật địa chỉ không thành công`).toBe(true);
  }

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});


test('ACCOUNT-011: Để trống địa chỉ', async ({ page }) => {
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
    console.log(`✅ [ACCOUNT-011] Hệ thống cho phép để trống các trường địa chỉ`);
  } else {
    console.log(`⚠️ [ACCOUNT-011] Hệ thống yêu cầu nhập địa chỉ`);
  }

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});

test('ACCOUNT-012: Người chưa đăng nhập không xem được thông tin tài khoản', async ({ page, context }) => {
  // Xóa tất cả cookies và storage để đảm bảo không có session
  await context.clearCookies();
  await page.goto('https://linhkienchatluong.vn/');
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  // Truy cập trực tiếp URL trang tài khoản mà không đăng nhập
  await page.goto('https://linhkienchatluong.vn/sua-thong-tin-thanh-vien.aspx');

  // Chờ trang xử lý (3s)
  await page.waitForTimeout(3000);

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

  // Chờ 3s để xem kết quả
  await page.waitForTimeout(3000);
});


// test('ACCOUNT-012: Người chưa đăng nhập không xem được menu tài khoản', async ({ page, context }) => {
//   // Xóa tất cả cookies và storage để đảm bảo không có session
//   await context.clearCookies();
//   await page.goto('https://linhkienchatluong.vn/');
//   await page.evaluate(() => {
//     localStorage.clear();
//     sessionStorage.clear();
//   });

//   // Chờ trang load xong
//   await page.waitForLoadState('domcontentloaded');
//   await page.waitForTimeout(2000);

//   // Kiểm tra menu "Thông tin tài khoản" có xuất hiện không
//   const accountMenu = page.getByRole('link', { name: 'Thông tin tài khoản' });
//   const hasAccountMenu = await accountMenu.isVisible().catch(() => false);

//   // Kiểm tra có menu user (tên người dùng) không
//   const userMenus = await page.locator('a[href*="sua-thong-tin"], a[href*="account"], a[href*="profile"]').count();

//   if (!hasAccountMenu && userMenus === 0) {
//     console.log(`✅ [ACCOUNT-012] Không hiển thị menu "Thông tin tài khoản" khi chưa đăng nhập - ĐÚNG`);
//     expect(hasAccountMenu).toBe(false);
//   } else {
//     console.error(`❌ [ACCOUNT-012] LỖI BẢO MẬT: Menu "Thông tin tài khoản" vẫn hiển thị khi chưa đăng nhập!`);
//     expect(false, `❌ [ACCOUNT-012] Lỗi: Menu tài khoản hiển thị khi chưa đăng nhập`).toBe(true);
//   }

//   // Chờ 3s để xem kết quả
//   await page.waitForTimeout(3000);
// }); 