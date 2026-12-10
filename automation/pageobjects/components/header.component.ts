import BasePage, { type Sel } from '../base.page.ts';

const SEL = {
    title: { web: '[data-test="title"]', ios: '~test-TITLE' },
    cartLink: { web: '[data-test="shopping-cart-link"]' },
    cartBadge: { web: '[data-test="shopping-cart-badge"]' },
} satisfies Record<string, Sel>;

/** Header shown on every page after login: page title and cart icon. */
class HeaderComponent extends BasePage {
    get title() {
        return this.$sel(SEL.title);
    }

    get cartBadge() {
        return this.$sel(SEL.cartBadge);
    }

    /** Number on the cart badge; 0 when the badge is not shown. */
    async cartCount(): Promise<number> {
        return (await this.cartBadge.isExisting()) ? Number(await this.cartBadge.getText()) : 0;
    }

    async openCart(): Promise<void> {
        await this.click(SEL.cartLink);
    }
}

export default new HeaderComponent();
