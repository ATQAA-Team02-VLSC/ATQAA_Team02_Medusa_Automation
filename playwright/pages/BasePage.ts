import { Page, expect } from '@playwright/test';
export class BasePage {
 constructor(protected page: Page) {}
 async open(url: string) {
 const response = await this.page.goto(url, {waitUntil:'domcontentloaded'});
 expect(response?.ok(), 'Navigation HTTP success').toBeTruthy();
 }
 async visibleText(text: string) { await expect(this.page.getByText(text,{exact:true}).first()).toBeVisible(); }
}