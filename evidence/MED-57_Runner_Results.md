# MED-57 — Live Postman Runner evidence

Collection: Medusa Endpoint Map Copy 2
Environment: Medusa_Render_Staging_Env Copy
Target: Medusa Render staging

| Metric | Baseline | Final |
|---|---:|---:|
| Passed assertions | 13 | 19 |
| Failed | 0 | 0 |
| Errors | 0 | 0 |
| Duration (s) | 28.244 | 36.310 |
| Average response (ms) | 1837 | 2514 |

Final run: one iteration, 14 requests shown, all HTTP 200. Fulfillment excluded. GET Products and POST Create Cart each gained three passing assertions: HTTP 200, valid JSON, required ID present.

Verified requests: GET Regions, GET Products, POST Create Cart, POST Update Cart, POST Add Line Item, GET Cart, GET Shipping Options, POST Add Shipping Method, POST Create Payment Collection, POST Create Payment Session, POST Complete Cart, POST Admin Login, GET Admin Order Detail, GET Admin Orders.

Source: three user-supplied final Runner screenshots (12:53:23 AM local, following Dec 4 baseline). This is a transcription, not a native Runner export. Original screenshots not embedded. No credentials or response bodies included. No comprehensive business-rule or fulfillment validation claimed.
