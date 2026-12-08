# Code Review

**Date:** 2026-12-07 · **Changes reviewed:** Untracked automation source (working-tree status; tracked diffs were empty) · **Files:** 38

## Summary
| 🔴 Critical | 🟠 Major | 🟡 Minor | 🟢 Good |
|:---:|:---:|:---:|:---:|
| 0 | 3 | 1 | 3 |

**Verdict:** ⚠️ Approve with changes

## Findings

### 🟠 [M1] Native app mode falls back to web-only locators
- **File:** `ai-agents/automation/pageobjects/base.page.ts:57-62`
- **Principle:** Page Object Model
- **Issue:** When a native session has no platform-specific selector, `pick()` silently returns `s.web`. All current page-object selectors define only `web`, while the iOS and Android configs allow `IOS_APP`/`ANDROID_APP`. Native sessions will therefore receive web CSS selectors such as `[data-test="username"]`, which are not valid native locators.
- **Suggestion:** Either add native selectors for supported native apps or explicitly reject native-app mode until those selectors and actions are implemented. Keep mobile-web support separate.

### 🟠 [M2] iOS service does not pin the Appium driver home
- **File:** `ai-agents/automation/config/wdio.ios.conf.ts:25`
- **Principle:** Reliability
- **Issue:** In this workspace, the documented iOS invocation failed to find the installed XCUITest driver until `APPIUM_HOME="$HOME/.appium"` was explicitly set. Neither this service config nor the `test:ios` script establishes that path, so a standard run can fail during session creation.
- **Suggestion:** Ensure driver installation and the Appium service use the same configured `APPIUM_HOME`, and document it in the iOS setup/run instructions.

### 🟠 [M3] Allure reports combine results from previous runs
- **File:** `ai-agents/automation/package.json:15`
- **Principle:** Test reporting
- **Issue:** `--clean` clears the generated report directory, not `reports/allure-results`. Results accumulate across executions; the generated report included results from other runs (including Chrome), so its totals do not describe the current run.
- **Suggestion:** Generate each run from an isolated results directory, or safely archive/clear only the result inputs for the current run before reporting.

### 🟡 [m1] Layout check misses vertical clipping
- **File:** `ai-agents/automation/support/layout.ts:32`
- **Principle:** Test integrity
- **Issue:** The responsive-layout scenario asserts that no controls are clipped, but this condition checks only left/right viewport edges. Controls clipped above or below the viewport can pass unnoticed.
- **Suggestion:** Compare `rect.top` and `rect.bottom` with the visible viewport bounds as well as the horizontal edges.

## What Was Done Well
- Page objects centralize stable `data-test` locators and expose reusable actions.
- Shared journeys and scenario context reduce duplicated setup while resetting state between scenarios.
- Unsupported VoiceOver automation is explicitly reported as skipped rather than passing silently.

## Files Not Reviewed
| File | Reason |
|---|---|
| `ai-agents/.github/agents/*.md` | Agent instructions, not automation code |
| `ai-agents/artifacts/*.md` | Scenario inputs and generated reports |
| `ai-agents/automation/package-lock.json`, `ai-agents/automation/.gitignore` | Lock/ignore files excluded from code review |
| `ai-agents/automation/node_modules/**`, `ai-agents/automation/reports/**` | Dependencies and generated output |

## Checklist Result
| Area | Result |
|---|---|
| SOLID | ⚠️ |
| DRY & Reusability | ✅ |
| Page Object Model | ⚠️ |
| Locator Quality | ✅ |
| Code Quality | ⚠️ |
| Test & Tag Integrity | ⚠️ |
