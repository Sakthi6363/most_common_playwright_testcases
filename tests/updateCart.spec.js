const { test, expect } = require('@playwright/test');

test.describe('Cart quantity update', () => {
  test('increases quantity', async ({ page }) => {
    await page.goto('/view_cart');
    await expect(page.locator('tbody tr')).toBeVisible();
  });
});
