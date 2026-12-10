# QA E2E Agents

A team of AI agents that takes a user story from Jira and turns it into tested, reviewed automation code: manual test cases, a WebdriverIO framework for **Web, Android and iOS**, automated tests, test runs with screenshots and videos, Jira bugs for real defects, and a pull request.

The agents live in [.github/agents/](.github/agents/) and run as custom agents in VS Code (GitHub Copilot Chat). Each agent does one job and hands over to the next through files in [artifacts/](artifacts/).

> 📐 **Visual architecture guide:** open [docs/architecture.html](docs/architecture.html) in a browser for diagrams of the agent flow, hand-over files, framework layers, tag routing and defect handling.

**System under test:** [Sauce Demo](https://www.saucedemo.com) · **Stack:** WebdriverIO 9, Cucumber, TypeScript, Appium 3, Allure

---

## Architecture

```mermaid
flowchart TD
    U([You]) -->|story link / requests| O

    subgraph O[Orchestrator: coordinates only]
        direction TB
        A1[1. User Story Reader] --> A2[2. Manual Testcase Generator]
        A2 --> A3[3. WDIO Framework Setup]
        A3 --> Q1{{4. You pick test cases}}
        Q1 --> A5[5. WDIO Script Generator]
        A5 --> A6[6. Code Reviewer]
        A6 --> A7[7. Test Case Executor]
        A7 -->|any failure: automatic| A8[8. Defect Identifier]
        A7 -->|all passed| Q2
        A8 --> Q2{{9. You approve a PR?}}
        Q2 -->|yes| A10[10. Create Pull Request]
        A10 --> A11[11. Code Reviewer: reviews the PR]
        A7 -.->|platform not ready| A3
    end

    JIRA[(Jira / Confluence)] --> A1
    A8 -->|Bugs| JIRA
    A10 -->|PR| GH[(GitHub)]
```

### What each agent reads and writes

```mermaid
flowchart LR
    JIRA[(Jira)] --> USR[User Story Reader] --> US[/user-story.md/]
    US --> MTG[Manual Testcase Generator] --> SC[/scenarios.md/]
    US --> FS[WDIO Framework Setup] --> FW[/automation/ framework<br/>drivers, simulators/]
    SC --> SG[WDIO Script Generator] --> CODE[/features, steps,<br/>page objects/]
    CODE --> CR[Code Reviewer] --> RV[/review.md/]
    CODE --> TE[Test Case Executor<br/>or Execution Router] --> ER[/execution-report.md/]
    TE --> EV[/evidence/RUN_ID/<br/>screenshots + videos/]
    ER --> DI[Defect Identifier]
    EV --> DI
    DI --> DF[/defects.md/]
    DI --> JIRA
```

### The agents

| Agent | Job | Writes | Never does |
|---|---|---|---|
| [Orchestrator](.github/agents/orchestrator.md) | Runs the whole flow by calling the other agents in order | Progress log | Any agent's own work |
| [User Story Reader](.github/agents/user-story-reader.md) | Reads the story from Jira or Confluence | `artifacts/user-story.md` | Add or interpret requirements |
| [Manual Testcase Generator](.github/agents/manual-testcase-generator.md) | Writes tagged positive and negative test cases | `artifacts/scenarios.md` | Write code, run tests |
| [WDIO Framework Setup](.github/agents/wdio-framework-setup.md) | Creates the framework; installs Appium drivers; boots simulators and emulators | `automation/` configs, base files | Write tests, run tests |
| [WDIO Script Generator](.github/agents/wdio-script-generator.md) | Turns test cases into Cucumber features, steps and page objects | `automation/features`, `step-definitions`, `pageobjects` | Run tests, change configs |
| [Code Reviewer](.github/agents/code-reviewer.md) | Reviews changed code for POM, SOLID, DRY, quality | `artifacts/review.md` | Change code |
| [Test Case Executor](.github/agents/test-case-executor.md) | Runs the test cases you name, by ID or in plain words | `artifacts/execution-report.md`, evidence | Set up devices, raise bugs |
| [Execution Router](.github/agents/execution-router.md) | Runs test cases by tag (`@smoke`, `@P1`) | `artifacts/execution-report.md`, evidence | Set up devices, raise bugs |
| [Defect Identifier](.github/agents/defect-identifier.md) | Called automatically when a test fails: separates real defects from script/environment issues; raises Bugs in Jira | `artifacts/defects.md`, Jira Bugs | Run tests |
| [Create Pull Request](.github/agents/create-pull-request.md) | Branch, commit, push; opens a PR when you ask | Branch, PR | Open a PR without your yes |

### How a test case reaches the right platform

Every test case carries tags, from the manual test case through to the feature file:

```
@TC-IOS-LOGIN-001 @ios @positive @smoke @P1 @AC1
```

| Tag | Decides |
|---|---|
| `@web` `@android` `@ios` `@api` | Which config runs it (browser, Appium UiAutomator2, Appium XCUITest, Newman) |
| `@TC-...` | Lets you run one exact test case |
| `@smoke` `@regression` · `@P1`–`@P3` · `@AC<n>` | Suite, priority (maps to Jira priority), acceptance criterion |

---

## Getting started

### Prerequisites
| For | You need |
|---|---|
| Everything | Node.js 20+, VS Code with GitHub Copilot Chat |
| Jira | The `atlassian` MCP server ([.vscode/mcp.json](.vscode/mcp.json)), signed in |
| Pull requests | The `github` MCP server, signed in |
| iOS | macOS with Xcode (Xcode 27+ shows the simulator in **DeviceHub**) |
| Android | Android SDK with an emulator (AVD) |

### Install
```bash
cd automation
npm install
cp .env.example .env    # optional: change browser, devices, video mode
```

Then let the setup agent prepare the platforms you need (drivers, simulator, emulator).

### Use the agents
In Copilot Chat, pick an agent from the agent dropdown and type a request:

| Agent | Example |
|---|---|
| Orchestrator | `Run the QA flow for KAN-1` |
| WDIO Framework Setup | `Set up all platforms` · `Set up iOS` · `Framework setup` (asks which platforms) |
| Test Case Executor | `Run TC-LOGIN-001` · `Run the iOS login tests` · `Run the locked out user test on Firefox headed` |
| Execution Router | `Run smoke on web and android` · `Run @P1 on iOS` |
| Defect Identifier | `Analyse the last run and raise defects` |
| Code Reviewer | `Review my changes` |
| Create Pull Request | `Create a pull request` |

### Run tests without the agents
```bash
cd automation
TAGS="@TC-LOGIN-001" npm run test:web
TAGS="@smoke" BROWSER=chrome,firefox npm run test:web
TAGS="@TC-IOS-LOGIN-001" IOS_UDID=<booted-udid> npm run test:ios
npm run report && npm run report:open
```

---

## Test evidence: screenshots and videos

Every run saves its evidence in one folder per run:

```
artifacts/evidence/<RUN_ID>/
├── screenshots/
│   ├── TC-IOS-LOGIN-001-ios-passed.png        # final screen of every test case
│   └── TC-LOGIN-002-web-chrome-failed-step.png  # the step that failed
└── videos/
    ├── TC-IOS-LOGIN-001-ios.mp4               # iOS: Xcode's simulator recorder
    ├── TC-AUTH-ANDROID-001-android.mp4        # Android: Appium screen recording
    └── TC-LOGIN-001-Valid-login-...-CHROME-....webm   # Web: wdio-video-reporter
```

- `RUN_ID` defaults to the start time; the execution agents set a readable one such as `2026-12-09-1940-ios-login`.
- `VIDEO=on` (default) keeps every video, `VIDEO=failed` keeps only failed test cases, `VIDEO=off` records nothing.
- The execution report links to the screenshots and videos, and the Defect Identifier attaches them to Jira Bugs.
- `artifacts/evidence/` is git-ignored: videos are large and stay on your machine.
- Screenshots are also attached to the Allure report (`automation/reports/allure-report`).

---

## Project structure

```
.
├── .github/agents/            # the 10 agents (one Markdown file each)
├── artifacts/                 # hand-over files between agents
│   ├── user-story.md          #   User Story Reader
│   ├── scenarios.md           #   Manual Testcase Generator
│   ├── review.md              #   Code Reviewer
│   ├── execution-report.md    #   Test Case Executor / Execution Router
│   ├── defects.md             #   Defect Identifier
│   └── evidence/<RUN_ID>/     #   screenshots and videos (git-ignored)
└── automation/                # WebdriverIO framework
    ├── config/                # shared + web / android / ios configs
    ├── features/              # Cucumber feature files (tagged)
    ├── step-definitions/      # shared by all platforms
    ├── pageobjects/           # one per screen, $sel({ web, android, ios })
    ├── support/               # evidence, accessibility, mobile helpers
    ├── test-data/             # users, products, checkout data
    └── reports/               # Allure results and report (git-ignored)
```

## Settings (`automation/.env`)

| Variable | Default | Meaning |
|---|---|---|
| `BASE_URL` | `https://www.saucedemo.com` | App under test |
| `TAGS` | (empty) | Extra tag filter, e.g. `@smoke and @P1` |
| `BROWSER` | `chrome` | `chrome`, `firefox`, `edge`, `safari`, `all`, or a comma list |
| `HEADLESS` | `false` | Run browsers without a window |
| `IOS_DEVICE` / `IOS_VERSION` / `IOS_UDID` | `iPhone 16` | iOS simulator to use |
| `ANDROID_DEVICE` / `ANDROID_VERSION` / `ANDROID_UDID` | `Android Emulator` | Android device to use |
| `IOS_APP` / `ANDROID_APP` | (empty) | Native app path; empty = mobile web |
| `VIDEO` | `on` | `on`, `failed` or `off` |
| `RUN_ID` | start time | Evidence folder name |
