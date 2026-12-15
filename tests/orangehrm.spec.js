
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');

test.describe('OrangeHRM Login Test Suite', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.openLoginPage();

    });

    // TC_001 - Positive Test
    test('TC_001 - Login with valid credentials', async ({ page }) => {

        await loginPage.login('Admin', 'admin123');

        // Verify dashboard URL
        await expect(page).toHaveURL(/dashboard\/index/);

        // Verify dashboard heading
        await expect(
            page.locator('h6').filter({ hasText: 'Dashboard' })
        ).toBeVisible();

    });

    // TC_002 - Negative Test
    test('TC_002 - Login with invalid credentials', async ({ page }) => {

        await loginPage.login('InvalidUser', 'WrongPassword');

        // Verify invalid credentials message
        await expect(loginPage.errorMessage)
            .toHaveText('Invalid credentials');

        // Verify user remains on login page
        await expect(page).toHaveURL(/auth\/login/);

    });

    // TC_003 - Negative Test
    test('TC_003 - Login without entering credentials', async ({ page }) => {

        // Click login without entering username and password
        await loginPage.clickLogin();

        // Verify mandatory field validation
        await expect(loginPage.requiredMessage).toHaveCount(2);

        // Verify login page remains open
        await expect(page).toHaveURL(/auth\/login/);

    });

});
