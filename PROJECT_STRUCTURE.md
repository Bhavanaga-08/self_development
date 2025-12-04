# 📁 Complete Project Structure

## Directory Tree

```
cypress-pom-framework/
│
├── .gitignore                        # Git ignore file
├── package.json                      # NPM dependencies and scripts
├── cypress.config.js                 # Main Cypress configuration
├── cypress.env.json                  # Environment variables (optional)
├── README.md                         # Project documentation
├── PROJECT_STRUCTURE.md              # This file
│
├── cypress/
│   │
│   ├── e2e/                          # Test Specifications (Test Files)
│   │   ├── login.cy.js               # Login functionality tests
│   │   │                             # - Valid/invalid login
│   │   │                             # - Remember me
│   │   │                             # - Forgot password
│   │   │                             # - XPath examples
│   │   │                             # - Data-driven tests
│   │   │
│   │   └── home.cy.js                # Home page tests
│   │                                 # - Navigation tests
│   │                                 # - Mouse actions (hover, double-click, etc.)
│   │                                 # - iFrame interactions
│   │                                 # - Widget interactions
│   │                                 # - Search functionality
│   │
│   ├── fixtures/                     # Test Data Files (JSON)
│   │   ├── users.json                # User credentials and data
│   │   │                             # - validUser
│   │   │                             # - adminUser
│   │   │                             # - invalidUser
│   │   │                             # - lockedUser
│   │   │                             # - testUsers array
│   │   │
│   │   └── testData.json             # General test data
│   │                                 # - searchTerms
│   │                                 # - formData
│   │                                 # - products
│   │                                 # - apiEndpoints
│   │                                 # - timeouts
│   │
│   ├── support/                      # Support Files
│   │   │
│   │   ├── pages/                    # Page Object Model Classes
│   │   │   │
│   │   │   ├── BasePage.js           # Base Page Class
│   │   │   │                         # ==================
│   │   │   │                         # Core Methods:
│   │   │   │                         # - Navigation (visit, reload, getCurrentUrl)
│   │   │   │                         # - Element Interaction (safeClick, smartFill)
│   │   │   │                         # - Mouse Actions (hover, doubleClick, rightClick, dragAndDrop)
│   │   │   │                         # - iFrame Handling (getIframeBody, clickInIframe, typeInIframe)
│   │   │   │                         # - Wait Methods (waitForVisible, waitForHidden, waitForExist)
│   │   │   │                         # - Assertion Methods (verifyElementVisible, verifyElementText)
│   │   │   │                         # - Dropdown/Select (selectByText, selectByValue, selectByIndex)
│   │   │   │                         # - Checkbox/Radio (check, uncheck)
│   │   │   │                         # - Utilities (takeScreenshot, log, executeScript)
│   │   │   │
│   │   │   ├── LoginPage.js          # Login Page Object
│   │   │   │                         # ==================
│   │   │   │                         # Methods:
│   │   │   │                         # - navigateToLogin()
│   │   │   │                         # - enterUsername(username)
│   │   │   │                         # - enterPassword(password)
│   │   │   │                         # - clickLoginButton()
│   │   │   │                         # - checkRememberMe()
│   │   │   │                         # - clickForgotPassword()
│   │   │   │                         # - login(username, password, rememberMe)
│   │   │   │                         # - verifyErrorMessage(message)
│   │   │   │                         # - verifySuccessfulLogin()
│   │   │   │
│   │   │   └── HomePage.js           # Home Page Object
│   │   │                             # ==================
│   │   │                             # Methods:
│   │   │                             # - navigateToHome()
│   │   │                             # - verifyHomePageLoaded()
│   │   │                             # - hoverOverUserMenu()
│   │   │                             # - doubleClickCard()
│   │   │                             # - openContextMenu()
│   │   │                             # - dragItemToDropZone()
│   │   │                             # - clickButtonInEmbeddedFrame()
│   │   │                             # - typeInChatFrame(message)
│   │   │                             # - clickNavLink(linkName)
│   │   │                             # - searchFor(searchTerm)
│   │   │                             # - logout()
│   │   │
│   │   ├── commands.js               # Custom Cypress Commands
│   │   │                             # ==================
│   │   │                             # Commands:
│   │   │                             # - cy.login(username, password)
│   │   │                             # - cy.logout()
│   │   │                             # - cy.apiLogin(username, password)
│   │   │                             # - cy.waitForAPI(alias, timeout)
│   │   │                             # - cy.mockAPI(method, url, response, alias)
│   │   │                             # - cy.getByTestId(testId)
│   │   │                             # - cy.getByCy(dataCy)
│   │   │                             # - cy.typeWithDelay(selector, text, delay)
│   │   │                             # - cy.scrollToAndWait(selector)
│   │   │                             # - cy.waitForDisappear(selector)
│   │   │                             # - cy.waitForLoading()
│   │   │                             # - cy.clickAndWaitForNav(selector, url)
│   │   │                             # - cy.fillForm(formData)
│   │   │                             # - cy.uploadFile(selector, fileName)
│   │   │                             # - cy.elementExists(selector)
│   │   │                             # - cy.clickIfExists(selector)
│   │   │                             # - cy.getLocalStorage(key)
│   │   │                             # - cy.setLocalStorage(key, value)
│   │   │                             # - cy.waitForText(selector, text)
│   │   │                             # - cy.screenshotWithTimestamp(name)
│   │   │                             # - cy.logMessage(message, emoji)
│   │   │
│   │   └── e2e.js                    # E2E Support File
│   │                                 # ==================
│   │                                 # - Import commands
│   │                                 # - Import cypress-xpath
│   │                                 # - Import mochawesome reporter
│   │                                 # - Import @cypress/grep
│   │                                 # - Global hooks (before, after, beforeEach, afterEach)
│   │                                 # - Uncaught exception handler
│   │                                 # - Custom viewport commands
│   │                                 # - Environment helpers
│   │
│   ├── screenshots/                  # Auto-generated Screenshots
│   │   └── (test-name)/              # Organized by test name
│   │       └── screenshot.png        # Screenshot files
│   │
│   ├── videos/                       # Auto-generated Videos
│   │   └── test-name.cy.js.mp4      # Video recordings (NOT deleted)
│   │
│   └── reports/                      # Test Reports
│       ├── html/                     # HTML Reports
│       │   └── report.html           # Mochawesome HTML report
│       │
│       └── json/                     # JSON Reports
│           └── *.json                # Individual test JSON reports
│
└── node_modules/                     # NPM Dependencies (gitignored)
    ├── cypress/
    ├── cypress-xpath/
    ├── @cypress/grep/
    ├── cypress-mochawesome-reporter/
    ├── mochawesome/
    ├── mochawesome-merge/
    └── mochawesome-report-generator/
```

---

## 📝 File Descriptions

### Root Level Files

| File | Description |
|------|-------------|
| `package.json` | NPM dependencies, scripts, and project metadata |
| `cypress.config.js` | Main Cypress configuration (browsers, retries, reporting, environment) |
| `cypress.env.json` | Environment-specific variables (optional, can use cypress.config.js) |
| `.gitignore` | Files and folders to exclude from Git |
| `README.md` | Complete project documentation |

### Test Files (`cypress/e2e/`)

| File | Purpose | Tags |
|------|---------|------|
| `login.cy.js` | Login functionality tests | @smoke, @regression, @login, @negative, @xpath |
| `home.cy.js` | Home page and navigation tests | @smoke, @regression, @home, @mouse, @iframe |

### Fixture Files (`cypress/fixtures/`)

| File | Contents |
|------|----------|
| `users.json` | User credentials (valid, invalid, admin, locked users) |
| `testData.json` | General test data (search terms, form data, products, API endpoints) |

### Page Objects (`cypress/support/pages/`)

| File | Extends | Purpose |
|------|---------|---------|
| `BasePage.js` | - | Foundation class with all common methods |
| `LoginPage.js` | BasePage | Login page interactions and verifications |
| `HomePage.js` | BasePage | Home page, navigation, mouse actions, iframe handling |

### Support Files (`cypress/support/`)

| File | Purpose |
|------|---------|
| `commands.js` | Custom Cypress commands for reusability |
| `e2e.js` | Global configuration, hooks, and plugin imports |

---

## 🎯 Key Features by Location

### BasePage.js - Core Capabilities

```javascript
// Navigation
visit(url)
reloadPage()
getCurrentUrl()

// Element Interaction
safeClick(locator, options)
smartFill(locator, text, options)
getElement(locator)
getElementText(locator)

// Mouse Actions
hover(locator)
doubleClick(locator)
rightClick(locator)
dragAndDrop(source, target)

// iFrame Handling
getIframeBody(iframeLocator)
clickInIframe(iframeLocator, elementLocator)
typeInIframe(iframeLocator, elementLocator, text)

// Waits & Assertions
waitForVisible(locator)
verifyElementVisible(locator)
verifyElementText(locator, text)

// Utilities
takeScreenshot(name)
log(message)
clearBrowserData()
```

### cypress.config.js - Configuration

```javascript
// Multi-browser support
// Test retries (2 attempts in CI)
// Video recording (preserved)
// Screenshot capture
// Mochawesome reporter
// Environment management
// XPath support
// Test tagging with @cypress/grep
```

### Test Tagging System

```javascript
// Available tags
@smoke       // Critical tests
@regression  // Full suite
@login       // Login tests
@home        // Home page tests
@mouse       // Mouse actions
@iframe      // iFrame tests
@xpath       // XPath examples
@negative    // Negative scenarios
```

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Open Cypress UI
npm run cypress:open

# Run all tests (headless)
npm test

# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Run in specific browser
npm run test:chrome
npm run test:firefox
npm run test:edge

# Generate full report
npm run test:full
```

---

## 📊 Report Locations

| Report Type | Location |
|-------------|----------|
| HTML Report | `cypress/reports/html/report.html` |
| JSON Reports | `cypress/reports/json/*.json` |
| Screenshots | `cypress/screenshots/` |
| Videos | `cypress/videos/` |

---

## 🔧 Customization Points

### Add New Page Object

1. Create file in `cypress/support/pages/`
2. Extend `BasePage`
3. Define locators in constructor
4. Add page-specific methods
5. Export the class

### Add New Test Suite

1. Create file in `cypress/e2e/` with `.cy.js` extension
2. Import required page objects
3. Load fixtures in `before()` hook
4. Write tests with appropriate tags
5. Add cleanup in `afterEach()` hook

### Add New Fixture

1. Create JSON file in `cypress/fixtures/`
2. Structure data logically
3. Load in tests using `cy.fixture('filename')`

### Add Custom Command

1. Open `cypress/support/commands.js`
2. Add command using `Cypress.Commands.add()`
3. Document usage in comments
4. Use in tests with `cy.customCommand()`

---

## 📚 Best Practices Applied

✅ **Separation of Concerns** - Tests, pages, data, and configuration are separate  
✅ **DRY Principle** - Reusable methods in BasePage and custom commands  
✅ **Maintainability** - Clear structure, well-commented code  
✅ **Scalability** - Easy to add new pages, tests, and data  
✅ **Reliability** - Robust waits, retries, and error handling  
✅ **Reporting** - Comprehensive reports with screenshots and videos  
✅ **Flexibility** - Multi-browser, multi-environment support  
✅ **Test Organization** - Tagging system for selective execution  

---

**This structure provides a solid foundation for enterprise-level E2E automation! 🚀**
