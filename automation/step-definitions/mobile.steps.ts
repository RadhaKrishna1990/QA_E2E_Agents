import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import InventoryPage from '../pageobjects/inventory.page.ts';
import CheckoutInformationPage from '../pageobjects/checkout-information.page.ts';
import type { CheckoutField } from '../test-data/checkout.ts';
import { ctx } from '../support/context.ts';
import { forEachMainScreen } from '../support/journeys.ts';
import { findLayoutProblems, isInVisibleViewport } from '../support/layout.ts';
import { canToggleNetwork, iosSwipeBack, pressAndroidBack, rotate, setNetwork, swipe } from '../support/mobile.ts';
import { notAutomated } from '../support/not-automated.ts';

When('the user views every main screen of the app', async () => {
    await forEachMainScreen(async (screen) => {
        for (const problem of await findLayoutProblems()) ctx.findings.push(`${screen}: ${problem}`);
    });
});

Then('no screen has clipped or overlapping elements', async () => {
    expect(ctx.findings).toEqual([]);
});

When('the user scrolls to the last product and taps its {string} button', async (_button: string) => {
    const button = InventoryPage.lastAddButton;
    await button.scrollIntoView({ block: 'center' });
    await button.tap();
});

When('the user swipes back to the top of the page', async () => {
    await swipe('down');
    await expect(InventoryPage.items).toBeElementsArrayOfSize({ gte: 1 });
});

When('the user taps the {string} field', async (field: CheckoutField) => {
    await CheckoutInformationPage.field(field).tap();
});

Then('the {string} field is not hidden by the keyboard', async (field: CheckoutField) => {
    const element = await CheckoutInformationPage.field(field).getElement();
    await browser.waitUntil(() => isInVisibleViewport(element), {
        timeoutMsg: `"${field}" is hidden by the soft keyboard`,
    });
});

Then('the Continue button can be reached while the keyboard is open', async () => {
    const button = await CheckoutInformationPage.continueButton.getElement();
    await button.scrollIntoView({ block: 'center' });
    expect(await isInVisibleViewport(button)).toBe(true);
});

When('the device is rotated to landscape', async () => {
    await rotate('LANDSCAPE');
    ctx.orientationChanged = true;
});

When('the network connection is lost and then restored', async () => {
    if (!canToggleNetwork()) {
        return notAutomated('iOS simulators cannot switch the network off through Appium. Check network loss manually.');
    }
    await setNetwork(false);
    ctx.networkChanged = true;
    await setNetwork(true);
});

Then('a sensible network message is shown', async () => {
    return notAutomated('The test case does not define the expected network message. Confirm it manually.');
});

When('the user swipes back from the left edge of the screen', async () => {
    await iosSwipeBack();
});

When('the user presses the Android hardware Back button', async () => {
    await pressAndroidBack();
});

Then('the layout respects the iOS Safe Area', async () => {
    return notAutomated('Safe Area insets cannot be measured reliably through Appium. Check notch and home indicator areas manually.');
});

Then('Android permission prompts behave correctly', async () => {
    return notAutomated('Sauce Demo mobile web requests no Android permissions. Check again when a native app is tested.');
});
