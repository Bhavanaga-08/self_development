/**
 * Custom Cypress Commands
 * 
 * This file contains custom commands that extend Cypress functionality.
 * These commands can be used throughout your test suite.
 * 
 * Usage:
 *   cy.customCommand()
 * 
 * For more comprehensive examples of custom commands please read more here:
 * https://on.cypress.io/custom-commands
 */

/**
 * Login command - Example of a reusable authentication command
 * 
 * @param {string} username - Username or email
 * @param {string} password - Password
 * 
 * Usage: cy.login('user@example.com', 'password123')
 */
Cypress.Commands.add('login', (username, password) => {
  
  // Example implementation - customize based on your application
  cy.visit('/login');
  cy.get('#username').type(username);
  cy.get('#password').type(password);
  cy.get('button[type="submit"]').click();
  
  // Wait for successful login (customize selector)
  cy.url().should('not.include', '/login');
});

/**
 * Logout command
 * 
 * Usage: cy.logout()
 */
Cypress.Commands.add('logout', () => {
  
  // Example implementation - customize based on your application
  cy.get('.logout-button').click();
  cy.url().should('include', '/login');
  
});

/**
 * API Login command - Login via API to save time
 * 
 * @param {string} username - Username or email
 * @param {string} password - Password
 * 
 * Usage: cy.apiLogin('user@example.com', 'password123')
 */
Cypress.Commands.add('apiLogin', (username, password) => {
  
  cy.request({
    method: 'POST',
    url: `${Cypress.env('api_url')}/auth/login`,
    body: {
      username: username,
      password: password
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
    
    // Store token in local storage or cookie
    window.localStorage.setItem('authToken', response.body.token);
  });
});

/**
 * Wait for API response
 * 
 * @param {string} alias - Request alias
 * @param {number} timeout - Timeout in milliseconds
 * 
 * Usage: cy.waitForAPI('@getUsers', 10000)
 */
Cypress.Commands.add('waitForAPI', (alias, timeout = 10000) => {
  cy.wait(alias, { timeout });
});

/**
 * Intercept and mock API response
 * 
 * @param {string} method - HTTP method (GET, POST, etc.)
 * @param {string} url - API endpoint URL pattern
 * @param {object} response - Mock response data
 * @param {string} alias - Alias for the intercept
 * 
 * Usage: cy.mockAPI('GET', '/api/users', { users: [] }, 'getUsers')
 */
Cypress.Commands.add('mockAPI', (method, url, response, alias) => {
  
  cy.intercept(method, url, {
    statusCode: 200,
    body: response
  }).as(alias);
  
});

/**
 * Get element by data-testid attribute
 * 
 * @param {string} testId - data-testid value
 * 
 * Usage: cy.getByTestId('submit-button')
 */
Cypress.Commands.add('getByTestId', (testId) => {
  return cy.get(`[data-testid="${testId}"]`);
});

/**
 * Get element by data-cy attribute (Cypress best practice)
 * 
 * @param {string} dataCy - data-cy value
 * 
 * Usage: cy.getByCy('submit-button')
 */
Cypress.Commands.add('getByCy', (dataCy) => {
  return cy.get(`[data-cy="${dataCy}"]`);
});

/**
 * Type with realistic delay (simulates human typing)
 * 
 * @param {string} selector - Element selector
 * @param {string} text - Text to type
 * @param {number} delay - Delay between keystrokes in ms
 * 
 * Usage: cy.typeWithDelay('#email', 'test@example.com', 100)
 */
Cypress.Commands.add('typeWithDelay', (selector, text, delay = 100) => {
  cy.get(selector).type(text, { delay });
});

/**
 * Scroll to element and wait for it to be visible
 * 
 * @param {string} selector - Element selector
 * 
 * Usage: cy.scrollToAndWait('.footer')
 */
Cypress.Commands.add('scrollToAndWait', (selector) => {
  cy.get(selector).scrollIntoView().should('be.visible');
});

/**
 * Wait for element to disappear
 * 
 * @param {string} selector - Element selector
 * @param {number} timeout - Timeout in milliseconds
 * 
 * Usage: cy.waitForDisappear('.loading-spinner', 5000)
 */
Cypress.Commands.add('waitForDisappear', (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should('not.exist');
});

/**
 * Wait for loading spinner to disappear
 * 
 * @param {string} selector - Loading spinner selector (optional)
 * 
 * Usage: cy.waitForLoading()
 */
Cypress.Commands.add('waitForLoading', (selector = '.loading, .spinner, [data-loading="true"]') => {
  cy.get('body').then($body => {
    if ($body.find(selector).length > 0) {
      cy.get(selector, { timeout: 15000 }).should('not.exist');
    }
  });
});

/**
 * Click element and wait for navigation
 * 
 * @param {string} selector - Element selector
 * @param {string} expectedUrl - Expected URL after navigation
 * 
 * Usage: cy.clickAndWaitForNav('a.home-link', '/home')
 */
Cypress.Commands.add('clickAndWaitForNav', (selector, expectedUrl) => {
  cy.get(selector).click();
  cy.url().should('include', expectedUrl);
});

/**
 * Fill form with data object
 * 
 * @param {object} formData - Object with selector: value pairs
 * 
 * Usage: cy.fillForm({ '#name': 'John', '#email': 'john@example.com' })
 */
Cypress.Commands.add('fillForm', (formData) => {
  
  Object.keys(formData).forEach(selector => {
    cy.get(selector).clear().type(formData[selector]);
  });
  
});

/**
 * Select file for upload
 * 
 * @param {string} selector - File input selector
 * @param {string} fileName - File name in fixtures folder
 * @param {string} mimeType - MIME type of the file
 * 
 * Usage: cy.uploadFile('input[type="file"]', 'test-image.png', 'image/png')
 */
Cypress.Commands.add('uploadFile', (selector, fileName, mimeType = 'application/octet-stream') => {
  
  cy.fixture(fileName, 'base64').then(fileContent => {
    cy.get(selector).attachFile({
      fileContent,
      fileName,
      mimeType,
      encoding: 'base64'
    });
  });
  
});

/**
 * Check if element exists (without failing the test)
 * 
 * @param {string} selector - Element selector
 * 
 * Usage: cy.elementExists('.optional-element').then(exists => { ... })
 */
Cypress.Commands.add('elementExists', (selector) => {
  return cy.get('body').then($body => {
    return $body.find(selector).length > 0;
  });
});

/**
 * Conditional click - Click only if element exists
 * 
 * @param {string} selector - Element selector
 * 
 * Usage: cy.clickIfExists('.close-modal')
 */
Cypress.Commands.add('clickIfExists', (selector) => {
  cy.get('body').then($body => {
    if ($body.find(selector).length > 0) {
      cy.get(selector).click();
    } else {
    }
  });
});

/**
 * Get local storage item
 * 
 * @param {string} key - Local storage key
 * 
 * Usage: cy.getLocalStorage('authToken').then(token => { ... })
 */
Cypress.Commands.add('getLocalStorage', (key) => {
  return cy.window().then(window => {
    return window.localStorage.getItem(key);
  });
});

/**
 * Set local storage item
 * 
 * @param {string} key - Local storage key
 * @param {string} value - Value to set
 * 
 * Usage: cy.setLocalStorage('authToken', 'abc123')
 */
Cypress.Commands.add('setLocalStorage', (key, value) => {
  cy.window().then(window => {
    window.localStorage.setItem(key, value);
  });
});

/**
 * Get session storage item
 * 
 * @param {string} key - Session storage key
 * 
 * Usage: cy.getSessionStorage('tempData').then(data => { ... })
 */
Cypress.Commands.add('getSessionStorage', (key) => {
  return cy.window().then(window => {
    return window.sessionStorage.getItem(key);
  });
});

/**
 * Set session storage item
 * 
 * @param {string} key - Session storage key
 * @param {string} value - Value to set
 * 
 * Usage: cy.setSessionStorage('tempData', 'value')
 */
Cypress.Commands.add('setSessionStorage', (key, value) => {
  cy.window().then(window => {
    window.sessionStorage.setItem(key, value);
  });
});

/**
 * Wait for text to appear in element
 * 
 * @param {string} selector - Element selector
 * @param {string} text - Text to wait for
 * @param {number} timeout - Timeout in milliseconds
 * 
 * Usage: cy.waitForText('.message', 'Success', 5000)
 */
Cypress.Commands.add('waitForText', (selector, text, timeout = 10000) => {
  cy.get(selector, { timeout }).should('contain.text', text);
});

/**
 * Retry command until condition is met
 * 
 * @param {function} commandFn - Function containing the command to retry
 * @param {number} maxAttempts - Maximum number of retry attempts
 * @param {number} delay - Delay between retries in milliseconds
 * 
 * Usage: cy.retryCommand(() => cy.get('.dynamic-element'), 5, 1000)
 */
Cypress.Commands.add('retryCommand', (commandFn, maxAttempts = 3, delay = 1000) => {
  let attempts = 0;
  
  const tryCommand = () => {
    attempts++;
    
    try {
      commandFn();
    } catch (error) {
      if (attempts < maxAttempts) {
        cy.wait(delay);
        tryCommand();
      } else {
        throw error;
      }
    }
  };
  
  tryCommand();
});

/**
 * Take screenshot with custom name and timestamp
 * 
 * @param {string} name - Screenshot name
 * 
 * Usage: cy.screenshotWithTimestamp('login-page')
 */
Cypress.Commands.add('screenshotWithTimestamp', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  cy.screenshot(`${name}_${timestamp}`, { capture: 'fullPage' });
});

/**
 * Log custom message with emoji
 * 
 * @param {string} message - Message to log
 * @param {string} emoji - Emoji to prefix (optional)
 * 
 * Usage: cy.logMessage('Test started', '🚀')
 */
Cypress.Commands.add('logMessage', (message, emoji = 'ℹ️') => {
  cy.task('log', `${emoji} ${message}`);
});

// Log that custom commands are loaded
