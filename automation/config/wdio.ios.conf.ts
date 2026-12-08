import { sharedConfig } from './wdio.shared.conf';

const app = process.env.IOS_APP;
const extra = process.env.TAGS ? ` and (${process.env.TAGS})` : '';

const iosCapability: WebdriverIO.Capabilities = {
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone Simulator',
    'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '18.0',
    ...(app
        ? { 'appium:app': app }
        : { browserName: 'Safari' })
};

export const config: WebdriverIO.Config = {
    ...sharedConfig,
    capabilities: [iosCapability],
    services: ['appium'],
    cucumberOpts: {
        ...sharedConfig.cucumberOpts,
        tags: `@ios${extra}`
    }
};
