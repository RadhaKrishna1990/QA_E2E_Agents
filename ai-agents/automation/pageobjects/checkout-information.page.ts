import BasePage, { type Sel } from './base.page.ts';
import { CHECKOUT_FIELDS, type CheckoutField, type CheckoutInfo } from '../test-data/checkout.ts';

const SEL = {
    firstName: { web: '[data-test="firstName"]' },
    lastName: { web: '[data-test="lastName"]' },
    postalCode: { web: '[data-test="postalCode"]' },
    continue: { web: '[data-test="continue"]' },
    error: { web: '[data-test="error"]' },
} satisfies Record<string, Sel>;

/** Checkout step one: "Your Information". */
class CheckoutInformationPage extends BasePage {
    get continueButton() {
        return this.$sel(SEL.continue);
    }

    get errorMessage() {
        return this.$sel(SEL.error);
    }

    field(name: CheckoutField) {
        return this.$sel(SEL[CHECKOUT_FIELDS[name]]);
    }

    async fill(info: CheckoutInfo): Promise<void> {
        await this.type(SEL.firstName, info.firstName);
        await this.type(SEL.lastName, info.lastName);
        await this.type(SEL.postalCode, info.postalCode);
    }

    /** Current values in the form, used to check that nothing was lost. */
    async values(): Promise<CheckoutInfo> {
        return {
            firstName: await this.$sel(SEL.firstName).getValue(),
            lastName: await this.$sel(SEL.lastName).getValue(),
            postalCode: await this.$sel(SEL.postalCode).getValue(),
        };
    }

    async continue(): Promise<void> {
        await this.click(SEL.continue);
    }
}

export default new CheckoutInformationPage();
