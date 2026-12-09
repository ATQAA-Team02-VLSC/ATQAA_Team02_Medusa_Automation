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
 const email='perf_thar_'+Date.now()+'_'+__VU+'_'+__ITER+'@example.invalid';
 const password=__ENV.MEDUSA_TEST_CUSTOMER_PASSWORD;
 if(!password) throw new Error('Synthetic test password required');
 const prefix=__ENV.MEDUSA_AUTH_PREFIX || '/auth/customer/emailpass';
 const reg=request('POST',prefix+'/register',{email,password});
 if(!check(reg,{'registration token returned':x=>typeof x?.token==='string'})) return;
 const customer=request('POST','/store/customers',{email,first_name:c.first_name,last_name:c.last_name},reg.token);
 if(!check(customer,{'customer created':x=>!!x?.customer?.id})) return;
 sleep(1);
 const login=request('POST',prefix,{email,password});
 check(login,{'login JWT returned':x=>typeof x?.token==='string' && x.token.split('.').length===3});
 } finally {sleep(1);}
}
