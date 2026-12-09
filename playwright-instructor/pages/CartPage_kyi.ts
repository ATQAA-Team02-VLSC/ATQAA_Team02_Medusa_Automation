import { CartPage } from './CartPage';
export class CartPageKyi extends CartPage {
  get quantity() { return this.page.getByTestId('product-select-button').or(this.page.locator('select')).first(); }
  get subtotal() { return this.page.getByTestId('cart-subtotal'); }
  get removeButton() { return this.page.getByTestId('product-delete-button').or(this.page.getByRole('button', {name:/remove/i})).first(); }
  async openCart() { await this.navigateTo('/vn/cart'); }
  async updateQuantity() { await this.quantity.selectOption('2'); }
  async removeItem() { await this.removeButton.click(); }
}
