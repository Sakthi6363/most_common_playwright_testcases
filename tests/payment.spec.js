const { test, expect } = require('@playwright/test');

test.describe('Payment', () => {
  test('payment page is accessible', async ({ page }) => {
    await page.goto('/payment');
    await expect(page.locator('body')).toContainText('Payment');
  });
});
