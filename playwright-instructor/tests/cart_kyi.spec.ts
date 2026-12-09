import {test,expect} from '../fixtures/cart_kyi.fixture';
const amount=(s:string)=>Number(s.replace(/[^0-9]/g,''));
test('KYI-01 quantity and subtotal double',async({cartPage})=>{
  await expect(cartPage.header.navCartLink).toContainText('(1)');
  await expect(cartPage.subtotal).toBeVisible();
  const initial=amount(await cartPage.subtotal.innerText());
  expect(initial).toBeGreaterThan(0);
  await cartPage.updateQuantity();
  await expect(cartPage.header.navCartLink).toContainText('(2)');
  await expect.poll(async()=>amount(await cartPage.subtotal.innerText())).toBe(initial*2);
});
test('KYI-02 remove item and empty cart',async({cartPage})=>{
  await cartPage.removeItem();
  await expect(cartPage.header.navCartLink).toContainText('(0)');
  await expect(cartPage.page.getByText(/shopping cart is empty|cart is empty|nothing in your cart/i).first()).toBeVisible();
});
test('KYI-03 checkout address navigation',async({cartPage})=>{
  await cartPage.proceedToCheckout();
  await expect(cartPage.page).toHaveURL(/\/vn\/checkout\?step=address(?:&|$)/);
});
