import { SharedArray } from 'k6/data';
import { check } from 'k6';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';

const customers = new SharedArray('synthetic customers', function () {
 const parsed = papaparse.parse(open('./data/data/medusa_synthetic_customers_1k.csv'), {header:true,skipEmptyLines:true});
 if(parsed.errors.length) throw new Error('CSV parsing failed');
 return parsed.data;
});
export const options = {vus:1,iterations:1,thresholds:{checks:['rate==1']}};
export default function () {
 const normal = customers.filter(r=>r.edge_case==='normal').length;
 const boundary = customers.length-normal;
 check(customers,{
 '1000 records':r=>r.length===1000,
 '950 normal records':()=>normal===950,
 '50 boundary records':()=>boundary===50,
 'unique customer IDs':r=>new Set(r.map(x=>x.customer_id)).size===r.length,
 'unique emails':r=>new Set(r.map(x=>x.email)).size===r.length,
 'required fields present':r=>r.every(x=>x.customer_id && x.email && x.edge_case && x.quantity!==undefined && x.quantity!=='')
 });
 console.log('Records: '+customers.length+' | Normal: '+normal+' | Boundary: '+boundary);
}
