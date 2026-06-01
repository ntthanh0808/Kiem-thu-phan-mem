# Playwright E2E Tests - linhkienchatluong.vn

Project kiểm thử tự động cho website linhkienchatluong.vn sử dụng Playwright.

## Cấu trúc project

```
├── pages/              # Page Object Models
│   ├── base.page.ts
│   ├── home.page.ts
│   ├── login.page.ts
│   ├── register.page.ts
│   ├── search.page.ts
│   └── account.page.ts
├── tests/              # Test specs
│   ├── login.spec.ts       # 7 test cases
│   ├── register.spec.ts    # 10 test cases
│   ├── search.spec.ts      # 6 test cases
│   ├── cart.spec.ts        # 5 test cases
│   └── account.spec.ts     # 12 test cases
├── fixtures/           # Test data
│   ├── test-users.ts       # User management
│   ├── user-generator.ts   # Generate random users
│   ├── users-db.json       # User database
│   └── products.ts         # Product test data
├── playwright.config.ts
└── package.json
```

## Cài đặt

```bash
npm install
npx playwright install
```

## Cấu hình

1. Copy file `.env.example` thành `.env`:
```bash
cp .env.example .env
```

2. Cập nhật thông tin tài khoản test trong file `.env`:
```
TEST_USER_EMAIL=0869714808
TEST_USER_PASSWORD=123456
TEST_USER_PHONE=0869714808
TEST_USER_NAME=Nguyễn Trung Thành
```

## Chạy tests

```bash
# Chạy tất cả tests
npx playwright test

# Chạy tests với UI mode
npx playwright test --ui

# Chạy tests với headed mode (xem browser)
npx playwright test --headed

# Chạy từng test suite
npx playwright test tests/login.spec.ts
npx playwright test tests/register.spec.ts
npx playwright test tests/search.spec.ts
npx playwright test tests/cart.spec.ts
npx playwright test tests/account.spec.ts

# Chạy test cụ thể
npx playwright test -g "LOGIN-001"

# Debug mode
npx playwright test --debug

# Xem report
npx playwright show-report
```

## Test Coverage

**Tổng cộng: 40 test cases**

### Login (login.spec.ts) - 7 test cases
- ✅ LOGIN-001: Đăng nhập thành công
- ✅ LOGIN-002: Đăng nhập với mật khẩu sai
- ✅ LOGIN-003: Đăng nhập với tài khoản không tồn tại
- ✅ LOGIN-004: Đăng nhập với email trống
- ✅ LOGIN-005: Đăng nhập với mật khẩu trống
- ✅ LOGIN-006: Đăng nhập với cả email và mật khẩu trống
- ✅ LOGIN-007: Đăng xuất thành công

### Register (register.spec.ts) - 10 test cases
- ✅ REGISTER-001: Đăng ký tài khoản mới thành công
- ✅ REGISTER-002: Đăng ký với số điện thoại đã tồn tại
- ✅ REGISTER-003: Đăng ký với email đã tồn tại
- ✅ REGISTER-004: Đăng ký thiếu số điện thoại
- ✅ REGISTER-005: Đăng ký thiếu mật khẩu
- ✅ REGISTER-006: Đăng ký thiếu họ tên
- ✅ REGISTER-007: Đăng ký thiếu email
- ✅ REGISTER-008: Đăng ký thiếu địa chỉ
- ✅ REGISTER-009: Đăng ký với email sai định dạng
- ✅ REGISTER-010: Đăng ký với số điện thoại sai định dạng (không phải 10 chữ số)

### Search (search.spec.ts) - 6 test cases
- ✅ SEARCH-001: Tìm kiếm sản phẩm có tồn tại
- ✅ SEARCH-002: Tìm kiếm sản phẩm không tồn tại
- ✅ SEARCH-003: Tìm kiếm với chuỗi rỗng
- ✅ SEARCH-004: Tìm kiếm với ký tự đặc biệt
- ✅ SEARCH-005: Mở chi tiết sản phẩm từ kết quả tìm kiếm
- ✅ SEARCH-006: Từ khóa vẫn được giữ sau khi tìm kiếm

### Cart (cart.spec.ts) - 5 test cases
- ✅ CART-001: Thêm 2 sản phẩm vào giỏ hàng (Arduino + ESP32)
- ✅ CART-002: Xem giỏ hàng sau khi thêm sản phẩm
- ✅ CART-003: Tùy chỉnh số lượng sản phẩm (tăng lên 5)
- ✅ CART-004: Xóa sản phẩm khỏi giỏ hàng
- ✅ CART-005: Giỏ hàng được lưu sau khi tải lại trang

### Account (account.spec.ts) - 12 test cases
- ✅ ACCOUNT-001: Truy cập trang tài khoản sau khi đăng nhập
- ✅ ACCOUNT-002: Cập nhật tên thành công
- ✅ ACCOUNT-003: Cập nhật số điện thoại thành công
- ✅ ACCOUNT-004: Cập nhật với số điện thoại không hợp lệ
- ✅ ACCOUNT-005: Cập nhật với email không hợp lệ
- ✅ ACCOUNT-006: Để trống số điện thoại
- ✅ ACCOUNT-007: Cập nhật email thành công
- ✅ ACCOUNT-008: Cập nhật với email không hợp lệ (duplicate)
- ✅ ACCOUNT-009: Để trống email
- ✅ ACCOUNT-010: Cập nhật địa chỉ thành công
- ✅ ACCOUNT-011: Để trống các trường địa chỉ
- ✅ ACCOUNT-012: Người chưa đăng nhập không xem được trang tài khoản (Security test)

## Browsers

Tests chạy trên 2 browsers:
- ✅ Chromium (Chrome/Edge)
- ✅ Firefox

## Tính năng đặc biệt

### 1. User Management System
- Tự động tạo user mới với thông tin random (tên, email, SĐT, địa chỉ tiếng Việt)
- Lưu user vào `fixtures/users-db.json`
- Tự động cập nhật DB khi thông tin user thay đổi
- Hỗ trợ lấy user đầu tiên, user mới nhất, hoặc random user

### 2. Test Isolation
- Mỗi test case có delay 3 giây để dễ quan sát kết quả
- Account tests dùng `beforeEach` để đăng nhập tự động
- Cart tests dùng raw selectors thay vì Page Object Model

### 3. Data Synchronization
- Khi test cập nhật thông tin (tên, SĐT, email, địa chỉ), tự động sync vào DB
- Đảm bảo test sau dùng đúng thông tin mới nhất

### 4. Smart Validation
- Kiểm tra URL có thay đổi không (detect page reload)
- Kiểm tra thông báo thành công/lỗi
- Log chi tiết kết quả test vào console

## CI/CD

Project đã được cấu hình sẵn cho CI/CD với:
- Workers: 1 (chạy tuần tự)
- Retry: 0 lần (không retry)
- Screenshot: Chỉ khi fail
- Video: Tắt
- Trace: On first retry

## Lưu ý quan trọng

### Về Test Data
- **Không test thanh toán thật** trên production
- Sử dụng tài khoản test riêng trong `.env`
- File `users-db.json` chứa tất cả user đã tạo, **không commit** file này lên Git

### Về Selectors
- Cart tests dùng **raw selectors** (không dùng Page Object)
- Account tests dùng **Page Object Model**
- Một số selector có thể cần điều chỉnh nếu website thay đổi giao diện

### Về Security
- ACCOUNT-012 test bảo mật: Người chưa đăng nhập không được xem trang tài khoản
- Test này xóa cookies và session trước khi chạy

### Về Performance
- Mỗi test có delay 3s ở cuối để dễ quan sát
- Tổng thời gian chạy ~5-7 phút cho 40 test cases

## Troubleshooting

### Lỗi "Không tìm thấy tài khoản"
```bash
# Tạo user mới bằng cách chạy register test
npx playwright test tests/register.spec.ts -g "REGISTER-001"
```

### Lỗi selector không tìm thấy
- Kiểm tra website có thay đổi giao diện không
- Chạy với `--headed` để xem browser
- Dùng Playwright Inspector: `npx playwright test --debug`

### Test chạy quá chậm
- Giảm delay từ 3s xuống 1s trong code
- Tắt headed mode
- Chạy trên 1 browser thay vì 2

## Tài liệu tham khảo

- [Playwright Documentation](https://playwright.dev)
- [Test Cases Document](./test-cases-linhkienchatluong.md)
- [Kế hoạch kiểm thử](./ke-hoach-kiem-thu-playwright-linhkienchatluong.md)
- [Checklist QA](./checklist-qa-linhkienchatluong.md)
