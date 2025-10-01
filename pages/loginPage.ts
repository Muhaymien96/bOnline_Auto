import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput;
  readonly passwordInput;
  readonly loginButton;
  readonly errorMessage;

  //will use constructor to initialize the common page object
  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder("Enter password");
    this.passwordInput = page.getByPlaceholder("Enter email address");
    this.loginButton = page.getByRole('button', { name: 'Sign in' });
    this.errorMessage = page.locator('text=Invalid username or password');
  }


  async goto() {
    await this.page.goto('https://mybonline.bonline-testing.xyz/auth/login/signin', {waitUntil: 'networkidle'});
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async login(username: string, password: string) {
    await this.loginButton.waitFor({state: 'visible', timeout: 5000});
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.waitFor({state: 'visible', timeout: 5000});
    await this.loginButton.click();
  }


}

