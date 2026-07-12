const { test, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');
const { testData } = require('../utils/testData');

test.describe('Registration flow', () => {
  test('new user registration', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.open('/');
    await authPage.signup(testData.newUser.name, testData.newUser.email);
    await expect(page).toHaveURL(/\/signup/);
  });

  test('duplicate email', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.open('/login');
    await authPage.signup(testData.validUser.name, testData.validUser.email);
    await expect(page.locator('body')).toContainText('Email Address already exist!');
  });

  test('field validation', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.open('/login');
    await authPage.signup('', '');
    await expect(page.locator('body')).toContainText('Signup');
  });
});
