import {test,expect} from '../fixtures/catalog_thar.fixture';
test('THAR-01 category filters product cards',async({catalogPage,metadata})=>{
  await catalogPage.openCategory(metadata.categoryHandle);
  await expect(catalogPage.page).toHaveURL(new RegExp('/vn/categories/'+metadata.categoryHandle+'(?:[/?]|$)'));
  await expect(catalogPage.cards.first()).toBeVisible();
  const handles=await catalogPage.productHandles();
  expect(handles.length).toBeGreaterThan(0);
  for(const handle of handles) expect(metadata.handles).toContain(handle);
});
test('THAR-02 price ascending',async({catalogPage})=>{
  await catalogPage.sortAscending();
  await expect(catalogPage.page).toHaveURL(/sortBy=price_asc/);
  await expect(catalogPage.cards.first()).toBeVisible();
  await expect.poll(async()=>{
    const texts=await catalogPage.prices.allTextContents();
    const values=texts.map(t=>Number(t.replace(/[^0-9]/g,'')));
    return values.length>=2 && values.length===await catalogPage.cards.count() && values.every((v,i)=>v>0&&(i===0||v>=values[i-1]));
  }).toBe(true);
});
test('THAR-03 nonexistent product returns not found',async({catalogPage})=>{
  const response=await catalogPage.openMissingProduct('team02-nonexistent-'+Date.now());
  expect(response?.status()).toBe(404);
  await expect(catalogPage.page.getByText(/not found|could not find/i).first()).toBeVisible();
});
