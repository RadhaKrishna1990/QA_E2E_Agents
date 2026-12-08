import BasePage, { type Sel } from './base.page.ts';

const SEL = {
    prices: { web: '[data-test="inventory-item-price"]' },
    subtotal: { web: '[data-test="subtotal-label"]' },
    tax: { web: '[data-test="tax-label"]' },
    total: { web: '[data-test="total-label"]' },
    finish: { web: '[data-test="finish"]' },
} satisfies Record<string, Sel>;

/** Reads the dollar amount from labels like "Item total: $29.99". */
const amount = (text: string): number => Number(text.replace(/[^\d.]/g, ''));

export interface OrderTotals {
    itemPrices: number[];
    itemTotal: number;
    tax: number;
    total: number;
}

/** Checkout step two: "Overview". */
class CheckoutOverviewPage extends BasePage {
    get finishButton() {
        return this.$sel(SEL.finish);
    }

    async totals(): Promise<OrderTotals> {
        return {
            itemPrices: await this.$$sel(SEL.prices).map(async (el) => amount(await el.getText())),
            itemTotal: amount(await this.text(SEL.subtotal)),
            tax: amount(await this.text(SEL.tax)),
            total: amount(await this.text(SEL.total)),
        };
    }

    async finish(): Promise<void> {
        await this.click(SEL.finish);
    }
}

export default new CheckoutOverviewPage();
