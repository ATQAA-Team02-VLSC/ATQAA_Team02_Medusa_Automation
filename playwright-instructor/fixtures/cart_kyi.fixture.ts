import { test as base, expect, request } from '@playwright/test';
import { CartPageKyi } from '../pages/CartPage_kyi';
const backend = process.env.MEDUSA_BACKEND_URL!;
const storefront = process.env.MEDUSA_STOREFRONT_URL!;
const key = process.env.MEDUSA_PUBLISHABLE_KEY!;
type Catalog = {regionId:string; variantId:string};
export const test = base.extend<{cartPage:CartPageKyi}, {catalog:Catalog}>({
  catalog: [async ({}, use) => {
    if (!backend || !storefront || !key) throw new Error('Medusa environment missing');
    const api = await request.newContext({baseURL:backend,extraHTTPHeaders:{'x-publishable-api-key':key}});
    try {
      const rr = await api.get('/store/regions');
      if (!rr.ok()) throw new Error('Regions HTTP '+rr.status());
      const region = (await rr.json()).regions.find((r:any)=>r.countries.some((c:any)=>c.iso_2==='vn'));
      if (!region) throw new Error('Vietnam region unavailable');
      const pr = await api.get('/store/products',{params:{region_id:region.id,fields:'+variants.inventory_quantity,+variants.manage_inventory,+variants.allow_backorder'}});
      if (!pr.ok()) throw new Error('Products HTTP '+pr.status());
      const variant = (await pr.json()).products.flatMap((p:any)=>p.variants||[]).find((v:any)=>v.manage_inventory===false || v.allow_backorder===true || v.inventory_quantity>=2);
      if (!variant) throw new Error('No variant with two units available');
      await use({regionId:region.id,variantId:variant.id});
    } finally { await api.dispose(); }
  },{scope:'worker'}],
  cartPage: async ({page,context,request,catalog},use)=>{
    const headers={'x-publishable-api-key':key};
    const cr=await request.post(backend+'/store/carts',{headers,data:{region_id:catalog.regionId}});
    if(!cr.ok()) throw new Error('Cart HTTP '+cr.status());
    const {cart}=await cr.json();
    const lr=await request.post(backend+'/store/carts/'+cart.id+'/line-items',{headers,data:{variant_id:catalog.variantId,quantity:1}});
    if(!lr.ok()) throw new Error('Line item HTTP '+lr.status());
    await context.addCookies([{name:'_medusa_cart_id',value:cart.id,url:storefront}]);
    const cartPage=new CartPageKyi(page);
    await cartPage.openCart();
    await use(cartPage);
  }
});
export {expect};
