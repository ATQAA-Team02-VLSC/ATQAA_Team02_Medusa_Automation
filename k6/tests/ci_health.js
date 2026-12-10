import http from 'k6/http';
import { check } from 'k6';
export const options = { vus: 1, iterations: 1, thresholds: { checks: ['rate==1'], http_req_failed: ['rate==0'], http_req_duration: ['p(95)<1000'] } };
export default function () {
  const response = http.get('https://atqaa-medusa-store.onrender.com/health', { timeout: '30s' });
  check(response, { 'health returns 200': r => r.status === 200 });
}
export function handleSummary(data) {
  return { 'reports/k6-health.json': JSON.stringify(data, null, 2) };
}
