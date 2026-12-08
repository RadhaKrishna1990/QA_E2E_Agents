import LoginPage from '../pageobjects/login.page.ts';
import InventoryPage from '../pageobjects/inventory.page.ts';
import CartPage from '../pageobjects/cart.page.ts';
import CheckoutInformationPage from '../pageobjects/checkout-information.page.ts';
import CheckoutOverviewPage from '../pageobjects/checkout-overview.page.ts';
import CheckoutCompletePage from '../pageobjects/checkout-complete.page.ts';
import Header from '../pageobjects/components/header.component.ts';
import { USERS } from '../test-data/users.ts';
import { CHECKOUT_INFO } from '../test-data/checkout.ts';
import { ctx } from './context.ts';

/** Clears the session and cart so every scenario starts logged out with an empty cart. */
export async function resetAppState(): Promise<void> {
    if (!LoginPage.isWeb()) return; // native apps: reset with appium:noReset=false instead
    await LoginPage.open();
    await browser.execute(() => {
        window.localStorage.clear();
        window.sessionStorage.clear();
    });
    await browser.deleteAllCookies();
    await LoginPage.open();
}

export async function loginAs(username: string): Promise<void> {
    await LoginPage.open();
    await LoginPage.login(username);
    await Header.title.waitForDisplayed();
}

export async function addProductsToCart(names: string[]): Promise<void> {
    for (const name of names) {
        await InventoryPage.addToCart(name);
        ctx.cartItems.push(name);
    }
}

export async function openCheckoutInformation(): Promise<void> {
    if (!(await CartPage.isOpen())) await Header.openCart();
    await CartPage.checkout();
    await CheckoutInformationPage.continueButton.waitForDisplayed();
}

export const MAIN_SCREENS = ['Login', 'Products', 'Cart', 'Checkout information', 'Checkout overview'] as const;
export type MainScreen = (typeof MAIN_SCREENS)[number];

/**
 * Walks through every main screen of the purchase flow, starting logged out,
 * and calls `visit` on each one. Used by layout and accessibility scans.
 */
export async function forEachMainScreen(visit: (screen: MainScreen) => Promise<void>): Promise<void> {
    await LoginPage.open();
    await visit('Login');

    await LoginPage.login(USERS.standard);
    await Header.title.waitForDisplayed();
    await visit('Products');

    await addProductsToCart(['Sauce Labs Backpack']);
    await Header.openCart();
    await CartPage.checkoutButton.waitForDisplayed();
    await visit('Cart');

    await openCheckoutInformation();
    await visit('Checkout information');

    await CheckoutInformationPage.fill(CHECKOUT_INFO);
    await CheckoutInformationPage.continue();
    await CheckoutOverviewPage.finishButton.waitForDisplayed();
    await visit('Checkout overview');
}

/** Full purchase from login to order confirmation. */
export async function completePurchase(): Promise<void> {
    await forEachMainScreen(async () => {});
    await CheckoutOverviewPage.finish();
    await CheckoutCompletePage.header.waitForDisplayed();
}
