import BasePage, { type Sel } from './base.page.ts';

const SEL = {
    header: { web: '[data-test="complete-header"]' },
} satisfies Record<string, Sel>;

/** Checkout complete: order confirmation. */
class CheckoutCompletePage extends BasePage {
    get header() {
        return this.$sel(SEL.header);
    }
}

export default new CheckoutCompletePage();
