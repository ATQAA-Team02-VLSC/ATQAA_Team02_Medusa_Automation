# Individual k6 inspection — thar

Student-provided Windows k6 v2.4.0 output. Both scripts initialized and returned options without errors using k6 inspect.

Group 2: 30s ramp to 15 VUs, 90s hold, 30s ramp down; p95 < 2000ms, HTTP failure rate < 2%, checks rate == 1. GET/POST waiting submetrics configured.

Group 3: same durations, 10 VUs, p95 < 2500ms, HTTP failure rate < 5%, checks rate == 1.

No load execution, API behavior or SLA results established. Staging authorization and individual review pending. AI-assisted scripts require member review.

## Individual Technical Review

Reviewer: Thar Lin Htet (2500IT10001)

Review method: AI-assisted static code analysis, subject to student verification.

- **Group 2 findings:** The script implements product retrieval, cart creation, multiple line-item additions, shipping address updates and shipping option retrieval. It uses 15 virtual users and synthetic customer data through SharedArray.

- **Group 3 findings:** The script implements customer registration, customer profile creation and login authentication using 10 virtual users. It generates unique test email addresses and validates authentication tokens.

- **Identified issues:** Group 2 does not verify inventory availability before selecting product variants. Group 3 requires runtime verification of authentication endpoints and a cleanup strategy for generated test accounts.

- **Recommended improvements:** Add inventory-aware variant selection, improve error diagnostics, validate shipping option availability and verify authentication endpoints before performance execution.

- **Review conclusion:** Both scripts have successfully passed k6 inspection. Runtime performance, API behavior and SLA compliance remain unverified.
