import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
test('Lab03 intentional failure demonstration', async ({page}) => {
 const product = new ProductPage(page);
 await product.openClassic();
 await expect(page.getByRole('heading',{name:'Intentional Wrong Product Title',exact:true})).toBeVisible({timeout:5000});
});
