import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
export class CheckoutPage extends BasePage {
 async shipping(email:string) {
  await this.page.getByRole('textbox',{name:/first name/i}).fill('Team02');
  await this.page.getByRole('textbox',{name:/last name/i}).fill('QA Test');
  await this.page.getByRole('textbox',{name:/^address/i}).fill('123 Test Street');
  await this.page.getByRole('textbox',{name:/postal code/i}).fill('700000');
  await this.page.getByRole('textbox',{name:/^city/i}).fill('Ho Chi Minh City');
  await this.page.getByRole('textbox',{name:/email/i}).fill(email);
  await this.page.getByRole('button',{name:'Continue to delivery'}).click();
 }
 async review() {
  await this.page.getByText('Standard Delivery (Default)',{exact:true}).click();
  await this.page.getByRole('button',{name:'Continue to payment'}).click();
  await expect(this.page.getByText('Manual Payment',{exact:true}).first()).toBeVisible();
  const next=this.page.getByRole('button',{name:/continue to review/i});
  if(await next.isVisible()) await next.click();
  await expect(this.page.getByRole('button',{name:'Place order'})).toBeVisible();
 }
}
