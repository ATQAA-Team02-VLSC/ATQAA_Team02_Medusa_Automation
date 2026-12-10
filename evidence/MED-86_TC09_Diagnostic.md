# MED-86 — TC09 variant-selection diagnostic

Source: [Run #16 checkout diagnostic](https://github.com/ATQAA-Team02-VLSC/ATQAA_Team02_Medusa_Automation/actions/runs/48465290957/job/148875721345), 2026-12-10.

- Chromium, one worker, zero retries: TC08 passed (36.7 s); TC09 failed (31.3 s).
- TC09 failed in beforeEach at checkout-validation.spec.ts:10, calling ProductPage.variantId() at line 15.
- Expected URL pattern: /v_id=variant_/; actual URL remained /vn/products/classic-t-shirt for the 20-second assertion window.
- The malformed-email submission was not reached. Email validation is therefore unverified by this run.
- Both tests use openClassic(), selectSize('M'), selectColor('White'), variantId(), add(), cartCount(1), then checkout navigation. TC08 passed the same setup, indicating intermittent behavior.
- Hypothesis: UI hydration or variant state/URL synchronization; not a confirmed root cause. Current code waits for load and heading visibility but does not explicitly establish interactive readiness.
- Next investigation: inspect retained trace action timing and DOM snapshots; compare selected option state and URL before/after each click, and inspect relevant browser errors. Avoid recording session identifiers or raw network bodies in shared evidence.
- Preserve the variant URL assertion, cart count, and malformed-email validity assertion. No blind retries, direct URL bypass, or relaxed SLA.
- Acceptance: demonstrate the setup reaches the selected variant and checkout, then TC09 verifies invalid email blocks delivery progression. Repeat bounded cross-browser validation after a justified fix.

No test code changed, no new staging run triggered, no successful TC09 result claimed.
