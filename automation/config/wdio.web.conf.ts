import { sharedConfig } from './wdio.shared.conf';

const browserCapabilities: Record<string, WebdriverIO.Capabilities> = {
    chrome: { browserName: 'chrome' },
    firefox: { browserName: 'firefox' },
    edge: { browserName: 'MicrosoftEdge' },
    safari: { browserName: 'safari' }
};

const requestedBrowser = process.env.BROWSER?.trim().toLowerCase();
const selectedBrowsers = requestedBrowser
    ? Object.entries(browserCapabilities).filter(([name, capability]) =>
        name === requestedBrowser || capability.browserName?.toLowerCase() === requestedBrowser)
    : Object.entries(browserCapabilities);

if (requestedBrowser && selectedBrowsers.length === 0) {
    throw new Error(`Unsupported BROWSER "${process.env.BROWSER}". Choose chrome, firefox, edge, or safari.`);
}

const extra = process.env.TAGS ? ` and (${process.env.TAGS})` : '';

export const config: WebdriverIO.Config = {
    ...sharedConfig,
    capabilities: selectedBrowsers.map(([, capability]) => capability),
    services: [],
    hostname: process.env.WEBDRIVER_HOST || 'localhost',
    port: Number(process.env.WEBDRIVER_PORT || 4444),
    cucumberOpts: {
        ...sharedConfig.cucumberOpts,
        tags: `@web${extra}`
    }
};
