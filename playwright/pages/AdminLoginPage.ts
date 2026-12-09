import { expect } from '@playwright/test';
import { AdminPage } from './AdminPage';

export class AdminLoginPage extends AdminPage {
 async rejectInvalidCredentials() {
  await this.verifyLogin();
  await this.page.getByRole('textbox',{name:'Email',exact:true}).fill('team02-invalid@example.invalid');
  await this.page.getByPlaceholder('Password',{exact:true}).fill('InvalidTestPassword123!');
  await this.page.getByRole('button',{name:'Continue with Email'}).click();
  await expect(this.page.getByText('Invalid email or password',{exact:true})).toBeVisible();
  await expect(this.page).toHaveURL(/\/app\/login(?:[/?#]|$)/);
 }
}
