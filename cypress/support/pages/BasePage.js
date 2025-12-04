/**
 * BasePage Class
 * 
 * This is the foundation class for all Page Objects in the framework.
 * It provides robust, reusable methods for common web interactions including:
 * - Safe element interactions with built-in waits and error handling
 * - Mouse actions (hover, double-click, right-click)
 * - iFrame handling
 * - Advanced typing and filling methods
 * - Screenshot and logging utilities
 * 
 * All page objects should extend this BasePage class.
 * 
 * @author SDET Team
 * @version 1.0.0
 */

class BasePage {
  /**
   * Constructor - Initialize the page
   */
  constructor() {
    this.defaultTimeout = Cypress.config('defaultCommandTimeout');
  }

  // ==================== NAVIGATION METHODS ====================

  /**
   * Navigate to a specific URL
   * @param {string} url - The URL to navigate to
   * @param {object} options - Additional options for cy.visit()
   */
  visit(url, options = {}) {
    cy.visit(url, {
      failOnStatusCode: false,
      ...options
    });
    this.waitForPageLoad();
  }

  /**
   * Wait for page to fully load
   */
  waitForPageLoad() {
    cy.document().should('have.property', 'readyState', 'complete');
  }

  /**
   * Get current URL
   * @returns {Cypress.Chainable<string>}
   */
  getCurrentUrl() {
    return cy.url();
  }

  /**
   * Reload the current page
   */
  reloadPage() {
    cy.reload();
    this.waitForPageLoad();
  }

  // ==================== ELEMENT INTERACTION METHODS ====================

  /**
   * Safe click method with built-in waits and error handling
   * Handles element visibility, enabled state, and scrolling
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {object} options - Additional options
   * @param {boolean} options.force - Force click even if element is not visible
   * @param {number} options.timeout - Custom timeout
   * @param {boolean} options.multiple - Click multiple elements
   */
  safeClick(locator, options = {}) {
    const {
      force = false,
      timeout = this.defaultTimeout,
      multiple = false
    } = options;


    const element = this.getElement(locator, timeout);

    if (multiple) {
      return element.each(($el) => {
        cy.wrap($el).scrollIntoView().should('be.visible').click({ force });
      });
    } else {
      return element
        .scrollIntoView()
        .should('be.visible')
        .should('not.be.disabled')
        .click({ force });
    }

  }

  /**
   * Smart fill/type method with automatic clearing and validation
   * Handles different input types and provides typing simulation
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {string} text - Text to type
   * @param {object} options - Additional options
   * @param {boolean} options.clear - Clear field before typing
   * @param {number} options.delay - Delay between keystrokes (ms)
   * @param {boolean} options.force - Force typing
   * @param {boolean} options.verify - Verify text after typing
   */
  smartFill(locator, text, options = {}) {
    const {
      clear = true,
      delay = 0,
      force = false,
      verify = true
    } = options;


    const element = this.getElement(locator);

    element.scrollIntoView().should('be.visible');

    if (clear) {
      element.clear({ force });
    }

    element.type(text, { delay, force });

    // Verify the text was entered correctly
    if (verify) {
      element.should('have.value', text);
    }
  }

  /**
   * Alternative smart type method (alias for smartFill)
   */
  smartType(locator, text, options = {}) {
    this.smartFill(locator, text, options);
  }

  /**
   * Get element using CSS or XPath selector
   * Automatically detects XPath and uses appropriate Cypress command
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {number} timeout - Custom timeout
   * @returns {Cypress.Chainable}
   */
  getElement(locator, timeout = this.defaultTimeout) {
    if (this.isXPath(locator)) {
      return cy.xpath(locator, { timeout });
    }
    return cy.get(locator, { timeout });
  }

  /**
   * Check if locator is XPath
   * @param {string} locator - The locator string
   * @returns {boolean}
   */
  isXPath(locator) {
    if (!locator) {
      return false;
    }
    return locator.startsWith('//') || 
           locator.startsWith('(//') || 
           locator.startsWith('xpath=');
  }

  /**
   * Get multiple elements
   * @param {string} locator - CSS selector or XPath
   * @returns {Cypress.Chainable}
   */
  getElements(locator) {
    return this.getElement(locator);
  }

  /**
   * Get element text
   * @param {string} locator - CSS selector or XPath
   * @returns {Cypress.Chainable<string>}
   */
  getElementText(locator) {
    return this.getElement(locator).invoke('text').then(text => text.trim());
  }

  /**
   * Get element attribute value
   * @param {string} locator - CSS selector or XPath
   * @param {string} attribute - Attribute name
   * @returns {Cypress.Chainable<string>}
   */
  getElementAttribute(locator, attribute) {
    return this.getElement(locator).invoke('attr', attribute);
  }

  // ==================== MOUSE ACTION METHODS ====================

  /**
   * Hover over an element
   * Simulates mouse hover action
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {object} options - Additional options
   */
  hover(locator, options = {}) {
    
    this.getElement(locator)
      .scrollIntoView()
      .should('be.visible')
      .trigger('mouseover', options)
      .trigger('mouseenter', options);
    
  }

  /**
   * Double click on an element
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {object} options - Additional options
   */
  doubleClick(locator, options = {}) {
    
    this.getElement(locator)
      .scrollIntoView()
      .should('be.visible')
      .dblclick(options);
    
  }

  /**
   * Right click (context menu) on an element
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {object} options - Additional options
   */
  rightClick(locator, options = {}) {
    
    this.getElement(locator)
      .scrollIntoView()
      .should('be.visible')
      .rightclick(options);
    
  }

  /**
   * Drag and drop an element to a target
   * 
   * @param {string} sourceLocator - Source element locator
   * @param {string} targetLocator - Target element locator
   */
  dragAndDrop(sourceLocator, targetLocator) {
    
    this.getElement(sourceLocator)
      .scrollIntoView()
      .should('be.visible')
      .trigger('mousedown', { which: 1 });
    
    this.getElement(targetLocator)
      .scrollIntoView()
      .should('be.visible')
      .trigger('mousemove')
      .trigger('mouseup', { force: true });
    
  }

  /**
   * Scroll to an element
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {string} position - Scroll position (top, center, bottom)
   */
  scrollToElement(locator, position = 'center') {
    this.getElement(locator).scrollIntoView({ position });
  }

  // ==================== IFRAME HANDLING METHODS ====================

  /**
   * Switch to iframe and interact with elements inside
   * Provides a robust way to handle iframe interactions
   * 
   * @param {string} iframeLocator - iframe CSS selector or XPath
   * @returns {Cypress.Chainable} - iframe body element
   */
  getIframeBody(iframeLocator) {
    
    return this.getElement(iframeLocator)
      .should('be.visible')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap);
  }

  /**
   * Interact with element inside iframe
   * 
   * @param {string} iframeLocator - iframe CSS selector or XPath
   * @param {string} elementLocator - Element locator inside iframe
   * @returns {Cypress.Chainable}
   */
  getElementInIframe(iframeLocator, elementLocator) {
    
    return this.getIframeBody(iframeLocator)
      .find(elementLocator)
      .should('be.visible');
  }

  /**
   * Click element inside iframe
   * 
   * @param {string} iframeLocator - iframe CSS selector or XPath
   * @param {string} elementLocator - Element locator inside iframe
   * @param {object} options - Click options
   */
  clickInIframe(iframeLocator, elementLocator, options = {}) {
    
    this.getElementInIframe(iframeLocator, elementLocator)
      .click(options);
    
  }

  /**
   * Type text in element inside iframe
   * 
   * @param {string} iframeLocator - iframe CSS selector or XPath
   * @param {string} elementLocator - Element locator inside iframe
   * @param {string} text - Text to type
   * @param {object} options - Type options
   */
  typeInIframe(iframeLocator, elementLocator, text, options = {}) {
    
    const element = this.getElementInIframe(iframeLocator, elementLocator);
    
    if (options.clear !== false) {
      element.clear();
    }
    
    element.type(text, options);
  }

  // ==================== WAIT AND ASSERTION METHODS ====================

  /**
   * Wait for element to be visible
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {number} timeout - Custom timeout
   */
  waitForVisible(locator, timeout = this.defaultTimeout) {
    this.getElement(locator, timeout).should('be.visible');
  }

  /**
   * Wait for element to be hidden/not visible
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {number} timeout - Custom timeout
   */
  waitForHidden(locator, timeout = this.defaultTimeout) {
    this.getElement(locator, timeout).should('not.be.visible');
  }

  /**
   * Wait for element to exist in DOM
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {number} timeout - Custom timeout
   */
  waitForExist(locator, timeout = this.defaultTimeout) {
    this.getElement(locator, timeout).should('exist');
  }

  /**
   * Wait for element to be enabled
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {number} timeout - Custom timeout
   */
  waitForEnabled(locator, timeout = this.defaultTimeout) {
    this.getElement(locator, timeout).should('not.be.disabled');
  }

  /**
   * Wait for specific amount of time
   * 
   * @param {number} milliseconds - Time to wait in milliseconds
   */
  wait(milliseconds) {
    cy.wait(milliseconds);
  }

  // ==================== ASSERTION METHODS ====================

  /**
   * Verify element is visible
   * 
   * @param {string} locator - CSS selector or XPath
   */
  verifyElementVisible(locator) {
    this.getElement(locator).should('be.visible');
  }

  /**
   * Verify element contains text
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {string} text - Expected text
   */
  verifyElementText(locator, text) {
    this.getElement(locator).should('contain.text', text);
  }

  /**
   * Verify element has exact text
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {string} text - Expected exact text
   */
  verifyElementExactText(locator, text) {
    this.getElement(locator).should('have.text', text);
  }

  /**
   * Verify element has attribute with value
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {string} attribute - Attribute name
   * @param {string} value - Expected value
   */
  verifyElementAttribute(locator, attribute, value) {
    this.getElement(locator).should('have.attr', attribute, value);
  }

  /**
   * Verify element is enabled
   * 
   * @param {string} locator - CSS selector or XPath
   */
  verifyElementEnabled(locator) {
    this.getElement(locator).should('not.be.disabled');
  }

  /**
   * Verify element is disabled
   * 
   * @param {string} locator - CSS selector or XPath
   */
  verifyElementDisabled(locator) {
    this.getElement(locator).should('be.disabled');
  }

  /**
   * Verify URL contains text
   * 
   * @param {string} urlPart - Expected URL part
   */
  verifyUrlContains(urlPart) {
    cy.url().should('include', urlPart);
  }

  /**
   * Verify page title
   * 
   * @param {string} title - Expected title
   */
  verifyPageTitle(title) {
    cy.title().should('include', title);
  }

  // ==================== DROPDOWN/SELECT METHODS ====================

  /**
   * Select dropdown option by visible text
   * 
   * @param {string} locator - Select element locator
   * @param {string} text - Visible text to select
   */
  selectByText(locator, text) {
    this.getElement(locator).select(text);
  }

  /**
   * Select dropdown option by value
   * 
   * @param {string} locator - Select element locator
   * @param {string} value - Value to select
   */
  selectByValue(locator, value) {
    this.getElement(locator).select(value);
  }

  /**
   * Select dropdown option by index
   * 
   * @param {string} locator - Select element locator
   * @param {number} index - Index to select
   */
  selectByIndex(locator, index) {
    this.getElement(locator).select(index);
  }

  // ==================== CHECKBOX/RADIO METHODS ====================

  /**
   * Check a checkbox or radio button
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {object} options - Check options
   */
  check(locator, options = {}) {
    this.getElement(locator).check(options);
  }

  /**
   * Uncheck a checkbox
   * 
   * @param {string} locator - CSS selector or XPath
   * @param {object} options - Uncheck options
   */
  uncheck(locator, options = {}) {
    this.getElement(locator).uncheck(options);
  }

  // ==================== UTILITY METHODS ====================

  /**
   * Take a screenshot with custom name
   * 
   * @param {string} name - Screenshot name
   */
  takeScreenshot(name) {
    cy.screenshot(name, { capture: 'fullPage' });
  }

  /**
   * Log custom message to Cypress log and console
   * 
   * @param {string} message - Message to log
   */
  log(message) {
    cy.task('log', message);
  }

  /**
   * Execute JavaScript code
   * 
   * @param {string} script - JavaScript code to execute
   */
  executeScript(script) {
    return cy.window().then((win) => {
      return win.eval(script);
    });
  }

  /**
   * Get element count
   * 
   * @param {string} locator - CSS selector or XPath
   * @returns {Cypress.Chainable<number>}
   */
  getElementCount(locator) {
    return this.getElement(locator).its('length');
  }

  /**
   * Clear local storage
   */
  clearLocalStorage() {
    cy.clearLocalStorage();
  }

  /**
   * Clear cookies
   */
  clearCookies() {
    cy.clearCookies();
  }

  /**
   * Clear all browser data
   */
  clearBrowserData() {
    cy.clearCookies();
    cy.clearLocalStorage();
  }
}

// Export the BasePage class
module.exports = BasePage;
