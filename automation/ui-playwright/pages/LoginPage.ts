import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly profileDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"], #id_username');
    this.passwordInput = page.locator('input[name="password"], #id_password');
    this.loginButton = page.locator('button[type="submit"], #submit-id-submit');
    this.profileDropdown = page.locator('#profile-dropdown, .navbar-user-username');
  }

  // Go to login page
  async goto(): Promise<void> {
    await this.navigateTo('/accounts/login/');
  }

  // Perform login action
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.waitForIdle();
  }

  // Verify successful login
  async expectLoggedIn(): Promise<void> {
    await expect(this.profileDropdown).toBeVisible();
  }

  // Verify login error
  async expectLoginError(): Promise<void> {
    const errorAlert = this.page.locator('.alert-danger, .errorlist, .alert-block');
    await expect(errorAlert).toBeVisible();
  }
}
