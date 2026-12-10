import BasePage, { type Sel } from './base.page.ts';
import { PASSWORD } from '../test-data/users.ts';

const SEL = {
    username: { web: '[data-test="username"]', ios: '~test-Username' },
    password: { web: '[data-test="password"]', ios: '~test-Password' },
    loginButton: { web: '[data-test="login-button"]', ios: '~test-LOGIN' },
    error: { web: '[data-test="error"]', ios: '~test-Error' },
} satisfies Record<string, Sel>;

export type LoginField = 'username' | 'password';

class LoginPage extends BasePage {
    get loginButton() {
        return this.$sel(SEL.loginButton);
    }

    get errorMessage() {
        return this.$sel(SEL.error);
    }

    field(name: LoginField) {
        return this.$sel(SEL[name]);
    }

    override async open(): Promise<void> {
        await super.open('/');
    }

    async enterCredentials(username: string, password: string = PASSWORD): Promise<void> {
        await this.type(SEL.username, username);
        await this.type(SEL.password, password);
    }

    async submit(): Promise<void> {
        await this.click(SEL.loginButton);
    }

    async login(username: string, password: string = PASSWORD): Promise<void> {
        await this.enterCredentials(username, password);
        await this.submit();
    }

    /** True when the field is highlighted as invalid. */
    async fieldHasError(name: LoginField): Promise<boolean> {
        if (browser.isIOS && !this.isWeb()) {
            const message = await this.text(SEL.error);
            const fieldLabel = name === 'username' ? 'Username' : 'Password';
            return message.includes(fieldLabel) && message.includes('required');
        }
        const cls = (await this.field(name).getAttribute('class')) ?? '';
        return cls.includes('input_error') || cls.includes('error');
    }
}

export default new LoginPage();
