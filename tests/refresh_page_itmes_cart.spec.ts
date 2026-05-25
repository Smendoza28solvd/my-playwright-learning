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

test('Verify shopping cart badge displays correct number of items after refreshing the page', async ({ page }) => {
  // Add items to the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
  // Positive assertion to check that the shopping cart badge shows the correct number of items
  await expect(page.locator('[data-test="shopping-cart-badge"]'), 'The shopping cart badge should show the correct number of items').toContainText('4');
  // Negative assertion to check that the shopping cart badge does not show an incorrect number of items after refreshing the page
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('[data-test="shopping-cart-badge"]'), 'The shopping cart badge should still show the correct number of items after refreshing the page').toContainText('4');
});