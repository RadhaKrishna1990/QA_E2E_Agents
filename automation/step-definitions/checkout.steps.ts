import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import CheckoutInformationPage from '../pageobjects/checkout-information.page.ts';
import CheckoutOverviewPage from '../pageobjects/checkout-overview.page.ts';
import CheckoutCompletePage from '../pageobjects/checkout-complete.page.ts';
import { CHECKOUT_FIELDS, CHECKOUT_INFO, TAX_RATE, type CheckoutField } from '../test-data/checkout.ts';
import { ctx } from '../support/context.ts';
import { openCheckoutInformation } from '../support/journeys.ts';

/** Rounds money to cents to avoid floating point noise. */
const cents = (value: number) => Math.round(value * 100) / 100;

When('the user is on the checkout information page', async () => {
    await openCheckoutInformation();
});

When('the user enters first name, last name and postal code', async () => {
    await CheckoutInformationPage.fill(CHECKOUT_INFO);
    ctx.checkoutInfo = { ...CHECKOUT_INFO };
});

When('the user continues to the overview', async () => {
    await CheckoutInformationPage.continue();
    await expect(CheckoutOverviewPage.finishButton).toBeDisplayed();
});

When('the user continues with {string} left empty', async (field: CheckoutField) => {
    await CheckoutInformationPage.fill({ ...CHECKOUT_INFO, [CHECKOUT_FIELDS[field]]: '' });
    await CheckoutInformationPage.continue();
});

When('the user clicks Finish', async () => {
    await CheckoutOverviewPage.finish();
});

Then('the overview shows the correct item total, tax and total', async () => {
    const { itemPrices, itemTotal, tax, total } = await CheckoutOverviewPage.totals();
    expect(itemPrices).toHaveLength(ctx.cartItems.length);
    expect(itemTotal).toBe(cents(itemPrices.reduce((sum, price) => sum + price, 0)));
    expect(tax).toBe(cents(itemTotal * TAX_RATE));
    expect(total).toBe(cents(itemTotal + tax));
});

Then('the message {string} is shown', async (message: string) => {
    await expect(CheckoutCompletePage.header).toHaveText(message);
});

Then('the checkout error {string} is shown', async (message: string) => {
    await expect(CheckoutInformationPage.errorMessage).toHaveText(message);
});

Then('the checkout form still has the entered values', async () => {
    if (!ctx.checkoutInfo) throw new Error('No checkout information was entered in this scenario');
    expect(await CheckoutInformationPage.values()).toEqual(ctx.checkoutInfo);
});
