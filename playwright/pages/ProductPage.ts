import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
export class ProductPage extends BasePage {
  async openClassic() {
    await this.open('https://atqaa-medusa-storefront.vercel.app/vn/products/classic-t-shirt');
    await this.page.waitForLoadState('load');
    await expect(this.page.getByRole('heading',{name:'Classic T-Shirt',exact:true})).toBeVisible();
  }
  async selectSize(size:string) { await this.page.getByRole('button',{name:size,exact:true}).click(); }
  async selectColor(color:string) { await this.page.getByRole('button',{name:color,exact:true}).click(); }
  async price() { await expect(this.page.getByText(/500,000/).filter({visible:true}).first()).toBeVisible(); }
  async available() { await expect(this.page.getByRole('button',{name:'Add to cart',exact:true})).toBeEnabled(); }
  async unavailable() { await expect(this.page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled(); }
  async variantId() {
    await expect(this.page).toHaveURL(/v_id=variant_/);
    return new URL(this.page.url()).searchParams.get('v_id');
  }
  async switchedFrom(previous:string|null) {
    await expect.poll(()=>new URL(this.page.url()).searchParams.get('v_id')).not.toBe(previous);
    await this.variantId();
  }
  async cartCount(n:number) { await expect(this.page.getByRole('link',{name:'Cart ('+n+')',exact:true})).toBeVisible(); }
  async add() { await this.available(); await this.page.getByRole('button',{name:'Add to cart',exact:true}).click(); }
}
