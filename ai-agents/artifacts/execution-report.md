# Execution Report

## KAN-1 TC-LOGIN-001 - Chrome run

- **Run date:** 2026-12-07
- **Platform:** Web - Chrome
- **Tag filter:** `@TC-LOGIN-001`
- **Command:** `TAGS="@TC-LOGIN-001" HEADLESS=true BROWSER=chrome npm run test:web`
- **Result:** Passed
- **Duration:** 526 ms
- **Summary:** 3 steps passed, 0 failed, 0 skipped.

### Test result

| Test case | Result | Details |
|---|---|---|
| TC-LOGIN-001 - Valid login | Passed | Logged in as `standard_user`; the Products page and inventory URL were displayed. |

- **Run date:** 2026-12-07
- **Platform:** iOS simulator — iPhone 16, iOS 27.2
- **Tag filter:** `@smoke` (combined with the `@ios` platform tag)
- **Command:** `APPIUM_HOME="$HOME/.appium" TAGS="@smoke" IOS_DEVICE="iPhone 16" IOS_VERSION="27.2" IOS_UDID="B6047D06-9E01-4C92-BA2A-F73546320314" ./node_modules/.bin/wdio run config/wdio.ios.conf.ts` (from `ai-agents/automation/`)
- **Duration:** 43 seconds
- **Allure report:** `ai-agents/automation/reports/allure-report`

| Platform | Total | Passed | Failed | Skipped | Duration |
|---|---:|---:|---:|---:|---|
| iOS — iPhone 16 | 2 | 0 | 1 | 1 | 43 sec |

## Test results

| Test case | Result | Details |
|---|---|---|
| TC-MOBILE-IOS-001 | Failed | Responsive-layout check found clipped controls on Cart (“continue-shopping”, “checkout”) and Checkout Information (first name, last name, postal code, Cancel, Continue). Screenshot: `ai-agents/automation/reports/screenshots/TC-MOBILE-IOS-001-ios-1796678868942.png` |
| TC-A11Y-IOS-001 | Skipped | The feature marks VoiceOver checkout as not automated; manual VoiceOver testing is required. |

## Other platforms

- Web and Android were not requested and were not run.

## Allure note

The report command completed. The shared `reports/allure-results` directory contains results from other runs as well, so the generated Allure report is not an isolated summary of this iPhone 16 run.

## Simulator visibility

- The simulator was booted, but the Xcode installation does not include `Simulator.app`; the WebdriverIO run executed headlessly.
