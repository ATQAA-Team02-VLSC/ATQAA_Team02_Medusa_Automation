import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutValidationPage extends BasePage {
 async openFromCart() {
  await this.page.getByRole('link',{name:'Cart (1)',exact:true}).click();
  await expect(this.page.getByText('Classic T-Shirt',{exact:true}).first()).toBeVisible();
  await this.page.getByRole('link',{name:'Go to checkout',exact:true}).click();
  await expect(this.page.getByRole('heading',{name:'Shipping Address'})).toBeVisible();
 }
 async submitEmpty() {
  await this.page.getByRole('button',{name:'Continue to delivery'}).click();
  await this.assertBlocked();
  await expect(this.page.locator('input:invalid').first()).toBeVisible();
 }
 async submitMalformedEmail() {
  const fields=this.page.getByRole('textbox');
  await expect(fields).toHaveCount(9);
  await fields.nth(0).fill('Team02');
  await fields.nth(1).fill('QA Test');
  await fields.nth(2).fill('123 Test Street');
  await fields.nth(4).fill('700000');
  await fields.nth(5).fill('Ho Chi Minh City');
  const email=fields.nth(7);
  await email.fill('student-invalid-email');
  await this.page.getByRole('button',{name:'Continue to delivery'}).click();
  await this.assertBlocked();
  await expect.poll(()=>email.evaluate(el=>(el as HTMLInputElement).validity.typeMismatch)).toBe(true);
 }
 async assertBlocked() {
  await expect(this.page.getByRole('button',{name:'Continue to delivery'})).toBeVisible();
  await expect(this.page.getByRole('button',{name:'Continue to payment'})).not.toBeVisible();
 }
}
