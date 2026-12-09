import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutValidationPage } from '../pages/CheckoutValidationPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('TC07 Classic T-Shirt guest checkout', async ({page}) => {
 test.setTimeout(120000);
 const product = new ProductPage(page);
 await product.openClassic();
 await product.selectSize('M');
 await product.selectColor('White');
 await product.variantId();
 await product.price();
 await product.add();
 await product.cartCount(1);
 await new CheckoutValidationPage(page).openFromCart();
 const email = 'team02-lab03-'+Date.now()+'@example.invalid';
 const checkout = new CheckoutPage(page);
 await checkout.shipping(email);
 await checkout.review();
 await expect(page.getByText('Classic T-Shirt',{exact:true}).first()).toBeVisible();
 await expect(page.getByText(/Variant: M \/ White/).first()).toBeVisible();
 await expect(page.getByText(email,{exact:true}).first()).toBeVisible();
 await expect(page.getByText('Manual Payment',{exact:true}).filter({visible:true}).first()).toBeVisible();
 await expect(page.getByText(/530,000/).first()).toBeVisible();
 await expect(page.getByRole('button',{name:'Place order',exact:true})).toBeEnabled();
});
