import {test as base,expect,request} from '@playwright/test';
import {CatalogPageThar} from '../pages/CatalogPage_thar';
type Metadata={categoryHandle:string; handles:string[]};
export const test=base.extend<{catalogPage:CatalogPageThar},{metadata:Metadata}>({
  metadata:[async({},use)=>{
    const backend=process.env.MEDUSA_BACKEND_URL;
    const key=process.env.MEDUSA_PUBLISHABLE_KEY;
    if(!backend||!key) throw new Error('Medusa environment missing');
    const api=await request.newContext({baseURL:backend,extraHTTPHeaders:{'x-publishable-api-key':key}});
    try {
      const cr=await api.get('/store/product-categories',{params:{limit:100}});
      if(!cr.ok()) throw new Error('Categories HTTP '+cr.status());
      const categories=(await cr.json()).product_categories;
      const rr=await api.get('/store/regions');
      if(!rr.ok()) throw new Error('Regions HTTP '+rr.status());
      const region=(await rr.json()).regions.find((r:any)=>r.countries?.some((c:any)=>c.iso_2==='vn'));
      if(!region) throw new Error('Vietnam region unavailable');
      for(const c of categories){
        const pr=await api.get('/store/products',{params:{category_id:c.id,region_id:region.id,limit:100}});
        if(!pr.ok()) throw new Error('Category products HTTP '+pr.status());
        const data=await pr.json();
        if(data.products?.length && data.count<=100){
          await use({categoryHandle:c.handle,handles:data.products.map((p:any)=>p.handle)});
          return;
        }
      }
      throw new Error('No suitable nonempty category');
    }finally{await api.dispose();}
  },{scope:'worker'}],
  catalogPage:async({page},use)=>{await use(new CatalogPageThar(page));}
});
export {expect};
