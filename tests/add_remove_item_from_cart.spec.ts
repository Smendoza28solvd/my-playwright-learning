import { test, expect } from '@playwright/test';
const username = 'standard_user';
const password = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
});

test('Add and remove item from cart', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  // Positive assertion to check that the shopping cart badge shows 1 after adding a product
  await expect(page.locator('[data-test="shopping-cart-badge"]'), 'The cart badge should show 1 item after adding a product').toContainText('1');
  await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
  // Positive assertion to check that the shopping cart badge is removed after removing the product
  await expect(page.locator('[data-test="shopping-cart-badge"]'), 'The cart badge should be removed after removing the product').toHaveCount(0);
});