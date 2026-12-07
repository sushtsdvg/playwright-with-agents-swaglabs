// spec: test-plan.md
// seed: tests/seed.spec.ts

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { InventoryPage } = require('../pages/inventoryPage');
const { CartPage } = require('../pages/cartPage');
const { CheckoutInformationPage } = require('../pages/checkoutInformationPage');
const { CheckoutOverviewPage } = require('../pages/checkoutOverviewPage');

test.describe('04 Provide checkout information', () => {
  test('Validate required checkout fields and continue', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckoutInformationPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    // 1. Sign in, add one product, open the cart, and select Checkout.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(checkoutInformationPage.firstNameInput).toBeVisible();
    await expect(checkoutInformationPage.lastNameInput).toBeVisible();
    await expect(checkoutInformationPage.postalCodeInput).toBeVisible();
    await expect(checkoutInformationPage.cancelButton).toBeVisible();
    await expect(checkoutInformationPage.continueButton).toBeVisible();

    // 2. Submit with all information fields blank.
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutInformationPage.errorMessage).toContainText('First Name is required');

    // 3. Enter only a first name and submit.
    await checkoutInformationPage.enterFirstName('Taylor');
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutInformationPage.errorMessage).toContainText('Last Name is required');

    // 4. Enter a last name but leave postal code blank, then submit.
    await checkoutInformationPage.enterLastName('Tester');
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutInformationPage.errorMessage).toContainText('Postal Code is required');

    // 5. Enter a valid postal code and continue to the overview.
    await checkoutInformationPage.enterPostalCode('94105');
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutOverviewPage.productName('Sauce Labs Backpack')).toBeVisible();
    await expect(checkoutOverviewPage.quantity).toHaveText('1');
    await expect(checkoutOverviewPage.paymentInformation).toBeVisible();
    await expect(checkoutOverviewPage.shippingInformation).toBeVisible();
    await expect(checkoutOverviewPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $32.39');
  });
});
