import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import papaparse from './papaparse.js';
const customers = new SharedArray('customers_thar', () => papaparse.parse(open('../../data/medusa_synthetic_customers_1k.csv'), {header:true}).data.filter(x=>x.email));
const base = (__ENV.MEDUSA_BACKEND_URL || '').replace(/\/$/, '');
const headers = {'Content-Type':'application/json','x-publishable-api-key':__ENV.MEDUSA_PUBLISHABLE_KEY || ''};
export function validate() {
 if (__ENV.ALLOW_PERF_WRITES !== 'true' || !base || !__ENV.MEDUSA_PUBLISHABLE_KEY) throw new Error('Staging approval and environment variables required');
}
function request(method,path,body,token) {
 const r=http.request(method,base+path,body===null?null:JSON.stringify(body),{headers:token?{...headers,Authorization:'Bearer '+token}:headers,tags:{operation:method}});
 const ok=check(r,{'expected HTTP status':x=>[200,201].includes(x.status)});
 if(!ok) return null;
 try { return r.json(); } catch (_) { return null; }
}
export function flow(){
 try {
 const c=customers[Math.floor(Math.random()*customers.length)];
 const p=request('GET','/store/products?fields=*variants',null);
 const variants=(p?.products||[]).flatMap(x=>x.variants||[]).filter(x=>x.id);
 if(!check(variants,{'at least two variants':v=>v.length>=2})) return;
 const region=__ENV.MEDUSA_REGION_ID;
 if(!region) throw new Error('MEDUSA_REGION_ID required');
 const address={first_name:c.first_name,last_name:c.last_name,address_1:c.address_1,postal_code:'700000',city:'Ho Chi Minh City',country_code:'vn'};
 const cart=request('POST','/store/carts',{region_id:region,email:c.email});
 if(!check(cart,{'cart ID returned':x=>!!x?.cart?.id})) return;
 const path='/store/carts/'+cart.cart.id;
 for(const v of variants.slice(0,2)) {
 if(!request('POST',path+'/line-items',{variant_id:v.id,quantity:1+Math.floor(Math.random()*3)})) return;
 }
 if(!request('POST',path,{email:c.email,shipping_address:address})) return;
 const shipping=request('GET','/store/shipping-options?cart_id='+cart.cart.id,null);
 check(shipping,{'shipping options returned':x=>Array.isArray(x?.shipping_options)});
 } finally {sleep(1);}
}
