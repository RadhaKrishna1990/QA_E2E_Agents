import BasePage, { type Sel } from './base.page.ts';
import { SORT_OPTIONS, productSlug, type SortOption } from '../test-data/products.ts';

const SEL = {
    items: { web: '[data-test="inventory-item"]' },
    names: { web: '[data-test="inventory-item-name"]' },
    prices: { web: '[data-test="inventory-item-price"]' },
    images: { web: 'img.inventory_item_img' },
    addButtons: { web: '[data-test="inventory-item"] button[data-test^="add-to-cart"]' },
    lastAddButton: { web: '[data-test="inventory-item"]:last-child button[data-test^="add-to-cart"]' },
    sort: { web: '[data-test="product-sort-container"]' },
} satisfies Record<string, Sel>;

const addButton = (name: string): Sel => ({ web: `[data-test="add-to-cart-${productSlug(name)}"]` });
const removeButton = (name: string): Sel => ({ web: `[data-test="remove-${productSlug(name)}"]` });

/** Products page (inventory). */
class InventoryPage extends BasePage {
    get items() {
        return this.$$sel(SEL.items);
    }

    get names() {
        return this.$$sel(SEL.names);
    }

    get prices() {
        return this.$$sel(SEL.prices);
    }

    get images() {
        return this.$$sel(SEL.images);
    }

    get addButtons() {
        return this.$$sel(SEL.addButtons);
    }

    override async open(): Promise<void> {
        await super.open('/inventory.html');
    }

    async productNames(): Promise<string[]> {
        await this.$sel(SEL.names).waitForDisplayed();
        return this.names.map((el) => el.getText());
    }

    async productPrices(): Promise<number[]> {
        await this.$sel(SEL.prices).waitForDisplayed();
        return this.prices.map(async (el) => Number((await el.getText()).replace('$', '')));
    }

    async sortBy(option: SortOption): Promise<void> {
        const select = this.$sel(SEL.sort);
        await select.waitForDisplayed();
        await select.selectByAttribute('value', SORT_OPTIONS[option]);
    }

    async addToCart(name: string): Promise<void> {
        await this.click(addButton(name));
        await this.$sel(removeButton(name)).waitForDisplayed();
    }

    /** Opens the product details page by clicking the product name. */
    async openProduct(name: string): Promise<void> {
        await this.$sel(SEL.names).waitForDisplayed();
        for (const link of await this.names.getElements()) {
            if ((await link.getText()) === name) {
                await link.click();
                await this.$sel(SEL.sort).waitForExist({ reverse: true });
                return;
            }
        }
        throw new Error(`Product "${name}" is not on the Products page`);
    }

    /** Last "Add to cart" button on the page, used for scroll and tap checks. */
    get lastAddButton() {
        return this.$sel(SEL.lastAddButton);
    }
}

export default new InventoryPage();
