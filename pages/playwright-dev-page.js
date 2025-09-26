// pages/PlaywrightDevPage.js (or playwright-dev-page.js)

// ----------------------------------------------------------------------
// 1. MODULE IMPORTS (The SETUP)
// ----------------------------------------------------------------------

// Use require() for the playwright package (CommonJS Syntax)
// This imports the necessary components (like 'expect') from the Playwright test runner.
const { expect } = require('@playwright/test'); 

// The name is a convention for Playwright objects, often omitted for simplicity
// This line is commented out because we only need 'expect' for assertions in this file.
// We don't need to explicitly import 'Locator' or 'Page' because they are used as types, 
// not functions we call directly here.
// const { Locator, Page } = require('@playwright/test'); 

// ----------------------------------------------------------------------
// 2. CLASS DEFINITION AND EXPORT
// ----------------------------------------------------------------------

// Use exports.ClassName to expose the class using CommonJS
// This makes the PlaywrightDevPage class available to be 'require()'d by our test files.
exports.PlaywrightDevPage = class PlaywrightDevPage {
  
  /**
   * @param {import('@playwright/test').Page} page
   * JSDoc is used to provide type hints instead of TypeScript
   * This multi-line comment helps editors like VS Code understand that 'page' is a 
   * Playwright Page object, enabling auto-completion and error checking in JavaScript.
   */
  constructor(page) {
    // 3. PAGE FIXTURE AND LOCATOR DEFINITIONS
    
    // Assigns the 'page' fixture passed from the test to a property of the class.
    // All methods in this class will use this property to interact with the browser.
    this.page = page; 
    
    // Locators defined using the page fixture
    // Locators are the 'what' of the test—they define *where* to click or type.
    // They are defined in the constructor so they are immediately available when the 
    // Page Object is created.
    this.getStartedLink = page.locator('a', { hasText: 'Get started' });
    this.gettingStartedHeader = page.locator('h1', { hasText: 'Installation' });
    this.pomLink = page.locator('li', {
      hasText: 'Guides',
    }).locator('a', {
      hasText: 'Page Object Model',
    });
    this.tocList = page.locator('article div.markdown ul > li > a');
  }

  // ----------------------------------------------------------------------
  // 4. ACTION METHODS (The 'HOW')
  // ----------------------------------------------------------------------
  
  // Method to navigate to the base URL
  async goto() {
    await this.page.goto('https://playwright.dev');
  }

  // Method to perform the "Get Started" action and verify the result
  async getStarted() {
    await this.getStartedLink.first().click();
    
    // Use expect from the imported Playwright module
    // It's good practice to include simple, immediate assertions within the 
    // Page Object method (e.g., did the click navigate to the correct header?).
    await expect(this.gettingStartedHeader).toBeVisible();
  }

  // Method to perform a sequence of actions leading to the POM article
  async pageObjectModel() {
    // Reuses the simpler 'getStarted' method to keep the code clean (composition)
    await this.getStarted(); 
    await this.pomLink.click();
  }
}