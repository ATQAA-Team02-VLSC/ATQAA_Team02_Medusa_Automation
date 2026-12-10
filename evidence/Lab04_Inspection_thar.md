# Individual k6 inspection — thar

Student-provided Windows k6 v2.4.0 output. Both scripts initialized and returned options without errors using k6 inspect.

Group 2: 30s ramp to 15 VUs, 90s hold, 30s ramp down; p95 < 2000ms, HTTP failure rate < 2%, checks rate == 1. GET/POST waiting submetrics configured.

Group 3: same durations, 10 VUs, p95 < 2500ms, HTTP failure rate < 5%, checks rate == 1.

No load execution, API behavior or SLA results established. Staging authorization and individual review pending. AI-assisted scripts require member review.
