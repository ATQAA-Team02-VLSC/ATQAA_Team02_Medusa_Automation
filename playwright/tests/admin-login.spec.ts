import { test } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';

test('TC10 invalid admin credentials',async ({page})=>{
 const admin=new AdminLoginPage(page);
 await admin.openLogin(process.env.ADMIN_BASE_URL || 'https://atqaa-medusa-store.onrender.com');
 await admin.rejectInvalidCredentials();
});
