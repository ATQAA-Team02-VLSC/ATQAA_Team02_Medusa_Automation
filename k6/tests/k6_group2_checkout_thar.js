import {htmlReport} from '../utils/k6-reporter.js';
import {flow,validate} from '../utils/group2_checkout_thar.js';
export const options={stages:[{duration:'30s',target:15},{duration:'90s',target:15},{duration:'30s',target:0}],thresholds:{http_req_duration:['p(95)<2000'],http_req_failed:['rate<0.02'],checks:['rate==1'],'http_req_waiting{operation:GET}':[],'http_req_waiting{operation:POST}':[]}};
export function setup(){validate();}
export default function(){flow();}
export function handleSummary(data){return {'k6/reports/6_group2_checkout_thar.html':htmlReport(data),'k6/reports/6_group2_checkout_thar.json':JSON.stringify(data,null,2)};}
