# Negative API testing — December 7, 2026

User-provided Newman screenshot: 1 iteration, 1 HTTP request, 1 assertion failed, duration 3.7s. POST /store/carts with nonexistent region returned HTTP 404 instead of hypothesized 422. This is a contract mismatch in the candidate test, not a confirmed server defect. Restricted-role 403 request was skipped because no restricted token was available. Earlier regression demonstrated 400, 401 and 404. Exact 422 and 403 remain unverified. No Jira status or assignment changes.
