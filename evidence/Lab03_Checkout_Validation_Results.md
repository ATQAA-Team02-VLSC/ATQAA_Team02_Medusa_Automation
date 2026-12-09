# Lab 03 — Checkout validation

10 December 2026, team member reported local execution. TC08 and TC09 use Classic T-Shirt M White and do not place orders.

Initial run: 2 passed (Firefox), 2 failed during Chromium setup at BasePage navigation, 2.6 minutes. TC08 trace console showed HTTP 504 Gateway Timeout; TC09 also failed the HTTP success assertion but its exact status was not inspected. Upstream cause unconfirmed. Failure artifacts copied locally to evidence/Lab03-Checkout-504. No assertion weakened or code changed.

Rerun: `npx playwright test tests/checkout-validation.spec.ts --retries=0` — 4 passed, 0 failed, 0 flaky, 1.5 minutes.

| Case | Chromium | Firefox |
|---|---:|---:|
| TC08 missing required shipping fields | 24.2s PASS | 25.5s PASS |
| TC09 malformed email | 17.0s PASS | 17.9s PASS |

Native invalid input and blocked progression assertions passed. Raw local artifacts not uploaded. TC07, TC10, TC11 remain pending lab-specific verification.
