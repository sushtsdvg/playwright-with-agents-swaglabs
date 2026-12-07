class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}

module.exports = { CheckoutCompletePage };
