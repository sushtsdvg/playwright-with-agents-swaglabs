// spec: test-plan.md
// seed: tests/seed.spec.ts

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventoryPage');
const { CartPage } = require('../pages/cartPage');
const { CheckoutInformationPage } = require('../pages/checkoutInformationPage');
const { CheckoutOverviewPage } = require('../pages/checkoutOverviewPage');
const { CheckoutCompletePage } = require('../pages/checkoutCompletePage');

test.describe('05 Review and place an order', () => {
  test('Complete a valid purchase and verify confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    const checkoutCompletePage = new CheckoutCompletePage(page);

    // 1. Sign in, add the Sauce Labs Backpack, open the cart, and select Checkout.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(checkoutInformationPage.firstNameInput).toBeVisible();
    await expect(checkoutInformationPage.lastNameInput).toBeVisible();
    await expect(checkoutInformationPage.postalCodeInput).toBeVisible();

    // 2. Enter Taylor, Tester, and 94105, then continue to the order overview.
    await checkoutInformationPage.enterFirstName('Taylor');
    await checkoutInformationPage.enterLastName('Tester');
    await checkoutInformationPage.enterPostalCode('94105');
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutOverviewPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(checkoutOverviewPage.quantity).toHaveText('1');
    await expect(checkoutOverviewPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $32.39');

    // 3. Finish the order.
    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.confirmationHeading).toBeVisible();
    await expect(checkoutCompletePage.cartButton).toHaveAccessibleName(/Cart, empty/);
    await expect(checkoutCompletePage.backHomeButton).toBeVisible();

    // 4. Return home.
    await checkoutCompletePage.backHome();
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName(/Cart, empty/);
  });
});
