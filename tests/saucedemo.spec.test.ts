import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);
});

test('login page has login button', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Expect the login button to be visible.
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
