# 🏗️ Framework Architecture

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    CYPRESS E2E FRAMEWORK                         │
│                   (Page Object Model Pattern)                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      TEST LAYER (cypress/e2e/)                   │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ login.cy.js  │  │ home.cy.js   │  │ other.cy.js  │          │
│  │              │  │              │  │              │          │
│  │ - Test specs │  │ - Test specs │  │ - Test specs │          │
│  │ - Assertions │  │ - Assertions │  │ - Assertions │          │
│  │ - Tags       │  │ - Tags       │  │ - Tags       │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └─────────────────┼─────────────────┘                   │
│                           │                                     │
└───────────────────────────┼─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│              PAGE OBJECT LAYER (cypress/support/pages/)          │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ LoginPage.js │  │ HomePage.js  │  │ OtherPage.js │          │
│  │              │  │              │  │              │          │
│  │ - Locators   │  │ - Locators   │  │ - Locators   │          │
│  │ - Methods    │  │ - Methods    │  │ - Methods    │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └─────────────────┼─────────────────┘                   │
│                           │                                     │
│                           │ extends                             │
│                           ▼                                     │
│                  ┌─────────────────┐                            │
│                  │  BasePage.js    │                            │
│                  │                 │                            │
│                  │ 56+ Methods:    │                            │
│                  │ - Navigation    │                            │
│                  │ - Interaction   │                            │
│                  │ - Mouse Actions │                            │
│                  │ - iFrame        │                            │
│                  │ - Waits         │                            │
│                  │ - Assertions    │                            │
│                  │ - Utilities     │                            │
│                  └────────┬────────┘                            │
│                           │                                     │
└───────────────────────────┼─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│           SUPPORT LAYER (cypress/support/)                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────┐  ┌──────────────────────┐            │
│  │   commands.js        │  │      e2e.js          │            │
│  │                      │  │                      │            │
│  │ - Custom Commands    │  │ - Global Config      │            │
│  │ - Reusable Helpers   │  │ - Hooks              │            │
│  │ - 25+ Commands       │  │ - Plugin Imports     │            │
│  └──────────────────────┘  └──────────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│              DATA LAYER (cypress/fixtures/)                      │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ users.json   │  │testData.json │  │ other.json   │          │
│  │              │  │              │  │              │          │
│  │ - User creds │  │ - Form data  │  │ - API data   │          │
│  │ - Test users │  │ - Products   │  │ - Config     │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│         CONFIGURATION LAYER (Root Level)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────┐            │
│  │           cypress.config.js                     │            │
│  │                                                 │            │
│  │ - Browser Configuration                         │            │
│  │ - Test Retries (2 attempts)                     │            │
│  │ - Video Settings (preserved)                    │            │
│  │ - Screenshot Settings                           │            │
│  │ - Reporter (Mochawesome)                        │            │
│  │ - Environment Variables                         │            │
│  │ - Plugin Registration                           │            │
│  │   • cypress-xpath                               │            │
│  │   • @cypress/grep (tagging)                     │            │
│  │   • cypress-mochawesome-reporter                │            │
│  └─────────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│              OUTPUT LAYER (Auto-generated)                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Screenshots  │  │   Videos     │  │   Reports    │          │
│  │              │  │              │  │              │          │
│  │ - Per test   │  │ - Per spec   │  │ - HTML       │          │
│  │ - On failure │  │ - Preserved  │  │ - JSON       │          │
│  │ - Full page  │  │ - Compressed │  │ - Charts     │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Interaction Flow

```
┌──────────┐
│   TEST   │  1. Test imports Page Object
└────┬─────┘
     │
     │ 2. Loads fixture data
     ▼
┌──────────────┐
│   FIXTURE    │
└──────────────┘
     │
     │ 3. Test calls page methods
     ▼
┌──────────────┐
│ PAGE OBJECT  │  4. Page Object extends BasePage
└────┬─────────┘
     │
     │ 5. Uses BasePage methods
     ▼
┌──────────────┐
│  BASE PAGE   │  6. Interacts with Cypress API
└────┬─────────┘
     │
     │ 7. Uses custom commands
     ▼
┌──────────────┐
│   COMMANDS   │  8. Executes Cypress commands
└────┬─────────┘
     │
     │ 9. Interacts with browser
     ▼
┌──────────────┐
│   BROWSER    │  10. Application under test
└────┬─────────┘
     │
     │ 11. Generates outputs
     ▼
┌──────────────┐
│   OUTPUTS    │  Screenshots, Videos, Reports
└──────────────┘
```

---

## Data Flow Diagram

```
                    ┌─────────────────┐
                    │  cypress.config │
                    │                 │
                    │ - Environment   │
                    │ - Retries       │
                    │ - Reporters     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │     e2e.js      │
                    │                 │
                    │ - Global hooks  │
                    │ - Plugin setup  │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
   ┌────▼─────┐       ┌──────▼──────┐     ┌──────▼──────┐
   │ XPath    │       │  Mochawesome │     │   @cypress  │
   │ Plugin   │       │   Reporter   │     │    /grep    │
   └──────────┘       └──────────────┘     └──────────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   TEST SPECS    │
                    │                 │
                    │ - Tagged tests  │
                    │ - Use fixtures  │
                    │ - Call pages    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  PAGE OBJECTS   │
                    │                 │
                    │ - Use BasePage  │
                    │ - Define actions│
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   BASE PAGE     │
                    │                 │
                    │ - Core methods  │
                    │ - Interactions  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   APPLICATION   │
                    │   UNDER TEST    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   TEST RESULTS  │
                    │                 │
                    │ - Screenshots   │
                    │ - Videos        │
                    │ - Reports       │
                    └─────────────────┘
```

---

## BasePage Method Categories

```
┌─────────────────────────────────────────────────────────────┐
│                      BasePage.js                             │
│                    (56+ Methods)                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  NAVIGATION (5 methods)                            │    │
│  │  • visit()  • reloadPage()  • getCurrentUrl()      │    │
│  │  • waitForPageLoad()                               │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  ELEMENT INTERACTION (10 methods)                  │    │
│  │  • safeClick()  • smartFill()  • getElement()      │    │
│  │  • getElementText()  • getElementAttribute()       │    │
│  │  • getElementCount()  • isXPath()                  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  MOUSE ACTIONS (6 methods)                         │    │
│  │  • hover()  • doubleClick()  • rightClick()        │    │
│  │  • dragAndDrop()  • scrollToElement()              │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  IFRAME HANDLING (5 methods)                       │    │
│  │  • getIframeBody()  • getElementInIframe()         │    │
│  │  • clickInIframe()  • typeInIframe()               │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  WAIT METHODS (5 methods)                          │    │
│  │  • waitForVisible()  • waitForHidden()             │    │
│  │  • waitForExist()  • waitForEnabled()  • wait()    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  ASSERTION METHODS (8 methods)                     │    │
│  │  • verifyElementVisible()  • verifyElementText()   │    │
│  │  • verifyElementAttribute()  • verifyUrlContains() │    │
│  │  • verifyPageTitle()  • verifyElementEnabled()     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  DROPDOWN/SELECT (3 methods)                       │    │
│  │  • selectByText()  • selectByValue()               │    │
│  │  • selectByIndex()                                 │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  CHECKBOX/RADIO (2 methods)                        │    │
│  │  • check()  • uncheck()                            │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  UTILITIES (7 methods)                             │    │
│  │  • takeScreenshot()  • log()  • executeScript()    │    │
│  │  • clearLocalStorage()  • clearCookies()           │    │
│  │  • clearBrowserData()  • getElementCount()         │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Test Execution Flow

```
1. Developer runs: npm test
                    │
                    ▼
2. Cypress reads cypress.config.js
   - Loads environment
   - Sets up retries
   - Configures reporter
                    │
                    ▼
3. Cypress loads e2e.js
   - Imports plugins (XPath, Grep, Mochawesome)
   - Sets up global hooks
   - Configures exception handling
                    │
                    ▼
4. Cypress discovers test files (*.cy.js)
   - Filters by tags if specified
   - Orders by spec pattern
                    │
                    ▼
5. For each test file:
   a. Load fixtures
   b. Initialize page objects
   c. Run before hooks
                    │
                    ▼
6. For each test:
   a. Run beforeEach hook
   b. Execute test steps
      - Page object methods
      - BasePage methods
      - Custom commands
   c. Run afterEach hook
   d. Capture screenshot/video
                    │
                    ▼
7. Generate outputs:
   - Screenshots (on failure)
   - Videos (all tests, preserved)
   - JSON reports
                    │
                    ▼
8. Merge and generate HTML report
   - Mochawesome merge
   - Generate HTML with charts
                    │
                    ▼
9. Display results:
   - Console output
   - HTML report
   - Exit code (0 = pass, 1 = fail)
```

---

## Plugin Integration

```
┌─────────────────────────────────────────────────────────────┐
│                    CYPRESS CORE                              │
└──────────────────────┬──────────────────────────────────────┘
                       │
       ┌───────────────┼───────────────┐
       │               │               │
       ▼               ▼               ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│   cypress   │ │  @cypress   │ │   cypress   │
│   -xpath    │ │   /grep     │ │ -mochawesome│
│             │ │             │ │  -reporter  │
│ • XPath     │ │ • Tagging   │ │ • HTML      │
│   selectors │ │ • Filtering │ │   reports   │
│ • cy.xpath()│ │ • Tags in   │ │ • Charts    │
│             │ │   test opts │ │ • Embedded  │
│             │ │             │ │   assets    │
└─────────────┘ └─────────────┘ └─────────────┘
       │               │               │
       └───────────────┼───────────────┘
                       │
                       ▼
              ┌─────────────────┐
              │   TEST SPECS    │
              │                 │
              │ - Use XPath     │
              │ - Tagged tests  │
              │ - Generate      │
              │   reports       │
              └─────────────────┘
```

---

## Environment Configuration Flow

```
┌─────────────────────────────────────────────────────────────┐
│              cypress.config.js                               │
│                                                              │
│  env: {                                                      │
│    environment: 'staging',                                   │
│    staging_url: 'https://staging.example.com',               │
│    production_url: 'https://production.example.com',         │
│    dev_url: 'https://dev.example.com'                        │
│  }                                                           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Can be overridden by:
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ Command Line│ │cypress.env  │ │ Environment │
│             │ │   .json     │ │  Variables  │
│ --env       │ │             │ │             │
│ environment │ │ { env: {} } │ │ CYPRESS_*   │
│ =production │ │             │ │             │
└─────────────┘ └─────────────┘ └─────────────┘
        │            │            │
        └────────────┼────────────┘
                     │
                     ▼
            ┌─────────────────┐
            │  setupNodeEvents│
            │                 │
            │  Sets baseUrl   │
            │  based on env   │
            └────────┬────────┘
                     │
                     ▼
            ┌─────────────────┐
            │   TEST SPECS    │
            │                 │
            │  Access via:    │
            │  Cypress.env()  │
            └─────────────────┘
```

---

## Reporting Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    TEST EXECUTION                            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ During execution:
                       │ - Screenshots captured
                       │ - Videos recorded
                       │ - JSON reports generated
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 OUTPUT GENERATION                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Screenshots  │  │   Videos     │  │ JSON Reports │     │
│  │              │  │              │  │              │     │
│  │ cypress/     │  │ cypress/     │  │ cypress/     │     │
│  │ screenshots/ │  │ videos/      │  │ reports/json/│     │
│  │              │  │              │  │              │     │
│  │ - Per test   │  │ - Per spec   │  │ - Per spec   │     │
│  │ - Failures   │  │ - All tests  │  │ - Test data  │     │
│  │ - Full page  │  │ - Preserved  │  │ - Timings    │     │
│  └──────────────┘  └──────────────┘  └──────┬───────┘     │
│                                              │              │
└──────────────────────────────────────────────┼──────────────┘
                                               │
                                               │ mochawesome-merge
                                               ▼
                                    ┌──────────────────┐
                                    │  Merged JSON     │
                                    │                  │
                                    │ merged-report    │
                                    │     .json        │
                                    └────────┬─────────┘
                                             │
                                             │ marge (report generator)
                                             ▼
                                    ┌──────────────────┐
                                    │   HTML Report    │
                                    │                  │
                                    │ - Charts         │
                                    │ - Statistics     │
                                    │ - Screenshots    │
                                    │ - Test details   │
                                    │                  │
                                    │ cypress/reports/ │
                                    │ html/report.html │
                                    └──────────────────┘
```

---

## Design Patterns Used

### 1. Page Object Model (POM)
- Encapsulates page elements and actions
- Reduces code duplication
- Improves maintainability

### 2. Inheritance
- All page objects extend BasePage
- Reuse common functionality
- Consistent interface

### 3. Fixture Pattern
- Centralized test data management
- Easy data updates
- Data-driven testing support

### 4. Command Pattern
- Custom Cypress commands
- Reusable actions
- Simplified test code

### 5. Strategy Pattern
- Different selector strategies (CSS, XPath)
- Automatic detection and handling
- Flexible element location

---

**This architecture provides a scalable, maintainable, and robust foundation for E2E testing! 🏗️**
