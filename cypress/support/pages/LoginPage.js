/**
 * LoginPage - Page Object Model
 * 
 * This class represents the Login page and contains all locators and methods
 * specific to login functionality.
 * 
 * Extends BasePage to inherit common interaction methods.
 */

const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  /**
   * Constructor - Initialize page locators
   */
  constructor() {
    super();
    
    // Page locators - Using different selector strategies for demonstration
    this.locators = {
      // CSS Selectors
      firstName: "[id='customer.firstName']",
      lastName: "[id='customer.lastName']",
      addressStreet: '[id="customer.address.street"]',
      addressCity: '[id="customer.address.city"]',
      addressState: '[id="customer.address.state"]',
      addressZipCode: '[id="customer.address.zipCode"]',
      phoneNumber: '[id="customer.phoneNumber"]',
      ssnNumber: '[id="customer.ssn"]',
      userName: '[name="customer.username"]',
      password: '[name="customer.password"]',
      confirmPassword: '[name="repeatedPassword"]',

      welcomeText:"#rightPanel>h1",

      //Logout locators
      logoutButton:'a:contains("Log Out")',
      
      // Login locators
      loginUsername: '[name="username"]',
      loginPassword: '[name="password"]',
      loginButton: '[value="Log In"]',

      //Logback locators
      
      // Accounts Overview locators
      accountsOverviewTitle: 'h1.title'
      
    };
  }

  /**
   * Navigate to registration page
   */
  navigateToRegistration() {
    this.visit('/register.htm');
    this.waitForPageLoad();
  }

  /**
   * Enter first name
   * @param {string} firstName - First name to enter
   */
  enterFirstName(firstName) {
    this.smartFill(this.locators.firstName, firstName, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter last name
   * @param {string} lastName - Last name to enter
   */
  enterLastName(lastName) {
    this.smartFill(this.locators.lastName, lastName, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter address street
   * @param {string} street - Street address to enter
   */
  enterAddressStreet(street) {
    this.smartFill(this.locators.addressStreet, street, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter address city
   * @param {string} city - City to enter
   */
  enterAddressCity(city) {
    this.smartFill(this.locators.addressCity, city, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter address state
   * @param {string} state - State to enter
   */
  enterAddressState(state) {
    this.smartFill(this.locators.addressState, state, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter address zip code
   * @param {string} zipCode - Zip code to enter
   */
  enterAddressZipCode(zipCode) {
    this.smartFill(this.locators.addressZipCode, zipCode, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter phone number
   * @param {string} phone - Phone number to enter
   */
  enterPhoneNumber(phone) {
    this.smartFill(this.locators.phoneNumber, phone, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter SSN
   * @param {string} ssn - SSN to enter
   */
  enterSSN(ssn) {
    this.smartFill(this.locators.ssnNumber, ssn, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter username for registration
   * @param {string} username - Username to enter
   */
  enterUsername(username) {
    this.smartFill(this.locators.userName, username, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter password for registration
   * @param {string} password - Password to enter
   */
  enterPassword(password) {
    this.smartFill(this.locators.password, password, {
      clear: true,
      verify: false  // Don't verify password for security
    });
  }

  /**
   * Click register button
   */
  clickRegisterButton() {
    // Using XPath for register button since it's not in locators
    this.safeClick('[value="Register"]');
  }

  /**
   * Complete registration form
   * @param {Object} userData - User registration data
   */
  completeRegistration(userData) {
    // Personal information
    this.enterFirstName(userData.firstName);
    this.enterLastName(userData.lastName);
    
    // Address information
    this.enterAddressStreet(userData.addressStreet);
    this.enterAddressCity(userData.addressCity);
    this.enterAddressState(userData.addressState);
    this.enterAddressZipCode(userData.addressZipCode);
    
    // Contact information
    this.enterPhoneNumber(userData.phoneNumber);
    this.enterSSN(userData.ssnNumber);
    
    // Account information
    this.enterUsername(userData.username);
    this.enterPassword(userData.password);
    // Enter confirm password directly
    this.smartFill(this.locators.confirmPassword, userData.confirmPassword || userData.password, {
      clear: true,
      verify: false
    });
  }

  /**
   * Generate unique username with timestamp
   * @param {string} baseUsername - Base username template
   * @returns {string} Unique username
   */
  generateUniqueUsername(baseUsername) {
    const timestamp = Date.now();
    return baseUsername.replace('{timestamp}', timestamp);
  }

  /**
   * Register new user with dynamic username
   * @param {Object} userData - User registration data
   */
  registerUser(userData) {
    // Generate unique username
    const uniqueUserData = {
      ...userData,
      username: this.generateUniqueUsername(userData.username)
    };
    
    this.navigateToRegistration();
    this.completeRegistration(uniqueUserData);
    this.clickRegisterButton();
  }


  /**
   * Verify successful registration
   */
  verifySuccessfulRegistration() {
    // Verify welcome message is displayed (indicates successful registration)
    this.verifyElementVisible(this.locators.welcomeText);
  }

  /**
   * Get welcome text
   * @returns {Cypress.Chainable<string>}
   */
  getWelcomeText() {
    return this.getElementText(this.locators.welcomeText);
  }

  /**
   * Verify welcome message contains username
   * @param {string} username - Username to verify in welcome message
   */
  verifyWelcomeMessage(username) {
    this.getWelcomeText().then((welcomeText) => {
      expect(welcomeText).to.include(username);
    });
  }

  /**
   * Navigate to login page
   */
  navigateToLogin() {
    this.visit('/index.htm');
    this.waitForPageLoad();
  }

  /**
   * Enter login username
   * @param {string} username - Username to enter
   */
  enterLoginUsername(username) {
    this.smartFill(this.locators.loginUsername, username, {
      clear: true,
      verify: true
    });
  }

  /**
   * Enter login password
   * @param {string} password - Password to enter
   */
  enterLoginPassword(password) {
    this.smartFill(this.locators.loginPassword, password, {
      clear: true,
      verify: false
    });
  }

  /**
   * Click login button
   */
  clickLoginButton() {
    this.safeClick(this.locators.loginButton);
  }

  /**
   * Perform login with username and password
   * @param {string} username - Username for login
   * @param {string} password - Password for login
   */
  login(username, password) {
    this.enterLoginUsername(username);
    this.enterLoginPassword(password);
    this.clickLoginButton();
  }

  /**
   * Click logout button
   */
  logout() {
    // Wait for logout button to be available and click it
    cy.get(this.locators.logoutButton, { timeout: 5000 }).should('be.visible').click();
    this.log('✅ Successfully clicked logout button');
  }

  /**
   * Verify Accounts Overview page is displayed
   */
  verifyAccountsOverviewPage() {
    this.verifyElementVisible(this.locators.accountsOverviewTitle);
    this.verifyElementText(this.locators.accountsOverviewTitle, 'Accounts Overview');
  }

  /**
   * Verify registration page loaded
   */
  verifyRegistrationPageLoaded() {
    this.verifyUrlContains('/register.htm');
    this.verifyElementVisible(this.locators.firstName);
    this.verifyElementVisible(this.locators.lastName);
    this.verifyElementVisible(this.locators.userName);
    this.verifyElementVisible(this.locators.password);
  }
}



// Export the LoginPage class
module.exports = LoginPage;
