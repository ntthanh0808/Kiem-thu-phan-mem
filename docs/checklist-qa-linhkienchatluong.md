# Checklist QA thủ công cho linhkienchatluong.vn

Website: `https://linhkienchatluong.vn/`
Phạm vi: Đăng ký/Đăng nhập, Tìm kiếm sản phẩm, Giỏ hàng, Thay đổi thông tin tài khoản

## 1. Chuẩn bị trước khi test

- [ ] Xác nhận môi trường test: production/staging/local.
- [ ] Chuẩn bị tài khoản test đã tồn tại.
- [ ] Chuẩn bị email/số điện thoại chưa từng đăng ký để test đăng ký mới.
- [ ] Chuẩn bị ít nhất một từ khóa sản phẩm có kết quả, ví dụ `arduino`.
- [ ] Chuẩn bị một từ khóa không có kết quả, ví dụ `xyzkhongtontai123`.
- [ ] Xác nhận không test thanh toán thật hoặc tạo đơn hàng thật nếu chưa được phép.
- [ ] Mở DevTools Console để quan sát lỗi JavaScript nghiêm trọng nếu cần.

## 2. Smoke checklist

- [ ] Trang chủ tải thành công.
- [ ] Header/menu chính hiển thị đúng.
- [ ] Ô tìm kiếm hiển thị và có thể nhập.
- [ ] Link/nút đăng nhập hiển thị.
- [ ] Link/nút giỏ hàng hiển thị.
- [ ] Không có lỗi giao diện nghiêm trọng ở viewport desktop.
- [ ] Không có lỗi JavaScript nghiêm trọng làm hỏng luồng chính.

## 3. Đăng ký / Đăng nhập

### Đăng ký

- [ ] Mở được trang/form đăng ký.
- [ ] Đăng ký thành công bằng email/số điện thoại mới.
- [ ] Sau đăng ký, website hiển thị thông báo thành công hoặc trạng thái đã đăng nhập.
- [ ] Không đăng ký được với email/số điện thoại đã tồn tại.
- [ ] Form đăng ký báo lỗi khi bỏ trống trường bắt buộc.
- [ ] Form đăng ký báo lỗi khi email sai định dạng.
- [ ] Form đăng ký xử lý mật khẩu yếu/quá ngắn theo rule của website.

### Đăng nhập

- [ ] Mở được trang/form đăng nhập.
- [ ] Đăng nhập thành công bằng tài khoản test hợp lệ.
- [ ] Sau đăng nhập, trạng thái tài khoản hiển thị đúng trên header hoặc trang tài khoản.
- [ ] Không đăng nhập được với mật khẩu sai.
- [ ] Không đăng nhập được với tài khoản không tồn tại.
- [ ] Thông báo lỗi đăng nhập rõ ràng, không hiển thị lỗi kỹ thuật.
- [ ] Đăng xuất thành công.
- [ ] Sau đăng xuất, trang tài khoản yêu cầu đăng nhập lại.

## 4. Tìm kiếm sản phẩm

- [ ] Tìm kiếm từ khóa có sản phẩm, ví dụ `arduino`.
- [ ] Trang kết quả tìm kiếm hiển thị danh sách sản phẩm liên quan.
- [ ] Có thể mở trang chi tiết sản phẩm từ kết quả tìm kiếm.
- [ ] Từ khóa tìm kiếm được giữ lại trong ô tìm kiếm hoặc tiêu đề kết quả nếu website hỗ trợ.
- [ ] Tìm kiếm từ khóa không tồn tại hiển thị trạng thái không có kết quả.
- [ ] Tìm kiếm chuỗi rỗng không làm website lỗi.
- [ ] Tìm kiếm ký tự đặc biệt không làm website crash.
- [ ] Không xuất hiện lỗi kỹ thuật hoặc stack trace trên giao diện.

## 5. Giỏ hàng

- [ ] Thêm sản phẩm vào giỏ từ trang chi tiết sản phẩm.
- [ ] Số lượng biểu tượng giỏ hàng tăng sau khi thêm sản phẩm.
- [ ] Mở trang giỏ hàng và thấy đúng sản phẩm vừa thêm.
- [ ] Tên sản phẩm trong giỏ đúng với sản phẩm đã chọn.
- [ ] Giá sản phẩm và tổng tiền hiển thị hợp lý.
- [ ] Tăng số lượng sản phẩm trong giỏ thành công.
- [ ] Tổng tiền cập nhật sau khi tăng số lượng.
- [ ] Giảm số lượng sản phẩm trong giỏ thành công.
- [ ] Tổng tiền cập nhật sau khi giảm số lượng.
- [ ] Không cho lưu số lượng âm, bằng 0 hoặc dữ liệu không hợp lệ nếu input cho phép nhập tay.
- [ ] Xóa sản phẩm khỏi giỏ thành công.
- [ ] Khi giỏ hàng trống, website hiển thị trạng thái giỏ hàng trống phù hợp.
- [ ] Reload trang sau khi thêm sản phẩm và kiểm tra giỏ hàng có giữ dữ liệu theo logic của website.

## 6. Thay đổi thông tin tài khoản

- [ ] Người dùng đã đăng nhập mở được trang tài khoản.
- [ ] Trang tài khoản hiển thị thông tin người dùng hiện tại.
- [ ] Cập nhật họ tên thành công.
- [ ] Reload trang và họ tên mới vẫn được lưu.
- [ ] Cập nhật số điện thoại thành công nếu website cho phép sửa.
- [ ] Reload trang và số điện thoại mới vẫn được lưu.
- [ ] Không lưu được số điện thoại sai định dạng.
- [ ] Không lưu được khi bỏ trống trường bắt buộc.
- [ ] Thông báo lỗi validation rõ ràng và không hiển thị lỗi kỹ thuật.
- [ ] Người chưa đăng nhập không truy cập được trang tài khoản bằng URL trực tiếp.

## 7. Checklist regression nhanh sau mỗi lần sửa website

- [ ] Trang chủ tải được.
- [ ] Đăng nhập bằng tài khoản test thành công.
- [ ] Tìm kiếm sản phẩm có kết quả thành công.
- [ ] Mở chi tiết sản phẩm thành công.
- [ ] Thêm sản phẩm vào giỏ thành công.
- [ ] Mở giỏ hàng thấy sản phẩm vừa thêm.
- [ ] Cập nhật thông tin tài khoản thành công.
- [ ] Đăng xuất thành công.

## 8. Ghi nhận kết quả test

Khi test thủ công, nên ghi lại:

| Thông tin | Nội dung cần ghi |
|---|---|
| Ngày test | Ngày thực hiện kiểm thử |
| Người test | Tên tester |
| Môi trường | Production/staging/local |
| Trình duyệt | Chrome/Firefox/Safari + version |
| Thiết bị | Desktop/mobile nếu có |
| Test case lỗi | ID hoặc mô tả lỗi |
| Evidence | Screenshot/video/log nếu có |
| Mức độ lỗi | Blocker/Critical/Major/Minor |
| Ghi chú | Điều kiện đặc biệt hoặc hành vi cần xác nhận |
