import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import InventoryPage from '../pageobjects/inventory.page.ts';
import Header from '../pageobjects/components/header.component.ts';
import type { SortOption } from '../test-data/products.ts';

When('the user opens the Products page', async () => {
    await InventoryPage.open();
    await expect(Header.title).toHaveText('Products');
});

When('the user sorts the products by {string}', async (option: SortOption) => {
    await InventoryPage.sortBy(option);
});

Then('{int} products are shown', async (count: number) => {
    await expect(InventoryPage.items).toBeElementsArrayOfSize(count);
});

Then('each product has a name, price, image and {string} button', async (buttonText: string) => {
    const count = await InventoryPage.items.length;
    await expect(InventoryPage.names).toBeElementsArrayOfSize(count);
    await expect(InventoryPage.prices).toBeElementsArrayOfSize(count);
    await expect(InventoryPage.images).toBeElementsArrayOfSize(count);
    await expect(InventoryPage.addButtons).toBeElementsArrayOfSize(count);

    for (const name of await InventoryPage.productNames()) expect(name.trim()).not.toBe('');
    for (const price of await InventoryPage.productPrices()) expect(price).toBeGreaterThan(0);
    for (const image of await InventoryPage.images.getElements()) await expect(image).toHaveAttribute('src', expect.stringMatching(/\S/));
    for (const button of await InventoryPage.addButtons.getElements()) await expect(button).toHaveText(new RegExp(buttonText, 'i'));
});

Then('the products are ordered by {string}', async (option: SortOption) => {
    if (option.startsWith('Name')) {
        const names = await InventoryPage.productNames();
        const expected = [...names].sort((a, b) => a.localeCompare(b));
        if (option === 'Name Z-A') expected.reverse();
        expect(names).toEqual(expected);
    } else {
        const prices = await InventoryPage.productPrices();
        const expected = [...prices].sort((a, b) => a - b);
        if (option === 'Price high-low') expected.reverse();
        expect(prices).toEqual(expected);
    }
});
