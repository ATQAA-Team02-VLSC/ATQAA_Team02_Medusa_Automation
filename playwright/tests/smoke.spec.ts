import { test } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
import { StorefrontPage } from '../pages/StorefrontPage';
test('Admin login renders', async ({page}) => {
 const admin = new AdminPage(page);
 await admin.openLogin(process.env.ADMIN_BASE_URL || 'https://atqaa-medusa-store.onrender.com');
 await admin.verifyLogin();
});
test('Storefront catalog navigation renders', async ({page}) => {
 const url = process.env.STOREFRONT_URL;
 test.skip(!url,'Separate storefront URL not configured');
 const store = new StorefrontPage(page);
 await store.openStore(url!);
 await store.verifyCatalog();
});