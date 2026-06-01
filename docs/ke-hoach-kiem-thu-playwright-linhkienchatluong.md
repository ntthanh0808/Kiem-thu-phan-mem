# Kế hoạch kiểm thử Playwright cho linhkienchatluong.vn

## 1. Mục tiêu kiểm thử

Xác minh các luồng người dùng quan trọng hoạt động đúng trên website `https://linhkienchatluong.vn/`:

1. **Đăng nhập / Đăng xuất** - 7 test cases
2. **Đăng ký tài khoản** - 10 test cases
3. **Tìm kiếm sản phẩm** - 6 test cases
4. **Giỏ hàng** - 5 test cases
5. **Quản lý tài khoản** - 12 test cases

**Tổng cộng: 40 test cases** được kiểm thử end-to-end trên trình duyệt thật bằng Playwright.

## 2. Chiến lược kiểm thử

### Loại kiểm thử

| Loại kiểm thử       | Mục đích                                                         | Số lượng |
| ------------------- | ---------------------------------------------------------------- | -------- |
| Smoke test          | Kiểm tra nhanh website có hoạt động cơ bản không                 | 5 TCs    |
| Functional E2E test | Kiểm tra từng chức năng chính                                    | 25 TCs   |
| Negative test       | Kiểm tra lỗi nhập liệu, đăng nhập sai, tìm kiếm không có kết quả | 8 TCs    |
| Security test       | Kiểm tra bảo mật (truy cập trang tài khoản khi chưa đăng nhập)   | 2 TCs    |

### Trình duyệt

- ✅ **Chromium** (Chrome/Edge) - Bắt buộc
- ✅ **Firefox** - Bắt buộc
- ❌ **WebKit** (Safari) - Không test

### Chế độ chạy

- **Workers:** 1 (chạy tuần tự để tránh conflict)
- **Retry:** 0 lần (không retry để phát hiện lỗi thật)
- **Timeout:** 30 giây/test
- **Screenshot:** Chỉ khi fail
- **Video:** Tắt (để tăng tốc độ)

## 3. Chuẩn bị dữ liệu kiểm thử

### Tài khoản test

Dự án sử dụng **User Management System** tự động:

| Loại tài khoản                 | Cách tạo                                | File lưu trữ           |
| ------------------------------ | --------------------------------------- | ---------------------- |
| Tài khoản mới (random)         | `testUsers.new()`                       | `fixtures/users-db.json` |
| Tài khoản đã tồn tại           | `testUsers.existing` (từ `.env`)        | -                      |
| Tài khoản đầu tiên trong DB    | `testUsers.getFirst()`                  | `fixtures/users-db.json` |
| Tài khoản random từ DB         | `testUsers.getRandom()`                 | `fixtures/users-db.json` |

**Tính năng đặc biệt:**
- ✅ Tự động tạo user với thông tin tiếng Việt (tên, địa chỉ)
- ✅ Tự động lưu vào `users-db.json`
- ✅ Tự động cập nhật DB khi thông tin thay đổi
- ✅ Generate email, SĐT, mật khẩu random

### Authentication State

Dự án sử dụng **auth.setup.ts** để:
- Đăng nhập 1 lần trước khi chạy test suite
- Lưu session vào `.auth/user.json`
- Tái sử dụng session cho các test cần đăng nhập (account, cart, search)
- **Login tests KHÔNG dùng auth state** (test đăng nhập thật)
- **Register tests KHÔNG dùng auth state** (test đăng ký khi chưa đăng nhập)

### Dữ liệu sản phẩm

File `fixtures/products.ts` chứa từ khóa tìm kiếm:

| Từ khóa             | Kỳ vọng                               | Test case |
| ------------------- | ------------------------------------- | --------- |
| `arduino`           | Có kết quả                            | SEARCH-001, CART-001-005 |
| `esp32`             | Có kết quả                            | CART-001 |
| `xyzkhongtontai123` | Không có kết quả                      | SEARCH-002 |
| Chuỗi rỗng          | Không lỗi server                      | SEARCH-003 |
| `@#$%^&*`           | Không lỗi server                      | SEARCH-004 |

## 4. Kế hoạch test case chi tiết

## A. Đăng nhập / Đăng xuất (7 TCs)

### LOGIN-001: Đăng nhập thành công ✅

**Mục tiêu:** Người dùng có tài khoản có thể đăng nhập.

**Bước kiểm thử:**
1. Mở trang chủ
2. Click "Đăng nhập"
3. Nhập số điện thoại/email hợp lệ
4. Nhập mật khẩu đúng
5. Click "Đăng nhập"

**Kết quả mong đợi:**
- Đăng nhập thành công
- Không còn ở trang đăng nhập
- Tên người dùng hiển thị trên header

---

### LOGIN-002: Đăng nhập với mật khẩu sai ✅

**Bước kiểm thử:**
1. Nhập tài khoản hợp lệ
2. Nhập mật khẩu sai
3. Click "Đăng nhập"

**Kết quả mong đợi:**
- Không đăng nhập được
- Vẫn ở trang đăng nhập

---

### LOGIN-003: Đăng nhập với tài khoản không tồn tại ✅

**Kết quả mong đợi:**
- Không đăng nhập được
- Vẫn ở trang đăng nhập

---

### LOGIN-004: Đăng nhập với email trống ✅

**Kết quả mong đợi:**
- Validation fail
- Vẫn ở trang đăng nhập

---

### LOGIN-005: Đăng nhập với mật khẩu trống ✅

**Kết quả mong đợi:**
- Validation fail
- Vẫn ở trang đăng nhập

---

### LOGIN-006: Đăng nhập với cả email và mật khẩu trống ✅

**Kết quả mong đợi:**
- Validation fail
- Vẫn ở trang đăng nhập

---

### LOGIN-007: Đăng xuất thành công ✅

**Bước kiểm thử:**
1. Đăng nhập thành công
2. Click vào tên người dùng
3. Click "Thoát khỏi tài khoản"

**Kết quả mong đợi:**
- Đăng xuất thành công
- Nút "Đăng nhập" xuất hiện lại

---

## B. Đăng ký tài khoản (10 TCs)

### REGISTER-001: Đăng ký tài khoản mới thành công ✅

**Mục tiêu:** Người dùng mới có thể tạo tài khoản.

**Bước kiểm thử:**

1. Mở trang chủ
2. Vào trang đăng ký
3. Nhập họ tên
4. Nhập email/số điện thoại hợp lệ
5. Nhập mật khẩu hợp lệ
6. Xác nhận mật khẩu nếu có
7. Bấm nút đăng ký

**Kết quả mong đợi:**

- Đăng ký thành công
- Có thông báo thành công hoặc tự động đăng nhập
- Người dùng được chuyển đến trang tài khoản hoặc trang chủ
- Tên/tài khoản người dùng hiển thị trên giao diện

### A2. Đăng ký với email/số điện thoại đã tồn tại

**Mục tiêu:** Website không cho đăng ký trùng tài khoản.

**Bước kiểm thử:**

1. Mở trang đăng ký
2. Nhập email/số điện thoại đã tồn tại
3. Nhập các thông tin còn lại hợp lệ
4. Bấm đăng ký

**Kết quả mong đợi:**

- Không tạo tài khoản mới
- Hiển thị thông báo lỗi rõ ràng

### A3. Đăng ký thiếu thông tin bắt buộc

**Mục tiêu:** Validate form đăng ký.

**Bước kiểm thử:**

1. Mở trang đăng ký
2. Để trống email, mật khẩu hoặc họ tên
3. Bấm đăng ký

**Kết quả mong đợi:**

- Form không được submit
- Trường bắt buộc hiển thị cảnh báo

### A4. Đăng nhập thành công

**Mục tiêu:** Người dùng có tài khoản có thể đăng nhập.

**Bước kiểm thử:**

1. Mở trang đăng nhập
2. Nhập email/số điện thoại hợp lệ
3. Nhập mật khẩu đúng
4. Bấm đăng nhập

**Kết quả mong đợi:**

- Đăng nhập thành công
- Website hiển thị trạng thái đã đăng nhập
- Có thể truy cập trang tài khoản

### A5. Đăng nhập sai mật khẩu

**Mục tiêu:** Website xử lý đăng nhập sai đúng cách.

**Bước kiểm thử:**

1. Mở trang đăng nhập
2. Nhập tài khoản hợp lệ
3. Nhập mật khẩu sai
4. Bấm đăng nhập

**Kết quả mong đợi:**

- Không đăng nhập
- Hiển thị thông báo lỗi
- Không tạo session đăng nhập

## B. Tìm kiếm sản phẩm

### B1. Tìm kiếm sản phẩm có tồn tại

**Mục tiêu:** Người dùng tìm được sản phẩm theo từ khóa.

**Bước kiểm thử:**

1. Mở trang chủ
2. Nhập từ khóa, ví dụ `arduino`
3. Bấm nút tìm kiếm hoặc nhấn Enter

**Kết quả mong đợi:**

- Trang kết quả tìm kiếm được hiển thị
- Danh sách sản phẩm liên quan xuất hiện
- Từ khóa tìm kiếm vẫn được hiển thị trong ô tìm kiếm hoặc tiêu đề

### B2. Tìm kiếm sản phẩm không tồn tại

**Mục tiêu:** Website xử lý kết quả rỗng hợp lý.

**Bước kiểm thử:**

1. Nhập từ khóa `xyzkhongtontai123`
2. Thực hiện tìm kiếm

**Kết quả mong đợi:**

- Không crash trang
- Hiển thị thông báo không tìm thấy sản phẩm
- Không hiển thị sản phẩm không liên quan

### B3. Tìm kiếm bằng chuỗi rỗng

**Mục tiêu:** Kiểm tra validate ô tìm kiếm.

**Bước kiểm thử:**

1. Để trống ô tìm kiếm
2. Bấm tìm kiếm

**Kết quả mong đợi:**

- Website không lỗi
- Có thể giữ nguyên trang hiện tại hoặc hiển thị cảnh báo
- Không chuyển đến trang kết quả sai

### B4. Tìm kiếm với ký tự đặc biệt

**Mục tiêu:** Kiểm tra robustness và tránh lỗi giao diện.

**Bước kiểm thử:**

1. Nhập `@#$%^&*`
2. Thực hiện tìm kiếm

**Kết quả mong đợi:**

- Website không crash
- Không hiển thị lỗi kỹ thuật
- Có thông báo không tìm thấy nếu không có kết quả

## C. Giỏ hàng

### C1. Thêm sản phẩm vào giỏ hàng từ trang danh sách

**Mục tiêu:** Người dùng thêm sản phẩm vào giỏ hàng.

**Bước kiểm thử:**

1. Tìm kiếm sản phẩm có tồn tại
2. Chọn một sản phẩm
3. Bấm thêm vào giỏ hàng

**Kết quả mong đợi:**

- Sản phẩm được thêm vào giỏ
- Số lượng giỏ hàng tăng
- Có thông báo thêm thành công

### C2. Thêm sản phẩm vào giỏ hàng từ trang chi tiết

**Mục tiêu:** Kiểm tra luồng thêm hàng từ trang chi tiết sản phẩm.

**Bước kiểm thử:**

1. Mở trang chi tiết sản phẩm
2. Chọn số lượng nếu có
3. Bấm thêm vào giỏ hàng

**Kết quả mong đợi:**

- Sản phẩm xuất hiện trong giỏ
- Đúng tên sản phẩm
- Đúng số lượng
- Đúng giá hoặc tổng tiền

### C3. Cập nhật số lượng sản phẩm trong giỏ

**Mục tiêu:** Người dùng có thể thay đổi số lượng.

**Bước kiểm thử:**

1. Mở giỏ hàng
2. Tăng số lượng sản phẩm
3. Kiểm tra tổng tiền
4. Giảm số lượng sản phẩm

**Kết quả mong đợi:**

- Số lượng thay đổi đúng
- Tổng tiền cập nhật đúng
- Không cho nhập số lượng âm hoặc không hợp lệ

### C4. Xóa sản phẩm khỏi giỏ hàng

**Mục tiêu:** Người dùng có thể xóa sản phẩm.

**Bước kiểm thử:**

1. Mở giỏ hàng
2. Bấm xóa sản phẩm
3. Xác nhận nếu có popup

**Kết quả mong đợi:**

- Sản phẩm bị xóa khỏi giỏ
- Tổng tiền cập nhật
- Nếu không còn sản phẩm, hiển thị giỏ hàng trống

### C5. Giỏ hàng vẫn giữ sau khi reload

**Mục tiêu:** Kiểm tra persistence của giỏ hàng.

**Bước kiểm thử:**

1. Thêm sản phẩm vào giỏ
2. Reload trang
3. Mở lại giỏ hàng

**Kết quả mong đợi:**

- Sản phẩm vẫn còn trong giỏ nếu website có cơ chế lưu giỏ
- Nếu yêu cầu đăng nhập mới lưu giỏ, cần kiểm tra theo logic thực tế

## D. Thay đổi thông tin tài khoản

### D1. Cập nhật thông tin cá nhân thành công

**Mục tiêu:** Người dùng đã đăng nhập có thể sửa thông tin.

**Bước kiểm thử:**

1. Đăng nhập
2. Vào trang tài khoản
3. Chọn chỉnh sửa thông tin
4. Cập nhật họ tên hoặc số điện thoại
5. Lưu thay đổi

**Kết quả mong đợi:**

- Hiển thị thông báo cập nhật thành công
- Thông tin mới được lưu
- Reload trang vẫn thấy thông tin mới

### D2. Cập nhật với dữ liệu không hợp lệ

**Mục tiêu:** Validate form thông tin tài khoản.

**Bước kiểm thử:**

1. Đăng nhập
2. Vào trang tài khoản
3. Nhập số điện thoại sai định dạng
4. Bấm lưu

**Kết quả mong đợi:**

- Không lưu thông tin sai
- Hiển thị thông báo lỗi tại trường sai

### D3. Bỏ trống trường bắt buộc

**Mục tiêu:** Kiểm tra validation.

**Bước kiểm thử:**

1. Xóa họ tên hoặc số điện thoại nếu là bắt buộc
2. Bấm lưu

**Kết quả mong đợi:**

- Không submit thành công
- Hiển thị cảnh báo trường bắt buộc

### D4. Người chưa đăng nhập truy cập trang tài khoản

**Mục tiêu:** Kiểm tra bảo vệ trang tài khoản.

**Bước kiểm thử:**

1. Xóa session hoặc mở browser context mới
2. Truy cập trực tiếp trang tài khoản

**Kết quả mong đợi:**

- Bị chuyển về trang đăng nhập
- Không xem được thông tin tài khoản

## 5. Cấu trúc Playwright đề xuất

```text
tests/
  auth.spec.ts
  search.spec.ts
  cart.spec.ts
  account.spec.ts

fixtures/
  test-users.ts
  products.ts

pages/
  home.page.ts
  login.page.ts
  register.page.ts
  search.page.ts
  product.page.ts
  cart.page.ts
  account.page.ts

playwright.config.ts
```

## 6. Ưu tiên thực hiện

| Ưu tiên | Test                             |
| ------- | -------------------------------- |
| P0      | Đăng nhập thành công             |
| P0      | Tìm kiếm sản phẩm có tồn tại     |
| P0      | Thêm sản phẩm vào giỏ hàng       |
| P0      | Xem/cập nhật thông tin tài khoản |
| P1      | Đăng ký thành công               |
| P1      | Xóa/cập nhật số lượng giỏ hàng   |
| P1      | Đăng nhập sai mật khẩu           |
| P2      | Tìm kiếm ký tự đặc biệt          |
| P2      | Validate dữ liệu tài khoản       |

## 7. Playwright test suites đề xuất

### `auth.spec.ts`

- should register a new account successfully
- should show error when registering with existing email or phone
- should login successfully with valid credentials
- should reject invalid password
- should require mandatory registration fields

### `search.spec.ts`

- should search existing product by keyword
- should show empty state for unknown keyword
- should handle empty search safely
- should handle special characters safely

### `cart.spec.ts`

- should add product to cart from product detail page
- should update product quantity in cart
- should remove product from cart
- should keep cart after page reload if supported

### `account.spec.ts`

- should update account profile successfully
- should validate invalid phone number
- should require mandatory profile fields
- should redirect guest user from account page to login page

## 8. Tiêu chí hoàn thành

Bộ kiểm thử được xem là đạt khi:

- Các test P0 chạy ổn định trên Chromium
- Không phụ thuộc dữ liệu ngẫu nhiên ngoài tầm kiểm soát
- Có cơ chế tạo hoặc dùng tài khoản test riêng
- Test không làm ảnh hưởng tài khoản thật hoặc đơn hàng thật
- Có screenshot/video/trace khi test fail
- Có thể chạy bằng lệnh CI:

```bash
npx playwright test
```

## 9. Rủi ro cần lưu ý

| Rủi ro                                   | Cách xử lý                                                          |
| ---------------------------------------- | ------------------------------------------------------------------- |
| Website có CAPTCHA khi đăng ký/đăng nhập | Cần tài khoản test có sẵn hoặc môi trường test riêng                |
| OTP qua email/SMS                        | Không nên automate full OTP trên production nếu không có API hỗ trợ |
| Dữ liệu sản phẩm thay đổi                | Chọn sản phẩm ổn định hoặc seed dữ liệu test                        |
| Giá/số lượng tồn kho thay đổi            | Assert linh hoạt theo UI, không hard-code quá nhiều                 |
| Website production có đơn hàng thật      | Không test thanh toán thật nếu chưa được phép                       |
