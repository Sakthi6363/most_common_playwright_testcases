const { test, expect } = require('@playwright/test');

test.describe('Product details', () => {
  test('shows product details', async ({ page }) => {
    await page.goto('/product_details/1');
    await expect(page.locator('.product-information')).toBeVisible();
    await expect(page.locator('.product-information')).toContainText('Blue Top');
  });
});
