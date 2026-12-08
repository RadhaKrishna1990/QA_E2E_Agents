import BasePage, { type Sel } from './base.page.ts';

const SEL = {
    name: { web: '[data-test="inventory-item-name"]' },
    backToProducts: { web: '[data-test="back-to-products"]' },
} satisfies Record<string, Sel>;

/** Product details page, opened from the Products page. */
class ProductDetailsPage extends BasePage {
    get name() {
        return this.$sel(SEL.name);
    }

    /** Goes back and waits until the details page is gone, so the next lookup finds the Products page. */
    async backToProducts(): Promise<void> {
        await this.click(SEL.backToProducts);
        await this.$sel(SEL.backToProducts).waitForExist({ reverse: true });
    }
}

export default new ProductDetailsPage();
