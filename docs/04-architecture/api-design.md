# SHAAJ — API Design Specification

**Document ID:** SHAAJ-API-001 | **Version:** 1.0 | **Status:** Approved · [approval register](../../README.md#section-approved-documentation-baseline).
**Owner:** Project Owner / Solo Developer | **Repository:** `docs/04-architecture/api-design.md`

## Contents

- [00. Document Control](#section-00-document-control)
- [01. API Scope and Architecture](#section-01-api-scope-and-architecture)
- [02. Shared Contract Conventions](#section-02-shared-contract-conventions)
- [03. Authentication and Authorization](#section-03-authentication-and-authorization)
- [04. Authentication and Customer API](#section-04-authentication-and-customer-api)
- [05. Public Catalog API](#section-05-public-catalog-api)
- [06. Cart and Checkout API](#section-06-cart-and-checkout-api)
- [07. Admin Catalog and Inventory API](#section-07-admin-catalog-and-inventory-api)
- [08. Admin Orders and Finance API](#section-08-admin-orders-and-finance-api)
- [09. Admin After-sales and Management API](#section-09-admin-after-sales-and-management-api)
- [10. Marketing, Content and Reporting API](#section-10-marketing-content-and-reporting-api)
- [11. Integration and Health API](#section-11-integration-and-health-api)
- [12. Critical Contract and Idempotency Design](#section-12-critical-contract-and-idempotency-design)
- [13. Endpoint Gap and Reconciliation Register](#section-13-endpoint-gap-and-reconciliation-register)
- [14. OpenAPI, Client and Version Management](#section-14-openapi-client-and-version-management)
- [15. Verification and Traceability](#section-15-verification-and-traceability)
- [16. Approval and Maintenance](#section-16-approval-and-maintenance)
- [Appendix A — Original source traceability](#section-appendix-a-original-source-traceability)

<a id="section-00-document-control"></a>

## 00. Document Control

The API register covers 124 method-and-path combinations from 108 source rows. Each entry connects an operation to its
access rules and expected behavior. Field types, response projections and status codes are design proposals unless
identified as source examples. Candidate routes and permissions require separate approval. Executable OpenAPI contracts
and runtime checks are pending.

**Precedence:** SRS v1.1 owns software obligations and release scope; BRP owns normative business policies; AUT owns
access grants; WFS owns states; DBD owns persistence design; SDD owns architectural boundaries; this document owns API
design and interface behavior. Conflicts require an explicit decision, not silent replacement. Future executable OpenAPI
and reviewed DTOs own exact wire contracts. Historical source and original rows are preserved for traceability.

| Reference | Repository location |
| --- | --- |
| Project Charter | [Project Charter](../01-product/project-charter.md) |
| BRD | [Business Requirements](../01-product/business-requirements.md) |
| BRP | [Business Rules](../01-product/business-rules.md) |
| SRS v1.1 | [SRS](../02-requirements/srs.md) |
| SAD | [System Analysis](../03-system-analysis/system-analysis.md) |
| UCS | [Use Cases](../03-system-analysis/use-cases.md) |
| WFS | [Workflows](../03-system-analysis/workflows.md) |
| AUT | [Authorization](../03-system-analysis/authorization.md) |
| SDD | [Software Design](software-design.md) |
| DBD | [Database Design](database-design.md) |
| Original source | SHAAJ.md, Phase 05 §§5.25–5.42 and §5.50; blueprint source map in Appendix A |

<a id="section-01-api-scope-and-architecture"></a>

## 01. API Scope and Architecture

The Next.js customer storefront and administration portal consume the NestJS resource-oriented API under `/api/v1`. The
19 logical backend modules and their boundaries are defined in SDD; API handlers invoke authorized application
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

### Endpoint inventory

| Original endpoint group | Source rows | Method/path operations |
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

<a id="section-02-shared-contract-conventions"></a>

## 02. Shared Contract Conventions

Base path: `/api/v1`. Original register paths are relative to this base. Health endpoint exposure (API prefix vs
deployment route) remains an implementation decision, not a silent rename.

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
collections; decide exact pagination envelope, cursor encoding/expiry and error field schema before generating OpenAPI.
Public default 24, bounded admin pagination; no arbitrary unbounded export. Use ISO 8601 instants; report date filters
interpret Asia/Dhaka start-inclusive/end-exclusive periods. Money is string-encoded integer minor units (e.g.
`"196000"`), not a decimal BDT amount or floating point. Parse and validate integer string range; no JSON BigInt. No
client total is authoritative. Distinguish order number, resource UUID, provider reference and operation identity.
Convert `:id` notation to `{id}` in OpenAPI, without changing route semantics. Document request correlation and
redaction; exact header name/propagation remains open.

### Error representation and HTTP status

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

### Interface-wide rules

- Validate DTOs and allowlisted fields server-side; reject unsupported or forbidden state/role/amount fields. No mass
  assignment or generic status PATCH. Explicit commands for stateful operations. Route-level and resource-level access
  required even on retries or list filters. Distinguish 401/403/404 concealment; define safe generic responses for
  account and guest access.
- Published product views can show zero stock but cannot sell unavailable variants.
  Category/size/color/price/availability filters must match the same eligible variant. Public cursor stable with
  deterministic ID tie-breaker. Preserve English UI/Bengali Unicode text and local address/contact validation. No claim
  of verified Bengali stemming.
- Public cache allowed for published content with invalidation; fresh availability; no shared cache for checkout,
  order/payment status or private data. Search/catalog latency and checkout p95 are SRS targets, not verified results.
  Conditional writes and concurrency use DBD; API version/cart version/preconditions to be designed, not invented.
- Async processing may use 202 only when durable work accepted; acceptance does not mean successful payment, refund or
  courier handover. Status polling or query resource to be specified. Keep external provider errors sanitized; use
  structured problem codes for state, validation, idempotency and stock conflicts. Do not expose stack traces, PII,
  tokens or credentials. Health routes return minimal status only.

### Logical schema and common testing convention

IDs are UUIDs unless an explicitly public slug, order number, external reference, operation identity or source
placeholder is intended. Quantity is an integer, money an integer minor-unit string, time an ISO 8601 instant, and
enumerations allowlisted. Path IDs, query filters, cookie audience, CSRF proof and applicable operation identity are
part of the input even when not repeated. No raw database entity serialization; response fields must be explicitly
allowlisted. Request bodies are logical inputs (not approved JSON field names). GETs have no body or business side
effects. For private responses use no shared cache; public caching must not make availability or policy version stale.
Exact cursor envelope, request ID header, conditional-write schema, default errors per operation and DTO names must be
decided and checked before implementing that slice.

Each operation below lists method-specific logical input/output, candidate success status, access mapping, relevant
source constraints and planned verification. Every operation inherits valid-input, malformed-input, authorization and
foreign-resource-ID tests where relevant, safe redaction and rate-limit checks, plus replay/concurrency/rollback for
applicable mutations. No listed status or response field expands an access grant. Where a row groups multiple actions,
authorize the exact requested action and resource, not their union; ambiguous projections remain denied.

<a id="section-03-authentication-and-authorization"></a>

## 03. Authentication and Authorization

Public reads expose published content only. Public identity/recovery entry is abuse-limited; credential completion
requires valid one-time proof. Customer session is opaque, hashed at rest, secure HttpOnly host-only cookie,
SameSite=Lax with independent CSRF validation. Staff audience separate; appropriate MFA before privilege. Guest cart
ownership is not guest order authorization. Guest order access uses matching order number/email with generic response,
single-use proof and exact order-scoped session; initial guest checkout proof binding is unresolved (A08-21). An
authenticated principal still needs current account status, appropriate audience, permission, resource scope and
state/invariant guards. Providers use verified adapter identity and trusted independent evidence, not staff sessions;
internal jobs have constrained command authority. CSRF mechanism, cookie names, allowed origin and provider callback
exceptions belong to Doc12, SPIKE-006. No shared unrestricted reviewer super-admin.

Staff action notation follows AUT §06: E/R allow only approved scope; D requires validation before independent
assignment; P and absent grants deny. Mixed GET/write rows are separated below; each method requires its own authorized
scope. Any staff projection not yet specified stays restricted. No API design decision may turn a P action into an
effective grant. AUT remains the authoritative role-cell register; access snapshots below are derived references, not
independent grants.

### Authorization deployment gate

The action names below are documentary mappings, not executable permission seeds. The per-operation snapshots summarize
AUT §06 cells, not new grants. E/R allow only their existing approved scope; D is held from independent assignment until
validation; P and absent grant deny by default. If a contract requires a candidate or unresolved scope, the affected
slice is blocked until explicit approval (not dropped from MVP). Manage/write authority does not imply a read grant: GET
settings, permission discovery and privileged approval list require explicit read-scope validation. A general role,
action mapping or documented success response is never evidence of access. No customer, guest, provider or worker
inherits staff authority. Recheck authorization on replay, read and mutation; role revocation must take effect on later
requests. Security implementation and proof remain Doc12/SPIKE-006 responsibilities.

<a id="section-04-authentication-and-customer-api"></a>

## 04. Authentication and Customer API

### API-001 — `POST /auth/register`

**Source:** APIR-001 / L6930 (original relative path; prefix `/api/v1`). **Requirements:** FR-001. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-001.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Email (string), password (secret), applicable registration fields. |
| Success | Uniform non-enumerating acknowledgement (candidate 200/202 only when appropriate); response status, body and timing must not reveal whether the account already exists. Verification-required indication only if safe. |
| Validation and guards | Email/password registration; generic handling of existing identity; verification flow, no session assurance assumed. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-002 — `POST /auth/verify-email`

**Source:** APIR-002 / L6931 (original relative path; prefix `/api/v1`). **Requirements:** FR-003. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-001.

| Contract element | Specification |
| --- | --- |
| Access | Public credential; no implied staff grant |
| Logical input | One-time verification proof (secret). |
| Success | 200 permitted result (candidate). Verification result, no proof echoed. |
| Validation and guards | Single-use email credential; expiry, consumption, verification result; no raw token returned. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-003 — `POST /auth/resend-verification`

**Source:** APIR-003 / L6932 (original relative path; prefix `/api/v1`). **Requirements:** FR-003. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-001.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Email (string). |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Generic acknowledgement regardless of account existence. |
| Validation and guards | Email verification resend; generic response and rate limit; no account enumeration. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Rate-limited request and durable notification if eligible; no account/order existence disclosure; exact dedup policy open. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-004 — `POST /auth/login`

**Source:** APIR-004 / L6933 (original relative path; prefix `/api/v1`). **Requirements:** FR-002, FR-021, FR-022.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-002, UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Email and password; optional existing guest cart identity bound to principal. |
| Success | 200 permitted result (candidate). Customer session cookie, safe account summary and merge notices. |
| Validation and guards | Credentials, cookie session, account state; merge guest cart safely; no token in JSON. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Cart conversion identity when merge triggered (CR-006); authentication itself not checkout-key replay. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | SA-TC-014; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-005 — `POST /auth/logout`

**Source:** APIR-005 / L6934 (original relative path; prefix `/api/v1`). **Requirements:** FR-002, FR-082, FR-085.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-002, UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Session audience unresolved; no implied staff grant |
| Logical input | Current audience session and CSRF proof. |
| Success | 204 no body or 200 permitted result (choose per DTO). Session revoked and matching cookie cleared. |
| Validation and guards | Revoke current session and clear appropriate cookie; staff logout contract needs explicit audience decision. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-006 — `GET /auth/session`

**Source:** APIR-006 / L6935 (original relative path; prefix `/api/v1`). **Requirements:** FR-002, FR-008, FR-082,
FR-085. **Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links
(derived):** UC-002, UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Session audience unresolved; no implied staff grant |
| Logical input | Current audience session cookie. |
| Success | 200 permitted result (candidate). Minimal authentication status, account assurance and allowed capability summary. |
| Validation and guards | Return minimal session/account assurance and capability projection; no session secret; audience separation. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-007 — `POST /auth/forgot-password`

**Source:** APIR-007 / L6936 (original relative path; prefix `/api/v1`). **Requirements:** FR-004. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-002.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Email (string). |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Generic acknowledgement, eligible recovery delivery scheduled. |
| Validation and guards | Recovery request generic response, rate limiting; no identity disclosure. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Rate-limited request and durable notification if eligible; no account/order existence disclosure; exact dedup policy open. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-008 — `POST /auth/reset-password`

**Source:** APIR-008 / L6937 (original relative path; prefix `/api/v1`). **Requirements:** FR-004, FR-008. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-002.

| Contract element | Specification |
| --- | --- |
| Access | Public credential; no implied staff grant |
| Logical input | One-time reset proof and new password (secrets). |
| Success | 200 permitted result (candidate). Reset result, old sessions revoked. |
| Validation and guards | Single-use reset credential and new password; revoke affected sessions; generic errors. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-009 — `POST /auth/change-password`

**Source:** APIR-009 / L6938 (original relative path; prefix `/api/v1`). **Requirements:** FR-008. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-002.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Current and new passwords (secrets). |
| Success | 200 permitted result (candidate). Password change result, affected sessions revoked. |
| Validation and guards | Current/new password, revoke existing access; session rotation/re-authentication contract pending. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-010 — `POST /auth/staff/login`

**Source:** APIR-010 / L6939 (original relative path; prefix `/api/v1`). **Requirements:** FR-082, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Staff authentication entry; no implied staff grant |
| Logical input | Staff credentials. |
| Success | 200 permitted result (candidate). Restricted MFA challenge or required enrollment indication, not full session. |
| Validation and guards | Credentials; restricted pre-MFA challenge, not full staff session; generic failure. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-011 — `POST /auth/staff/mfa/verify`

**Source:** APIR-011 / L6940 (original relative path; prefix `/api/v1`). **Requirements:** FR-082, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Staff MFA challenge; no implied staff grant |
| Logical input | Challenge proof and TOTP/recovery factor. |
| Success | 200 permitted result (candidate). Staff session cookie after valid MFA and minimal assurance summary. |
| Validation and guards | Verify challenge and factor; consume challenge, issue correct staff session; replay protection. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-012 — `POST /auth/staff/mfa/enroll`

**Source:** APIR-012 / L6941 (original relative path; prefix `/api/v1`). **Requirements:** FR-082, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Staff enrollment context; no implied staff grant |
| Logical input | Restricted enrollment context, factor setup/confirmation proof. |
| Success | 200 permitted result (candidate). Enrollment challenge or confirmation and one-time recovery-code delivery as appropriate; exact sequence open. |
| Validation and guards | Enrollment proof and recovery code handling; enrollment and reset authority separate; no unrestricted session. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-013 — `GET /me/profile`

**Source:** APIR-013 / L6942 (original relative path; prefix `/api/v1`). **Requirements:** FR-005. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-003.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Current customer session. |
| Success | 200 permitted result (candidate). Own profile projection. |
| Validation and guards | GET scoped profile; PATCH allowlisted editable fields; no roles or ownership changes. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-014 — `PATCH /me/profile`

**Source:** APIR-013 / L6942 (original relative path; prefix `/api/v1`). **Requirements:** FR-005. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-003.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Allowlisted editable profile fields. |
| Success | 200 permitted result (candidate). Updated own profile. |
| Validation and guards | GET scoped profile; PATCH allowlisted editable fields; no roles or ownership changes. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-015 — `GET /me/addresses`

**Source:** APIR-014 / L6943 (original relative path; prefix `/api/v1`). **Requirements:** FR-006. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-003.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Current customer, bounded list parameters if needed. |
| Success | 200 permitted result (candidate). Own saved addresses. |
| Validation and guards | GET saved addresses; POST valid address; S only; checkout independent. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-016 — `POST /me/addresses`

**Source:** APIR-014 / L6943 (original relative path; prefix `/api/v1`). **Requirements:** FR-006. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-003.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Valid address fields. |
| Success | 200 permitted result (candidate). New saved address. |
| Validation and guards | GET saved addresses; POST valid address; S only; checkout independent. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-017 — `PATCH /me/addresses/:id`

**Source:** APIR-015 / L6944 (original relative path; prefix `/api/v1`). **Requirements:** FR-006. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-003.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Address ID, allowlisted address fields. |
| Success | 200 permitted result (candidate). Updated own address. |
| Validation and guards | PATCH/DELETE own address; historical order snapshots unchanged; S only. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-018 — `DELETE /me/addresses/:id`

**Source:** APIR-015 / L6944 (original relative path; prefix `/api/v1`). **Requirements:** FR-006. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-003.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Address ID. |
| Success | 204 no body or 200 permitted result (choose per DTO). Deletion acknowledgement, snapshots unchanged. |
| Validation and guards | PATCH/DELETE own address; historical order snapshots unchanged; S only. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-016, BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-05-public-catalog-api"></a>

## 05. Public Catalog API

### API-019 — `GET /products`

**Source:** APIR-016 / L6950 (original relative path; prefix `/api/v1`). **Requirements:** FR-010, FR-013, FR-014.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Category, price, size, color, availability, sort and cursor/limit filters. |
| Success | 200 permitted result (candidate). Published product summaries and next cursor. |
| Validation and guards | Published products, category/price/size/color/availability filters, same variant intersection, stable cursor. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-020 — `GET /products/:slug`

**Source:** APIR-017 / L6951 (original relative path; prefix `/api/v1`). **Requirements:** FR-015. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-005.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Product slug. |
| Success | 200 permitted result (candidate). Published product detail, media, size guide, variant prices/availability. |
| Validation and guards | Published detail, variants, fabric, size guide and images; zero-stock display allowed. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 404 missing/unpublished. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-021 — `GET /products/:slug/availability`

**Source:** APIR-018 / L6952 (original relative path; prefix `/api/v1`). **Requirements:** FR-015, FR-074. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-005, UC-019.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Product slug. |
| Success | 200 permitted result (candidate). Eligible variant availability projection. |
| Validation and guards | Purchasable variant availability projection only; no warehouse costs/reservations exposed. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 404 missing/unpublished. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-022 — `GET /categories`

**Source:** APIR-019 / L6953 (original relative path; prefix `/api/v1`). **Requirements:** FR-010. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Optional navigation context. |
| Success | 200 permitted result (candidate). Visible category hierarchy. |
| Validation and guards | Published/visible category navigation; hierarchy representation pending. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-023 — `GET /categories/:slug/products`

**Source:** APIR-020 / L6954 (original relative path; prefix `/api/v1`). **Requirements:** FR-010, FR-013, FR-014.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Category slug, listing filters, sort and cursor/limit. |
| Success | 200 permitted result (candidate). Published matching category product summaries and cursor. |
| Validation and guards | Category-scoped listing, same listing rules and pagination. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 404 missing/unpublished. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-024 — `GET /collections`

**Source:** APIR-021 / L6955 (original relative path; prefix `/api/v1`). **Requirements:** FR-011. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Optional bounded navigation/list parameters. |
| Success | 200 permitted result (candidate). Visible collection summaries. |
| Validation and guards | Visible collections; no draft merchandising. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-025 — `GET /collections/:slug/products`

**Source:** APIR-022 / L6956 (original relative path; prefix `/api/v1`). **Requirements:** FR-011, FR-013, FR-014.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Collection slug, listing filters, sort and cursor/limit. |
| Success | 200 permitted result (candidate). Published member product summaries and cursor. |
| Validation and guards | Collection membership listing and filters; no duplicate products. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 404 missing/unpublished. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-026 — `GET /search`

**Source:** APIR-023 / L6957 (original relative path; prefix `/api/v1`). **Requirements:** FR-012, FR-013, FR-014.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Search term, listing filters, sort and cursor/limit. |
| Success | 200 permitted result (candidate). Matching published product summaries and cursor. |
| Validation and guards | Keyword search plus applicable filters, stable sort; search semantics and cursor TBD. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-027 — `GET /content/homepage`

**Source:** APIR-024 / L6958 (original relative path; prefix `/api/v1`). **Requirements:** FR-009. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-004.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Public request; optional supported locale context. |
| Success | 200 permitted result (candidate). Published homepage composition with mandatory navigation and featured display. |
| Validation and guards | Published homepage; mandatory navigation/featured display without mandatory CMS. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-028 — `GET /content/pages/:slug`

**Source:** APIR-025 / L6959 (original relative path; prefix `/api/v1`). **Requirements:** FR-094. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-015, UC-029.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Page slug. |
| Success | 200 permitted result (candidate). Published page title/content/version. |
| Validation and guards | Published policy/contact/terms content, version; no draft exposure. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 404 missing/unpublished. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-029 — `GET /delivery-zones`

**Source:** APIR-026 / L6960 (original relative path; prefix `/api/v1`). **Requirements:** FR-025, FR-049. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-007, UC-023.

| Contract element | Specification |
| --- | --- |
| Access | Public; no implied staff grant |
| Logical input | Optional area search/filter. |
| Success | 200 permitted result (candidate). Serviceable delivery zone projection and applicable charge (minor units). |
| Validation and guards | Serviceable area projection and applicable charges; exact zone dataset unresolved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-003–005/007/010. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-06-cart-and-checkout-api"></a>

## 06. Cart and Checkout API

### API-030 — `GET /cart`

**Source:** APIR-027 / L6976 (original relative path; prefix `/api/v1`). **Requirements:** FR-020, FR-021. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Own customer or guest cart context. |
| Success | 200 permitted result (candidate). Cart items, current eligibility/prices, subtotal and version. |
| Validation and guards | Items, current subtotal, cart version and eligibility; no stock reservation. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-004; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-031 — `POST /cart/items`

**Source:** APIR-028 / L6977 (original relative path; prefix `/api/v1`). **Requirements:** FR-017, FR-020. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Variant ID, positive integer quantity, applicable cart version. |
| Success | 201 created (candidate); replay status TBD if applicable. Updated cart/item and authoritative subtotal/version. |
| Validation and guards | Variant and positive quantity; authoritative price/availability, version, new subtotal. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-032 — `PATCH /cart/items/:id`

**Source:** APIR-029 / L6978 (original relative path; prefix `/api/v1`). **Requirements:** FR-018, FR-019, FR-020.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Cart item ID, positive integer quantity, applicable cart version. |
| Success | 200 permitted result (candidate). Updated cart and subtotal/version. |
| Validation and guards | PATCH quantity; DELETE item; ownership, stock and version conflict checks. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002/004; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-033 — `DELETE /cart/items/:id`

**Source:** APIR-029 / L6978 (original relative path; prefix `/api/v1`). **Requirements:** FR-018, FR-019, FR-020.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Cart item ID, applicable cart version. |
| Success | 204 no body or 200 permitted result (choose per DTO). Updated cart or deletion acknowledgement; no reservation. |
| Validation and guards | PATCH quantity; DELETE item; ownership, stock and version conflict checks. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-002/004; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-034 — `DELETE /cart/items`

**Source:** APIR-030 / L6979 (original relative path; prefix `/api/v1`). **Requirements:** FR-019, FR-020. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Own cart context, applicable version. |
| Success | 204 no body or 200 permitted result (choose per DTO). Cleared cart or acknowledgement. |
| Validation and guards | Clear own cart; no order or reservation change. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-035 — `POST /cart/merge`

**Source:** APIR-031 / L6980 (original relative path; prefix `/api/v1`). **Requirements:** FR-021, FR-022. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-006.

| Contract element | Specification |
| --- | --- |
| Access | Customer own + guest source; no implied staff grant |
| Logical input | Authenticated target cart, verified guest source cart, conversion identity. |
| Success | 200 permitted result (candidate). Merged cart, adjusted quantities, current prices and notices. |
| Validation and guards | Source conversion identity, target cart, CR-006 cap/current price/notices, atomic replay; originals retained on failure. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Source cart conversion identity; atomic merge and same result/no double count. |
| Business constraints (association) | BR-008–012/016; CR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | SA-TC-014; SA-TC-014; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-036 — `POST /checkout/quote`

**Source:** APIR-032 / L6981 (original relative path; prefix `/api/v1`). **Requirements:** FR-023, FR-024, FR-025,
FR-026, FR-027. **Release:** M/S (associated requirement priorities; mixed capabilities conditional). **Use case links
(derived):** UC-007.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Cart version, delivery area, payment method, optional enabled coupon. |
| Success | 200 permitted result (candidate). Itemized authoritative quote, currency, version and total; no stock hold. |
| Validation and guards | Original quote example; validate current cart/zone/payment; promotions conditional; not a reservation. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read/revalidate quote; no reservation; quote persistence and expiry open. |
| Business constraints (association) | BR-008–012/016–020/024/034; INV-009–012/030. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-004/006/027/028; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-037 — `POST /checkout/orders`

**Source:** APIR-033 / L6982 (original relative path; prefix `/api/v1`). **Requirements:** FR-007, FR-023, FR-024,
FR-025, FR-027, FR-028, FR-029, FR-030, FR-031, FR-032, FR-033, FR-077. **Release:** M (associated requirement
priorities; mixed capabilities conditional). **Use case links (derived):** UC-007, UC-008, UC-009, UC-020, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | Own cart; no implied staff grant |
| Logical input | Quote ID, cart version, customer contact/address, payment method, accepted terms version, checkout key. |
| Success | 201 Created (source example); replay status TBD. 201 order ID/number, order/payment state, currency, total and next action. |
| Validation and guards | Original order example; idempotency, quote reconfirmation, atomic snapshots/reservation; guest follow-up proof unresolved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Principal + checkout key + canonical hash; atomic order/snapshots/reservations and stored result; changed payload 409. |
| Business constraints (association) | BR-008–012/016–020/024/034; INV-009–012/030. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-003–007/017/030; SA-TC-001, SA-TC-002, SA-TC-003, SA-TC-017; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-038 — `GET /me/orders`

**Source:** APIR-034 / L6983 (original relative path; prefix `/api/v1`). **Requirements:** FR-040, FR-047. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Customer session, bounded history filters/cursor. |
| Success | 200 permitted result (candidate). Own order history and permitted receipt summary. |
| Validation and guards | Account-scoped history and receipt projection; pagination; no guest account-wide list. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-017/019/020/045; INV-016/026. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-018; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-039 — `GET /me/orders/:id`

**Source:** APIR-035 / L6984 (original relative path; prefix `/api/v1`). **Requirements:** FR-040, FR-047, FR-053.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Customer own; no implied staff grant |
| Logical input | Order ID. |
| Success | 200 permitted result (candidate). Own order detail, receipt and tracking projection. |
| Validation and guards | Own detail, receipt and tracking; field-level privacy; receipt format unresolved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-017/019/020/045; INV-016/026. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-017/018; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-040 — `POST /orders/:id/cancel`

**Source:** APIR-036 / L6985 (original relative path; prefix `/api/v1`). **Requirements:** FR-046, FR-078, FR-039.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-011, UC-027.

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order; no implied staff grant |
| Logical input | Order ID, cancellation reason if applicable, operation identity. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Cancellation outcome or pending reconciliation; eligible release/refund obligation status. |
| Validation and guards | Eligible pre-pack only, safe payment reconciliation and release, refund obligation if applicable; no manager exception. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded cancellation transaction; release allocation at most once only after safe payment/booking resolution; obligation and audit preserved. |
| Business constraints (association) | BR-013/022/028; CR-001/003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-014/018; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-041 — `POST /orders/:id/payment-attempts`

**Source:** APIR-037 / L6986 (original relative path; prefix `/api/v1`). **Requirements:** FR-032, FR-033, FR-034,
FR-035, FR-036, FR-037. **Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case
links (derived):** UC-008, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order; no implied staff grant |
| Logical input | Order ID, eligible payment method/attempt context, operation identity. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). New eligible attempt reference, safe provider continuation or pending status. |
| Validation and guards | Create eligible distinct attempt, remaining original 15m window, prior outcome safe; provider return data allowlist. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Unique merchant attempt reference; retry only when prior outcome safe and within original window. |
| Business constraints (association) | BR-025–029; INV-013/017–019; CR-001. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-009–013/018; SA-TC-004, SA-TC-005; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-042 — `GET /orders/:id/payment-status`

**Source:** APIR-038 / L6987 (original relative path; prefix `/api/v1`). **Requirements:** FR-033, FR-034, FR-037,
FR-044. **Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links
(derived):** UC-008, UC-021, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order; no implied staff grant |
| Logical input | Order ID. |
| Success | 200 permitted result (candidate). Authoritative overall payment position, permitted attempt status and next action. |
| Validation and guards | Read authoritative payment position and recovery action, not browser redirect assertion; omit provider secrets. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-025–029; INV-013/017–019; CR-001. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-009–013/018; SA-TC-004, SA-TC-006; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-043 — `POST /guest-orders/access-request`

**Source:** APIR-039 / L6988 (original relative path; prefix `/api/v1`). **Requirements:** FR-041. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Public credential entry; no implied staff grant |
| Logical input | Order number and email. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Generic acknowledgement; matching order proof delivery only. |
| Validation and guards | Order number + email, generic response, rate limit; send single-use credential only to matching email. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Rate-limited request and durable notification if eligible; no account/order existence disclosure; exact dedup policy open. |
| Business constraints (association) | BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-019; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-044 — `POST /guest-orders/verify-access`

**Source:** APIR-040 / L6989 (original relative path; prefix `/api/v1`). **Requirements:** FR-041. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Public credential; no implied staff grant |
| Logical input | Single-use order access proof. |
| Success | 200 permitted result (candidate). Order-scoped session cookie and safe acknowledgement. |
| Validation and guards | Consume valid credential, create order-scoped guest session; no cross-order access. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 422 validation; 409 state, stock or identity conflict where applicable; generic safe credential errors (no enumeration). Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Consume single-use proof atomically where applicable; repeated/expired proof cannot grant access. |
| Business constraints (association) | BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-019; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-045 — `GET /guest-orders/:orderNumber`

**Source:** APIR-041 / L6990 (original relative path; prefix `/api/v1`). **Requirements:** FR-041, FR-047, FR-053.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Verified exact order; no implied staff grant |
| Logical input | Order number bound to verified session. |
| Success | 200 permitted result (candidate). Exact order detail and permitted tracking/receipt. |
| Validation and guards | Exact order number bound to session, receipt/tracking minimal projection. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-045; INV-026/027. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-019; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-046 — `POST /orders/:id/return-requests`

**Source:** APIR-042 / L6991 (original relative path; prefix `/api/v1`). **Requirements:** FR-056, FR-057, FR-058.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-012.

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order; no implied staff grant |
| Logical input | Order ID, eligible item IDs, positive quantities, request type/reason and permitted evidence references. |
| Success | 201 created (candidate); replay status TBD if applicable. Recorded return request and review status. |
| Validation and guards | Item/quantity/reason/evidence references; eligibility locking, exception review; evidence ownership. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-036–040; INV-023–025. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-021/022; SA-TC-012; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-047 — `GET /orders/:id/return-requests`

**Source:** APIR-043 / L6992 (original relative path; prefix `/api/v1`). **Requirements:** FR-064. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-012, UC-025.

| Contract element | Specification |
| --- | --- |
| Access | Own or verified exact order; no implied staff grant |
| Logical input | Order ID and bounded filters. |
| Success | 200 permitted result (candidate). Own order's return requests and customer-visible progress. |
| Validation and guards | Scoped request progress; no private staff notes or unrelated evidence. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-036–040; INV-023–025. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-018/019; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### Original checkout examples (illustrative, source §5.28)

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

Successful response — `201 Created`:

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

IDs and phone are source placeholders; actual DTOs require UUIDs where applicable and a valid normalized phone.

Mandatory email, phone, area, contact and accepted terms validation applies. Quote expiry/binding, address mapping and
optional coupon/delivery instructions fields remain open. Quote is not a reservation. Source field names preserved; no
claim of a complete wire contract.

<a id="section-07-admin-catalog-and-inventory-api"></a>

## 07. Admin Catalog and Inventory API

### API-048 — `GET /admin/products`

**Source:** APIR-044 / L7000 (original relative path; prefix `/api/v1`). **Requirements:** FR-065. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-017.

| Contract element | Specification |
| --- | --- |
| Access | catalog.read; AUT snapshot: catalog.read: E=OWN/MGR/CAT/INV/ORD/MKT/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped catalog list filters, cursor/limit. |
| Success | 200 permitted result (candidate). Authorized product summaries. |
| Validation and guards | GET authorized draft/published list; POST valid product, allowlisted fields, no premature publication. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-049 — `POST /admin/products`

**Source:** APIR-044 / L7000 (original relative path; prefix `/api/v1`). **Requirements:** FR-065. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-017.

| Contract element | Specification |
| --- | --- |
| Access | product.write; AUT snapshot: product.write: E=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product identity, category, descriptive fields and allowed pricing metadata. |
| Success | 201 created (candidate); replay status TBD if applicable. Created draft product. |
| Validation and guards | GET authorized draft/published list; POST valid product, allowlisted fields, no premature publication. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-050 — `GET /admin/products/:id`

**Source:** APIR-045 / L7001 (original relative path; prefix `/api/v1`). **Requirements:** FR-065, FR-070, FR-071.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-017.

| Contract element | Specification |
| --- | --- |
| Access | catalog.read; AUT snapshot: catalog.read: E=OWN/MGR/CAT/INV/ORD/MKT/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID. |
| Success | 200 permitted result (candidate). Authorized product detail. |
| Validation and guards | GET scoped details; PATCH allowed product fields only; media/variant writes need own permissions. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-017; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-051 — `PATCH /admin/products/:id`

**Source:** APIR-045 / L7001 (original relative path; prefix `/api/v1`). **Requirements:** FR-065, FR-070, FR-071.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-017.

| Contract element | Specification |
| --- | --- |
| Access | product.write; AUT snapshot: product.write: E=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID and allowlisted descriptive/product fields. |
| Success | 200 permitted result (candidate). Updated product; no indirect variant/media write. |
| Validation and guards | GET scoped details; PATCH allowed product fields only; media/variant writes need own permissions. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-017; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-052 — `POST /admin/products/:id/publish`

**Source:** APIR-046 / L7002 (original relative path; prefix `/api/v1`). **Requirements:** FR-072. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-017.

| Contract element | Specification |
| --- | --- |
| Access | product.publish; AUT snapshot: product.publish: E=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID, publication command. |
| Success | 200 permitted result (candidate). Published product status and validation outcome. |
| Validation and guards | Explicit publish command, complete required data, valid variant, positive price; zero stock permitted. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-001; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-053 — `POST /admin/products/:id/unpublish`

**Source:** APIR-047 / L7003 (original relative path; prefix `/api/v1`). **Requirements:** FR-073. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-017.

| Contract element | Specification |
| --- | --- |
| Access | product.unpublish; AUT snapshot: product.unpublish: D=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID, unpublication command. |
| Success | 200 permitted result (candidate). Updated visibility; historical snapshots retained. |
| Validation and guards | D: validate decomposition; remove public visibility without historical deletion. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-054 — `POST /admin/products/:id/archive`

**Source:** APIR-048 / L7004 (original relative path; prefix `/api/v1`). **Requirements:** FR-073. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-017.

| Contract element | Specification |
| --- | --- |
| Access | product.archive; AUT snapshot: product.archive: E=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID, archive command. |
| Success | 200 permitted result (candidate). Archived status and preserved references. |
| Validation and guards | Preserve historical references; explicit eligible archive. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-017; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-055 — `GET /admin/products/:id/variants`

**Source:** APIR-049 / L7005 (original relative path; prefix `/api/v1`). **Requirements:** FR-068, FR-069, FR-070.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-017.

| Contract element | Specification |
| --- | --- |
| Access | catalog.read; AUT snapshot: catalog.read: E=OWN/MGR/CAT/INV/ORD/MKT/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID, bounded filters. |
| Success | 200 permitted result (candidate). Authorized variant list. |
| Validation and guards | GET scoped variants; POST D: validate decomposition, unique SKU/option combination; attributes/price scope. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-056 — `POST /admin/products/:id/variants`

**Source:** APIR-049 / L7005 (original relative path; prefix `/api/v1`). **Requirements:** FR-068, FR-069, FR-070.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-017.

| Contract element | Specification |
| --- | --- |
| Access | variant.write; AUT snapshot: variant.write: D=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product ID, SKU, supported options, positive price and active eligibility. |
| Success | 201 created (candidate); replay status TBD if applicable. Created variant. |
| Validation and guards | GET scoped variants; POST D: validate decomposition, unique SKU/option combination; attributes/price scope. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-057 — `PATCH /admin/variants/:id`

**Source:** APIR-050 / L7006 (original relative path; prefix `/api/v1`). **Requirements:** FR-068, FR-069, FR-070.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-017.

| Contract element | Specification |
| --- | --- |
| Access | variant.write; AUT snapshot: variant.write: D=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Variant ID, allowlisted supported options/price/active fields. |
| Success | 200 permitted result (candidate). Updated variant; no historical rewrite. |
| Validation and guards | D: validate narrower write; immutable historical facts; supported attributes. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-017; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-058 — `GET /admin/categories`

**Source:** APIR-051 / L7007 (original relative path; prefix `/api/v1`). **Requirements:** FR-066. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-018.

| Contract element | Specification |
| --- | --- |
| Access | catalog.read; AUT snapshot: catalog.read: E=OWN/MGR/CAT/INV/ORD/MKT/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Bounded scoped category query. |
| Success | 200 permitted result (candidate). Authorized category hierarchy. |
| Validation and guards | POST P: no effective grant; hierarchy cycle prevention; read projection confirm. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-059 — `POST /admin/categories`

**Source:** APIR-051 / L7007 (original relative path; prefix `/api/v1`). **Requirements:** FR-066. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-018.

| Contract element | Specification |
| --- | --- |
| Access | category.write; AUT snapshot: category.write: P=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Category name, slug and optional parent ID. |
| Success | 201 created (candidate); replay status TBD if applicable. Created category after cycle validation. |
| Validation and guards | POST P: no effective grant; hierarchy cycle prevention; read projection confirm. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-060 — `PATCH /admin/categories/:id`

**Source:** APIR-052 / L7008 (original relative path; prefix `/api/v1`). **Requirements:** FR-066. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-018.

| Contract element | Specification |
| --- | --- |
| Access | category.write; AUT snapshot: category.write: P=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Category ID, allowlisted name/slug/parent fields. |
| Success | 200 permitted result (candidate). Updated category; hierarchy remains acyclic. |
| Validation and guards | P: no effective grant; serialized hierarchy changes, prevent cycles. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-061 — `GET /admin/collections`

**Source:** APIR-053 / L7009 (original relative path; prefix `/api/v1`). **Requirements:** FR-067. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-018.

| Contract element | Specification |
| --- | --- |
| Access | catalog.read; AUT snapshot: catalog.read: E=OWN/MGR/CAT/INV/ORD/MKT/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Bounded scoped collection query. |
| Success | 200 permitted result (candidate). Authorized collections. |
| Validation and guards | POST P: no effective grant; membership semantics and visibility distinct. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-062 — `POST /admin/collections`

**Source:** APIR-053 / L7009 (original relative path; prefix `/api/v1`). **Requirements:** FR-067. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-018.

| Contract element | Specification |
| --- | --- |
| Access | collection.write; AUT snapshot: collection.write: P=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Collection metadata and explicitly supported membership. |
| Success | 201 created (candidate); replay status TBD if applicable. Created collection. |
| Validation and guards | POST P: no effective grant; membership semantics and visibility distinct. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-063 — `PATCH /admin/collections/:id`

**Source:** APIR-054 / L7010 (original relative path; prefix `/api/v1`). **Requirements:** FR-067. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-018.

| Contract element | Specification |
| --- | --- |
| Access | collection.write; AUT snapshot: collection.write: P=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Collection ID, allowlisted metadata or authorized membership operation. |
| Success | 200 permitted result (candidate). Updated collection projection. |
| Validation and guards | P: no effective grant; membership assignment payload unresolved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-001–007/019/020; INV-016. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-064 — `GET /admin/inventory`

**Source:** APIR-055 / L7011 (original relative path; prefix `/api/v1`). **Requirements:** FR-074, FR-081. **Release:**
M/S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-019, UC-020.

| Contract element | Specification |
| --- | --- |
| Access | inventory.read; AUT snapshot: inventory.read: E=OWN/MGR/CAT/INV/ORD, R=SUP. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped variant/filter/cursor parameters. |
| Success | 200 permitted result (candidate). Permitted inventory balances; low-stock information only when enabled. |
| Validation and guards | Scoped quantities, no implicit cost access; low-stock threshold feature S. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-065 — `GET /admin/inventory/:variantId/movements`

**Source:** APIR-056 / L7012 (original relative path; prefix `/api/v1`). **Requirements:** FR-080. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-019, UC-020.

| Contract element | Specification |
| --- | --- |
| Access | inventory.movement.read; AUT snapshot: inventory.movement.read: P=MGR/INV. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Variant ID, bounded period/cursor. |
| Success | 200 permitted result (candidate). Authorized stock movement history; cost fields separately scoped. |
| Validation and guards | P: no effective grant; movement fields and scope need approval. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-066 — `POST /admin/inventory/receipts`

**Source:** APIR-057 / L7013 (original relative path; prefix `/api/v1`). **Requirements:** FR-075, FR-080. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-019, UC-020.

| Contract element | Specification |
| --- | --- |
| Access | inventory.receive; AUT snapshot: inventory.receive: E=MGR/INV. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Receiving operation ID, variant/quantity/cost lines, source references. |
| Success | 201 created (candidate); replay status TBD if applicable. Recorded receipt and movement identifiers, resulting balances. |
| Validation and guards | Unique receiving operation, positive quantity/cost, atomic movement and balance. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Receiving operation ID; atomic balance, movement and result. |
| Business constraints (association) | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-029; SA-TC-010; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-067 — `POST /admin/inventory/adjustments`

**Source:** APIR-058 / L7014 (original relative path; prefix `/api/v1`). **Requirements:** FR-076, FR-077, FR-080.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-019, UC-020.

| Contract element | Specification |
| --- | --- |
| Access | inventory.adjust; AUT snapshot: inventory.adjust: E=MGR/INV. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Variant ID, signed integer adjustment or supported adjustment type, reason, operation identity. |
| Success | 200 permitted result (candidate). Committed adjustment and resulting balance/movement. |
| Validation and guards | Reason and quantity, invariant guards; operation identity, reject reserved encroachment. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-029; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-068 — `POST /admin/media/uploads`

**Source:** APIR-059 / L7015 (original relative path; prefix `/api/v1`). **Requirements:** FR-071. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-017.

| Contract element | Specification |
| --- | --- |
| Access | product.media.manage; AUT snapshot: product.media.manage: P=MGR/CAT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Product-scoped upload metadata (content type, size, intent). |
| Success | 200 permitted result (candidate). Restricted upload intent or validated media reference; finalization unresolved. |
| Validation and guards | P: no effective grant; product-only upload, private temporary validation; attach/reorder/remove unresolved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-008–015; INV-001–008/029. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-08-admin-orders-and-finance-api"></a>

## 08. Admin Orders and Finance API

### API-069 — `GET /admin/orders`

**Source:** APIR-060 / L7021 (original relative path; prefix `/api/v1`). **Requirements:** FR-042. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-021.

| Contract element | Specification |
| --- | --- |
| Access | order.read; AUT snapshot: order.read: E=OWN/MGR/ORD, R=INV/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped order queue filters, bounded pagination. |
| Success | 200 permitted result (candidate). Permitted order summaries and state. |
| Validation and guards | Scoped queues, filters, cursor/offset; role-specific projection. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-070 — `GET /admin/orders/:id`

**Source:** APIR-061 / L7022 (original relative path; prefix `/api/v1`). **Requirements:** FR-042, FR-048. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-021, UC-022.

| Contract element | Specification |
| --- | --- |
| Access | order.read; AUT snapshot: order.read: E=OWN/MGR/ORD, R=INV/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID. |
| Success | 200 permitted result (candidate). Authorized order detail and history; restricted PII/financial fields. |
| Validation and guards | Scoped details and status history; restrict PII and finance fields. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-071 — `POST /admin/orders/:id/confirm`

**Source:** APIR-062 / L7023 (original relative path; prefix `/api/v1`). **Requirements:** FR-043. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-009, UC-021.

| Contract element | Specification |
| --- | --- |
| Access | order.confirm_cod; AUT snapshot: order.confirm_cod: E=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID and COD contact/order verification evidence. |
| Success | 200 permitted result (candidate). Confirmed order or expiry/rejection conflict; payment remains independent. |
| Validation and guards | Verify contact/order, valid allocation, 24h unconfirmed expiry; no manual online paid override. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-008; SA-TC-007; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-072 — `POST /admin/orders/:id/process`

**Source:** APIR-063 / L7024 (original relative path; prefix `/api/v1`). **Requirements:** FR-045. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-022.

| Contract element | Specification |
| --- | --- |
| Access | order.process; AUT snapshot: order.process: E=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID and fulfillment-start command. |
| Success | 200 permitted result (candidate). Processing order status. |
| Validation and guards | Eligible confirmed order, valid allocation/payment; audit transition. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-016; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-073 — `POST /admin/orders/:id/pack`

**Source:** APIR-064 / L7025 (original relative path; prefix `/api/v1`). **Requirements:** FR-045. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-022.

| Contract element | Specification |
| --- | --- |
| Access | order.pack; AUT snapshot: order.pack: E=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID and merchandise verification. |
| Success | 200 permitted result (candidate). Packed status without stock consumption. |
| Validation and guards | Verify required merchandise; no physical stock consumption. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-016; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-074 — `POST /admin/orders/:id/cancel`

**Source:** APIR-065 / L7026 (original relative path; prefix `/api/v1`). **Requirements:** FR-046, FR-078, FR-039.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-011, UC-027.

| Contract element | Specification |
| --- | --- |
| Access | order.cancel_normal; AUT snapshot: order.cancel_normal: E=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID, cancellation reason and operation identity. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Eligible cancellation or unresolved reconciliation outcome; once-only release. |
| Validation and guards | Eligible pre-pack, safe payment reconciliation, refund obligation, once-only release. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded cancellation transaction; release allocation at most once only after safe payment/booking resolution; obligation and audit preserved. |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-014; SA-TC-008; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-075 — `POST /admin/orders/:id/exception-cancel`

**Source:** APIR-066 / L7027 (original relative path; prefix `/api/v1`). **Requirements:** FR-045, FR-046, FR-078.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-011, UC-022.

| Contract element | Specification |
| --- | --- |
| Access | order.cancel_packed; AUT snapshot: order.cancel_packed: E=MGR. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID, exception reason, no-handover evidence and booking resolution reference. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Manager-authorized cancellation outcome; eligible release/refund obligations. |
| Validation and guards | Manager only, no physical handover, resolve booking; audit reason. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded cancellation transaction; release allocation at most once only after safe payment/booking resolution; obligation and audit preserved. |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | SA-TC-008/009; SA-TC-008, SA-TC-009; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-076 — `POST /admin/orders/:id/shipments`

**Source:** APIR-067 / L7028 (original relative path; prefix `/api/v1`). **Requirements:** FR-050, FR-051. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-023.

| Contract element | Specification |
| --- | --- |
| Access | shipment.book; AUT snapshot: shipment.book: P=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Order ID, shipment type/address snapshot and stable booking reference. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Shipment booking reference or durable pending operation, not dispatch. |
| Validation and guards | P: no effective grant; stable booking reference, timeout reconciliation; no dispatch. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Shipment operation reference; durable booking intent before provider call, reconcile unknown. |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-033; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-077 — `POST /admin/shipments/:id/handover`

**Source:** APIR-068 / L7029 (original relative path; prefix `/api/v1`). **Requirements:** FR-045, FR-079. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-022, UC-023.

| Contract element | Specification |
| --- | --- |
| Access | shipment.handover; AUT snapshot: shipment.handover: E=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Shipment ID, verified physical handover evidence and operation identity. |
| Success | 200 permitted result (candidate). Handover outcome, corresponding order or exchange state and stock movement. |
| Validation and guards | Actual handover evidence, valid shipment/allocation, one stock consumption and order transition. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Physical handover and allocation consumption at most once; atomic movement/state change; no effect for booking alone. |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-015; SA-TC-008; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-078 — `POST /admin/shipments/:id/tracking-events`

**Source:** APIR-069 / L7030 (original relative path; prefix `/api/v1`). **Requirements:** FR-052, FR-054. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-023.

| Contract element | Specification |
| --- | --- |
| Access | shipment.event.manual; shipment.reattempt_rto; AUT snapshot: shipment.event.manual: P=MGR/ORD; shipment.reattempt_rto: P=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Shipment ID, allowed event type/time, evidence and stable event reference. |
| Success | 200 permitted result (candidate). Recorded event and permitted resulting shipment/order status. |
| Validation and guards | P: no effective grant; evidence and dedup; stale events cannot regress; exact event types pending. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-012/013/017–023/027/029; INV-013–016; CR-001–003. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-032; SA-TC-011; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-079 — `GET /admin/payments`

**Source:** APIR-070 / L7031 (original relative path; prefix `/api/v1`). **Requirements:** FR-033, FR-038. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-008, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | payment.transaction.read; AUT snapshot: payment.transaction.read: P=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped payment filters, date range and pagination. |
| Success | 200 permitted result (candidate). Permitted attempt/transaction summary without secrets. |
| Validation and guards | P: no effective grant; scoped financial projection, no provider secrets. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-080 — `POST /admin/payments/:id/reconcile`

**Source:** APIR-071 / L7032 (original relative path; prefix `/api/v1`). **Requirements:** FR-034, FR-035, FR-037,
FR-038, FR-044. **Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links
(derived):** UC-008, UC-021, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | payment.reconcile; AUT snapshot: payment.reconcile: E=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Payment reference, reconciliation command/evidence. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Verified financial outcome or pending exception; no direct mark-paid. |
| Validation and guards | Verify provider/evidence, preserve genuine late/excess, no unsafe retry; separate exception action. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Reconciliation against trusted evidence; preserve original facts and adjustments; unknown outcomes remain unresolved. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-009–013; SA-TC-005; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-081 — `GET /admin/settlements`

**Source:** APIR-072 / L7033 (original relative path; prefix `/api/v1`). **Requirements:** FR-038. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-024.

| Contract element | Specification |
| --- | --- |
| Access | settlement.read_record; settlement.reconcile; AUT snapshot: settlement.reconcile: E=FIN; settlement.read_record: D=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped settlement period/status and pagination. |
| Success | 200 permitted result (candidate). Authorized settlement list. |
| Validation and guards | D: scope read/record decomposition; verified collection vs settlement, allocated totals; no implied reconciliation from delivery. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-082 — `POST /admin/settlements`

**Source:** APIR-072 / L7033 (original relative path; prefix `/api/v1`). **Requirements:** FR-038. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-024.

| Contract element | Specification |
| --- | --- |
| Access | settlement.read_record; settlement.reconcile; AUT snapshot: settlement.reconcile: E=FIN; settlement.read_record: D=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Verified settlement reference, amounts and eligible collection allocations. |
| Success | 201 created (candidate); replay status TBD if applicable. Recorded settlement and reconciliation status; no inference from delivery. |
| Validation and guards | D: scope read/record decomposition; verified collection vs settlement, allocated totals; no implied reconciliation from delivery. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-083 — `GET /admin/reconciliation-cases`

**Source:** APIR-073 / L7034 (original relative path; prefix `/api/v1`). **Requirements:** FR-037, FR-038. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-008, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | payment.exception.resolve (read scope unresolved); AUT snapshot: payment.exception.resolve: P=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped reconciliation queue filters and cursor. |
| Success | 200 permitted result (candidate). Permitted case summaries; exact read authority open. |
| Validation and guards | P: no effective grant for exception queue read; projection separate from resolve. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-084 — `POST /admin/reconciliation-cases/:id/resolve`

**Source:** APIR-074 / L7035 (original relative path; prefix `/api/v1`). **Requirements:** FR-037, FR-038, FR-044.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-008, UC-021, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | payment.exception.resolve; AUT snapshot: payment.exception.resolve: P=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Case ID, allowed resolution, evidence and reason. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Recorded resolution or unresolved case; no arbitrary state overwrite. |
| Validation and guards | P: no effective grant; allowed resolutions and evidence, no arbitrary state patch. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Reconciliation against trusted evidence; preserve original facts and adjustments; unknown outcomes remain unresolved. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-085 — `GET /admin/refunds`

**Source:** APIR-075 / L7036 (original relative path; prefix `/api/v1`). **Requirements:** FR-039, FR-063. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-027.

| Contract element | Specification |
| --- | --- |
| Access | refund.read; AUT snapshot: refund.read: P=OWN/MGR/SUP/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped refund/obligation filters and cursor. |
| Success | 200 permitted result (candidate). Permitted refund and obligation projections. |
| Validation and guards | P: no effective grant; scoped obligation/execution projection. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-086 — `POST /admin/refund-obligations/:id/approve`

**Source:** APIR-076 / L7037 (original relative path; prefix `/api/v1`). **Requirements:** FR-039, FR-063. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-027.

| Contract element | Specification |
| --- | --- |
| Access | refund.approve; AUT snapshot: refund.approve: E=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Obligation ID, eligible approval amount/reason and operation identity. |
| Success | 200 permitted result (candidate). Approved committed obligation or balance conflict; not completed refund. |
| Validation and guards | Lock balance and item eligibility, pending commitments count; audit reason, approval not success. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-020/025; SA-TC-012, SA-TC-013; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-087 — `POST /admin/refunds/:id/execute`

**Source:** APIR-077 / L7038 (original relative path; prefix `/api/v1`). **Requirements:** FR-039, FR-063. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-027.

| Contract element | Specification |
| --- | --- |
| Access | refund.execute; AUT snapshot: refund.execute: E=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Refund operation ID and approved obligation reference. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Durable execution accepted or verified existing result; unknown remains unresolved. |
| Validation and guards | Approved obligation/operation, durable execution, verify result; no blind retry; retry decomposition pending. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Refund operation reference; durable intent, committed obligation, reconcile unknown before retry. |
| Business constraints (association) | BR-024–030/044; INV-017–022/025; CR-001/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-026; SA-TC-012; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-09-admin-after-sales-and-management-api"></a>

## 09. Admin After-sales and Management API

### API-088 — `GET /admin/return-requests`

**Source:** APIR-078 / L7044 (original relative path; prefix `/api/v1`). **Requirements:** FR-059, FR-064. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-012, UC-025.

| Contract element | Specification |
| --- | --- |
| Access | return.review; AUT snapshot: return.review: E=SUP. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped return filters and pagination. |
| Success | 200 permitted result (candidate). Permitted return queue. |
| Validation and guards | Scoped return queue, eligibility and progress; sensitive evidence restricted. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-089 — `GET /admin/return-requests/:id`

**Source:** APIR-079 / L7045 (original relative path; prefix `/api/v1`). **Requirements:** FR-059, FR-064. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-012, UC-025.

| Contract element | Specification |
| --- | --- |
| Access | return.review; AUT snapshot: return.review: E=SUP. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Return request ID. |
| Success | 200 permitted result (candidate). Authorized return detail, restricted evidence references. |
| Validation and guards | Scoped detail; inspection/evidence fields need separate scope. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-090 — `POST /admin/return-requests/:id/approve`

**Source:** APIR-080 / L7046 (original relative path; prefix `/api/v1`). **Requirements:** FR-059, FR-057. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-012, UC-025.

| Contract element | Specification |
| --- | --- |
| Access | return.approve; AUT snapshot: return.approve: E=SUP. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Return request ID, decision reason and eligible quantity. |
| Success | 200 permitted result (candidate). Approved request or conditional exchange approval; no replacement hold yet. |
| Validation and guards | Policy-eligible quantity, reason; conditional exchange approval, no stock hold. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-021/022; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-091 — `POST /admin/return-requests/:id/reject`

**Source:** APIR-081 / L7047 (original relative path; prefix `/api/v1`). **Requirements:** FR-059. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-025.

| Contract element | Specification |
| --- | --- |
| Access | return.reject; AUT snapshot: return.reject: D=SUP. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Return request ID and rejection reason. |
| Success | 200 permitted result (candidate). Rejected request, eligible quantity release where safe. |
| Validation and guards | D: verify narrower grant; reason and safely release eligible request quantity. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-092 — `POST /admin/return-requests/:id/receive`

**Source:** APIR-082 / L7048 (original relative path; prefix `/api/v1`). **Requirements:** FR-060. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-026.

| Contract element | Specification |
| --- | --- |
| Access | return.receive; AUT snapshot: return.receive: P=MGR/INV. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Return request ID, received item/quantity evidence and operation identity. |
| Success | 200 permitted result (candidate). Receipt record and state, no premature restock. |
| Validation and guards | P: no effective grant; actual receipt, quantity and identity; no premature restock. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-023; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-093 — `POST /admin/return-items/:id/inspect`

**Source:** APIR-083 / L7049 (original relative path; prefix `/api/v1`). **Requirements:** FR-060, FR-061. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-026.

| Contract element | Specification |
| --- | --- |
| Access | inventory.inspect_return; inventory.restock; AUT snapshot: inventory.inspect_return: E=MGR/INV; inventory.restock: D=MGR/INV. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Return item ID, inspection result/disposition, actual received quantity and reason. |
| Success | 200 permitted result (candidate). Recorded inspection; separate validated restock authority required where applicable. |
| Validation and guards | Inspection E; restock D validate narrower scope; actual receipt, disposition and dedup; only sellable restore. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-023; SA-TC-016; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-094 — `POST /admin/return-items/:id/exchanges`

**Source:** APIR-084 / L7050 (original relative path; prefix `/api/v1`). **Requirements:** FR-062. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-026.

| Contract element | Specification |
| --- | --- |
| Access | exchange.allocate_confirm; AUT snapshot: exchange.allocate_confirm: P=MGR/INV. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Return item ID, eligible same-product equal-value replacement variant, quantity and operation identity. |
| Success | 200 permitted result (candidate). Confirmed allocation or alternative/refund resolution; not dispatch. |
| Validation and guards | P: no effective grant; same product/equal value after successful inspection, availability; alternatives/refund. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Guarded quantity/financial or state transaction; prevent duplicate commitments/movements, audit; exact command replay contract open. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-024; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-095 — `POST /admin/exchanges/:id/dispatch`

**Source:** APIR-085 / L7051 (original relative path; prefix `/api/v1`). **Requirements:** FR-062, FR-079. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-023, UC-026.

| Contract element | Specification |
| --- | --- |
| Access | exchange.dispatch; AUT snapshot: exchange.dispatch: P=MGR/ORD. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Exchange ID, allocation and actual dispatch evidence, operation identity. |
| Success | 200 result or 202 durable pending (candidate; never imply completion). Replacement shipment/dispatch result; booking vs handover unresolved. |
| Validation and guards | P: no effective grant; allocation and physical handover; clarify dispatch vs booking stages. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Physical handover and allocation consumption at most once; atomic movement/state change; no effect for booking alone. |
| Business constraints (association) | BR-014/036–040; INV-008/019/023–025; CR-004/005. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-015/024; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-096 — `GET /admin/customers`

**Source:** APIR-086 / L7052 (original relative path; prefix `/api/v1`). **Requirements:** FR-086. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-028.

| Contract element | Specification |
| --- | --- |
| Access | customer.search; AUT snapshot: customer.search: D=SUP, P=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Purpose-scoped customer search term and bounded filters. |
| Success | 200 permitted result (candidate). Minimal permitted search results; no unrestricted enumeration. |
| Validation and guards | D for SUP, P for FIN; no unrestricted customer enumeration; limited projections. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-097 — `GET /admin/customers/:id`

**Source:** APIR-087 / L7053 (original relative path; prefix `/api/v1`). **Requirements:** FR-086. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-028.

| Contract element | Specification |
| --- | --- |
| Access | customer.read; AUT snapshot: customer.read: E=SUP, R=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Customer ID and authorized purpose. |
| Success | 200 permitted result (candidate). Scoped customer detail, no credentials/unrelated finance. |
| Validation and guards | Purpose-scoped customer fields; no secret or account-wide financial records. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-098 — `GET /admin/staff`

**Source:** APIR-088 / L7054 (original relative path; prefix `/api/v1`). **Requirements:** FR-083. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-031.

| Contract element | Specification |
| --- | --- |
| Access | staff.read; AUT snapshot: staff.read: D=ADM, P=OWN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped staff filters and bounded pagination. |
| Success | 200 permitted result (candidate). Permitted staff list. |
| Validation and guards | GET D for ADM/P for OWN; POST explicit staff lifecycle; no implicit role grant. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-099 — `POST /admin/staff`

**Source:** APIR-088 / L7054 (original relative path; prefix `/api/v1`). **Requirements:** FR-083. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-031.

| Contract element | Specification |
| --- | --- |
| Access | staff.create_activate_deactivate; AUT snapshot: staff.create_activate_deactivate: E=ADM. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Staff identity and supported lifecycle fields. |
| Success | 201 created (candidate); replay status TBD if applicable. Created staff account without implicit role grant. |
| Validation and guards | GET D for ADM/P for OWN; POST explicit staff lifecycle; no implicit role grant. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-100 — `PATCH /admin/staff/:id`

**Source:** APIR-089 / L7055 (original relative path; prefix `/api/v1`). **Requirements:** FR-083. **Release:** M
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-031.

| Contract element | Specification |
| --- | --- |
| Access | staff.create_activate_deactivate; AUT snapshot: staff.create_activate_deactivate: E=ADM. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Staff ID and allowed lifecycle command/fields. |
| Success | 200 permitted result (candidate). Updated lifecycle status, session revocation as applicable. |
| Validation and guards | Allowlisted account lifecycle only; revoke on deactivation; profile write scope unresolved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Audited restricted lifecycle/approval operation; revoke affected access as required; no implicit grant; exact replay/approval identity open. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-034; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-101 — `PUT /admin/staff/:id/roles`

**Source:** APIR-090 / L7056 (original relative path; prefix `/api/v1`). **Requirements:** FR-084, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | role.assignment.manage; role.assignment.apply; AUT snapshot: role.assignment.manage: E=ADM; role.assignment.apply: D=ADM. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Staff ID, allowed role set and required approval reference. |
| Success | 200 permitted result (candidate). Authorized audited assignment/revocation outcome, no self-escalation. |
| Validation and guards | D apply validation, separate privileged approval, no self-escalation; assignment/revocation audit. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Audited restricted lifecycle/approval operation; revoke affected access as required; no implicit grant; exact replay/approval identity open. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-034/SA-TC-015; SA-TC-015, SA-TC-018; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-102 — `GET /admin/permissions`

**Source:** APIR-091 / L7057 (original relative path; prefix `/api/v1`). **Requirements:** FR-084, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Staff permission discovery scope unresolved; no implied staff grant |
| Logical input | Staff context and allowed assignment scope. |
| Success | 200 permitted result (candidate). Permitted permission vocabulary only after read scope confirmed. |
| Validation and guards | Read only allowed assignment vocabulary after scope approval; not universal permission catalog grant. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-103 — `GET /admin/settings`

**Source:** APIR-092 / L7058 (original relative path; prefix `/api/v1`). **Requirements:** FR-049, FR-089. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-023, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Read scope unresolved; deny unvalidated projections. Related write actions (not a read grant): settings.delivery.manage; settings.business.manage; settings.security.manage; AUT snapshot: settings.delivery.manage: E=MGR; settings.security.manage: E=ADM; settings.business.manage: E=MGR. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Explicit scoped setting keys/category. |
| Success | 200 permitted result (candidate). Permitted settings projection. |
| Validation and guards | GET/PATCH keys and projections scoped by action; never arbitrary settings or secrets; read scope validate. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-104 — `PATCH /admin/settings`

**Source:** APIR-092 / L7058 (original relative path; prefix `/api/v1`). **Requirements:** FR-049, FR-089. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-023, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | settings.delivery.manage; settings.business.manage; settings.security.manage; AUT snapshot: settings.delivery.manage: E=MGR; settings.security.manage: E=ADM; settings.business.manage: E=MGR. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Allowlisted setting keys/values under matching action. |
| Success | 200 permitted result (candidate). Updated supported settings and audit event, no arbitrary secret write. |
| Validation and guards | GET/PATCH keys and projections scoped by action; never arbitrary settings or secrets; read scope validate. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-105 — `GET /admin/audit-logs`

**Source:** APIR-093 / L7059 (original relative path; prefix `/api/v1`). **Requirements:** FR-088, FR-099. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-032.

| Contract element | Specification |
| --- | --- |
| Access | audit.operational.read; audit.financial.read; audit.security.read; audit.oversight.read; AUT snapshot: audit.operational.read: E=MGR; audit.financial.read: E=FIN; audit.security.read: E=ADM; audit.oversight.read: E=OWN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Authorized domain/resource/date filters and pagination. |
| Success | 200 permitted result (candidate). Redacted scoped audit history or approved summary. |
| Validation and guards | Read scoped events/summary; no silent mutation, redaction and pagination. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-106 — `GET /admin/privileged-approvals`

**Source:** APIR-094 / L7060 (original relative path; prefix `/api/v1`). **Requirements:** FR-084, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | Approval list read scope unresolved; deny until explicitly validated. Related actions (not read grants): role.assignment.approval.request; role.assignment.approval.decide; AUT snapshot: role.assignment.approval.request: D=ADM; role.assignment.approval.decide: no grant. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped approval filters. |
| Success | 200 permitted result (candidate). Permitted approval requests only after read scope approval. |
| Validation and guards | GET read scope unresolved; POST request D only; decision authority absent, deny until approved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | SA-TC-015; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-107 — `POST /admin/privileged-approvals`

**Source:** APIR-094 / L7060 (original relative path; prefix `/api/v1`). **Requirements:** FR-084, FR-085. **Release:**
M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-016, UC-031.

| Contract element | Specification |
| --- | --- |
| Access | role.assignment.approval.request; role.assignment.approval.decide; AUT snapshot: role.assignment.approval.request: D=ADM; role.assignment.approval.decide: no grant. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Bound target role set and approval request context. |
| Success | 201 created (candidate); replay status TBD if applicable. Recorded request only; decision/application not implicit. |
| Validation and guards | GET read scope unresolved; POST request D only; decision authority absent, deny until approved. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Record request only, if the D decomposition is explicitly validated. No decision, role application or revocation follows from request creation alone; exact request identity and replay contract open. |
| Business constraints (association) | BR-041–045; INV-026–029; CR-007. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | SA-TC-015; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-10-marketing-content-and-reporting-api"></a>

## 10. Marketing, Content and Reporting API

These operations are enhancement scope (S/C). FR-094 policy management is mandatory independently of this CMS; see
EP-G01. No new permissions activated.

### API-108 — `GET /admin/coupons`

**Source:** APIR-095 / L7066 (original relative path; prefix `/api/v1`). **Requirements:** FR-090, FR-091. **Release:**
S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; AUT snapshot: promotion.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped coupon filters and pagination. |
| Success | 200 permitted result (candidate). Authorized coupon summaries. |
| Validation and guards | S: coupon read/create; exact eligibility, usage and one coupon per order; activation rules. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-027/028; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-109 — `POST /admin/coupons`

**Source:** APIR-095 / L7066 (original relative path; prefix `/api/v1`). **Requirements:** FR-090, FR-091. **Release:**
S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; AUT snapshot: promotion.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Code, eligibility, discount, validity and usage limits. |
| Success | 201 created (candidate); replay status TBD if applicable. Created coupon with applicable constraints. |
| Validation and guards | S: coupon read/create; exact eligibility, usage and one coupon per order; activation rules. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-027/028; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-110 — `PATCH /admin/coupons/:id`

**Source:** APIR-096 / L7067 (original relative path; prefix `/api/v1`). **Requirements:** FR-090, FR-091. **Release:**
S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; AUT snapshot: promotion.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Coupon ID and allowlisted policy fields. |
| Success | 200 permitted result (candidate). Updated coupon, usage/history preserved. |
| Validation and guards | S: allowlisted coupon changes, active state and usage integrity. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-027/028; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-111 — `GET /admin/campaigns`

**Source:** APIR-097 / L7068 (original relative path; prefix `/api/v1`). **Requirements:** FR-092. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; campaign.banner.manage; AUT snapshot: promotion.manage: E=MKT; campaign.banner.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped campaign filters. |
| Success | 200 permitted result (candidate). Authorized campaign list. |
| Validation and guards | S: campaigns/featured collection scope only; no general collection grant. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-112 — `POST /admin/campaigns`

**Source:** APIR-097 / L7068 (original relative path; prefix `/api/v1`). **Requirements:** FR-092. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; campaign.banner.manage; AUT snapshot: promotion.manage: E=MKT; campaign.banner.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Campaign metadata, dates and allowed featured collection scope. |
| Success | 201 created (candidate); replay status TBD if applicable. Created campaign. |
| Validation and guards | S: campaigns/featured collection scope only; no general collection grant. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-113 — `PATCH /admin/campaigns/:id`

**Source:** APIR-098 / L7069 (original relative path; prefix `/api/v1`). **Requirements:** FR-092. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | promotion.manage; campaign.banner.manage; AUT snapshot: promotion.manage: E=MKT; campaign.banner.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Campaign ID, allowlisted campaign fields. |
| Success | 200 permitted result (candidate). Updated campaign; separate content scope. |
| Validation and guards | S: campaign changes and dates; separate content scope. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-114 — `GET /admin/content/banners`

**Source:** APIR-099 / L7070 (original relative path; prefix `/api/v1`). **Requirements:** FR-093. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | campaign.banner.manage; AUT snapshot: campaign.banner.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Scoped banner filters. |
| Success | 200 permitted result (candidate). Authorized banner list. |
| Validation and guards | S: banner read/create; media validation; not mandatory policy pages. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-115 — `POST /admin/content/banners`

**Source:** APIR-099 / L7070 (original relative path; prefix `/api/v1`). **Requirements:** FR-093. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | campaign.banner.manage; AUT snapshot: campaign.banner.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Banner content, validated media reference and display rules. |
| Success | 201 created (candidate); replay status TBD if applicable. Created banner. |
| Validation and guards | S: banner read/create; media validation; not mandatory policy pages. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-116 — `PATCH /admin/content/banners/:id`

**Source:** APIR-100 / L7071 (original relative path; prefix `/api/v1`). **Requirements:** FR-093. **Release:** S
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-029.

| Contract element | Specification |
| --- | --- |
| Access | campaign.banner.manage; AUT snapshot: campaign.banner.manage: E=MKT. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Banner ID and allowlisted content/media fields. |
| Success | 200 permitted result (candidate). Updated banner; no policy page write. |
| Validation and guards | S: banner edit; featured product contract may need additional route. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing; 422 validation; 409 state, stock or identity conflict where applicable. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Server-validated scoped mutation; atomic local effects and audit as applicable; exact conditional-write/replay semantics open (not universal idempotency header). |
| Business constraints (association) | BR-031–035; CR-005 (when enabled). Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-117 — `GET /admin/reports/sales`

**Source:** APIR-101 / L7072 (original relative path; prefix `/api/v1`). **Requirements:** FR-095, FR-096, FR-097.
**Release:** S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-030.

| Contract element | Specification |
| --- | --- |
| Access | report.business.read; AUT snapshot: report.business.read: E=OWN/MGR. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Business period/status filters. |
| Success | 200 permitted result (candidate). Authorized recognized sales summary and applicable order metrics. |
| Validation and guards | S: period/eligible event recognition; scoped sales summaries; distinguish collections. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-118 — `GET /admin/reports/inventory`

**Source:** APIR-102 / L7073 (original relative path; prefix `/api/v1`). **Requirements:** FR-095, FR-096, FR-081.
**Release:** S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-020, UC-030.

| Contract element | Specification |
| --- | --- |
| Access | report.business.read; AUT snapshot: report.business.read: E=OWN/MGR. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Business period/status and permitted inventory filters. |
| Success | 200 permitted result (candidate). Authorized inventory report projection. |
| Validation and guards | S: inventory report; no implied raw cost/stock movement access. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-119 — `GET /admin/reports/finance`

**Source:** APIR-103 / L7074 (original relative path; prefix `/api/v1`). **Requirements:** FR-097, FR-096. **Release:**
S (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-030.

| Contract element | Specification |
| --- | --- |
| Access | report.finance.read; AUT snapshot: report.finance.read: E=FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Business period/status filters. |
| Success | 200 permitted result (candidate). Authorized financial report or permitted summary; separate collections/settlements. |
| Validation and guards | S: finance projection; owner/manager summary only where granted; exact BDT and event recognition. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-120 — `GET /admin/reports/export`

**Source:** APIR-104 / L7075 (original relative path; prefix `/api/v1`). **Requirements:** FR-098. **Release:** C
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-030.

| Contract element | Specification |
| --- | --- |
| Access | report.export; AUT snapshot: report.export: P=OWN/MGR/FIN. All omitted roles denied; D validation required, P denied. Multiple actions are not interchangeable. |
| Logical input | Report type, bounded period/filters, allowed export scope. |
| Success | 200 permitted result (candidate). Scoped CSV export or durable export reference; exact response TBD. |
| Validation and guards | C and P: no grant; scoped CSV allowlist and safe encoding; no unrestricted export. |
| Failure contract | 400 malformed; 429 rate limit; 503 unavailable; 401 missing/wrong audience, 403 unauthorized, 404 concealed/missing. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | BR-024/044/045; INV-020–022; CR-008. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-11-integration-and-health-api"></a>

## 11. Integration and Health API

### API-121 — `POST /integrations/payments/:provider/events`

**Source:** APIR-105 / L7083 (original relative path; prefix `/api/v1`). **Requirements:** FR-033, FR-034, FR-035,
FR-037, FR-044. **Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links
(derived):** UC-008, UC-021, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | Provider boundary; no implied staff grant |
| Logical input | Provider path identifier and adapter-specific verified event body/headers. |
| Success | Adapter-specific ACK/status; 202 only if durable acceptance and provider contract allows. Provider-specific acknowledgement, verified deduplicated outcome or durable reconciliation. |
| Validation and guards | Authenticate/verify adapter event, independently verify exact amount/currency/order, dedup; no browser trust; acknowledgement provider-specific. |
| Failure contract | 400 invalid adapter payload; unauthorized/unverified event denied or quarantined per adapter; 409 conflicting identity; 503 transient failure; ACK policy open. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Provider + transaction/event identity; verified dedup; preserve distinct genuine transactions. |
| Business constraints (association) | BR-025/026/029; INV-017/018; CR-001. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-009–013; SA-TC-004, SA-TC-005, SA-TC-006; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-122 — `POST /integrations/couriers/:provider/events`

**Source:** APIR-106 / L7084 (original relative path; prefix `/api/v1`). **Requirements:** FR-052, FR-054, FR-038.
**Release:** M (associated requirement priorities; mixed capabilities conditional). **Use case links (derived):**
UC-023, UC-024.

| Contract element | Specification |
| --- | --- |
| Access | Provider boundary; no implied staff grant |
| Logical input | Provider path identifier and adapter-specific verified event body/headers. |
| Success | Adapter-specific ACK/status; 202 only if durable acceptance and provider contract allows. Provider-specific acknowledgement, verified deduplicated tracking/settlement evidence. |
| Validation and guards | Verified courier adapter events, dedup, stale state guard, settlement only on evidence; mock/manual MVP, live disabled. |
| Failure contract | 400 invalid adapter payload; unauthorized/unverified event denied or quarantined per adapter; 409 conflicting identity; 503 transient failure; ACK policy open. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Provider-scoped event identity; duplicate/stale event guard; exact identity TBD. |
| Business constraints (association) | BR-029/044; INV-015/022. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-032; SA-TC-011; common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-123 — `GET /health/live`

**Source:** APIR-107 / L7085 (original relative path; prefix `/api/v1`). **Requirements:** NFR-041. **Release:** -
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Infrastructure; no implied staff grant |
| Logical input | Deployment liveness probe. |
| Success | 200 healthy; 503 unavailable (candidate exposure contract). Minimal live/unavailable status. |
| Validation and guards | Minimal liveness, no environment/secrets; exposure via deployment policy. |
| Failure contract | 503 unavailable; restrict diagnostics; exposure policy may deny access. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | NFR-041; EIR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | Per-operation contract and authorization tests (planned); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

### API-124 — `GET /health/ready`

**Source:** APIR-108 / L7086 (original relative path; prefix `/api/v1`). **Requirements:** NFR-041. **Release:** -
(associated requirement priorities; mixed capabilities conditional). **Use case links (derived):** UC-010.

| Contract element | Specification |
| --- | --- |
| Access | Infrastructure; no implied staff grant |
| Logical input | Deployment readiness probe. |
| Success | 200 healthy; 503 unavailable (candidate exposure contract). Minimal ready/unavailable status. |
| Validation and guards | Minimal readiness, required dependencies, no sensitive diagnostics; exposure via deployment policy. |
| Failure contract | 503 unavailable; restrict diagnostics; exposure policy may deny access. Use structured problem responses except where adapter ACK differs. |
| Side effects / retry | Read only; no business mutation; scoped projection and cache rules apply. |
| Business constraints (association) | NFR-041; EIR-006. Apply only relevant guards; BRP/WFS/AUT remain authoritative. |
| Verification (planned) | AC-031 (recovery context only); common negative checks in §02. |
| Contract gate | Exact DTO field names, types/requiredness, response envelope and applicable error codes are pending implementation-slice review unless shown in source example; no candidate grant is enabled. |

<a id="section-12-critical-contract-and-idempotency-design"></a>

## 12. Critical Contract and Idempotency Design

Idempotency prevents repeated requests from creating duplicate business effects.

Customer submits order

Idempotency-Key: checkout-abc123

### Check operation identity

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
retry returns prior effect/result; mismatched payload returns 409. Recheck authorization when returning a prior result;
no response to a revoked or different principal. Persistence of operation and business effects is atomic; external calls
are outside the DB transaction, with durable intent and reconciliation. In-flight duplicate response, retention/TTL,
canonical normalization, key length, and exact replay response status remain decisions (DB-A17). Do not claim all POST
requests require a header; each command has its own approved operation identity and replay semantics.

### Approved amendment reconciliation

| Amendment | Source targets (SRS v1.1) | Interface-level enforcement / design acceptance |
| --- | --- | --- |
| CR-001 | FR-033–037, FR-044 | Payment attempt/status/event/reconcile endpoints: 15-minute original initiation deadline, 5-minute unresolved reconciliation, 60-minute escalation; no unsafe retry/release; verify references/amount/currency/order, preserve genuine late/excess, recover only eligible stock and order, cancelled terminal never reopened. |
| CR-002 | FR-043, FR-078 | COD confirmation command requires verified contact/order, valid allocation and before 24 elapsed hours; pending unconfirmed rejection/expiry safely releases once; confirmed hold retained. Expiry worker not new public endpoint. |
| CR-003 | FR-045, FR-046 | Separate normal and manager-only exception-cancel commands; no physical handover, resolved booking, safe payment and audit; no generic PATCH state, race with dispatch must have one winner. |
| CR-004 | FR-057, FR-060–063 | Return request/receipt/inspect/exchange/refund contracts preserve eligible quantities, conditional approval, inspection before replacement allocation, equal-value same product, alternatives or refund, sellable-only restoration. |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | Quote/order/refund use server exact minor units, half-up percentage rounding, largest remainder item allocation, stable tie-break; original net per-unit eligibility and pending commitments count. Shipping separately governed, per-unit residual open (DB-A22). |
| CR-006 | FR-021, FR-022 | Login and merge coordinate safe conversion, sum then cap, price/purchasability notices, originals retained on failure, replay no double count, no stock reservation. |
| CR-007 | FR-084, FR-085 | Staff APIs verify audience/current grant, ownership/resource state, MFA and independent privileged approval; unresolved candidate actions denied; no self-escalation. |
| CR-008 | FR-095–097, DR-015 | Reports use delivery-time recognition, later adjustments, purchase-time cost and sellable return restoration; collection/settlement separate; Asia/Dhaka inclusive/exclusive periods. |

### External interface obligations

| EIR | Interface design plan | Open proof |
| --- | --- | --- |
| EIR-001 | MockPaymentProvider local/CI fault simulation; SSLCOMMERZ sandbox only for provider demo; initiation/verification/refund query; trusted evidence; browser return never sufficient. | SPIKE-004; exact provider form fields, callback authentication, acknowledgement and refund status support unverified. |
| EIR-002 | MockCourierProvider plus authorized ManualCourierProvider; shipment booking/lookup/status/cancel/settlement interface; live deferred. | Provider-specific event identity, manual evidence and settlement formats; candidate role grants unresolved. |
| EIR-003 | Notification adapter from durable jobs; recipient/event/template identity; failure does not roll back committed order. | SPIKE-005; notification delivery vs accepted states, retry schedule. |
| EIR-004 | Object storage, private temporary upload, signature/MIME/decoded image validation, JPEG/PNG/WebP product images, max 10 MB product, max 5 MB return evidence per image, 5-minute private signed URL; no unvalidated SVG. | SPIKE-007; upload strategy, allowed private evidence formats/count, attachment authorization and signed URL issuance. |
| EIR-005 | Timeout, safe recovery, operation identity, durable intent and sanitized errors; external work outside local transaction. | SPIKE-003/004/005; retry boundaries, event dedup and recovery evidence. |
| EIR-006 | Demo/sandbox/mock environment isolation, no live payment or live courier actions, synthetic records. | Configuration tests, no live credentials, deployment isolation. |

### Critical examples and cross-operation guards (derived, not exact wire fixtures)

| Scenario | Request / observable outcome |
| --- | --- |
| Same-variant public filter | Source example `GET /api/v1/products?category=panjabi&size=L&color=black&sort=price_asc&limit=24`; include only products with a matching eligible variant; never infer black/L from separate variants. |
| Quote conflict / last unit | Two customers quote the final unit; quote does not hold stock. At submission only one atomic reservation succeeds; the other gets stock conflict. If price changes, return current total and require reconfirmation. |
| Duplicate checkout | Same principal + key + canonical payload returns prior committed order; changed payload yields 409; no duplicate reserve. |
| Unknown online attempt | Timeout is unresolved; hold allocation, reconcile every five minutes and escalate after sixty unresolved minutes; 15-minute initiation window not an automatic release. No new attempt after window absent safe recovery/fresh checkout. |
| Late verified funds | Record actual transaction even if attempt expired; if order still recovery-eligible and allocation safely possible, recover; terminal Cancelled never reopened. Otherwise refund obligation; distinct excess funds retained. |
| Packed exception | Customer cancel cannot cancel Packed. Manager exception requires no handover, resolved booking and safe payment reconciliation. Competing dispatch/cancel commits only a valid winner. |
| Duplicate receipt | Same receiving operation cannot increment stock twice; check canonical identity and transaction result. |
| Return evidence | Own verified order, eligible quantity, private evidence reference; candidate upload and retrieval routes remain EP-G03; no product media permission transfer. |
| Refund | For BDT 2,770 collected, BDT 500 succeeded and BDT 300 committed pending, cap is BDT 1,970 before item constraints. Approval reserves commitment; execution accepted asynchronously is not success. Unknown execution reconciled first. |
| Candidate grant | Category write route present, AUT P cells deny; no grant by controller listing or blueprint approval. |
| Settings and reports | Authorized business setting changes cannot modify security keys; reports scoped to role/domain and event periods, CSV optional and P export remains denied. |

### Transaction boundaries

Use SDD and DBD transaction boundaries and concurrency requirements for reservation, refund commitment, cart merge,
stock receipt, state transitions and durable outbox. Do not keep database transactions open across provider calls.
Preserve immutable order snapshots and independently recorded order, payment, attempt, reservation, shipment, return,
refund and settlement facts. A verified provider result is evidence, not permission to overwrite a state. Exact global
lock order, transaction context propagation, job lease identity, per-unit residual allocation and recovery schemas
remain open. Tests for failure between local commit and provider response must verify that genuine financial facts
survive and effects are not duplicated.

<a id="section-13-endpoint-gap-and-reconciliation-register"></a>

## 13. Endpoint Gap and Reconciliation Register

The following remain proposed design routes/operations or explicit behavior gaps; none is an approved additional
endpoint or permission assignment. Existing endpoint families may absorb them if the contract remains clear, atomic and
appropriately scoped. Resolve MVP gaps before affected slice implementation; defer S/C operations until their approved
release. Exact method/path names are illustrative candidates for review, not a mandate. Avoid adding a route merely for
every FR: internal jobs, UI rendering, storage and audit behavior can satisfy requirements without separate public
operations.

| Gap | Existing source / requirement | Proposed route or contract decision | Release / approval gate |
| --- | --- | --- | --- |
| EP-G01 | FR-094; §5.27 prose; APIR-025/099–100 | Mandatory policy page list/read/update and publication under `/admin/content/pages` and `/admin/content/pages/:id` or equivalent; version, preview/publication, accepted terms references. Do not attach to deferred banners. `policy.content.manage` E; publish D validation. | M / content, A08-23 |
| EP-G02 | FR-038; APIR-069/072 | Separate COD collection recording/verification from settlement; candidate `/admin/orders/:id/cod-collections` or scoped financial command. Evidence, amount, operation identity; exact collection authority unresolved. | M / finance, A08-09 |
| EP-G03 | FR-058, EIR-004; APIR-042/059 | Order-scoped return evidence upload intent/attachment and authorized retrieval; candidate `/orders/:id/return-evidence/uploads`; private signed URL issued only after ownership checks. Staff product upload not customer evidence grant. | M / after-sales, SPIKE-007 |
| EP-G04 | FR-071; APIR-059 | Upload validation/finalization plus attach/reorder/remove and size guide management, via product-specific commands or explicit safe field contract. Product media permission P. | M / catalog, A08-04 |
| EP-G05 | FR-068/070; APIR-049/050 | Attribute/option and price management may require separate endpoints; define supported attributes, canonical variant key and per-variant price update scope. | M / catalog, D validation |
| EP-G06 | FR-049; APIR-026/092 | Staff delivery zone CRUD/charge configuration under scoped settings or dedicated delivery-zone resources; no arbitrary key writes. Dataset/calendar open. | M / shipping, DB-A43 |
| EP-G07 | FR-084/085; APIR-090/094 | Privileged approval read/request/decision/application/revoke contract with bound target, role set, actor and one-time use. Candidate decision endpoint only after approver identity and lifecycle resolved. | M / identity, A08-15–17 |
| EP-G08 | FR-082/085; APIR-005/006/010–012 | Distinct staff logout/session endpoints or explicit audience selection; safe MFA enrollment/verification/recovery and reset. No public full-session bypass. | M / SPIKE-006 |
| EP-G09 | FR-041/032/046/056; APIR-033/037/040 | Newly placed guest order proof and conversion into order-scoped session before protected follow-up, no guessed order UUID access. | M / identity/checkout, A08-21 |
| EP-G10 | FR-047/053; APIR-034/035/041 | Include receipt and progress projections or explicit own-order receipt endpoint; receipt not statutory invoice; no public order lookup. | M / orders |
| EP-G11 | FR-054/045; APIR-069 | Explicit reattempt, RTO receipt and order closure command or tightly constrained evidence events; define actor/action and state guards. | M / fulfillment, A08-08 |
| EP-G12 | FR-057/060/062/064; APIR-078–085 | Return exception review, rejected inspection, alternatives, replacement cancellation and resolution closure; exact state and authority still open. | M / after-sales, A08-11–13 |
| EP-G13 | FR-039/063; APIR-075–077 | Refund obligation/execution/status/reconcile/retry contracts; no blind duplicate refund, no arbitrary cancellation/release. Define reference relationships and retry representation. | M / finance, DB-A21 |
| EP-G14 | FR-016; no original route | Candidate wishlist GET/add/remove under `/me/wishlist`; authenticated own items only. | C / v1.2 |
| EP-G15 | FR-087; no original route | Candidate scoped support notes create/read under customer support resource; not public and not mandatory return reasons. | S / v1.1 |
| EP-G16 | FR-100; no original route | Candidate verified-purchase review submission and separate moderation; preserve review priority and distinct permissions. | C / v1.2 |
| EP-G17 | FR-055, EIR-003; no public route needed | Internal durable notification delivery and recovery from business events; authorized status only if justified. No new public send endpoint. | M / worker, SPIKE-005 |
| EP-G18 | FR-095–098; APIR-101–104 | Sales/order/inventory summary coverage, event periods, export scope; optional dashboard not required for MVP operational queues. | S/C / enhancement, A08-25 |
| EP-G19 | FR-093; APIR-099/100 | Featured product assignment and homepage configuration when CMS enabled; public homepage M independent of this. | S / enhancement |
| EP-G20 | FR-033–037/044; APIR-037/038/105 | Browser-return and provider notification adapters, verification and async recovery; exact callback verbs, raw/form body, ACK protocol TBD in spike. No new success endpoint that marks paid. | M / SPIKE-004 |

### Consolidated audit findings and resolution gates

All findings below are analysis-derived; severity refers to impact on the affected operation, not a claim of a detected
runtime vulnerability. Open means an unresolved design or verification decision. No new grant follows from this
register.

| ID | Severity | Finding / risk | Proposed resolution and acceptance gate |
| --- | --- | --- | --- |
| API-A01 | High | Original register combines methods in one row | Preserve 108 rows, split into 124 unique operations for final document; no silent deletion. |
| API-A02 | High | Most endpoints lack full wire contract | Use logical DTO/response fields with candidate flags, schema review and OpenAPI generation per slice. |
| API-A03 | High | Request/response envelopes and paging unspecified | Agree bounded limits, stable cursor with tie-break, empty pages, invalid cursor errors; verify catalog query plans. |
| API-A04 | Critical | Route existence confused with authorization | Map each method to AUT action and projection; candidate grants denied, validate D decompositions first. |
| API-A05 | Critical | Guest order after checkout proof undefined | Resolve order-scoped proof/session, no access from guessed ID; SPIKE-006/checkout. |
| API-A06 | Critical | Staff/customer session endpoints ambiguous | Separate audience and MFA assurance; staff logout/current session contract; SPIKE-006. |
| API-A07 | High | MFA enrollment/recovery/reset authority incomplete | Doc12 and SPIKE-006; restrict challenge scope and never elevate before verified MFA. |
| API-A08 | Critical | Cookie authentication requires CSRF contract | Independent CSRF validation, origin rules and appropriate callback exception design; Doc12. |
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
| API-A31 | Critical | Financial per-unit residual and shipping policy gaps | Original net paid values, no invented rounding rule; DB-A22 and BRP outstanding items. |
| API-A32 | High | Financial/list/return/stock projections not fully scoped | Default deny ambiguous fields, restrict searches and evidence links; A08-05/09/26. |
| API-A33 | Critical | Privileged approval decision route/identity missing | EP-G07; independent owner-authorized approver, bind request/application, prevent self-escalation; A08-15–17. |
| API-A34 | Critical | Shared settings path can allow key swapping | Action/key allowlists, appropriate read projection, security/business split; no arbitrary settings updates. |
| API-A35 | High | Mandatory policy admin omitted from route register | EP-G01, FR-094 M; no optional CMS dependency, publish decomposition validation. |
| API-A36 | Medium | Optional wishlist/notes/reviews routes missing | EP-G14–16; keep S/C priorities, design later. |
| API-A37 | High | Notification delivery mistaken for synchronous checkout success | EP-G17; durable event/job, recovery, no public send route. |
| API-A38 | High | Reports mix sales and cash and unbounded exports | CR-008, event timestamps, Asia/Dhaka period, explicit export permission, CSV safe fields; S/C. |
| API-A39 | High | HTTP problem code catalog and async semantics incomplete | Define per-operation status and codes, field errors, correlation, sanitized provider error, no misleading accepted-as-complete. |
| API-A40 | High | Health/readiness disclosure and rate limits not finalized | Minimal health response and deployment access policy, no internal diagnostics to public; Doc12/operations. |
| API-A41 | High | No executable OpenAPI or compatibility/contract evidence | SPIKE-001, generate versioned spec from implemented DTOs, lint and contract tests; no fake generated clients. |
| API-A42 | High | Audit and history can be exposed or rewritten via generic CRUD | Scoped immutable business event history, redaction, no silent delete/edit; explicit commands only. |
| API-A43 | High | Delivery serviceability and working-day calendar incomplete | EP-G06, DB-A43; use approved configurable defaults, no invented zone or commercial rules. |
| API-A44 | High | Error-rate/latency targets and deployment contracts untested | Verify SRS workload and NFR-002/003/004/005, SPIKE-008, no performance claim. |

<a id="section-14-openapi-client-and-version-management"></a>

## 14. OpenAPI, Client and Version Management

Generate versioned OpenAPI from implemented and reviewed NestJS DTOs/controllers per vertical slice; define explicit
path/query/body/header schemas, operation IDs, auth context, examples, status/problem codes and conditional release
coverage. Convert original `:id` paths to OpenAPI `{id}` syntax without changing semantics. Use generated client
contracts under `packages/contracts`; avoid handwritten duplicate wire models. Pin tooling after SPIKE-001. Review
schema lint, JSON example validation, client generation and type checks in CI; compare changes against previous
contract, reject unreviewed breaking changes. Document compatible additive changes and require change impact
review/versioning for incompatible semantics. Use URI `/api/v1`; exact health exposure remains deployment decision.
Never publish sensitive example credentials or private evidence. Executable OpenAPI, generated clients and contract test
results do not yet exist. Exact DTOs and security scheme need implementation and owner review, with candidate endpoints
and grants disabled until approved.

<a id="section-15-verification-and-traceability"></a>

## 15. Verification and Traceability

### Requirement coverage index

The following reverse index is generated from original blueprint associations (not original RTM). A mapped FR is **not**
proof of full endpoint coverage, authorization, implementation, or acceptance. All 100 FRs are accounted for: 96 have at
least one associated source row and 4 are absent from the original route associations. Several of the 96 are partial,
see gap register. FR-055 is intentionally internal/cross-cutting; FR-016, FR-087, FR-100 require enhancement contract
design. Use cases and requirements remain authoritative in UCS and SRS; full living traceability goes to Document 20.

| FR | Priority | Original route row association | Disposition |
| --- | --- | --- | --- |
| FR-001 | M | APIR-001 | Associated; completeness and authority subject to §§04–13 |
| FR-002 | M | APIR-004, APIR-005, APIR-006 | Associated; completeness and authority subject to §§04–13 |
| FR-003 | M | APIR-002, APIR-003 | Associated; completeness and authority subject to §§04–13 |
| FR-004 | M | APIR-007, APIR-008 | Associated; completeness and authority subject to §§04–13 |
| FR-005 | M | APIR-013 | Associated; completeness and authority subject to §§04–13 |
| FR-006 | S | APIR-014, APIR-015 | Associated; completeness and authority subject to §§04–13 |
| FR-007 | M | APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-008 | M | APIR-006, APIR-008, APIR-009 | Associated; completeness and authority subject to §§04–13 |
| FR-009 | M | APIR-024 | Associated; completeness and authority subject to §§04–13 |
| FR-010 | M | APIR-016, APIR-019, APIR-020 | Associated; completeness and authority subject to §§04–13 |
| FR-011 | M | APIR-021, APIR-022 | Associated; completeness and authority subject to §§04–13 |
| FR-012 | M | APIR-023 | Associated; completeness and authority subject to §§04–13 |
| FR-013 | M | APIR-016, APIR-020, APIR-022, APIR-023 | Associated; completeness and authority subject to §§04–13 |
| FR-014 | M | APIR-016, APIR-020, APIR-022, APIR-023 | Associated; completeness and authority subject to §§04–13 |
| FR-015 | M | APIR-017, APIR-018 | Associated; completeness and authority subject to §§04–13 |
| FR-016 | C | None | EP-G14: deferred wishlist contract |
| FR-017 | M | APIR-028 | Associated; completeness and authority subject to §§04–13 |
| FR-018 | M | APIR-029 | Associated; completeness and authority subject to §§04–13 |
| FR-019 | M | APIR-029, APIR-030 | Associated; completeness and authority subject to §§04–13 |
| FR-020 | M | APIR-027, APIR-028, APIR-029, APIR-030 | Associated; completeness and authority subject to §§04–13 |
| FR-021 | M | APIR-004, APIR-027, APIR-031 | Associated; completeness and authority subject to §§04–13 |
| FR-022 | M | APIR-004, APIR-031 | Associated; completeness and authority subject to §§04–13 |
| FR-023 | M | APIR-032, APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-024 | M | APIR-032, APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-025 | M | APIR-026, APIR-032, APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-026 | S | APIR-032 | Associated; completeness and authority subject to §§04–13 |
| FR-027 | M | APIR-032, APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-028 | M | APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-029 | M | APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-030 | M | APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-031 | M | APIR-033 | Associated; completeness and authority subject to §§04–13 |
| FR-032 | M | APIR-033, APIR-037 | Associated; completeness and authority subject to §§04–13 |
| FR-033 | M | APIR-033, APIR-037, APIR-038, APIR-070, APIR-105 | Associated; completeness and authority subject to §§04–13 |
| FR-034 | M | APIR-037, APIR-038, APIR-071, APIR-105 | Associated; completeness and authority subject to §§04–13 |
| FR-035 | M | APIR-037, APIR-071, APIR-105 | Associated; completeness and authority subject to §§04–13 |
| FR-036 | M | APIR-037 | Associated; completeness and authority subject to §§04–13 |
| FR-037 | M | APIR-037, APIR-038, APIR-071, APIR-073, APIR-074, APIR-105 | Associated; completeness and authority subject to §§04–13 |
| FR-038 | M | APIR-070, APIR-071, APIR-072, APIR-073, APIR-074, APIR-106 | Associated; completeness and authority subject to §§04–13 |
| FR-039 | M | APIR-036, APIR-065, APIR-075, APIR-076, APIR-077 | Associated; completeness and authority subject to §§04–13 |
| FR-040 | M | APIR-034, APIR-035 | Associated; completeness and authority subject to §§04–13 |
| FR-041 | M | APIR-039, APIR-040, APIR-041 | Associated; completeness and authority subject to §§04–13 |
| FR-042 | M | APIR-060, APIR-061 | Associated; completeness and authority subject to §§04–13 |
| FR-043 | M | APIR-062 | Associated; completeness and authority subject to §§04–13 |
| FR-044 | M | APIR-038, APIR-071, APIR-074, APIR-105 | Associated; completeness and authority subject to §§04–13 |
| FR-045 | M | APIR-063, APIR-064, APIR-066, APIR-068 | Associated; completeness and authority subject to §§04–13 |
| FR-046 | M | APIR-036, APIR-065, APIR-066 | Associated; completeness and authority subject to §§04–13 |
| FR-047 | M | APIR-034, APIR-035, APIR-041 | Associated; completeness and authority subject to §§04–13 |
| FR-048 | M | APIR-061 | Associated; completeness and authority subject to §§04–13 |
| FR-049 | M | APIR-026, APIR-092 | Associated; completeness and authority subject to §§04–13 |
| FR-050 | M | APIR-067 | Associated; completeness and authority subject to §§04–13 |
| FR-051 | M | APIR-067 | Associated; completeness and authority subject to §§04–13 |
| FR-052 | M | APIR-069, APIR-106 | Associated; completeness and authority subject to §§04–13 |
| FR-053 | M | APIR-035, APIR-041 | Associated; completeness and authority subject to §§04–13 |
| FR-054 | M | APIR-069, APIR-106 | Associated; completeness and authority subject to §§04–13 |
| FR-055 | M | None | EP-G17: internal notification delivery, no public send route |
| FR-056 | M | APIR-042 | Associated; completeness and authority subject to §§04–13 |
| FR-057 | M | APIR-042, APIR-080 | Associated; completeness and authority subject to §§04–13 |
| FR-058 | M | APIR-042 | Associated; completeness and authority subject to §§04–13 |
| FR-059 | M | APIR-078, APIR-079, APIR-080, APIR-081 | Associated; completeness and authority subject to §§04–13 |
| FR-060 | M | APIR-082, APIR-083 | Associated; completeness and authority subject to §§04–13 |
| FR-061 | M | APIR-083 | Associated; completeness and authority subject to §§04–13 |
| FR-062 | M | APIR-084, APIR-085 | Associated; completeness and authority subject to §§04–13 |
| FR-063 | M | APIR-075, APIR-076, APIR-077 | Associated; completeness and authority subject to §§04–13 |
| FR-064 | M | APIR-043, APIR-078, APIR-079 | Associated; completeness and authority subject to §§04–13 |
| FR-065 | M | APIR-044, APIR-045 | Associated; completeness and authority subject to §§04–13 |
| FR-066 | M | APIR-051, APIR-052 | Associated; completeness and authority subject to §§04–13 |
| FR-067 | M | APIR-053, APIR-054 | Associated; completeness and authority subject to §§04–13 |
| FR-068 | M | APIR-049, APIR-050 | Associated; completeness and authority subject to §§04–13 |
| FR-069 | M | APIR-049, APIR-050 | Associated; completeness and authority subject to §§04–13 |
| FR-070 | M | APIR-045, APIR-049, APIR-050 | Associated; completeness and authority subject to §§04–13 |
| FR-071 | M | APIR-045, APIR-059 | Associated; completeness and authority subject to §§04–13 |
| FR-072 | M | APIR-046 | Associated; completeness and authority subject to §§04–13 |
| FR-073 | M | APIR-047, APIR-048 | Associated; completeness and authority subject to §§04–13 |
| FR-074 | M | APIR-018, APIR-055 | Associated; completeness and authority subject to §§04–13 |
| FR-075 | M | APIR-057 | Associated; completeness and authority subject to §§04–13 |
| FR-076 | M | APIR-058 | Associated; completeness and authority subject to §§04–13 |
| FR-077 | M | APIR-033, APIR-058 | Associated; completeness and authority subject to §§04–13 |
| FR-078 | M | APIR-036, APIR-065, APIR-066 | Associated; completeness and authority subject to §§04–13 |
| FR-079 | M | APIR-068, APIR-085 | Associated; completeness and authority subject to §§04–13 |
| FR-080 | M | APIR-056, APIR-057, APIR-058 | Associated; completeness and authority subject to §§04–13 |
| FR-081 | S | APIR-055, APIR-102 | Associated; completeness and authority subject to §§04–13 |
| FR-082 | M | APIR-005, APIR-006, APIR-010, APIR-011, APIR-012 | Associated; completeness and authority subject to §§04–13 |
| FR-083 | M | APIR-088, APIR-089 | Associated; completeness and authority subject to §§04–13 |
| FR-084 | M | APIR-090, APIR-091, APIR-094 | Associated; completeness and authority subject to §§04–13 |
| FR-085 | M | APIR-005, APIR-006, APIR-010, APIR-011, APIR-012, APIR-090, APIR-091, APIR-094 | Associated; completeness and authority subject to §§04–13 |
| FR-086 | M | APIR-086, APIR-087 | Associated; completeness and authority subject to §§04–13 |
| FR-087 | S | None | EP-G15: deferred scoped support notes |
| FR-088 | M | APIR-093 | Associated; completeness and authority subject to §§04–13 |
| FR-089 | M | APIR-092 | Associated; completeness and authority subject to §§04–13 |
| FR-090 | S | APIR-095, APIR-096 | Associated; completeness and authority subject to §§04–13 |
| FR-091 | S | APIR-095, APIR-096 | Associated; completeness and authority subject to §§04–13 |
| FR-092 | S | APIR-097, APIR-098 | Associated; completeness and authority subject to §§04–13 |
| FR-093 | S | APIR-099, APIR-100 | Associated; completeness and authority subject to §§04–13 |
| FR-094 | M | APIR-025 | Associated; completeness and authority subject to §§04–13 |
| FR-095 | S | APIR-101, APIR-102 | Associated; completeness and authority subject to §§04–13 |
| FR-096 | S | APIR-101, APIR-102, APIR-103 | Associated; completeness and authority subject to §§04–13 |
| FR-097 | S | APIR-101, APIR-103 | Associated; completeness and authority subject to §§04–13 |
| FR-098 | C | APIR-104 | Associated; completeness and authority subject to §§04–13 |
| FR-099 | M | APIR-093 | Associated; completeness and authority subject to §§04–13 |
| FR-100 | C | None | EP-G16: deferred review contract |

### Original design verification matrix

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

All tests are planned; no test execution evidence.

### Critical analysis test associations

The following source test IDs are planned, not executed. Route links are proposed integration-test entrypoints;
worker/DB tests are also necessary and may not be reducible to HTTP alone.

| Test ID | API entrypoint(s) or operation | Required observation |
| --- | --- | --- |
| SA-TC-001 | APIR-033 | Parallel last-unit purchases: one committed order/reservation only. |
| SA-TC-002 | APIR-033 | Identical submission returns original order. |
| SA-TC-003 | APIR-033 | Same operation key, changed payload rejected. |
| SA-TC-004 | APIR-037/038/105 + worker | Verified payment after browser close recovered independently. |
| SA-TC-005 | APIR-037/105/071 | Distinct successful attempts preserved; excess obligation. |
| SA-TC-006 | APIR-038/105 + worker | Unknown past deadline does not release stock. |
| SA-TC-007 | APIR-062 + expiry worker | Unconfirmed COD expires and releases eligible allocation once. |
| SA-TC-008 | APIR-065/066/068 | Cancel vs handover race, one valid committed effect. |
| SA-TC-009 | APIR-066 | Non-manager denied packed exception. |
| SA-TC-010 | APIR-057 | Repeated stock receipt increments once. |
| SA-TC-011 | APIR-069/106 | Stale courier event cannot regress delivery. |
| SA-TC-012 | APIR-042/076/077 | Original net partial refund, conditional coupon scenario. |
| SA-TC-013 | APIR-076 | Concurrent commitments cannot exceed refundable funds. |
| SA-TC-014 | APIR-004/031 | Repeated guest merge no duplicate quantities. |
| SA-TC-015 | APIR-090/094 | Unauthorized self-escalation denied. |
| SA-TC-016 | APIR-083 | Failed inspection cannot increase available stock. |
| SA-TC-017 | APIR-033 + worker | Notification failure does not invalidate committed purchase. |
| SA-TC-018 | APIR-090 + protected route | Revocation denies subsequent unauthorized request. |

Additional verification by operation: valid success, invalid JSON/field shape, semantic invalid input,
unauthenticated/wrong audience, unauthorized role and scope, foreign resource ID substitution and list filtering,
conflicting state, duplicate/concurrent mutation, provider fault and recovery where applicable; verify response
shape/status/correlation and no leaked data. Check public catalog filter and publication semantics; validate
request/response against OpenAPI per slice. Use source AC-001–034 from SRS §9; relevant acceptance and critical analysis
test references appear in the operation specifications (not duplicate narratives). All six EIR and relevant NFR/DR must
be checked in contract tests; full traceability is Document 20. Security/performance/availability claims require
execution evidence in later phases.

### Technical dependencies

Technical decisions require planned proof-of-concept experiments; documentation alone does not validate them.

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

These spikes are planned, not completed.

<a id="section-16-approval-and-maintenance"></a>

## 16. Approval and Maintenance

Preserve all original method/path pairs and stable APIR references; proposed API-### operation IDs are documentary
identifiers. Resolve each MVP contract gap before its affected slice, including authorization review, DTO review and
contract tests. Optional S/C contracts are deferred without changing priorities. An approval of this document does not
approve candidate endpoints, D decompositions, P grants, provider-specific assumptions or unresolved wire details.
Explicit owner decision with affected SRS/BRP/AUT/WFS/DBD/RTM references is required before activation. Update this
document for material interface behavior/decision changes; exact schemas maintained in generated OpenAPI after
implementation. No commercial payment/courier readiness, security or performance result claimed.

### Final documentary checks

The original source endpoint list and the generated operation inventory are checked for exact ordered method/path
correspondence, uniqueness and source line references. All 124 operations carry logical input/output, access, candidate
status/error, guards, effect and verification references. The source checkout and error JSON examples are syntactically
checked; placeholders remain illustrative. This is not schema conformance or runtime verification. Mermaid rendering and
provider compatibility remain pending. Full living traceability remains Document 20.

<a id="section-appendix-a-original-source-traceability"></a>

## Appendix A — Original source traceability

| Source | Scope / evidence |
| --- | --- |
| `SHAAJ.md` §5.25 (L6863–6897) | Idempotency identity, scopes, transaction behavior |
| §5.26 (L6900–6921) | REST conventions |
| §5.27 (L6922–7089) | Complete original endpoint register |
| §§5.28–5.29 (L7090–7203) | Checkout and structured errors |
| §§5.30–5.33 (L7206–7338) | Authentication, guest access, authorization, security |
| §§5.34–5.39 (L7339–7545) | Provider verification, refunds, jobs/events, media |
| §§5.40–5.42 (L7546–7610) | Search, caching and performance |
| §§5.50, 5.54, 5.57 (L7793–7815, 8112–8128, 8163–8212) | Planned verification, spikes, preliminary contract status |
| §§3.14, 3.40, 4.6, 4.34–4.52, 4.58 | Checkout fields, requirement/use-case relationships, guards, CR-001–008 |
| `docs/02-requirements/srs.md` | Effective 171 requirements, FR priorities and amendment history |
| `docs/01-product/business-rules.md` | Current BR/INV, business defaults and open calculation details |
| `docs/03-system-analysis/{system-analysis,use-cases,workflows,authorization}.md` | Actor/use-case contexts, independent state models, E/R/D/P disposition |
| `docs/04-architecture/{software-design,database-design}.md` | Modules, transaction boundaries, idempotency, physical gap register |

### Source row / operation index

Original source rows preserved verbatim as method/path pairs and physical line references. Individual operation numbers
are document-local.

| Source row | Original method(s) and path | Operation IDs |
| --- | --- | --- |

| APIR-001 / L6930 | POST `/auth/register` | API-001 |

| APIR-002 / L6931 | POST `/auth/verify-email` | API-002 |

| APIR-003 / L6932 | POST `/auth/resend-verification` | API-003 |

| APIR-004 / L6933 | POST `/auth/login` | API-004 |

| APIR-005 / L6934 | POST `/auth/logout` | API-005 |

| APIR-006 / L6935 | GET `/auth/session` | API-006 |

| APIR-007 / L6936 | POST `/auth/forgot-password` | API-007 |

| APIR-008 / L6937 | POST `/auth/reset-password` | API-008 |

| APIR-009 / L6938 | POST `/auth/change-password` | API-009 |

| APIR-010 / L6939 | POST `/auth/staff/login` | API-010 |

| APIR-011 / L6940 | POST `/auth/staff/mfa/verify` | API-011 |

| APIR-012 / L6941 | POST `/auth/staff/mfa/enroll` | API-012 |

| APIR-013 / L6942 | GET, PATCH `/me/profile` | API-013, API-014 |

| APIR-014 / L6943 | GET, POST `/me/addresses` | API-015, API-016 |

| APIR-015 / L6944 | PATCH, DELETE `/me/addresses/:id` | API-017, API-018 |

| APIR-016 / L6950 | GET `/products` | API-019 |

| APIR-017 / L6951 | GET `/products/:slug` | API-020 |

| APIR-018 / L6952 | GET `/products/:slug/availability` | API-021 |

| APIR-019 / L6953 | GET `/categories` | API-022 |

| APIR-020 / L6954 | GET `/categories/:slug/products` | API-023 |

| APIR-021 / L6955 | GET `/collections` | API-024 |

| APIR-022 / L6956 | GET `/collections/:slug/products` | API-025 |

| APIR-023 / L6957 | GET `/search` | API-026 |

| APIR-024 / L6958 | GET `/content/homepage` | API-027 |

| APIR-025 / L6959 | GET `/content/pages/:slug` | API-028 |

| APIR-026 / L6960 | GET `/delivery-zones` | API-029 |

| APIR-027 / L6976 | GET `/cart` | API-030 |

| APIR-028 / L6977 | POST `/cart/items` | API-031 |

| APIR-029 / L6978 | PATCH, DELETE `/cart/items/:id` | API-032, API-033 |

| APIR-030 / L6979 | DELETE `/cart/items` | API-034 |

| APIR-031 / L6980 | POST `/cart/merge` | API-035 |

| APIR-032 / L6981 | POST `/checkout/quote` | API-036 |

| APIR-033 / L6982 | POST `/checkout/orders` | API-037 |

| APIR-034 / L6983 | GET `/me/orders` | API-038 |

| APIR-035 / L6984 | GET `/me/orders/:id` | API-039 |

| APIR-036 / L6985 | POST `/orders/:id/cancel` | API-040 |

| APIR-037 / L6986 | POST `/orders/:id/payment-attempts` | API-041 |

| APIR-038 / L6987 | GET `/orders/:id/payment-status` | API-042 |

| APIR-039 / L6988 | POST `/guest-orders/access-request` | API-043 |

| APIR-040 / L6989 | POST `/guest-orders/verify-access` | API-044 |

| APIR-041 / L6990 | GET `/guest-orders/:orderNumber` | API-045 |

| APIR-042 / L6991 | POST `/orders/:id/return-requests` | API-046 |

| APIR-043 / L6992 | GET `/orders/:id/return-requests` | API-047 |

| APIR-044 / L7000 | GET, POST `/admin/products` | API-048, API-049 |

| APIR-045 / L7001 | GET, PATCH `/admin/products/:id` | API-050, API-051 |

| APIR-046 / L7002 | POST `/admin/products/:id/publish` | API-052 |

| APIR-047 / L7003 | POST `/admin/products/:id/unpublish` | API-053 |

| APIR-048 / L7004 | POST `/admin/products/:id/archive` | API-054 |

| APIR-049 / L7005 | GET, POST `/admin/products/:id/variants` | API-055, API-056 |

| APIR-050 / L7006 | PATCH `/admin/variants/:id` | API-057 |

| APIR-051 / L7007 | GET, POST `/admin/categories` | API-058, API-059 |

| APIR-052 / L7008 | PATCH `/admin/categories/:id` | API-060 |

| APIR-053 / L7009 | GET, POST `/admin/collections` | API-061, API-062 |

| APIR-054 / L7010 | PATCH `/admin/collections/:id` | API-063 |

| APIR-055 / L7011 | GET `/admin/inventory` | API-064 |

| APIR-056 / L7012 | GET `/admin/inventory/:variantId/movements` | API-065 |

| APIR-057 / L7013 | POST `/admin/inventory/receipts` | API-066 |

| APIR-058 / L7014 | POST `/admin/inventory/adjustments` | API-067 |

| APIR-059 / L7015 | POST `/admin/media/uploads` | API-068 |

| APIR-060 / L7021 | GET `/admin/orders` | API-069 |

| APIR-061 / L7022 | GET `/admin/orders/:id` | API-070 |

| APIR-062 / L7023 | POST `/admin/orders/:id/confirm` | API-071 |

| APIR-063 / L7024 | POST `/admin/orders/:id/process` | API-072 |

| APIR-064 / L7025 | POST `/admin/orders/:id/pack` | API-073 |

| APIR-065 / L7026 | POST `/admin/orders/:id/cancel` | API-074 |

| APIR-066 / L7027 | POST `/admin/orders/:id/exception-cancel` | API-075 |

| APIR-067 / L7028 | POST `/admin/orders/:id/shipments` | API-076 |

| APIR-068 / L7029 | POST `/admin/shipments/:id/handover` | API-077 |

| APIR-069 / L7030 | POST `/admin/shipments/:id/tracking-events` | API-078 |

| APIR-070 / L7031 | GET `/admin/payments` | API-079 |

| APIR-071 / L7032 | POST `/admin/payments/:id/reconcile` | API-080 |

| APIR-072 / L7033 | GET, POST `/admin/settlements` | API-081, API-082 |

| APIR-073 / L7034 | GET `/admin/reconciliation-cases` | API-083 |

| APIR-074 / L7035 | POST `/admin/reconciliation-cases/:id/resolve` | API-084 |

| APIR-075 / L7036 | GET `/admin/refunds` | API-085 |

| APIR-076 / L7037 | POST `/admin/refund-obligations/:id/approve` | API-086 |

| APIR-077 / L7038 | POST `/admin/refunds/:id/execute` | API-087 |

| APIR-078 / L7044 | GET `/admin/return-requests` | API-088 |

| APIR-079 / L7045 | GET `/admin/return-requests/:id` | API-089 |

| APIR-080 / L7046 | POST `/admin/return-requests/:id/approve` | API-090 |

| APIR-081 / L7047 | POST `/admin/return-requests/:id/reject` | API-091 |

| APIR-082 / L7048 | POST `/admin/return-requests/:id/receive` | API-092 |

| APIR-083 / L7049 | POST `/admin/return-items/:id/inspect` | API-093 |

| APIR-084 / L7050 | POST `/admin/return-items/:id/exchanges` | API-094 |

| APIR-085 / L7051 | POST `/admin/exchanges/:id/dispatch` | API-095 |

| APIR-086 / L7052 | GET `/admin/customers` | API-096 |

| APIR-087 / L7053 | GET `/admin/customers/:id` | API-097 |

| APIR-088 / L7054 | GET, POST `/admin/staff` | API-098, API-099 |

| APIR-089 / L7055 | PATCH `/admin/staff/:id` | API-100 |

| APIR-090 / L7056 | PUT `/admin/staff/:id/roles` | API-101 |

| APIR-091 / L7057 | GET `/admin/permissions` | API-102 |

| APIR-092 / L7058 | GET, PATCH `/admin/settings` | API-103, API-104 |

| APIR-093 / L7059 | GET `/admin/audit-logs` | API-105 |

| APIR-094 / L7060 | GET, POST `/admin/privileged-approvals` | API-106, API-107 |

| APIR-095 / L7066 | GET, POST `/admin/coupons` | API-108, API-109 |

| APIR-096 / L7067 | PATCH `/admin/coupons/:id` | API-110 |

| APIR-097 / L7068 | GET, POST `/admin/campaigns` | API-111, API-112 |

| APIR-098 / L7069 | PATCH `/admin/campaigns/:id` | API-113 |

| APIR-099 / L7070 | GET, POST `/admin/content/banners` | API-114, API-115 |

| APIR-100 / L7071 | PATCH `/admin/content/banners/:id` | API-116 |

| APIR-101 / L7072 | GET `/admin/reports/sales` | API-117 |

| APIR-102 / L7073 | GET `/admin/reports/inventory` | API-118 |

| APIR-103 / L7074 | GET `/admin/reports/finance` | API-119 |

| APIR-104 / L7075 | GET `/admin/reports/export` | API-120 |

| APIR-105 / L7083 | POST `/integrations/payments/:provider/events` | API-121 |

| APIR-106 / L7084 | POST `/integrations/couriers/:provider/events` | API-122 |

| APIR-107 / L7085 | GET `/health/live` | API-123 |

| APIR-108 / L7086 | GET `/health/ready` | API-124 |
