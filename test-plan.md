# Sauce Demo E-commerce Test Plan

## Application Overview

Test the five primary end-user operations in the Sauce Demo storefront: sign in, browse products, manage the cart, provide checkout information, and place an order. The live UI exposes a login form with documented demo credentials, a six-item catalog with name/price sorting and product detail pages, add/remove cart actions, required first/last/postal-code checkout fields, an order overview with item/tax/total amounts, and a final order confirmation. Each test is independent and begins in a fresh browser session with an empty cart. Use standard_user / secret_sauce unless a negative sign-in case is being tested.

## Test Scenarios

### 1. 1. Sign in

**Seed:** `tests/seed.spec.ts`

#### 1.1. Authenticate with valid and invalid demo credentials

**File:** `tests/sign-in.spec.ts`

**Steps:**
  1. Starting from a fresh browser session, open https://www.saucedemo.com.
    - expect: The Swag Labs login form is shown with Username, Password, and Login controls.
  2. Submit an incorrect username and password.
    - expect: Sign-in is rejected and an authentication error is displayed; the user remains on the login page.
  3. Enter the documented locked_out_user username and the documented password secret_sauce, then submit.
    - expect: Sign-in is rejected with a locked-out account message; the user remains on the login page.
  4. Enter standard_user and secret_sauce, then submit.
    - expect: The Products catalog loads successfully.
    - expect: The shopping cart is empty.

### 2. 2. Browse and inspect products

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sort the catalog and inspect a product

**File:** `tests/browse-products.spec.ts`

**Steps:**
  1. Starting from a fresh browser session, sign in with standard_user / secret_sauce.
    - expect: The Products page displays the product catalog, sort control, and empty cart.
  2. Select Price (low to high) from the Sort products control and inspect the first and last product prices.
    - expect: Products are ordered by ascending price, with the least expensive first and the most expensive last.
  3. Select Name (Z to A), then inspect the displayed product order.
    - expect: Products are ordered by name descending.
  4. Open the Sauce Labs Backpack product details.
    - expect: The product detail page shows the backpack name, image, description, price, and Add to cart action.
    - expect: The Back to products action returns to the catalog.

### 3. 3. Manage the shopping cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add, review, remove, and restore a cart item

**File:** `tests/manage-cart.spec.ts`

**Steps:**
  1. Starting from a fresh browser session, sign in with standard_user / secret_sauce and open the Sauce Labs Backpack detail page.
    - expect: The backpack detail page is shown and the cart count is empty.
  2. Add the backpack to the cart.
    - expect: The action changes to Remove and the cart count becomes 1.
  3. Open the cart.
    - expect: The cart lists the Sauce Labs Backpack with quantity 1 and its expected price.
    - expect: Continue Shopping and Checkout actions are available.
  4. Remove the backpack from the cart.
    - expect: The cart item is removed and the cart count returns to empty/zero.
    - expect: No stale item remains in the cart.
  5. Continue shopping, add the backpack again, then return to the cart.
    - expect: The backpack appears exactly once and the cart count is 1.

### 4. 4. Provide checkout information

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate required checkout fields and continue

**File:** `tests/checkout-information.spec.ts`

**Steps:**
  1. Starting from a fresh browser session, sign in with standard_user / secret_sauce, add one product to the cart, open the cart, and select Checkout.
    - expect: The Checkout: Your Information page shows First Name, Last Name, Zip/Postal Code, Cancel, and Continue controls.
  2. Leave all information fields blank and select Continue.
    - expect: Checkout does not advance and a required-field validation error is displayed.
  3. Enter a valid first name only and select Continue.
    - expect: Checkout does not advance and validation identifies the missing last name.
  4. Enter a valid last name while leaving postal code blank, then select Continue.
    - expect: Checkout does not advance and validation identifies the missing postal code.
  5. Enter a valid postal code and select Continue.
    - expect: The Checkout: Overview page loads.
    - expect: The selected product and quantity are shown along with payment and shipping information.
    - expect: Item total, tax, and grand total are displayed and the grand total equals item total plus tax.

### 5. 5. Review and place an order

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete a valid purchase and verify confirmation

**File:** `tests/place-order.spec.ts`

**Steps:**
  1. Starting from a fresh browser session, sign in with standard_user / secret_sauce, add the Sauce Labs Backpack to the cart, open the cart, and select Checkout.
    - expect: The checkout information form is displayed for the one-item order.
  2. Enter Taylor as first name, Tester as last name, and 94105 as postal code, then select Continue.
    - expect: The order overview shows the backpack and quantity 1.
    - expect: The displayed item total is $29.99, tax is $2.40, and total is $32.39.
  3. Select Finish.
    - expect: The Checkout: Complete! confirmation page is displayed with a thank-you message.
    - expect: The cart is empty.
    - expect: A Back Home action is available.
  4. Select Back Home.
    - expect: The Products catalog is displayed and the cart remains empty.
