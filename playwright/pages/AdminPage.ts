import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
export class AdminPage extends BasePage {
 async openLogin(base: string) { await this.open(new URL('/app',base).href); }
 async verifyLogin() { await expect(this.page.locator('input[type="email"]')).toBeVisible({timeout:30000}); await expect(this.page.locator('input[type="password"]')).toBeVisible(); }
}