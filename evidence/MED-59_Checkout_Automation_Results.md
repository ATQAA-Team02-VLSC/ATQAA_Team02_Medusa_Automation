# MED-59 Checkout automation verification

Source: user-provided local Playwright terminal output and failure snapshots.

Command: `npx playwright test tests/checkout.spec.ts`

| Browser | Result | Duration |
|---|---|---:|
| Chromium | PASS | 44.0 s |
| Firefox | PASS | 41.0 s |

2 passed, 0 failed; total 1.5 minutes.

Initial failures: shipping textboxes lacked accessible names; positional workaround with count assertion applied (commit 3c33375f7bc9ed536b3f38e8f6bf49758a5ea64a). Subsequent failure: disabled Continue to review button; explicit Manual Payment selection and enabled assertion applied (commit 9253849e41c756170f6ffe5ac27d8405b10104b6). Both browsers passed after fixes.

Earlier payment-stage snapshot: one Sweat Shirt, subtotal VND 550000, shipping VND 30000, tax zero, total VND 580000. This snapshot predates the successful run; totals were not independently asserted in the final test.

Scope: guest checkout through visible Place order button only. No order submitted, no automated Admin reconciliation yet. Manual reconciliation of order 161 is documented separately. Positional field locators remain fragile. Raw HTML report and screenshots not yet uploaded.
