class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    this.quantity = page.locator('.cart_quantity');
    this.paymentInformation = page.getByText('Payment Information:');
    this.shippingInformation = page.getByText('Shipping Information:');
    this.itemTotal = page.getByText(/^Item total:/);
    this.tax = page.getByText(/^Tax:/);
    this.total = page.getByText(/^Total:/);
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  productName(productName) {
    return this.page.getByText(productName, { exact: true });
  }

  async finish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutOverviewPage };
