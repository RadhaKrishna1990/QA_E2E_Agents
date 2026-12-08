import { config as shared, tagExpression } from './wdio.shared.conf.ts';

/**
 * Android via Appium (UiAutomator2).
 * Mobile web (default): Chrome on the device opens BASE_URL.
 * Native app: set ANDROID_APP to an .apk path.
 */
const app = process.env.ANDROID_APP;

const capability: WebdriverIO.Capabilities = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.ANDROID_DEVICE ?? 'Android Emulator',
    ...(process.env.ANDROID_VERSION ? { 'appium:platformVersion': process.env.ANDROID_VERSION } : {}),
    ...(process.env.ANDROID_UDID ? { 'appium:udid': process.env.ANDROID_UDID } : {}),
    'appium:orientation': (process.env.ORIENTATION ?? 'PORTRAIT').toUpperCase() as 'PORTRAIT' | 'LANDSCAPE',
    'appium:newCommandTimeout': 240,
    ...(app
        ? { 'appium:app': app, 'appium:autoGrantPermissions': true }
        : { browserName: 'Chrome', 'appium:chromedriverAutodownload': true }),
};

export const config: WebdriverIO.Config = {
    ...shared,
    maxInstances: 1,
    port: Number(process.env.APPIUM_PORT ?? 4723),
    services: [['appium', { args: { port: Number(process.env.APPIUM_PORT ?? 4723), allowInsecure: 'uiautomator2:chromedriver_autodownload' } }]],
    capabilities: [capability],
    cucumberOpts: { ...shared.cucumberOpts, tags: tagExpression('@android') },
};
