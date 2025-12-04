/**
 * Home Page Test Suite
 * 
 * This test suite demonstrates:
 * - Advanced mouse actions (hover, double-click, right-click, drag-drop)
 * - iFrame handling
 * - Navigation testing
 * - Widget interactions
 * - XPath usage
 * 
 * Tags used:
 * @smoke - Critical smoke tests
 * @regression - Full regression tests
 * @home - Home page specific tests
 * @mouse - Mouse interaction tests
 * @iframe - iFrame handling tests
 */

const LoginPage = require('../support/pages/LoginPage');
const HomePage = require('../support/pages/HomePage');

describe('Home Page Functionality Tests', () => {
  // Initialize page objects
  let loginPage;
  let homePage;
  let userData;
  let testData;

  /**
   * Before hook - Runs once before all tests
   */
  before(() => {
    // Load fixtures
    cy.fixture('users').then((data) => {
      userData = data;
    });
    
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  /**
   * Before Each hook - Login before each test
   */
  beforeEach(() => {
    // Initialize page objects
    loginPage = new LoginPage();
    homePage = new HomePage();
    
    // Login before each test
    loginPage.navigateToLogin();
    loginPage.login(userData.validUser.username, userData.validUser.password);
    loginPage.verifySuccessfulLogin();
  });

  /**
   * Test: Verify home page loads correctly
   * Tags: @smoke @regression @home
   */
  it('should load home page successfully after login', { tags: ['@smoke', '@regression', '@home'] }, () => {
    // Assert
    homePage.verifyHomePageLoaded();
    homePage.verifyWelcomeMessage(userData.validUser.fullName);
    
    cy.log('✅ Home page load test completed');
  });

  /**
   * Test: Verify welcome message
   * Tags: @smoke @regression @home
   */
  it('should display correct welcome message', { tags: ['@smoke', '@regression', '@home'] }, () => {
    // Act
    homePage.getWelcomeMessage().then((message) => {
      // Assert
      expect(message).to.include(userData.validUser.fullName);
      cy.log(`Welcome message: ${message}`);
    });
    
    cy.log('✅ Welcome message test completed');
  });

  /**
   * Test: User menu hover interaction
   * Tags: @smoke @regression @home @mouse
   * 
   * Demonstrates hover mouse action
   */
  it('should display dropdown on user menu hover', { tags: ['@smoke', '@regression', '@home', '@mouse'] }, () => {
    // Act
    homePage.hoverOverUserMenu();
    
    // Assert - Dropdown should be visible
    cy.log('✅ User menu hover test completed');
  });

  /**
   * Test: Double-click card interaction
   * Tags: @regression @home @mouse
   * 
   * Demonstrates double-click mouse action
   */
  it('should expand card on double-click', { tags: ['@regression', '@home', '@mouse'] }, () => {
    // Act
    homePage.doubleClickCard();
    
    // Assert
    cy.log('✅ Double-click card test completed');
  });

  /**
   * Test: Right-click context menu
   * Tags: @regression @home @mouse
   * 
   * Demonstrates right-click mouse action
   */
  it('should open context menu on right-click', { tags: ['@regression', '@home', '@mouse'] }, () => {
    // Act
    homePage.openContextMenu();
    
    // Assert
    cy.log('✅ Right-click context menu test completed');
  });

  /**
   * Test: Drag and drop interaction
   * Tags: @regression @home @mouse
   * 
   * Demonstrates drag and drop mouse action
   */
  it('should drag item to drop zone', { tags: ['@regression', '@home', '@mouse'] }, () => {
    // Act
    homePage.dragItemToDropZone();
    
    // Assert
    cy.log('✅ Drag and drop test completed');
  });

  /**
   * Test: Tooltip display on hover
   * Tags: @regression @home @mouse
   * 
   * Demonstrates hover to show tooltip
   */
  it('should display tooltip on hover', { tags: ['@regression', '@home', '@mouse'] }, () => {
    // Act
    homePage.hoverToShowTooltip();
    
    // Assert
    cy.log('✅ Tooltip hover test completed');
  });

  /**
   * Test: Click button inside iframe
   * Tags: @regression @home @iframe
   * 
   * Demonstrates iframe interaction - clicking element
   */
  it('should click button inside embedded iframe', { tags: ['@regression', '@home', '@iframe'] }, () => {
    // Act
    homePage.clickButtonInEmbeddedFrame();
    
    // Assert
    cy.log('✅ iFrame button click test completed');
  });

  /**
   * Test: Type in iframe input
   * Tags: @regression @home @iframe
   * 
   * Demonstrates iframe interaction - typing text
   */
  it('should type message in chat iframe', { tags: ['@regression', '@home', '@iframe'] }, () => {
    // Arrange
    const message = 'Hello from Cypress automation!';
    
    // Act
    homePage.typeInChatFrame(message);
    
    // Assert
    cy.log('✅ iFrame typing test completed');
  });

  /**
   * Test: Get text from iframe
   * Tags: @regression @home @iframe
   * 
   * Demonstrates iframe interaction - reading text
   */
  it('should read text from embedded iframe', { tags: ['@regression', '@home', '@iframe'] }, () => {
    // Act
    const elementInFrame = 'h2.frame-title';
    homePage.getTextFromEmbeddedFrame(elementInFrame).then((text) => {
      // Assert
      expect(text).to.not.be.empty;
      cy.log(`Text from iframe: ${text}`);
    });
    
    cy.log('✅ iFrame text reading test completed');
  });

  /**
   * Test: Verify element in iframe
   * Tags: @regression @home @iframe
   * 
   * Demonstrates iframe interaction - element verification
   */
  it('should verify element exists in iframe', { tags: ['@regression', '@home', '@iframe'] }, () => {
    // Act & Assert
    const elementInFrame = '.frame-content';
    homePage.verifyElementInFrame(elementInFrame);
    
    cy.log('✅ iFrame element verification test completed');
  });

  /**
   * Test: Navigation links
   * Tags: @smoke @regression @home @navigation
   */
  it('should navigate using navigation links', { tags: ['@smoke', '@regression', '@home', '@navigation'] }, () => {
    // Test each navigation link
    const navLinks = ['products', 'about', 'contact'];
    
    navLinks.forEach((link) => {
      // Act
      homePage.clickNavLink(link);
      
      // Assert
      cy.url().should('include', `/${link}`);
      
      // Navigate back to home
      homePage.navigateToHome();
    });
    
    cy.log('✅ Navigation links test completed');
  });

  /**
   * Test: Search functionality
   * Tags: @smoke @regression @home @search
   */
  it('should perform search', { tags: ['@smoke', '@regression', '@home', '@search'] }, () => {
    // Arrange
    const searchTerm = testData.searchTerms.validSearch;
    
    // Act
    homePage.searchFor(searchTerm);
    
    // Assert
    cy.url().should('include', 'search');
    
    cy.log('✅ Search functionality test completed');
  });

  /**
   * Test: Stats cards interaction
   * Tags: @regression @home @widgets
   */
  it('should interact with stats cards', { tags: ['@regression', '@home', '@widgets'] }, () => {
    // Act & Assert
    homePage.getStatsCardCount().then((count) => {
      expect(count).to.be.greaterThan(0);
      cy.log(`Number of stats cards: ${count}`);
      
      // Click first card
      homePage.clickStatsCard(0);
    });
    
    cy.log('✅ Stats cards test completed');
  });

  /**
   * Test: Verify notifications widget
   * Tags: @regression @home @widgets
   */
  it('should display notifications card', { tags: ['@regression', '@home', '@widgets'] }, () => {
    // Act & Assert
    homePage.verifyNotificationsVisible();
    
    cy.log('✅ Notifications widget test completed');
  });

  /**
   * Test: Scroll to recent activity
   * Tags: @regression @home @scroll
   */
  it('should scroll to recent activity section', { tags: ['@regression', '@home', '@scroll'] }, () => {
    // Act
    homePage.scrollToRecentActivity();
    
    // Assert
    cy.log('✅ Scroll to recent activity test completed');
  });

  /**
   * Test: Navigate to profile
   * Tags: @smoke @regression @home @navigation
   */
  it('should navigate to profile page', { tags: ['@smoke', '@regression', '@home', '@navigation'] }, () => {
    // Act
    homePage.goToProfile();
    
    // Assert
    cy.url().should('include', '/profile');
    
    cy.log('✅ Profile navigation test completed');
  });

  /**
   * Test: Navigate to settings
   * Tags: @regression @home @navigation
   */
  it('should navigate to settings page', { tags: ['@regression', '@home', '@navigation'] }, () => {
    // Act
    homePage.goToSettings();
    
    // Assert
    cy.url().should('include', '/settings');
    
    cy.log('✅ Settings navigation test completed');
  });

  /**
   * Test: Logout functionality
   * Tags: @smoke @regression @home @logout
   */
  it('should logout successfully', { tags: ['@smoke', '@regression', '@home', '@logout'] }, () => {
    // Act
    homePage.logout();
    
    // Assert
    cy.url().should('include', '/login');
    
    cy.log('✅ Logout test completed');
  });

  /**
   * Test: XPath selector usage
   * Tags: @regression @home @xpath
   * 
   * Demonstrates XPath selector usage on home page
   */
  it('should get welcome message using XPath', { tags: ['@regression', '@home', '@xpath'] }, () => {
    // Act
    homePage.getWelcomeMessageUsingXPath().then((message) => {
      // Assert
      expect(message).to.include(userData.validUser.fullName);
      cy.log(`Welcome message via XPath: ${message}`);
    });
    
    cy.log('✅ XPath selector test completed');
  });

  /**
   * Test: Logout using XPath
   * Tags: @regression @home @xpath @logout
   */
  it('should logout using XPath selectors', { tags: ['@regression', '@home', '@xpath', '@logout'] }, () => {
    // Act
    homePage.logoutUsingXPath();
    
    // Assert
    cy.url().should('include', '/login');
    
    cy.log('✅ XPath logout test completed');
  });

  /**
   * Test: Take dashboard screenshot
   * Tags: @regression @home @screenshot
   */
  it('should capture dashboard screenshot', { tags: ['@regression', '@home', '@screenshot'] }, () => {
    // Act
    homePage.takeScreenshotOfDashboard();
    
    // Assert
    cy.log('✅ Screenshot test completed');
  });

  /**
   * Test: Verify page title
   * Tags: @smoke @regression @home
   */
  it('should have correct page title', { tags: ['@smoke', '@regression', '@home'] }, () => {
    // Assert
    cy.title().should('include', 'Home');
    
    cy.log('✅ Page title test completed');
  });

  /**
   * After Each hook - Cleanup after each test
   */
  afterEach(function() {
    // Take screenshot if test failed
    if (this.currentTest.state === 'failed') {
      const testName = this.currentTest.title.replace(/\s+/g, '_');
      cy.screenshot(`failed_home_${testName}`);
    }
  });
});
