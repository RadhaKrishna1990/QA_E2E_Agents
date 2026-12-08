import { sharedConfig } from './wdio.shared.conf';

const app = process.env.ANDROID_APP;
const extra = process.env.TAGS ? ` and (${process.env.TAGS})` : '';

const androidCapability: WebdriverIO.Capabilities = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
    'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '13',
    ...(app
        ? { 'appium:app': app }
        : { browserName: 'Chrome' })
};

export const config: WebdriverIO.Config = {
    ...sharedConfig,
    capabilities: [androidCapability],
    services: ['appium'],
    cucumberOpts: {
        ...sharedConfig.cucumberOpts,
        tags: `@android${extra}`
    }
};
