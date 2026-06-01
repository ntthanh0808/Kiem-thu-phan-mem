# Trạng thái dự án Playwright Test - linhkienchatluong.vn

**Ngày cập nhật:** 2024

## Tổng quan

- **Website test:** https://linhkienchatluong.vn
- **Framework:** Playwright + TypeScript
- **Tổng số test cases:** 40
- **Browsers:** Chromium, Firefox
- **Execution mode:** Sequential (workers: 1)

## Cấu trúc dự án

```
KTPM/
├── fixtures/
│   ├── products.ts              # Test data cho sản phẩm
│   ├── test-users.ts            # User management system
│   ├── user-generator.ts        # Generate random Vietnamese users
│   └── users-db.json            # User database (auto-generated)
├── pages/
│   ├── base.page.ts             # Base page class
│   ├── home.page.ts             # Trang chủ
│   ├── login.page.ts            # Trang đăng nhập
│   ├── register.page.ts         # Trang đăng ký
│   ├── search.page.ts           # Trang tìm kiếm
│   └── account.page.ts          # Trang tài khoản
├── tests/
│   ├── login.spec.ts            # 7 test cases
│   ├── register.spec.ts         # 10 test cases
│   ├── search.spec.ts           # 6 test cases
│   ├── cart.spec.ts             # 5 test cases
│   └── account.spec.ts          # 12 test cases
└── playwright.config.ts
```

## Chi tiết test cases

### 1. Login Tests (7 TCs)
| ID | Test Case | Status |
|----|-----------|--------|
| LOGIN-001 | Đăng nhập thành công | ✅ |
| LOGIN-002 | Đăng nhập với mật khẩu sai | ✅ |
| LOGIN-003 | Đăng nhập với tài khoản không tồn tại | ✅ |
| LOGIN-004 | Đăng nhập với email trống | ✅ |
| LOGIN-005 | Đăng nhập với mật khẩu trống | ✅ |
| LOGIN-006 | Đăng nhập với cả email và mật khẩu trống | ✅ |
| LOGIN-007 | Đăng xuất thành công | ✅ |

### 2. Register Tests (10 TCs)
| ID | Test Case | Status |
|----|-----------|--------|
| REGISTER-001 | Đăng ký tài khoản mới thành công | ✅ |
| REGISTER-002 | Đăng ký với số điện thoại đã tồn tại | ✅ |
| REGISTER-003 | Đăng ký với email đã tồn tại | ✅ |
| REGISTER-004 | Đăng ký thiếu số điện thoại | ✅ |
| REGISTER-005 | Đăng ký thiếu mật khẩu | ✅ |
| REGISTER-006 | Đăng ký thiếu họ tên | ✅ |
| REGISTER-007 | Đăng ký thiếu email | ✅ |
| REGISTER-008 | Đăng ký thiếu địa chỉ | ✅ |
| REGISTER-009 | Đăng ký với email sai định dạng | ✅ |
| REGISTER-010 | Đăng ký với SĐT sai định dạng (không phải 10 chữ số) | ✅ |

### 3. Search Tests (6 TCs)
| ID | Test Case | Status |
|----|-----------|--------|
| SEARCH-001 | Tìm kiếm sản phẩm có tồn tại | ✅ |
| SEARCH-002 | Tìm kiếm sản phẩm không tồn tại | ✅ |
| SEARCH-003 | Tìm kiếm với chuỗi rỗng | ✅ |
| SEARCH-004 | Tìm kiếm với ký tự đặc biệt | ✅ |
| SEARCH-005 | Mở chi tiết sản phẩm từ kết quả tìm kiếm | ✅ |
| SEARCH-006 | Từ khóa vẫn được giữ sau khi tìm kiếm | ✅ |

### 4. Cart Tests (5 TCs)
| ID | Test Case | Status | Note |
|----|-----------|--------|------|
| CART-001 | Thêm 2 sản phẩm vào giỏ hàng | ✅ | Arduino + ESP32 |
| CART-002 | Xem giỏ hàng sau khi thêm sản phẩm | ✅ | |
| CART-003 | Tùy chỉnh số lượng sản phẩm | ✅ | Tăng lên 5 |
| CART-004 | Xóa sản phẩm khỏi giỏ hàng | ✅ | Accept dialog |
| CART-005 | Giỏ hàng được lưu sau khi tải lại trang | ✅ | |

**Đặc biệt:** Cart tests dùng **raw selectors** thay vì Page Object Model

### 5. Account Tests (12 TCs)
| ID | Test Case | Status | Note |
|----|-----------|--------|------|
| ACCOUNT-001 | Truy cập trang tài khoản sau khi đăng nhập | ✅ | |
| ACCOUNT-002 | Cập nhật tên thành công | ✅ | Random tên tiếng Việt |
| ACCOUNT-003 | Cập nhật số điện thoại thành công | ✅ | Random 10 chữ số |
| ACCOUNT-004 | Cập nhật với số điện thoại không hợp lệ | ✅ | Hardcoded: 0869714808 |
| ACCOUNT-005 | Cập nhật với email không hợp lệ | ✅ | Hardcoded email |
| ACCOUNT-006 | Để trống số điện thoại | ✅ | |
| ACCOUNT-007 | Cập nhật email thành công | ✅ | Random unique email |
| ACCOUNT-008 | Cập nhật với email không hợp lệ (duplicate) | ✅ | |
| ACCOUNT-009 | Để trống email | ✅ | |
| ACCOUNT-010 | Cập nhật địa chỉ thành công | ✅ | VN > HCM > Q1 |
| ACCOUNT-011 | Để trống các trường địa chỉ | ✅ | |
| ACCOUNT-012 | Người chưa đăng nhập không xem được trang tài khoản | ✅ | Security test |

**Đặc biệt:** 
- Account tests dùng `beforeEach` để auto login
- Dùng user đầu tiên trong DB (không random)
- Tự động sync data vào `users-db.json` khi cập nhật

## Tính năng đặc biệt

### 1. User Management System
```typescript
testUsers.getFirst()        // Lấy user đầu tiên
testUsers.getRandom()       // Lấy user random
testUsers.getLatest()       // Lấy user mới nhất
testUsers.new()             // Tạo user mới và lưu vào DB
testUsers.newWithoutSaving() // Tạo user mới không lưu
testUsers.update(phone, {...}) // Cập nhật user trong DB
```

### 2. Auto Data Sync
Khi test cập nhật thông tin (tên, SĐT, email, địa chỉ), hệ thống tự động:
- Cập nhật vào `users-db.json`
- Đảm bảo test sau dùng đúng data mới

### 3. Test Delay
Mỗi test có delay 3 giây ở cuối để dễ quan sát kết quả:
```typescript
await page.waitForTimeout(3000);
```

### 4. Smart Validation
- Kiểm tra URL có thay đổi không (detect page reload)
- Kiểm tra thông báo thành công/lỗi
- Log chi tiết vào console

## Cách chạy

```bash
# Chạy tất cả tests
npx playwright test

# Chạy 1 file test
npx playwright test tests/login.spec.ts

# Chạy 1 test case cụ thể
npx playwright test -g "LOGIN-001"

# Chạy với UI mode
npx playwright test --ui

# Chạy với headed mode (xem browser)
npx playwright test --headed

# Debug
npx playwright test --debug

# Xem report
npx playwright show-report
```

## Files đã xóa (cleanup)

Các file sau đã bị xóa vì không sử dụng:
- ❌ `global-setup.ts` - Không được config
- ❌ `tests/base.test.ts` - Không được import
- ❌ `pages/product.page.ts` - Không được dùng
- ❌ `pages/cart.page.ts` - Cart tests dùng raw selectors

## Lưu ý quan trọng

### Test Data
- File `users-db.json` chứa tất cả user đã tạo
- **KHÔNG commit** file này lên Git (đã thêm vào .gitignore)
- Tài khoản test mặc định trong `.env`:
  ```
  TEST_USER_PHONE=0869714808
  TEST_USER_PASSWORD=123456
  TEST_USER_NAME=Nguyễn Trung Thành
  ```

### Selectors
- **Account tests:** Dùng Page Object Model
- **Cart tests:** Dùng raw selectors (không dùng POM)
- Một số selector có thể cần điều chỉnh nếu website thay đổi

### Security
- ACCOUNT-012 test bảo mật nghiêm ngặt
- Xóa cookies và session trước khi test
- Kiểm tra không thể xem trang tài khoản khi chưa đăng nhập

### Performance
- Mỗi test có delay 3s → Tổng thời gian ~5-7 phút cho 40 TCs
- Chạy tuần tự (workers: 1) để tránh conflict

## Kết quả mong đợi

Tất cả 40 test cases phải **PASS** trên cả Chromium và Firefox.

Nếu có test **FAIL**, kiểm tra:
1. Website có thay đổi giao diện không?
2. Selector có còn đúng không?
3. Test data có hợp lệ không?
4. Network có ổn định không?

## Liên hệ

Nếu có vấn đề, kiểm tra:
- [README.md](./README.md) - Hướng dẫn chi tiết
- [test-cases-linhkienchatluong.md](./test-cases-linhkienchatluong.md) - Test cases document
- [ke-hoach-kiem-thu-playwright-linhkienchatluong.md](./ke-hoach-kiem-thu-playwright-linhkienchatluong.md) - Kế hoạch kiểm thử
