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
│   ├── product.page.ts
│   ├── cart.page.ts
│   └── account.page.ts
├── tests/              # Test specs
│   ├── auth.spec.ts
│   ├── search.spec.ts
│   ├── cart.spec.ts
│   └── account.spec.ts
├── fixtures/           # Test data
│   ├── test-users.ts
│   └── products.ts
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
TEST_USER_EMAIL=your_test_email@example.com
TEST_USER_PASSWORD=your_password
TEST_USER_PHONE=0912345678
TEST_USER_NAME=Your Name
```

## Chạy tests

```bash
# Chạy tất cả tests
npm test

# Chạy tests với UI mode
npm run test:ui

# Chạy tests với headed mode
npm run test:headed

# Chạy smoke tests
npm run test:smoke

# Chạy từng test suite
npm run test:auth
npm run test:search
npm run test:cart
npm run test:account

# Debug mode
npm run test:debug

# Xem report
npm run report
```

## Test Coverage

### Authentication (auth.spec.ts)
- ✅ AUTH-006: Đăng nhập thành công
- ✅ AUTH-007: Đăng nhập sai mật khẩu
- ✅ AUTH-008: Đăng nhập tài khoản không tồn tại
- ✅ AUTH-001: Đăng ký tài khoản mới
- ✅ AUTH-003: Đăng ký thiếu thông tin
- ✅ AUTH-009: Đăng xuất

### Search (search.spec.ts)
- ✅ SEARCH-001: Tìm kiếm sản phẩm có tồn tại
- ✅ SEARCH-002: Tìm kiếm sản phẩm không tồn tại
- ✅ SEARCH-003: Tìm kiếm chuỗi rỗng
- ✅ SEARCH-004: Tìm kiếm ký tự đặc biệt
- ✅ SEARCH-006: Mở chi tiết sản phẩm

### Cart (cart.spec.ts)
- ✅ CART-001: Thêm sản phẩm vào giỏ
- ✅ CART-003: Xem giỏ hàng
- ✅ CART-004: Tăng số lượng
- ✅ CART-005: Giảm số lượng
- ✅ CART-006: Xóa sản phẩm
- ✅ CART-008: Giỏ hàng sau reload

### Account (account.spec.ts)
- ✅ ACCOUNT-001: Truy cập trang tài khoản
- ✅ ACCOUNT-002: Cập nhật họ tên
- ✅ ACCOUNT-003: Cập nhật số điện thoại
- ✅ ACCOUNT-004: Validate số điện thoại
- ✅ ACCOUNT-005: Validate trường bắt buộc
- ✅ ACCOUNT-006: Bảo vệ trang tài khoản
- ✅ ACCOUNT-007: Dữ liệu sau reload

## Browsers

Tests chạy trên 3 browsers:
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

## CI/CD

Project đã được cấu hình sẵn cho CI/CD với:
- Retry: 2 lần khi fail
- Screenshot khi fail
- Video khi fail
- Trace on first retry

## Lưu ý

- Không test thanh toán thật trên production
- Sử dụng tài khoản test riêng
- Locators có thể cần điều chỉnh theo giao diện thực tế
- Một số tests có thể cần CAPTCHA bypass hoặc môi trường test riêng
