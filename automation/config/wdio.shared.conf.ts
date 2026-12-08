import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const screenshotDir = path.join(root, 'reports', 'screenshots');

/**
 * Builds the Cucumber tag expression: the platform tag, plus an optional TAGS filter.
 * Example: TAGS="@smoke and @P1" -> "@web and (@smoke and @P1)"
 */
export function tagExpression(platformTag: '@web' | '@android' | '@ios'): string {
    const extra = process.env.TAGS ? ` and (${process.env.TAGS})` : '';
    return `${platformTag}${extra}`;
}

/** Settings shared by every platform. Platform configs only add capabilities, services and their tag. */
export const config: WebdriverIO.Config = {
    runner: 'local',
    specs: [path.join(root, 'features', '**', '*.feature')],
    exclude: [],
    maxInstances: Number(process.env.MAX_INSTANCES ?? 2),
    capabilities: [],

    baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    logLevel: 'warn',
    bail: 0,
    waitforTimeout: Number(process.env.WAIT_TIMEOUT ?? 10000),
    connectionRetryTimeout: 120000,
    connectionRetryCount: 2,

    framework: 'cucumber',
    cucumberOpts: {
        require: [path.join(root, 'step-definitions', '**', '*.ts')],
        backtrace: false,
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: true,
        tags: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false,
    },

    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: path.join(root, 'reports', 'allure-results'),
                useCucumberStepReporter: true,
                disableWebdriverStepsReporting: true,
                // takeScreenshot/saveScreenshot calls are attached to the Allure report automatically
                disableWebdriverScreenshotsReporting: false,
            },
        ],
    ],

    onPrepare() {
        fs.mkdirSync(screenshotDir, { recursive: true });
    },

    /** Save a screenshot when a step fails. It is attached to Allure and kept under reports/screenshots. */
    async afterStep(step, scenario, result) {
        if (result.passed) return;
        const tcTag = scenario.tags?.find((t) => t.name.startsWith('@TC-'))?.name.slice(1);
        const name = (tcTag ?? scenario.name).replace(/[^\w-]+/g, '_');
        const platform = browser.isAndroid ? 'android' : browser.isIOS ? 'ios' : 'web';
        await browser.saveScreenshot(path.join(screenshotDir, `${name}-${platform}-${Date.now()}.png`));
    },
};
