import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Feature', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/');
  });

  test.describe('Valid Login', () => {
    test('Login with valid information', async ({ page }) => {
      await loginPage.login(
        process.env.SAUCE_USERNAME!,
        process.env.SAUCE_PASSWORD!
      );

      await expect(page).toHaveURL(/inventory\.html/);
    });
  });

  test.describe('Invalid Login', () => {
    test('Invalid username', async ({ page }) => {
      await loginPage.login('invalid_user', process.env.SAUCE_PASSWORD!);

      await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('Invalid password', async ({ page }) => {
      await loginPage.login(process.env.SAUCE_USERNAME!, 'invalid_pass');

      await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('Empty username', async ({ page }) => {
      await loginPage.login('', process.env.SAUCE_PASSWORD!);

      await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('Empty password', async ({ page }) => {
      await loginPage.login(process.env.SAUCE_USERNAME!, '');

      await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('Both username and password are empty', async ({ page }) => {
      await loginPage.login('', '');

      await expect(page.locator('[data-test="error"]')).toBeVisible();
    });
  });
});