/**
 * One selector per platform. Only `web` is required: desktop browsers and mobile web
 * (Chrome on Android, Safari on iOS) all use it. Add `android` / `ios` for native apps.
 *
 * Native selector order: '~accessibilityId', then 'android=new UiSelector()...' or
 * '-ios predicate string:...'. Avoid XPath.
 */
export type Sel = { web: string; android?: string; ios?: string };

export default class BasePage {
    /** Returns the element for the current platform. */
    protected $sel(s: Sel) {
        return $(this.pick(s));
    }

    /** Returns all matching elements for the current platform. */
    protected $$sel(s: Sel) {
        return $$(this.pick(s));
    }

    /** True for desktop and mobile browsers, false for native apps. */
    isWeb(): boolean {
        return Boolean((browser.capabilities as WebdriverIO.Capabilities).browserName);
    }

    /** Opens a path relative to baseUrl. Does nothing in a native app, which starts on its own home screen. */
    async open(urlPath = '/'): Promise<void> {
        if (this.isWeb()) await browser.url(urlPath);
    }

    protected async click(s: Sel): Promise<void> {
        const el = this.$sel(s);
        await el.waitForClickable();
        await el.click();
    }

    protected async type(s: Sel, value: string): Promise<void> {
        const el = this.$sel(s);
        await el.waitForDisplayed();
        await el.clearValue();
        if (value) await el.setValue(value);
    }

    protected async text(s: Sel): Promise<string> {
        const el = this.$sel(s);
        await el.waitForDisplayed();
        return el.getText();
    }

    protected async isShown(s: Sel, timeout = 5000): Promise<boolean> {
        return this.$sel(s)
            .waitForDisplayed({ timeout })
            .then(() => true)
            .catch(() => false);
    }

    private pick(s: Sel): string {
        if (!this.isWeb()) {
            if (browser.isAndroid && s.android) return s.android;
            if (browser.isIOS && s.ios) return s.ios;
        }
        return s.web;
    }
}
