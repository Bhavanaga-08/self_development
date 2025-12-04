# 🚀 Quick Start Guide

## Get Started in 5 Minutes!

### Step 1: Install Dependencies (1 min)

```bash
npm install
```

This installs:
- ✅ Cypress
- ✅ XPath support
- ✅ Test tagging plugin
- ✅ Mochawesome reporter

---

### Step 2: Configure Your Application URL (30 seconds)

Edit `cypress.config.js`:

```javascript
env: {
  environment: 'staging',
  staging_url: 'YOUR_APP_URL_HERE',  // 👈 Change this
  // ...
}
```

---

### Step 3: Run Your First Test (30 seconds)

**Option A: Interactive Mode (Recommended for first time)**
```bash
npm run cypress:open
```
- Click on `login.cy.js` to run login tests
- Watch tests execute in real browser

**Option B: Headless Mode**
```bash
npm test
```

---

### Step 4: View Test Results (1 min)

**Screenshots:** `cypress/screenshots/`  
**Videos:** `cypress/videos/`  
**Reports:** Run `npm run test:full` then open `cypress/reports/html/report.html`

---

## 🎯 Common Commands

### Run Tests

```bash
# All tests
npm test

# Smoke tests only
npm run test:smoke

# Regression tests
npm run test:regression

# Specific browser
npm run test:chrome
npm run test:firefox
npm run test:edge

# With UI visible
npm run test:headed
```

### Generate Reports

```bash
# Full test run with report
npm run test:full

# Manual report generation
npm run report:merge
npm run report:generate
```

---

## 📝 Create Your First Test

### 1. Create a Page Object

`cypress/support/pages/MyPage.js`:

```javascript
const BasePage = require('./BasePage');

class MyPage extends BasePage {
  constructor() {
    super();
    
    this.locators = {
      myButton: '#my-button',
      myInput: '#my-input'
    };
  }

  clickMyButton() {
    this.safeClick(this.locators.myButton);
  }

  fillMyInput(text) {
    this.smartFill(this.locators.myInput, text);
  }
}

module.exports = MyPage;
```

### 2. Create Test Data

`cypress/fixtures/myData.json`:

```json
{
  "testData": {
    "inputText": "Hello Cypress!"
  }
}
```

### 3. Write Your Test

`cypress/e2e/myTest.cy.js`:

```javascript
const MyPage = require('../support/pages/MyPage');

describe('My Test Suite', () => {
  let myPage;
  let testData;

  before(() => {
    cy.fixture('myData').then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    myPage = new MyPage();
    myPage.visit('/my-page');
  });

  it('should perform my test', { tags: ['@smoke'] }, () => {
    // Act
    myPage.fillMyInput(testData.testData.inputText);
    myPage.clickMyButton();
    
    // Assert
    myPage.verifyUrlContains('/success');
  });
});
```

### 4. Run Your Test

```bash
npx cypress run --spec "cypress/e2e/myTest.cy.js"
```

---

## 🎓 Key Concepts

### BasePage Methods

```javascript
// Click
this.safeClick(locator);

// Type
this.smartFill(locator, text);

// Hover
this.hover(locator);

// Double-click
this.doubleClick(locator);

// iFrame
this.clickInIframe(iframeLocator, elementLocator);

// Wait
this.waitForVisible(locator);

// Verify
this.verifyElementText(locator, text);
```

### XPath Support

```javascript
// XPath is automatically detected
this.safeClick('//button[@type="submit"]');
this.smartFill('//input[@id="username"]', 'text');
```

### Test Tagging

```javascript
// Tag your tests
it('my test', { tags: ['@smoke', '@regression'] }, () => {
  // test code
});

// Run by tag
npm run test:smoke  // Runs @smoke tests
```

---

## 🔧 Troubleshooting

### Tests Not Running?
```bash
# Verify Cypress installation
npx cypress verify

# Clear cache
npx cypress cache clear
npm install
```

### Can't Find Elements?
- Use Cypress selector playground (interactive mode)
- Check if element is in iframe
- Add explicit waits: `this.waitForVisible(locator)`

### Videos Not Saving?
- Check `video: true` in `cypress.config.js`
- Verify disk space
- Check `videosFolder` path

---

## 📚 Next Steps

1. ✅ Read the full [README.md](README.md)
2. ✅ Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
3. ✅ Explore example tests in `cypress/e2e/`
4. ✅ Review BasePage methods in `cypress/support/pages/BasePage.js`
5. ✅ Customize for your application

---

## 🆘 Need Help?

- Check the [README.md](README.md) troubleshooting section
- Review example tests
- Consult [Cypress documentation](https://docs.cypress.io/)

---

**You're ready to start testing! 🎉**
