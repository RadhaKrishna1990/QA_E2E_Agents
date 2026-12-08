type Sel = { web: string; android?: string; ios?: string };

export default class BasePage {
    protected $sel(selector: Sel) {
        if (driver.isAndroid && selector.android && !this.isMobileWeb()) {
            return $(selector.android);
        }
        if (driver.isIOS && selector.ios && !this.isMobileWeb()) {
            return $(selector.ios);
        }
        return $(selector.web);
    }

    protected isMobileWeb(): boolean {
        return Boolean((driver.capabilities as WebdriverIO.Capabilities & {
            browserName?: string;
        }).browserName);
    }
}
