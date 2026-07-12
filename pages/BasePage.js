const { expect } = require('@playwright/test');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async open(path = '/') {
    await this.page.goto(path);
  }

  async waitForLoaded() {
    await this.page.waitForLoadState('networkidle');
  }

  async click(locator) {
    await locator.click();
  }

  async type(locator, text) {
    await locator.fill(text);
  }

  async expectVisible(locator) {
    await expect(locator).toBeVisible();
  }
}

module.exports = { BasePage };
