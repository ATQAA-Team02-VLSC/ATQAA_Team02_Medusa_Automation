import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutValidationPage } from '../pages/CheckoutValidationPage';

test.beforeEach(async ({page})=>{
 const product=new ProductPage(page);
 await product.openClassic();
 // Wait for the observed selected-state marker before the next option click.
 await product.selectSize('M');
 await expect(page.getByRole('button', {name:'M', exact:true})).toHaveClass(/\bborder-ui-border-interactive\b/);
 await product.selectColor('White');
 await expect(page.getByRole('button', {name:'White', exact:true})).toHaveClass(/\bborder-ui-border-interactive\b/);
 await product.variantId();
 // Register the response waiter before clicking; preserve the cart UI assertion.
 const [response] = await Promise.all([
   page.waitForResponse(r => r.request().method() === 'POST' &&
     new URL(r.url()).origin === new URL(page.url()).origin &&
     new URL(r.url()).pathname === '/vn/products/classic-t-shirt',
     {timeout: 20000}),
   product.add()
 ]);
 expect(response.ok(), 'Add-to-cart server action HTTP status').toBeTruthy();
 expect(await response.finished(), 'Add-to-cart response completion').toBeNull();
 await product.cartCount(1);
 await new CheckoutValidationPage(page).openFromCart();
});
test('TC08 missing required shipping fields',async ({page})=>{
 await new CheckoutValidationPage(page).submitEmpty();
});
test('TC09 malformed email blocks checkout',async ({page})=>{
 await new CheckoutValidationPage(page).submitMalformedEmail();
});
