import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
export class StorefrontPage extends BasePage {
 async openStore(url: string) { await this.open(url); }
 async verifyCatalog() { await expect(this.page.getByRole('link',{name:/store|products|shop/i}).first()).toBeVisible({timeout:30000}); }
}