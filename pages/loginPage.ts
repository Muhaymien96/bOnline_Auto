import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput;
  readonly passwordInput;
  readonly loginButton;
  readonly signinLink;

  //will use constructor to initialize the common page object
  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[placeholder="Enter email address"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[name="login-button"]');
    this.signinLink = page.getByRole('button', { name: 'Sign in with password' });
  }


  async goto() {
    await this.page.goto('https://mybonline.bonline-testing.xyz/auth/login/');
  }

  async login(username: string, password: string) {
    await this.signinLink.click();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
