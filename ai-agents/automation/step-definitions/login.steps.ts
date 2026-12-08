import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import LoginPage, { type LoginField } from '../pageobjects/login.page.ts';
import Header from '../pageobjects/components/header.component.ts';
import { ctx } from '../support/context.ts';
import { loginAs } from '../support/journeys.ts';
import { USERS } from '../test-data/users.ts';

const FIELD_MESSAGES: Record<LoginField, string> = {
    username: 'Username is required',
    password: 'Password is required',
};

Given('the user is on the Sauce Demo login page', async () => {
    await LoginPage.open();
    await expect(LoginPage.loginButton).toBeDisplayed();
});

Given('the user is logged in as {string}', async (username: string) => {
    await loginAs(username);
});

When('the user logs in as {string}', async (username: string) => {
    await LoginPage.enterCredentials(username);
    ctx.loginStartedAt = Date.now();
    await LoginPage.submit();
});

When('the user submits the login form with an empty {string}', async (field: LoginField) => {
    if (field === 'username') await LoginPage.enterCredentials('');
    else await LoginPage.enterCredentials(USERS.standard, '');
    await LoginPage.submit();
});

Then('the Products page is displayed', async () => {
    await expect(Header.title).toHaveText('Products');
    await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
});

Then('the login error {string} is shown', async (message: string) => {
    await expect(LoginPage.errorMessage).toHaveText(expect.stringContaining(message));
});

Then('a validation error is shown for the {string} field', async (field: LoginField) => {
    await expect(LoginPage.errorMessage).toHaveText(expect.stringContaining(FIELD_MESSAGES[field]));
    expect(await LoginPage.fieldHasError(field)).toBe(true);
});

Then('the login completes in under {int} seconds', async (seconds: number) => {
    if (ctx.loginStartedAt === undefined) throw new Error('Login start time was not recorded');
    await Header.title.waitForDisplayed({ timeout: seconds * 1000 * 3 });
    const elapsed = Date.now() - ctx.loginStartedAt;
    expect(elapsed).toBeLessThan(seconds * 1000);
});
