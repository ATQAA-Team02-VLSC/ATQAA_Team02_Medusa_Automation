import {htmlReport} from '../utils/k6-reporter.js';
import {flow,validate} from '../utils/group3_auth_thar.js';
export const options={stages:[{duration:'30s',target:10},{duration:'90s',target:10},{duration:'30s',target:0}],thresholds:{http_req_duration:['p(95)<2500'],http_req_failed:['rate<0.05'],checks:['rate==1']}};
export function setup(){validate();}
export default function(){flow();}
export function handleSummary(data){return {'k6/reports/7_group3_auth_thar.html':htmlReport(data),'k6/reports/7_group3_auth_thar.json':JSON.stringify(data,null,2)};}
