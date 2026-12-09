# Lab 03 — TC07 and TC11
10 December 2026, local results reported by team member.
TC07 manual order #304: Classic T-Shirt M White, quantity 2, subtotal VND 1,000,000, shipping 30,000, total 1,030,000. Manual payment initially Authorized despite storefront paid wording; subsequently manually captured. No fulfillment performed in observed workflow.
TC07 automated review only: Chromium 37.3s, Firefox 36.7s, 2 passed in 1.3m, retries disabled. Quantity 1, total 530,000. Does not place order or adjust quantity.
TC11 read-only reconciliation of existing #304: Chromium 18.3s, Firefox 20.4s, 2 passed in 41.4s, retries disabled. Checks captured status, email, product, quantity and visible amounts. Exact paid/outstanding row values and variant not independently asserted; order ID hardcoded rather than dynamically linked.
Across separate successful runs 22 executions passed; full lab acceptance and intentional failure injection remain pending. Raw reports local, not uploaded. No credentials included.
