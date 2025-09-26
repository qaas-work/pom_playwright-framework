// tests/demo-todo-app.spec.js

// 1. MODULE IMPORTS (CommonJS Syntax)
// Use require() to import the test runner functions
const { test, expect } = require('@playwright/test');

// Use require() to import the Page Object Class created earlier
// NOTE: We are using the corrected path and filename:
const { PlaywrightDevPage } = require('../pages/playwright-dev-page.js');

// -------------------------------------------------------------------------
// TEST CASE 1: Verify Table of Contents on 'Getting Started' page
// -------------------------------------------------------------------------
test('getting started should contain table of contents', async ({ page }) => {
  
  // A. INITIALIZATION: Create an instance of the Page Object
  const playwrightDev = new PlaywrightDevPage(page);
  
  // B. TEST STEPS: Use the high-level action methods from the Page Object
  await playwrightDev.goto();
  await playwrightDev.getStarted(); // Clicks 'Get Started'
  
  // C. ASSERTION: Check the text content of the table of contents list (tocList)
  // **FIXED ASSERTION** to match the current content on playwright.dev
  await expect(playwrightDev.tocList).toHaveText([
    `How to install Playwright`,
    `What's installed`, // FIX: Changed 'Installed' to 'installed'
    `How to run the example test`,
    `How to open the HTML test report`,
    `Write tests using web-first assertions, fixtures and locators`, // FIX: Changed text/hyphenation
    `Run single or multiple tests; headed mode`, // FIX: Changed text/semicolon
    `Generate tests with Codegen`,
    `View a trace of your tests` // FIX: Changed 'See' to 'View'
  ]);
});

// -------------------------------------------------------------------------
// TEST CASE 2: Verify Page Object Model article content
// -------------------------------------------------------------------------
test('should show Page Object Model article', async ({ page }) => {
  
  // A. INITIALIZATION: Create an instance of the Page Object
  const playwrightDev = new PlaywrightDevPage(page);
  
  // B. TEST STEPS: Use the sequential action methods from the Page Object
  await playwrightDev.goto();
  await playwrightDev.pageObjectModel(); // Navigates to POM article
  
  // C. ASSERTION: Check that the main article element contains the key phrase
  await expect(page.locator('article')).toContainText('Page Object Model is a common pattern');
});