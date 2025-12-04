// cypress.config.js
const { defineConfig } = require('cypress');

// Import grep plugin if available
let grepPlugin;
try {
  grepPlugin = require('@cypress/grep');
} catch (e) {
  // Plugin not installed, will skip grep configuration
}

module.exports = defineConfig({
  // --- Global Configuration (Root) ---
  watchForFileChanges: false,
  
  // Video configuration
  video: true,
  screenshotOnRunFailure: true,
  screenshotsFolder: 'cypress/screenshots',
  videosFolder: 'cypress/videos',
  // Clean up old screenshots/videos before each run for fresh captures
  trashAssetsBeforeRuns: true,
  
  // Session continuity configuration
  sessionTimeout: 1800000,  // 30 minutes
  experimentalSourceRewriting: true, 
  
  // Timeouts
  defaultCommandTimeout: 10000,
  pageLoadTimeout: 60000,
  
  // Test Retries
  retries: {
    runMode: 2,      // Retry failed tests 2 times in CI/headless mode
    openMode: 0      // No retries in interactive mode
  },
  
  // Reporter configuration for Mochawesome
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    charts: true,
    reportPageTitle: 'Cypress E2E Test Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    videoOnFailOnly: false, // Ensure videos for passed tests are included
    overwrite: false,
    html: true,
    json: true,
    jsonDir: 'cypress/reports/.jsons'
  },
  
  // Environment variables (Set defaults here)
  env: {
    environment: 'staging',
    staging_url: 'https://parabank.parasoft.com/parabank/register.htm', // ParaBank application
    production_url: 'https://production.example.com',
    default_timeout: 10000,
    grepFilterSpecs: true, // Enables spec file filtering by tag
    grepOmitFiltered: true
  },
  
  // --- E2E Specific Configuration ---
  e2e: {
    // Base URL - Set directly here
    baseUrl: 'https://parabank.parasoft.com/parabank/',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    
    // Test isolation configuration
    testIsolation: false,
    
    // Global setup and hooks
    setupNodeEvents(on, config) {
      // Import and configure grep plugin if available
      if (grepPlugin) {
        grepPlugin(config);
      }
      
      // 1. Register Mochawesome reporter plugin
      require('cypress-mochawesome-reporter/plugin')(on);
      
      // 2. Register log task for BasePage logging
      on('task', {
        log(message) {
          console.log(message);
          return null;
        }
      });
      
      // 3. Browser Launch Arguments (Critical for CI)
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome' || browser.name === 'edge') {
          launchOptions.args.push('--disable-gpu');
          launchOptions.args.push('--no-sandbox');
          launchOptions.args.push('--disable-dev-shm-usage');
          launchOptions.args.push('--window-size=1920,1080');
        }
        return launchOptions;
      });
      
      return config;
    }
  }
});