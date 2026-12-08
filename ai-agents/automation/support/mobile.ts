/**
 * Device actions for Android and iOS (Appium). Works for mobile web and native apps.
 * Every function throws on desktop browsers, because the scenarios that use them are tagged @android / @ios.
 */

function requireMobile(action: string): void {
    if (!browser.isMobile) throw new Error(`"${action}" needs an Android or iOS session`);
}

/** Sends the app (or the mobile browser) to the background, then brings it back. */
export async function backgroundAndForeground(seconds = 3): Promise<void> {
    requireMobile('background the app');
    await browser.execute('mobile: backgroundApp', { seconds });
}

export async function rotate(orientation: 'LANDSCAPE' | 'PORTRAIT'): Promise<void> {
    requireMobile('rotate the device');
    await browser.setOrientation(orientation);
}

/** Network on/off. Android only: iOS simulators do not allow it through Appium. */
export function canToggleNetwork(): boolean {
    return browser.isAndroid;
}

export async function setNetwork(enabled: boolean): Promise<void> {
    requireMobile('change the network');
    if (!canToggleNetwork()) throw new Error('Network toggling is only supported on Android');
    await browser.execute('mobile: setConnectivity', { wifi: enabled, data: enabled });
}

/** Android hardware Back button. */
export async function pressAndroidBack(): Promise<void> {
    if (!browser.isAndroid) throw new Error('Hardware Back is Android only');
    await browser.execute('mobile: pressKey', { keycode: 4 });
}

/** Swipes vertically through the page (finger moves up = content scrolls down). */
export async function swipe(direction: 'up' | 'down'): Promise<void> {
    requireMobile('swipe');
    await browser.swipe({ direction, percent: 0.8 });
}

/** iOS edge swipe from the left border, which Safari and native apps use for "back". */
export async function iosSwipeBack(): Promise<void> {
    if (!browser.isIOS) throw new Error('Swipe-back is iOS only');
    const previous = (await browser.getContext()) as string;
    await browser.switchContext('NATIVE_APP');
    const { width, height } = await browser.getWindowSize();
    await browser
        .action('pointer', { parameters: { pointerType: 'touch' } })
        .move({ x: 2, y: Math.round(height / 2) })
        .down()
        .move({ x: Math.round(width * 0.8), y: Math.round(height / 2), duration: 300 })
        .up()
        .perform();
    await browser.switchContext(previous);
}
