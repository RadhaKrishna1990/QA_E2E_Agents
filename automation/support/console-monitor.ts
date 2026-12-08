/**
 * Collects browser console errors and uncaught exceptions through WebDriver BiDi.
 * Supported in Chrome, Edge and Firefox. Safari has no BiDi support.
 */
const errors: string[] = [];
let listening = false;

export async function startConsoleMonitoring(): Promise<void> {
    errors.length = 0;
    if (!browser.isBidi) {
        throw new Error('Console monitoring needs WebDriver BiDi (Chrome, Edge or Firefox)');
    }
    if (listening) return;
    await browser.sessionSubscribe({ events: ['log.entryAdded'] });
    browser.on('log.entryAdded', (entry) => {
        if (entry.level === 'error') errors.push(`[${entry.type}] ${entry.text ?? ''}`.trim());
    });
    listening = true;
}

export function consoleErrors(): string[] {
    return [...errors];
}
