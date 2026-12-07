class CartPage {
  constructor(page) {
    this.page = page;
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  productName(productName) {
    return this.page.getByText(productName, { exact: true });
  }

  productPrice(price) {
    return this.page.getByText(price, { exact: true });
  }

  async removeProduct(productName) {
    const productId = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
