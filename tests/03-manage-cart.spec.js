// spec: test-plan.md
// seed: tests/seed.spec.ts

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventoryPage');
const { ProductDetailsPage } = require('../pages/productDetailsPage');
const { CartPage } = require('../pages/cartPage');

test.describe('03 Manage the shopping cart', () => {
  test('Add, review, remove, and restore a cart item', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);

    // 1. Sign in with standard_user / secret_sauce and open the backpack details.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await expect(productDetailsPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(productDetailsPage.cartButton).toHaveAccessibleName(/Cart, empty/);

    // 2. Add the backpack to the cart.
    await productDetailsPage.addToCart();
    await expect(productDetailsPage.removeButton).toBeVisible();
    await expect(productDetailsPage.cartButton).toHaveAccessibleName(/Cart, 1 items/);

    // 3. Open the cart.
    await productDetailsPage.openCart();
    await expect(cartPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.productPrice('$29.99')).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    // 4. Remove the backpack from the cart.
    await cartPage.removeProduct('Sauce Labs Backpack');
    await expect(cartPage.productName('Sauce Labs Backpack')).toHaveCount(0);
    await expect(cartPage.cartButton).toHaveAccessibleName(/Cart, empty/);

    // 5. Continue shopping, add the backpack again, then return to the cart.
    await cartPage.continueShopping();
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartButton).toHaveAccessibleName(/Cart, 1 items/);
    await inventoryPage.openCart();
    await expect(cartPage.productName('Sauce Labs Backpack')).toHaveCount(1);
    await expect(cartPage.productPrice('$29.99')).toBeVisible();
    await expect(cartPage.cartButton).toHaveAccessibleName(/Cart, 1 items/);
  });
});
