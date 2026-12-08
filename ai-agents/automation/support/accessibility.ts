import AxeBuilder from '@axe-core/webdriverio';

/** axe-core rules that check every control has an accessible name (TC-A11Y-001). */
export const LABEL_RULES = ['label', 'button-name', 'select-name', 'input-button-name', 'image-alt', 'link-name'];

/** axe-core rule for WCAG AA text contrast (TC-A11Y-002). */
export const CONTRAST_RULES = ['color-contrast'];

/** Runs the given axe-core rules on the current page and returns one line per failing element. */
export async function axeViolations(rules: string[]): Promise<string[]> {
    const result = await new AxeBuilder({ client: browser }).withRules(rules).analyze();
    return result.violations.flatMap((v) =>
        v.nodes.map((node) => `${v.id}: ${node.target.join(' ')} (${v.help})`),
    );
}
