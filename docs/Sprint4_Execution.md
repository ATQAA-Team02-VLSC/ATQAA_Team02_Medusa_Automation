# Sprint 4 regression execution

Use the credential-bearing environment locally only. Download the collection and CSV from postman/collections/Team02_Sprint4_DDT_CRUD_Negative.json and postman/data/test_data_checkout.csv. Run from Downloads:

```powershell
newman run "Team02_Sprint4_DDT_CRUD_Negative.json" -e "Medusa_Render_Staging_Env Copy.postman_environment.json" -d "test_data_checkout.csv" --bail
```

The 500 ms SLA is unchanged. Bail stops on a failed assertion, including SLA, so subsequent coverage may remain unexecuted. Do not interpret skipped tests as passing. For HTML evidence install `npm install -g newman-reporter-htmlextra` and append `-r cli,htmlextra --reporter-htmlextra-export Sprint4-private.html --reporter-htmlextra-skipSensitiveData`. Keep report local until reviewed for secrets and personal data. Never commit the populated environment.

Admin draft order lifecycle and 403 require a verified API contract, isolated records and a restricted-role account; not implemented or executed. 400/422 acceptance is provisional pending contract verification. Existing MiniLab 02 Newman evidence: 12/13 passed, create cart 778 ms vs <500 ms. No Sprint 4 live result claimed.
