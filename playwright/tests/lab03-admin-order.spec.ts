import { test, expect } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
test('TC11 verify captured Classic T-Shirt order 304', async ({page}) => {
 test.setTimeout(120000);
 const email = process.env.MEDUSA_ADMIN_EMAIL;
 const password = process.env.MEDUSA_ADMIN_PASSWORD;
 test.skip(!email || !password, 'Admin credentials required');
 const base = 'https://atqaa-medusa-store.onrender.com';
 const admin = new AdminPage(page);
 await admin.openLogin(base);
 await admin.verifyLogin();
 await page.getByRole('textbox',{name:'Email',exact:true}).fill(email!);
 await page.getByPlaceholder('Password',{exact:true}).fill(password!);
 await page.getByRole('button',{name:'Continue with Email'}).click();
 await expect(page.getByRole('link',{name:'Orders',exact:true}).first()).toBeVisible({timeout:45000});
 await page.goto(base+'/app/orders/order_01M9E3AEM6N20605VPPK0978KX');
 for (const value of ['#304','Classic T-Shirt','team02-lab03-manual@example.invalid','Captured','Payment captured','Outstanding amount']) {
  await expect(page.getByText(value,{exact:true}).filter({visible:true}).first()).toBeVisible({timeout:30000});
 }
 for (const amount of ['500,000','1,000,000','30,000','1,030,000']) {
  await expect(page.getByText(new RegExp(amount)).filter({visible:true}).first()).toBeVisible();
 }
 await expect(page.getByText('2x',{exact:true}).filter({visible:true}).first()).toBeVisible();
 await expect(page.getByRole('button',{name:'Capture payment',exact:true})).toHaveCount(0);
});
