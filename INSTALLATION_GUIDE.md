# 📦 Installation & Setup Guide

## Prerequisites Check

Before installing, ensure you have:

```bash
# Check Node.js version (16.x or higher required)
node --version

# Check npm version (8.x or higher required)
npm --version

# Check Git
git --version
```

If any are missing, install them first:
- **Node.js & npm:** https://nodejs.org/
- **Git:** https://git-scm.com/

---

## Step-by-Step Installation

### Step 1: Navigate to Project Directory

```bash
cd /Users/bhavana/Documents/cypress-pom-framework
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- ✅ `cypress@^13.6.0` - Core testing framework
- ✅ `cypress-xpath@^2.0.1` - XPath selector support
- ✅ `@cypress/grep@^4.0.1` - Test tagging plugin
- ✅ `cypress-mochawesome-reporter@^3.8.0` - HTML reporter
- ✅ `mochawesome@^7.1.3` - Report generation
- ✅ `mochawesome-merge@^4.3.0` - Merge JSON reports
- ✅ `mochawesome-report-generator@^6.2.0` - Generate HTML

**Installation time:** ~2-3 minutes

### Step 3: Verify Cypress Installation

```bash
npx cypress verify
```

Expected output:
```
✔ Verified Cypress! /path/to/cypress/cache/13.6.0/Cypress.app
```

### Step 4: Configure Your Application URL

Edit `cypress.config.js` and update the URLs:

```javascript
env: {
  environment: 'staging',
  staging_url: 'YOUR_STAGING_URL_HERE',      // 👈 Update this
  production_url: 'YOUR_PRODUCTION_URL_HERE', // 👈 Update this
  dev_url: 'YOUR_DEV_URL_HERE'                // 👈 Update this
}
```

### Step 5: Create Required Directories (if not exist)

```bash
mkdir -p cypress/screenshots
mkdir -p cypress/videos
mkdir -p cypress/reports/json
mkdir -p cypress/reports/html
```

### Step 6: Run Your First Test

**Option A: Interactive Mode (Recommended)**
```bash
npm run cypress:open
```
- Cypress Test Runner will open
- Click on any test file to run
- Watch tests execute in real browser

**Option B: Headless Mode**
```bash
npm test
```

---

## Verification Steps

### 1. Check Project Structure

```bash
ls -la
```

You should see:
```
cypress/
cypress.config.js
package.json
node_modules/
README.md
... (other files)
```

### 2. Check Cypress Version

```bash
npx cypress version
```

Expected output:
```
Cypress package version: 13.6.0
Cypress binary version: 13.6.0
Electron version: ...
Bundled Node version: ...
```

### 3. List Available Scripts

```bash
npm run
```

You should see:
```
test
test:chrome
test:firefox
test:edge
test:smoke
test:regression
test:headed
cypress:open
report:merge
report:generate
report:clean
test:full
```

---

## Configuration Customization

### 1. Update Test Data

Edit fixture files in `cypress/fixtures/`:

**users.json:**
```json
{
  "validUser": {
    "username": "your_username@example.com",
    "password": "your_password",
    "fullName": "Your Name"
  }
}
```

**testData.json:**
```json
{
  "urls": {
    "staging": "https://your-staging-url.com",
    "production": "https://your-production-url.com"
  }
}
```

### 2. Adjust Timeouts (if needed)

Edit `cypress.config.js`:

```javascript
defaultCommandTimeout: 10000,  // Increase if your app is slow
pageLoadTimeout: 60000,
requestTimeout: 10000,
responseTimeout: 30000
```

### 3. Configure Test Retries

Edit `cypress.config.js`:

```javascript
retries: {
  runMode: 2,      // Change retry count for CI
  openMode: 0      // Change retry count for interactive mode
}
```

### 4. Video Settings

Edit `cypress.config.js`:

```javascript
video: true,              // Set to false to disable videos
videoCompression: 32,     // Adjust compression (0-51, lower = better quality)
videosFolder: 'cypress/videos'
```

---

## Environment Setup

### Option 1: Using cypress.config.js (Recommended)

Already configured in `cypress.config.js`:

```javascript
env: {
  environment: 'staging',
  staging_url: 'https://staging.example.com',
  production_url: 'https://production.example.com',
  dev_url: 'https://dev.example.com'
}
```

### Option 2: Using cypress.env.json

Create `cypress.env.json` (already created):

```json
{
  "environment": "staging",
  "staging_url": "https://staging.example.com",
  "production_url": "https://production.example.com",
  "dev_url": "https://dev.example.com"
}
```

### Option 3: Command Line Override

```bash
npx cypress run --env environment=production
```

### Option 4: Environment Variables

```bash
export CYPRESS_environment=production
npm test
```

---

## Running Tests

### Basic Commands

```bash
# Run all tests (headless)
npm test

# Open Cypress UI
npm run cypress:open

# Run in specific browser
npm run test:chrome
npm run test:firefox
npm run test:edge

# Run with browser visible
npm run test:headed
```

### Advanced Commands

```bash
# Run specific test file
npx cypress run --spec "cypress/e2e/login.cy.js"

# Run tests with specific tag
npm run test:smoke
npm run test:regression

# Run in specific environment
npx cypress run --env environment=production

# Run with custom browser
npx cypress run --browser chrome --headed

# Generate full report
npm run test:full
```

---

## Troubleshooting Installation

### Issue 1: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue 2: Cypress binary not found

**Solution:**
```bash
# Clear Cypress cache
npx cypress cache clear

# Reinstall Cypress
npm install cypress --save-dev

# Verify installation
npx cypress verify
```

### Issue 3: Permission errors

**Solution:**
```bash
# Fix permissions (macOS/Linux)
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config

# Or run with sudo (not recommended)
sudo npm install
```

### Issue 4: Port already in use

**Solution:**
```bash
# Kill process using the port
lsof -ti:8080 | xargs kill -9

# Or change port in cypress.config.js
```

### Issue 5: Video/Screenshot folders not created

**Solution:**
```bash
# Create directories manually
mkdir -p cypress/screenshots
mkdir -p cypress/videos
mkdir -p cypress/reports/json
mkdir -p cypress/reports/html

# Check permissions
chmod -R 755 cypress/
```

---

## IDE Setup (Optional)

### VS Code Extensions

Install these extensions for better development experience:

1. **Cypress Snippets** - Code snippets for Cypress
2. **ESLint** - JavaScript linting
3. **Prettier** - Code formatting
4. **GitLens** - Git integration

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "javascript.suggest.autoImports": true,
  "files.associations": {
    "*.cy.js": "javascript"
  }
}
```

---

## Post-Installation Checklist

- [ ] Node.js and npm installed
- [ ] Dependencies installed (`npm install`)
- [ ] Cypress verified (`npx cypress verify`)
- [ ] Application URLs configured in `cypress.config.js`
- [ ] Test data updated in fixtures
- [ ] Required directories created
- [ ] First test run successful
- [ ] Reports generated successfully
- [ ] IDE configured (optional)

---

## Next Steps

After successful installation:

1. ✅ Read the [README.md](README.md) for comprehensive documentation
2. ✅ Check [QUICK_START.md](QUICK_START.md) for quick guide
3. ✅ Review [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for structure details
4. ✅ Explore example tests in `cypress/e2e/`
5. ✅ Customize page objects for your application
6. ✅ Update fixtures with your test data
7. ✅ Start writing your own tests!

---

## Getting Help

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting-installation) section above
2. Review [README.md](README.md) troubleshooting section
3. Check [Cypress Documentation](https://docs.cypress.io/)
4. Search [Cypress GitHub Issues](https://github.com/cypress-io/cypress/issues)

---

## Maintenance

### Update Dependencies

```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm update cypress

# Update to latest versions (use with caution)
npm install cypress@latest
```

### Clean Up

```bash
# Clean reports
npm run report:clean

# Clean Cypress cache
npx cypress cache clear

# Clean node_modules
rm -rf node_modules
npm install
```

---

**Installation Complete! You're ready to start testing! 🎉**
