const { test, expect } = require('@playwright/test');

test.describe('Product list', () => {
  test('shows products and filters', async ({ page }) => {
    await page.goto('/products');
    await expect(page.locator('.features_items')).toBeVisible();
    await page.locator('a[href="#Women"]').click();
    await expect(page.locator('.features_items')).toBeVisible();
  });
});
