import type { CheckoutInfo } from '../test-data/checkout.ts';

/** Data shared between the steps of one scenario. Reset before every scenario. */
export interface ScenarioContext {
    cartItems: string[];
    checkoutInfo?: CheckoutInfo;
    loginStartedAt?: number;
    /** Problems found by scan steps (layout, accessibility), checked by the Then step. */
    findings: string[];
    orientationChanged: boolean;
    networkChanged: boolean;
}

const fresh = (): ScenarioContext => ({
    cartItems: [],
    checkoutInfo: undefined,
    loginStartedAt: undefined,
    findings: [],
    orientationChanged: false,
    networkChanged: false,
});

export const ctx: ScenarioContext = fresh();

export function resetContext(): void {
    Object.assign(ctx, fresh());
}
