import { config as shared, tagExpression } from './wdio.shared.conf.ts';

/**
 * iOS via Appium (XCUITest). Needs macOS with Xcode and a simulator.
 * Mobile web (default): Safari on the simulator opens BASE_URL.
 * Native app: set IOS_APP to a .app (simulator) or .ipa (real device) path.
 */
const app = process.env.IOS_APP;

const capability: WebdriverIO.Capabilities = {
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': process.env.IOS_DEVICE ?? 'iPhone 16',
    ...(process.env.IOS_VERSION ? { 'appium:platformVersion': process.env.IOS_VERSION } : {}),
    ...(process.env.IOS_UDID ? { 'appium:udid': process.env.IOS_UDID } : {}),
    'appium:orientation': (process.env.ORIENTATION ?? 'PORTRAIT').toUpperCase() as 'PORTRAIT' | 'LANDSCAPE',
    'appium:newCommandTimeout': 240,
    ...(app ? { 'appium:app': app } : { browserName: 'Safari' }),
};

export const config: WebdriverIO.Config = {
    ...shared,
    maxInstances: 1,
    port: Number(process.env.APPIUM_PORT ?? 4723),
    services: [['appium', { args: { port: Number(process.env.APPIUM_PORT ?? 4723) } }]],
    capabilities: [capability],
    cucumberOpts: { ...shared.cucumberOpts, tags: tagExpression('@ios') },
};
