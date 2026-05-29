import * as fs from 'fs';
import * as path from 'path';

export interface UserData {
  phone: string;
  password: string;
  name: string;
  email: string;
  address: string;
  country: string;
  state: string;
  city: string;
  createdAt: string;
}

export class UserGenerator {
  private dbPath: string;

  constructor() {
    this.dbPath = path.join(__dirname, 'users-db.json');
    this.initDatabase();
  }

  private initDatabase() {
    if (!fs.existsSync(this.dbPath)) {
      fs.writeFileSync(this.dbPath, JSON.stringify({ users: [] }, null, 2));
    }
  }

  private readDatabase(): { users: UserData[] } {
    const data = fs.readFileSync(this.dbPath, 'utf-8');
    return JSON.parse(data);
  }

  private writeDatabase(data: { users: UserData[] }) {
    fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2));
  }

  private randomPhone(): string {
    const prefixes = ['086', '096', '097', '098', '032', '033', '034', '035', '036', '037', '038', '039'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return `${prefix}${number}`;
  }

  private randomName(): string {
    const firstNames = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng'];
    const middleNames = ['Văn', 'Thị', 'Đức', 'Minh', 'Hồng', 'Thanh', 'Quốc', 'Anh', 'Thành', 'Hữu'];
    const lastNames = ['An', 'Bình', 'Cường', 'Dũng', 'Hùng', 'Khoa', 'Long', 'Nam', 'Phong', 'Quân', 'Tài', 'Tuấn', 'Vinh', 'Hà', 'Linh', 'Mai', 'Nga', 'Oanh', 'Phương', 'Thảo'];
    
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const middleName = middleNames[Math.floor(Math.random() * middleNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    return `${firstName} ${middleName} ${lastName}`;
  }

  private randomEmail(): string {
    const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `testuser${timestamp}${random}@${domain}`;
  }

  private randomAddress(): string {
    const streets = ['Nguyễn Trãi', 'Lê Lợi', 'Trần Hưng Đạo', 'Hai Bà Trưng', 'Lý Thường Kiệt', 'Hoàng Diệu', 'Đinh Tiên Hoàng', 'Lê Duẩn', 'Nguyễn Huệ', 'Phan Chu Trinh'];
    const street = streets[Math.floor(Math.random() * streets.length)];
    const houseNumber = Math.floor(Math.random() * 500) + 1;
    const alley = Math.floor(Math.random() * 50) + 1;
    return `Số ${houseNumber}, ngõ ${alley}, ${street}`;
  }

  private randomPassword(): string {
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '@#$%';
    
    let password = '';
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += special[Math.floor(Math.random() * special.length)];
    
    for (let i = 0; i < 6; i++) {
      const chars = lowerCase + numbers;
      password += chars[Math.floor(Math.random() * chars.length)];
    }
    
    return password;
  }

  private randomLocation(): { country: string; state: string; city: string } {
    // Danh sách các tỉnh/thành phố và quận/huyện của Việt Nam
    const locations = [
      // Hà Nội
      { country: '277', state: '286', city: '1776', name: 'Hà Nội - Quận Ba Đình' },
      { country: '277', state: '286', city: '1777', name: 'Hà Nội - Quận Hoàn Kiếm' },
      { country: '277', state: '286', city: '1778', name: 'Hà Nội - Quận Tây Hồ' },
      { country: '277', state: '286', city: '1779', name: 'Hà Nội - Quận Long Biên' },
      { country: '277', state: '286', city: '1780', name: 'Hà Nội - Quận Cầu Giấy' },
      { country: '277', state: '286', city: '1781', name: 'Hà Nội - Quận Đống Đa' },
      { country: '277', state: '286', city: '1782', name: 'Hà Nội - Quận Hai Bà Trưng' },
      { country: '277', state: '286', city: '1783', name: 'Hà Nội - Quận Hoàng Mai' },
      { country: '277', state: '286', city: '1784', name: 'Hà Nội - Quận Thanh Xuân' },
      // Thêm các tỉnh/thành khác nếu cần
      { country: '1', state: '22', city: '888', name: 'Tỉnh khác - Quận/Huyện' },
      { country: '1', state: '24', city: '920', name: 'Tỉnh khác - Quận/Huyện' },
    ];
    
    return locations[Math.floor(Math.random() * locations.length)];
  }

  generateUser(): UserData {
    const location = this.randomLocation();
    
    const user: UserData = {
      phone: this.randomPhone(),
      password: this.randomPassword(),
      name: this.randomName(),
      email: this.randomEmail(),
      address: this.randomAddress(),
      country: location.country,
      state: location.state,
      city: location.city,
      createdAt: new Date().toISOString(),
    };

    // Lưu vào database
    this.saveUser(user);

    return user;
  }

  generateUserWithoutSaving(): UserData {
    const location = this.randomLocation();
    
    const user: UserData = {
      phone: this.randomPhone(),
      password: this.randomPassword(),
      name: this.randomName(),
      email: this.randomEmail(),
      address: this.randomAddress(),
      country: location.country,
      state: location.state,
      city: location.city,
      createdAt: new Date().toISOString(),
    };

    // KHÔNG lưu vào database
    return user;
  }

  generateInvalidEmail(): string {
    // Random email sai định dạng (không có @)
    const invalidFormats = [
      `testuser${Date.now()}`,                    // Không có @
      `test${Date.now()}gmail.com`,               // Thiếu @
      `test${Date.now()}@`,                       // Thiếu domain
      `@gmail.com${Date.now()}`,                  // Thiếu local part
      `test user${Date.now()}@gmail.com`,         // Có khoảng trắng
      `test${Date.now()}@@gmail.com`,             // Hai @
      `test${Date.now()}@gmail`,                  // Thiếu .com
    ];
    
    return invalidFormats[Math.floor(Math.random() * invalidFormats.length)];
  }

  private saveUser(user: UserData) {
    const db = this.readDatabase();
    db.users.push(user);
    this.writeDatabase(db);
    console.log(`✅ Đã lưu tài khoản mới: ${user.email} | ${user.phone}`);
  }

  getAllUsers(): UserData[] {
    const db = this.readDatabase();
    return db.users;
  }

  getLatestUser(): UserData | null {
    const users = this.getAllUsers();
    return users.length > 0 ? users[users.length - 1] : null;
  }

  updateUser(phone: string, updates: Partial<UserData>): UserData | null {
    const db = this.readDatabase();
    const index = db.users.findIndex((u) => u.phone === phone);
    if (index === -1) {
      console.warn(`⚠️  Không tìm thấy user với phone: ${phone}`);
      return null;
    }
    db.users[index] = { ...db.users[index], ...updates };
    this.writeDatabase(db);
    console.log(`✏️  Đã cập nhật user ${phone}:`, updates);
    return db.users[index];
  }

  clearDatabase() {
    this.writeDatabase({ users: [] });
    console.log('🗑️  Đã xóa toàn bộ database');
  }
}
