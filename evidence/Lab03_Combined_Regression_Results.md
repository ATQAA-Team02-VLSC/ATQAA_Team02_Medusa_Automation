# Lab03 combined regression — 10 December 2026
Reported local Playwright execution: 22 passed, 0 failed, 0 skipped, 6.3 minutes, one worker, retries disabled. Chromium and Firefox each 11/11.

| TC | Chromium seconds | Firefox seconds |
|---|---:|---:|
|01|3.4|5.3|
|02|10.5|10.6|
|03|11.1|17.2|
|04|15.6|15.1|
|05|10.3|7.1|
|06|3.9|7.5|
|07|35.5|34.5|
|08|18.8|16.1|
|09|22.3|20.8|
|10|12.3|15.7|
|11|13.1|15.2|

Separate intentional failure: Chromium 8.9s, nonexistent heading assertion timed out at 5000ms, line 11. Screenshot, video, trace and error context generated. Trace Viewer screenshot confirms failure. Script moved outside normal testDir locally. Five image HTTP 400 errors involving localhost:9000 URLs observed separately; root cause unconfirmed.

Scope: TC07 review only, manual order #304 placement and capture separately verified; TC11 read-only hardcoded order verification, exact financial row assertions and dynamic linkage pending. Earlier transient failures not erased by successful rerun. Raw reports remain local; this is a summary of user-reported execution, not independent CI verification. No sprint closure.
