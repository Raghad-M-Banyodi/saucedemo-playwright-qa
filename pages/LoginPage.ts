import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  usernameInput = () => this.page.locator('[data-test="username"]');
  passwordInput = () => this.page.locator('[data-test="password"]');
  loginButton = () => this.page.locator('[data-test="login-button"]');
  errorMessage = () => this.page.locator('[data-test="error"]');

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }

  async verifySuccessfulLogin() {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.page.locator('.title')).toHaveText('Products');
  }

  async verifyErrorMessage() {
    await expect(this.errorMessage()).toBeVisible();
  }
}