import { test as base, expect } from '@playwright/test';

export const test = base.extend<{ checkoutCart: string }>({
 checkoutCart: async ({ page, request }, use) => {
  const backend = process.env.MEDUSA_BACKEND_URL;
  const key = process.env.MEDUSA_PUBLISHABLE_KEY;
  const region = process.env.MEDUSA_REGION_ID;
  const variant = process.env.MEDUSA_TEST_VARIANT_ID;
  // Confirm this cookie contract with the storefront owner before enabling.
  const cookieName = process.env.MEDUSA_STOREFRONT_CART_COOKIE;
  const storefront = 'https://atqaa-medusa-storefront.vercel.app';
  if (!backend || !key || !region || !variant || !cookieName)
   throw new Error('Missing API checkout fixture configuration');
  if (new URL(backend).origin !== 'https://atqaa-medusa-store.onrender.com')
   throw new Error('Only approved staging backend is supported');
  const headers = {'x-publishable-api-key': key};
  const created = await request.post(new URL('/store/carts', backend).href,
   {headers, data:{region_id:region}, timeout:20000});
  expect(created.ok(), 'Create staging cart').toBeTruthy();
  const id = (await created.json()).cart?.id;
  expect(id).toMatch(/^cart_[A-Za-z0-9]+$/);
  try {
   const added = await request.post(new URL('/store/carts/'+id+'/line-items', backend).href,
    {headers, data:{variant_id:variant,quantity:1}, timeout:20000});
   expect(added.ok(), 'Add staging line item').toBeTruthy();
   const cart = (await added.json()).cart;
   expect(cart?.items?.some((item: {variant_id:string;quantity:number}) =>
    item.variant_id === variant && item.quantity === 1)).toBeTruthy();
   await page.context().addCookies([{name:cookieName,value:id,url:storefront,httpOnly:true,secure:true,sameSite:'Lax'}]);
   await page.goto(storefront+'/vn/cart');
   await expect(page.getByText('Classic T-Shirt',{exact:true}).first()).toBeVisible();
   await expect(page.getByRole('link',{name:'Cart (1)',exact:true})).toBeVisible();
   await use(id);
  } finally {
   await page.context().clearCookies();
   // No order/payment. Server-side test cart remains; cleanup policy must be agreed.
  }
 }
});
