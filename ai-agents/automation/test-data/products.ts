/** Catalogue facts from the user story (AC2). */
export const EXPECTED_PRODUCT_COUNT = 6;

/** Sort options as written in the test cases, mapped to the value of the sort dropdown. */
export const SORT_OPTIONS = {
    'Name A-Z': 'az',
    'Name Z-A': 'za',
    'Price low-high': 'lohi',
    'Price high-low': 'hilo',
} as const;

export type SortOption = keyof typeof SORT_OPTIONS;

/** Turns a product name into the id Sauce Demo uses in data-test attributes. */
export function productSlug(name: string): string {
    return name.toLowerCase().replace(/\s+/g, '-');
}
