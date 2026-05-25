import { test, expect } from '@playwright/test';
const username = 'standard_user';
const password = 'secret_sauce';

test('Login validation + URL check', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  // Positive assertion to check that the URL is correct after login
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html'),'After successful login, the URL should be the inventory page';
  // Negative assertion to check that the URL does not contain '402'
  await expect(page).not.toHaveURL(/402/),'After successful login, the URL should not contain "402"';
});

test('Negative login validation + URL check', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('Sam');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('Sam_wrong_password');
  await page.locator('[data-test="login-button"]').click();
  // Positive assertion to check that the error message is visible
  await expect(page.locator('[data-test="error"]'), 'The error message should display when login fails').toBeVisible();
  // Positive assertion to check that the error message contains the expected text
  await expect(page.locator('[data-test="error"]'), 'The error message should indicate that the username and password do not match any user in the service').toContainText('Epic sadface: Username and password do not match any user in this service');
  // Negative assertion to check that the URL is still the login page
  await expect(page).toHaveURL('https://www.saucedemo.com/'), 'The URL should remain on the login page after failed login';
});
