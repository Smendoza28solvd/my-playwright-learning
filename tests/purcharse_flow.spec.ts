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

test('Purchase full flow', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  // Positive assertion to check that the cart badge shows 1 after adding a product
  await expect(page.locator(".shopping_cart_badge"),"Cart badge should show 1 after adding a product").toHaveText("1"), 'After adding a product to the cart, the cart badge should show "1"';
  // Positive assertion to check that the inventory item is visible in the cart
  await expect(page.locator('[data-test="inventory-item"]'), 'The inventory item should be visible in the cart').toBeVisible();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('samuel');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('mendoza');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('1430');
  await page.locator('[data-test="continue"]').click();
  //  Positive assertion to check that the payment information is visible
  await expect(page.locator('[data-test="payment-info-value"]'), 'The payment information should be visible').toBeVisible();
  await page.locator('[data-test="finish"]').click();
  // Positive assertion to check that the order completion message is visible
  await expect(page.locator('[data-test="complete-header"]'), 'The order completion message should be visible').toContainText('Thank you for your order!');
  // Positive assertion to check that the URL is correct after order completion
  await expect(page.url()).toBe('https://www.saucedemo.com/checkout-complete.html'), 'After completing the order, the URL should be the checkout complete page';
});

test('Purchase flow with missing field', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('mendoza');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('1430');
  await page.locator('[data-test="continue"]').click();
  // Positive assertion to check that the error message is visible when first name is missing
  await expect(page.locator('[data-test="error"]'), 'The error message should be visible when first name is missing').toBeVisible();
  // Positive assertion to check that the error message contains the expected text when first name is missing
  await expect(page.locator('[data-test="error"]'), 'The error message should indicate that the first name is required').toContainText('Error: First Name is required');
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('samuel');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('');
  await page.locator('[data-test="continue"]').click();
  // Positive assertion to check that the error message is visible when last name is missing
  await expect(page.locator('[data-test="error"]'), 'The error message should be visible when last name is missing and should indicate that the last name is required').toContainText('Error: Last Name is required');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('mendoza');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('');
  await page.locator('[data-test="continue"]').click();
  // Positive assertion to check that the error message is visible when postal code is missing
  await expect(page.locator('[data-test="error"]')).toContainText('Error: Postal Code is required'), 'The error message should be visible when postal code is missing and should indicate that the postal code is required';
});