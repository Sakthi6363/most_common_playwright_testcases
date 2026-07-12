const { BasePage } = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('input[id="search_product"]');
    this.searchButton = page.locator('button[id="submit_search"]');
    this.productList = page.locator('.product-image-wrapper');
    this.addToCartButtons = page.locator('.add-to-cart');
    this.viewCart = page.locator('a[href="/view_cart"]');
  }

  async search(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async openCart() {
    await this.viewCart.click();
  }
}

module.exports = { ProductPage };
