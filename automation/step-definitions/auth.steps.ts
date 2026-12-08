import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@wdio/globals';
import fs from 'node:fs';
import path from 'node:path';
import loginPage from '../pageobjects/login.page';
import productsPage from '../pageobjects/products.page';

const authData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../test-data/auth.json'), 'utf8')
) as {
    validStandardUser: {
        username: string;
        password: string;
    };
};

Given('the Android app or Chrome mobile web is open on the login page', async () => {
    await loginPage.open();
});

When('the user logs in with the valid standard Android user', async () => {
    await loginPage.login(
        authData.validStandardUser.username,
        authData.validStandardUser.password
    );
});

Then('the Products page is displayed', async () => {
    await productsPage.waitUntilDisplayed();
    await expect(productsPage.title).toBeDisplayed();
});
