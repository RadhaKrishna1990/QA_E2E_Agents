import BasePage, { type Sel } from './base.page.ts';
import { productSlug } from '../test-data/products.ts';

const SEL = {
    items: { web: '[data-test="inventory-item"]' },
    names: { web: '[data-test="inventory-item-name"]' },
    checkout: { web: '[data-test="checkout"]' },
    continueShopping: { web: '[data-test="continue-shopping"]' },
} satisfies Record<string, Sel>;

const removeButton = (name: string): Sel => ({ web: `[data-test="remove-${productSlug(name)}"]` });

class CartPage extends BasePage {
    get checkoutButton() {
        return this.$sel(SEL.checkout);
    }

    override async open(): Promise<void> {
        await super.open('/cart.html');
    }

    async isOpen(): Promise<boolean> {
        return this.checkoutButton.isDisplayed();
    }

    /** Names of the items in the cart; empty when the cart is empty. */
    async itemNames(): Promise<string[]> {
        await this.checkoutButton.waitForDisplayed();
        return this.$$sel(SEL.names).map((el) => el.getText());
    }

    async removeItem(name: string): Promise<void> {
        await this.click(removeButton(name));
        await this.$sel(removeButton(name)).waitForExist({ reverse: true });
    }

    async checkout(): Promise<void> {
        await this.click(SEL.checkout);
    }

    async continueShopping(): Promise<void> {
        await this.click(SEL.continueShopping);
        await this.$sel(SEL.continueShopping).waitForExist({ reverse: true });
    }
}

export default new CartPage();
