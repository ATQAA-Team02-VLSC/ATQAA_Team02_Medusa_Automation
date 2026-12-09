import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
test('Guest checkout reaches review without placing order',async ({page})=>{
 const url=process.env.STOREFRONT_URL;
 test.skip(!url,'Storefront URL required');
 await page.goto(new URL(url!.replace(/\/$/,'')+'/store').href);
 await page.getByRole('link',{name:/Sweat Shirt/i}).first().click();
 await page.getByRole('button',{name:'Add to cart',exact:true}).click();
 await expect(page.getByRole('link',{name:/Cart \(1\)/i})).toBeVisible({timeout:30000});
 await page.getByRole('link',{name:/Cart \(1\)/i}).click();
 await new CartPage(page).verifyAndCheckout();
 const checkout=new CheckoutPage(page);
 await checkout.shipping('team02-'+Date.now()+'@example.invalid');
 await checkout.review();
});
