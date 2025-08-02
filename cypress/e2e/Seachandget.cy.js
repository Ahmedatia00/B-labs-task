import SearchAndBuy from "../pages/homePage.js";

describe('Search and buy ', () => {
  it('Search for iphone 16 and add it to cart ', () => {
    SearchAndBuy.visitHomeUrl();
    SearchAndBuy.clickOnSearchBox();    
    SearchAndBuy.InsertSearchText('Iphone 16');
    SearchAndBuy.closeSideSheetButton()
    SearchAndBuy.clickOnFirstSelection();
    SearchAndBuy.clickOnAddToCartButton();
    SearchAndBuy.clickOnGoToCartButton();
    SearchAndBuy.assertUrlContains('cart');
    
  })
})