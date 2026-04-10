import InventoryPage from '../../support/pages/InventoryPage';

describe('Cart | Inventory actions', () => {
  const backpackId = 'sauce-labs-backpack';
  const backpackName = 'Sauce Labs Backpack';

  beforeEach(() => {
    cy.login();
    InventoryPage.assertLoaded();
  });

  it('should add a product to the cart @smoke @regression', () => {
    InventoryPage.addProductToCart(backpackId);
    InventoryPage.assertCartBadge(1);
    InventoryPage.openCart();
    InventoryPage.assertProductInCart(backpackName);
  });

  it('should remove a product from the cart @regression', () => {
    InventoryPage.addProductToCart(backpackId);
    InventoryPage.assertCartBadge(1);
    InventoryPage.removeProductFromCart(backpackId);
    InventoryPage.assertEmptyCart();
  });
});
