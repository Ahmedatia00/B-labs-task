class Searchandbuy {
    elements = {
    SearchBox    : () => cy.get('#search'),
    productContainer: () => cy.get('#product_view_0 > .listingWrapperSection'),    
    addToCartButton: () => cy.get('#product-addtocart-button'),
    goToCartButton: () => cy.get('[type="button"]').contains('Go to cart'),
    closeSideSheetButton: () => cy.get('[id="webklipper-publisher-widget-container-notification-frame"]', { timeout: 15000 }),
    goToCartPageButton: () =>   cy.get('.modal-inner-wrap', { timeout: 10000 })
    };

    visitHomeUrl(){ 
        cy.visit('/',);
     }
    clickOnSearchBox(){
    this.elements.SearchBox()   
      .should("be.visible")
      .click();
  }
     InsertSearchText(text){
    this.elements.SearchBox()
      .should("be.visible")
      .type(text).type('{enter}');
  }
    closeSideSheetButton(){
   this.elements.closeSideSheetButton().then($iframe => {
  const $body = $iframe.contents().find('body');
  cy.wrap($body)
    .should('not.be.empty')
    .find('#webklipper-publisher-widget-container-notification-close-div', { timeout: 10000 })
    .should('be.visible')
    .click();
});   
  }
    clickOnFirstSelection(){
    this.elements.productContainer()
      .should("be.visible")
      .click();
  }
    clickOnAddToCartButton(){
    this.elements.addToCartButton()
      .should("be.visible")
      .click();
  }
    clickOnGoToCartButton(){
        cy.wait(5000); // Wait for the modal to appear
    this.elements.goToCartPageButton().should('be.visible').find('.go-to-cart-btn').should('be.visible').contains('Go to cart').click({ force: true });
  }
  assertUrlContains(text) {
    cy.url().should('include', text);
  } 
}
const SearchAndBuy = new Searchandbuy();
export default SearchAndBuy;