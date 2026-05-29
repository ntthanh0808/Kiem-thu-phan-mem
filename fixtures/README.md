# User Generator & Database

## Mô tả
Hệ thống tự động tạo và lưu trữ thông tin tài khoản test cho chức năng đăng ký.

## Cấu trúc

### 1. `user-generator.ts`
Class chính để tạo random thông tin user và lưu vào database.

**Các thông tin được random:**
- ✅ **Số điện thoại**: Random từ các đầu số Việt Nam (086, 096, 097, 098, 032-039)
- ✅ **Mật khẩu**: Random 8 ký tự (chữ hoa + ký tự đặc biệt + chữ thường + số)
- ✅ **Họ tên**: Random từ danh sách họ tên Việt Nam phổ biến
- ✅ **Email**: Random với timestamp và domain (gmail, yahoo, outlook, hotmail)
- ✅ **Địa chỉ**: Random số nhà và tên đường Việt Nam
- ✅ **Quốc gia/Tỉnh/Quận**: Random các quận tại Hà Nội

**Methods:**
```typescript
generateUser(): UserData          // Tạo user mới và lưu vào DB
getAllUsers(): UserData[]         // Lấy tất cả users từ DB
getLatestUser(): UserData | null  // Lấy user mới nhất
clearDatabase(): void             // Xóa toàn bộ DB
```

### 2. `users-db.json`
File JSON lưu trữ tất cả tài khoản đã tạo.

**Cấu trúc:**
```json
{
  "users": [
    {
      "phone": "0869714808",
      "password": "@Abc1234",
      "name": "Nguyễn Văn An",
      "email": "testuser1234567890@gmail.com",
      "address": "Số 123, Nguyễn Trãi",
      "country": "277",
      "state": "286",
      "city": "1776",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 3. `test-users.ts`
Export các utility functions để sử dụng trong tests.

**Sử dụng:**
```typescript
import { testUsers } from '../fixtures/test-users';

// Tạo user mới (tự động lưu vào DB)
const newUser = testUsers.new();

// Lấy tất cả users
const allUsers = testUsers.getAll();

// Lấy user mới nhất
const latestUser = testUsers.getLatest();

// Xóa database
testUsers.clearDb();
```

## Ví dụ sử dụng trong test

```typescript
test('Đăng ký tài khoản mới', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  
  // Tạo user mới với thông tin random
  const newUser = testUsers.new();
  
  // Đăng ký với thông tin đã tạo
  await registerPage.register(
    newUser.phone,
    newUser.password,
    newUser.name,
    newUser.email,
    newUser.address,
    newUser.country,
    newUser.state,
    newUser.city
  );
  
  // Thông tin đã được lưu vào users-db.json
});
```

## Lợi ích

1. ✅ **Tự động hóa hoàn toàn**: Không cần tạo data thủ công
2. ✅ **Dữ liệu thực tế**: Random từ danh sách tên, địa chỉ Việt Nam
3. ✅ **Lưu trữ lịch sử**: Tất cả tài khoản được lưu vào DB
4. ✅ **Dễ debug**: Có thể xem lại thông tin tài khoản đã tạo
5. ✅ **Tránh trùng lặp**: Mỗi lần chạy tạo thông tin unique

## Lưu ý

- File `users-db.json` sẽ tự động được tạo nếu chưa tồn tại
- Mỗi lần gọi `testUsers.new()` sẽ tạo user mới và lưu vào DB
- Có thể xóa DB bằng `testUsers.clearDb()` khi cần reset
