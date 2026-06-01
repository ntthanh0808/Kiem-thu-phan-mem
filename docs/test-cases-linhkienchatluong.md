# Bảng test case chi tiết cho linhkienchatluong.vn

Website: `https://linhkienchatluong.vn/`
Công cụ automation: Playwright
Phạm vi: Đăng ký/Đăng nhập, Tìm kiếm sản phẩm, Giỏ hàng, Thay đổi thông tin tài khoản
Trạng thái: ✅ Đã triển khai automation

## Quy ước priority

| Priority | Ý nghĩa |
|---|---|
| P0 | Luồng quan trọng nhất, cần chạy trong smoke/regression chính |
| P1 | Luồng quan trọng, nên chạy thường xuyên |
| P2 | Luồng biên/negative, chạy trong regression mở rộng |

## A. Đăng nhập (Login)

**File test:** `tests/login.spec.ts`

| ID | Priority | Test case | Trạng thái | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|---|---|---|---|
| LOGIN-001 | P0 | Đăng nhập thành công | ✅ Pass | Có tài khoản test hợp lệ | Email/SĐT hợp lệ, mật khẩu đúng | 1. Mở trang đăng nhập<br>2. Nhập tài khoản hợp lệ<br>3. Nhập mật khẩu đúng<br>4. Bấm đăng nhập | Đăng nhập thành công; không còn ở trang đăng nhập | ✅ Đăng nhập thành công |
| LOGIN-002 | P0 | Đăng nhập với mật khẩu sai | ✅ Pass | Có tài khoản test hợp lệ | Tài khoản đúng, mật khẩu sai | 1. Mở trang đăng nhập<br>2. Nhập tài khoản đúng<br>3. Nhập mật khẩu sai<br>4. Bấm đăng nhập | Không đăng nhập; vẫn ở trang đăng nhập | ✅ Vẫn ở trang đăng nhập |
| LOGIN-003 | P1 | Đăng nhập với tài khoản không tồn tại | ✅ Pass | Không cần | Email/SĐT chưa đăng ký | 1. Mở trang đăng nhập<br>2. Nhập tài khoản không tồn tại<br>3. Nhập mật khẩu bất kỳ<br>4. Bấm đăng nhập | Không đăng nhập; vẫn ở trang đăng nhập | ✅ Vẫn ở trang đăng nhập |
| LOGIN-004 | P1 | Đăng nhập với email trống | ✅ Pass | Không cần | Email rỗng, mật khẩu hợp lệ | 1. Mở trang đăng nhập<br>2. Để trống email<br>3. Nhập mật khẩu<br>4. Bấm đăng nhập | Không đăng nhập; vẫn ở trang đăng nhập | ✅ Vẫn ở trang đăng nhập |
| LOGIN-005 | P1 | Đăng nhập với mật khẩu trống | ✅ Pass | Không cần | Email hợp lệ, mật khẩu rỗng | 1. Mở trang đăng nhập<br>2. Nhập email<br>3. Để trống mật khẩu<br>4. Bấm đăng nhập | Không đăng nhập; vẫn ở trang đăng nhập | ✅ Vẫn ở trang đăng nhập |
| LOGIN-006 | P1 | Đăng nhập với cả email và mật khẩu trống | ✅ Pass | Không cần | Email rỗng, mật khẩu rỗng | 1. Mở trang đăng nhập<br>2. Để trống cả 2 trường<br>3. Bấm đăng nhập | Không đăng nhập; vẫn ở trang đăng nhập | ✅ Vẫn ở trang đăng nhập |
| LOGIN-007 | P1 | Đăng xuất thành công | ✅ Pass | Người dùng đã đăng nhập | Tài khoản test hợp lệ | 1. Đăng nhập<br>2. Click vào tên người dùng<br>3. Bấm "Thoát khỏi tài khoản" | Người dùng được đăng xuất; hiển thị lại link đăng nhập | ✅ Đăng xuất thành công |

## B. Đăng ký (Register)

**File test:** `tests/register.spec.ts`

| ID | Priority | Test case | Trạng thái | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|---|---|---|---|
| REGISTER-001 | P1 | Đăng ký tài khoản mới thành công | ✅ Pass | Người dùng chưa đăng nhập | Họ tên, email unique, SĐT unique, mật khẩu, địa chỉ hợp lệ | 1. Mở trang đăng ký<br>2. Nhập đầy đủ thông tin hợp lệ<br>3. Bấm đăng ký | Hiển thị "Đăng ký thành công" | ✅ Đăng ký thành công |
| REGISTER-002 | P1 | Đăng ký với số điện thoại đã tồn tại | ✅ Pass | Có SĐT đã đăng ký | SĐT: 0869714808 | 1. Mở trang đăng ký<br>2. Nhập SĐT đã tồn tại<br>3. Nhập thông tin còn lại hợp lệ<br>4. Bấm đăng ký | Hiển thị lỗi "Điện thoại đã được sử dụng" | ✅ Hiển thị lỗi đúng |
| REGISTER-003 | P1 | Đăng ký với email đã tồn tại | ✅ Pass | Có email đã đăng ký | Email: nguyenthanh08082004@gmail.com | 1. Mở trang đăng ký<br>2. Nhập email đã tồn tại<br>3. Nhập thông tin còn lại hợp lệ<br>4. Bấm đăng ký | Hiển thị lỗi "Email đã được sử dụng" | ✅ Hiển thị lỗi đúng |
| REGISTER-004 | P1 | Đăng ký thiếu số điện thoại | ✅ Pass | Người dùng chưa đăng nhập | Bỏ trống SĐT | 1. Mở trang đăng ký<br>2. Để trống SĐT<br>3. Nhập thông tin còn lại<br>4. Bấm đăng ký | Không đăng ký thành công | ✅ Không đăng ký được |
| REGISTER-005 | P1 | Đăng ký thiếu mật khẩu | ✅ Pass | Người dùng chưa đăng nhập | Bỏ trống mật khẩu | 1. Mở trang đăng ký<br>2. Để trống mật khẩu<br>3. Nhập thông tin còn lại<br>4. Bấm đăng ký | Không đăng ký thành công | ✅ Không đăng ký được |
| REGISTER-006 | P1 | Đăng ký thiếu họ tên | ✅ Pass | Người dùng chưa đăng nhập | Bỏ trống họ tên | 1. Mở trang đăng ký<br>2. Để trống họ tên<br>3. Nhập thông tin còn lại<br>4. Bấm đăng ký | Không đăng ký thành công | ✅ Không đăng ký được |
| REGISTER-007 | P1 | Đăng ký thiếu email | ✅ Pass | Người dùng chưa đăng nhập | Bỏ trống email | 1. Mở trang đăng ký<br>2. Để trống email<br>3. Nhập thông tin còn lại<br>4. Bấm đăng ký | Có thể đăng ký thành công (email không bắt buộc) | ✅ Đăng ký thành công |
| REGISTER-008 | P1 | Đăng ký thiếu địa chỉ | ✅ Pass | Người dùng chưa đăng nhập | Bỏ trống địa chỉ | 1. Mở trang đăng ký<br>2. Để trống địa chỉ<br>3. Nhập thông tin còn lại<br>4. Bấm đăng ký | Không đăng ký thành công | ✅ Không đăng ký được |
| REGISTER-009 | P2 | Đăng ký với email sai định dạng | ❌ Fail (Bug) | Người dùng chưa đăng nhập | Email: `abc`, `test@`, `test.com` | 1. Mở trang đăng ký<br>2. Nhập email sai định dạng<br>3. Nhập thông tin còn lại hợp lệ<br>4. Bấm đăng ký | Không đăng ký thành công; hiển thị lỗi định dạng email | ❌ **BUG**: Hệ thống chấp nhận email sai định dạng |
| REGISTER-010 | P2 | Đăng ký với số điện thoại sai định dạng | ✅ Pass | Người dùng chưa đăng nhập | SĐT: `0123@45#$` | 1. Mở trang đăng ký<br>2. Nhập SĐT sai định dạng<br>3. Nhập thông tin còn lại hợp lệ<br>4. Bấm đăng ký | Không đăng ký thành công | ✅ Không đăng ký được |

## C. Tìm kiếm sản phẩm (Search)

**File test:** `tests/search.spec.ts`

| ID | Priority | Test case | Trạng thái | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|---|---|---|---|
| SEARCH-001 | P0 | Tìm kiếm sản phẩm có tồn tại | ✅ Pass | Website có sản phẩm phù hợp | `arduino` | 1. Mở trang chủ<br>2. Nhập từ khóa vào ô tìm kiếm<br>3. Bấm tìm kiếm | Trang kết quả hiển thị; có danh sách sản phẩm liên quan | ✅ Hiển thị sản phẩm (>0) |
| SEARCH-002 | P1 | Tìm kiếm sản phẩm không tồn tại | ✅ Pass | Không cần | `xyzkhongtontai123` | 1. Mở trang chủ<br>2. Nhập từ khóa không tồn tại<br>3. Tìm kiếm | Hiển thị thông báo không tìm thấy | ✅ Hiển thị "Không tìm thấy" |
| SEARCH-003 | P2 | Tìm kiếm chuỗi rỗng | ✅ Pass | Không cần | Rỗng | 1. Để trống ô tìm kiếm<br>2. Bấm tìm kiếm | Website không lỗi; không crash | ✅ Không có lỗi 500 |
| SEARCH-004 | P2 | Tìm kiếm ký tự đặc biệt | ✅ Pass | Không cần | `@#$%^&*` | 1. Nhập ký tự đặc biệt<br>2. Tìm kiếm | Website không crash; không hiển thị lỗi kỹ thuật | ✅ Không có lỗi 500 |
| SEARCH-005 | P1 | Mở chi tiết sản phẩm từ kết quả tìm kiếm | ✅ Pass | Có kết quả tìm kiếm | `arduino` | 1. Tìm kiếm sản phẩm<br>2. Bấm vào sản phẩm đầu tiên | Trang chi tiết sản phẩm mở thành công; URL chứa `_sp` | ✅ Mở chi tiết thành công |

## D. Giỏ hàng (Cart)

**File test:** `tests/cart.spec.ts`

| ID | Priority | Test case | Trạng thái | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|---|---|---|---|
| CART-001 | P0 | Thêm sản phẩm vào giỏ từ trang chi tiết | ✅ Pass | Có sản phẩm còn hàng | Arduino Ethernet W5100, ESP32 | 1. Tìm kiếm sản phẩm<br>2. Mở trang chi tiết<br>3. Bấm "Thêm vào giỏ hàng" | Sản phẩm được thêm vào giỏ | ✅ Thêm thành công |
| CART-002 | P0 | Xem giỏ hàng sau khi thêm sản phẩm | ✅ Pass | Đã thêm sản phẩm vào giỏ | Arduino Ethernet W5100 | 1. Thêm sản phẩm vào giỏ<br>2. Mở trang giỏ hàng | Giỏ hàng hiển thị bảng sản phẩm | ✅ Hiển thị đúng |
| CART-003 | P1 | Tùy chỉnh số lượng sản phẩm trong giỏ | ✅ Pass | Giỏ hàng có ít nhất 1 sản phẩm | Số lượng: 5 | 1. Mở giỏ hàng<br>2. Thay đổi số lượng thành 5<br>3. Nhấn Enter<br>4. Reload trang | Số lượng cập nhật thành 5 | ✅ Cập nhật thành công |
| CART-004 | P1 | Xóa sản phẩm khỏi giỏ hàng | ✅ Pass | Giỏ hàng có ít nhất 1 sản phẩm | Sản phẩm bất kỳ | 1. Mở giỏ hàng<br>2. Bấm nút xóa (.cmdxoa)<br>3. Xác nhận dialog | Số sản phẩm giảm đi 1 | ✅ Xóa thành công |
| CART-005 | P1 | Giỏ hàng được lưu sau khi tải lại trang | ✅ Pass | Đã thêm sản phẩm vào giỏ | Arduino Ethernet W5100 | 1. Thêm sản phẩm vào giỏ<br>2. Reload trang<br>3. Mở lại giỏ hàng | Sản phẩm và số lượng vẫn giữ nguyên | ✅ Giỏ hàng được lưu |

## E. Thay đổi thông tin tài khoản (Account)

**File test:** `tests/account.spec.ts`

| ID | Priority | Test case | Trạng thái | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|---|---|---|---|
| ACCOUNT-001 | P0 | Truy cập trang tài khoản sau đăng nhập | ✅ Pass | Người dùng đã đăng nhập | Tài khoản test hợp lệ | 1. Đăng nhập<br>2. Click vào tên người dùng<br>3. Click "Thông tin tài khoản" | Trang tài khoản mở thành công; URL chứa `sua-thong-tin` hoặc `thanh-vien` | ✅ Mở thành công |
| ACCOUNT-002 | P0 | Cập nhật tên thành công | ✅ Pass | Người dùng đã đăng nhập | Họ tên tiếng Việt random | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Nhập họ tên mới<br>4. Click "Lưu thông tin" | Hiển thị "Thông tin đã được thay đổi" | ✅ Cập nhật thành công |
| ACCOUNT-003 | P1 | Để trống họ tên | ❌ Fail (Bug) | Người dùng đã đăng nhập | Họ tên rỗng | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Xóa họ tên<br>4. Click "Lưu thông tin" | Không cho phép lưu; hiển thị lỗi | ❌ **BUG**: Hệ thống chấp nhận họ tên trống |
| ACCOUNT-004 | P0 | Cập nhật số điện thoại thành công | ✅ Pass | Người dùng đã đăng nhập | SĐT random 10 số | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Nhập SĐT mới<br>4. Click "Lưu thông tin" | Hiển thị "Thông tin đã được thay đổi" | ✅ Cập nhật thành công |
| ACCOUNT-005 | P1 | Cập nhật với số điện thoại đã tồn tại | ❌ Fail (Bug) | Người dùng đã đăng nhập | SĐT: 0869714808 | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Nhập SĐT đã tồn tại<br>4. Click "Lưu thông tin" | Hiển thị lỗi "SĐT đã tồn tại" | ❌ **BUG**: Hệ thống chấp nhận SĐT trùng |
| ACCOUNT-006 | P1 | Để trống số điện thoại | ❌ Fail (Bug) | Người dùng đã đăng nhập | SĐT rỗng | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Xóa SĐT<br>4. Click "Lưu thông tin" | Không cho phép lưu; hiển thị lỗi | ❌ **BUG**: Hệ thống chấp nhận SĐT trống |
| ACCOUNT-007 | P0 | Cập nhật email thành công | ✅ Pass | Người dùng đã đăng nhập | Email unique random | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Nhập email mới<br>4. Click "Lưu thông tin" | Hiển thị "Thông tin đã được thay đổi" | ✅ Cập nhật thành công |
| ACCOUNT-008 | P1 | Cập nhật với email đã tồn tại | ❌ Fail (Bug) | Người dùng đã đăng nhập | Email: nguyenthanh08082004@gmail.com | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Nhập email đã tồn tại<br>4. Click "Lưu thông tin" | Hiển thị lỗi "Email đã tồn tại" | ❌ **BUG**: Hệ thống chấp nhận email trùng |
| ACCOUNT-009 | P1 | Để trống email | ✅ Pass | Người dùng đã đăng nhập | Email rỗng | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Xóa email<br>4. Click "Lưu thông tin" | Có thể lưu (email không bắt buộc) | ✅ Cho phép để trống |
| ACCOUNT-010 | P0 | Cập nhật địa chỉ thành công | ✅ Pass | Người dùng đã đăng nhập | Hà Nội > Ba Đình > Điện Biên | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Chọn Tỉnh/Quận/Phường<br>4. Nhập địa chỉ chi tiết<br>5. Click "Lưu thông tin" | Hiển thị "Thông tin đã được thay đổi" | ✅ Cập nhật thành công |
| ACCOUNT-011 | P1 | Để trống địa chỉ | ✅ Pass | Người dùng đã đăng nhập | Không chọn Tỉnh/Quận/Phường | 1. Mở trang tài khoản<br>2. Click "Sửa thông tin"<br>3. Chọn option '0' cho các dropdown địa chỉ<br>4. Click "Lưu thông tin" | Có thể lưu hoặc hiển thị lỗi | ✅ Cho phép để trống |
| ACCOUNT-012 | P0 | Chưa đăng nhập không xem được thông tin tài khoản | ✅ Pass | Không đăng nhập | URL: sua-thong-tin-thanh-vien.aspx | 1. Xóa cookies/session<br>2. Truy cập trực tiếp URL trang tài khoản | Bị redirect về trang đăng nhập hoặc trang chủ | ✅ Không xem được |

## Tổng kết kết quả kiểm thử

### Thống kê theo module

| Module | Tổng số test | Pass | Fail (Bug) | Tỷ lệ Pass |
|---|---|---|---|---|
| Login | 7 | 7 | 0 | 100% |
| Register | 10 | 9 | 1 | 90% |
| Search | 5 | 5 | 0 | 100% |
| Cart | 5 | 5 | 0 | 100% |
| Account | 12 | 8 | 4 | 67% |
| **TỔNG** | **39** | **34** | **5** | **87%** |

### Danh sách bugs phát hiện

| Bug ID | Module | Test Case | Mô tả | Mức độ nghiêm trọng |
|---|---|---|---|---|
| BUG-001 | Register | REGISTER-009 | Hệ thống chấp nhận email sai định dạng khi đăng ký | Medium |
| BUG-002 | Account | ACCOUNT-003 | Hệ thống cho phép cập nhật họ tên để trống | Medium |
| BUG-003 | Account | ACCOUNT-005 | Hệ thống cho phép cập nhật số điện thoại đã tồn tại | High |
| BUG-004 | Account | ACCOUNT-006 | Hệ thống cho phép cập nhật số điện thoại để trống | High |
| BUG-005 | Account | ACCOUNT-008 | Hệ thống cho phép cập nhật email đã tồn tại | High |

### Ghi chú quan trọng

#### Dữ liệu test
- Sử dụng file `fixtures/users-db.json` để quản lý tài khoản test
- Tài khoản test được tạo tự động và lưu vào database
- Mỗi test case sử dụng tài khoản đầu tiên trong `users-db.json`
- Thông tin tài khoản được cập nhật tự động sau mỗi test thành công

#### Sản phẩm test
- Arduino Ethernet W5100
- Module ESP32-WROOM-32 NodeMCU
- Các sản phẩm được chọn vì ổn định và còn hàng

#### Lưu ý khi chạy test
- Test `login.spec.ts` và `register.spec.ts` KHÔNG sử dụng auth state (test đăng nhập thật)
- Các test khác sử dụng auth state từ `auth.setup.ts` để tăng tốc độ
- Một số test có thể fail do dữ liệu thay đổi (SĐT/email đã tồn tại)
- Nên chạy test trên môi trường test riêng, không chạy trên production

#### Cấu hình Playwright
- Browser: Chromium (mặc định)
- Headless: false (để debug dễ dàng)
- Timeout: 30s cho mỗi test
- Retry: 0 (không retry để phát hiện bug chính xác)


