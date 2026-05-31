import { UserGenerator } from './user-generator';

const userGenerator = new UserGenerator();

export const testUsers = {
  existing: {
    email: process.env.TEST_USER_EMAIL || '0869714808',
    password: process.env.TEST_USER_PASSWORD || '123456',
    phone: process.env.TEST_USER_PHONE || '0869714808',
    name: process.env.TEST_USER_NAME || 'Nguyễn Trung Thành',
  },
  new: () => userGenerator.generateUser(),
  newWithoutSaving: () => userGenerator.generateUserWithoutSaving(),
  invalidEmail: () => userGenerator.generateInvalidEmail(),
  invalid: {
    email: 'invalid@example.com',
    password: 'WrongPassword123',
  },
  // Utility functions
  getAll: () => userGenerator.getAllUsers(),
  getLatest: () => userGenerator.getLatestUser(),
  getFirst: () => {
    const users = userGenerator.getAllUsers();
    if (users.length === 0) return null;
    return users[0];
  },
  getRandom: () => {
    const users = userGenerator.getAllUsers();
    if (users.length === 0) return null;
    return users[Math.floor(Math.random() * users.length)];
  },
  // Cập nhật user trong DB theo phone (dùng sau khi update thành công trên web)
  update: (phone: string, updates: { name?: string; phone?: string; email?: string; address?: string }) =>
    userGenerator.updateUser(phone, updates),
  clearDb: () => userGenerator.clearDatabase(),
};
