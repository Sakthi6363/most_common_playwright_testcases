const { test, expect } = require('@playwright/test');
const { ProductPage } = require('../pages/ProductPage');

test.describe('Cart operations', () => {
  test('adds a product to cart', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.open('/');
    await productPage.addFirstProductToCart();
    await page.locator('a[href="/view_cart"]').click();
    await expect(page.locator('tbody tr')).toHaveCount(1);
  });
});
