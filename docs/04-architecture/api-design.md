# SHAAJ — API Design Specification

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-API-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 05 — System Design |
| Prepared | 12 December 2026 |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes this specification. Open implementation decisions, candidate permissions and verification
obligations retain their stated status. Architecture selections describe intended behavior; they do not certify
implemented or deployed capabilities.

## Table of Contents

- [1. Scope and Contract Status](#1-scope-and-contract-status)
  - [1.1 Audiences, base path and version](#11-audiences-base-path-and-version)
  - [1.2 Operation inventory](#12-operation-inventory)
- [2. Shared Contract Conventions](#2-shared-contract-conventions)
  - [2.1 Authentication and authorization](#21-authentication-and-authorization)
  - [2.2 Data representations and input semantics](#22-data-representations-and-input-semantics)
  - [2.3 Pagination, filtering and cache behavior](#23-pagination-filtering-and-cache-behavior)
  - [2.4 Responses, errors and asynchronous outcomes](#24-responses-errors-and-asynchronous-outcomes)
  - [2.5 Idempotency and transaction semantics](#25-idempotency-and-transaction-semantics)
- [3. Operation Catalog](#3-operation-catalog)
  - [3.1 Identity and customer accounts](#31-identity-and-customer-accounts)
  - [3.2 Public catalog and content](#32-public-catalog-and-content)
  - [3.3 Cart, checkout and own orders](#33-cart-checkout-and-own-orders)
  - [3.4 Staff catalog and inventory](#34-staff-catalog-and-inventory)
  - [3.5 Staff orders and finance](#35-staff-orders-and-finance)
  - [3.6 Staff after-sales and access management](#36-staff-after-sales-and-access-management)
  - [3.7 Marketing, content and reporting](#37-marketing-content-and-reporting)
  - [3.8 Provider events and health probes](#38-provider-events-and-health-probes)
- [4. Critical Contract Examples](#4-critical-contract-examples)
  - [4.1 Quote, checkout and conflict recovery](#41-quote-checkout-and-conflict-recovery)
  - [4.2 Financial recovery and scoped data](#42-financial-recovery-and-scoped-data)
  - [4.3 Webhook receipt and processing](#43-webhook-receipt-and-processing)
- [5. Contract Delivery and Assurance](#5-contract-delivery-and-assurance)
  - [5.1 OpenAPI, clients and compatibility](#51-openapi-clients-and-compatibility)
  - [5.2 Contract verification and requirement coverage](#52-contract-verification-and-requirement-coverage)
  - [5.3 Pending operations and design decisions](#53-pending-operations-and-design-decisions)
- [References](#references)

## 1. Scope and Contract Status

### 1.1 Audiences, base path and version

The Next.js customer storefront and administration portal consume the NestJS resource-oriented API under `/api/v1`.
The 19 logical backend modules and their boundaries are defined in SDD; API handlers invoke authorized application
commands/queries, not arbitrary persistence writes. Orders, checkout, inventory, payments, fulfillment, after-sales,
access control and finance remain independently governed. Cross-module transaction propagation and checkout
orchestration ownership remain unresolved (SDD/DBD). External adapters and a PostgreSQL-backed worker handle durable
integration intent and reconciliation outside local transactions; API acceptance is not external success. No
microservices or independent message broker introduced. Browser clients never possess provider credentials or direct
database access. Only mock/sandbox payments and mock/authorized manual courier paths are in demo scope.

```mermaid
flowchart LR
  C[Customer storefront] --> A[REST API v1]
  S[Administration portal] --> A
  A --> G[Audience, scope and state guards]
  G --> M[Application commands and queries]
  M --> D[(PostgreSQL)]
  M --> J[Durable jobs and outbox]
  J --> W[Worker and adapters]
  W --> P[Mock or sandbox provider]
  P --> V[Verified integration events]
  V --> M
```

Diagram is a conceptual reconstruction; not a deployment or module ownership decision.

All operation paths below are relative to `/api/v1`. `:id` denotes a path parameter; OpenAPI will use `{id}`. This is
a logical design contract. Exact DTO requiredness, bounds, response schemas and error codes must be frozen and
verified per implementation slice before a client depends on them. An approved specification can contain an explicitly
pending physical wire decision; no candidate status or field is presented as implemented.

Health probe exposure and provider callback routing require deployment-specific validation. Customer, guest, staff,
provider and infrastructure audiences are separate. A listed route grants no authority.

### 1.2 Operation inventory

| Endpoint group | Grouped path entries | Method/path operations |
| --- | ---: | ---: |
| Authentication and customer API | 15 | 18 |
| Public catalog API | 11 | 11 |
| Shopping and checkout API | 17 | 18 |
| Administration API — Catalog and inventory | 16 | 21 |
| Administration API — Orders and finance | 18 | 19 |
| Administration API — After-sales and management | 17 | 20 |
| Optional marketing and reporting API | 10 | 13 |
| Integration endpoints | 4 | 4 |
| **Total** | **108** | **124** |

The catalog contains 124 distinct method/path operations grouped from 108 path entries. EP-G01–020 track additional
contract decisions. Optional operations retain SRS priorities; route presence does not make them MVP scope.

#### Operation directory

| Operation | Method | Relative path | Purpose |
| --- | --- | --- | --- |
| [API-001](#api-001) | POST | `/auth/register` | Register a customer. |
| [API-002](#api-002) | POST | `/auth/verify-email` | Verify email. |
| [API-003](#api-003) | POST | `/auth/resend-verification` | Resend email verification. |
| [API-004](#api-004) | POST | `/auth/login` | Authenticate a customer. |
| [API-005](#api-005) | POST | `/auth/logout` | Revoke the current session. |
| [API-006](#api-006) | GET | `/auth/session` | Read current session context. |
| [API-007](#api-007) | POST | `/auth/forgot-password` | Request password recovery. |
| [API-008](#api-008) | POST | `/auth/reset-password` | Reset a password. |
| [API-009](#api-009) | POST | `/auth/change-password` | Change own password. |
| [API-010](#api-010) | POST | `/auth/staff/login` | Start staff authentication. |
| [API-011](#api-011) | POST | `/auth/staff/mfa/verify` | Verify staff MFA. |
| [API-012](#api-012) | POST | `/auth/staff/mfa/enroll` | Enroll staff MFA. |
| [API-013](#api-013) | GET | `/me/profile` | Read own profile. |
| [API-014](#api-014) | PATCH | `/me/profile` | Update own profile. |
| [API-015](#api-015) | GET | `/me/addresses` | List own addresses. |
| [API-016](#api-016) | POST | `/me/addresses` | Create own saved address. |
| [API-017](#api-017) | PATCH | `/me/addresses/:id` | Update own saved address. |
| [API-018](#api-018) | DELETE | `/me/addresses/:id` | Remove own saved address. |
| [API-019](#api-019) | GET | `/products` | List published products. |
| [API-020](#api-020) | GET | `/products/:slug` | Read a published product. |
| [API-021](#api-021) | GET | `/products/:slug/availability` | Read public variant availability. |
| [API-022](#api-022) | GET | `/categories` | List visible categories. |
| [API-023](#api-023) | GET | `/categories/:slug/products` | List category products. |
| [API-024](#api-024) | GET | `/collections` | List visible collections. |
| [API-025](#api-025) | GET | `/collections/:slug/products` | List collection products. |
| [API-026](#api-026) | GET | `/search` | Search published products. |
| [API-027](#api-027) | GET | `/content/homepage` | Read published homepage content. |
| [API-028](#api-028) | GET | `/content/pages/:slug` | Read a published content page. |
| [API-029](#api-029) | GET | `/delivery-zones` | Read serviceable delivery zones. |
| [API-030](#api-030) | GET | `/cart` | Read own cart. |
| [API-031](#api-031) | POST | `/cart/items` | Add a cart item. |
| [API-032](#api-032) | PATCH | `/cart/items/:id` | Change cart item quantity. |
| [API-033](#api-033) | DELETE | `/cart/items/:id` | Remove one cart item. |
| [API-034](#api-034) | DELETE | `/cart/items` | Clear own cart. |
| [API-035](#api-035) | POST | `/cart/merge` | Merge a guest cart. |
| [API-036](#api-036) | POST | `/checkout/quote` | Calculate an authoritative quote. |
| [API-037](#api-037) | POST | `/checkout/orders` | Place an order. |
| [API-038](#api-038) | GET | `/me/orders` | List own orders. |
| [API-039](#api-039) | GET | `/me/orders/:id` | Read own order. |
| [API-040](#api-040) | POST | `/orders/:id/cancel` | Request eligible cancellation. |
| [API-041](#api-041) | POST | `/orders/:id/payment-attempts` | Initiate an eligible payment attempt. |
| [API-042](#api-042) | GET | `/orders/:id/payment-status` | Read authoritative payment status. |
| [API-043](#api-043) | POST | `/guest-orders/access-request` | Request guest order verification. |
| [API-044](#api-044) | POST | `/guest-orders/verify-access` | Verify guest order access. |
| [API-045](#api-045) | GET | `/guest-orders/:orderNumber` | Read the verified guest order. |
| [API-046](#api-046) | POST | `/orders/:id/return-requests` | Request a return or exchange. |
| [API-047](#api-047) | GET | `/orders/:id/return-requests` | Read own after-sales progress. |
| [API-048](#api-048) | GET | `/admin/products` | List staff catalog. |
| [API-049](#api-049) | POST | `/admin/products` | Create a draft product. |
| [API-050](#api-050) | GET | `/admin/products/:id` | Read staff product detail. |
| [API-051](#api-051) | PATCH | `/admin/products/:id` | Update a product. |
| [API-052](#api-052) | POST | `/admin/products/:id/publish` | Publish a product. |
| [API-053](#api-053) | POST | `/admin/products/:id/unpublish` | Unpublish a product. |
| [API-054](#api-054) | POST | `/admin/products/:id/archive` | Archive a product. |
| [API-055](#api-055) | GET | `/admin/products/:id/variants` | List product variants. |
| [API-056](#api-056) | POST | `/admin/products/:id/variants` | Create a product variant. |
| [API-057](#api-057) | PATCH | `/admin/variants/:id` | Update a variant. |
| [API-058](#api-058) | GET | `/admin/categories` | List staff categories. |
| [API-059](#api-059) | POST | `/admin/categories` | Create a category. |
| [API-060](#api-060) | PATCH | `/admin/categories/:id` | Update a category. |
| [API-061](#api-061) | GET | `/admin/collections` | List staff collections. |
| [API-062](#api-062) | POST | `/admin/collections` | Create a collection. |
| [API-063](#api-063) | PATCH | `/admin/collections/:id` | Update a collection. |
| [API-064](#api-064) | GET | `/admin/inventory` | Read scoped inventory. |
| [API-065](#api-065) | GET | `/admin/inventory/:variantId/movements` | Read SKU movement history. |
| [API-066](#api-066) | POST | `/admin/inventory/receipts` | Receive inventory. |
| [API-067](#api-067) | POST | `/admin/inventory/adjustments` | Adjust inventory. |
| [API-068](#api-068) | POST | `/admin/media/uploads` | Create a product-media upload. |
| [API-069](#api-069) | GET | `/admin/orders` | List operational orders. |
| [API-070](#api-070) | GET | `/admin/orders/:id` | Read operational order detail. |
| [API-071](#api-071) | POST | `/admin/orders/:id/confirm` | Confirm an eligible order. |
| [API-072](#api-072) | POST | `/admin/orders/:id/process` | Start order processing. |
| [API-073](#api-073) | POST | `/admin/orders/:id/pack` | Pack an order. |
| [API-074](#api-074) | POST | `/admin/orders/:id/cancel` | Cancel an eligible order. |
| [API-075](#api-075) | POST | `/admin/orders/:id/exception-cancel` | Apply packed cancellation exception. |
| [API-076](#api-076) | POST | `/admin/orders/:id/shipments` | Create a shipment booking. |
| [API-077](#api-077) | POST | `/admin/shipments/:id/handover` | Record actual handover. |
| [API-078](#api-078) | POST | `/admin/shipments/:id/tracking-events` | Record tracking evidence. |
| [API-079](#api-079) | GET | `/admin/payments` | List payment records. |
| [API-080](#api-080) | POST | `/admin/payments/:id/reconcile` | Reconcile a payment. |
| [API-081](#api-081) | GET | `/admin/settlements` | List settlement evidence. |
| [API-082](#api-082) | POST | `/admin/settlements` | Record a settlement. |
| [API-083](#api-083) | GET | `/admin/reconciliation-cases` | List reconciliation cases. |
| [API-084](#api-084) | POST | `/admin/reconciliation-cases/:id/resolve` | Resolve a reconciliation case. |
| [API-085](#api-085) | GET | `/admin/refunds` | List refund operations. |
| [API-086](#api-086) | POST | `/admin/refund-obligations/:id/approve` | Approve a refund commitment. |
| [API-087](#api-087) | POST | `/admin/refunds/:id/execute` | Execute an approved refund. |
| [API-088](#api-088) | GET | `/admin/return-requests` | List return cases. |
| [API-089](#api-089) | GET | `/admin/return-requests/:id` | Read a return case. |
| [API-090](#api-090) | POST | `/admin/return-requests/:id/approve` | Approve eligible return quantities. |
| [API-091](#api-091) | POST | `/admin/return-requests/:id/reject` | Reject a return request. |
| [API-092](#api-092) | POST | `/admin/return-requests/:id/receive` | Record returned-item receipt. |
| [API-093](#api-093) | POST | `/admin/return-items/:id/inspect` | Inspect returned items. |
| [API-094](#api-094) | POST | `/admin/return-items/:id/exchanges` | Allocate an eligible replacement. |
| [API-095](#api-095) | POST | `/admin/exchanges/:id/dispatch` | Dispatch a replacement. |
| [API-096](#api-096) | GET | `/admin/customers` | Search scoped customer records. |
| [API-097](#api-097) | GET | `/admin/customers/:id` | Read scoped customer details. |
| [API-098](#api-098) | GET | `/admin/staff` | List staff records. |
| [API-099](#api-099) | POST | `/admin/staff` | Create a staff identity. |
| [API-100](#api-100) | PATCH | `/admin/staff/:id` | Update staff lifecycle. |
| [API-101](#api-101) | PUT | `/admin/staff/:id/roles` | Apply an authorized role set. |
| [API-102](#api-102) | GET | `/admin/permissions` | Read allowed permission vocabulary. |
| [API-103](#api-103) | GET | `/admin/settings` | Read scoped settings. |
| [API-104](#api-104) | PATCH | `/admin/settings` | Change authorized setting keys. |
| [API-105](#api-105) | GET | `/admin/audit-logs` | Read scoped audit history. |
| [API-106](#api-106) | GET | `/admin/privileged-approvals` | List scoped privileged approvals. |
| [API-107](#api-107) | POST | `/admin/privileged-approvals` | Request privileged role approval. |
| [API-108](#api-108) | GET | `/admin/coupons` | List coupons. |
| [API-109](#api-109) | POST | `/admin/coupons` | Create a coupon. |
| [API-110](#api-110) | PATCH | `/admin/coupons/:id` | Update a coupon. |
| [API-111](#api-111) | GET | `/admin/campaigns` | List merchandising campaigns. |
| [API-112](#api-112) | POST | `/admin/campaigns` | Create a campaign. |
| [API-113](#api-113) | PATCH | `/admin/campaigns/:id` | Update a campaign. |
| [API-114](#api-114) | GET | `/admin/content/banners` | List content banners. |
| [API-115](#api-115) | POST | `/admin/content/banners` | Create a banner. |
| [API-116](#api-116) | PATCH | `/admin/content/banners/:id` | Update a banner. |
| [API-117](#api-117) | GET | `/admin/reports/sales` | Read sales reports. |
| [API-118](#api-118) | GET | `/admin/reports/inventory` | Read inventory reports. |
| [API-119](#api-119) | GET | `/admin/reports/finance` | Read finance reports. |
| [API-120](#api-120) | GET | `/admin/reports/export` | Export an authorized report. |
| [API-121](#api-121) | POST | `/integrations/payments/:provider/events` | Receive payment-provider events. |
| [API-122](#api-122) | POST | `/integrations/couriers/:provider/events` | Receive courier-provider events. |
| [API-123](#api-123) | GET | `/health/live` | Report process liveness. |
| [API-124](#api-124) | GET | `/health/ready` | Report dependency readiness. |

## 2. Shared Contract Conventions

### 2.1 Authentication and authorization

Public reads expose published content only. Public identity/recovery entry is abuse-limited; credential completion
requires valid one-time proof. Customer session is opaque, hashed at rest, secure HttpOnly host-only cookie,
SameSite=Lax with independent CSRF validation. Staff audience separate; appropriate MFA before privilege. Guest cart
ownership is not guest order authorization. Guest order access uses matching order number/email with generic response,
single-use proof and exact order-scoped session; initial guest checkout proof binding is unresolved (A08-21). An
authenticated principal still needs current account status, appropriate audience, permission, resource scope and
state/invariant guards. Providers use verified adapter identity and trusted independent evidence, not staff sessions;
internal jobs have constrained command authority. CSRF mechanism, cookie names, allowed origin and provider callback
exceptions belong to Security Design, SPIKE-006. No shared unrestricted reviewer super-admin.

Staff action notation follows AUT permission matrix: E/R allow only approved scope; D requires validation before
independent assignment; P and absent grants deny. Mixed GET/write rows are separated below; each method requires its
own authorized scope. Any staff projection not yet specified stays restricted. No API design decision may turn a P
action into an effective grant. AUT remains the authoritative role-cell register; access snapshots below are derived
references, not independent grants.

#### Authorization deployment gate

The action names below are documentary mappings, not executable permission seeds. The per-operation snapshots
summarize AUT permission matrix cells, not new grants. E/R allow only their existing approved scope; D is held from
independent assignment until validation; P and absent grant deny by default. If a contract requires a candidate or
unresolved scope, the affected slice is blocked until explicit approval (not dropped from MVP). Manage/write authority
does not imply a read grant: GET settings, permission discovery and privileged approval list require explicit
read-scope validation. A general role, action mapping or documented success response is never evidence of access. No
customer, guest, provider or worker inherits staff authority. Recheck authorization on replay, read and mutation; role
revocation must take effect on later requests. Security implementation and proof remain Security Design/SPIKE-006
responsibilities.

### 2.2 Data representations and input semantics

Base path: `/api/v1`. register paths are relative to this base. Health endpoint exposure (API prefix vs deployment
route) remains an implementation decision, not a silent rename.

| Attribute | Decision |
| ------------------- | ------------------------------------------------- |
| Protocol | HTTPS |
| Format | JSON |
| Authentication | Secure session cookie |
| API style | Resource-oriented REST |
| Versioning | URI-based version |
| Documentation | OpenAPI |
| Public pagination | Cursor-based, default 24 items |
| Admin pagination | Cursor-based or bounded offset where suitable |
| Error format | Consistent structured problem responses |
| Request correlation | Request ID |
| Monetary amounts | Decimal strings in minor units |
| Dates | ISO 8601 |
| Mutating operations | Server-side validation and applicable idempotency |

**Design elaboration (exact wire choices pending):** Prefer consistent documented response shapes for resources and
collections; decide exact pagination envelope, cursor encoding/expiry and error field schema before generating
OpenAPI. Public default 24, bounded admin pagination; no arbitrary unbounded export. Use ISO 8601 instants; report
date filters interpret Asia/Dhaka start-inclusive/end-exclusive periods. Money is string-encoded integer minor units
(e.g. `"196000"` ), not a decimal BDT amount or floating point. Parse and validate integer string range; no JSON
BigInt. No client total is authoritative. Distinguish order number, resource UUID, provider reference and operation
identity. Convert `:id` notation to `{id}` in OpenAPI, without changing route semantics. Apply the request ID and redaction rules in [section 2.4](#24-responses-errors-and-asynchronous-outcomes).

IDs are UUIDs unless an explicitly public slug, order number, external reference, operation identity or illustrative
placeholder is intended. Quantity is an integer, money an integer minor-unit string, time an ISO 8601 instant, and
enumerations allowlisted. Path IDs, query filters, cookie audience, CSRF proof and applicable operation identity are
part of the input even when not repeated. No raw database entity serialization; response fields must be explicitly
allowlisted. Request bodies are logical inputs (not approved JSON field names). GETs have no body or business side
effects. For private responses use no shared cache; public caching must not make availability or policy version stale.
Exact cursor envelope, conditional-write schema, default errors per operation and DTO names must be
decided and checked before implementing that slice.

Each operation below lists method-specific logical input/output, candidate success status, access mapping, relevant
required constraints and planned verification. Every operation inherits valid-input, malformed-input, authorization
and foreign-resource-ID tests where relevant, safe redaction and rate-limit checks, plus replay/concurrency/rollback
for applicable mutations. No listed status or response field expands an access grant. Where a row groups multiple
actions, authorize the exact requested action and resource, not their union; ambiguous projections remain denied.

Request contracts distinguish omitted, null and empty values explicitly. Omission must not clear a stored field unless
the operation specifies that meaning; null is accepted only where the reviewed schema allows it. Required path, query,
body, cookie and header inputs must be declared in OpenAPI. Reject invalid integer strings, quantity bounds, unknown
enum values and forbidden fields. Examples illustrate business flow and are not complete schemas.

### 2.3 Pagination, filtering and cache behavior

- Validate DTOs and allowlisted fields server-side; reject unsupported or forbidden state/role/amount fields. No mass
  assignment or generic status PATCH. Explicit commands for stateful operations. Route-level and resource-level access
  required even on retries or list filters. Distinguish 401/403/404 concealment; define safe generic responses for
  account and guest access.
- Published product views can show zero stock but cannot sell unavailable variants.
  Category/size/color/price/availability filters must match the same eligible variant. Public cursor stable with
  deterministic ID tie-breaker. Preserve English UI/Bengali Unicode text and local address/contact validation. No
  claim of verified Bengali stemming.
- Public cache allowed for published content with invalidation; fresh availability; no shared cache for checkout,
  order/payment status or private data. Search/catalog latency and checkout p95 are SRS targets, not verified results.
  Conditional writes and concurrency use DBD; API version/cart version/preconditions to be designed, not invented.
- Async processing may use 202 only when durable work accepted; acceptance does not mean successful payment, refund or
  courier handover. Status polling or query resource to be specified. Keep external provider errors sanitized; use
  structured problem codes for state, validation, idempotency and stock conflicts. Do not expose stack traces, PII,
  tokens or credentials. Health routes return minimal status only.

### 2.4 Responses, errors and asynchronous outcomes

The foundation exposes `GET /api/v1/health` as a liveness check. It returns HTTP 200 with `application/json` and
a single required field, `{"status":"ok"}`. PostgreSQL readiness is verified separately. The existing `GET /`
returns the starter greeting. Versioned operations return their documented JSON shape directly. HTTP 204 has an empty body.

The API creates a UUID for each request, sends it as `X-Request-Id`, and uses the same ID in the problem body and
server error log. It assigns its own ID regardless of the incoming header value. Server error logs include the status,
problem code and correlation ID. They omit exception text, stack traces, and request data.

Errors use [Problem Details](https://www.rfc-editor.org/rfc/rfc9457.html) with `application/problem+json` and
`Cache-Control: no-store`.

| Field | Presence | Meaning |
| --- | --- | --- |
| `type` | Required | Stable `urn:shaaj:problem:<kebab-case-code>` URI |
| `title` | Required | Safe, human-readable summary |
| `status` | Required | Numeric HTTP status, matching the response |
| `code` | Required | Stable machine-readable problem code |
| `requestId` | Required | UUID matching `X-Request-Id` |
| `detail` | Optional per feature contract | Reviewed safe explanation |
| `errors` | Optional per feature contract | Reviewed field issues, each with a field and machine-readable code |

Declare server-side parsers or validation schemas for every input-bearing route. Use Nest's built-in parameter pipes
for simple formats and a reviewed Standard Schema for structured DTOs. Check types, bounds and allowlisted fields
before business processing. Invalid inputs return 400 `BAD_REQUEST`; denied access returns 403 `FORBIDDEN`;
unexpected errors return 500 `INTERNAL_ERROR`. HTTP contract tests exercise a test-only guard for denial. Unmapped
4xx and 5xx statuses use `REQUEST_FAILED` and `SERVER_ERROR` respectively. Feature contracts define the exact
success DTOs, the domain problem codes, and whether either optional field is exposed.

The stock feature uses the following proposed problem example.

```text
{
  "type": "urn:shaaj:problem:insufficient-stock",
  "title": "Insufficient inventory",
  "status": 409,
  "code": "INSUFFICIENT_STOCK",
  "detail": "The requested variant quantity is unavailable.",
  "requestId": "req-example-001",
  "errors": [
    {
      "field": "quantity",
      "code": "STOCK_LIMIT_EXCEEDED"
    }
  ]
}
```

| HTTP status | Usage |
| ----------- | -------------------------------------------------- |
| 200 | Successful read or command |
| 201 | Resource created |
| 202 | Accepted asynchronous processing |
| 204 | Successful operation without response body |
| 400 | Invalid request format |
| 401 | Authentication required |
| 403 | Insufficient permission |
| 404 | Missing resource or protected resource concealment |
| 409 | State, stock or idempotency conflict |
| 422 | Business validation failure |
| 429 | Rate limit exceeded |
| 503 | Temporarily unavailable operation |

Production responses must not expose database errors, raw stack traces, provider credentials or another customer’s
private data.

The problem example is illustrative. The final schema must define required/optional fields and a stable code catalog.
An operation uses only applicable failure classes. Authentication/ownership failures apply to protected resources;
stock conflicts apply to stock-dependent mutations; uniqueness and lifecycle conflicts apply only to their domains. A
durable 202 acceptance is not verified payment, refund, delivery or notification success. Replayed responses must be
reauthorized for the current caller.

### 2.5 Idempotency and transaction semantics

Idempotency prevents repeated requests from creating duplicate business effects.

Customer submits order

Idempotency-Key: checkout-abc123

Principal + operation + key + canonical request hash

#### New operation

Execute once and save result

##### Existing operation

Return prior result or reject payload conflict

| Operation | Idempotency scope |
| ----------------- | --------------------------------------- |
| Checkout | Customer/guest principal + checkout key |
| Stock receiving | Receiving operation ID |
| Payment attempt | Unique merchant reference |
| Payment event | Provider + transaction/event identity |
| Shipment creation | Shipment operation reference |
| Refund execution | Refund operation reference |
| Cart merging | Source cart conversion identity |
| Notification | Business event + recipient + template |

A different payload for the same key produces `409 Conflict`.

The idempotency record and associated local operation commit in the same transaction. If external provider idempotency
is unavailable, reconcile unknown outcomes before retry.

Define operation identity by principal + operation + key + canonical request hash where applicable. Matching completed
retry returns prior effect/result; mismatched payload returns 409. Recheck authorization when returning a prior
result; no response to a revoked or different principal. Persistence of operation and business effects is atomic;
external calls are outside the DB transaction, with durable intent and reconciliation. In-flight duplicate response,
retention/TTL, canonical normalization, key length, and exact replay response status remain decisions (DB-A17). Do not
claim all POST requests require a header; each command has its own approved operation identity and replay semantics.

Use SDD and DBD transaction boundaries and concurrency requirements for reservation, refund commitment, cart merge,
stock receipt, state transitions and durable outbox. Do not keep database transactions open across provider calls.
Preserve immutable order snapshots and independently recorded order, payment, attempt, reservation, shipment, return,
refund and settlement facts. A verified provider result is evidence, not permission to overwrite a state. Exact global
lock order, transaction context propagation, job lease identity, per-unit residual allocation and recovery schemas
remain open. Tests for failure between local commit and provider response must verify that genuine financial facts
survive and effects are not duplicated.

## 3. Operation Catalog

Each record preserves its operation ID and method/path. Inputs and outputs are logical until schema review; success
statuses marked candidate need final contract selection. All operations inherit the contract requirements validation
and security. Verification rows describe required checks, not executed tests. Business-rule associations identify
relevant review areas and do not replace Business Rules, Workflows or Authorization.

Staff access names below link conceptually to the Authorization matrix; E/R retain only their approved scopes, D
requires validation before independent assignment, and P/absent grants deny. When a record names multiple actions,
evaluate the exact action/field requested; the list is not an interchangeable grant union.

### 3.1 Identity and customer accounts

#### API-001

**Purpose:** Register a customer.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/register` |
| Requirements | FR-001 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-001 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Email (string), password (secret), applicable registration fields. |
| Validation and guards | Email/password registration; generic handling of existing identity; verification flow, no session assurance assumed. |
| Success and output | Uniform non-enumerating acknowledgement (candidate 200/202 only when appropriate); response status, body and timing must not reveal whether the account already exists. Verification-required indication only if safe. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-002

**Purpose:** Verify email.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/verify-email` |
| Requirements | FR-003 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-001 |

| Contract element | Specification |
| --- | --- |
| Access | Public credential |
| Logical input | One-time verification proof (secret). |
| Validation and guards | Single-use email credential; expiry, consumption, verification result; no raw token returned. |
| Success and output | 200 permitted result (candidate). Verification result, no proof echoed. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-003

**Purpose:** Resend email verification.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/resend-verification` |
| Requirements | FR-003 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-001 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Email (string). |
| Validation and guards | Email verification resend; generic response and rate limit; no account enumeration. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Generic acknowledgement regardless of account existence. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Rate-limited request and durable notification if eligible; no account/order existence disclosure; exact dedup policy open. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-004

**Purpose:** Authenticate a customer.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/login` |
| Requirements | FR-002, FR-021, FR-022 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-002, UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Email and password; optional existing guest cart identity bound to principal. |
| Validation and guards | Credentials, cookie session, account state; merge guest cart safely; no token in JSON. |
| Success and output | 200 permitted result (candidate). Customer session cookie, safe account summary and merge notices. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Cart conversion identity when merge triggered (CR-006); authentication itself not checkout-key replay. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | SA-TC-014; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-005

**Purpose:** Revoke the current session.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/logout` |
| Requirements | FR-002, FR-082, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-002, UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Session audience unresolved |
| Logical input | Current audience session and CSRF proof. |
| Validation and guards | Revoke current session and clear appropriate cookie; staff logout contract needs explicit audience decision. |
| Success and output | 204 no body or 200 permitted result (choose per DTO). Session revoked and matching cookie cleared. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-006

**Purpose:** Read current session context.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /auth/session` |
| Requirements | FR-002, FR-008, FR-082, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-002, UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Session audience unresolved |
| Logical input | Current audience session cookie. |
| Validation and guards | Return minimal session/account assurance and capability projection; no session secret; audience separation. |
| Success and output | 200 permitted result (candidate). Minimal authentication status, account assurance and allowed capability summary. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-007

**Purpose:** Request password recovery.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/forgot-password` |
| Requirements | FR-004 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-002 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Email (string). |
| Validation and guards | Recovery request generic response, rate limiting; no identity disclosure. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Generic acknowledgement, eligible recovery delivery scheduled. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Rate-limited request and durable notification if eligible; no account/order existence disclosure; exact dedup policy open. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-008

**Purpose:** Reset a password.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/reset-password` |
| Requirements | FR-004, FR-008 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-002 |

| Contract element | Specification |
| --- | --- |
| Access | Public credential |
| Logical input | One-time reset proof and new password (secrets). |
| Validation and guards | Single-use reset credential and new password; revoke affected sessions; generic errors. |
| Success and output | 200 permitted result (candidate). Reset result, old sessions revoked. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-009

**Purpose:** Change own password.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/change-password` |
| Requirements | FR-008 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-002 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Current and new passwords (secrets). |
| Validation and guards | Current/new password, revoke existing access; session rotation/re-authentication contract pending. |
| Success and output | 200 permitted result (candidate). Password change result, affected sessions revoked. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-010

**Purpose:** Start staff authentication.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/staff/login` |
| Requirements | FR-082, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Staff authentication entry |
| Logical input | Staff credentials. |
| Validation and guards | Credentials; restricted pre-MFA challenge, not full staff session; generic failure. |
| Success and output | 200 permitted result (candidate). Restricted MFA challenge or required enrollment indication, not full session. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-011

**Purpose:** Verify staff MFA.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/staff/mfa/verify` |
| Requirements | FR-082, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Staff MFA challenge |
| Logical input | Challenge proof and TOTP/recovery factor. |
| Validation and guards | Verify challenge and factor; consume challenge, issue correct staff session; replay protection. |
| Success and output | 200 permitted result (candidate). Staff session cookie after valid MFA and minimal assurance summary. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-012

**Purpose:** Enroll staff MFA.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /auth/staff/mfa/enroll` |
| Requirements | FR-082, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Staff enrollment context |
| Logical input | Restricted enrollment context, factor setup/confirmation proof. |
| Validation and guards | Enrollment proof and recovery code handling; enrollment and reset authority separate; no unrestricted session. |
| Success and output | 200 permitted result (candidate). Enrollment challenge or confirmation and one-time recovery-code delivery as appropriate; exact sequence open. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-013

**Purpose:** Read own profile.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /me/profile` |
| Requirements | FR-005 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-003 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Current customer session. |
| Validation and guards | Read the current customer profile through an explicit safe field projection; no role or credential fields. |
| Success and output | 200 permitted result (candidate). Own profile projection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-014

**Purpose:** Update own profile.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /me/profile` |
| Requirements | FR-005 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-003 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Allowlisted editable profile fields. |
| Validation and guards | Update allowlisted fields on the current customer only; no ownership, role or credential assignment. |
| Success and output | 200 permitted result (candidate). Updated own profile. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-015

**Purpose:** List own addresses.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /me/addresses` |
| Requirements | FR-006 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-003 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Current customer, bounded list parameters if needed. |
| Validation and guards | Read only the current customer’s saved addresses; saved-address enhancement is independent of checkout. |
| Success and output | 200 permitted result (candidate). Own saved addresses. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-016

**Purpose:** Create own saved address.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /me/addresses` |
| Requirements | FR-006 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-003 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Valid address fields. |
| Validation and guards | Validate and create an address owned by the current customer; saved-address enhancement only. |
| Success and output | 200 permitted result (candidate). New saved address. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-017

**Purpose:** Update own saved address.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /me/addresses/:id` |
| Requirements | FR-006 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-003 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Address ID, allowlisted address fields. |
| Validation and guards | Update an owned address; preserve historical order and shipment snapshots. |
| Success and output | 200 permitted result (candidate). Updated own address. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-018

**Purpose:** Remove own saved address.

| Operation metadata | Value |
| --- | --- |
| Method and path | `DELETE /me/addresses/:id` |
| Requirements | FR-006 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-003 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Address ID. |
| Validation and guards | Delete an owned saved address only; historical snapshots remain unchanged. |
| Success and output | 204 no body or 200 permitted result (choose per DTO). Deletion acknowledgement, snapshots unchanged. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.2 Public catalog and content

#### API-019

**Purpose:** List published products.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /products` |
| Requirements | FR-010, FR-013, FR-014 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Category, price, size, color, availability, sort and cursor/limit filters. |
| Validation and guards | Published products, category/price/size/color/availability filters, same variant intersection, stable cursor. |
| Success and output | 200 permitted result (candidate). Published product summaries and next cursor. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-020

**Purpose:** Read a published product.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /products/:slug` |
| Requirements | FR-015 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-005 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Product slug. |
| Validation and guards | Published detail, variants, fabric, size guide and images; zero-stock display allowed. |
| Success and output | 200 permitted result (candidate). Published product detail, media, size guide, variant prices/availability. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 404 unavailable public resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-021

**Purpose:** Read public variant availability.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /products/:slug/availability` |
| Requirements | FR-015, FR-074 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-005, UC-019 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Product slug. |
| Validation and guards | Purchasable variant availability projection only; no warehouse costs/reservations exposed. |
| Success and output | 200 permitted result (candidate). Eligible variant availability projection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 404 unavailable public resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-022

**Purpose:** List visible categories.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /categories` |
| Requirements | FR-010 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Optional navigation context. |
| Validation and guards | Published/visible category navigation; hierarchy representation pending. |
| Success and output | 200 permitted result (candidate). Visible category hierarchy. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-023

**Purpose:** List category products.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /categories/:slug/products` |
| Requirements | FR-010, FR-013, FR-014 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Category slug, listing filters, sort and cursor/limit. |
| Validation and guards | Category-scoped listing, same listing rules and pagination. |
| Success and output | 200 permitted result (candidate). Published matching category product summaries and cursor. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 404 unavailable public resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-024

**Purpose:** List visible collections.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /collections` |
| Requirements | FR-011 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Optional bounded navigation/list parameters. |
| Validation and guards | Visible collections; no draft merchandising. |
| Success and output | 200 permitted result (candidate). Visible collection summaries. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-025

**Purpose:** List collection products.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /collections/:slug/products` |
| Requirements | FR-011, FR-013, FR-014 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Collection slug, listing filters, sort and cursor/limit. |
| Validation and guards | Collection membership listing and filters; no duplicate products. |
| Success and output | 200 permitted result (candidate). Published member product summaries and cursor. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 404 unavailable public resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-026

**Purpose:** Search published products.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /search` |
| Requirements | FR-012, FR-013, FR-014 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Search term, listing filters, sort and cursor/limit. |
| Validation and guards | Keyword search plus applicable filters, stable sort; search semantics and cursor TBD. |
| Success and output | 200 permitted result (candidate). Matching published product summaries and cursor. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-027

**Purpose:** Read published homepage content.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /content/homepage` |
| Requirements | FR-009 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-004 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Public request; optional supported locale context. |
| Validation and guards | Published homepage; mandatory navigation/featured display without mandatory CMS. |
| Success and output | 200 permitted result (candidate). Published homepage composition with mandatory navigation and featured display. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-028

**Purpose:** Read a published content page.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /content/pages/:slug` |
| Requirements | FR-094 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-015, UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Page slug. |
| Validation and guards | Published policy/contact/terms content, version; no draft exposure. |
| Success and output | 200 permitted result (candidate). Published page title/content/version. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 404 unavailable public resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-029

**Purpose:** Read serviceable delivery zones.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /delivery-zones` |
| Requirements | FR-025, FR-049 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-007, UC-023 |

| Contract element | Specification |
| --- | --- |
| Access | Public |
| Logical input | Optional area search/filter. |
| Validation and guards | Serviceable area projection and applicable charges; exact zone dataset unresolved. |
| Success and output | 200 permitted result (candidate). Serviceable delivery zone projection and applicable charge (minor units). |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.3 Cart, checkout and own orders

#### API-030

**Purpose:** Read own cart.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /cart` |
| Requirements | FR-020, FR-021 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Own customer or guest cart context. |
| Validation and guards | Items, current subtotal, cart version and eligibility; no stock reservation. |
| Success and output | 200 permitted result (candidate). Cart items, current eligibility/prices, subtotal and version. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-004; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-031

**Purpose:** Add a cart item.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /cart/items` |
| Requirements | FR-017, FR-020 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Variant ID, positive integer quantity, applicable cart version. |
| Validation and guards | Variant and positive quantity; authoritative price/availability, version, new subtotal. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Updated cart/item and authoritative subtotal/version. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-032

**Purpose:** Change cart item quantity.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /cart/items/:id` |
| Requirements | FR-018, FR-019, FR-020 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Cart item ID, positive integer quantity, applicable cart version. |
| Validation and guards | Update an owned cart item quantity; positive integer, authoritative eligibility and cart-version checks. |
| Success and output | 200 permitted result (candidate). Updated cart and subtotal/version. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002/004; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-033

**Purpose:** Remove one cart item.

| Operation metadata | Value |
| --- | --- |
| Method and path | `DELETE /cart/items/:id` |
| Requirements | FR-018, FR-019, FR-020 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Cart item ID, applicable cart version. |
| Validation and guards | Remove an owned cart item under the applicable cart-version guard; no stock allocation is released. |
| Success and output | 204 no body or 200 permitted result (choose per DTO). Updated cart or deletion acknowledgement; no reservation. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-002/004; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-034

**Purpose:** Clear own cart.

| Operation metadata | Value |
| --- | --- |
| Method and path | `DELETE /cart/items` |
| Requirements | FR-019, FR-020 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Own cart context, applicable version. |
| Validation and guards | Clear own cart; no order or reservation change. |
| Success and output | 204 no body or 200 permitted result (choose per DTO). Cleared cart or acknowledgement. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-035

**Purpose:** Merge a guest cart.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /cart/merge` |
| Requirements | FR-021, FR-022 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-006 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own + guest source |
| Logical input | Authenticated target cart, verified guest source cart, conversion identity. |
| Validation and guards | Source conversion identity, target cart, CR-006 cap/current price/notices, atomic replay; originals retained on failure. |
| Success and output | 200 permitted result (candidate). Merged cart, adjusted quantities, current prices and notices. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Source cart conversion identity; atomic merge and same result/no double count. |
| Business-rule associations | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | SA-TC-014; SA-TC-014; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-036

**Purpose:** Calculate an authoritative quote.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /checkout/quote` |
| Requirements | FR-023, FR-024, FR-025, FR-026, FR-027 |
| Release priority | M/S; follow each associated requirement |
| Use cases | UC-007 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Cart version, delivery area, payment method, optional enabled coupon. |
| Validation and guards | Validate current cart, delivery zone, payment method and enabled promotions; quote is not stock allocation. |
| Success and output | 200 permitted result (candidate). Itemized authoritative quote, currency, version and total; no stock hold. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read/revalidate quote; no reservation; quote persistence and expiry open. |
| Business-rule associations | BR-008–012/016–020/024/034; INV-009–012/030. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-004/006/027/028; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-037

**Purpose:** Place an order.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /checkout/orders` |
| Requirements | FR-007, FR-023, FR-024, FR-025, FR-027, FR-028, FR-029, FR-030, FR-031, FR-032, FR-033, FR-077 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-007, UC-008, UC-009, UC-020, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | Own cart |
| Logical input | Quote ID, cart version, customer contact/address, payment method, accepted terms version, checkout key. |
| Validation and guards | Revalidate confirmed quote and cart; claim idempotency; atomically persist order, snapshots and all reservations. Guest follow-up proof remains EP-G09. |
| Success and output | 201 Created; replay status TBD. 201 order ID/number, order/payment state, currency, total and next action. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Principal + checkout key + canonical hash; atomic order/snapshots/reservations and stored result; changed payload 409. |
| Business-rule associations | BR-008–012/016–020/024/034; INV-009–012/030. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-003–007/017/030; SA-TC-001, SA-TC-002, SA-TC-003, SA-TC-017; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-038

**Purpose:** List own orders.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /me/orders` |
| Requirements | FR-040, FR-047 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Customer session, bounded history filters/cursor. |
| Validation and guards | Account-scoped history and receipt projection; pagination; no guest account-wide list. |
| Success and output | 200 permitted result (candidate). Own order history and permitted receipt summary. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-017/019/020/045; INV-016/026. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-018; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-039

**Purpose:** Read own order.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /me/orders/:id` |
| Requirements | FR-040, FR-047, FR-053 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Customer own |
| Logical input | Order ID. |
| Validation and guards | Own detail, receipt and tracking; field-level privacy; receipt format unresolved. |
| Success and output | 200 permitted result (candidate). Own order detail, receipt and tracking projection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-017/019/020/045; INV-016/026. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-017/018; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-040

**Purpose:** Request eligible cancellation.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /orders/:id/cancel` |
| Requirements | FR-046, FR-078, FR-039 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-011, UC-027 |

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order |
| Logical input | Order ID, cancellation reason if applicable, operation identity. |
| Validation and guards | Eligible pre-pack only, safe payment reconciliation and release, refund obligation if applicable; no manager exception. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Cancellation outcome or pending reconciliation; eligible release/refund obligation status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded cancellation transaction; release allocation at most once only after safe payment/booking resolution; obligation and audit preserved. |
| Business-rule associations | BR-013/022/028; CR-001/003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-014/018; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-041

**Purpose:** Initiate an eligible payment attempt.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /orders/:id/payment-attempts` |
| Requirements | FR-032, FR-033, FR-034, FR-035, FR-036, FR-037 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order |
| Logical input | Order ID, eligible payment method/attempt context, operation identity. |
| Validation and guards | Create eligible distinct attempt, remaining 15m window, prior outcome safe; provider return data allowlist. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). New eligible attempt reference, safe provider continuation or pending status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Unique merchant attempt reference; retry only when prior outcome safe and within original window. |
| Business-rule associations | BR-025–029; INV-013/017–019; CR-001. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-009–013/018; SA-TC-004, SA-TC-005; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-042

**Purpose:** Read authoritative payment status.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /orders/:id/payment-status` |
| Requirements | FR-033, FR-034, FR-037, FR-044 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-021, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order |
| Logical input | Order ID. |
| Validation and guards | Read authoritative payment position and recovery action, not browser redirect assertion; omit provider secrets. |
| Success and output | 200 permitted result (candidate). Authoritative overall payment position, permitted attempt status and next action. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-025–029; INV-013/017–019; CR-001. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-009–013/018; SA-TC-004, SA-TC-006; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-043

**Purpose:** Request guest order verification.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /guest-orders/access-request` |
| Requirements | FR-041 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Public credential entry |
| Logical input | Order number and email. |
| Validation and guards | Order number + email, generic response, rate limit; send single-use credential only to matching email. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Generic acknowledgement; matching order proof delivery only. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Rate-limited request and durable notification if eligible; no account/order existence disclosure; exact dedup policy open. |
| Business-rule associations | BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-019; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-044

**Purpose:** Verify guest order access.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /guest-orders/verify-access` |
| Requirements | FR-041 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Public credential |
| Logical input | Single-use order access proof. |
| Validation and guards | Consume valid credential, create order-scoped guest session; no cross-order access. |
| Success and output | 200 permitted result (candidate). Order-scoped session cookie and safe acknowledgement. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; Safe non-enumerating credential/proof failure; outward shape/status finalized with identity contract. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business-rule associations | BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-019; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-045

**Purpose:** Read the verified guest order.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /guest-orders/:orderNumber` |
| Requirements | FR-041, FR-047, FR-053 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Verified exact order |
| Logical input | Order number bound to verified session. |
| Validation and guards | Exact order number bound to session, receipt/tracking minimal projection. |
| Success and output | 200 permitted result (candidate). Exact order detail and permitted tracking/receipt. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-019; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-046

**Purpose:** Request a return or exchange.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /orders/:id/return-requests` |
| Requirements | FR-056, FR-057, FR-058 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-012 |

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order |
| Logical input | Order ID, eligible item IDs, positive quantities, request type/reason and permitted evidence references. |
| Validation and guards | Item/quantity/reason/evidence references; eligibility locking, exception review; evidence ownership. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Recorded return request and review status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-036–040; INV-023–025. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-021/022; SA-TC-012; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-047

**Purpose:** Read own after-sales progress.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /orders/:id/return-requests` |
| Requirements | FR-064 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-012, UC-025 |

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order |
| Logical input | Order ID and bounded filters. |
| Validation and guards | Scoped request progress; no private staff notes or unrelated evidence. |
| Success and output | 200 permitted result (candidate). Own order's return requests and customer-visible progress. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-036–040; INV-023–025. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-018/019; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.4 Staff catalog and inventory

#### API-048

**Purpose:** List staff catalog.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/products` |
| Requirements | FR-065 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | catalog.read |
| Logical input | Scoped catalog list filters, cursor/limit. |
| Validation and guards | Read authorized draft/published catalog projection with bounded filters. |
| Success and output | 200 permitted result (candidate). Authorized product summaries. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-049

**Purpose:** Create a draft product.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/products` |
| Requirements | FR-065 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | product.write |
| Logical input | Product identity, category, descriptive fields and allowed pricing metadata. |
| Validation and guards | Create a draft product with allowlisted descriptive fields and category; pricing belongs to the variant contract. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created draft product. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-050

**Purpose:** Read staff product detail.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/products/:id` |
| Requirements | FR-065, FR-070, FR-071 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | catalog.read |
| Logical input | Product ID. |
| Validation and guards | Read authorized product detail; media and variant data require their permitted projection. |
| Success and output | 200 permitted result (candidate). Authorized product detail. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-017; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-051

**Purpose:** Update a product.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/products/:id` |
| Requirements | FR-065, FR-070, FR-071 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | product.write |
| Logical input | Product ID and allowlisted descriptive/product fields. |
| Validation and guards | Update allowlisted product fields; media, price and variant changes require their own validated actions. |
| Success and output | 200 permitted result (candidate). Updated product; no indirect variant/media write. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-017; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-052

**Purpose:** Publish a product.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/products/:id/publish` |
| Requirements | FR-072 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | product.publish |
| Logical input | Product ID, publication command. |
| Validation and guards | Explicit publish command, complete required data, valid variant, positive price; zero stock permitted. |
| Success and output | 200 permitted result (candidate). Published product status and validation outcome. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-001; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-053

**Purpose:** Unpublish a product.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/products/:id/unpublish` |
| Requirements | FR-073 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | product.unpublish |
| Logical input | Product ID, unpublication command. |
| Validation and guards | D: validate decomposition; remove public visibility without historical deletion. |
| Success and output | 200 permitted result (candidate). Updated visibility; historical snapshots retained. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-054

**Purpose:** Archive a product.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/products/:id/archive` |
| Requirements | FR-073 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | product.archive |
| Logical input | Product ID, archive command. |
| Validation and guards | Preserve historical references; explicit eligible archive. |
| Success and output | 200 permitted result (candidate). Archived status and preserved references. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-017; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-055

**Purpose:** List product variants.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/products/:id/variants` |
| Requirements | FR-068, FR-069, FR-070 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | catalog.read |
| Logical input | Product ID, bounded filters. |
| Validation and guards | Read authorized variants belonging to the specified product; no cost or private inventory leakage. |
| Success and output | 200 permitted result (candidate). Authorized variant list. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-056

**Purpose:** Create a product variant.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/products/:id/variants` |
| Requirements | FR-068, FR-069, FR-070 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | variant.write |
| Logical input | Product ID, SKU, supported options, positive price and active eligibility. |
| Validation and guards | Validate variant.write decomposition, unique SKU/option combination, supported attribute values and positive price. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created variant. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-057

**Purpose:** Update a variant.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/variants/:id` |
| Requirements | FR-068, FR-069, FR-070 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | variant.write |
| Logical input | Variant ID, allowlisted supported options/price/active fields. |
| Validation and guards | D: validate narrower write; immutable historical facts; supported attributes. |
| Success and output | 200 permitted result (candidate). Updated variant; no historical rewrite. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-017; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-058

**Purpose:** List staff categories.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/categories` |
| Requirements | FR-066 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-018 |

| Contract element | Specification |
| --- | --- |
| Access | catalog.read |
| Logical input | Bounded scoped category query. |
| Validation and guards | Read scoped categories under catalog.read; category.write does not define this read scope. |
| Success and output | 200 permitted result (candidate). Authorized category hierarchy. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-059

**Purpose:** Create a category.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/categories` |
| Requirements | FR-066 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-018 |

| Contract element | Specification |
| --- | --- |
| Access | category.write |
| Logical input | Category name, slug and optional parent ID. |
| Validation and guards | Candidate category.write stays denied; if approved, validate hierarchy, unique identity and cycle protection. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created category after cycle validation. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-060

**Purpose:** Update a category.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/categories/:id` |
| Requirements | FR-066 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-018 |

| Contract element | Specification |
| --- | --- |
| Access | category.write |
| Logical input | Category ID, allowlisted name/slug/parent fields. |
| Validation and guards | Candidate category.write stays denied; if approved, validate hierarchy changes and historical references. |
| Success and output | 200 permitted result (candidate). Updated category; hierarchy remains acyclic. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-061

**Purpose:** List staff collections.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/collections` |
| Requirements | FR-067 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-018 |

| Contract element | Specification |
| --- | --- |
| Access | catalog.read |
| Logical input | Bounded scoped collection query. |
| Validation and guards | Read scoped collection metadata under catalog.read. |
| Success and output | 200 permitted result (candidate). Authorized collections. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-062

**Purpose:** Create a collection.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/collections` |
| Requirements | FR-067 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-018 |

| Contract element | Specification |
| --- | --- |
| Access | collection.write |
| Logical input | Collection metadata and explicitly supported membership. |
| Validation and guards | Candidate collection.write stays denied; general collection creation is separate from featured merchandising. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created collection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-063

**Purpose:** Update a collection.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/collections/:id` |
| Requirements | FR-067 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-018 |

| Contract element | Specification |
| --- | --- |
| Access | collection.write |
| Logical input | Collection ID, allowlisted metadata or authorized membership operation. |
| Validation and guards | Candidate collection.write stays denied; preserve product associations and history. |
| Success and output | 200 permitted result (candidate). Updated collection projection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-064

**Purpose:** Read scoped inventory.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/inventory` |
| Requirements | FR-074, FR-081 |
| Release priority | M/S; follow each associated requirement |
| Use cases | UC-019, UC-020 |

| Contract element | Specification |
| --- | --- |
| Access | inventory.read |
| Logical input | Scoped variant/filter/cursor parameters. |
| Validation and guards | Scoped quantities, no implicit cost access; low-stock threshold feature S. |
| Success and output | 200 permitted result (candidate). Permitted inventory balances; low-stock information only when enabled. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-065

**Purpose:** Read SKU movement history.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/inventory/:variantId/movements` |
| Requirements | FR-080 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-019, UC-020 |

| Contract element | Specification |
| --- | --- |
| Access | inventory.movement.read |
| Logical input | Variant ID, bounded period/cursor. |
| Validation and guards | P: no effective grant; movement fields and scope need approval. |
| Success and output | 200 permitted result (candidate). Authorized stock movement history; cost fields separately scoped. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-066

**Purpose:** Receive inventory.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/inventory/receipts` |
| Requirements | FR-075, FR-080 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-019, UC-020 |

| Contract element | Specification |
| --- | --- |
| Access | inventory.receive |
| Logical input | Receiving operation ID, variant/quantity/cost lines, source references. |
| Validation and guards | Unique receiving operation, positive quantity/cost, atomic movement and balance. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Recorded receipt and movement identifiers, resulting balances. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Receiving operation ID; atomic balance, movement and result. |
| Business-rule associations | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-029; SA-TC-010; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-067

**Purpose:** Adjust inventory.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/inventory/adjustments` |
| Requirements | FR-076, FR-077, FR-080 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-019, UC-020 |

| Contract element | Specification |
| --- | --- |
| Access | inventory.adjust |
| Logical input | Variant ID, signed integer adjustment or supported adjustment type, reason, operation identity. |
| Validation and guards | Reason and quantity, invariant guards; operation identity, reject reserved encroachment. |
| Success and output | 200 permitted result (candidate). Committed adjustment and resulting balance/movement. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-029; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-068

**Purpose:** Create a product-media upload.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/media/uploads` |
| Requirements | FR-071 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-017 |

| Contract element | Specification |
| --- | --- |
| Access | product.media.manage |
| Logical input | Product-scoped upload metadata (content type, size, intent). |
| Validation and guards | P: no effective grant; product-only upload, private temporary validation; attach/reorder/remove unresolved. |
| Success and output | 200 permitted result (candidate). Restricted upload intent or validated media reference; finalization unresolved. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.5 Staff orders and finance

#### API-069

**Purpose:** List operational orders.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/orders` |
| Requirements | FR-042 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-021 |

| Contract element | Specification |
| --- | --- |
| Access | order.read |
| Logical input | Scoped order queue filters, bounded pagination. |
| Validation and guards | Scoped queues, filters, cursor/offset; role-specific projection. |
| Success and output | 200 permitted result (candidate). Permitted order summaries and state. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-070

**Purpose:** Read operational order detail.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/orders/:id` |
| Requirements | FR-042, FR-048 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-021, UC-022 |

| Contract element | Specification |
| --- | --- |
| Access | order.read |
| Logical input | Order ID. |
| Validation and guards | Scoped details and status history; restrict PII and finance fields. |
| Success and output | 200 permitted result (candidate). Authorized order detail and history; restricted PII/financial fields. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-071

**Purpose:** Confirm an eligible order.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/orders/:id/confirm` |
| Requirements | FR-043 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-009, UC-021 |

| Contract element | Specification |
| --- | --- |
| Access | order.confirm_cod |
| Logical input | Order ID and COD contact/order verification evidence. |
| Validation and guards | Verify contact/order, valid allocation, 24h unconfirmed expiry; no manual online paid override. |
| Success and output | 200 permitted result (candidate). Confirmed order or expiry/rejection conflict; payment remains independent. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-008; SA-TC-007; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-072

**Purpose:** Start order processing.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/orders/:id/process` |
| Requirements | FR-045 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-022 |

| Contract element | Specification |
| --- | --- |
| Access | order.process |
| Logical input | Order ID and fulfillment-start command. |
| Validation and guards | Eligible confirmed order, valid allocation/payment; audit transition. |
| Success and output | 200 permitted result (candidate). Processing order status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-016; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-073

**Purpose:** Pack an order.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/orders/:id/pack` |
| Requirements | FR-045 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-022 |

| Contract element | Specification |
| --- | --- |
| Access | order.pack |
| Logical input | Order ID and merchandise verification. |
| Validation and guards | Verify required merchandise; no physical stock consumption. |
| Success and output | 200 permitted result (candidate). Packed status without stock consumption. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-016; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-074

**Purpose:** Cancel an eligible order.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/orders/:id/cancel` |
| Requirements | FR-046, FR-078, FR-039 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-011, UC-027 |

| Contract element | Specification |
| --- | --- |
| Access | order.cancel_normal |
| Logical input | Order ID, cancellation reason and operation identity. |
| Validation and guards | Eligible pre-pack, safe payment reconciliation, refund obligation, once-only release. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Eligible cancellation or unresolved reconciliation outcome; once-only release. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded cancellation transaction; release allocation at most once only after safe payment/booking resolution; obligation and audit preserved. |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-014; SA-TC-008; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-075

**Purpose:** Apply packed cancellation exception.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/orders/:id/exception-cancel` |
| Requirements | FR-045, FR-046, FR-078 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-011, UC-022 |

| Contract element | Specification |
| --- | --- |
| Access | order.cancel_packed |
| Logical input | Order ID, exception reason, no-handover evidence and booking resolution reference. |
| Validation and guards | Manager only, no physical handover, resolve booking; audit reason. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Manager-authorized cancellation outcome; eligible release/refund obligations. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded cancellation transaction; release allocation at most once only after safe payment/booking resolution; obligation and audit preserved. |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | SA-TC-008/009; SA-TC-008, SA-TC-009; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-076

**Purpose:** Create a shipment booking.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/orders/:id/shipments` |
| Requirements | FR-050, FR-051 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-023 |

| Contract element | Specification |
| --- | --- |
| Access | shipment.book |
| Logical input | Order ID, shipment type/address snapshot and stable booking reference. |
| Validation and guards | P: no effective grant; stable booking reference, timeout reconciliation; no dispatch. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Shipment booking reference or durable pending operation, not dispatch. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Shipment operation reference; durable booking intent before provider call, reconcile unknown. |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-033; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-077

**Purpose:** Record actual handover.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/shipments/:id/handover` |
| Requirements | FR-045, FR-079 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-022, UC-023 |

| Contract element | Specification |
| --- | --- |
| Access | shipment.handover |
| Logical input | Shipment ID, verified physical handover evidence and operation identity. |
| Validation and guards | Actual handover evidence, valid shipment/allocation, one stock consumption and order transition. |
| Success and output | 200 permitted result (candidate). Handover outcome, corresponding order or exchange state and stock movement. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Physical handover and allocation consumption at most once; atomic movement/state change; no effect for booking alone. |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-015; SA-TC-008; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-078

**Purpose:** Record tracking evidence.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/shipments/:id/tracking-events` |
| Requirements | FR-052, FR-054 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-023 |

| Contract element | Specification |
| --- | --- |
| Access | shipment.event.manual; shipment.reattempt_rto |
| Logical input | Shipment ID, allowed event type/time, evidence and stable event reference. |
| Validation and guards | P: no effective grant; evidence and dedup; stale events cannot regress; exact event types pending. |
| Success and output | 200 permitted result (candidate). Recorded event and permitted resulting shipment/order status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-032; SA-TC-011; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-079

**Purpose:** List payment records.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/payments` |
| Requirements | FR-033, FR-038 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | payment.transaction.read |
| Logical input | Scoped payment filters, date range and pagination. |
| Validation and guards | P: no effective grant; scoped financial projection, no provider secrets. |
| Success and output | 200 permitted result (candidate). Permitted attempt/transaction summary without secrets. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-080

**Purpose:** Reconcile a payment.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/payments/:id/reconcile` |
| Requirements | FR-034, FR-035, FR-037, FR-038, FR-044 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-021, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | payment.reconcile |
| Logical input | Payment reference, reconciliation command/evidence. |
| Validation and guards | Verify provider/evidence, preserve genuine late/excess, no unsafe retry; separate exception action. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Verified financial outcome or pending exception; no direct mark-paid. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Reconciliation against trusted evidence; preserve original facts and adjustments; unknown outcomes remain unresolved. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-009–013; SA-TC-005; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-081

**Purpose:** List settlement evidence.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/settlements` |
| Requirements | FR-038 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | settlement.read_record; settlement.reconcile |
| Logical input | Scoped settlement period/status and pagination. |
| Validation and guards | D: scope read/record decomposition; verified collection vs settlement, allocated totals; no implied reconciliation from delivery. |
| Success and output | 200 permitted result (candidate). Authorized settlement list. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-082

**Purpose:** Record a settlement.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/settlements` |
| Requirements | FR-038 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | settlement.read_record; settlement.reconcile |
| Logical input | Verified settlement reference, amounts and eligible collection allocations. |
| Validation and guards | D: scope read/record decomposition; verified collection vs settlement, allocated totals; no implied reconciliation from delivery. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Recorded settlement and reconciliation status; no inference from delivery. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-083

**Purpose:** List reconciliation cases.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/reconciliation-cases` |
| Requirements | FR-037, FR-038 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | payment.exception.resolve (read scope unresolved) |
| Logical input | Scoped reconciliation queue filters and cursor. |
| Validation and guards | P: no effective grant for exception queue read; projection separate from resolve. |
| Success and output | 200 permitted result (candidate). Permitted case summaries; exact read authority open. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-084

**Purpose:** Resolve a reconciliation case.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/reconciliation-cases/:id/resolve` |
| Requirements | FR-037, FR-038, FR-044 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-021, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | payment.exception.resolve |
| Logical input | Case ID, allowed resolution, evidence and reason. |
| Validation and guards | P: no effective grant; allowed resolutions and evidence, no arbitrary state patch. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Recorded resolution or unresolved case; no arbitrary state overwrite. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Reconciliation against trusted evidence; preserve original facts and adjustments; unknown outcomes remain unresolved. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-085

**Purpose:** List refund operations.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/refunds` |
| Requirements | FR-039, FR-063 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-027 |

| Contract element | Specification |
| --- | --- |
| Access | refund.read |
| Logical input | Scoped refund/obligation filters and cursor. |
| Validation and guards | P: no effective grant; scoped obligation/execution projection. |
| Success and output | 200 permitted result (candidate). Permitted refund and obligation projections. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-086

**Purpose:** Approve a refund commitment.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/refund-obligations/:id/approve` |
| Requirements | FR-039, FR-063 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-027 |

| Contract element | Specification |
| --- | --- |
| Access | refund.approve |
| Logical input | Obligation ID, eligible approval amount/reason and operation identity. |
| Validation and guards | Lock balance and item eligibility, pending commitments count; audit reason, approval not success. |
| Success and output | 200 permitted result (candidate). Approved committed obligation or balance conflict; not completed refund. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-020/025; SA-TC-012, SA-TC-013; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-087

**Purpose:** Execute an approved refund.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/refunds/:id/execute` |
| Requirements | FR-039, FR-063 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-027 |

| Contract element | Specification |
| --- | --- |
| Access | refund.execute |
| Logical input | Refund operation ID and approved obligation reference. |
| Validation and guards | Approved obligation/operation, durable execution, verify result; no blind retry; retry decomposition pending. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Durable execution accepted or verified existing result; unknown remains unresolved. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Refund operation reference; durable intent, committed obligation, reconcile unknown before retry. |
| Business-rule associations | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-026; SA-TC-012; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.6 Staff after-sales and access management

#### API-088

**Purpose:** List return cases.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/return-requests` |
| Requirements | FR-059, FR-064 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-012, UC-025 |

| Contract element | Specification |
| --- | --- |
| Access | return.review |
| Logical input | Scoped return filters and pagination. |
| Validation and guards | Scoped return queue, eligibility and progress; sensitive evidence restricted. |
| Success and output | 200 permitted result (candidate). Permitted return queue. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-089

**Purpose:** Read a return case.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/return-requests/:id` |
| Requirements | FR-059, FR-064 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-012, UC-025 |

| Contract element | Specification |
| --- | --- |
| Access | return.review |
| Logical input | Return request ID. |
| Validation and guards | Scoped detail; inspection/evidence fields need separate scope. |
| Success and output | 200 permitted result (candidate). Authorized return detail, restricted evidence references. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-090

**Purpose:** Approve eligible return quantities.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/return-requests/:id/approve` |
| Requirements | FR-059, FR-057 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-012, UC-025 |

| Contract element | Specification |
| --- | --- |
| Access | return.approve |
| Logical input | Return request ID, decision reason and eligible quantity. |
| Validation and guards | Policy-eligible quantity, reason; conditional exchange approval, no stock hold. |
| Success and output | 200 permitted result (candidate). Approved request or conditional exchange approval; no replacement hold yet. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-021/022; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-091

**Purpose:** Reject a return request.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/return-requests/:id/reject` |
| Requirements | FR-059 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-025 |

| Contract element | Specification |
| --- | --- |
| Access | return.reject |
| Logical input | Return request ID and rejection reason. |
| Validation and guards | D: verify narrower grant; reason and safely release eligible request quantity. |
| Success and output | 200 permitted result (candidate). Rejected request, eligible quantity release where safe. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-092

**Purpose:** Record returned-item receipt.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/return-requests/:id/receive` |
| Requirements | FR-060 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-026 |

| Contract element | Specification |
| --- | --- |
| Access | return.receive |
| Logical input | Return request ID, received item/quantity evidence and operation identity. |
| Validation and guards | P: no effective grant; actual receipt, quantity and identity; no premature restock. |
| Success and output | 200 permitted result (candidate). Receipt record and state, no premature restock. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-023; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-093

**Purpose:** Inspect returned items.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/return-items/:id/inspect` |
| Requirements | FR-060, FR-061 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-026 |

| Contract element | Specification |
| --- | --- |
| Access | inventory.inspect_return; inventory.restock |
| Logical input | Return item ID, inspection result/disposition, actual received quantity and reason. |
| Validation and guards | Inspection E; restock D validate narrower scope; actual receipt, disposition and dedup; only sellable restore. |
| Success and output | 200 permitted result (candidate). Recorded inspection; separate validated restock authority required where applicable. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-023; SA-TC-016; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-094

**Purpose:** Allocate an eligible replacement.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/return-items/:id/exchanges` |
| Requirements | FR-062 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-026 |

| Contract element | Specification |
| --- | --- |
| Access | exchange.allocate_confirm |
| Logical input | Return item ID, eligible same-product equal-value replacement variant, quantity and operation identity. |
| Validation and guards | P: no effective grant; same product/equal value after successful inspection, availability; alternatives/refund. |
| Success and output | 200 permitted result (candidate). Confirmed allocation or alternative/refund resolution; not dispatch. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-024; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-095

**Purpose:** Dispatch a replacement.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/exchanges/:id/dispatch` |
| Requirements | FR-062, FR-079 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-023, UC-026 |

| Contract element | Specification |
| --- | --- |
| Access | exchange.dispatch |
| Logical input | Exchange ID, allocation and actual dispatch evidence, operation identity. |
| Validation and guards | P: no effective grant; allocation and physical handover; clarify dispatch vs booking stages. |
| Success and output | 200 result or 202 durable pending (candidate; never imply completion). Replacement shipment/dispatch result; booking vs handover unresolved. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict; 409 stock/eligibility conflict when allocating or validating quantity. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Physical handover and allocation consumption at most once; atomic movement/state change; no effect for booking alone. |
| Business-rule associations | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-015/024; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-096

**Purpose:** Search scoped customer records.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/customers` |
| Requirements | FR-086 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-028 |

| Contract element | Specification |
| --- | --- |
| Access | customer.search |
| Logical input | Purpose-scoped customer search term and bounded filters. |
| Validation and guards | D for SUP, P for FIN; no unrestricted customer enumeration; limited projections. |
| Success and output | 200 permitted result (candidate). Minimal permitted search results; no unrestricted enumeration. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-097

**Purpose:** Read scoped customer details.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/customers/:id` |
| Requirements | FR-086 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-028 |

| Contract element | Specification |
| --- | --- |
| Access | customer.read |
| Logical input | Customer ID and authorized purpose. |
| Validation and guards | Purpose-scoped customer fields; no secret or account-wide financial records. |
| Success and output | 200 permitted result (candidate). Scoped customer detail, no credentials/unrelated finance. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-098

**Purpose:** List staff records.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/staff` |
| Requirements | FR-083 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | staff.read |
| Logical input | Scoped staff filters and bounded pagination. |
| Validation and guards | Read staff fields only after staff.read scope is validated; no role-management or secret projection implied. |
| Success and output | 200 permitted result (candidate). Permitted staff list. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-099

**Purpose:** Create a staff identity.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/staff` |
| Requirements | FR-083 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | staff.create_activate_deactivate |
| Logical input | Staff identity and supported lifecycle fields. |
| Validation and guards | Create an eligible staff identity under staff.create_activate_deactivate; do not implicitly assign business roles. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created staff account without implicit role grant. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-100

**Purpose:** Update staff lifecycle.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/staff/:id` |
| Requirements | FR-083 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | staff.create_activate_deactivate |
| Logical input | Staff ID and allowed lifecycle command/fields. |
| Validation and guards | Allowlisted account lifecycle only; revoke on deactivation; profile write scope unresolved. |
| Success and output | 200 permitted result (candidate). Updated lifecycle status, session revocation as applicable. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Audited restricted lifecycle/approval operation; revoke affected access as required; no implicit grant; exact replay/approval identity open. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-034; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-101

**Purpose:** Apply an authorized role set.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PUT /admin/staff/:id/roles` |
| Requirements | FR-084, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | role.assignment.manage; role.assignment.apply |
| Logical input | Staff ID, allowed role set and required approval reference. |
| Validation and guards | D apply validation, separate privileged approval, no self-escalation; assignment/revocation audit. |
| Success and output | 200 permitted result (candidate). Authorized audited assignment/revocation outcome, no self-escalation. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Audited restricted lifecycle/approval operation; revoke affected access as required; no implicit grant; exact replay/approval identity open. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-034/SA-TC-015; SA-TC-015, SA-TC-018; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-102

**Purpose:** Read allowed permission vocabulary.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/permissions` |
| Requirements | FR-084, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Staff permission discovery scope unresolved |
| Logical input | Staff context and allowed assignment scope. |
| Validation and guards | Read only allowed assignment vocabulary after scope approval; not universal permission catalog grant. |
| Success and output | 200 permitted result (candidate). Permitted permission vocabulary only after read scope confirmed. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-103

**Purpose:** Read scoped settings.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/settings` |
| Requirements | FR-049, FR-089 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-023, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Read scope unresolved; deny unvalidated projections. Related write actions (not a read grant): settings.delivery.manage; settings.business.manage; settings.security.manage |
| Logical input | Explicit scoped setting keys/category. |
| Validation and guards | Read only explicitly validated setting-key projections; related write actions do not confer a read grant. |
| Success and output | 200 permitted result (candidate). Permitted settings projection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-104

**Purpose:** Change authorized setting keys.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/settings` |
| Requirements | FR-049, FR-089 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-023, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | settings.delivery.manage; settings.business.manage; settings.security.manage |
| Logical input | Allowlisted setting keys/values under matching action. |
| Validation and guards | Apply matching delivery, business or security action to each allowlisted key; prohibit arbitrary settings and secrets. |
| Success and output | 200 permitted result (candidate). Updated supported settings and audit event, no arbitrary secret write. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-105

**Purpose:** Read scoped audit history.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/audit-logs` |
| Requirements | FR-088, FR-099 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-032 |

| Contract element | Specification |
| --- | --- |
| Access | audit.operational.read; audit.financial.read; audit.security.read; audit.oversight.read |
| Logical input | Authorized domain/resource/date filters and pagination. |
| Validation and guards | Read scoped events/summary; no silent mutation, redaction and pagination. |
| Success and output | 200 permitted result (candidate). Redacted scoped audit history or approved summary. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-106

**Purpose:** List scoped privileged approvals.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/privileged-approvals` |
| Requirements | FR-084, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | Approval list read scope unresolved; deny until explicitly validated. Related actions (not read grants): role.assignment.approval.request; role.assignment.approval.decide |
| Logical input | Scoped approval filters. |
| Validation and guards | Approval-list read scope is unresolved; deny unvalidated projections and unrelated approval data. |
| Success and output | 200 permitted result (candidate). Permitted approval requests only after read scope approval. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | SA-TC-015; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-107

**Purpose:** Request privileged role approval.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/privileged-approvals` |
| Requirements | FR-084, FR-085 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-016, UC-031 |

| Contract element | Specification |
| --- | --- |
| Access | role.assignment.approval.request; independent decision authority is not part of this operation |
| Logical input | Bound target role set and approval request context. |
| Validation and guards | Request a bound role approval only after request decomposition is validated; this route does not decide approval. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Recorded request only; decision/application not implicit. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Record request only, if the D decomposition is explicitly validated. No decision, role application or revocation follows from request creation alone; exact request identity and replay contract open. |
| Business-rule associations | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | SA-TC-015; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.7 Marketing, content and reporting

#### API-108

**Purpose:** List coupons.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/coupons` |
| Requirements | FR-090, FR-091 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage |
| Logical input | Scoped coupon filters and pagination. |
| Validation and guards | S: coupon read/create; exact eligibility, usage and one coupon per order; activation rules. |
| Success and output | 200 permitted result (candidate). Authorized coupon summaries. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-027/028; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-109

**Purpose:** Create a coupon.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/coupons` |
| Requirements | FR-090, FR-091 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage |
| Logical input | Code, eligibility, discount, validity and usage limits. |
| Validation and guards | S: coupon read/create; exact eligibility, usage and one coupon per order; activation rules. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created coupon with applicable constraints. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-027/028; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-110

**Purpose:** Update a coupon.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/coupons/:id` |
| Requirements | FR-090, FR-091 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage |
| Logical input | Coupon ID and allowlisted policy fields. |
| Validation and guards | S: allowlisted coupon changes, active state and usage integrity. |
| Success and output | 200 permitted result (candidate). Updated coupon, usage/history preserved. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-027/028; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-111

**Purpose:** List merchandising campaigns.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/campaigns` |
| Requirements | FR-092 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; campaign.banner.manage |
| Logical input | Scoped campaign filters. |
| Validation and guards | S: campaigns/featured collection scope only; no general collection grant. |
| Success and output | 200 permitted result (candidate). Authorized campaign list. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-112

**Purpose:** Create a campaign.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/campaigns` |
| Requirements | FR-092 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; campaign.banner.manage |
| Logical input | Campaign metadata, dates and allowed featured collection scope. |
| Validation and guards | S: campaigns/featured collection scope only; no general collection grant. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created campaign. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-113

**Purpose:** Update a campaign.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/campaigns/:id` |
| Requirements | FR-092 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; campaign.banner.manage |
| Logical input | Campaign ID, allowlisted campaign fields. |
| Validation and guards | S: campaign changes and dates; separate content scope. |
| Success and output | 200 permitted result (candidate). Updated campaign; separate content scope. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-114

**Purpose:** List content banners.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/content/banners` |
| Requirements | FR-093 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | campaign.banner.manage |
| Logical input | Scoped banner filters. |
| Validation and guards | S: banner read/create; media validation; not mandatory policy pages. |
| Success and output | 200 permitted result (candidate). Authorized banner list. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-115

**Purpose:** Create a banner.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /admin/content/banners` |
| Requirements | FR-093 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | campaign.banner.manage |
| Logical input | Banner content, validated media reference and display rules. |
| Validation and guards | S: banner read/create; media validation; not mandatory policy pages. |
| Success and output | 201 created (candidate); replay status TBD if applicable. Created banner. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-116

**Purpose:** Update a banner.

| Operation metadata | Value |
| --- | --- |
| Method and path | `PATCH /admin/content/banners/:id` |
| Requirements | FR-093 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-029 |

| Contract element | Specification |
| --- | --- |
| Access | campaign.banner.manage |
| Logical input | Banner ID and allowlisted content/media fields. |
| Validation and guards | S: banner edit; featured product contract may need additional route. |
| Success and output | 200 permitted result (candidate). Updated banner; no policy page write. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource; 422 domain/input validation where applicable; 409 applicable lifecycle, uniqueness or operation-identity conflict. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business-rule associations | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-117

**Purpose:** Read sales reports.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/reports/sales` |
| Requirements | FR-095, FR-096, FR-097 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-030 |

| Contract element | Specification |
| --- | --- |
| Access | report.business.read |
| Logical input | Business period/status filters. |
| Validation and guards | S: period/eligible event recognition; scoped sales summaries; distinguish collections. |
| Success and output | 200 permitted result (candidate). Authorized recognized sales summary and applicable order metrics. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-118

**Purpose:** Read inventory reports.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/reports/inventory` |
| Requirements | FR-095, FR-096, FR-081 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-020, UC-030 |

| Contract element | Specification |
| --- | --- |
| Access | report.business.read |
| Logical input | Business period/status and permitted inventory filters. |
| Validation and guards | S: inventory report; no implied raw cost/stock movement access. |
| Success and output | 200 permitted result (candidate). Authorized inventory report projection. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-119

**Purpose:** Read finance reports.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/reports/finance` |
| Requirements | FR-097, FR-096 |
| Release priority | S; follow each associated requirement |
| Use cases | UC-030 |

| Contract element | Specification |
| --- | --- |
| Access | report.finance.read |
| Logical input | Business period/status filters. |
| Validation and guards | S: finance projection; owner/manager summary only where granted; exact BDT and event recognition. |
| Success and output | 200 permitted result (candidate). Authorized financial report or permitted summary; separate collections/settlements. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-120

**Purpose:** Export an authorized report.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /admin/reports/export` |
| Requirements | FR-098 |
| Release priority | C; follow each associated requirement |
| Use cases | UC-030 |

| Contract element | Specification |
| --- | --- |
| Access | report.export |
| Logical input | Report type, bounded period/filters, allowed export scope. |
| Validation and guards | C and P: no grant; scoped CSV allowlist and safe encoding; no unrestricted export. |
| Success and output | 200 permitted result (candidate). Scoped CSV export or durable export reference; exact response TBD. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability; 401 invalid/missing audience proof; 403 insufficient scope; 404 missing or concealed resource. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

### 3.8 Provider events and health probes

#### API-121

**Purpose:** Receive payment-provider events.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /integrations/payments/:provider/events` |
| Requirements | FR-033, FR-034, FR-035, FR-037, FR-044 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-008, UC-021, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | Provider boundary |
| Logical input | Provider path identifier and adapter-specific verified event body/headers. |
| Validation and guards | Authenticate/verify adapter event, independently verify exact amount/currency/order, dedup; no browser trust; acknowledgement provider-specific. |
| Success and output | Adapter-specific ACK/status; 202 only if durable acceptance and provider contract allows. Provider-specific acknowledgement, verified deduplicated outcome or durable reconciliation. |
| Applicable failure classes | Unverified, mismatched or conflicting event must not produce business success; provider-specific rejection/ACK contract remains pending. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Provider + transaction/event identity; verified dedup; preserve distinct genuine transactions. |
| Business-rule associations | BR-025/026/029; INV-017/018; CR-001. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-009–013; SA-TC-004, SA-TC-005, SA-TC-006; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-122

**Purpose:** Receive courier-provider events.

| Operation metadata | Value |
| --- | --- |
| Method and path | `POST /integrations/couriers/:provider/events` |
| Requirements | FR-052, FR-054, FR-038 |
| Release priority | M; follow each associated requirement |
| Use cases | UC-023, UC-024 |

| Contract element | Specification |
| --- | --- |
| Access | Provider boundary |
| Logical input | Provider path identifier and adapter-specific verified event body/headers. |
| Validation and guards | Verified courier adapter events, dedup, stale state guard, settlement only on evidence; mock/manual MVP, live disabled. |
| Success and output | Adapter-specific ACK/status; 202 only if durable acceptance and provider contract allows. Provider-specific acknowledgement, verified deduplicated tracking/settlement evidence. |
| Applicable failure classes | Unverified, mismatched or conflicting event must not produce business success; provider-specific rejection/ACK contract remains pending. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Provider-scoped event identity; duplicate/stale event guard; exact identity TBD. |
| Business-rule associations | BR-029/044; INV-015/022. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-032; SA-TC-011; common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-123

**Purpose:** Report process liveness.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /health/live` |
| Requirements | NFR-041 |
| Release priority | -; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Infrastructure |
| Logical input | Deployment liveness probe. |
| Validation and guards | Minimal liveness, no environment/secrets; exposure via deployment policy. |
| Success and output | 200 healthy; 503 unavailable (candidate exposure contract). Minimal live/unavailable status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | NFR-041; EIR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | Per-operation contract and authorization tests (planned); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

#### API-124

**Purpose:** Report dependency readiness.

| Operation metadata | Value |
| --- | --- |
| Method and path | `GET /health/ready` |
| Requirements | NFR-041 |
| Release priority | -; follow each associated requirement |
| Use cases | UC-010 |

| Contract element | Specification |
| --- | --- |
| Access | Infrastructure |
| Logical input | Deployment readiness probe. |
| Validation and guards | Minimal readiness, required dependencies, no sensitive diagnostics; exposure via deployment policy. |
| Success and output | 200 healthy; 503 unavailable (candidate exposure contract). Minimal ready/unavailable status. |
| Applicable failure classes | 400 malformed or unsupported input; 429 applicable rate limit; 503 temporary unavailability. Exact per-operation codes/statuses require schema review. |
| Side effects and retry | Read-only safe projection; no business mutation. Retry remains subject to current authorization and bounded query limits. |
| Business-rule associations | NFR-041; EIR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification required | AC-031 (recovery context only); common negative checks in Section 2. |
| Contract status | Logical design approved; exact field names, requiredness/nullability, bounds, response schema and status/error selection pending slice review. No candidate permission enabled. |

## 4. Critical Contract Examples

### 4.1 Quote, checkout and conflict recovery

The customer first requests an authoritative cart quote.

```text
POST /api/v1/checkout/quote
Content-Type: application/json
```

Illustrative request:

```text
{
  "cartVersion": 4,
  "deliveryAreaId": "dhaka-zone-example",
  "paymentMethod": "COD"
}
```

Illustrative response:

```text
{
  "quoteId": "quote-example-001",
  "currency": "BDT",
  "subtotalMinor": "189000",
  "discountMinor": "0",
  "shippingMinor": "7000",
  "totalMinor": "196000",
  "cartVersion": 4
}
```

After customer confirmation of the final quote:

```text
POST /api/v1/checkout/orders
Content-Type: application/json
Idempotency-Key: checkout-example-001
```

```text
{
  "quoteId": "quote-example-001",
  "cartVersion": 4,
  "customer": {
    "fullName": "Demo Customer",
    "email": "customer@example.com",
    "phone": "01XXXXXXXXX"
  },
  "deliveryAddress": {
    "district": "Dhaka",
    "area": "Dhanmondi",
    "addressLine": "Synthetic demo address"
  },
  "paymentMethod": "COD",
  "acceptedTermsVersion": "1.0"
}
```

Successful response — `201 Created` :

```text
{
  "orderId": "order-example-001",
  "orderNumber": "SH-10001",
  "status": "PENDING",
  "paymentStatus": "UNPAID",
  "currency": "BDT",
  "totalMinor": "196000",
  "nextAction": "AWAIT_COD_CONFIRMATION"
}
```

A quote does not reserve stock. Independently revalidate prices, stock and delivery charge at order submission.

IDs and phone are illustrative placeholders; actual DTOs require UUIDs where applicable and a valid normalized phone.

Mandatory email, phone, area, contact and accepted terms validation applies. Quote expiry/binding, address mapping and
optional coupon/delivery instructions fields remain open. Quote is not a reservation. Field names are illustrative;
this is not a complete wire contract.

### 4.2 Financial recovery and scoped data

| Scenario | Request / observable outcome |
| --- | --- |
| Same-variant public filter | Example `GET /api/v1/products?category=panjabi&size=L&color=black&sort=price_asc&limit=24`; include only products with a matching eligible variant; never infer black/L from separate variants. |
| Quote conflict / last unit | Two customers quote the final unit; quote does not hold stock. At submission only one atomic reservation succeeds; the other gets stock conflict. If price changes, return current total and require reconfirmation. |
| Duplicate checkout | Same principal + key + canonical payload returns prior committed order; changed payload yields 409; no duplicate reserve. |
| Unknown online attempt | Timeout is unresolved; hold allocation, reconcile every five minutes and escalate after sixty unresolved minutes; 15-minute initiation window not an automatic release. No new attempt after window absent safe recovery/fresh checkout. |
| Late verified funds | Record actual transaction even if attempt expired; if order still recovery-eligible and allocation safely possible, recover; terminal Cancelled never reopened. Otherwise refund obligation; distinct excess funds retained. |
| Packed exception | Customer cancel cannot cancel Packed. Manager exception requires no handover, resolved booking and safe payment reconciliation. Competing dispatch/cancel commits only a valid winner. |
| Duplicate receipt | Same receiving operation cannot increment stock twice; check canonical identity and transaction result. |
| Return evidence | Own verified order, eligible quantity, private evidence reference; candidate upload and retrieval routes remain EP-G03; no product media permission transfer. |
| Refund | For BDT 2,770 collected, BDT 500 succeeded and BDT 300 committed pending, cap is BDT 1,970 before item constraints. Approval reserves commitment; execution accepted asynchronously is not success. Unknown execution reconciled first. |
| Candidate grant | Category write route present, AUT P cells deny; no grant by controller listing or document approval. |
| Settings and reports | Authorized business setting changes cannot modify security keys; reports scoped to role/domain and event periods, CSV optional and P export remains denied. |

| EIR | Interface design plan | Open proof |
| --- | --- | --- |
| EIR-001 | MockPaymentProvider local/CI fault simulation; SSLCOMMERZ sandbox only for provider demo; initiation/verification/refund query; trusted evidence; browser return never sufficient. | SPIKE-004; exact provider form fields, callback authentication, acknowledgement and refund status support unverified. |
| EIR-002 | MockCourierProvider plus authorized ManualCourierProvider; shipment booking/lookup/status/cancel/settlement interface; live deferred. | Provider-specific event identity, manual evidence and settlement formats; candidate role grants unresolved. |
| EIR-003 | Notification adapter from durable jobs; recipient/event/template identity; failure does not roll back committed order. | SPIKE-005; notification delivery vs accepted states, retry schedule. |
| EIR-004 | Object storage, private temporary upload, signature/MIME/decoded image validation, JPEG/PNG/WebP product images, max 10 MB product, max 5 MB return evidence per image, 5-minute private signed URL; no unvalidated SVG. | SPIKE-007; upload strategy, allowed private evidence formats/count, attachment authorization and signed URL issuance. |
| EIR-005 | Timeout, safe recovery, operation identity, durable intent and sanitized errors; external work outside local transaction. | SPIKE-003/004/005; retry boundaries, event dedup and recovery evidence. |
| EIR-006 | Demo/sandbox/mock environment isolation, no live payment or live courier actions, synthetic records. | Configuration tests, no live credentials, deployment isolation. |

### 4.3 Webhook receipt and processing

| Stage | Payment and courier event requirement |
| --- | --- |
| Event identity | Adapter, environment and stable provider event/transaction identity; final key representation pending |
| Verification | Authenticate or independently verify provider result; correlate business resource, reference, amount and currency where applicable |
| Payload | Validate adapter-specific body/headers; support raw/form payload only where the verified provider contract requires it |
| Receipt | Persist minimal durable inbox identity and receipt status; receipt is not verified payment or shipment success |
| Deduplication | Repeated equivalent event causes no repeated effect; conflicting content creates a reconciliation case |
| Acknowledgement | Provider-specific status/body and timing are pending SPIKE-004; never acknowledge before the promised durable acceptance condition |
| Processing | Apply verified facts and guarded transitions with atomic history/outbox; reject state regression |
| Recovery | Reconcile unknown results using stable references; no blind duplicate charge, booking, refund or stock effect |
| Evidence | Forged, duplicate, reordered, mismatched and lost-response tests; callback/ACK contract evidence required before enabling adapter |

## 5. Contract Delivery and Assurance

### 5.1 OpenAPI, clients and compatibility

Generate versioned OpenAPI from implemented and reviewed NestJS DTOs/controllers per vertical slice; define explicit
path/query/body/header schemas, operation IDs, auth context, examples, status/problem codes and conditional release
coverage. Convert catalog `:id` paths to OpenAPI `{id}` syntax without changing semantics. Use generated client
contracts under `packages/contracts`; avoid handwritten duplicate wire models. Pin tooling after SPIKE-001. Review
schema lint, JSON example validation, client generation and type checks in CI; compare changes against previous
contract, reject unreviewed breaking changes. Document compatible additive changes and require change impact
review/versioning for incompatible semantics. Use URI `/api/v1`; exact health exposure remains deployment decision.
Never publish sensitive example credentials or private evidence. The current shared HTTP contract is exercised with
Supertest. For each accepted feature schema, generate the client deterministically with pinned tooling, regenerate
and compare the output in CI, and compile a real consumer against it. Include shared problem and request ID schemas
and test the accepted examples against the API. Domain DTOs and security schemes need owner review before schema
publication. Candidate endpoints and grants remain disabled until approved.

Document deprecations with affected operation IDs, replacement contract, consumers and removal condition before
changing a published interface. Breaking semantics require reviewed version/change impact; additive fields still
require privacy and client-compatibility review. No deprecation schedule is invented for unpublished operations.

### 5.2 Contract verification and requirement coverage

This reverse index links all 100 functional requirements to catalog operations or explicit contract gaps. An
association does not establish complete behavior, approved authority or executed acceptance. The SRS owns exact
requirements and priorities; the Traceability Matrix owns project-wide implementation/test relationships. Several
associated operations remain partial until EP-G decisions are resolved.

| Requirement | Priority | Operations or contract gap |
| --- | --- | --- |
| FR-001 | M | [API-001](#api-001) |
| FR-002 | M | [API-004](#api-004), [API-005](#api-005), [API-006](#api-006) |
| FR-003 | M | [API-002](#api-002), [API-003](#api-003) |
| FR-004 | M | [API-007](#api-007), [API-008](#api-008) |
| FR-005 | M | [API-013](#api-013), [API-014](#api-014) |
| FR-006 | S | [API-015](#api-015), [API-016](#api-016), [API-017](#api-017), [API-018](#api-018) |
| FR-007 | M | [API-037](#api-037) |
| FR-008 | M | [API-006](#api-006), [API-008](#api-008), [API-009](#api-009) |
| FR-009 | M | [API-027](#api-027) |
| FR-010 | M | [API-019](#api-019), [API-022](#api-022), [API-023](#api-023) |
| FR-011 | M | [API-024](#api-024), [API-025](#api-025) |
| FR-012 | M | [API-026](#api-026) |
| FR-013 | M | [API-019](#api-019), [API-023](#api-023), [API-025](#api-025), [API-026](#api-026) |
| FR-014 | M | [API-019](#api-019), [API-023](#api-023), [API-025](#api-025), [API-026](#api-026) |
| FR-015 | M | [API-020](#api-020), [API-021](#api-021) |
| FR-016 | C | EP-G14 — wishlist enhancement |
| FR-017 | M | [API-031](#api-031) |
| FR-018 | M | [API-032](#api-032), [API-033](#api-033) |
| FR-019 | M | [API-032](#api-032), [API-033](#api-033), [API-034](#api-034) |
| FR-020 | M | [API-030](#api-030), [API-031](#api-031), [API-032](#api-032), [API-033](#api-033), [API-034](#api-034) |
| FR-021 | M | [API-004](#api-004), [API-030](#api-030), [API-035](#api-035) |
| FR-022 | M | [API-004](#api-004), [API-035](#api-035) |
| FR-023 | M | [API-036](#api-036), [API-037](#api-037) |
| FR-024 | M | [API-036](#api-036), [API-037](#api-037) |
| FR-025 | M | [API-029](#api-029), [API-036](#api-036), [API-037](#api-037) |
| FR-026 | S | [API-036](#api-036) |
| FR-027 | M | [API-036](#api-036), [API-037](#api-037) |
| FR-028 | M | [API-037](#api-037) |
| FR-029 | M | [API-037](#api-037) |
| FR-030 | M | [API-037](#api-037) |
| FR-031 | M | [API-037](#api-037) |
| FR-032 | M | [API-037](#api-037), [API-041](#api-041) |
| FR-033 | M | [API-037](#api-037), [API-041](#api-041), [API-042](#api-042), [API-079](#api-079), [API-121](#api-121) |
| FR-034 | M | [API-041](#api-041), [API-042](#api-042), [API-080](#api-080), [API-121](#api-121) |
| FR-035 | M | [API-041](#api-041), [API-080](#api-080), [API-121](#api-121) |
| FR-036 | M | [API-041](#api-041) |
| FR-037 | M | [API-041](#api-041), [API-042](#api-042), [API-080](#api-080), [API-083](#api-083), [API-084](#api-084), [API-121](#api-121) |
| FR-038 | M | [API-079](#api-079), [API-080](#api-080), [API-081](#api-081), [API-082](#api-082), [API-083](#api-083), [API-084](#api-084), [API-122](#api-122) |
| FR-039 | M | [API-040](#api-040), [API-074](#api-074), [API-085](#api-085), [API-086](#api-086), [API-087](#api-087) |
| FR-040 | M | [API-038](#api-038), [API-039](#api-039) |
| FR-041 | M | [API-043](#api-043), [API-044](#api-044), [API-045](#api-045), [API-123](#api-123), [API-124](#api-124) |
| FR-042 | M | [API-069](#api-069), [API-070](#api-070) |
| FR-043 | M | [API-071](#api-071) |
| FR-044 | M | [API-042](#api-042), [API-080](#api-080), [API-084](#api-084), [API-121](#api-121) |
| FR-045 | M | [API-072](#api-072), [API-073](#api-073), [API-075](#api-075), [API-077](#api-077) |
| FR-046 | M | [API-040](#api-040), [API-074](#api-074), [API-075](#api-075) |
| FR-047 | M | [API-038](#api-038), [API-039](#api-039), [API-045](#api-045) |
| FR-048 | M | [API-070](#api-070) |
| FR-049 | M | [API-029](#api-029), [API-103](#api-103), [API-104](#api-104) |
| FR-050 | M | [API-076](#api-076) |
| FR-051 | M | [API-076](#api-076) |
| FR-052 | M | [API-078](#api-078), [API-122](#api-122) |
| FR-053 | M | [API-039](#api-039), [API-045](#api-045) |
| FR-054 | M | [API-078](#api-078), [API-122](#api-122) |
| FR-055 | M | EP-G17 — internal durable notifications |
| FR-056 | M | [API-046](#api-046) |
| FR-057 | M | [API-046](#api-046), [API-090](#api-090) |
| FR-058 | M | [API-046](#api-046) |
| FR-059 | M | [API-088](#api-088), [API-089](#api-089), [API-090](#api-090), [API-091](#api-091) |
| FR-060 | M | [API-092](#api-092), [API-093](#api-093) |
| FR-061 | M | [API-093](#api-093) |
| FR-062 | M | [API-094](#api-094), [API-095](#api-095) |
| FR-063 | M | [API-085](#api-085), [API-086](#api-086), [API-087](#api-087) |
| FR-064 | M | [API-047](#api-047), [API-088](#api-088), [API-089](#api-089) |
| FR-065 | M | [API-048](#api-048), [API-049](#api-049), [API-050](#api-050), [API-051](#api-051) |
| FR-066 | M | [API-058](#api-058), [API-059](#api-059), [API-060](#api-060) |
| FR-067 | M | [API-061](#api-061), [API-062](#api-062), [API-063](#api-063) |
| FR-068 | M | [API-055](#api-055), [API-056](#api-056), [API-057](#api-057) |
| FR-069 | M | [API-055](#api-055), [API-056](#api-056), [API-057](#api-057) |
| FR-070 | M | [API-050](#api-050), [API-051](#api-051), [API-055](#api-055), [API-056](#api-056), [API-057](#api-057) |
| FR-071 | M | [API-050](#api-050), [API-051](#api-051), [API-068](#api-068) |
| FR-072 | M | [API-052](#api-052) |
| FR-073 | M | [API-053](#api-053), [API-054](#api-054) |
| FR-074 | M | [API-021](#api-021), [API-064](#api-064) |
| FR-075 | M | [API-066](#api-066) |
| FR-076 | M | [API-067](#api-067) |
| FR-077 | M | [API-037](#api-037), [API-067](#api-067) |
| FR-078 | M | [API-040](#api-040), [API-074](#api-074), [API-075](#api-075) |
| FR-079 | M | [API-077](#api-077), [API-095](#api-095) |
| FR-080 | M | [API-065](#api-065), [API-066](#api-066), [API-067](#api-067) |
| FR-081 | S | [API-064](#api-064), [API-118](#api-118) |
| FR-082 | M | [API-005](#api-005), [API-006](#api-006), [API-010](#api-010), [API-011](#api-011), [API-012](#api-012) |
| FR-083 | M | [API-098](#api-098), [API-099](#api-099), [API-100](#api-100) |
| FR-084 | M | [API-101](#api-101), [API-102](#api-102), [API-106](#api-106), [API-107](#api-107) |
| FR-085 | M | [API-005](#api-005), [API-006](#api-006), [API-010](#api-010), [API-011](#api-011), [API-012](#api-012), [API-101](#api-101), [API-102](#api-102), [API-106](#api-106), [API-107](#api-107) |
| FR-086 | M | [API-096](#api-096), [API-097](#api-097) |
| FR-087 | S | EP-G15 — support notes enhancement |
| FR-088 | M | [API-105](#api-105) |
| FR-089 | M | [API-103](#api-103), [API-104](#api-104) |
| FR-090 | S | [API-108](#api-108), [API-109](#api-109), [API-110](#api-110) |
| FR-091 | S | [API-108](#api-108), [API-109](#api-109), [API-110](#api-110) |
| FR-092 | S | [API-111](#api-111), [API-112](#api-112), [API-113](#api-113) |
| FR-093 | S | [API-114](#api-114), [API-115](#api-115), [API-116](#api-116) |
| FR-094 | M | [API-028](#api-028) |
| FR-095 | S | [API-117](#api-117), [API-118](#api-118) |
| FR-096 | S | [API-117](#api-117), [API-118](#api-118), [API-119](#api-119) |
| FR-097 | S | [API-117](#api-117), [API-119](#api-119) |
| FR-098 | C | [API-120](#api-120) |
| FR-099 | M | [API-105](#api-105) |
| FR-100 | C | EP-G16 — reviews enhancement |

#### Design verification scenarios

| Design capability | Verification scenario |
| ---------------------- | ------------------------------------------ |
| Atomic reservation | Two parallel orders for last available SKU |
| Multi-item transaction | One unavailable SKU causes full rollback |
| Idempotency | Concurrent identical checkout submissions |
| Order state locking | Cancellation and dispatch race |
| Refund consistency | Concurrent refund approvals exceed balance |
| Payment reconciliation | Gateway succeeds but response is lost |
| Durable jobs | Worker terminates after external operation |
| Audit integrity | Unauthorized attempt to edit history |
| Authorization | Customer accesses another order |
| Role revocation | Logged-in staff loses permission |
| Cart merging | Same guest cart merged twice |
| Return eligibility | Overlapping item-level requests |
| Historical data | Product edited after successful purchase |
| Backup recovery | Restore and compare business invariants |

#### Critical analysis acceptance associations

| Test ID | API entrypoint(s) or operation | Required observation |
| --- | --- | --- |
| SA-TC-001 | [API-037](#api-037) | Parallel last-unit purchases: one committed order/reservation only. |
| SA-TC-002 | [API-037](#api-037) | Identical submission returns original order. |
| SA-TC-003 | [API-037](#api-037) | Same operation key, changed payload rejected. |
| SA-TC-004 | [API-041](#api-041), [API-042](#api-042), [API-121](#api-121); worker recovery/expiry checks | Verified payment after browser close recovered independently. |
| SA-TC-005 | [API-041](#api-041), [API-121](#api-121), [API-080](#api-080) | Distinct successful attempts preserved; excess obligation. |
| SA-TC-006 | [API-042](#api-042), [API-121](#api-121); worker recovery/expiry checks | Unknown past deadline does not release stock. |
| SA-TC-007 | [API-071](#api-071); worker recovery/expiry checks | Unconfirmed COD expires and releases eligible allocation once. |
| SA-TC-008 | [API-074](#api-074), [API-075](#api-075), [API-077](#api-077) | Cancel vs handover race, one valid committed effect. |
| SA-TC-009 | [API-075](#api-075) | Non-manager denied packed exception. |
| SA-TC-010 | [API-066](#api-066) | Repeated stock receipt increments once. |
| SA-TC-011 | [API-078](#api-078), [API-122](#api-122) | Stale courier event cannot regress delivery. |
| SA-TC-012 | [API-046](#api-046), [API-086](#api-086), [API-087](#api-087) | Original net partial refund, conditional coupon scenario. |
| SA-TC-013 | [API-086](#api-086) | Concurrent commitments cannot exceed refundable funds. |
| SA-TC-014 | [API-004](#api-004), [API-035](#api-035) | Repeated guest merge no duplicate quantities. |
| SA-TC-015 | [API-101](#api-101), [API-106](#api-106), [API-107](#api-107) | Unauthorized self-escalation denied. |
| SA-TC-016 | [API-093](#api-093) | Failed inspection cannot increase available stock. |
| SA-TC-017 | [API-037](#api-037); worker recovery/expiry checks | Notification failure does not invalidate committed purchase. |
| SA-TC-018 | [API-101](#api-101); subsequent protected operation | Revocation denies subsequent unauthorized request. |

#### Technical validation dependencies

| Spike ID | Experiment | Success condition |
| --------- | ------------------------------------------- | --------------------------------------------------------- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement |
| SPIKE-007 | Object storage | Validated public/private media workflow |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks |

### 5.3 Pending operations and design decisions

Project Owner is accountable for EP-G01–020 and API-A01–044. Resolve the owning contract, permission and evidence
before its affected release slice. Existing operation families may satisfy a gap without adding another public
endpoint. Candidate paths below are proposals; permission approval and exact method/path review remain separate.

| Gap | Requirement and contract area | Proposed route or contract decision | Release / approval gate |
| --- | --- | --- | --- |
| EP-G01 | FR-094 | Mandatory policy page list/read/update and publication under `/admin/content/pages` and `/admin/content/pages/:id` or equivalent; version, preview/publication, accepted terms references. Do not attach to deferred banners. `policy.content.manage` E; publish D validation. | M / content, A08-23 |
| EP-G02 | FR-038 | Separate COD collection recording/verification from settlement; candidate `/admin/orders/:id/cod-collections` or scoped financial command. Evidence, amount, operation identity; exact collection authority unresolved. | M / finance, A08-09 |
| EP-G03 | FR-058, EIR-004 | Order-scoped return evidence upload intent/attachment and authorized retrieval; candidate `/orders/:id/return-evidence/uploads`; private signed URL issued only after ownership checks. Staff product upload not customer evidence grant. | M / after-sales, SPIKE-007 |
| EP-G04 | FR-071 | Upload validation/finalization plus attach/reorder/remove and size guide management, via product-specific commands or explicit safe field contract. Product media permission P. | M / catalog, A08-04 |
| EP-G05 | FR-068/070 | Attribute/option and price management may require separate endpoints; define supported attributes, canonical variant key and per-variant price update scope. | M / catalog, D validation |
| EP-G06 | FR-049 | Staff delivery zone CRUD/charge configuration under scoped settings or dedicated delivery-zone resources; no arbitrary key writes. Dataset/calendar open. | M / shipping, DB-A43 |
| EP-G07 | FR-084/085 | Privileged approval read/request/decision/application/revoke contract with bound target, role set, actor and one-time use. Candidate decision endpoint only after approver identity and lifecycle resolved. | M / identity, A08-15–17 |
| EP-G08 | FR-082/085 | Distinct staff logout/session endpoints or explicit audience selection; safe MFA enrollment/verification/recovery and reset. No public full-session bypass. | M / SPIKE-006 |
| EP-G09 | FR-041/032/046/056 | Newly placed guest order proof and conversion into order-scoped session before protected follow-up, no guessed order UUID access. | M / identity/checkout, A08-21 |
| EP-G10 | FR-047/053 | Include receipt and progress projections or explicit own-order receipt endpoint; receipt not statutory invoice; no public order lookup. | M / orders |
| EP-G11 | FR-054/045 | Explicit reattempt, RTO receipt and order closure command or tightly constrained evidence events; define actor/action and state guards. | M / fulfillment, A08-08 |
| EP-G12 | FR-057/060/062/064 | Return exception review, rejected inspection, alternatives, replacement cancellation and resolution closure; exact state and authority still open. | M / after-sales, A08-11–13 |
| EP-G13 | FR-039/063 | Refund obligation/execution/status/reconcile/retry contracts; no blind duplicate refund, no arbitrary cancellation/release. Define reference relationships and retry representation. | M / finance, DB-A21 |
| EP-G14 | FR-016; no catalog operation | Candidate wishlist GET/add/remove under `/me/wishlist`; authenticated own items only. | C / v1.2 |
| EP-G15 | FR-087; no catalog operation | Candidate scoped support notes create/read under customer support resource; not public and not mandatory return reasons. | S / v1.1 |
| EP-G16 | FR-100; no catalog operation | Candidate verified-purchase review submission and separate moderation; preserve review priority and distinct permissions. | C / v1.2 |
| EP-G17 | FR-055, EIR-003; no public route needed | Internal durable notification delivery and recovery from business events; authorized status only if justified. No new public send endpoint. | M / worker, SPIKE-005 |
| EP-G18 | FR-095–098 | Sales/order/inventory summary coverage, event periods, export scope; optional dashboard not required for MVP operational queues. | S/C / enhancement, A08-25 |
| EP-G19 | FR-093 | Featured product assignment and homepage configuration when CMS enabled; public homepage M independent of this. | S / enhancement |
| EP-G20 | FR-033–037/044 | Browser-return and provider notification adapters, verification and async recovery; exact callback verbs, raw/form body, ACK protocol TBD in spike. No new success endpoint that marks paid. | M / SPIKE-004 |

| ID | Severity | Finding / risk | Proposed resolution and acceptance gate |
| --- | --- | --- | --- |
| API-A01 | High | Grouped path entries require method-specific contracts | The catalog retains 124 distinct method/path operations from 108 grouped path entries; verify route coverage during implementation. |
| API-A02 | High | Most endpoints lack full wire contract | Use logical DTO/response fields with candidate flags, schema review and OpenAPI generation per slice. |
| API-A03 | High | Request/response envelopes and paging unspecified | Agree bounded limits, stable cursor with tie-break, empty pages, invalid cursor errors; verify catalog query plans. |
| API-A04 | Critical | Route existence confused with authorization | Map each method to AUT action and projection; candidate grants denied, validate D decompositions first. |
| API-A05 | Critical | Guest order after checkout proof undefined | Resolve order-scoped proof/session, no access from guessed ID; SPIKE-006/checkout. |
| API-A06 | Critical | Staff/customer session endpoints ambiguous | Separate audience and MFA assurance; staff logout/current session contract; SPIKE-006. |
| API-A07 | High | MFA enrollment/recovery/reset authority incomplete | Security Design and SPIKE-006; restrict challenge scope and never elevate before verified MFA. |
| API-A08 | Critical | Cookie authentication requires CSRF contract | Independent CSRF validation, origin rules and appropriate callback exception design; Security Design. |
| API-A09 | High | Identity enumeration and unbounded recovery abuse | Generic responses, single-use credentials, rate limits; verify negative cases. |
| API-A10 | High | Public listing may leak draft or mis-match variants | Published-only projection, combined filters on same eligible variant, invalidation; catalog slice. |
| API-A11 | High | Price ranges and availability cache semantics | Fresh quote/availability, server-side authoritative revalidation, stable pagination; no shared private cache. |
| API-A12 | Critical | Quote binding/version/expiry not fully specified | Bind principal/cart/version/amount/zone/terms, revalidate and require changed-price reconfirmation; checkout. |
| API-A13 | Critical | Money representation and overflow | Exact BDT minor-unit strings, bounds, canonical parsing, deterministic allocation; financial slice. |
| API-A14 | Critical | Checkout replay and conflict semantics | Same scoped key/hash returns prior effect, changed payload 409, in-flight and TTL open; SPIKE-003/DB-A17. |
| API-A15 | Critical | Shared transaction and global lock ordering unverified | Order+reservation atomic, reject partial SKU commit; SPIKE-002/003 and DB-A14. |
| API-A16 | High | Cart merge on login vs explicit route can duplicate | Source conversion identity, same operation across triggers, cap/notify, no reservation; CR-006. |
| API-A17 | Critical | Payment status and attempt state conflated | Distinct attempt/overall position, exact verified amount and identity, no browser-paid signal; CR-001. |
| API-A18 | Critical | Expiry treated as failure | No release on unknown timeout, original window and reconciliation/escalation; CR-001, SPIKE-004. |
| API-A19 | Critical | Provider callback formats/authentication unknown | Adapter-specific exact method/content/signature or independent verification/ACK; no live assumption; SPIKE-004. |
| API-A20 | Critical | Excess/late payments discarded or reopen cancelled order | Retain genuine funds, recover only eligible order+stock, otherwise refund obligation; CR-001. |
| API-A21 | High | COD collection distinct endpoint missing | EP-G02; preserve independent collection/settlement, resolve authorized action/evidence. |
| API-A22 | Critical | COD expiry and confirmation race | 24 elapsed hours for unconfirmed only, lock/recheck guard and exactly-once release; CR-002. |
| API-A23 | Critical | Normal vs manager packed cancellation | Explicit separate endpoints and no handover/booking/payment guard; CR-003. |
| API-A24 | Critical | Booking success not physical dispatch | Handover consumes stock exactly once, unknown booking reconcile, stale events rejected; fulfillment. |
| API-A25 | High | Reattempt/RTO/closure operations incomplete | EP-G11; state evidence, no duplicate dispatch, role approval pending. |
| API-A26 | High | Category/collection, attribute and media routes lack exact scope | EP-G04/05; P denied; confirm D before concrete binding. |
| API-A27 | High | Private return evidence upload/read not specified | EP-G03; order/case ownership, validated upload, scoped signed URL; SPIKE-007. |
| API-A28 | Critical | Concurrent return quantity requests | Lock original item/eligibility, no double active allocation; CR-004. |
| API-A29 | Critical | Exchange receipt/inspect/allocation/disposition and grant gaps | EP-G12, no early replacement hold, equal value same product, P deny. |
| API-A30 | Critical | Refund approval and external execution conflated | Commit obligation and cap including pending, 202 only durable, verify outcome, retain unresolved funds; CR-005. |
| API-A31 | Critical | Financial per-unit residual and shipping policy gaps | net paid values, no invented rounding rule; DB-A22 and BRP outstanding items. |
| API-A32 | High | Financial/list/return/stock projections not fully scoped | Default deny ambiguous fields, restrict searches and evidence links; A08-05/09/26. |
| API-A33 | Critical | Privileged approval decision route/identity missing | EP-G07; independent owner-authorized approver, bind request/application, prevent self-escalation; A08-15–17. |
| API-A34 | Critical | Shared settings path can allow key swapping | Action/key allowlists, appropriate read projection, security/business split; no arbitrary settings updates. |
| API-A35 | High | Mandatory policy admin omitted from route register | EP-G01, FR-094 M; no optional CMS dependency, publish decomposition validation. |
| API-A36 | Medium | Optional wishlist/notes/reviews routes missing | EP-G14–16; keep S/C priorities, design later. |
| API-A37 | High | Notification delivery mistaken for synchronous checkout success | EP-G17; durable event/job, recovery, no public send route. |
| API-A38 | High | Reports mix sales and cash and unbounded exports | CR-008, event timestamps, Asia/Dhaka period, explicit export permission, CSV safe fields; S/C. |
| API-A39 | High | HTTP problem code catalog and async semantics incomplete | Define per-operation status and codes, field errors, correlation, sanitized provider error, no misleading accepted-as-complete. |
| API-A40 | High | Health/readiness disclosure and rate limits not finalized | Minimal health response and deployment access policy, no internal diagnostics to public; Security Design/operations. |
| API-A41 | High | Feature OpenAPI and client compatibility evidence pending | SPIKE-001, generate versioned spec from implemented DTOs, lint and contract tests; no fake generated clients. |
| API-A42 | High | Audit and history can be exposed or rewritten via generic CRUD | Scoped immutable business event history, redaction, no silent delete/edit; explicit commands only. |
| API-A43 | High | Delivery serviceability and working-day calendar incomplete | EP-G06, DB-A43; use approved configurable defaults, no invented zone or commercial rules. |
| API-A44 | High | Error-rate/latency targets and deployment contracts untested | Verify SRS workload and NFR-002/003/004/005, SPIKE-008, no performance claim. |

## References

| Reference | Responsibility |
| --- | --- |
| [Project Charter](../01-product/project-charter.md) | Scope, objectives and governance |
| [Business Requirements](../01-product/business-requirements.md) | Operating model and business needs |
| [Business Rules](../01-product/business-rules.md) | Policies, timing and invariants |
| [SRS](../02-requirements/srs.md) | Initial 171-requirement specification, priorities and acceptance criteria |
| [Traceability Matrix](../02-requirements/traceability-matrix.md) | Requirement-to-design and verification relationships |
| [System Analysis](../03-system-analysis/system-analysis.md) | Actors, domains and logical flows |
| [Use Cases](../03-system-analysis/use-cases.md) | Interaction and exception paths |
| [Workflows](../03-system-analysis/workflows.md) | Independent lifecycles and transition guards |
| [Authorization](../03-system-analysis/authorization.md) | Effective resource–action grants and pending decisions |
| [Software Design](software-design.md) | Runtime structure and module collaboration |
| [Database Design](database-design.md) | Persistence, integrity and transaction design |
| [Security Design](security-design.md) | Threats, controls and security verification |
| [Architecture Decision Records](adr/README.md) | Decision rationale, consequences and revisit criteria |
| [Engineering Standards](engineering-standards.md) | Engineering conventions and delivery gates |

[UI/UX Specification](../05-design/ui-ux-specification.md) and [Design System](../05-design/design-system.md) define
views and reusable design contracts. [Development Plan](../06-planning/development-plan.md),
[Product Backlog](../06-planning/product-backlog.md) and
[Risk and Decision Register](../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../07-quality/test-plan.md) defines verification strategy and acceptance gates. Implementation evidence
belongs to the relevant test and release records.
