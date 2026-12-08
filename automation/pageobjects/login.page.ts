import BasePage from './base.page';

class LoginPage extends BasePage {
    public get username() {
        return this.$sel({
            web: '[data-test="username"]',
            android: '~test-Username'
        });
    }

    public get password() {
        return this.$sel({
            web: '[data-test="password"]',
            android: '~test-Password'
        });
    }

    public get loginButton() {
        return this.$sel({
            web: '[data-test="login-button"]',
            android: '~test-LOGIN'
        });
    }

    public async open() {
        if (this.isMobileWeb()) {
            await browser.url('/');
        }
        await this.username.waitForDisplayed({ timeout: 10_000 });
    }

    public async login(username: string, password: string) {
        await this.username.setValue(username);
        await this.password.setValue(password);
        await this.loginButton.click();
    }
}

export default new LoginPage();
