class InventoryPage {
  constructor(page) {
    this.page = page;
    this.productsHeading = page.getByText('Products', { exact: true });
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
    this.productCards = page.getByRole('button', { name: /^View details for / });
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async openProductDetails(productName) {
    await this.page.getByRole('button', { name: `View details for ${productName}` }).first().click();
  }

  async addProductToCart(productName) {
    const productId = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}

module.exports = { InventoryPage };
