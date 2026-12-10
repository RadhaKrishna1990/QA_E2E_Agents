# Test Execution Report

- **Run date:** 2026-12-09
- **RUN_ID:** `2026-12-09-defect-demo`
- **Requested test cases:** `TC-DEFECT-DEMO-001` (temporary scenario to test the Defect Identifier)
- **Platforms:** Web (Chrome 158, headless)
- **Command:** `cd automation && RUN_ID=2026-12-09-defect-demo TAGS="@TC-DEFECT-DEMO-001" BROWSER=chrome HEADLESS=true npx wdio run config/wdio.web.conf.ts`
- **Report command:** `cd automation && npm run report`

## Results

| TC ID | Title | Platform | Result | Duration | Screenshot | Video |
|---|---|---|---|---:|---|---|
| TC-DEFECT-DEMO-001 | problem_user can sort products by price low to high | Web (Chrome) | ❌ Failed | 0.76 s | [failed step](evidence/2026-12-09-defect-demo/screenshots/TC-DEFECT-DEMO-001-web-chrome-failed-step.png) | [video](evidence/2026-12-09-defect-demo/videos/) |

**Total:** 1 · **Passed:** 0 · **Failed:** 1 · **Skipped:** 0

## Failures

### TC-DEFECT-DEMO-001
- **Feature:** `automation/features/defect-demo.feature`, line 8
- **Steps:**
  1. ✅ Given the user is logged in as "problem_user"
  2. ✅ When the user sorts the products by "Price low-high"
  3. ❌ Then the products are ordered by "Price low-high"
- **Error:** `expect(received).toEqual(expected) // deep equality` at `step-definitions/products.steps.ts:43`
- **Seen on the failure screenshot:** after choosing "Price (low to high)", the sort dropdown still shows "Name (A to Z)" and the prices appear in the order $29.99, $9.99, $15.99, $49.99, … (not ascending).
- **Evidence:**
  - Failed step: `artifacts/evidence/2026-12-09-defect-demo/screenshots/TC-DEFECT-DEMO-001-web-chrome-failed-step.png`
  - Final screen: `artifacts/evidence/2026-12-09-defect-demo/screenshots/TC-DEFECT-DEMO-001-web-chrome-failed.png`
  - Video: `artifacts/evidence/2026-12-09-defect-demo/videos/TC-DEFECT-DEMO-001-problem_user-can-sort-products-by-price-low-to-high-0-2--CHROME--12-09-2026--19-44-42-348.webm`

## Skipped platforms
- Android and iOS: not requested.

## Allure report
- `automation/reports/allure-report`

➡️ A test failed. Run the **Defect Identifier** to classify the failure and raise it in Jira.
