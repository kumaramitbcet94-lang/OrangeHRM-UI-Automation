
class LoginPage {

    constructor(page) {

        this.page = page;

        // Login page locators
        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');

        // Error message locator
        this.errorMessage = page.locator('.oxd-alert-content-text');
        this.requiredMessage = page.locator('.oxd-input-field-error-message');
    }

    // Open OrangeHRM login page
    async openLoginPage() {
        await this.page.goto('/web/index.php/auth/login');
    }

    // Enter username
    async enterUsername(username) {
        await this.username.fill(username);
    }

    // Enter password
    async enterPassword(password) {
        await this.password.fill(password);
    }

    // Click login button
    async clickLogin() {
        await this.loginButton.click();
    }

    // Login method
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = { LoginPage };
