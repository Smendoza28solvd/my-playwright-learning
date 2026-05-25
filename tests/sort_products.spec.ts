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

test('sort products', async ({ page }) => {
// select the hight-to-low option from the dropdown
await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
// Positive assertion to check that the inventory list contains the expected text after sorting
await expect(page.locator('[data-test="inventory-list"]'), 'The inventory list should contain the expected text after sorting').toContainText('$49.99');
await expect(page.getByText('$49.99'), 'The price should be visible after sorting').toBeVisible();
// select the low-to-high option from the dropdown
await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
// Positive assertion to check that the inventory list contains the expected text after sorting
await expect(page.locator('[data-test="inventory-list"]'), 'The inventory list should contain the expected text after sorting').toContainText('$7.99');
await expect(page.getByText('$7.99'), 'The price should be visible after sorting').toBeVisible();
// select the z-a option from the dropdown
await page.getByText('Price (low to high)Name (A to').click();
await page.locator('[data-test="product-sort-container"]').selectOption('za');
// Positive assertion to check that the inventory list contains the expected text after sorting
await expect(page.locator('[data-test="inventory-list"]'), 'The inventory list should contain the expected text after sorting').toContainText('Test.allTheThings() T-Shirt (Red)');
await expect(page.getByText('Test.allTheThings() T-Shirt (Red)'), 'The product name should be visible after sorting').toBeVisible();
// select the a-z option from the dropdown
await page.locator('[data-test="product-sort-container"]').selectOption('az');
// Positive assertion to check that the inventory list contains the expected text after sorting
await expect(page.locator('[data-test="inventory-list"]'), 'The inventory list should contain the expected text after sorting').toContainText('Sauce Labs Backpack');
await expect(page.getByText('Sauce Labs Backpack'), 'The product name should be visible after sorting').toBeVisible(); 
});