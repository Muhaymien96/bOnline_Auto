import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';


test.describe('Login Page', () => {
  test('should display username and password fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test('user can login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login('dmatheson+304@bonline.com', 'Bonline123!');
    await expect(page.getByText("30 day call summary")).toBeVisible({ timeout: 25000 });

  });

  // test('should show error with invalid credentials', async ({ page }) => {
  //   const loginPage = new LoginPage(page);
  //   await loginPage.goto();

  //   await loginPage.login('wronguser', 'wrongpass');
  //   await expect(loginPage.errorMessage).toBeVisible();
  // });
});
