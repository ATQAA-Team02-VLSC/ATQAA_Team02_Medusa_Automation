# Thar — LAB 03_EX catalog baseline

Student-provided Windows Chromium logs, one worker, zero retries. AI-assisted code requires Thar review.

THAR-01 passed 2.1s; THAR-02 failed 27.2s; THAR-03 failed 3.9s. Total 1/3 passed, 36.4s.

THAR-02: sortBy=price_asc URL assertion passed; combined price predicate timed out. Snapshot shows ten cards, four without displayed prices (Shirataki Noodles, Japanese Shadowing Practice Book, PlayStation 5, D-7000). Six visible prices ascending: VND 250000, 500000, 550000, 690000, 3800000, 13500000. Original predicate required one price per card; selector match count not independently verified. Missing-price cause and expected behavior unconfirmed. Visible prices are sorted in snapshot, but full automated test remains failed.

THAR-03: nonexistent product navigation returned HTTP 500 instead of expected 404. Potential defect; root cause unconfirmed. Original assertions retained. Raw reports local, not uploaded. Three-pass criterion unmet.
