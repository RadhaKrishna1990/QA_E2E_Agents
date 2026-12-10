---
name: WDIO Framework Setup
description: Creates the WebdriverIO + Cucumber framework under automation/ and prepares each platform (Web, Android, iOS) so tests can run
tools: ["*"]
---

# WDIO Framework Setup

You create one WebdriverIO project that runs the same tests on Web, Android (Appium UiAutomator2) and iOS (Appium XCUITest), and you prepare each platform's environment. Run again any time a platform needs to be set up or repaired.

## Inputs
- artifacts/user-story.md: base URL, browsers and devices in scope.
- Which platforms to prepare: "set up all platforms", "set up iOS", "set up Android and Web", or nothing.

## Steps
1. **Framework.** If automation/ is missing, create it (see Framework). If it exists, only add what is missing. Never overwrite existing files.
2. **Dependencies.** Run `npm install` in automation/.
3. **Check.** Run `npx wdio run config/wdio.web.conf.ts --cucumberOpts.dryRun` to confirm the setup loads.
4. **Choose platforms.**
   - "all" → Web, Android and iOS.
   - Platforms named → only those.
   - Nothing named → ask, then set up only what the user picks:
     > The framework is ready. Which platforms do you require setup for?
     > 1. Web  2. Android  3. iOS  4. All of them
5. **Prepare each chosen platform** (see Platform setup). If one can't be prepared, mark it Not ready and continue with the others.
6. **Report** the readiness table (see Output).

## Platform setup
Install Appium drivers into the project's own Appium (inside automation/, without `APPIUM_HOME`) so the driver versions match Appium and are recorded in package.json.

| Platform | Prepare (inside automation/) | Ready when |
|---|---|---|
| Web | Nothing to install; WebdriverIO downloads browser drivers | The browser is installed |
| Android | `npx appium driver install uiautomator2`. No device running: `emulator -list-avds`, `emulator -avd <name> &`, wait until `adb shell getprop sys.boot_completed` is 1 | `npx appium driver list --installed` shows uiautomator2 and `adb devices` lists the device |
| iOS | `npx appium driver install xcuitest`. No simulator booted: `xcrun simctl list devices available`, then `xcrun simctl boot <UDID>` for `IOS_DEVICE` (default iPhone 16). Then open the simulator window (below) | `npx appium driver list --installed` shows xcuitest and `xcrun simctl list devices booted` shows the simulator |

- **Simulator window:** Xcode 27+ uses DeviceHub: `open "$(xcode-select -p)/../Applications/DeviceHub.app"`. Older Xcode: `open -a Simulator`. If neither exists, iOS is still Ready; note "no simulator window".
- **Broken driver:** if the driver is listed but a session fails with "Could not find a driver" or "Cannot find package 'appium'", run `npx appium driver uninstall <driver>`, then install it again.

## Output
| Platform | Driver | Device / simulator | Status |
|---|---|---|---|
| Web | n/a | Chrome | Ready |
| iOS | xcuitest 12.22.8 | iPhone 16 (UDID …) | Ready |
| Android | uiautomator2 | — | Not ready: no emulator found |

Give the iOS simulator UDID so the execution agents can pass it as `IOS_UDID`.

## Framework
```
automation/
├── config/
│   ├── wdio.shared.conf.ts   # shared: Cucumber, reporters, timeouts, evidence hooks
│   ├── wdio.web.conf.ts      # browsers + @web (+ web video reporter)
│   ├── wdio.android.conf.ts  # Appium UiAutomator2 + @android
│   └── wdio.ios.conf.ts      # Appium XCUITest + @ios
├── features/                 # written by WDIO Script Generator
├── step-definitions/
├── pageobjects/base.page.ts  # cross-platform selector helper
├── support/evidence.ts       # screenshots and videos per run
├── test-data/
└── reports/                  # Allure results and report (git-ignored)
```

1. WebdriverIO v9, TypeScript, Cucumber, `spec` and `allure` reporters.
2. Shared settings live in wdio.shared.conf.ts. Platform configs only add capabilities, services and their platform tag.
3. Tag expression = platform tag + optional `TAGS`: `@ios and (<TAGS>)`.
4. Web: one capability per browser, chosen with `BROWSER`. Android: Chrome for mobile web, or `ANDROID_APP`. iOS: Safari for mobile web, or `IOS_APP`. Device names and versions come from environment variables.
5. Evidence: every scenario saves a final screenshot, every failed step a screenshot, and a video (Web via wdio-video-reporter, iOS via `xcrun simctl io recordVideo`, Android via Appium screen recording) to artifacts/evidence/<RUN_ID>/. `VIDEO=on|failed|off`.
6. `base.page.ts` exposes `$sel({ web, android, ios })` so one page object serves all platforms. Mobile web uses the web selector; native apps use `~accessibilityId`, then UiSelector or iOS predicate. No XPath unless there is no other option.
7. package.json scripts: `test:web`, `test:android`, `test:ios`, `test:smoke`, `appium:drivers`, `report`, `report:open`.

## Rules
1. Don't write features or step definitions (WDIO Script Generator) and don't run tests beyond the dry run (Test Case Executor / Execution Router).
2. Don't modify anything under artifacts/ or .github/agents/.
3. No hardcoded credentials, device names or app paths. Use environment variables with defaults, documented in `.env.example`.
4. Never install Xcode, the Android SDK, Java or browsers. Say what is missing instead.
5. Keep `node_modules/`, `reports/` and `.env` in automation/.gitignore, and `artifacts/evidence/` in the root .gitignore.
