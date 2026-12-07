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
