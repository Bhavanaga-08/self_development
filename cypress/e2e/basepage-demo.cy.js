/**
 * BasePage Demonstration Test Suite
 * 
 * This test suite demonstrates ALL capabilities of the BasePage class:
 * - Element interactions (click, type, get text)
 * - Mouse actions (hover, double-click, right-click, drag-drop)
 * - iFrame handling
 * - Wait methods
 * - Assertion methods
 * - Dropdown/Select operations
 * - Checkbox/Radio operations
 * - Utility methods
 * - XPath support
 * 
 * Tags: @demo @basepage @examples
 * 
 * Note: This is a demonstration file showing all BasePage capabilities.
 * Adapt the selectors to match your actual application.
 */

const BasePage = require('../support/pages/BasePage');

describe('BasePage Capabilities Demonstration', () => {
  let basePage;

  beforeEach(() => {
    basePage = new BasePage();
  });

  /**
   * NAVIGATION METHODS
   */
  describe('Navigation Methods', { tags: ['@demo', '@navigation'] }, () => {
    
    it('should navigate to URL', { tags: ['@demo'] }, () => {
      // Navigate to a page
      basePage.visit('https://www.dummyticket.com/dummy-ticket-for-visa-application/');
      
      // Verify URL
      basePage.verifyUrlContains('dummy-ticket-for-visa-application');
    });

    it('should reload page', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      basePage.reloadPage();
    });

    it('should get current URL', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      basePage.getCurrentUrl().should('include', 'example.com');
    });
  });

  /**
   * ELEMENT INTERACTION METHODS
   */
  describe('Element Interaction Methods', { tags: ['@demo', '@interaction'] }, () => {
    
    it('should perform safe click', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Safe click with automatic waits
      // basePage.safeClick('button.submit');
      
      // Safe click with options
      // basePage.safeClick('button.submit', { force: true, timeout: 5000 });
    });

    it('should perform smart fill/type', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Smart fill with automatic clearing and verification
      // basePage.smartFill('#username', 'testuser@example.com');
      
      // Smart fill with options
      // basePage.smartFill('#username', 'testuser', {
      //   clear: true,
      //   delay: 50,
      //   verify: true
      // });
    });

    it('should get element text', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Get text from element
      // basePage.getElementText('h1').then((text) => {
      //   cy.log(`Heading text: ${text}`);
      //   expect(text).to.not.be.empty;
      // });
    });

    it('should get element attribute', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Get attribute value
      // basePage.getElementAttribute('a', 'href').then((href) => {
      //   cy.log(`Link href: ${href}`);
      // });
    });

    it('should get element count', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Get count of elements
      // basePage.getElementCount('p').then((count) => {
      //   cy.log(`Number of paragraphs: ${count}`);
      // });
    });
  });

  /**
   * MOUSE ACTION METHODS
   */
  describe('Mouse Action Methods', { tags: ['@demo', '@mouse'] }, () => {
    
    it('should hover over element', { tags: ['@demo', '@mouse'] }, () => {
      basePage.visit('https://example.com');
      
      // Hover to show dropdown or tooltip
      // basePage.hover('.menu-item');
      
      cy.log('✅ Hover demonstration');
    });

    it('should double-click element', { tags: ['@demo', '@mouse'] }, () => {
      basePage.visit('https://example.com');
      
      // Double-click to expand or select
      // basePage.doubleClick('.expandable-card');
      
      cy.log('✅ Double-click demonstration');
    });

    it('should right-click element', { tags: ['@demo', '@mouse'] }, () => {
      basePage.visit('https://example.com');
      
      // Right-click to open context menu
      // basePage.rightClick('.context-menu-trigger');
      
      cy.log('✅ Right-click demonstration');
    });

    it('should drag and drop', { tags: ['@demo', '@mouse'] }, () => {
      basePage.visit('https://example.com');
      
      // Drag and drop elements
      // basePage.dragAndDrop('.draggable-item', '.drop-zone');
      
      cy.log('✅ Drag and drop demonstration');
    });

    it('should scroll to element', { tags: ['@demo', '@mouse'] }, () => {
      basePage.visit('https://example.com');
      
      // Scroll to element
      // basePage.scrollToElement('.footer', 'bottom');
      
      cy.log('✅ Scroll demonstration');
    });
  });

  /**
   * IFRAME HANDLING METHODS
   */
  describe('iFrame Handling Methods', { tags: ['@demo', '@iframe'] }, () => {
    
    it('should get iframe body', { tags: ['@demo', '@iframe'] }, () => {
      // Example: Get iframe body
      // basePage.visit('https://example.com/page-with-iframe');
      // basePage.getIframeBody('#my-iframe').should('be.visible');
      
      cy.log('✅ Get iframe body demonstration');
    });

    it('should get element in iframe', { tags: ['@demo', '@iframe'] }, () => {
      // Example: Get element inside iframe
      // basePage.getElementInIframe('#my-iframe', 'button.submit')
      //   .should('be.visible');
      
      cy.log('✅ Get element in iframe demonstration');
    });

    it('should click in iframe', { tags: ['@demo', '@iframe'] }, () => {
      // Example: Click element inside iframe
      // basePage.clickInIframe('#my-iframe', 'button.submit');
      
      cy.log('✅ Click in iframe demonstration');
    });

    it('should type in iframe', { tags: ['@demo', '@iframe'] }, () => {
      // Example: Type in element inside iframe
      // basePage.typeInIframe('#my-iframe', 'input.message', 'Hello from Cypress!');
      
      cy.log('✅ Type in iframe demonstration');
    });
  });

  /**
   * WAIT METHODS
   */
  describe('Wait Methods', { tags: ['@demo', '@wait'] }, () => {
    
    it('should wait for element to be visible', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Wait for element to be visible
      // basePage.waitForVisible('.loading-complete', 10000);
      
      cy.log('✅ Wait for visible demonstration');
    });

    it('should wait for element to be hidden', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Wait for element to be hidden
      // basePage.waitForHidden('.loading-spinner', 10000);
      
      cy.log('✅ Wait for hidden demonstration');
    });

    it('should wait for element to exist', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Wait for element to exist in DOM
      // basePage.waitForExist('.dynamic-content', 10000);
      
      cy.log('✅ Wait for exist demonstration');
    });

    it('should wait for element to be enabled', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Wait for element to be enabled
      // basePage.waitForEnabled('button.submit', 10000);
      
      cy.log('✅ Wait for enabled demonstration');
    });

    it('should wait for specific time', { tags: ['@demo'] }, () => {
      // Wait for specific milliseconds (use sparingly)
      // basePage.wait(2000);
      
      cy.log('✅ Wait demonstration');
    });
  });

  /**
   * ASSERTION METHODS
   */
  describe('Assertion Methods', { tags: ['@demo', '@assertion'] }, () => {
    
    it('should verify element is visible', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify element is visible
      // basePage.verifyElementVisible('h1');
      
      cy.log('✅ Verify visible demonstration');
    });

    it('should verify element text', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify element contains text
      // basePage.verifyElementText('h1', 'Example Domain');
      
      cy.log('✅ Verify text demonstration');
    });

    it('should verify element exact text', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify element has exact text
      // basePage.verifyElementExactText('h1', 'Example Domain');
      
      cy.log('✅ Verify exact text demonstration');
    });

    it('should verify element attribute', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify element has attribute with value
      // basePage.verifyElementAttribute('a', 'href', 'https://www.iana.org/domains/example');
      
      cy.log('✅ Verify attribute demonstration');
    });

    it('should verify element is enabled', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify element is enabled
      // basePage.verifyElementEnabled('button.submit');
      
      cy.log('✅ Verify enabled demonstration');
    });

    it('should verify element is disabled', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify element is disabled
      // basePage.verifyElementDisabled('button.disabled');
      
      cy.log('✅ Verify disabled demonstration');
    });

    it('should verify URL contains text', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify URL contains text
      basePage.verifyUrlContains('example.com');
      
      cy.log('✅ Verify URL demonstration');
    });

    it('should verify page title', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Verify page title
      basePage.verifyPageTitle('Example');
      
      cy.log('✅ Verify title demonstration');
    });
  });

  /**
   * DROPDOWN/SELECT METHODS
   */
  describe('Dropdown/Select Methods', { tags: ['@demo', '@dropdown'] }, () => {
    
    it('should select by visible text', { tags: ['@demo'] }, () => {
      // Example: Select dropdown option by visible text
      // basePage.selectByText('select#country', 'United States');
      
      cy.log('✅ Select by text demonstration');
    });

    it('should select by value', { tags: ['@demo'] }, () => {
      // Example: Select dropdown option by value
      // basePage.selectByValue('select#country', 'us');
      
      cy.log('✅ Select by value demonstration');
    });

    it('should select by index', { tags: ['@demo'] }, () => {
      // Example: Select dropdown option by index
      // basePage.selectByIndex('select#country', 1);
      
      cy.log('✅ Select by index demonstration');
    });
  });

  /**
   * CHECKBOX/RADIO METHODS
   */
  describe('Checkbox/Radio Methods', { tags: ['@demo', '@checkbox'] }, () => {
    
    it('should check checkbox', { tags: ['@demo'] }, () => {
      // Example: Check a checkbox
      // basePage.check('#agree-terms');
      
      cy.log('✅ Check checkbox demonstration');
    });

    it('should uncheck checkbox', { tags: ['@demo'] }, () => {
      // Example: Uncheck a checkbox
      // basePage.uncheck('#agree-terms');
      
      cy.log('✅ Uncheck checkbox demonstration');
    });

    it('should check radio button', { tags: ['@demo'] }, () => {
      // Example: Check a radio button
      // basePage.check('input[type="radio"][value="male"]');
      
      cy.log('✅ Check radio demonstration');
    });
  });

  /**
   * XPATH SUPPORT
   */
  describe('XPath Support', { tags: ['@demo', '@xpath'] }, () => {
    
    it('should use XPath selectors', { tags: ['@demo', '@xpath'] }, () => {
      basePage.visit('https://example.com');
      
      // XPath is automatically detected and handled
      // basePage.safeClick('//button[@type="submit"]');
      // basePage.smartFill('//input[@id="username"]', 'testuser');
      // basePage.verifyElementVisible('//h1[contains(text(), "Example")]');
      
      cy.log('✅ XPath support demonstration');
    });

    it('should mix CSS and XPath selectors', { tags: ['@demo', '@xpath'] }, () => {
      basePage.visit('https://example.com');
      
      // Can use both CSS and XPath in same test
      // basePage.safeClick('#login-button');  // CSS
      // basePage.smartFill('//input[@name="username"]', 'user');  // XPath
      
      cy.log('✅ Mixed selectors demonstration');
    });
  });

  /**
   * UTILITY METHODS
   */
  describe('Utility Methods', { tags: ['@demo', '@utility'] }, () => {
    
    it('should take screenshot', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Take screenshot with custom name
      basePage.takeScreenshot('example-page');
      
      cy.log('✅ Screenshot demonstration');
    });

    it('should log custom message', { tags: ['@demo'] }, () => {
      // Log custom message to Cypress log and console
      basePage.log('🎯 This is a custom log message');
      
      cy.log('✅ Custom log demonstration');
    });

    it('should execute JavaScript', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Execute JavaScript code
      // basePage.executeScript('return document.title').then((title) => {
      //   cy.log(`Page title: ${title}`);
      // });
      
      cy.log('✅ Execute script demonstration');
    });

    it('should clear local storage', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Clear local storage
      basePage.clearLocalStorage();
      
      cy.log('✅ Clear local storage demonstration');
    });

    it('should clear cookies', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Clear cookies
      basePage.clearCookies();
      
      cy.log('✅ Clear cookies demonstration');
    });

    it('should clear all browser data', { tags: ['@demo'] }, () => {
      basePage.visit('https://example.com');
      
      // Clear all browser data (cookies + local storage)
      basePage.clearBrowserData();
      
      cy.log('✅ Clear browser data demonstration');
    });
  });

  /**
   * COMPLETE WORKFLOW EXAMPLE
   */
  describe('Complete Workflow Example', { tags: ['@demo', '@workflow'] }, () => {
    
    it('should demonstrate complete user workflow', { tags: ['@demo'] }, () => {
      cy.log('🚀 Starting complete workflow demonstration');
      
      // 1. Navigate
      basePage.visit('https://example.com');
      basePage.verifyPageTitle('Example');
      
      // 2. Wait for page load
      basePage.waitForPageLoad();
      
      // 3. Verify elements
      // basePage.verifyElementVisible('h1');
      // basePage.verifyElementText('h1', 'Example Domain');
      
      // 4. Interact with elements
      // basePage.hover('.menu-item');
      // basePage.safeClick('.menu-item');
      
      // 5. Fill form
      // basePage.smartFill('#username', 'testuser@example.com');
      // basePage.smartFill('#password', 'SecurePass123');
      // basePage.check('#remember-me');
      
      // 6. Submit
      // basePage.safeClick('button[type="submit"]');
      
      // 7. Wait for result
      // basePage.waitForVisible('.success-message');
      
      // 8. Verify result
      // basePage.verifyUrlContains('/dashboard');
      // basePage.verifyElementText('.welcome', 'Welcome');
      
      // 9. Take screenshot
      basePage.takeScreenshot('workflow-complete');
      
      cy.log('✅ Complete workflow demonstration finished');
    });
  });
});
