# Lab 03 — TC10 invalid admin credentials

10 December 2026. Manual screenshot showed Invalid email or password and /app/login for synthetic unregistered email. Automated test asserts exact error and login URL. No valid credentials used.

`npx playwright test tests/admin-login.spec.ts --retries=0`

Chromium PASS 11.9s; Firefox PASS 10.9s. Total 2 passed, 0 failed, 0 flaky, 25.4s. Results reported by team member. Raw HTML report remains local.

Nine of eleven lab test cases have passing executions on both browsers across separate runs. TC07 and TC11 remain pending; previous order #302 was Authorized, not Captured, and used Sweat Shirt rather than Classic T-Shirt.
