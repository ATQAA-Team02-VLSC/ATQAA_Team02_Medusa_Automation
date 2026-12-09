import { ProductPage } from './ProductListPage';
export class CatalogPageThar extends ProductPage {
  get cards() { return this.page.getByTestId('product-wrapper'); }
  get prices() { return this.cards.getByTestId('price'); }
  async openCategory(handle:string) { await this.navigateTo('/vn/categories/'+encodeURIComponent(handle)); }
  async sortAscending() {
    await this.openCatalog('vn');
    await this.page.getByText('Price: Low -> High',{exact:true}).or(this.page.getByRole('radio',{name:/price.*low.*high/i})).first().click();
  }
  async productHandles() {
    return this.cards.evaluateAll(cards=>cards.map(c=>{
      const a=c.closest('a[href*="/products/"]') || c.querySelector('a[href*="/products/"]');
      return a?.getAttribute('href')?.split('/products/')[1]?.split('?')[0] || '';
    }));
  }
  async openMissingProduct(handle:string) { return this.page.goto('/vn/products/'+handle); }
}
