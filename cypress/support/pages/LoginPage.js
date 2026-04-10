class LoginPage {
  visit() {
    cy.visit('/');
  }

  fillUsername(username) {
    cy.getByDataTest('username').clear().type(username);
  }

  fillPassword(password) {
    cy.getByDataTest('password').clear().type(password, { log: false });
  }

  submit() {
    cy.getByDataTest('login-button').click();
  }

  login(username, password) {
    this.visit();
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
  }

  assertErrorMessage(message) {
    cy.getByDataTest('error').should('be.visible').and('contain', message);
  }
}

export default new LoginPage();
