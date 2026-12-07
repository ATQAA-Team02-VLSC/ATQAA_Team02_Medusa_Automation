# MED-58 — Playwright smoke execution

Date: 2026-12-07 (local). Source: user-provided PowerShell output, transcribed; raw report and attachments not uploaded.

Initial run: 2 failed, 2 skipped. Both browsers loaded the admin login but the CSS email selector did not match. Failure screenshot, video, trace and error context paths were emitted. Accessibility snapshot showed Email textbox, Password placeholder, Welcome to Medusa heading and Continue with Email button. Fixed selectors in commit `6ad8a9357e835e92bece5fa9cefc593214e3f078`.

| Browser | Test | Result | Duration |
|---|---|---|---|
| Chromium | Admin login renders | PASS | 8.3s |
| Firefox | Admin login renders | PASS | 8.8s |
| Chromium | Storefront catalog navigation | SKIP | Not configured |
| Firefox | Storefront catalog navigation | SKIP | Not configured |

Command: `npm test`. Total 20.4s; 2 passed, 0 failed, 2 skipped. Pass rate among executed tests 100%; 2/4 planned cases executed. Admin login rendering only, not authentication. Storefront URL remains missing. No application defect established. HTML report generated locally; raw artifacts not inspected or committed.

## Final rerun — Storefront configured

Instructor-provided storefront: https://atqaa-medusa-storefront.vercel.app/vn. User set STOREFRONT_URL and ran npm test.

| Browser | Test | Result | Duration |
|---|---|---|---|
| Chromium | Admin login renders | PASS | 9.2s |
| Chromium | Storefront catalog navigation | PASS | 5.7s |
| Firefox | Admin login renders | PASS | 9.8s |
| Firefox | Storefront catalog navigation | PASS | 2.9s |

4 passed, 0 failed, 0 skipped, 30.4s. Source: user terminal output. Prior HTML screenshot confirmed the earlier two-pass run; final HTML screenshot not yet supplied. Smoke coverage only, not authenticated login or checkout.

Final HTML dashboard screenshot supplied and visually verified: Dec 7 2026 11:57:07 AM, 4 passed, 0 failed, 0 flaky, 0 skipped, 30.4s. Screenshot retained separately; binary not committed.
