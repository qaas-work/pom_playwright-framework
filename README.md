# 🤖 Playwright CommonJS POM Framework

This repository contains an example of a Playwright end-to-end testing framework built using **JavaScript** and the **CommonJS** module system (`require()` and `exports`).

It demonstrates the **Page Object Model (POM)** pattern for organizing locators and actions, making tests readable and maintainable.

## 🚀 Getting Started

Follow these steps to set up and run the tests on your local machine.

### 1. Prerequisites

You need [Node.js](https://nodejs.org/) (version 16 or higher) installed on your machine.

### 2. Installation

1.  **Navigate** to the root directory (`playwright-akhil`) in your terminal.
2.  **Install** all necessary dependencies (Playwright, typings, etc.):

    ```bash
    npm install
    ```

3.  **Install Playwright Browsers:**

    ```bash
    npx playwright install
    ```

***

## ⚙️ Framework Structure

| Folder/File | Purpose |
| :--- | :--- |
| **`pages/`** | Stores the **Page Object Model (POM)** classes (e.g., `playwright-dev-page.js`). These files contain all element locators and low-level action methods. |
| **`tests/`** | Stores the actual **test scripts** (e.g., `demo-todo-app.spec.js`). These files import the Page Objects and define the high-level test logic and assertions. |
| `playwright.config.js` | The configuration file for the Playwright Test Runner. |
| `jsconfig.json` | Configuration for your code editor (like VS Code) to improve JavaScript autocompletion and type checking in a Node.js/CommonJS environment. |

***

## ▶️ How to Run Tests

All commands must be run from the project root directory (`playwright-akhil`).

### Run All Tests

Executes all tests defined in the `tests/` directory across the configured browsers (Chromium, Firefox, WebKit):

```bash
npx playwright test