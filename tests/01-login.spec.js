// spec: test-plan.md
// seed: tests/seed.spec.ts

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventoryPage');

test.describe('01 Sign in', () => {
  test('Authenticate with valid and invalid demo credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Open the Sauce Demo login page in a fresh browser session.
    await loginPage.open();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Submit an incorrect username and password.
    await loginPage.login('invalid_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    await expect(page).toHaveURL(/saucedemo\.com\/$/);

    // 3. Enter the locked-out account credentials and submit.
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('user has been locked out');
    await expect(page).toHaveURL(/saucedemo\.com\/$/);

    // 4. Enter standard_user and secret_sauce, then submit.
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName(/Cart, empty/);
  });
});
