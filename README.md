# ATQAA_Team02_Medusa_Automation

Quality Engineering automation repository for the Medusa.js staging platform.

## Team role matrix

| Member | Role | Responsibilities |
|---|---|---|
| Student A — Kyi Phyu Aung Myo | Lead QE & Playwright Specialist | Web UI Page Object Model (POM), storefront/admin end-to-end testing, checkout, admin fulfillment, CI/CD |
| Student B — Shun Latt Hnin | API Automation Engineer | Postman collections, dynamic API chaining, Newman CLI |
| Student C — Thar Lin Htet | Synthetic Data & Performance Specialist | GDPR-safe synthetic data (1,000+ records), k6 load testing |

## Repository structure

- `.github/workflows/` — GitHub Actions workflows
- `k6/data/` — data used by performance tests
- `k6/scripts/` — k6 load and stress test scripts
- `playwright/pages/` — reusable Page Object Model classes
- `playwright/tests/` — Playwright test specifications
- `postman/collections/` — Medusa API request collections
- `postman/environments/` — Postman environment templates
- `docs/` — endpoint map and project documentation
- `evidence/` — API execution screenshots and test evidence
- `reports/` — generated test reports

## Sprint 1 API mapping

See [Medusa API Endpoint Map](docs/Medusa_API_Endpoint_Map.md) for 20 unique mapped Medusa API routes. The current Postman collection implements 15 requests; five additional CRUD/fulfillment routes from the Jira planning notes are listed separately for follow-up verification.

## Security

Do not commit real credentials, access tokens, publishable keys, or private environment values. Use local Postman environment values or GitHub Actions secrets.
