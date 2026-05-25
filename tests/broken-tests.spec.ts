import { test, expect } from "@playwright/test";

test("login should redirect to inventory", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/inventory/), 'After successful login, the URL should contain "inventory"';
});

  //Root cause:   Placeholder text for the username input field was incorrect, causing the test to fail when trying to fill in the username.
  //Fix:          Updated the placeholder text in the test to match the actual placeholder used in the application, allowing the test to successfully fill in the username and proceed with the login process.
  //How I verified: After updating the placeholder text, I ran the test again and it passed successfully, confirming that the issue was resolved.


test("error message on wrong password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong_password");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.locator('[data-test="error"]'), 'The error message should display when login fails').toHaveText("Epic sadface: Username and password do not match any user in this service"   // ← is this the exact text?
);
  });

  // root cause:   The test was looking for an error message that did not match the actual error message displayed by the application, the locator was incorrect, causing the test to fail when trying to assert the error message.
  // fix:          Updated the expected error message text in the test to match the actual error message displayed by the application and update the locator to correctly target the error message element, allowing the test to successfully assert the presence and content of the error message.
  // how I verified: After updating the expected error message text, I ran the test again and it faild so i veify the read the error and find that the lcoator was incorrect, then I updated the locator and ran the test again and it passed successfully, confirming that the issue was resolved.

  test("cart badge appears after adding product", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await page.locator("[data-test=\"add-to-cart-sauce-labs-backpack\"]").click();   // ← something missing here

  await expect(page.locator(".shopping_cart_badge"),'the cart badge should show 1 item after adding a product').toHaveText("1");
});