// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
Cypress.on('uncaught:exception', (err, runnable) => {
    // Ignore errors related to visibleSocialLogin
    if (err.message.includes('visibleSocialLogin is not defined')) {
        return false; // Prevents Cypress from failing the test
    }
    return true; // Let other errors fail the test
});
Cypress.on('uncaught:exception', (err, runnable) => {
  if (err.message.includes('slick is not a function')) {
    return false; // Prevent test failure
  }
  return true; // Let other errors fail the test
});
Cypress.on('uncaught:exception', (err, runnable) => {
  if (err.message.includes('amplitude is not defined') || err.message.includes('slick is not a function')) {
    return false; // Prevent test failure
  }
  return true;
});