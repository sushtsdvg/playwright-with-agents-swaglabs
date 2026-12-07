class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.description = page.locator('.inventory_details_desc');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.removeButton = page.locator('[data-test="remove"]');
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
    this.backButton = page.getByRole('button', { name: 'Back to products' });
  }

  productImage(productName) {
    return this.page.getByRole('img', { name: productName });
  }

  productName(productName) {
    return this.page.getByText(productName, { exact: true });
  }

  price(price) {
    return this.page.getByText(price, { exact: true });
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.cartButton.click();
  }

  async backToProducts() {
    await this.backButton.click();
  }
}

module.exports = { ProductDetailsPage };
