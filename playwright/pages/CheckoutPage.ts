import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
export class CheckoutPage extends BasePage {
 async shipping(email:string) {
  await expect(this.page.getByRole('heading',{name:'Shipping Address'})).toBeVisible();
  const fields=this.page.getByRole('textbox');
  // Observed checkout snapshot: nine textboxes in this order; labels lack accessible names.
  await expect(fields).toHaveCount(9);
  await fields.nth(0).fill('Team02');
  await fields.nth(1).fill('QA Test');
  await fields.nth(2).fill('123 Test Street');
  await fields.nth(4).fill('700000');
  await fields.nth(5).fill('Ho Chi Minh City');
  await fields.nth(7).fill(email);
  await this.page.getByRole('button',{name:'Continue to delivery'}).click();
 }
 async review() {
  await this.page.getByText('Standard Delivery (Default)',{exact:true}).click();
  await this.page.getByRole('button',{name:'Continue to payment'}).click();
  const payment=this.page.getByRole('radiogroup').getByText('Manual Payment',{exact:true});
  await expect(payment).toBeVisible();
  await payment.click();
  const next=this.page.getByTestId('submit-payment-button');
  await expect(next).toBeEnabled({timeout:15000});
  await next.click();
  await expect(this.page.getByRole('button',{name:'Place order'})).toBeVisible();
 }
}
