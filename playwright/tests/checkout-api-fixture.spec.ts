import { test } from '../fixtures/checkout-cart';
import { CheckoutValidationPage } from '../pages/CheckoutValidationPage';

test.skip(process.env.ALLOW_API_CHECKOUT_FIXTURE !== 'true',
 'Opt-in only after storefront session contract and staging cart cleanup are confirmed');

test('TC08-API missing required shipping fields', async ({page, checkoutCart}) => {
 const checkout = new CheckoutValidationPage(page);
 await checkout.openFromCart();
 await checkout.submitEmpty();
});
test('TC09-API malformed email blocks checkout', async ({page, checkoutCart}) => {
 const checkout = new CheckoutValidationPage(page);
 await checkout.openFromCart();
 await checkout.submitMalformedEmail();
});
