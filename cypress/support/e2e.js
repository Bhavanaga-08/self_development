/**
 * Cypress E2E Support File
 * * This file is processed and loaded automatically before your test files.
 */

// Import custom commands
import './commands'; // Assumes your custom commands are in cypress/support/commands.js

// --- PLUGIN IMPORTS ---
// Import XPath support
require('cypress-xpath');

// Import Mochawesome reporter (browser-side registration)
import 'cypress-mochawesome-reporter/register';

// Import grep plugin for test tagging (browser-side registration)
// Note: The plugin registration happens in cypress.config.js setupNodeEvents
// This import is only needed if you want to use grep filtering in the browser
require('@cypress/grep')();

// --- END PLUGIN IMPORTS ---


/**
 * Global Configuration and Hooks
 */

/**
 * Global Before Hook - Runs once before all tests
 */
before(() => {
  // Global setup before all tests
});

/**
 * Global After Hook - Runs once after all tests
 */
after(() => {
  // Global cleanup after all tests
});

/**
 * Before Each Hook - Runs before each test
 */
beforeEach(() => {
  // Clear cookies and local storage before each test for isolation
  // DISABLED: cy.clearCookies();
  // DISABLED: cy.clearLocalStorage();
});

/**
 * After Each Hook - Runs after each test (Used for custom logging and reporting)
 */
afterEach(function() {
  const testState = this.currentTest.state;
  
  if (testState === 'passed') {
    // Test passed
  } else if (testState === 'failed') {
    // Test failed - screenshot is handled by Cypress config
  }
});

/**
 * Uncaught Exception Handler
 * Prevents tests from failing due to uncaught exceptions in the application (like third-party scripts)
 */
Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false to prevent the test from failing due to specific application errors
  if (err.message.includes('ResizeObserver') || err.message.includes('Script error')) {
    return false;
  }
  
  // By returning false, you globally ignore uncaught exceptions. Use with caution.
  return false;
});

/**
 * Custom Cypress Configuration Overrides and Commands
 */

// Custom Viewport Presets
Cypress.Commands.add('setMobileViewport', () => {
  cy.viewport(375, 667); // iPhone SE
});

Cypress.Commands.add('setTabletViewport', () => {
  cy.viewport(768, 1024); // iPad
});

Cypress.Commands.add('setDesktopViewport', () => {
  cy.viewport(1920, 1080); // Full HD
});

// Environment Helper Functions
Cypress.Commands.add('getEnvUrl', () => {
  const env = Cypress.env('environment') || 'staging';
  return Cypress.env(`${env}_url`);
});

// Framework configuration loaded