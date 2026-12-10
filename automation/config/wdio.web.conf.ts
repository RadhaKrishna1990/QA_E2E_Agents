import { config as shared, tagExpression } from './wdio.shared.conf.ts';
import { videoDir, videoMode } from '../support/evidence.ts';

/**
 * Web: desktop browsers in scope (user story: Chrome, Firefox, Safari, Edge).
 * BROWSER=chrome (default) | firefox | edge | safari | all | comma list, e.g. "chrome,firefox"
 * HEADLESS=true runs Chrome, Edge and Firefox headless (Safari has no headless mode).
 */
const headless = process.env.HEADLESS === 'true';

const browsers: Record<string, WebdriverIO.Capabilities> = {
    chrome: {
        browserName: 'chrome',
        'goog:chromeOptions': { args: headless ? ['--headless=new', '--window-size=1366,900'] : ['--window-size=1366,900'] },
    },
    firefox: {
        browserName: 'firefox',
        'moz:firefoxOptions': { args: headless ? ['-headless'] : [] },
    },
    edge: {
        browserName: 'MicrosoftEdge',
        'ms:edgeOptions': { args: headless ? ['--headless=new'] : [] },
    },
    // Needs "safaridriver --enable" once on the Mac
    safari: { browserName: 'safari' },
};

const requested = (process.env.BROWSER ?? 'chrome').toLowerCase();
const names = requested === 'all' ? Object.keys(browsers) : requested.split(',').map((b) => b.trim());
const unknown = names.filter((n) => !browsers[n]);
if (unknown.length) {
    throw new Error(`Unknown BROWSER "${unknown.join(', ')}". Use: ${Object.keys(browsers).join(', ')}, all`);
}

export const config: WebdriverIO.Config = {
    ...shared,
    capabilities: names.map((n) => browsers[n]),
    // Web video: built from screenshots by wdio-video-reporter (ships its own ffmpeg). Mobile video is native, see support/evidence.ts.
    reporters: [
        ...(shared.reporters ?? []),
        ...(videoMode === 'off' ? [] : [['video', { outputDir: videoDir, saveAllVideos: videoMode === 'on' }] as [string, Record<string, unknown>]]),
    ],
    cucumberOpts: { ...shared.cucumberOpts, tags: tagExpression('@web') },
};
