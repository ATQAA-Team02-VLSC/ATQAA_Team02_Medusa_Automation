import { test } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutValidationPage } from '../pages/CheckoutValidationPage';

test.beforeEach(async ({page})=>{
 const product=new ProductPage(page);
 await product.openClassic();
 await product.selectSize('M');
 await product.selectColor('White');
 await product.variantId();
 await product.add();
 await product.cartCount(1);
 await new CheckoutValidationPage(page).openFromCart();
});
test('TC08 missing required shipping fields',async ({page})=>{
 await new CheckoutValidationPage(page).submitEmpty();
});
test('TC09 malformed email blocks checkout',async ({page})=>{
 await new CheckoutValidationPage(page).submitMalformedEmail();
});
