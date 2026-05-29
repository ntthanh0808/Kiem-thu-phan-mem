import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class RegisterPage extends BasePage {
  readonly phoneInput: Locator;
  readonly passwordInput: Locator;
  readonly nameInput: Locator;
  readonly countrySelect: Locator;
  readonly stateSelect: Locator;
  readonly citySelect: Locator;
  readonly addressInput: Locator;
  readonly emailInput: Locator;
  readonly registerButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.phoneInput = page.locator('#Control1_ctl00_ctl00_txt_phone');
    this.passwordInput = page.locator('#Control1_ctl00_ctl00_txtpassword');
    this.nameInput = page.locator('#Control1_ctl00_ctl00_txtlastname');
    this.countrySelect = page.locator('#Control1_ctl00_ctl00_ddlcountry');
    this.stateSelect = page.locator('#Control1_ctl00_ctl00_ddlstate');
    this.citySelect = page.locator('#Control1_ctl00_ctl00_ddlcity');
    this.addressInput = page.getByRole('textbox', { name: 'Số nhà, ngõ, ngách, thôn xóm' });
    this.emailInput = page.locator('#Control1_ctl00_ctl00_txtemail');
    this.registerButton = page.getByRole('button', { name: 'Đăng ký' });
    this.errorMessage = page.locator('.error, .alert-danger, [class*="error"]');
    this.successMessage = page.locator('.success, .alert-success, [class*="success"]');
  }

  async register(phone: string, password: string, name: string, email: string, address: string = 'Địa chỉ test', country: string = '277', state: string = '286', city: string = '1776') {
    await this.phoneInput.fill(phone);
    await this.passwordInput.fill(password);
    await this.nameInput.fill(name);
    
    // Chọn quốc gia, tỉnh/thành, quận/huyện
    await this.countrySelect.selectOption(country);
    await this.stateSelect.selectOption(state);
    await this.citySelect.selectOption(city);
    
    await this.addressInput.fill(address);
    await this.emailInput.fill(email);
    await this.registerButton.click();
  }

  async fillPartialForm(options: {
    phone?: string;
    password?: string;
    name?: string;
    email?: string;
    address?: string;
    country?: string;
    state?: string;
    city?: string;
  }) {
    if (options.phone !== undefined) await this.phoneInput.fill(options.phone);
    if (options.password !== undefined) await this.passwordInput.fill(options.password);
    if (options.name !== undefined) await this.nameInput.fill(options.name);
    if (options.country !== undefined) await this.countrySelect.selectOption(options.country);
    if (options.state !== undefined) await this.stateSelect.selectOption(options.state);
    if (options.city !== undefined) await this.citySelect.selectOption(options.city);
    if (options.address !== undefined) await this.addressInput.fill(options.address);
    if (options.email !== undefined) await this.emailInput.fill(options.email);
  }

  async clickRegister() {
    await this.registerButton.click();
  }
}
