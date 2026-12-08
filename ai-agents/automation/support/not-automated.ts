/**
 * Marks a step that cannot be automated reliably. The scenario is reported as skipped with the
 * reason, so it shows up in reports for a manual run instead of silently passing.
 */
export function notAutomated(reason: string): 'skipped' {
    console.warn(`[NOT AUTOMATED] ${reason}`);
    return 'skipped';
}
