const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('tbody tr');
    this.removeButton = page.locator('.cart_quantity_delete');
    this.checkoutButton = page.locator('.check_out');
  }

  async removeFirstItem() {
    await this.removeButton.first().click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
