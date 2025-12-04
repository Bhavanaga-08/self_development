/**
 * ParaBank Registration & Login Test Suite
 * 
 * This test suite demonstrates:
 * - ParaBank user registration
 * - Dynamic username generation
 * - Login functionality after registration
 * - Page Object Model usage
 * - Fixture data usage
 * - Test tagging with @cypress/grep
 * 
 * Tags used:
 * @smoke - Critical smoke tests
 * @regression - Full regression tests
 * @registration - Registration-specific tests
 * @login - Login-specific tests
 */

const LoginPage = require('../support/pages/LoginPage');
const HomePage = require('../support/pages/HomePage');

describe('ParaBank Registration & Login Tests', () => {
  // Initialize page objects
  let loginPage;
  let homePage;
  let userData;
  

  /**
   * Before hook - Runs once before all tests in this suite
   */
  before(() => {
    // Load fixture data
    cy.fixture('users').then((users) => {
      userData = users;
    });
  });

    

  /**
   * BeforeEach hook - Initialize page objects
   */
  beforeEach(() => {
    // Initialize page objects
    loginPage = new LoginPage();
    homePage = new HomePage();
  });

  /**
   * Before hook - Complete flow: navigate → verify → register → logout → login
   */
  before(() => {
    // Initialize page object first
    loginPage = new LoginPage();
    
    // Create a registered user for all tests to use
    cy.fixture('users').then((users) => {
      // Generate unique user data
      const user = {
        ...users.newUser,
        username: loginPage.generateUniqueUsername(users.newUser.username)
      };
      
      // 1. Navigate to URL and verify page loaded
      loginPage.navigateToRegistration();
      loginPage.verifyRegistrationPageLoaded();
      cy.log('✅ Navigated to registration page and verified it loaded');
      
      // 2. Register the user
      loginPage.registerUser(user);
      loginPage.verifySuccessfulRegistration();
      cy.log(`✅ Registered user: ${user.username}`);
      
      // 3. Logout of the application
      loginPage.logout();
      cy.log('✅ Logged out from application');
      
      // 4. Login again with proper username and password
      loginPage.login(user.username, user.password);
      
      // 5. Verify Accounts Overview page is displayed
      loginPage.verifyAccountsOverviewPage();
      cy.log('✅ Accounts Overview page is displayed after login');
      
      cy.log(`✅ Logged in again with username: ${user.username}`);
      
      // Store registered user for all tests
      cy.wrap(user).as('registeredUser');
      
      cy.log('✅ Complete before hook flow completed successfully');
    });
  });

  /**
   * Test: Verify complete account creation workflow
   * Tags: @smoke @regression @account
   */
  it('should create new account and verify details', { tags: ['@smoke', '@regression', '@account'] }, () => {
      
      // 1. Create a new SAVINGS account (this includes clicking Open New Account)
      homePage.createNewAccount(1, 0); // Create SAVINGS account from first account
      cy.log('✅ Created new SAVINGS account');
      
      // 2. Verify the created bank account details (this includes all verification steps)
      const accountType = 'SAVINGS';
      homePage.verifyCreatedBankAccount(accountType).then((newAccountNumber) => {
        cy.log(`✅ Successfully verified bank account: ${newAccountNumber}`);
        
        // 3. Additional verification - confirm account number is not empty
        expect(newAccountNumber).to.not.be.empty;
        expect(newAccountNumber).to.match(/\d+/); // Should contain numbers
        
        cy.log('✅ Account creation and verification workflow completed successfully');
      });
    });
  });


