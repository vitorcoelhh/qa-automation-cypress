import LoginPage from '../../support/pages/LoginPage';
import InventoryPage from '../../support/pages/InventoryPage';

describe('Auth | Login', () => {
  let users;

  before(() => {
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  it('should login successfully with valid credentials @smoke @regression', () => {
    LoginPage.login(users.standard.username, users.standard.password);
    InventoryPage.assertLoaded();
  });

  it('should display error message for invalid password @regression', () => {
    LoginPage.login(users.invalid.username, users.invalid.password);
    LoginPage.assertErrorMessage('Username and password do not match');
  });
});
