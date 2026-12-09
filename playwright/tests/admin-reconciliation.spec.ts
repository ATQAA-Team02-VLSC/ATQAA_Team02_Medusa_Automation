import { test, expect } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
test('Reconcile existing staging order 302', async ({page}) => {
 test.setTimeout(120000);
 const email=process.env.MEDUSA_ADMIN_EMAIL;
 const password=process.env.MEDUSA_ADMIN_PASSWORD;
 test.skip(!email || !password,'Local Admin credentials required');
 const base='https://atqaa-medusa-store.onrender.com';
 const admin=new AdminPage(page);
 await admin.openLogin(base);
 await admin.verifyLogin();
 await page.getByRole('textbox',{name:'Email',exact:true}).fill(email!);
 await page.getByPlaceholder('Password',{exact:true}).fill(password!);
 await page.getByRole('button',{name:'Continue with Email'}).click();
 await expect(page.getByRole('link',{name:'Orders',exact:true}).first()).toBeVisible({timeout:45000});
 await page.goto(base+'/app/orders/order_01M9DVC2B1QVR85N6RFZ45G56J');
 for(const value of ['#302','Sweat Shirt','team02-med59-1796834926156@example.invalid','123 Test Street','Authorized','Not fulfilled','Awaiting payment','Outstanding amount']) {
  await expect(page.getByText(value,{exact:true}).filter({visible:true}).first()).toBeVisible({timeout:30000});
 }
 for(const amount of ['550,000','30,000','580,000']) {
  await expect(page.getByText(new RegExp(amount)).filter({visible:true}).first()).toBeVisible();
 }
 await expect(page.getByText('1x',{exact:true}).filter({visible:true}).first()).toBeVisible();
 await expect(page.getByRole('button',{name:'Capture payment',exact:true})).toBeVisible();
});
