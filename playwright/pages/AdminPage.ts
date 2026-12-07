import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
export class AdminPage extends BasePage {
  async openLogin(base: string) { await this.open(new URL('/app', base).href); }
  async verifyLogin() {
    await expect(this.page.getByRole('heading', { name: 'Welcome to Medusa' })).toBeVisible({ timeout: 30000 });
    await expect(this.page.getByRole('textbox', { name: 'Email', exact: true })).toBeVisible();
    await expect(this.page.getByPlaceholder('Password', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Continue with Email' })).toBeVisible();
  }
}
