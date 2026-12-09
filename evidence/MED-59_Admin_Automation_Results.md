# MED-59 Admin automation results

Source: user-provided terminal screenshot.

Command: `npx playwright test tests/admin-reconciliation.spec.ts --project=chromium`

Chromium: 1 passed, 0 failed, test 23.5s, total 24.5s. Existing order 302 verified read-only. No capture or fulfillment. Assertions verify visible identity, product, quantity, address, payment/fulfillment status and monetary text; monetary values are not individually scoped to labels. Manual screenshot evidence separately verifies paid zero and outstanding 580000 VND. Firefox Admin reconciliation not yet run. Checkout 2/2 and order placement 1/1 passed in separate earlier runs. Raw screenshots not uploaded; credential-bearing terminal screenshot must not be shared. Payment display discrepancy remains documented. Lab 03 packaging pending.

## Firefox verification

User-provided terminal output: `npx playwright test tests/admin-reconciliation.spec.ts --project=firefox` — 1 passed, 0 failed, test 16.1s, total 18.0s. This resolves the earlier pending Firefox verification. Across separate successful runs: checkout 2/2, order placement 1/1, Admin reconciliation 2/2. Lab 03 packaging remains pending.
