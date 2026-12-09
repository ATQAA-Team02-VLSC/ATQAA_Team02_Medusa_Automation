import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
export class CartPage extends BasePage {
 async verifyAndCheckout() {
  await expect(this.page.getByRole('heading',{name:'Cart',exact:true})).toBeVisible();
  await expect(this.page.getByText('Sweat Shirt',{exact:true}).first()).toBeVisible();
  await expect(this.page.getByText(/550,000/).first()).toBeVisible();
  await this.page.getByRole('link',{name:'Go to checkout',exact:true}).click();
  await this.page.waitForURL(/\/checkout(?:\?|$)/,{timeout:30000});
  await expect(this.page.getByRole('heading',{name:'Shipping Address'})).toBeVisible({timeout:30000});
 }
}
