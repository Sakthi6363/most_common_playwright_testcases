const { test, expect } = require('@playwright/test');
const { testData } = require('../utils/testData');

test.describe('Contact form', () => {
  test('submits contact form', async ({ page }) => {
    await page.goto('/contact_us');
    await page.locator('input[data-qa="name"]').fill(testData.contact.name);
    await page.locator('input[data-qa="email"]').fill(testData.contact.email);
    await page.locator('input[data-qa="subject"]').fill(testData.contact.subject);
    await page.locator('textarea[data-qa="message"]').fill(testData.contact.message);
    await page.locator('input[data-qa="submit-button"]').click();
    await expect(page.locator('body')).toContainText('Success! Your details have been submitted successfully.');
  });
});
