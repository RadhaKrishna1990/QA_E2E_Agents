import { Then, When, type DataTable } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import CartPage from '../pageobjects/cart.page.ts';
import InventoryPage from '../pageobjects/inventory.page.ts';
import ProductDetailsPage from '../pageobjects/product-details.page.ts';
import Header from '../pageobjects/components/header.component.ts';
import { ctx } from '../support/context.ts';
import { addProductsToCart } from '../support/journeys.ts';
import { backgroundAndForeground } from '../support/mobile.ts';

const sorted = (items: string[]) => [...items].sort();

When('the user adds these products to the cart:', async (table: DataTable) => {
    await addProductsToCart(table.raw().map(([name]) => name));
});

When('the user opens the cart', async () => {
    await Header.openCart();
    await CartPage.checkoutButton.waitForDisplayed();
});

When('the user removes {string} from the cart', async (name: string) => {
    await CartPage.removeItem(name);
    ctx.cartItems = ctx.cartItems.filter((item) => item !== name);
});

When('the user opens the product {string}', async (name: string) => {
    await InventoryPage.openProduct(name);
    await expect(ProductDetailsPage.name).toHaveText(name);
});

When('the user navigates between pages', async () => {
    const [first, second = first] = ctx.cartItems;
    await InventoryPage.openProduct(first);
    await ProductDetailsPage.backToProducts();
    await Header.openCart();
    await CartPage.continueShopping();
    await InventoryPage.openProduct(second);
    await ProductDetailsPage.backToProducts();
    await expect(Header.title).toHaveText('Products');
});

When('the app is sent to the background and brought back', async () => {
    await backgroundAndForeground();
});

Then('the cart badge shows {int}', async (count: number) => {
    if (count === 0) await expect(Header.cartBadge).not.toBeExisting();
    else await expect(Header.cartBadge).toHaveText(String(count));
});

Then('the cart lists exactly these items:', async (table: DataTable) => {
    if (!(await CartPage.isOpen())) await Header.openCart();
    const expected = table.raw().map(([name]) => name);
    expect(sorted(await CartPage.itemNames())).toEqual(sorted(expected));
});

Then('the cart contents are unchanged', async () => {
    expect(sorted(await CartPage.itemNames())).toEqual(sorted(ctx.cartItems));
    expect(await Header.cartCount()).toBe(ctx.cartItems.length);
});

Then('the cart is empty', async () => {
    await expect(Header.cartBadge).not.toBeExisting();
    await Header.openCart();
    expect(await CartPage.itemNames()).toEqual([]);
});
