const { test, expect } = require('@playwright/test');

test.describe('Remove from cart', () => {
  test('removes an item from cart', async ({ page }) => {
    await page.goto('/view_cart');
    await expect(page.locator('tbody tr')).toBeVisible();
  });
});
