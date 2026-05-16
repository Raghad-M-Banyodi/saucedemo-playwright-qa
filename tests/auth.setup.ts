import { test, expect } from '@playwright/test';

test('Login and save browser state', async ({ page }) => {
  await page.goto('/');

  await page.locator('[data-test="username"]').fill(process.env.SAUCE_USERNAME as string);
  await page.locator('[data-test="password"]').fill(process.env.SAUCE_PASSWORD as string);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({
    path: 'playwright/.auth/user.json',
  });
});