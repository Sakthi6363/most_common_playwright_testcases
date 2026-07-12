const { test, expect } = require('@playwright/test');
const { testData } = require('../utils/testData');
const { ProductPage } = require('../pages/ProductPage');

test.describe('Search', () => {
  test('valid search', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.open('/');
    await productPage.search(testData.product.searchQuery);
    await expect(page.locator('.product-image-wrapper')).toBeVisible();
  });

  test('invalid search', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.open('/');
    await productPage.search('not-a-real-product');
    await expect(page.locator('body')).toContainText('Searched Products');
  });
});
