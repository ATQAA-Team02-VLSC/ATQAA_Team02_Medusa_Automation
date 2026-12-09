# Lab 03 — Product regression

Execution reported by team member, 10 December 2026. Chromium and Firefox, one worker.

Initial run: 11 passed, 1 flaky (Firefox TC05), 0 final failures, 2.8 minutes. TC05 variant URL assertion timed out after 20 seconds; retry passed. Trace showed size and color clicks, disabled Out of stock button and missing variant query parameter. Visible network rows showed 307/200 and JavaScript loads up to 4.3 seconds; console view empty. Early interaction before hydration is a hypothesis, not a confirmed root cause.

Mitigation: wait for page load in ProductPage.openClassic before interacting; retain variant URL assertion. Commit c415c0ca3a0405b5e5baa005793d2fae200ec97e.

Firefox TC05 repeated three times with retries disabled: 3 passed (12.6, 13.1, 11.5 seconds), 42.4 seconds total.

Full regression: `npx playwright test tests/product.spec.ts --retries=0` — 12 passed, 0 failed, 0 flaky, 2.4 minutes.

| Case | Chromium (s) | Firefox (s) |
|---|---:|---:|
| TC01 title/price | 7.2 | 8.4 |
| TC02 M White | 5.9 | 7.8 |
| TC03 variant switching | 18.3 | 17.4 |
| TC04 cart count | 18.2 | 16.5 |
| TC05 S Black unavailable | 10.6 | 16.8 |
| TC06 incomplete selection | 7.8 | 9.4 |

Raw trace, screenshot and video were generated locally; repository upload not verified. TC03 verifies variant URL change, not image identity; TC04 verifies cart count, not cart item details. Inventory may change. No order placed by this suite. TC07–TC11 lab-specific verification pending.
