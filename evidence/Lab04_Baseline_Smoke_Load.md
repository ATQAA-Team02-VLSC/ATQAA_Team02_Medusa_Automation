# Lab 04 — measured baseline evidence

Source: Team02_k6_Reports.zip, HTML reports dated 2026-12-10; local Windows k6 2.4.0. Codespaces unavailable; instructor acceptance of local execution pending.

| Run | Requests | Failed | Error % | Mean ms | p95 ms | Result |
|---|---:|---:|---:|---:|---:|---|
| Smoke 1 | 1 | 1 | 100 | 30143.08 | 30143.08 | Fail |
| Smoke 2 | 12 | 4 | 33.33 | 2341.71 | 5183.87 | Fail |
| Smoke 3 | 18 | 6 | 33.33 | 1691.66 | 4711.78 | Fail |
| Smoke 4 corrective | 18 | 0 | 0 | 2076.54 | 3804.48 | Pass |
| Load incomplete | 172 | 49 | 28.49 | 8442.40 | 22089.31 | Fail |

Smoke 1 connection interruption; smoke 3 confirmed insufficient_inventory. Smoke 4 selected alternative variant; not original baseline. Load: 49 iterations, 1.17 req/s, 22 observed VUs versus 50 planned, p95 waiting 22088.60 ms, 3 breached thresholds. Checks: products 67/67, carts 56/56, line-items 0/49. Load response bodies not captured; inventory explanation plausible, not confirmed for this run. No full capacity or CPU/database root cause established. Stress deferred pending staging clearance. Hybrid, workload and individual runs pending. No fabricated metrics. Preserve original thresholds and instructor scripts.
