# LAB 03_EX — Instructor product baseline

Source: student-provided local PowerShell execution logs, 10 December 2026. Windows, Chromium, one worker, zero retries. Instructor starter integrated under `playwright-instructor/` to preserve original Lab 03; directory differs from handbook. No instructor test logic changed.

Command: `npx playwright test product-detail.spec.ts --project=chromium --workers=1 --retries=0`

Attempt 1: 0/8 passed; all eight failed during fixture initialization with invalid character in x-publishable-api-key header at GET /store/regions. Environment corrected using local Postman export; subsequent GET /store/regions returned HTTP 200. No key recorded.

Attempt 2: 6/8 passed (75%), 2 failed, total 3.1m.

| Test | Result | Duration |
|---|---|---|
| TC-PDP-01 | Pass | 11.9s |
| TC-PDP-02 | Pass | 3.9s |
| TC-PDP-03 | Pass | 8.1s |
| TC-PDP-04 | Pass | 5.2s |
| TC-PDP-05 | Fail | 90s |
| TC-PDP-06 | Fail | 22.0s |
| TC-PDP-07 | Pass | 15.6s |
| TC-PDP-08 | Pass | 18.4s |

TC-PDP-05: timeout waiting for button /^Luna Grey$/i in ProductListPage.ts:71. TC-PDP-06: timeout after 15s waiting for nonempty cart badge in HeaderComponent.ts:73. Root causes unconfirmed. Screenshots and traces generated locally; raw artifacts not reviewed or uploaded. Admin authentication and order-related suites not executed in this baseline; individual assignments pending. No claim of full LAB 03_EX completion.
