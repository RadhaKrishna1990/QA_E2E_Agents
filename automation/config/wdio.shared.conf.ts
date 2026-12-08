import 'dotenv/config';
import { addAttachment } from '@wdio/allure-reporter';

type SharedConfig = Partial<WebdriverIO.Config> & {
    afterStep: (
        step: unknown,
        scenario: unknown,
        result: { error?: Error }
    ) => Promise<void>;
};

export const sharedConfig: SharedConfig = {
    runner: 'local',
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    specs: ['./features/**/*.feature'],
    maxInstances: 5,
    logLevel: 'warn',
    framework: 'cucumber',
    reporters: [
        'spec',
        ['allure', {
            outputDir: './reports/allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    cucumberOpts: {
        require: ['./step-definitions/**/*.ts'],
        requireModule: ['ts-node/register'],
        timeout: 60_000,
        tags: ''
    },
    connectionRetryCount: 2,
    connectionRetryTimeout: 120_000,
    waitforTimeout: 10_000,
    afterStep: async (_step, _scenario, result) => {
        if (result.error) {
            const screenshot = await browser.takeScreenshot();
            await addAttachment(
                'Failed step screenshot',
                Buffer.from(screenshot, 'base64'),
                'image/png'
            );
        }
    }
};
