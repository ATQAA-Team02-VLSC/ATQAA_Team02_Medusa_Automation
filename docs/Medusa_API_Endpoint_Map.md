# Medusa API Endpoint Map — ATQAA Team 02

**Project:** ATQAA Team 02 Medusa Automation  
**Environment:** Medusa staging (Render)  
**Source:** `postman/collections/Medusa Endpoint Map Copy.postman_collection(1).json`  
**Coverage:** 15 requests implemented in the Postman collection, plus 5 additional CRUD/fulfillment routes recorded in the Jira endpoint-planning notes (20 unique mapped routes total).

This map documents the 15 requests in the team's current Postman collection. Paths use Postman variables; replace them through the selected Postman environment/collection variables rather than hard-coding secrets.

## Authentication and configuration

- Store API requests use the `x-publishable-api-key: {{publishable_api_key}}` header.
- Admin requests use the admin base URL and the admin authentication flow. The login request uses `{{admin_email}}` and `{{admin_password}}`; keep real credentials and access tokens out of Git.
- Base URL variables used by the collection: `{{baseUrl}}` for Store API and `{{adminBaseUrl}}` for Admin API.
- Dynamic identifiers are populated during the workflow, including `region_id`, `variant_id`, `cart_id`, `line_item_id`, `shipping_option_id`, `payment_collection_id`, and `order_id`.

## Endpoint inventory

### 1. Setup

| # | Request | Method and path | Request payload |
|---|---|---|---|
| 1 | Get Regions | `GET {{baseUrl}}/store/regions` | None |
| 2 | Get Products | `GET {{baseUrl}}/store/products?region_id={{region_id}}` | None |

### 2. Cart

| # | Request | Method and path | Request payload |
|---|---|---|---|
| 3 | Create Cart | `POST {{baseUrl}}/store/carts` | `{"region_id":"{{region_id}}"}` |
| 4 | Update Cart | `POST {{baseUrl}}/store/carts/{{cart_id}}` | `{"email":"test@example.com","shipping_address":{"first_name":"Test","last_name":"User","address_1":"123 Nguyen Hue","city":"Ho Chi Minh City","country_code":"vn","postal_code":"700000","phone":"0900000000"},"billing_address":{"first_name":"Test","last_name":"User","address_1":"123 Nguyen Hue","city":"Ho Chi Minh City","country_code":"vn","postal_code":"700000","phone":"0900000000"}}` |
| 5 | Add Line Item | `POST {{baseUrl}}/store/carts/{{cart_id}}/line-items` | `{"variant_id":"{{variant_id}}","quantity":1}` |
| 6 | Get Cart | `GET {{baseUrl}}/store/carts/{{cart_id}}` | None |

### 3. Shipping

| # | Request | Method and path | Request payload |
|---|---|---|---|
| 7 | Get Shipping Options | `GET {{baseUrl}}/store/shipping-options?cart_id={{cart_id}}` | None |
| 8 | Add Shipping Method | `POST {{baseUrl}}/store/carts/{{cart_id}}/shipping-methods` | `{"option_id":"{{shipping_option_id}}"}` |

### 4. Checkout

| # | Request | Method and path | Request payload |
|---|---|---|---|
| 9 | Create Payment Collection | `POST {{baseUrl}}/store/payment-collections` | `{"cart_id":"{{cart_id}}"}` |
| 10 | Create Payment Session | `POST {{baseUrl}}/store/payment-collections/{{payment_collection_id}}/payment-sessions` | `{"provider_id":"pp_system_default"}` |
| 11 | Complete Cart | `POST {{baseUrl}}/store/carts/{{cart_id}}/complete` | None |

### 5. Admin

| # | Request | Method and path | Request payload |
|---|---|---|---|
| 12 | Admin Login | `POST {{adminBaseUrl}}/auth/user/emailpass` | `{"email":"{{admin_email}}","password":"{{admin_password}}"}` |
| 13 | Get Admin Order Detail | `GET {{adminBaseUrl}}/admin/orders/{{order_id}}` | None |
| 14 | Get Admin Orders | `GET {{adminBaseUrl}}/admin/orders` | None |
| 15 | Create Admin Fulfillment | `POST {{adminBaseUrl}}/admin/orders/{{order_id}}/fulfillments` | `{"items":[{"id":"{{line_item_id}}","quantity":1}]}` |

## Suggested execution order

1. Run **Get Regions**, then **Get Products** to obtain the region and variant identifiers.
2. Run the Cart requests to create and populate a cart. Run **Update Cart** if checkout address/contact data is required.
3. Retrieve shipping options and add a shipping method.
4. Create the payment collection and payment session, then complete the cart.
5. Log in through Admin, retrieve the order, and use the fulfillment request only with a valid order ID and its matching line-item ID.

## Notes and test evidence

- The Postman collection contains request-level test scripts for selected successful responses and dynamically stores identifiers for later requests.
- A successful API response should be checked in Postman; do not infer payment capture or delivery from order creation alone.
- The team has previously exercised the Store workflow through order creation and the Admin fulfillment workflow in staging. Those test runs are evidence in the team's working history, not a guarantee that the staging data or credentials remain unchanged.
- Use test customer data only. Never commit real passwords, publishable keys, bearer tokens, or other credentials.


## Additional routes in the Jira endpoint-planning notes

The following routes were also recorded in the team's Jira endpoint-mapping comment. They are included for coverage planning, but are **not currently present in the 15-request Postman collection inspected for this document**. Add and verify them in Postman before marking them as executed. The planning note did not include request bodies for these routes, so payloads are marked as not specified rather than guessed.

| # | Group | Method and path | Request payload / status |
|---|---|---|---|
| 16 | Cart | `POST {{baseUrl}}/store/carts/{{cart_id}}/line-items/{{line_item_id}}` | Not specified in Jira planning note; not in current collection |
| 17 | Cart | `DELETE {{baseUrl}}/store/carts/{{cart_id}}/line-items/{{line_item_id}}` | None expected for delete; not in current collection |
| 18 | Admin Orders | `POST {{adminBaseUrl}}/admin/orders/{{order_id}}` | Not specified in Jira planning note; not in current collection |
| 19 | Admin Orders | `POST {{adminBaseUrl}}/admin/orders/{{order_id}}/cancel` | Not specified in Jira planning note; not in current collection |
| 20 | Shipping (Admin) | `POST {{adminBaseUrl}}/admin/orders/{{order_id}}/fulfillments/{{fulfillment_id}}/shipments` | Not specified in Jira planning note; not in current collection |

**Count note:** The Jira planning note lists 17 endpoints, while the Postman collection contributes 15 requests. Five of the planned endpoints above are additional to the collection; the collection also contains the two setup requests (Get Regions and Get Products) and the Admin Login request. Therefore, the combined inventory contains 20 unique routes, not 22. This count is based on de-duplicating the actual paths.

## Jira/GitHub traceability

This endpoint map is maintained in the ATQAA Team 02 repository. Commits that update this document should reference the relevant Jira issue key so the GitHub for Atlassian integration can associate repository changes with Jira work items.
