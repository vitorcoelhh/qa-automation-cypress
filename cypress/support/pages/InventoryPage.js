class InventoryPage {
  assertLoaded() {
    cy.url().should('include', '/inventory.html');
    cy.contains('Products').should('be.visible');
  }

  addProductToCart(productId) {
    cy.getByDataTest(`add-to-cart-${productId}`).click();
  }

  removeProductFromCart(productId) {
    cy.getByDataTest(`remove-${productId}`).click();
  }

  assertCartBadge(quantity) {
    cy.get('.shopping_cart_badge').should('be.visible').and('have.text', String(quantity));
  }

  assertEmptyCart() {
    cy.get('.shopping_cart_badge').should('not.exist');
  }

  openCart() {
    cy.get('.shopping_cart_link').click();
  }

  assertProductInCart(productName) {
    cy.contains('.inventory_item_name', productName).should('be.visible');
  }
}

export default new InventoryPage();
