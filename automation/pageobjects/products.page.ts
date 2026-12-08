import BasePage from './base.page';

class ProductsPage extends BasePage {
    public get title() {
        return this.$sel({
            web: '[data-test="title"]',
            android: '~test-PRODUCTS'
        });
    }

    public async waitUntilDisplayed() {
        await this.title.waitForDisplayed({ timeout: 10_000 });
    }
}

export default new ProductsPage();
