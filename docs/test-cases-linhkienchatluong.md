# Bảng test case chi tiết cho linhkienchatluong.vn

Website: `https://linhkienchatluong.vn/`
Công cụ automation dự kiến: Playwright
Phạm vi: Đăng ký/Đăng nhập, Tìm kiếm sản phẩm, Giỏ hàng, Thay đổi thông tin tài khoản

## Quy ước priority

| Priority | Ý nghĩa |
|---|---|
| P0 | Luồng quan trọng nhất, cần chạy trong smoke/regression chính |
| P1 | Luồng quan trọng, nên chạy thường xuyên |
| P2 | Luồng biên/negative, chạy trong regression mở rộng |

## A. Đăng ký / Đăng nhập

| ID | Priority | Test case | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi |
|---|---|---|---|---|---|---|
| AUTH-001 | P1 | Đăng ký tài khoản thành công | Người dùng chưa đăng nhập; email/số điện thoại chưa tồn tại | Họ tên hợp lệ, email unique, số điện thoại hợp lệ, mật khẩu hợp lệ | 1. Mở trang chủ<br>2. Vào trang đăng ký<br>3. Nhập thông tin hợp lệ<br>4. Bấm đăng ký | Tài khoản được tạo thành công; hiển thị thông báo thành công hoặc tự đăng nhập; người dùng được chuyển đến trang tài khoản/trang chủ |
| AUTH-002 | P1 | Đăng ký bằng email/số điện thoại đã tồn tại | Có sẵn tài khoản test | Email/số điện thoại đã đăng ký | 1. Mở trang đăng ký<br>2. Nhập email/số điện thoại đã tồn tại<br>3. Nhập thông tin còn lại hợp lệ<br>4. Bấm đăng ký | Không tạo tài khoản mới; hiển thị lỗi trùng tài khoản rõ ràng |
| AUTH-003 | P1 | Đăng ký thiếu trường bắt buộc | Người dùng chưa đăng nhập | Bỏ trống họ tên/email/mật khẩu | 1. Mở trang đăng ký<br>2. Để trống một hoặc nhiều trường bắt buộc<br>3. Bấm đăng ký | Form không submit; hiển thị cảnh báo trường bắt buộc |
| AUTH-004 | P2 | Đăng ký với email sai định dạng | Người dùng chưa đăng nhập | `abc`, `test@`, `test.com` | 1. Mở trang đăng ký<br>2. Nhập email sai định dạng<br>3. Nhập thông tin còn lại hợp lệ<br>4. Bấm đăng ký | Không đăng ký thành công; hiển thị lỗi định dạng email |
| AUTH-005 | P2 | Đăng ký với mật khẩu quá ngắn/yếu | Người dùng chưa đăng nhập | `123`, `abc` | 1. Mở trang đăng ký<br>2. Nhập mật khẩu yếu<br>3. Bấm đăng ký | Không đăng ký thành công; hiển thị lỗi mật khẩu nếu website có rule validate |
| AUTH-006 | P0 | Đăng nhập thành công | Có tài khoản test hợp lệ | Email/số điện thoại hợp lệ, mật khẩu đúng | 1. Mở trang đăng nhập<br>2. Nhập tài khoản hợp lệ<br>3. Nhập mật khẩu đúng<br>4. Bấm đăng nhập | Đăng nhập thành công; giao diện hiển thị trạng thái đã đăng nhập; truy cập được trang tài khoản |
| AUTH-007 | P0 | Đăng nhập sai mật khẩu | Có tài khoản test hợp lệ | Tài khoản đúng, mật khẩu sai | 1. Mở trang đăng nhập<br>2. Nhập tài khoản đúng<br>3. Nhập mật khẩu sai<br>4. Bấm đăng nhập | Không đăng nhập; hiển thị thông báo lỗi; không tạo session đăng nhập |
| AUTH-008 | P1 | Đăng nhập với tài khoản không tồn tại | Không cần | Email/số điện thoại chưa đăng ký | 1. Mở trang đăng nhập<br>2. Nhập tài khoản không tồn tại<br>3. Nhập mật khẩu bất kỳ<br>4. Bấm đăng nhập | Không đăng nhập; hiển thị thông báo tài khoản không hợp lệ hoặc không tồn tại |
| AUTH-009 | P1 | Đăng xuất thành công | Người dùng đã đăng nhập | Tài khoản test hợp lệ | 1. Đăng nhập<br>2. Bấm đăng xuất | Người dùng được đăng xuất; trạng thái tài khoản biến mất; trang tài khoản yêu cầu đăng nhập lại |

## B. Tìm kiếm sản phẩm

| ID | Priority | Test case | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi |
|---|---|---|---|---|---|---|
| SEARCH-001 | P0 | Tìm kiếm sản phẩm có tồn tại | Website có sản phẩm phù hợp | `arduino` | 1. Mở trang chủ<br>2. Nhập từ khóa vào ô tìm kiếm<br>3. Bấm tìm kiếm hoặc Enter | Trang kết quả hiển thị; có danh sách sản phẩm liên quan; không có lỗi giao diện |
| SEARCH-002 | P1 | Tìm kiếm sản phẩm không tồn tại | Không cần | `xyzkhongtontai123` | 1. Mở trang chủ<br>2. Nhập từ khóa không tồn tại<br>3. Tìm kiếm | Hiển thị trạng thái không tìm thấy; không crash; không hiển thị sản phẩm không liên quan |
| SEARCH-003 | P2 | Tìm kiếm chuỗi rỗng | Không cần | Rỗng | 1. Để trống ô tìm kiếm<br>2. Bấm tìm kiếm | Website không lỗi; không chuyển đến trang sai; có thể giữ nguyên trang hoặc hiển thị cảnh báo |
| SEARCH-004 | P2 | Tìm kiếm ký tự đặc biệt | Không cần | `@#$%^&*` | 1. Nhập ký tự đặc biệt<br>2. Tìm kiếm | Website không crash; không hiển thị lỗi kỹ thuật; xử lý như không có kết quả nếu phù hợp |
| SEARCH-005 | P1 | Từ khóa vẫn được giữ sau khi tìm kiếm | Không cần | `arduino` | 1. Tìm kiếm từ khóa<br>2. Quan sát ô tìm kiếm hoặc tiêu đề kết quả | Từ khóa được hiển thị lại trong ô tìm kiếm hoặc tiêu đề/trang kết quả |
| SEARCH-006 | P1 | Mở chi tiết sản phẩm từ kết quả tìm kiếm | Có kết quả tìm kiếm | `arduino` | 1. Tìm kiếm sản phẩm<br>2. Bấm vào một sản phẩm trong danh sách | Trang chi tiết sản phẩm mở thành công; hiển thị tên, giá hoặc thông tin chính của sản phẩm |

## C. Giỏ hàng

| ID | Priority | Test case | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi |
|---|---|---|---|---|---|---|
| CART-001 | P0 | Thêm sản phẩm vào giỏ từ trang chi tiết | Có sản phẩm còn hàng | 1 sản phẩm bất kỳ | 1. Mở trang chi tiết sản phẩm<br>2. Bấm thêm vào giỏ hàng | Sản phẩm được thêm vào giỏ; số lượng giỏ tăng; hiển thị thông báo thành công nếu có |
| CART-002 | P1 | Thêm sản phẩm vào giỏ từ danh sách/kết quả tìm kiếm | Có sản phẩm trong danh sách | 1 sản phẩm bất kỳ | 1. Tìm kiếm sản phẩm<br>2. Bấm thêm vào giỏ nếu nút có trên danh sách | Sản phẩm được thêm vào giỏ; số lượng giỏ tăng đúng |
| CART-003 | P0 | Xem giỏ hàng sau khi thêm sản phẩm | Đã thêm sản phẩm vào giỏ | Sản phẩm vừa thêm | 1. Thêm sản phẩm vào giỏ<br>2. Mở trang giỏ hàng | Giỏ hàng hiển thị đúng sản phẩm, số lượng, giá và tổng tiền |
| CART-004 | P1 | Tăng số lượng sản phẩm trong giỏ | Giỏ hàng có ít nhất 1 sản phẩm | Số lượng tăng từ 1 lên 2 | 1. Mở giỏ hàng<br>2. Tăng số lượng sản phẩm | Số lượng cập nhật đúng; tổng tiền thay đổi tương ứng |
| CART-005 | P1 | Giảm số lượng sản phẩm trong giỏ | Giỏ hàng có sản phẩm số lượng > 1 | Số lượng giảm từ 2 xuống 1 | 1. Mở giỏ hàng<br>2. Giảm số lượng sản phẩm | Số lượng cập nhật đúng; tổng tiền thay đổi tương ứng |
| CART-006 | P1 | Xóa sản phẩm khỏi giỏ hàng | Giỏ hàng có ít nhất 1 sản phẩm | Sản phẩm bất kỳ | 1. Mở giỏ hàng<br>2. Bấm xóa sản phẩm<br>3. Xác nhận nếu có popup | Sản phẩm bị xóa khỏi giỏ; tổng tiền cập nhật; nếu hết sản phẩm thì hiển thị giỏ hàng trống |
| CART-007 | P2 | Không cho nhập số lượng không hợp lệ | Giỏ hàng có sản phẩm | `0`, `-1`, chữ cái nếu input cho phép gõ | 1. Mở giỏ hàng<br>2. Nhập số lượng không hợp lệ | Website không lưu số lượng không hợp lệ; hiển thị lỗi hoặc tự điều chỉnh về giá trị hợp lệ |
| CART-008 | P1 | Giỏ hàng vẫn giữ sau khi reload | Đã thêm sản phẩm vào giỏ | Sản phẩm bất kỳ | 1. Thêm sản phẩm vào giỏ<br>2. Reload trang<br>3. Mở lại giỏ hàng | Sản phẩm vẫn còn nếu website hỗ trợ lưu giỏ; nếu không hỗ trợ, hành vi cần được ghi nhận theo logic thực tế |

## D. Thay đổi thông tin tài khoản

| ID | Priority | Test case | Tiền điều kiện | Test data | Bước kiểm thử | Kết quả mong đợi |
|---|---|---|---|---|---|---|
| ACCOUNT-001 | P0 | Truy cập trang tài khoản sau đăng nhập | Người dùng đã đăng nhập | Tài khoản test hợp lệ | 1. Đăng nhập<br>2. Mở trang tài khoản | Trang tài khoản mở thành công; hiển thị thông tin người dùng |
| ACCOUNT-002 | P0 | Cập nhật họ tên thành công | Người dùng đã đăng nhập | Họ tên mới | 1. Mở trang tài khoản<br>2. Chỉnh sửa họ tên<br>3. Lưu thay đổi | Hiển thị thông báo thành công; họ tên mới được lưu và vẫn còn sau reload |
| ACCOUNT-003 | P1 | Cập nhật số điện thoại thành công | Người dùng đã đăng nhập | Số điện thoại hợp lệ | 1. Mở trang tài khoản<br>2. Chỉnh sửa số điện thoại<br>3. Lưu thay đổi | Hiển thị thông báo thành công; số điện thoại mới được lưu |
| ACCOUNT-004 | P1 | Cập nhật số điện thoại sai định dạng | Người dùng đã đăng nhập | `abc`, `123`, `000` | 1. Mở trang tài khoản<br>2. Nhập số điện thoại sai<br>3. Lưu thay đổi | Không lưu dữ liệu sai; hiển thị lỗi tại trường số điện thoại hoặc thông báo phù hợp |
| ACCOUNT-005 | P1 | Bỏ trống trường bắt buộc | Người dùng đã đăng nhập | Họ tên rỗng hoặc số điện thoại rỗng nếu bắt buộc | 1. Mở trang tài khoản<br>2. Xóa trường bắt buộc<br>3. Lưu thay đổi | Không submit thành công; hiển thị cảnh báo trường bắt buộc |
| ACCOUNT-006 | P0 | Người chưa đăng nhập không xem được trang tài khoản | Không đăng nhập | URL trang tài khoản nếu biết | 1. Mở browser context mới hoặc xóa session<br>2. Truy cập trực tiếp trang tài khoản | Bị chuyển về trang đăng nhập hoặc bị chặn truy cập; không lộ thông tin tài khoản |
| ACCOUNT-007 | P2 | Reload sau khi cập nhật thông tin | Người dùng đã cập nhật thông tin thành công | Họ tên/số điện thoại mới | 1. Cập nhật thông tin<br>2. Reload trang tài khoản | Thông tin mới vẫn hiển thị đúng |

## Ghi chú dữ liệu test

- Nên dùng tài khoản test riêng, không dùng tài khoản thật của khách hàng.
- Nếu website có CAPTCHA/OTP, không nên automate luồng đăng ký production nếu không có cơ chế test riêng.
- Không thực hiện thanh toán thật hoặc tạo đơn hàng thật nếu chưa có xác nhận rõ ràng.
- Với dữ liệu sản phẩm, nên chọn sản phẩm ổn định, còn hàng và ít thay đổi tên/giá.
