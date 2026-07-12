const { test, expect } = require('@playwright/test');

test.describe('Checkout', () => {
  test('shows checkout summary', async ({ page }) => {
    await page.goto('/view_cart');
    await expect(page.locator('.check_out')).toBeVisible();
  });
});
