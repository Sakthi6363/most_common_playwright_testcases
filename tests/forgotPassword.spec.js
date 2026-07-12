const { test, expect } = require('@playwright/test');

test.describe('Forgot password', () => {
  test('requests password reset', async ({ page }) => {
    await page.goto('/login');
    await page.locator('a[href="/password/forgot"]').click();
    await expect(page.locator('body')).toContainText('Forgot Password');
  });
});
