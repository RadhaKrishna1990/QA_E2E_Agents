import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import Header from '../pageobjects/components/header.component.ts';
import { ctx } from '../support/context.ts';
import { completePurchase, forEachMainScreen } from '../support/journeys.ts';
import { axeViolations, CONTRAST_RULES, LABEL_RULES } from '../support/accessibility.ts';
import { consoleErrors, startConsoleMonitoring } from '../support/console-monitor.ts';
import { notAutomated } from '../support/not-automated.ts';

async function scanEveryScreen(rules: string[]): Promise<void> {
    await forEachMainScreen(async (screen) => {
        for (const violation of await axeViolations(rules)) ctx.findings.push(`${screen}: ${violation}`);
    });
}

When('the user checks every main screen for controls without a label', async () => {
    await scanEveryScreen(LABEL_RULES);
});

When('the user checks every main screen for text and control contrast', async () => {
    await scanEveryScreen(CONTRAST_RULES);
});

Then('every control has a label', async () => {
    expect(ctx.findings).toEqual([]);
});

Then('the contrast meets WCAG AA', async () => {
    expect(ctx.findings).toEqual([]);
});

Given('{string} is enabled', async (screenReader: string) => {
    return notAutomated(
        `${screenReader} cannot be driven through Appium. Complete checkout with ${screenReader} on a device manually.`,
    );
});

When('the user completes checkout using {string}', async (screenReader: string) => {
    return notAutomated(`Checkout with ${screenReader} is a manual test.`);
});

Then('checkout can be completed using {string}', async (screenReader: string) => {
    return notAutomated(`Checkout with ${screenReader} is a manual test.`);
});

Given('the browser console is being monitored', async () => {
    await startConsoleMonitoring();
});

When('the user completes a full purchase', async () => {
    await completePurchase();
});

Then('no console errors or crashes occurred', async () => {
    await expect(Header.title).toBeDisplayed();
    expect(consoleErrors()).toEqual([]);
});
