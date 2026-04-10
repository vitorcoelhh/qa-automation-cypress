Cypress.Commands.add('login', (username = Cypress.env('standardUser'), password = Cypress.env('password')) => {
  cy.visit('/');
  cy.getByDataTest('username').clear().type(username);
  cy.getByDataTest('password').clear().type(password, { log: false });
  cy.getByDataTest('login-button').click();
});

Cypress.Commands.add('getByDataTest', (value) => {
  return cy.get(`[data-test="${value}"]`);
});
