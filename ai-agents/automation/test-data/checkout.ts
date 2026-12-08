export interface CheckoutInfo {
    firstName: string;
    lastName: string;
    postalCode: string;
}

export const CHECKOUT_INFO: CheckoutInfo = {
    firstName: 'Test',
    lastName: 'Shopper',
    postalCode: '10001',
};

/** Field names as written in the test cases, mapped to the CheckoutInfo key. */
export const CHECKOUT_FIELDS = {
    'First Name': 'firstName',
    'Last Name': 'lastName',
    'Postal Code': 'postalCode',
} as const;

export type CheckoutField = keyof typeof CHECKOUT_FIELDS;

/**
 * Sales tax rate applied by Sauce Demo. The user story says "correct tax" but gives no rate,
 * so this is the rate the application currently uses. Override with TAX_RATE if it changes.
 */
export const TAX_RATE = Number(process.env.TAX_RATE ?? 0.08);
