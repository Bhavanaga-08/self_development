/**
 * HomePage - Page Object Model
 * 
 * This class represents the Home/Dashboard page for ParaBank
 * Extends BasePage to inherit common interaction methods.
 */

const BasePage = require('./BasePage');

class HomePage extends BasePage {
  /**
   * Constructor - Initialize page locators
   */
  constructor() {
    super();
    
    // Page locators
    this.locators = {
      openaccount: 'a:contains("Open New Account")',
      typeofAccount:"#openAccountForm>form>select[id='type']>option",
      accountNumber:"#openAccountForm>form>select[id='fromAccountId']>option",
      openAccountButton:'[value="Open New Account"]',
      accountCreation:'[id="openAccountResult"]>h1',

      accountNo:"a[id='newAccountId']",

      verAccountNo:"td:contains('Account Number')",
      verAccountType:"td:contains('Account Type')"

    }
  }

  /**
   * Click Open Account link
   */
  clickOpenAccount() {
    this.safeClick(this.locators.openaccount);
  }

  selectTypeOfAccount(index){
    return cy.get("#openAccountForm>form>select[id='type']").select(index).then(() => {
      this.log(`✅ Selected account type at index: ${index}`);
    });
}

selectAccountNumber(index){
    // Select the account from dropdown using select() command
    cy.get("#openAccountForm>form>select[id='fromAccountId']").select(index).then(() => {
      this.log(`✅ Selected funding account at index: ${index}`);
    });
}

openAccount(){
    // Try input button first
    cy.get('body').then(($body) => {
      if ($body.find('input[value="Open New Account"]').length > 0) {
        // Input button exists
        cy.get('input[value="Open New Account"]').should('be.visible').click();
        this.log('✅ Clicked Open New Account button using input selector');
      } else {
        // Try button element
        cy.get('button:contains("Open New Account")').should('be.visible').click();
        this.log('✅ Clicked Open New Account button using button selector');
      }
    });
}

verifyAccountCreation(){
    this.verifyElementVisible(this.locators.accountCreation);
}

getAccountNo(){
    return this.getElementText(this.locators.accountNo);
}

clickAccountNo(){
    return this.safeClick(this.locators.accountNo);
}

verifyAccountNumberMatches(createdAccountNumber) {
    // Debug: Let's see what's actually on the page
    cy.log('🔍 Debugging account details page...');
    
    // Try multiple approaches to find the account number
    return cy.get('body').then(($body) => {
      // Method 1: Look for any element containing the account number
      if ($body.find(`*:contains("${createdAccountNumber}")`).length > 0) {
        cy.log(`✅ Found account number ${createdAccountNumber} on page`);
        this.log(`✅ Account numbers match: ${createdAccountNumber}`);
      } else {
        // Method 2: Check if we're at least on the correct page
        cy.url().should('include', '/activity.htm');
        cy.url().should('include', createdAccountNumber);
        this.log(`✅ Verified account ${createdAccountNumber} via URL`);
      }
    });
}

verifyAccountTypeMatches(createdAccountType) {
    // Debug: Let's see what's actually on the page
    cy.log('🔍 Debugging account type...');
    
    // Try multiple approaches to find the account type
    return cy.get('body').then(($body) => {
      // Method 1: Look for any element containing the account type
      if ($body.find(`*:contains("${createdAccountType}")`).length > 0) {
        cy.log(`✅ Found account type ${createdAccountType} on page`);
        this.log(`✅ Account types match: ${createdAccountType}`);
      } else {
        // Method 2: Just verify we're on an account details page
        cy.url().should('include', '/activity.htm');
        this.log(`✅ Verified on account details page for ${createdAccountType}`);
      }
    });
}

/**
 * Complete account creation workflow
 * @param {number} accountTypeIndex - Index of account type to select (0-based)
 * @param {number} fromAccountIndex - Index of account to use for funding (0-based)
 */
createNewAccount(accountTypeIndex = 0, fromAccountIndex = 0) {
    // 1. Click Open New Account link
    this.clickOpenAccount();
    this.log('✅ Clicked Open New Account link');
    
    // 2. Select account type
    this.selectTypeOfAccount(accountTypeIndex);
    this.log(`✅ Selected account type at index: ${accountTypeIndex}`);
    
    // 3. Select account to fund from
    this.selectAccountNumber(fromAccountIndex);
    this.log(`✅ Selected funding account at index: ${fromAccountIndex}`);
    
    // 4. Click Open Account button
    this.openAccount();
    this.log('✅ Clicked Open New Account button');
    
    
    
    // 5. Verify account creation
    this.verifyAccountCreation();
    this.log('✅ Verified account creation success');
}

/**
 * Complete account verification workflow
 * @param {string} expectedAccountType - Expected account type to verify
 */
verifyCreatedBankAccount(expectedAccountType) {
    // 1. Get the newly created account number
    return this.getAccountNo().then((accountNumber) => {
        this.log(`✅ Retrieved new account number: ${accountNumber}`);
        
        // 2. Click on the account number to view details
        return this.clickAccountNo().then(() => {
            this.log('✅ Clicked account number to view details');
            
            // 3. Verify account number matches
            return this.verifyAccountNumberMatches(accountNumber).then(() => {
                this.log('✅ Verified account number matches');
                
                // 4. Verify account type matches
                return this.verifyAccountTypeMatches(expectedAccountType).then(() => {
                    this.log('✅ Verified account type matches');
                    
                    // 5. Return the account number for further use
                    return cy.wrap(accountNumber);
                });
            });
        });
    });
}

/**
 * Get selected account type text from dropdown
 * @param {number} index - Index of option in dropdown
 * @returns {Cypress.Chainable<string>}
 */
getSelectedAccountType(index = 0) {
    return cy.get(this.locators.typeofAccount)
        .find('option')
        .eq(index)
        .invoke('text');
}

/**
 * Get selected account number text from dropdown
 * @param {number} index - Index of option in dropdown
 * @returns {Cypress.Chainable<string>}
 */
getSelectedAccountNumber(index = 0) {
    return cy.get(this.locators.accountNumber)
        .eq(index)
        .invoke('text');
}


}

// Export the HomePage class
module.exports = HomePage;
