// spec: test-plan.md
// seed: tests/seed.spec.ts

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventoryPage');
const { ProductDetailsPage } = require('../pages/productDetailsPage');

test.describe('02 Browse and inspect products', () => {
  test('Sort the catalog and inspect a product', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Sign in with standard_user / secret_sauce.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.sortDropdown).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName(/Cart, empty/);

    // 2. Sort by ascending price and inspect the first and last product prices.
    await inventoryPage.sortBy('Price (low to high)');
    await inventoryPage.openProductDetails('Sauce Labs Onesie');
    await expect(productDetailsPage.productName('Sauce Labs Onesie')).toBeVisible();
    await expect(productDetailsPage.price('$7.99')).toBeVisible();
    await productDetailsPage.backToProducts();
    await inventoryPage.sortBy('Price (low to high)');
    await inventoryPage.openProductDetails('Sauce Labs Fleece Jacket');
    await expect(productDetailsPage.productName('Sauce Labs Fleece Jacket')).toBeVisible();
    await expect(productDetailsPage.price('$49.99')).toBeVisible();
    await productDetailsPage.backToProducts();

    // 3. Sort by name descending and inspect the displayed order.
    await inventoryPage.sortBy('Name (Z to A)');
    await expect(inventoryPage.productCards.first()).toHaveAccessibleName('View details for Test.allTheThings() T-Shirt (Red)');
    await expect(inventoryPage.productCards.last()).toHaveAccessibleName('View details for Sauce Labs Backpack');

    // 4. Open the Sauce Labs Backpack product details.
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await expect(productDetailsPage.productImage('Sauce Labs Backpack')).toBeVisible();
    await expect(productDetailsPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(productDetailsPage.description).toContainText('carry.allTheThings()');
    await expect(productDetailsPage.price('$29.99')).toBeVisible();
    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await productDetailsPage.backToProducts();
    await expect(inventoryPage.productsHeading).toBeVisible();
  });
});
