import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanUpVideoDir, createEvidenceDirs, evidenceName, saveScreenshot, startMobileVideo, stopMobileVideo } from '../support/evidence.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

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

    /** Evidence folder for this run: artifacts/evidence/<RUN_ID>/{screenshots,videos} */
    onPrepare() {
        createEvidenceDirs();
    },

    onComplete() {
        cleanUpVideoDir();
    },

    async beforeScenario(world) {
        await startMobileVideo(evidenceName(world.pickle.tags, world.pickle.name));
    },

    /** Screenshot of the failing step. It is also attached to the Allure report. */
    async afterStep(_step, scenario, result) {
        if (result.passed) return;
        await saveScreenshot(`${evidenceName(scenario.tags, scenario.name)}-failed-step`);
    },

    /** Screenshot of the final screen of every scenario, then stop the mobile video. */
    async afterScenario(world, result) {
        const name = evidenceName(world.pickle.tags, world.pickle.name);
        await saveScreenshot(`${name}-${result.passed ? 'passed' : 'failed'}`);
        await stopMobileVideo(name, result.passed);
    },
};
