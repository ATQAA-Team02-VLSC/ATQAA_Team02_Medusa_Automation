# Kyi — LAB 03_EX Cart Management

Student-provided Windows Chromium logs; one worker, zero retries. AI-assisted implementation requires student review.

| Test | Attempt 1 | Attempt 2 |
|---|---|---|
| KYI-01 quantity/subtotal | Pass 26.7s | Pass 12.8s |
| KYI-02 remove item | Fail 90s | Fail 25.3s |
| KYI-03 checkout address | Pass 8.1s | Pass 7.9s |

Both complete runs: 2/3 passed (66.7%); durations 2.2m and 49.6s. Initial remove locator timed out; corrected in c876aee using observed cart row structure. Second run clicked but Cart (1) remained instead of Cart (0) for 20s. Isolated headed rerun of KYI-02 failed in 29.5s with same assertion. Screenshot showed Classic T-Shirt L / Black, quantity 1, subtotal VND 500000. Trace screenshots confirm cart creation and line item POST 200; full removal network sequence not established. Root cause unconfirmed; no assertion weakened. Raw reports/traces local, not uploaded or reviewed in full. No order placed. Three-pass acceptance criterion unmet. Instructor directory deviation remains. Further diagnosis deferred.
