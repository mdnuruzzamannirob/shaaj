# SHAAJ — Database Design Specification

**SHAAJ-DBD-001 · Version 1.0**  
Software Engineering Case Study | Database & Persistence Design

## Contents

- [00. Document Control](#section-00-document-control)
- [01. Persistence Architecture](#section-01-persistence-architecture)
- [02. Domain and Schema Inventory](#section-02-domain-and-schema-inventory)
- [03. Logical and Physical Relationship Models](#section-03-logical-and-physical-relationship-models)
- [04. Identity and access control — Data Dictionary](#section-04-identity-and-access-control-data-dictionary)
- [05. Customer and shopping — Data Dictionary](#section-05-customer-and-shopping-data-dictionary)
- [06. Catalog and media — Data Dictionary](#section-06-catalog-and-media-data-dictionary)
- [07. Inventory — Data Dictionary](#section-07-inventory-data-dictionary)
- [08. Orders — Data Dictionary](#section-08-orders-data-dictionary)
- [09. Payments and finance — Data Dictionary](#section-09-payments-and-finance-data-dictionary)
- [10. Delivery and fulfillment — Data Dictionary](#section-10-delivery-and-fulfillment-data-dictionary)
- [11. After-sales — Data Dictionary](#section-11-after-sales-data-dictionary)
- [12. Marketing and policy content — Data Dictionary](#section-12-marketing-and-policy-content-data-dictionary)
- [13. Platform persistence — Data Dictionary](#section-13-platform-persistence-data-dictionary)
- [14. Constraints, Indexes and Normalization](#section-14-constraints-indexes-and-normalization)
- [15. Transaction and Concurrency Design](#section-15-transaction-and-concurrency-design)
- [16. Financial Precision and Costing](#section-16-financial-precision-and-costing)
- [17. Data Lifecycle and Security](#section-17-data-lifecycle-and-security)
- [18. Migration and Verification](#section-18-migration-and-verification)
- [19. Traceability, Gaps and Approval](#section-19-traceability-gaps-and-approval)
- [Appendix A — Original Source Traceability](#section-appendix-a-original-source-traceability)
- [Appendix B — Physical Design Decision Checklist](#section-appendix-b-physical-design-decision-checklist)

<a id="section-00-document-control"></a>

## 00. Document Control

| Attribute | Value |
| --- | --- |
| Owner | Project Owner / solo developer |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Version | 1.0 |
| Repository | `docs/04-architecture/database-design.md` |
| Baseline | Charter, BRD, BRP, SRS v1.1, SAD, UCS, WFS, AUT, SDD approved |
| Scope | PostgreSQL persistence design and incremental implementation contracts; not executable schema |
| Version history | 1.0 — source register consolidated, candidate physical dictionary and ERDs elaborated, outstanding decisions retained |

The approved SRS and BRP govern observable behavior and business policies; WFS governs independent state transitions,
AUT governs access and SDD governs architectural boundaries. Source design choices are preserved. Proposed physical
elaborations in this document do not activate unresolved permissions or introduce a new business rule. Resolve open
design items before the affected migration, and synchronize impacted specifications through change control. Actual
version-controlled Prisma models and SQL migrations will own deployed structure; this specification owns rationale,
cross-table contracts and SQL-only enforcement intent.

References: [Charter](../01-product/project-charter.md), [BRD](../01-product/business-requirements.md),
[BRP](../01-product/business-rules.md), [SRS](../02-requirements/srs.md),
[SAD](../03-system-analysis/system-analysis.md), [Use cases](../03-system-analysis/use-cases.md),
[Workflows](../03-system-analysis/workflows.md), [Authorization](../03-system-analysis/authorization.md),
[SDD](software-design.md). Primary historical source: `SHAAJ.md`, Phase 05 §§5.15–25, 5.37–40, 5.48, 5.50, 5.52–56;
Phase 03 DR and Phase 04 invariants/amendments. Approved blueprint: `SHAAJ-database-design-blueprint.md` (review
artifact, outside maintained repo docs).

<a id="section-01-persistence-architecture"></a>

## 01. Persistence Architecture

One authoritative PostgreSQL database (18 selected, compatibility not established), Prisma for mapping and explicit
version-controlled SQL for unsupported constraints, indexes and locking. Use normalized relational records (primarily
3NF) with intentional order/address/cost snapshots and maintained stock balances. Cache, search index and UI state are
never allocation authority. The modular monolith shares a transaction context; no database-per-module or external
network call while locks are held. Runtime version and extensions must be verified in SPIKE-001.

| Attribute | Convention |
| -------------------------- | ------------------------------------------ |
| Table names | Plural snake_case |
| Column names | snake_case |
| Primary keys | UUID |
| Foreign keys | `<entity>_id` |
| Public order identifier | Unique human-readable order number |
| Product identifier | Unique product code |
| Variant identifier | Unique SKU |
| Money | BIGINT, integer minor units |
| Quantities | INTEGER |
| Timestamps | TIMESTAMPTZ, stored as absolute instants |
| Business timezone | Asia/Dhaka |
| Status values | Constrained enum or validated status codes |
| Flexible metadata | JSONB only where justified |
| Historical record deletion | Restricted |
| Database migrations | Version-controlled SQL migrations |

| Display value | Database value |
| ------------- | -------------- |
| ৳1.00 | 100 |
| ৳70.00 | 7,000 |
| ৳1,890.50 | 189,050 |
| ৳25,000.00 | 2,500,000 |

Money in PostgreSQL BIGINT integer minor units; TypeScript bigint; API serializes monetary minor units as decimal
strings, not JSON numbers. Source monetary examples above. No assumption of external provider format or production
compatibility.

<a id="section-02-domain-and-schema-inventory"></a>

## 02. Domain and Schema Inventory

| Group | Domain | Tables |
| --- | --- | ---: |
| A | Identity and access control | 12 |
| B | Customer and shopping | 6 |
| C | Catalog and media | 11 |
| D | Inventory | 4 |
| E | Orders | 5 |
| F | Payments and finance | 8 |
| G | Delivery and fulfillment | 6 |
| H | After-sales | 5 |
| I | Marketing and policy content | 6 |
| J | Platform persistence | 7 |
| Total | Original planned tables | 70 |

| Group | Release / dependency treatment |
| --- | --- |
| A identity | Foundation, staff security and privileged approval before privileged operation; exact seed grants remain owner-controlled |
| B shopping | Customer/address/cart when relevant; notes and wishlist follow SRS priority, not automatic MVP |
| C catalog | Catalog slice; media metadata and option validation; product publication guarded |
| D inventory | Receiving and balance first, reservation and disposition as slices need them |
| E order | Thin COD vertical slice; order snapshots and atomic commit mandatory |
| F finance | COD record/settlement and online mock/sandbox, after-sales obligations and refunds by increments |
| G delivery | Serviceability before checkout; booking/handover/tracking in fulfillment slice |
| H after-sales | Request, receipt, inspection, exchange then refund integration |
| I marketing/content | content_pages mandatory policy publication; coupon/campaign/banner S and review C; no early optional migration requirement |
| J infrastructure | Idempotency, audit, outbox and jobs when critical flows require them, not after release |

The original principal-column lists are preserved in each dictionary; the physical column specifications are design
candidates unless identified as source-backed. Tables are not all needed for iteration 1. Optional features follow SRS
priorities. Ownership assignments are proposed persistence responsibilities based on the approved SDD, not access
grants. No speculative new table count is asserted.

<a id="section-03-logical-and-physical-relationship-models"></a>

## 03. Logical and Physical Relationship Models

The historical ERD graphic is not available in the Markdown export. The following grouped Mermaid ERDs reconstruct
relationships from the original principal columns and candidate FK mappings; cardinalities are candidates unless
constrained in the source. External group nodes are repeated for readability only. Child cardinality defaults to
zero-or-many; proposed one-to-one uniqueness is shown where appropriate. Polymorphic references and unresolved source
linkages are not presented as concrete foreign keys. Each dictionary supplies candidate types and constraints.

### 3.1 Identity and access control

```mermaid
erDiagram
    USERS {
        uuid id PK
    }
    CUSTOMERS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o| CUSTOMERS : "user_id"
    STAFF_PROFILES {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o| STAFF_PROFILES : "user_id"
    ROLES {
        uuid id PK
    }
    PERMISSIONS {
        uuid id PK
    }
    USER_ROLES {
        uuid user_id PK, FK
        uuid role_id PK, FK
        uuid granted_by FK
    }
    USERS ||--o{ USER_ROLES : "user_id"
    ROLES ||--o{ USER_ROLES : "role_id"
    USERS ||--o{ USER_ROLES : "granted_by"
    ROLE_PERMISSIONS {
        uuid role_id PK, FK
        uuid permission_id PK, FK
    }
    ROLES ||--o{ ROLE_PERMISSIONS : "role_id"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "permission_id"
    SESSIONS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ SESSIONS : "user_id"
    AUTH_TOKENS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ AUTH_TOKENS : "user_id"
    MFA_CREDENTIALS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ MFA_CREDENTIALS : "user_id"
    MFA_RECOVERY_CODES {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ MFA_RECOVERY_CODES : "user_id"
    PRIVILEGED_APPROVALS {
        uuid id PK
        uuid requested_by FK
        uuid approved_by FK
    }
    USERS ||--o{ PRIVILEGED_APPROVALS : "requested_by"
    USERS |o--o{ PRIVILEGED_APPROVALS : "approved_by"
```

### 3.2 Customer and shopping

```mermaid
erDiagram
    CUSTOMER_ADDRESSES {
        uuid id PK
        uuid customer_id FK
    }
    CUSTOMERS ||--o{ CUSTOMER_ADDRESSES : "customer_id"
    CUSTOMER_NOTES {
        uuid id PK
        uuid customer_id FK
        uuid author_id FK
    }
    CUSTOMERS ||--o{ CUSTOMER_NOTES : "customer_id"
    USERS ||--o{ CUSTOMER_NOTES : "author_id"
    CARTS {
        uuid id PK
        uuid customer_id FK
    }
    CUSTOMERS |o--o{ CARTS : "customer_id"
    CART_ITEMS {
        uuid id PK
        uuid cart_id FK
        uuid variant_id FK
    }
    CARTS ||--o{ CART_ITEMS : "cart_id"
    VARIANTS ||--o{ CART_ITEMS : "variant_id"
    CART_MERGES {
        uuid id PK
        uuid source_cart_id FK
        uuid target_cart_id FK
    }
    CARTS ||--o{ CART_MERGES : "source_cart_id"
    CARTS ||--o{ CART_MERGES : "target_cart_id"
    WISHLIST_ITEMS {
        uuid customer_id PK, FK
        uuid product_id PK, FK
    }
    CUSTOMERS ||--o{ WISHLIST_ITEMS : "customer_id"
    PRODUCTS ||--o{ WISHLIST_ITEMS : "product_id"
```

### 3.3 Catalog and media

```mermaid
erDiagram
    CATEGORIES {
        uuid id PK
        uuid parent_id FK
    }
    CATEGORIES |o--o{ CATEGORIES : "parent_id"
    COLLECTIONS {
        uuid id PK
    }
    PRODUCTS {
        uuid id PK
        uuid category_id FK
    }
    CATEGORIES ||--o{ PRODUCTS : "category_id"
    PRODUCT_COLLECTIONS {
        uuid product_id PK, FK
        uuid collection_id PK, FK
    }
    PRODUCTS ||--o{ PRODUCT_COLLECTIONS : "product_id"
    COLLECTIONS ||--o{ PRODUCT_COLLECTIONS : "collection_id"
    ATTRIBUTES {
        uuid id PK
    }
    ATTRIBUTE_VALUES {
        uuid id PK
        uuid attribute_id FK
    }
    ATTRIBUTES ||--o{ ATTRIBUTE_VALUES : "attribute_id"
    VARIANTS {
        uuid id PK
        uuid product_id FK
    }
    PRODUCTS ||--o{ VARIANTS : "product_id"
    VARIANT_ATTRIBUTE_VALUES {
        uuid variant_id PK, FK
        uuid attribute_id PK, FK
        uuid attribute_value_id FK
    }
    VARIANTS ||--o{ VARIANT_ATTRIBUTE_VALUES : "variant_id"
    ATTRIBUTES ||--o{ VARIANT_ATTRIBUTE_VALUES : "attribute_id"
    ATTRIBUTE_VALUES ||--o{ VARIANT_ATTRIBUTE_VALUES : "attribute_value_id"
    SIZE_GUIDES {
        uuid id PK
        uuid product_id FK
    }
    PRODUCTS ||--o{ SIZE_GUIDES : "product_id"
    MEDIA_ASSETS {
        uuid id PK
    }
    PRODUCT_MEDIA {
        uuid id PK
        uuid product_id FK
        uuid media_id FK
        uuid variant_id FK
    }
    PRODUCTS ||--o{ PRODUCT_MEDIA : "product_id"
    MEDIA_ASSETS ||--o{ PRODUCT_MEDIA : "media_id"
    VARIANTS |o--o{ PRODUCT_MEDIA : "variant_id"
```

### 3.4 Inventory

```mermaid
erDiagram
    STOCK_BALANCES {
        uuid variant_id PK, FK
    }
    VARIANTS ||--o| STOCK_BALANCES : "variant_id"
    STOCK_MOVEMENTS {
        uuid id PK
        uuid variant_id FK
        uuid actor_id FK
    }
    VARIANTS ||--o{ STOCK_MOVEMENTS : "variant_id"
    USERS |o--o{ STOCK_MOVEMENTS : "actor_id"
    RESERVATIONS {
        uuid id PK
        uuid variant_id FK
        uuid order_item_id FK
        uuid exchange_id FK
    }
    VARIANTS ||--o{ RESERVATIONS : "variant_id"
    ORDER_ITEMS |o--o{ RESERVATIONS : "order_item_id"
    EXCHANGES |o--o{ RESERVATIONS : "exchange_id"
    INVENTORY_DISPOSITIONS {
        uuid id PK
        uuid variant_id FK
        uuid inspected_by FK
    }
    VARIANTS ||--o{ INVENTORY_DISPOSITIONS : "variant_id"
    USERS |o--o{ INVENTORY_DISPOSITIONS : "inspected_by"
```

### 3.5 Orders

```mermaid
erDiagram
    ORDERS {
        uuid id PK
        uuid customer_id FK
    }
    CUSTOMERS |o--o{ ORDERS : "customer_id"
    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid variant_id FK
    }
    ORDERS ||--o{ ORDER_ITEMS : "order_id"
    VARIANTS ||--o{ ORDER_ITEMS : "variant_id"
    ORDER_ADDRESSES {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o| ORDER_ADDRESSES : "order_id"
    ORDER_STATUS_HISTORY {
        uuid id PK
        uuid order_id FK
        uuid actor_id FK
    }
    ORDERS ||--o{ ORDER_STATUS_HISTORY : "order_id"
    USERS |o--o{ ORDER_STATUS_HISTORY : "actor_id"
    GUEST_ORDER_GRANTS {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o{ GUEST_ORDER_GRANTS : "order_id"
```

### 3.6 Payments and finance

```mermaid
erDiagram
    PAYMENTS {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o{ PAYMENTS : "order_id"
    PAYMENT_ATTEMPTS {
        uuid id PK
        uuid payment_id FK
    }
    PAYMENTS ||--o{ PAYMENT_ATTEMPTS : "payment_id"
    FINANCIAL_TRANSACTIONS {
        uuid id PK
        uuid payment_id FK
        uuid attempt_id FK
    }
    PAYMENTS ||--o{ FINANCIAL_TRANSACTIONS : "payment_id"
    PAYMENT_ATTEMPTS |o--o{ FINANCIAL_TRANSACTIONS : "attempt_id"
    REFUND_OBLIGATIONS {
        uuid id PK
        uuid order_id FK
        uuid return_request_id FK
    }
    ORDERS ||--o{ REFUND_OBLIGATIONS : "order_id"
    RETURN_REQUESTS |o--o{ REFUND_OBLIGATIONS : "return_request_id"
    REFUNDS {
        uuid id PK
        uuid obligation_id FK
        uuid transaction_id FK
        uuid approved_by FK
    }
    REFUND_OBLIGATIONS ||--o{ REFUNDS : "obligation_id"
    FINANCIAL_TRANSACTIONS ||--o{ REFUNDS : "transaction_id"
    USERS |o--o{ REFUNDS : "approved_by"
    SETTLEMENTS {
        uuid id PK
    }
    SETTLEMENT_ALLOCATIONS {
        uuid id PK
        uuid settlement_id FK
        uuid transaction_id FK
    }
    SETTLEMENTS ||--o{ SETTLEMENT_ALLOCATIONS : "settlement_id"
    FINANCIAL_TRANSACTIONS ||--o{ SETTLEMENT_ALLOCATIONS : "transaction_id"
    RECONCILIATION_CASES {
        uuid id PK
        uuid assigned_to FK
    }
    USERS |o--o{ RECONCILIATION_CASES : "assigned_to"
```

### 3.7 Delivery and fulfillment

```mermaid
erDiagram
    DELIVERY_ZONES {
        uuid id PK
    }
    DELIVERY_ZONE_AREAS {
        uuid id PK
        uuid zone_id FK
    }
    DELIVERY_ZONES ||--o{ DELIVERY_ZONE_AREAS : "zone_id"
    SHIPMENTS {
        uuid id PK
        uuid order_id FK
        uuid exchange_id FK
    }
    ORDERS ||--o{ SHIPMENTS : "order_id"
    EXCHANGES |o--o{ SHIPMENTS : "exchange_id"
    SHIPMENT_ITEMS {
        uuid id PK
        uuid shipment_id FK
        uuid order_item_id FK
        uuid exchange_id FK
        uuid variant_id FK
    }
    SHIPMENTS ||--o{ SHIPMENT_ITEMS : "shipment_id"
    ORDER_ITEMS |o--o{ SHIPMENT_ITEMS : "order_item_id"
    EXCHANGES |o--o{ SHIPMENT_ITEMS : "exchange_id"
    VARIANTS ||--o{ SHIPMENT_ITEMS : "variant_id"
    SHIPMENT_ADDRESSES {
        uuid id PK
        uuid shipment_id FK
    }
    SHIPMENTS ||--o{ SHIPMENT_ADDRESSES : "shipment_id"
    TRACKING_EVENTS {
        uuid id PK
        uuid shipment_id FK
    }
    SHIPMENTS ||--o{ TRACKING_EVENTS : "shipment_id"
```

### 3.8 After-sales

```mermaid
erDiagram
    RETURN_REQUESTS {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o{ RETURN_REQUESTS : "order_id"
    RETURN_ITEMS {
        uuid id PK
        uuid return_request_id FK
        uuid order_item_id FK
    }
    RETURN_REQUESTS ||--o{ RETURN_ITEMS : "return_request_id"
    ORDER_ITEMS ||--o{ RETURN_ITEMS : "order_item_id"
    RETURN_EVIDENCE {
        uuid id PK
        uuid return_item_id FK
        uuid media_id FK
    }
    RETURN_ITEMS ||--o{ RETURN_EVIDENCE : "return_item_id"
    MEDIA_ASSETS ||--o{ RETURN_EVIDENCE : "media_id"
    RETURN_INSPECTIONS {
        uuid id PK
        uuid return_item_id FK
        uuid inspector_id FK
    }
    RETURN_ITEMS ||--o{ RETURN_INSPECTIONS : "return_item_id"
    USERS ||--o{ RETURN_INSPECTIONS : "inspector_id"
    EXCHANGES {
        uuid id PK
        uuid return_item_id FK
        uuid replacement_variant_id FK
    }
    RETURN_ITEMS ||--o{ EXCHANGES : "return_item_id"
    VARIANTS ||--o{ EXCHANGES : "replacement_variant_id"
```

### 3.9 Marketing and policy content

```mermaid
erDiagram
    COUPONS {
        uuid id PK
    }
    COUPON_USAGES {
        uuid id PK
        uuid coupon_id FK
        uuid order_id FK
        uuid customer_id FK
    }
    COUPONS ||--o{ COUPON_USAGES : "coupon_id"
    ORDERS ||--o{ COUPON_USAGES : "order_id"
    CUSTOMERS |o--o{ COUPON_USAGES : "customer_id"
    CAMPAIGNS {
        uuid id PK
    }
    BANNERS {
        uuid id PK
        uuid media_id FK
    }
    MEDIA_ASSETS ||--o{ BANNERS : "media_id"
    CONTENT_PAGES {
        uuid id PK
    }
    PRODUCT_REVIEWS {
        uuid id PK
        uuid customer_id FK
        uuid order_item_id FK
    }
    CUSTOMERS ||--o{ PRODUCT_REVIEWS : "customer_id"
    ORDER_ITEMS ||--o{ PRODUCT_REVIEWS : "order_item_id"
```

### 3.10 Platform persistence

```mermaid
erDiagram
    BUSINESS_SETTINGS {
        string key PK
        uuid updated_by FK
    }
    USERS ||--o{ BUSINESS_SETTINGS : "updated_by"
    AUDIT_LOGS {
        uuid id PK
        uuid actor_id FK
    }
    USERS |o--o{ AUDIT_LOGS : "actor_id"
    IDEMPOTENCY_RECORDS {
        uuid id PK
    }
    INTEGRATION_INBOX {
        uuid id PK
    }
    OUTBOX_EVENTS {
        uuid id PK
    }
    BACKGROUND_JOBS {
        uuid id PK
    }
    NOTIFICATIONS {
        uuid id PK
    }
```

### Cross-domain relationship constraints

| Path | Required semantic integrity / open physical representation |
| --- | --- |
| variants → products → categories | Valid publication and same-product option/attribute consistency; no hierarchy cycle |
| stock_balances / stock_movements / reservations → variants | Balance and active reservation quantities reconcile under same transaction |
| reservations → order_items XOR exchanges | Exactly one source; source variant matches reservation SKU |
| orders → order_items / order_addresses / payments | Immutable purchase facts; at least one item, guest customer nullable, payment cardinality OPEN |
| financial_transactions → payments / payment_attempts | Attempt and payment must agree; independently verified facts, manual identity OPEN |
| refunds → refund_obligations / financial_transactions | Same order/refundable scope; original transaction allocation/retry representation OPEN |
| settlements → settlement_allocations → financial_transactions | Verified settlement, no over-allocation; partial and correction design OPEN |
| shipments → orders / exchanges; shipment_items → order_items / variants | Type-specific source constraints and same-order checks; return-inbound source link OPEN |
| return_requests → return_items → original order_items | Lock original item; same order; quantity cap across active/resolved requests |
| exchanges → return_items / replacement variants | Same product, equal eligible value, inspection before reservation |
| media_assets → product_media / return_evidence | Public catalog vs private evidence; safe deletion only when unreferenced |
| role assignments → users / roles / permissions | Approved grants only; independent approval and current scope |
| inbox / outbox / jobs / notifications | Stable operation/event identity; physical event FK retention strategy OPEN |

### Dictionary reading guide

`N` = candidate NOT NULL; `Y` = nullable; `—` = no implicit default, application must supply required values. `PK`/`FK`
are proposed unless source expressly specifies them. All ordinary UUID references target the indicated table primary
key, ON UPDATE RESTRICT / ON DELETE RESTRICT as conservative candidate defaults; exceptions for ephemeral data require
reviewed migrations. Historical references must never cascade-delete transactional facts. Status/enum spelling, length
bounds, generated UUID strategy and most defaults are not frozen. DR-011 applies across the register: for operational
records without an explicit source creation instant, evaluate a candidate `created_at TIMESTAMPTZ NOT NULL` (database
clock default only for actual recording time), and `updated_at` or history for mutable records. Do not substitute
recording time for verified business occurrence. For association rows with independently accountable audit history,
choose whether a local timestamp is required; these additions remain DB-A03 migration decisions, not silent source
columns. Source columns marked S; extra design candidates marked P. All table-specific audit notes are carried into the
implementation gate. Sensitivity: catalog published fields public; customer and identity data confidential/restricted;
finance and audits restricted; infrastructure internal/restricted. Role grants only from AUT.

<a id="section-04-identity-and-access-control-data-dictionary"></a>

## 04. Identity and access control — Data Dictionary

Group A · 12 source tables. Requirements associations (domain level, not exhaustive RTM): FR-001–004, 008, 082–085;
DR-001, 011–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

### 4.1 `users`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6445. Principal columns: `id`, `email_normalized`, `password_hash`, `status`, `email_verified_at`.

**Owner (candidate):** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `email_normalized` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `password_hash` | TEXT | N | — | Restricted credential hash; Argon2id; never plaintext | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `email_verified_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** email_normalized.

**Integrity, lifecycle and implementation gate:** UUID PK; normalized email unique; password hash restricted; status and
verification; decide normalization and lifecycle timestamps, never store plaintext. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 4.2 `customers`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6446. Principal columns: `id`, `user_id`, `full_name`, `phone`.

**Owner (candidate):** Customers. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `user_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `full_name` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `phone` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |

**Uniqueness / indexing (source or candidate as specified in §14):** user_id.

**Integrity, lifecycle and implementation gate:** FK user_id → users; one profile per user candidate; guest order
remains possible without customer row; phone normalization and deletion/anonymization rules. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

### 4.3 `staff_profiles`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6447. Principal columns: `id`, `user_id`, `display_name`, `status`.

**Owner (candidate):** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `user_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `display_name` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** user_id.

**Integrity, lifecycle and implementation gate:** FK users; uniqueness of staff profile per user candidate; distinguish
staff and customer audiences; activation/revocation behavior. All changes use owning domain operations and applicable
shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17
and AUT.

### 4.4 `roles`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6448. Principal columns: `id`, `code`, `name`.

**Owner (candidate):** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |

**Uniqueness / indexing (source or candidate as specified in §14):** code.

**Integrity, lifecycle and implementation gate:** Unique code candidate; predefined seeds; no broad superadmin
assumption; restrict destructive changes. All changes use owning domain operations and applicable shared transaction in
§15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 4.5 `permissions`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6449. Principal columns: `id`, `code`, `description`.

**Owner (candidate):** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `description` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |

**Uniqueness / indexing (source or candidate as specified in §14):** code.

**Integrity, lifecycle and implementation gate:** Unique code candidate; resource/action semantics from AUT; seed only
approved grants. All changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion
of referenced business history. Retention and access are governed by §17 and AUT.

### 4.6 `user_roles`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6450. Principal columns: `user_id`, `role_id`, `granted_by`.

**Owner (candidate):** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** user_id, role_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `user_id` | UUID | N | — | PK; FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `role_id` | UUID | N | — | PK; FK → `roles`; Validate according to owning domain; exact format/length as needed at slice | S |
| `granted_by` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |

**Indexing convention for the data dictionary.** Each table has a primary key. Add indexes on foreign keys and filter
columns when query plans justify them. Table-specific constraints and §14 provide the exceptions.

**Integrity, lifecycle and implementation gate:** Composite PK (user_id, role_id) source; granted_by FK with historical
accountability; privilege approval link and lifecycle history not specified. All changes use owning domain operations
and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

### 4.7 `role_permissions`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6451. Principal columns: `role_id`, `permission_id`.

**Owner (candidate):** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** role_id, permission_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `role_id` | UUID | N | — | PK; FK → `roles`; Validate according to owning domain; exact format/length as needed at slice | S |
| `permission_id` | UUID | N | — | PK; FK → `permissions`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Composite pair uniqueness; FKs; candidate grants excluded; revocation
and historical audit. All changes use owning domain operations and applicable shared transaction in §15. No ordinary
deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 4.8 `sessions`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6452. Principal columns: `id`, `user_id`, `token_hash`, `audience`,
`expires_at`, `revoked_at`, `mfa_verified_at`.

**Owner (candidate):** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `user_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `token_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable | S |
| `audience` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `revoked_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `mfa_verified_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** token_hash.

**Integrity, lifecycle and implementation gate:** Unique token_hash; user FK; audience and expiry indexes; current
authorization on subsequent requests; rotation/revocation/MFA assurance details Doc12. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 4.9 `auth_tokens`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6453. Principal columns: `id`, `user_id`, `purpose`, `token_hash`, `expires_at`,
`consumed_at`.

**Owner (candidate):** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `user_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `purpose` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `token_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable | S |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `consumed_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** token_hash.

**Integrity, lifecycle and implementation gate:** Hashed purpose-scoped token; expiry and atomic one-time consume;
define uniqueness and cleanup; no plaintext. All changes use owning domain operations and applicable shared transaction
in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 4.10 `mfa_credentials`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6454. Principal columns: `id`, `user_id`, `encrypted_secret`, `verified_at`.

**Owner (candidate):** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `user_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `encrypted_secret` | TEXT | N | — | Restricted encrypted MFA secret; key handling Doc12 | S |
| `verified_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Integrity, lifecycle and implementation gate:** Encrypted secret; user association; verified_at; key rotation and
enrollment lifecycle Doc12; decide multiple credential policy. All changes use owning domain operations and applicable
shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17
and AUT.

### 4.11 `mfa_recovery_codes`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6455. Principal columns: `id`, `user_id`, `code_hash`, `consumed_at`.

**Owner (candidate):** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `user_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `code_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable | S |
| `consumed_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (user_id, code_hash).

**Integrity, lifecycle and implementation gate:** Hashed recovery codes; atomic one-time consumption; uniqueness scope
and revocation after reset. All changes use owning domain operations and applicable shared transaction in §15. No
ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 4.12 `privileged_approvals`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6456. Principal columns: `id`, `requested_by`, `approved_by`, `action`,
`target_id`, `status`.

**Owner (candidate):** Governance. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `requested_by` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `approved_by` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `action` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `target_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Requester ≠ approver when approved; nullable approver while pending;
target/action binding and one-time application; approver identity remains unresolved; no seed bypass. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

Approval requires distinct authorized requester/approver; target/action binding, expiry/consumption and bootstrap model
OPEN. Unapproved grants remain denied.

<a id="section-05-customer-and-shopping-data-dictionary"></a>

## 05. Customer and shopping — Data Dictionary

Group B · 6 source tables. Requirements associations (domain level, not exhaustive RTM): FR-005–006, 016–022, 086–087;
DR-001, 011, 013–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in
RTM.

### 5.1 `customer_addresses`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6464. Principal columns: `id`, `customer_id`, `district`, `area`,
`address_line`, `phone`.

**Owner (candidate):** Customers. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `customer_id` | UUID | N | — | FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `district` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `area` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `address_line` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `phone` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |

**Integrity, lifecycle and implementation gate:** Customer FK and ownership; contact and serviceability checks;
historical order address not a mutable FK dependency. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 5.2 `customer_notes`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6465. Principal columns: `id`, `customer_id`, `author_id`, `note`.

**Owner (candidate):** Customers. **Release:** S (FR-087). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `customer_id` | UUID | N | — | FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `author_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `note` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |

**Integrity, lifecycle and implementation gate:** Optional FR-087 scope per SRS; customer and author FKs, restricted
read/write; no arbitrary sensitive content in logs. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 5.3 `carts`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6466. Principal columns: `id`, `customer_id`, `guest_token_hash`, `status`,
`version`, `updated_at`.

**Owner (candidate):** Cart. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `customer_id` | UUID | Y | — | FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `guest_token_hash` | TEXT | Y | — | Hash/digest only; format, scope and rotation as applicable | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable | S |
| `updated_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** guest_token_hash (non-null); customer_id WHERE
registered and active.

**Integrity, lifecycle and implementation gate:** Owner XOR guest credential candidate; active registered cart partial
unique; hashed guest token unique; version and inactivity; converted state and idempotent merge. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

Active owner invariant candidate: exactly one registered customer or guest credential. Converted/expired lifecycle may
retain historical ownership metadata; review predicate, do not apply XOR blindly to every historical row.

### 5.4 `cart_items`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6467. Principal columns: `id`, `cart_id`, `variant_id`, `quantity`.

**Owner (candidate):** Cart. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `cart_id` | UUID | N | — | FK → `carts`; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (cart_id, variant_id).

**Integrity, lifecycle and implementation gate:** Unique cart/variant; positive quantity; prices and availability
revalidated; cart never reserves; no stock mutation. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 5.5 `cart_merges`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6468. Principal columns: `id`, `source_cart_id`, `target_cart_id`, `operation_id`.

**Owner (candidate):** Cart. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `source_cart_id` | UUID | N | — | FK → `carts`; Validate according to owning domain; exact format/length as needed at slice | S |
| `target_cart_id` | UUID | N | — | FK → `carts`; Validate according to owning domain; exact format/length as needed at slice | S |
| `operation_id` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |

**Uniqueness / indexing (source or candidate as specified in §14):** source_cart_id; operation_id.

**Integrity, lifecycle and implementation gate:** Source/target FKs, unique source conversion identity; operation_id
uniqueness; atomic preserve original carts on failure; prevent self-merge. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

### 5.6 `wishlist_items`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6469. Principal columns: `customer_id`, `product_id`.

**Owner (candidate):** Customers (candidate). **Release:** C (FR-016). **PK:** customer_id, product_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `customer_id` | UUID | N | — | PK; FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `product_id` | UUID | N | — | PK; FK → `products`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Optional; composite customer/product key candidate; FK deletion
behavior reviewed when implemented. All changes use owning domain operations and applicable shared transaction in §15.
No ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

<a id="section-06-catalog-and-media-data-dictionary"></a>

## 06. Catalog and media — Data Dictionary

Group C · 11 source tables. Requirements associations (domain level, not exhaustive RTM): FR-009–015, 065–073;
DR-001–003, 011, 013–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links
remain in RTM.

### 6.1 `categories`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6477. Principal columns: `id`, `parent_id`, `name`, `slug`, `status`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `parent_id` | UUID | Y | — | FK → `categories`; Validate according to owning domain; exact format/length as needed at slice | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** slug scope OPEN.

**Integrity, lifecycle and implementation gate:** Self-FK parent; prohibit cycles with serialized changes; slug scope
and hierarchy depth unresolved; no unsafe cascading product deletion. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

### 6.2 `collections`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6478. Principal columns: `id`, `name`, `slug`, `description`, `status`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `description` | TEXT | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** slug.

**Integrity, lifecycle and implementation gate:** Unique slug candidate; archival status; many-to-many assignment;
distinguish curated collections from category taxonomy. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 6.3 `products`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6479. Principal columns: `id`, `category_id`, `product_code`, `name`, `slug`,
`description`, `fabric`, `status`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `category_id` | UUID | N | — | FK → `categories`; Validate according to owning domain; exact format/length as needed at slice | S |
| `product_code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `description` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `fabric` | TEXT | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `created_at` | TIMESTAMPTZ | N | now() | Index source; DR-011 | P |

**Uniqueness / indexing (source or candidate as specified in §14):** product_code; slug.

**Integrity, lifecycle and implementation gate:** Unique product_code and slug; category FK; publication completeness
cross-row validation; archived historical references; no base price column required unless approved model justifies it.
All changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced
business history. Retention and access are governed by §17 and AUT.

### 6.4 `product_collections`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6480. Principal columns: `product_id`, `collection_id`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
product_id, collection_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `product_id` | UUID | N | — | PK; FK → `products`; Validate according to owning domain; exact format/length as needed at slice | S |
| `collection_id` | UUID | N | — | PK; FK → `collections`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Composite product/collection pair candidate; reverse lookup index
source; controlled association removal. All changes use owning domain operations and applicable shared transaction in
§15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 6.5 `attributes`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6481. Principal columns: `id`, `code`, `name`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |

**Uniqueness / indexing (source or candidate as specified in §14):** code.

**Integrity, lifecycle and implementation gate:** Code uniqueness candidate; define applicable attribute set; do not
hardcode universal size. All changes use owning domain operations and applicable shared transaction in §15. No ordinary
deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 6.6 `attribute_values`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6482. Principal columns: `id`, `attribute_id`, `value`, `display_order`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `attribute_id` | UUID | N | — | FK → `attributes`; Validate according to owning domain; exact format/length as needed at slice | S |
| `value` | TEXT | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN | S |
| `display_order` | INTEGER | N | — | Validate according to owning domain; exact format/length as needed at slice | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (attribute_id, value).

**Integrity, lifecycle and implementation gate:** Attribute FK; uniqueness and normalization per attribute;
deterministic display order; prevent cross-attribute mismatch. All changes use owning domain operations and applicable
shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17
and AUT.

### 6.7 `variants`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6483. Principal columns: `id`, `product_id`, `sku`, `option_key`,
`selling_price_minor`, `active`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `product_id` | UUID | N | — | FK → `products`; Validate according to owning domain; exact format/length as needed at slice | S |
| `sku` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `option_key` | TEXT | N | — | Canonical attribute combination; exact canonicalization to validate | S |
| `selling_price_minor` | BIGINT | N | — | CHECK > 0; exact minor units | S |
| `active` | BOOLEAN | N | — | Validate according to owning domain; exact format/length as needed at slice | S |

**Uniqueness / indexing (source or candidate as specified in §14):** sku; (product_id, option_key).

**Integrity, lifecycle and implementation gate:** Unique SKU and (product_id, option_key); positive minor-unit price;
normalized option_key stable; historical SKU reference and inactive behavior. All changes use owning domain operations
and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

### 6.8 `variant_attribute_values`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6484. Principal columns: `variant_id`, `attribute_id`, `attribute_value_id`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
variant_id, attribute_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `variant_id` | UUID | N | — | PK; FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `attribute_id` | UUID | N | — | PK; FK → `attributes`; Validate according to owning domain; exact format/length as needed at slice | S |
| `attribute_value_id` | UUID | N | — | FK → `attribute_values`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Ensure attribute_value belongs to attribute and one value per
attribute per variant; composite FK or transactional enforcement; option_key consistency. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 6.9 `size_guides`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6485. Principal columns: `id`, `product_id`, `measurement_unit`, `measurements`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `product_id` | UUID | N | — | FK → `products`; Validate according to owning domain; exact format/length as needed at slice | S |
| `measurement_unit` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `measurements` | JSONB | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN | S |

**Integrity, lifecycle and implementation gate:** Product FK; unit and structured measurement shape; validation and
applicable size guide publication; version strategy unresolved. All changes use owning domain operations and applicable
shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17
and AUT.

### 6.10 `media_assets`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6486. Principal columns: `id`, `object_key`, `mime_type`, `size_bytes`,
`visibility`, `status`.

**Owner (candidate):** Media. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `object_key` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `mime_type` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `size_bytes` | BIGINT | N | — | Nonnegative; additional cross-column guards where applicable | S |
| `visibility` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** object_key.

**Integrity, lifecycle and implementation gate:** Unique generated object key candidate; metadata only,
visibility/status guards; private evidence never public; cleanup tracks attachment and external object state. All
changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced
business history. Retention and access are governed by §17 and AUT.

### 6.11 `product_media`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6487. Principal columns: `id`, `product_id`, `media_id`, `variant_id`,
`alt_text`, `position`.

**Owner (candidate):** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `product_id` | UUID | N | — | FK → `products`; Validate according to owning domain; exact format/length as needed at slice | S |
| `media_id` | UUID | N | — | FK → `media_assets`; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | Y | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `alt_text` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `position` | INTEGER | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `is_primary` | BOOLEAN | N | false | Candidate primary representation; selection policy OPEN | P |

**Integrity, lifecycle and implementation gate:** Product/media/optional variant FKs; variant must belong to product;
primary image representation absent; source position and alt text; exact primary uniqueness candidate. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

<a id="section-07-inventory-data-dictionary"></a>

## 07. Inventory — Data Dictionary

Group D · 4 source tables. Requirements associations (domain level, not exhaustive RTM): FR-028, 074–081; DR-002, 004,
011–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

### 7.1 `stock_balances`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6497. Principal columns: `variant_id`, `on_hand`, `reserved`,
`average_cost_minor`, `version`.

**Owner (candidate):** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** variant_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `variant_id` | UUID | N | — | PK; FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `on_hand` | INTEGER | N | 0 (source) | Nonnegative; additional cross-column guards where applicable | S |
| `reserved` | INTEGER | N | 0 (source) | Nonnegative; additional cross-column guards where applicable | S |
| `average_cost_minor` | BIGINT | N | 0 (source) | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `version` | INTEGER | N | 0 (source) | Nonnegative; additional cross-column guards where applicable | S |

**Integrity, lifecycle and implementation gate:** Variant PK/FK; exact source CHECKs; derived availability; moving
average cost and version; no independent mutable available field. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

Source-backed physical definition: see §14 exact DDL. `available` is derived, never a separately mutable field.

### 7.2 `stock_movements`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6498. Principal columns: `id`, `variant_id`, `type`, `on_hand_delta`,
`reserved_delta`, `cost_minor`, `operation_id`, `actor_id`, `reason`.

**Owner (candidate):** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `on_hand_delta` | INTEGER | N | — | Signed movement delta; reconcile with balance | S |
| `reserved_delta` | INTEGER | N | — | Signed movement delta; reconcile with balance | S |
| `cost_minor` | BIGINT | Y | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `operation_id` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `actor_id` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `reason` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `created_at` | TIMESTAMPTZ | N | now() | Index source; movement record time | P |

**Integrity, lifecycle and implementation gate:** Signed deltas (exception to nonnegative amounts/quantities); operation
identity uniqueness must support multiple lines; actor/service attribution, created_at missing; reconcile active
reservations. All changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of
referenced business history. Retention and access are governed by §17 and AUT.

`operation_id` is a candidate opaque TEXT identity; uniqueness of operation plus effect/line must allow multiple
legitimate movement rows. DB-A11 remains open.

### 7.3 `reservations`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6499. Principal columns: `id`, `variant_id`, `order_item_id`, `exchange_id`,
`quantity`, `status`, `expires_at`.

**Owner (candidate):** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_item_id` | UUID | Y | — | FK → `order_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `exchange_id` | UUID | Y | — | FK → `exchanges`; Validate according to owning domain; exact format/length as needed at slice | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `expires_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Integrity, lifecycle and implementation gate:** Exactly one order_item or exchange source; positive quantity and
variant consistency; state guarded consume/release once; expiry only when safe; active totals reconcile. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

CHECK exactly one of `order_item_id` / `exchange_id` non-null; source variant consistency requires composite FK or
transactional guard. Confirmed allocation is not subject to initial payment expiry.

### 7.4 `inventory_dispositions`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6500. Principal columns: `id`, `variant_id`, `source_reference`, `quantity`,
`disposition`, `inspected_by`.

**Owner (candidate):** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `source_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |
| `disposition` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `inspected_by` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Trace inspection/RTO source; quarantine/damaged not sellable;
polymorphic reference referential gap; prevent duplicate restoration; disposition quantity checks. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

<a id="section-08-orders-data-dictionary"></a>

## 08. Orders — Data Dictionary

Group E · 5 source tables. Requirements associations (domain level, not exhaustive RTM): FR-023–030, 040–048; DR-001,
005, 010–015. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

### 8.1 `orders`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6510. Principal columns: `id`, `order_number`, `customer_id`, `email`, `phone`,
`status`, `payment_method`, `subtotal_minor`, `discount_minor`, `shipping_minor`, `total_minor`, `currency`, `version`.

**Owner (candidate):** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_number` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `customer_id` | UUID | Y | — | FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `email` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `phone` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `payment_method` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `subtotal_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `discount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `shipping_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `total_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `currency` | TEXT | N | — | BDT; check against approved currency constraint | S |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable | S |
| `created_at` | TIMESTAMPTZ | N | now() | Index source; immutable placement time | P |
| `confirmed_at` | TIMESTAMPTZ | Y | — | Candidate recognition fact; may derive from history | P |
| `delivered_at` | TIMESTAMPTZ | Y | — | Candidate recognition fact; may derive from verified delivery history | P |

**Uniqueness / indexing (source or candidate as specified in §14):** order_number.

**Integrity, lifecycle and implementation gate:** Unique order_number; nullable customer for guest; authoritative
immutable totals/address/items; version/state guard; created_at missing despite index; one-way terminal states. All
changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced
business history. Retention and access are governed by §17 and AUT.

### 8.2 `order_items`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6511. Principal columns: `id`, `order_id`, `variant_id`,
`product_name_snapshot`, `sku_snapshot`, `attributes_snapshot`, `quantity`, `unit_price_minor`, `discount_minor`,
`cost_snapshot_minor`.

**Owner (candidate):** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `product_name_snapshot` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `sku_snapshot` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `attributes_snapshot` | JSONB | N | — | Immutable validated snapshot; governed anonymization exception | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |
| `unit_price_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `discount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `cost_snapshot_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |

**Integrity, lifecycle and implementation gate:** FK order and variant; positive quantity; original
name/SKU/attribute/price/discount/cost snapshots; deterministic per-unit remainder mapping not specified. All changes
use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business
history. Retention and access are governed by §17 and AUT.

Unit price is per unit; line discount is allocated at line level. Exact cost snapshot unit/line semantics and
deterministic partial-quantity residual must be selected before financial migration.

### 8.3 `order_addresses`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6512. Principal columns: `id`, `order_id`, `recipient`, `district`, `area`,
`address_line`, `phone`.

**Owner (candidate):** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `recipient` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `district` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `area` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `address_line` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `phone` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |

**Uniqueness / indexing (source or candidate as specified in §14):** order_id.

**Integrity, lifecycle and implementation gate:** Order FK; snapshot immutable except governed anonymization; one
address per order candidate; distinguish shipping address from customer profile. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 8.4 `order_status_history`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6513. Principal columns: `id`, `order_id`, `from_status`, `to_status`,
`actor_id`, `reason`, `occurred_at`.

**Owner (candidate):** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `from_status` | TEXT | Y | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `to_status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `actor_id` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `reason` | TEXT | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Integrity, lifecycle and implementation gate:** Append-only history; actor or system provenance; occurred_at; initial
event representation and reason; no overwrite. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 8.5 `guest_order_grants`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6514. Principal columns: `id`, `order_id`, `token_hash`, `expires_at`,
`consumed_at`, `revoked_at`.

**Owner (candidate):** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `token_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable | S |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `consumed_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `revoked_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** token_hash.

**Integrity, lifecycle and implementation gate:** Order-specific hashed token; expiry/revoke/consume; source grant vs
verified session lifecycle needs design; no guessed order access. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

<a id="section-09-payments-and-finance-data-dictionary"></a>

## 09. Payments and finance — Data Dictionary

Group F · 8 source tables. Requirements associations (domain level, not exhaustive RTM): FR-031–039, 044, 063, 095–097;
DR-001, 006–007, 010–015. Table-specific enforcement and mutation contracts follow; full requirement-to-test links
remain in RTM.

### 9.1 `payments`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6524. Principal columns: `id`, `order_id`, `method`, `expected_amount_minor`, `currency`.

**Owner (candidate):** Payments. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `method` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `expected_amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `currency` | TEXT | N | — | BDT; check against approved currency constraint | S |

**Integrity, lifecycle and implementation gate:** Order FK; expected amount/currency/method; cardinality and overall
position derived vs stored unresolved; multiple genuine attempts/transactions not overwritten. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

Overall payment position may derive from verified facts or be a guarded projection. Do not silently introduce a mutable
combined order/payment state.

### 9.2 `payment_attempts`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6525. Principal columns: `id`, `payment_id`, `provider`, `merchant_reference`,
`provider_reference`, `status`, `expires_at`.

**Owner (candidate):** Payments. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `payment_id` | UUID | N | — | FK → `payments`; Validate according to owning domain; exact format/length as needed at slice | S |
| `provider` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `merchant_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `provider_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `unresolved_since` | TIMESTAMPTZ | Y | — | Candidate escalation anchor; confirm semantics | P |
| `created_at` | TIMESTAMPTZ | N | now() | Attempt creation, not provider occurrence | P |

**Uniqueness / indexing (source or candidate as specified in §14):** merchant_reference.

**Integrity, lifecycle and implementation gate:** Payment FK; unique merchant reference; provider scope; state and
expiry; unresolved timer anchor, request amount and currency snapshot design; late success preserved. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

### 9.3 `financial_transactions`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6526. Principal columns: `id`, `payment_id`, `attempt_id`, `provider`,
`external_reference`, `type`, `amount_minor`, `currency`, `occurred_at`.

**Owner (candidate):** Payments. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `payment_id` | UUID | N | — | FK → `payments`; Validate according to owning domain; exact format/length as needed at slice | S |
| `attempt_id` | UUID | Y | — | FK → `payment_attempts`; Validate according to owning domain; exact format/length as needed at slice | S |
| `provider` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `external_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `currency` | TEXT | N | — | BDT; check against approved currency constraint | S |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** provider-scoped verified identity (NULL/manual
representation OPEN).

**Integrity, lifecycle and implementation gate:** Verified provider/transaction identity unique with null/manual case
handled; types, amounts and source links; attempt/payment consistency; append-only corrections; no false uniqueness
merging genuine excess. All changes use owning domain operations and applicable shared transaction in §15. No ordinary
deletion of referenced business history. Retention and access are governed by §17 and AUT.

`external_reference` candidate nullable only for operations whose stable manual identity is separately enforced; plain
UNIQUE with nullable provider reference is insufficient. DB-A20 blocks financial mutation until dedup identity is
specified.

### 9.4 `refund_obligations`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6527. Principal columns: `id`, `order_id`, `return_request_id`, `amount_minor`,
`reason`, `status`.

**Owner (candidate):** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `return_request_id` | UUID | Y | — | FK → `return_requests`; Validate according to owning domain; exact format/length as needed at slice | S |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `reason` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Order and optional return_request references; cancellation/excess
obligations not necessarily returns; original transaction allocation and eligibility commitment scope unresolved; status
separate from execution. All changes use owning domain operations and applicable shared transaction in §15. No ordinary
deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 9.5 `refunds`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6528. Principal columns: `id`, `obligation_id`, `transaction_id`,
`refund_reference`, `amount_minor`, `status`, `provider_reference`, `approved_by`.

**Owner (candidate):** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `obligation_id` | UUID | N | — | FK → `refund_obligations`; Validate according to owning domain; exact format/length as needed at slice | S |
| `transaction_id` | UUID | N | — | FK → `financial_transactions`; Validate according to owning domain; exact format/length as needed at slice | S |
| `refund_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `provider_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `approved_by` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |

**Uniqueness / indexing (source or candidate as specified in §14):** refund_reference.

**Integrity, lifecycle and implementation gate:** Obligation and original transaction FK; refund_reference unique;
committed amounts serialized against verified funds and item eligibility; retry representation, approved actor/time and
external reference unresolved. All changes use owning domain operations and applicable shared transaction in §15. No
ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

Do not double-count a committed obligation and its execution attempts; committed pending and successful funds are
aggregated under original payment scope. Exact linkage/retry representation remains DB-A21.

### 9.6 `settlements`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6529. Principal columns: `id`, `provider`, `external_reference`, `received_at`,
`amount_minor`.

**Owner (candidate):** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `provider` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `external_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `received_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (provider, external_reference) when identity is verified.

**Integrity, lifecycle and implementation gate:** Provider-scoped settlement reference and receipt timestamp; actual vs
pending representation unresolved; no inference from delivery; corrections preserve original fact. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

Receipt facts are not a complete settlement lifecycle enum. Verified allocation and unresolved case are independent records.

### 9.7 `settlement_allocations`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6530. Principal columns: `id`, `settlement_id`, `transaction_id`, `gross_minor`,
`fee_minor`, `net_minor`.

**Owner (candidate):** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `settlement_id` | UUID | N | — | FK → `settlements`; Validate according to owning domain; exact format/length as needed at slice | S |
| `transaction_id` | UUID | N | — | FK → `financial_transactions`; Validate according to owning domain; exact format/length as needed at slice | S |
| `gross_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `fee_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `net_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |

**Integrity, lifecycle and implementation gate:** Link settlement to transaction; gross/fee/net reconciliation;
uniqueness and partial allocation limits under lock; reversal and mismatch model unresolved. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

### 9.8 `reconciliation_cases`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6531. Principal columns: `id`, `entity_type`, `entity_id`, `reason`, `status`, `assigned_to`.

**Owner (candidate):** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `entity_type` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `entity_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK | S |
| `reason` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `assigned_to` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Polymorphic entity reference needs scoped existence/type guard;
assignee permission not granted here; exception reason/status and resolution history; duplicate case policy. All changes
use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business
history. Retention and access are governed by §17 and AUT.

<a id="section-10-delivery-and-fulfillment-data-dictionary"></a>

## 10. Delivery and fulfillment — Data Dictionary

Group G · 6 source tables. Requirements associations (domain level, not exhaustive RTM): FR-049–054; DR-008, 011–014.
Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

### 10.1 `delivery_zones`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6541. Principal columns: `id`, `name`, `charge_minor`, `active`,
`estimated_min_days`, `estimated_max_days`.

**Owner (candidate):** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `charge_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `active` | BOOLEAN | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `estimated_min_days` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable | S |
| `estimated_max_days` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable | S |

**Integrity, lifecycle and implementation gate:** Nonnegative charge and min/max target checks; config authority per
BRP; serviceability boundaries/calendar outstanding. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 10.2 `delivery_zone_areas`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6542. Principal columns: `id`, `zone_id`, `district`, `area`, `serviceable`.

**Owner (candidate):** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `zone_id` | UUID | N | — | FK → `delivery_zones`; Validate according to owning domain; exact format/length as needed at slice | S |
| `district` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `area` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `serviceable` | BOOLEAN | N | — | Validate according to owning domain; exact format/length as needed at slice | S |

**Uniqueness / indexing (source or candidate as specified in §14):** normalized serviceable area mapping OPEN.

**Integrity, lifecycle and implementation gate:** Zone FK; area/district normalization and unique serviceable mapping
candidate; no guessed geography. All changes use owning domain operations and applicable shared transaction in §15. No
ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 10.3 `shipments`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6543. Principal columns: `id`, `order_id`, `exchange_id`, `type`, `provider`,
`consignment_reference`, `status`.

**Owner (candidate):** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `exchange_id` | UUID | Y | — | FK → `exchanges`; Validate according to owning domain; exact format/length as needed at slice | S |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `provider` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `consignment_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `operation_id` | TEXT | N | — | Candidate stable booking identity; scope OPEN | P |

**Uniqueness / indexing (source or candidate as specified in §14):** order_id WHERE ORIGINAL_OUTBOUND and not CANCELLED;
provider-scoped consignment reference when assigned (candidate).

**Integrity, lifecycle and implementation gate:** Order/optional exchange FK and type; source partial primary
uniqueness; stable booking operation reference absent; no second physical handover; provider consignment uniqueness
scope. All changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of
referenced business history. Retention and access are governed by §17 and AUT.

### 10.4 `shipment_items`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6544. Principal columns: `id`, `shipment_id`, `order_item_id`, `exchange_id`,
`variant_id`, `quantity`.

**Owner (candidate):** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `shipment_id` | UUID | N | — | FK → `shipments`; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_item_id` | UUID | Y | — | FK → `order_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `exchange_id` | UUID | Y | — | FK → `exchanges`; Validate according to owning domain; exact format/length as needed at slice | S |
| `variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |

**Integrity, lifecycle and implementation gate:** Shipment/variant/source refs; positive quantity; same-order/exchange
consistency and type-specific source relationship; no duplicate consumption; return item link gap. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

Return-inbound line association has no source column; do not dispatch or receive based on an inferred source. Resolve
DB-A25 before affected migration.

### 10.5 `shipment_addresses`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6545. Principal columns: `id`, `shipment_id`, `address_snapshot`.

**Owner (candidate):** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `shipment_id` | UUID | N | — | FK → `shipments`; Validate according to owning domain; exact format/length as needed at slice | S |
| `address_snapshot` | JSONB | N | — | Personal/restricted where applicable; scoped access and redaction | S |

**Integrity, lifecycle and implementation gate:** Shipment FK, immutable structured address snapshot; one per relevant
shipment candidate; private data handling. All changes use owning domain operations and applicable shared transaction in
§15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 10.6 `tracking_events`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6546. Principal columns: `id`, `shipment_id`, `provider_event_id`, `event_type`,
`occurred_at`, `received_at`.

**Owner (candidate):** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `shipment_id` | UUID | N | — | FK → `shipments`; Validate according to owning domain; exact format/length as needed at slice | S |
| `provider_event_id` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `event_type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `received_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** provider/manual event identity OPEN.

**Integrity, lifecycle and implementation gate:** Shipment FK, provider event dedup scope and manual evidence;
occurred_at vs received_at; stale events do not regress current state. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

<a id="section-11-after-sales-data-dictionary"></a>

## 11. After-sales — Data Dictionary

Group H · 5 source tables. Requirements associations (domain level, not exhaustive RTM): FR-056–064; DR-009–013.
Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

### 11.1 `return_requests`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6554. Principal columns: `id`, `order_id`, `type`, `reason`, `status`, `requested_at`.

**Owner (candidate):** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `reason` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `requested_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Integrity, lifecycle and implementation gate:** Order FK, request timestamp, type/reason/status; seven elapsed days
and exception authority; close only obligations resolved. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 11.2 `return_items`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6555. Principal columns: `id`, `return_request_id`, `order_item_id`, `quantity`,
`resolution`.

**Owner (candidate):** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `return_request_id` | UUID | N | — | FK → `return_requests`; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_item_id` | UUID | N | — | FK → `order_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |
| `resolution` | TEXT | Y | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Return request and original order_item FK; positive quantity;
same-order check; lock original item for overlapping active/resolved eligibility. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 11.3 `return_evidence`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6556. Principal columns: `id`, `return_item_id`, `media_id`.

**Owner (candidate):** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `return_item_id` | UUID | N | — | FK → `return_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `media_id` | UUID | N | — | FK → `media_assets`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Return item/media FKs; private object only; retention after closure;
authorization before signed URL. All changes use owning domain operations and applicable shared transaction in §15. No
ordinary deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 11.4 `return_inspections`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6557. Principal columns: `id`, `return_item_id`, `sellable_quantity`,
`damaged_quantity`, `rejected_quantity`, `inspector_id`, `notes`.

**Owner (candidate):** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `return_item_id` | UUID | N | — | FK → `return_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `sellable_quantity` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable | S |
| `damaged_quantity` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable | S |
| `rejected_quantity` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable | S |
| `inspector_id` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `notes` | TEXT | Y | — | Personal/restricted where applicable; scoped access and redaction | S |

**Integrity, lifecycle and implementation gate:** Quantities nonnegative; reconcile inspected vs actually received
quantity; no duplicate restock; decision and disposition history; partial/multiple inspections cardinality open. All
changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced
business history. Retention and access are governed by §17 and AUT.

### 11.5 `exchanges`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6558. Principal columns: `id`, `return_item_id`, `replacement_variant_id`,
`quantity`, `status`.

**Owner (candidate):** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `return_item_id` | UUID | N | — | FK → `return_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `replacement_variant_id` | UUID | N | — | FK → `variants`; Validate according to owning domain; exact format/length as needed at slice | S |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Original return item and replacement variant FK; positive quantity;
same product/equal original eligible value; allocate after inspection; link reservation and replacement shipment. All
changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced
business history. Retention and access are governed by §17 and AUT.

<a id="section-12-marketing-and-policy-content-data-dictionary"></a>

## 12. Marketing and policy content — Data Dictionary

Group I · 6 source tables. Requirements associations (domain level, not exhaustive RTM): FR-026, 090–094, 100; DR-003,
010–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

### 12.1 `coupons`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6566. Principal columns: `id`, `code`, `discount_type`, `value`,
`min_subtotal_minor`, `max_discount_minor`, `starts_at`, `ends_at`, `usage_limit`.

**Owner (candidate):** Promotions. **Release:** S (FR-090–091). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `discount_type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `value` | BIGINT (candidate; type-specific units OPEN) | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN | S |
| `min_subtotal_minor` | BIGINT | Y | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `max_discount_minor` | BIGINT | Y | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed | S |
| `starts_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `ends_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `usage_limit` | INTEGER | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `active` | BOOLEAN | N | — | Candidate enabled flag; only enhancement | P |

**Uniqueness / indexing (source or candidate as specified in §14):** normalized code.

**Integrity, lifecycle and implementation gate:** Enhancement S; type-specific value units, normalized code, valid
dates/limits; enabled state not in source columns; usage locking and eligibility details. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 12.2 `coupon_usages`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6567. Principal columns: `id`, `coupon_id`, `order_id`, `customer_id`, `status`.

**Owner (candidate):** Promotions. **Release:** S (FR-091). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `coupon_id` | UUID | N | — | FK → `coupons`; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_id` | UUID | N | — | FK → `orders`; Validate according to owning domain; exact format/length as needed at slice | S |
| `customer_id` | UUID | Y | — | FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** order_id (candidate; release semantics OPEN).

**Integrity, lifecycle and implementation gate:** Enhancement S; claim with checkout; guest customer null handling and
per-order uniqueness; usage release/cancellation semantics need approval if unspecified. All changes use owning domain
operations and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and
access are governed by §17 and AUT.

### 12.3 `campaigns`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6568. Principal columns: `id`, `name`, `starts_at`, `ends_at`, `status`.

**Owner (candidate):** Promotions. **Release:** S (FR-092). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `starts_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `ends_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Enhancement S; lifecycle and validity; association to
collections/products missing, design when in scope. All changes use owning domain operations and applicable shared
transaction in §15. No ordinary deletion of referenced business history. Retention and access are governed by §17 and
AUT.

### 12.4 `banners`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6569. Principal columns: `id`, `media_id`, `title`, `target_url`, `position`, `status`.

**Owner (candidate):** Content. **Release:** S (FR-093). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `media_id` | UUID | N | — | FK → `media_assets`; Validate according to owning domain; exact format/length as needed at slice | S |
| `title` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `target_url` | TEXT | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `position` | INTEGER | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Enhancement S; media and target validation; stable position; separate
from mandatory policies. All changes use owning domain operations and applicable shared transaction in §15. No ordinary
deletion of referenced business history. Retention and access are governed by §17 and AUT.

### 12.5 `content_pages`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6570. Principal columns: `id`, `slug`, `title`, `content`, `status`, `version`.

**Owner (candidate):** Content. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `title` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `content` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable | S |

**Uniqueness / indexing (source or candidate as specified in §14):** slug (publication version representation OPEN).

**Integrity, lifecycle and implementation gate:** MVP policy publication; slug and version; draft/published history and
audit/editor references incomplete; optional homepage CMS not required. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

Mandatory policy display and authorized management are independent of optional CMS. The unresolved permission candidate
is not granted by this table.

### 12.6 `product_reviews`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6571. Principal columns: `id`, `customer_id`, `order_item_id`, `rating`,
`comment`, `status`.

**Owner (candidate):** Catalog (candidate). **Release:** C (FR-100). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `customer_id` | UUID | N | — | FK → `customers`; Validate according to owning domain; exact format/length as needed at slice | S |
| `order_item_id` | UUID | N | — | FK → `order_items`; Validate according to owning domain; exact format/length as needed at slice | S |
| `rating` | INTEGER | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `comment` | TEXT | Y | — | Personal/restricted where applicable; scoped access and redaction | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Integrity, lifecycle and implementation gate:** Optional C; verified original purchased item and author association;
rating bounds/moderation and uniqueness to be designed when scheduled. All changes use owning domain operations and
applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

<a id="section-13-platform-persistence-data-dictionary"></a>

## 13. Platform persistence — Data Dictionary

Group J · 7 source tables. Requirements associations (domain level, not exhaustive RTM): FR-030, 055, 088–089, 099;
applicable NFRs; DR-011–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links
remain in RTM.

### 13.1 `business_settings`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6579. Principal columns: `key`, `value`, `version`, `updated_by`.

**Owner (candidate):** Governance. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** key.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `key` | TEXT | N | — | PK; Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `value` | JSONB | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN | S |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable | S |
| `updated_by` | UUID | N | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |

**Integrity, lifecycle and implementation gate:** Key PK candidate; typed per-key validation and authorization;
optimistic version/audit; approved defaults only; history retained as needed. All changes use owning domain operations
and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

Only approved policy defaults from BRP; no assumption that every timing parameter is editable.

### 13.2 `audit_logs`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6580. Principal columns: `id`, `actor_id`, `action`, `resource_type`,
`resource_id`, `reason`, `request_id`, `occurred_at`.

**Owner (candidate):** Governance. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `actor_id` | UUID | Y | — | FK → `users`; Validate according to owning domain; exact format/length as needed at slice | S |
| `action` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `resource_type` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `resource_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK | S |
| `reason` | TEXT | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `request_id` | TEXT | Y | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Integrity, lifecycle and implementation gate:** Append-only ordinary API behavior; actor/system attribution and scoped
resource reference; redact secrets; retention and access; no application admin delete route. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

### 13.3 `idempotency_records`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6581. Principal columns: `id`, `principal_scope`, `operation`, `key`,
`request_hash`, `resource_id`, `result_status`.

**Owner (candidate):** Governance / coordinating operation (candidate). **Release:** MVP when required by affected slice
(not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `principal_scope` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `operation` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `key` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN | S |
| `request_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable | S |
| `resource_id` | UUID | Y | — | Polymorphic reference; typed existence and scope guard; not ordinary FK | S |
| `result_status` | TEXT | Y | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (principal_scope, operation, key).

**Integrity, lifecycle and implementation gate:** Unique (principal_scope, operation, key); canonical request hash,
atomic outcome, replay vs conflict; in-flight behavior/TTL and resource result shape unresolved. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

### 13.4 `integration_inbox`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6582. Principal columns: `id`, `provider`, `event_key`, `payload`, `status`, `received_at`.

**Owner (candidate):** Jobs / relevant provider module (candidate). **Release:** MVP when required by affected slice
(not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `provider` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `event_key` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `payload` | JSONB | N | — | Versioned/minimized structured payload; no unnecessary secrets/PII | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `received_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (provider, event_key).

**Integrity, lifecycle and implementation gate:** Unique provider/event identity; verified source vs receipt
distinction, dedup conflict and processing status; minimize/redact payload; durable receipt before processing. All
changes use owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced
business history. Retention and access are governed by §17 and AUT.

### 13.5 `outbox_events`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6583. Principal columns: `id`, `event_type`, `aggregate_id`, `payload`,
`created_at`, `published_at`.

**Owner (candidate):** Jobs / emitting module (candidate). **Release:** MVP when required by affected slice (not
necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `event_type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `aggregate_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK | S |
| `payload` | JSONB | N | — | Versioned/minimized structured payload; no unnecessary secrets/PII | S |
| `created_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `published_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |

**Integrity, lifecycle and implementation gate:** Atomic with business writes; dispatcher creates dedup jobs and marks
published in same transaction; payload version/event identity and dispatch lag index candidates. All changes use owning
domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

### 13.6 `background_jobs`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6584. Principal columns: `id`, `type`, `deduplication_key`, `payload`, `status`,
`run_at`, `attempts`, `lease_until`.

**Owner (candidate):** Jobs. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `deduplication_key` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format | S |
| `payload` | JSONB | N | — | Versioned/minimized structured payload; no unnecessary secrets/PII | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `run_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `attempts` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable | S |
| `lease_until` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation | S |
| `lease_token` | UUID | Y | — | Candidate fencing token; renew/complete with matching lease | P |

**Uniqueness / indexing (source or candidate as specified in §14):** deduplication_key scope OPEN.

**Integrity, lifecycle and implementation gate:** Deduplication key, run_at, status, attempts, lease_until; missing
lease_token/fencing, bounded retry and next execution fields; SKIP LOCKED claim and guarded completion. All changes use
owning domain operations and applicable shared transaction in §15. No ordinary deletion of referenced business history.
Retention and access are governed by §17 and AUT.

Lease token candidate is not a chosen retry contract. Completion/renewal must compare current lease identity and state;
expired worker cannot overwrite successor.

### 13.7 `notifications`

**Source:** Phase 05 §5.17, `SHAAJ.md` L6585. Principal columns: `id`, `recipient_reference`, `event_id`, `channel`,
`template`, `status`.

**Owner (candidate):** Notifications. **Release:** MVP when required by affected slice (not necessarily iteration 1).
**PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning | Basis |
| --- | --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Validate according to owning domain; exact format/length as needed at slice | S |
| `recipient_reference` | TEXT | N | — | Personal/restricted where applicable; scoped access and redaction | S |
| `event_id` | UUID | N | — | Logical event identity; FK to retained outbox event is candidate only; retention dependency OPEN | S |
| `channel` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |
| `template` | TEXT | N | — | Validate according to owning domain; exact format/length as needed at slice | S |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern | S |

**Uniqueness / indexing (source or candidate as specified in §14):** (event_id, recipient_reference, template).

**Integrity, lifecycle and implementation gate:** Business event+recipient+template dedup source; delivery attempt/error
history and privacy; no notification failure invalidates committed purchase. All changes use owning domain operations
and applicable shared transaction in §15. No ordinary deletion of referenced business history. Retention and access are
governed by §17 and AUT.

<a id="section-14-constraints-indexes-and-normalization"></a>

## 14. Constraints, Indexes and Normalization

### 14.1 Original SQL sketches (not executed)

These exact examples are Phase 05 design sketches. SQL-only constraints must be tracked in migration tests; do not
assume ORM model declaration alone implements them. The shipment predicate includes all non-cancelled original outbound
shipments, including terminal delivered/RTO history. It must not allow a second physical dispatch. Do not loosen it to
merely active shipment without explicit review.

### **Inventory constraints**

```text
CREATE TABLE stock_balances (
    variant_id UUID PRIMARY KEY
        REFERENCES variants(id) ON DELETE RESTRICT,

    on_hand INTEGER NOT NULL DEFAULT 0,
    reserved INTEGER NOT NULL DEFAULT 0,
    average_cost_minor BIGINT NOT NULL DEFAULT 0,
    version INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT valid_stock_balance CHECK (
        on_hand >= 0
        AND reserved >= 0
        AND reserved <= on_hand
    ),

    CONSTRAINT valid_average_cost
        CHECK (average_cost_minor >= 0)
);
```

### **Unique business identifiers**

```text
ALTER TABLE variants
ADD CONSTRAINT unique_variant_sku UNIQUE (sku);

ALTER TABLE variants
ADD CONSTRAINT unique_variant_combination
UNIQUE (product_id, option_key);

ALTER TABLE orders
ADD CONSTRAINT unique_order_number
UNIQUE (order_number);

ALTER TABLE cart_items
ADD CONSTRAINT unique_cart_variant
UNIQUE (cart_id, variant_id);
```

### **Primary shipment constraint**

```text
CREATE UNIQUE INDEX one_primary_shipment
ON shipments (order_id)
WHERE type = 'ORIGINAL_OUTBOUND'
  AND status <> 'CANCELLED';
```

### 14.2 Original additional integrity rules

| Constraint | Enforcement |
| ------------------------------------------------- | ------------------------------------------------ |
| Product and variant price positive | CHECK |
| Order item quantity positive | CHECK |
| Monetary amounts non-negative | CHECK |
| Unique payment provider transaction | Composite UNIQUE |
| Unique processed integration event | Composite UNIQUE |
| One active registered cart | Partial unique index |
| Reservation references exactly one source line | CHECK and foreign keys |
| User-role assignment unique | Composite primary key |
| Refund does not exceed refundable amount | Transactional locking + aggregate validation |
| Return quantity does not exceed purchase quantity | Transactional locking + aggregate validation |
| Category hierarchy has no cycles | Application validation within serialized changes |

### 14.3 Original index candidates

| Table | Proposed index |
| ---------------------- | ---------------------------------------------- |
| Products | `(category_id, status, created_at)` |
| Products | Unique `(slug)` |
| Product collections | `(collection_id, product_id)` |
| Variants | `(product_id, active)` |
| Variants | Unique `(sku)` |
| Variants | `(selling_price_minor)` |
| Orders | `(customer_id, created_at DESC)` |
| Orders | `(status, created_at)` |
| Reservations | `(status, expires_at)` for active reservations |
| Financial transactions | Unique provider-scoped external reference |
| Payment attempts | `(status, expires_at)` |
| Stock movements | `(variant_id, created_at DESC)` |
| Return requests | `(order_id, status)` |
| Background jobs | `(status, run_at)` |
| Tracking events | `(shipment_id, occurred_at DESC)` |
| Audit logs | `(resource_type, resource_id, occurred_at)` |

### 14.4 Additional enforcement design (candidates unless explicitly approved)

- `products.created_at`, `orders.created_at`, `stock_movements.created_at` appear in index proposals but not principal
  columns. DR-011 supports adding timestamps; final dictionary must specify clock, type, default and event semantics.
  `occurred_at` is not automatically creation time.
- Source `products` lacks a base price, but positive product/variant price CHECK is named. Price is variant-level unless
  separate product price has justified meaning; don't introduce duplicated mutable price.
- Unique constraints already create supporting indexes; avoid redundant SKU/slug indexes. FK lookup indexes, job lease
  recovery, audit/pagination and financial reconciliation indexes are candidates driven by actual queries; do not
  blindly index every FK or JSONB field.
- Nullable provider references/manual COD need explicit identity strategy: NULL semantics must not defeat dedup or
  collapse multiple genuine transactions. Keys must be correctly scoped to provider/environment/operation where
  applicable.
- Source signed stock deltas cannot obey a blanket positive quantity constraint. Quantities of
  purchased/reserved/received units positive; counters nonnegative; movement deltas signed. Refund/settlement
  corrections must preserve type/sign meaning.
- Cross-row totals, cycle prevention, exact source-line/variant consistency and multi-row allocations need
  locks/transactional validation, not invalid cross-table CHECK assumptions.
- Consider partial unique indexes for active customer carts and source-line allocations, only after defining
  lifecycle/cardinality. Reservation exactly-one-source CHECK plus FKs does not prove order/variant correspondence.
- Search uses source `pg_trgm` and normalized text/full-text evaluation; filter by published eligible products, stable
  ordering and cursor tie-breaker; verify query plan under seeded realistic volume. Search availability is read-only and
  never allocation authority.
- All candidate indexes remain unbenchmarked. Test uniqueness and query plans in real PostgreSQL; use EXPLAIN (ANALYZE,
  BUFFERS) on safe read/test workloads, avoid blindly executing mutating plans in production.

### 14.5 Candidate SQL sketches

These are not executed or migration-ready. Use actual validated status codes and database names when implementing;
inspect Prisma-generated DDL and catalog afterward.

```sql
ALTER TABLE reservations ADD CONSTRAINT reservation_single_source
CHECK ((order_item_id IS NOT NULL) <> (exchange_id IS NOT NULL));
ALTER TABLE reservations ADD CONSTRAINT reservation_positive_qty CHECK (quantity > 0);
CREATE UNIQUE INDEX one_active_registered_cart ON carts(customer_id)
WHERE customer_id IS NOT NULL AND status = 'ACTIVE';
ALTER TABLE idempotency_records ADD CONSTRAINT unique_idempotency_scope
UNIQUE (principal_scope, operation, key);
ALTER TABLE integration_inbox ADD CONSTRAINT unique_inbox_event
UNIQUE (provider, event_key);
```

The active-cart literal is illustrative until the chosen physical status code is confirmed. Cross-row stock, refund,
return and category-cycle invariants cannot be safely expressed as ordinary row CHECKs. For attribute consistency,
consider UNIQUE(attribute_id,id) on attribute_values and composite FK from
variant_attribute_values(attribute_id,attribute_value_id), in addition to its per-variant attribute uniqueness. For
primary media selection, validate exactly one suitable public, available primary product image at publication; proposed
`is_primary` partial uniqueness handles at-most-one only, not completeness.

### 14.6 Deletion and normalization

| Record category | Ordinary mutation/deletion rule | Implementation gate |
| --- | --- | --- |
| Catalog referenced by orders | Archive/deactivate; restrict delete | FK review, historical order preservation |
| Orders, stock movements, finance, settlements | Preserve facts; append corrections or governed anonymization | No cascade from user/product or payment; restore and reconcile |
| Role/user history and audit | Restrict destructive operations; preserve actor accountability | Revocation, audit history, demo retention |
| Carts, expired tokens, sessions | Controlled cleanup according to approved expiry/retention | Ensure idempotency/converted references no longer needed; restrict active records |
| Media / evidence | Remove only eligible unreferenced object with authorized cleanup | Check references and evidence retention; reconcile object state |
| Association rows | Controlled unlink only for editable domain associations | No cascading historical transaction deletion |

Normalize categories/collections, attributes/values, user-role joins and shipment/return/financial associations.
Preserve intentional immutable order snapshots, cost snapshots and stock balance projections. Verify all denormalized
facts against transaction history. Avoid index duplication on unique/PK keys; FK indexes are workload-driven. Use
EXPLAIN ANALYZE on representative synthetic data; pg_trgm and query-plan targets require compatibility and measurement.
Never use index existence as performance evidence.

<a id="section-15-transaction-and-concurrency-design"></a>

## 15. Transaction and Concurrency Design

### 15.1 Atomic transaction boundaries (10 source rows)

| Business operation | Atomic local transaction includes |
| --------------------- | ----------------------------------------------------------------------------------------------- |
| Place order | Idempotency claim, cart validation, stock reservation, order, items, payment obligation, outbox |
| Cancel order | State transition, reservation release, refund obligation, history, outbox |
| Verify payment | Unique transaction, payment result, eligible confirmation, reconciliation/outbox |
| Dispatch order | Shipment handover, reservation consumption, stock movement, order history |
| Receive inventory | Stock balance, cost update, movement, operation identity |
| Approve return | Eligible quantity claim, request state, audit |
| Restock returned item | Inspection result, disposition, balance, movement |
| Approve refund | Refundable balance validation, committed refund record, durable job |
| Complete refund | Verified result, financial adjustment, obligation update, outbox |
| Apply coupon | Usage claim, discount allocation and order creation |

### 15.2 Locking mechanisms (8 source rows)

| Operation | Selected mechanism |
| ---------------------------- | ---------------------------------------------- |
| Single-SKU reservation | Conditional atomic update |
| Multi-SKU checkout | Single transaction, consistent lock order |
| Order state transition | Order row lock and current-state guard |
| Concurrent refund approval | Lock original transaction/refund balance scope |
| Return quantity eligibility | Lock associated original order item |
| Coupon usage limit | Lock coupon eligibility/usage scope |
| Inventory cost recalculation | Stock balance row lock |
| Background job claim | Row lock with `SKIP LOCKED` |

### 15.3 Source conditional update (not run)

```text
UPDATE stock_balances
SET reserved = reserved + $2,
    version = version + 1
WHERE variant_id = $1
  AND $2 > 0
  AND on_hand - reserved >= $2
RETURNING variant_id, on_hand, reserved;
```

### 15.4 Source order placement algorithm and idempotency

```text
PlaceOrder(command):

  Authenticate customer or verified guest session
  Validate checkout input
  Determine idempotency scope and request hash

  Begin transaction

    Claim unique idempotency key
    Return existing outcome if already committed
    Reject conflicting request hash

    Lock relevant cart and validate cart version
    Read and protect authoritative catalog prices
    Validate publication and variant eligibility
    Validate delivery area
    Calculate authoritative total

    Compare against customer-confirmed quote

    For each SKU in deterministic order:
        Attempt atomic inventory reservation
        Reject entire operation if insufficient

    Validate and claim coupon usage if applicable

    Create order and immutable order items
    Create order address snapshot
    Create reservation records and stock movements
    Create payment obligation
    Record initial status history
    Insert outbox event and required durable jobs
    Save idempotent operation result
    Mark checkout cart converted

  Commit transaction

  Return order reference and payment next action
```

External initiation follows commit; the committed order remains recoverable.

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

Same key with a different request hash returns 409 Conflict. The idempotency record and business operation commit
together; uncertain external effects require reconciliation before retry.

### 15.5 Proposed physical transaction contracts for final DBD

| Operation | Contention / serialization | Local committed effects | Failure / verification |
| --- | --- | --- | --- |
| Place order | Unique principal+operation+key, cart/version, protect authoritative price, sorted variant IDs; optional coupon scope | All lines, reservations, movements, order snapshots, payment obligation, history, outbox/jobs, result/cart conversion | Last-unit race exactly one winner; one insufficient SKU rolls back all; conflicting payload rejects; no external call inside transaction |
| Cancel / expire | Order and attempt/reservation scope; current state; booking/handover reconciliation | Terminal cancellation, release active allocation once, obligation if applicable, audit/history/outbox | Unknown provider prevents unsafe release; race with dispatch or confirmation; no reopen terminal order |
| Verify payment | Unique genuine transaction/event and payment/order scope; verify independently before transition | Verified fact, safe confirmation or late/excess exception/obligation, history/outbox | Duplicate event no duplicate effect; amount mismatch no confirmation; genuine late money never lost |
| Dispatch | Order, shipment, active source allocations, stock rows in deterministic order | Actual handover, consume balances/reservations, movement and history | Booking ≠ dispatch; duplicate handover no repeated stock decrement; cancel vs dispatch |
| Receive stock | Unique receiving operation, stock row lock | Quantity and weighted-average cost update, movement, audit | Replay no double receipt; cost precision/rounding decision needed |
| Approve return | Lock original item, case state, aggregate active and resolved quantities | Claim eligibility, state/audit | Overlapping return request race, denied over-quantity |
| Restock | Inspect/receive record, stock row, disposition identity | Verified sellable quantity restoration, movement/disposition and eligible cost correction | No restock on failed inspection or repeated event |
| Approve refund | Lock original transaction/refundable scope and obligation/item allocation | Reserve committed liability, approval record, job/audit | Concurrent approved pending refunds included in cap; no excess or orphan job |
| Complete refund | Refund/transaction/obligation scope; verified provider result | Immutable fact/adjustment, obligation progression, audit/outbox | Unknown outcome stays unresolved; retry identity preserved; stale response rejected/reconciled |
| Coupon usage | Coupon eligibility and usage scope + checkout transaction (S) | Usage claim and allocated discount with order | Usage-limit race and failed checkout rollback; no optional MVP expansion |
| Guest cart merge | Lock source/target carts in consistent order; conversion identity | Merge and cap eligible quantity, notify adjustments, mark conversion | Repeat idempotent; preserve both originals on failure; no reserve |
| Settlement allocation | Verified transaction and settlement scope | Allocation, mismatch case, settlement evidence | No duplicate allocation or inference from delivery; partial scope unresolved |
| Outbox dispatch / job claim | Dedup key + short row locks; SKIP LOCKED, lease token guard | Job creation and outbox marker together; claim lease committed before external action | Crash between external effect and completion requires reconciliation; stale worker cannot overwrite |
| Staff change | Current authority and target/approval scope | Authorized assignment/revocation and audit atomically | No self-escalation, candidate grants denied; revocation race design unresolved |

Default READ COMMITTED, explicit locks and conditional writes; consider SERIALIZABLE only for justified predicates with
bounded retry. Global lock ordering across cart/order/payment/refund/stock/return/coupon/approval remains open; final
DBD may propose a dependency ordering and require a lock graph review and spike evidence, not assert deadlock freedom.
Sorted variant IDs is source-defined for multi-SKU updates. Lock acquisition and shared transaction propagation through
Prisma services must be tested (SPIKE-002/003). No external HTTP while holding a DB transaction. Retrying local
serialization/deadlock is distinct from repeating an uncertain external action. Retry preserves idempotency key and
canonical payload hash.

### 15.6 Shared transaction and lock design

Proposed local lock protocol (not globally approved): establish idempotency claim and operation intent, lock the
relevant mutable aggregate(s), then dependent facts and allocation scopes; sort same-type identifiers deterministically.
For checkout, protect cart, authoritative quote/catalog and stock rows ordered by variant ID; coupon locking must agree
with cancellation and refund paths if enabled. For existing orders, consider order → payment/attempt or shipment/return
→ original item/refundable scope → stock rows; the exact order of overlapping return/refund/stock/coupon locks must be
reviewed using a lock graph. Never acquire a second conflicting aggregate in reverse order. Do not treat this tentative
ordering as a proven deadlock-free global order. SPIKE-003 verifies shared transaction rollback across module calls and
lock graph before affected paths are implemented.

At READ COMMITTED, issue conditional updates and inspect affected rows. A 0-row reserve means failure and whole local
transaction rollback; never retain partial order allocations. Lock the authoritative transaction or a single agreed
refundable-scope row before summing successful and committed pending refunds. Every writer in that scope must acquire
the same lock; otherwise concurrent SUM checks race. Lock original order item before return quantity calculation.
Protect the actual current price/variant eligibility while finalizing checkout; quote mismatch requires reconfirmation.
Exact price locking/revision strategy remains DB-A15. Use bounded retries for transient deadlock/serialization failures
only after rolling back the entire local transaction; preserve idempotency identity and revalidate state. Retry
policy/backoff limits are implementation decisions. Unknown external outcomes are not eligible for blind retry.

### 15.7 Job and integration persistence

Candidate job claim (not executable contract): select due eligible rows using `FOR UPDATE SKIP LOCKED` in a short
transaction, mark claim with fresh lease identity and expiry, commit, then run external work. Renew/complete only when
job ID, status and current lease identity match. Expired lease recovery must reconcile uncertain external effect before
repeating an external operation. Persist external reference before invocation where applicable. Dispatcher inserts
deduplicated jobs and marks outbox published in the same local transaction; inbox commits receipt before verified
processing, but receipt is not evidence of payment. Duplicate event with inconsistent content goes to reconciliation
rather than silently accepting a conflicting fact. At-least-once delivery requires idempotent handlers; no exactly-once
external guarantee. SPIKE-005 validates crash/lease/replay paths.

### 15.8 Independent state persistence

| Domain | Table / representation | Status authority and unresolved physical decision |
| --- | --- | --- |
| Order | orders, order_status_history | WFS guards and append-only history; terminal cancelled/closed fulfillment |
| Overall payment position | payments + verified financial_transactions + refunds | Derived vs guarded projection OPEN; no combined status |
| Payment attempt | payment_attempts | Individual provider interaction, unknown outcomes reconciled; late verified fact preserved |
| Reservation | reservations + stock_balances | Active/consumed/released/expired; consume/release once; actual handover decrements stock |
| Shipment | shipments, tracking_events | Verified evidence, no regressions, independent return/replacement shipment |
| Return | return_requests, return_items, return_inspections, exchanges | Eligible quantity and inspection/obligation guards |
| Refund | refund_obligations, refunds, financial_transactions | Obligation and execution separate; retry representation OPEN |
| Settlement | settlements, settlement_allocations, reconciliation_cases | Evidence-based receipt/allocation; complete state enum OPEN |

WFS owns transitions, BRP owns exact timings. No generic admin status-update shortcut, and no timer-only release of
stock on unresolved payment.

<a id="section-16-financial-precision-and-costing"></a>

## 16. Financial Precision and Costing

Source: §5.15, §5.17 D/E/F, ADR-007/025; BRP §§10/12 and SRS DR-010/015. BIGINT integer BDT minor units, API decimal
string, TypeScript bigint. Validate representable bounds, currency and quantity before persistence. Avoid float for
arithmetic; check overflow on multiplication/sums. Order total = subtotal − discount + shipping; original item totals
and allocation reconcile exactly. Percentage amount half-up before allocating; distribute remaining minor units by
largest remainder and stable order-item ID. Preserve line discount and deterministic original unit net values for
partial quantity refunds. Source example: Panjabi 180000 minor, T-shirt 120000, discount 30000 split 18000/12000;
shipping 7000, collected 277000, Panjabi refund 162000 before eligible shipping. A unit-level residual algorithm and
precise cost residual handling are open design choices: propose and test with odd-minor-unit quantities, not silently
make them binding.

Weighted-average cost on stock receipt is approved, but exact rounding, zero-stock case, cost basis for eligible
returned units, residual valuation and write-off treatment need design decisions. Proposed evaluation: compare
maintaining exact total cost basis vs rounded per-unit average with residual tracking; preserve source
average_cost_minor and order purchase-time cost snapshot. Do not infer tax, statutory accounting, FIFO or profit
targets. Recognize gross merchandise at delivery; returns as later adjustments; COGS reversal only eligible sellable
restoration; verified payment collections and reconciled settlements separate. Source has no recognition ledger table:
candidate event-backed facts or derived query from immutable records, assess auditability and reproducibility before
selecting. Time intervals start inclusive/end exclusive in Asia/Dhaka mapped to absolute instants. Reports optional S/C,
underlying facts required M.

### 16.1 Worked allocation and unresolved unit residual

| Line | Gross minor | Allocated discount minor | Net minor |
| --- | ---: | ---: | ---: |
| Panjabi | 180000 | 18000 | 162000 |
| T-shirt | 120000 | 12000 | 108000 |
| Total | 300000 | 30000 | 270000 |

Shipping 7000; total 277000. Panjabi merchandise refund 162000 before separate applicable shipping treatment. Compute
percentage discount half-up in minor units; floor each proportional share and distribute remaining minor units in
descending remainder order, stable order-item identifier tie-breaker. Sum allocations exactly to total discount. A
candidate unit allocation for a net 1000 minor across 3 units is 334,333,333 using a stable unit ordinal, but the exact
stable representation and selection across repeated partial returns remain OPEN (DB-A22); never silently round each
return independently or refund above original net. Calculate
`remaining = verified refundable collected - successful refunds - committed pending refunds`, within both original
transaction and eligible item limits. Do not confuse a pending execution and an additional liability.

### 16.2 Weighted-average cost and reporting

Candidate receipt calculation prior to rounding:
`(prior sellable quantity × prior exact unit cost + receipt quantity × receipt cost) / resulting sellable quantity`.
Source chooses moving weighted-average, not FIFO. Exact residual valuation and zero-stock/return treatment remain OPEN
(DB-A12). Compare total-basis representation to rounded unit cost with residual; retain cost snapshot at purchase and
use verified delivery as sales recognition. Do not use current catalog cost for historical COGS. Record later return
adjustments separately; reverse COGS only for eligible sellable restoration, not damaged goods. Report collections and
settlement evidence separately. Period boundaries start-inclusive/end-exclusive in Asia/Dhaka converted to instants. No
complete statutory accounting model; tax treatment unresolved. Advanced reports S/C, underlying transaction facts M.

<a id="section-17-data-lifecycle-and-security"></a>

## 17. Data Lifecycle and Security

- Inbox dedup and verified provider evidence, outbox inserted in atomic local business transaction, dispatcher creates
  deduplicated jobs and marks dispatched in one local transaction. Queue is at-least-once, not exactly-once. Source
  §5.37–38: jobs use SKIP LOCKED, expiry/lease token guard, unknown provider outcomes reconciled; token missing in
  source column list, add candidate fencing field and lifecycle spec. Persist retry attempts and result history only as
  necessary, redact payloads, define retry/dead-letter/reconciliation ownership.
- Identity/session tokens hashed, MFA secret encrypted; public/private media metadata and object ownership, no binary
  file columns; short-lived authorized signed URL; orphan cleanup must not delete attached evidence. Data classification
  from DR/SRS (public/internal/confidential/financial/restricted); least privilege DB accounts, migrations vs runtime
  access candidate, backups encrypted off-host. Staff grants explicitly governed by AUT; SQL grants are not equivalent
  to application business roles. Owner-approved document 08 left 19 candidate actions unapproved. Required functionality
  stays in scope; do not create broad seeded privileges to unblock migration.
- Retention baseline BRP §13: guest carts 30 days inactivity, logs 30 days, security/business audit at least 180 days
  demo, return evidence 90 days after case closure unless unresolved, historical transactions demo lifecycle. Daily
  backup 7 daily + 4 weekly, encrypted off-host, RPO ≤24h, RTO ≤4h targets. No statutory compliance claim. Governed
  anonymization preserves facts and IDs, not arbitrary hard delete. Backup restore requires compatible migrations,
  restrict writes, validate balances and reconcile provider facts before resuming.
- Seed fixtures synthetic only; predefined roles and explicit approved permission grants, safe privileged bootstrap
  unresolved (SPIKE-006), no production secrets or live payment data. Migration sequence by vertical slice, clean apply
  and upgrade test, separate deploy migration step; no assumed rollback of destructive schema. Keep DB version/extension
  pinning and ORM compatibility as SPIKE-001 outputs. No execution in this audit.

| Class | Examples | Required handling |
| --- | --- | --- |
| Public | Published product fields, public media | Publish only valid catalog/content; no private object leakage |
| Confidential | Customer addresses, contacts, order/evidence | Resource-scoped access, private responses, governed anonymization |
| Restricted credentials | Password hashes, token hashes, encrypted MFA secrets | Never plaintext; restrict DB/log exposure; Doc12 controls |
| Financial/audit | Transactions, refunds, settlements, audit | Authorized access, append facts, no ordinary delete/overwrite |
| Internal operations | Jobs, integration payloads, settings | Minimize data, redaction, dedup, authorization and approved settings only |

SQL runtime access and migration accounts should be separated (candidate operational design); app authorization remains
per AUT, not database grants. Retention exceptions for unresolved matters and legal review must be explicit. Backup
restoration must not inadvertently replay external actions; reconcile durable operation identity and provider facts
first.

<a id="section-18-migration-and-verification"></a>

## 18. Migration and Verification

### 18.1 Incremental migration sequence (candidate, align with development plan)

| Increment | Schema work | Gate |
| --- | --- | --- |
| Foundation | Identity/access, governance, migration tooling and initial durable-operation primitives | SPIKE-001/003; secure seed decision pending; no candidate grants |
| Catalog & inventory | Media, catalog, stock balance/movement; category/variant constraints | SPIKE-002/007; cost representation and publication validation |
| Thin COD vertical slice | Cart, checkout, orders, reservations, delivery zones, initial payment obligation | Atomic last-unit/rollback and idempotency tests, not full MVP |
| Commerce and fulfillment | Payment attempts/transactions, inbox/outbox/jobs, shipments/tracking, settlement | SPIKE-004/005; identity and deadline decisions, courier mock |
| After-sales | Return requests/items/inspection/evidence, exchanges/refunds | Quantity and committed-refund race tests, precise money allocation |
| Admin, quality and release | Policy content/settings, audit and missing mandatory operational data, restore | SPIKE-006/008; required NFR/DR/EIR/FR evidence |
| Enhancement | Coupon/campaign/banner, optional notes/wishlist/reviews when scheduled | Approved S/C scope; no mandatory day-one migrations |

Dependencies can require earlier creation of referenced tables; split migrations or add constrained links only when both
sides exist. Cross-group dependencies such as reservations referencing order items or exchanges and refund obligations
referencing return requests are handled by reviewed migration order, not by leaving live data unconstrained. The exact
migration plan is implementation-stage work. Apply migrations to empty and previous-version synthetic DBs; review
destructive changes, use expand/backfill/validate/contract where applicable; take verified backup before risky
migration. Rollback application and database strategy separately; destructive down migrations are not assumed safe.
Verify actual catalog and drift, then restore off-host backup in isolated environment. Never migrate production data in
this demo task.

| Test focus | Expected evidence (not executed) |
| --- | --- |
| Schema catalog | Fresh migration and upgrade; inspect actual constraints, partial indexes, FKs, nullability and Prisma/SQL drift |
| Constraint rejection | Duplicate SKU/combination/order/cart/active primary shipment; invalid quantities, balance bounds, source XOR, restricted deletion |
| Concurrency | Last unit exactly one success; multi-line rollback; reserve vs expiry/dispatch; COD confirm vs expiry; duplicate receiving; concurrent refund/return/coupon claims |
| Idempotency | Repeat same hash returns prior result; conflicting hash rejects; event duplicates no additional effects; legitimate excess/late funds still recorded |
| Finance | Allocation sums exactly, odd minor-unit partial quantities, cumulative limits, signed adjustment and cost recognition; no floats; overflow checks |
| Workflow | No terminal reopen, no release on unresolved payment, no double dispatch, no restock before successful inspection; valid replacement allocation |
| Security | Guest/order ownership, current staff permission, candidate grants denied, requester≠approver, revocation, secret redaction and private metadata |
| Reliability | Crash after commit/outbox, dedup dispatcher, expired lease recovery/fencing, provider timeout reconciliation, failed notification does not rollback purchase |
| Recovery | Encrypted off-host restore with compatible migration, stock/financial reconciliation, measured RPO/RTO against targets |
| Performance | Query plans on baseline dataset; catalog/filter/admin list and queue workloads; measure NFRs and avoid unsupported claims |

SPIKE-001 runtime compatibility, SPIKE-002 concurrent reservation, SPIKE-003 shared rollback are early engineering
gates. SPIKE-004 sandbox, SPIKE-005 durable jobs, SPIKE-006 sessions/MFA/RBAC, SPIKE-007 object storage and SPIKE-008
deployment validate respective slices. See SRS AC and WFS SA-TC references, Doc21 for full test plan; use real
PostgreSQL, not SQLite or mocks for locking. No tests were executed while making this blueprint.

<a id="section-19-traceability-gaps-and-approval"></a>

## 19. Traceability, Gaps and Approval

### 19.1 Data requirement baseline and enforcement

| ID | Effective requirement | Baseline / amendment | Original source |
| --- | --- | --- | --- |
| DR-001 | Products, variants, users, orders and financial operations shall have stable unique identifiers. | v1.0 retained | L3234 |
| DR-002 | Every sellable variant shall have a unique SKU and reference its associated product. | v1.0 retained | L3235 |
| DR-003 | Product data shall include name, description, category, attributes, pricing, publication status and relevant media. | v1.0 retained | L3236 |
| DR-004 | Inventory data shall preserve current balances and historical stock movements. | v1.0 retained | L3237 |
| DR-005 | Orders shall preserve immutable purchase-time product names, SKUs, variant attributes, quantities, unit prices, discounts and address information. | v1.0 retained | L3238 |
| DR-006 | Payment records shall preserve amount, currency, status, order association and provider references where applicable. | v1.0 retained | L3239 |
| DR-007 | Refund records shall preserve the original payment association, approved amount, reason, status and authorization information. | v1.0 retained | L3240 |
| DR-008 | Shipment records shall preserve consignment references, shipment type, address snapshots and tracking history. | v1.0 retained | L3241 |
| DR-009 | Return and exchange records shall reference the original order items and applicable quantities. | v1.0 retained | L3242 |
| DR-010 | Financial calculations shall use exact decimal or integer minor-unit representations rather than imprecise floating-point arithmetic. BDT values shall have two decimal places; percentage amounts shall be rounded half up to the nearest minor unit before allocation. Proportional eligible-item discount allocation shall distribute residual minor units by largest remainder with a stable order-item identifier tie-breaker, preserving the total. Original net allocated per-unit purchase values shall support partial refunds. | CR-005 | L3243 |
| DR-011 | Operational records shall preserve reliable creation timestamps and relevant modification history. | v1.0 retained | L3244 |
| DR-012 | Critical administrative records shall identify the responsible staff actor, action, affected resource and timestamp. | v1.0 retained | L3245 |
| DR-013 | Historical transactional records shall not be permanently deleted by ordinary application operations. | v1.0 retained | L3246 |
| DR-014 | Demo and test datasets shall use synthetic identities, addresses, orders and financial records. | v1.0 retained | L3247 |
| DR-015 | Financial reports shall preserve applicable purchase-time merchandise cost snapshots and recognition event timestamps, and distinguish sales, refunds, collections and settlements. Original sales facts and later adjustments shall remain identifiable; COGS reversal shall require eligible sellable returns with corresponding inventory restoration. The underlying financial facts shall be retained even when advanced reporting is deferred. | CR-008 | L3248 |

| ID | Persistence coverage and final-design gate |
| --- | --- |
| DR-001 | Stable PK/business key/operation key |
| DR-002 | Variant FK and unique SKU |
| DR-003 | Catalog completeness and media association |
| DR-004 | Stock balance/movement/reservation reconciliation |
| DR-005 | Immutable order items/address, monetary allocation |
| DR-006 | Payments, attempts, verified transactions |
| DR-007 | Refund obligation/execution, original transaction and approval |
| DR-008 | Shipment/address/tracking, reference and evidence |
| DR-009 | Return items, inspection, replacement and quantity guards |
| DR-010 | BIGINT minor units, deterministic line/unit allocation, overflow checks |
| DR-011 | Creation/event/modification timestamps, history |
| DR-012 | Audit actor, action, resource, time and service provenance |
| DR-013 | Restrict FK deletes, archive and governed anonymization |
| DR-014 | Synthetic fixtures; no live provider or real identities |
| DR-015 | Purchase cost snapshots, event timestamps, financial adjustments and settlements |

### 19.2 Invariant enforcement snapshot

The BRP remains the normative invariant authority. The source statements are reproduced here as a historical audit
snapshot, not a second editable policy register. Every invariant needs an enforcement mechanism and real database or
domain test.

| Invariant ID | Original wording | Proposed enforcement focus |
| --- | --- | --- |
| INV-001 | Sellable on-hand stock cannot be negative. | CHECK on_hand ≥ 0 |
| INV-002 | Reserved stock cannot be negative. | CHECK reserved ≥ 0 |
| INV-003 | Reserved stock cannot exceed sellable on-hand stock. | CHECK reserved ≤ on_hand |
| INV-004 | Available stock equals sellable on-hand minus reserved stock. | derive available, not mutable column |
| INV-005 | Active reservation quantities must reconcile with reserved stock. | atomic balance/reservation updates; reconciliation query |
| INV-006 | A reservation cannot be consumed or released more than once. | guard active transition + unique operation effect |
| INV-007 | Every committed inventory quantity change must have a corresponding stock movement. | same transaction movement + balance |
| INV-008 | Uninspected or non-sellable returns cannot increase available stock. | inspection/disposition gate and dedup restoration |
| INV-009 | Every order must have a unique order number. | UNIQUE order_number |
| INV-010 | Every successfully placed order contains at least one order item. | atomic order and item creation |
| INV-011 | Every order item has a positive purchased quantity. | CHECK quantity > 0 |
| INV-012 | Order totals must reconcile with item, discount and delivery snapshots. | exact totals and immutable snapshot validation |
| INV-013 | Online orders cannot enter normal fulfillment without verified sufficient payment. | verified funds and allocation guard on confirmation/dispatch |
| INV-014 | Cancelled orders cannot enter the normal fulfillment workflow. | current-state guard and terminal cancellation |
| INV-015 | Dispatch requires valid allocated inventory. | lock order + allocated source lines |
| INV-016 | Historical purchase information cannot be overwritten by catalog updates. | restrict snapshot updates and deletes, governed anonymization |
| INV-017 | Genuine financial transactions must have unique accountable references. | unique financial operation references |
| INV-018 | Repeated provider notifications cannot create duplicate transactions. | inbox and transaction uniqueness, verify distinct genuine funds |
| INV-019 | Total successful and committed pending refunds cannot exceed verified refundable funds. | lock original transaction/obligation scope + aggregate checks |
| INV-020 | Money amounts must use exact monetary representations. | BIGINT minor units, exact arithmetic |
| INV-021 | Financial corrections must preserve original recorded facts and their adjustment history. | append adjustment rather than overwrite |
| INV-022 | Merchant settlement cannot be inferred from shipment delivery alone. | settlement records and reconciliation, not shipment-derived |
| INV-023 | Active and resolved returned quantities cannot exceed purchased eligible quantity. | lock original item and aggregate active/resolved quantities |
| INV-024 | Exchange dispatch requires a valid replacement allocation. | replacement allocation guard before dispatch |
| INV-025 | Every refund must reference an accountable financial obligation. | FK/accountable obligation + original transaction |
| INV-026 | A customer cannot access another customer's protected resources. | resource ownership authorization |
| INV-027 | A guest cannot access an order without valid order-specific authorization. | hashed order-specific verified grant |
| INV-028 | Staff can execute only authorized resource actions. | deny by default; current scoped actions |
| INV-029 | Critical operational and financial actions must have audit records. | audit in atomic mutation |
| INV-030 | Failed atomic operations must not leave inconsistent committed business records. | shared transaction and rollback tests |

### 19.3 Approved amendment persistence mapping

| CR | Original target set | Persistence implications | Remaining design work |
| --- | --- | --- | --- |
| CR-001 | FR-033–037, FR-044 | 15-minute initiation, unresolved reconciliation every 5 min, 60-minute escalation, late/excess transaction facts; do not release on timeout | Distinct deadline/status timestamps, active allocation link, escalation dedup, reconciliation identity; no terminal reopen |
| CR-002 | FR-043, FR-078 | Pending COD expiry after 24 elapsed hours, confirmed allocation retained | Confirm vs expiry atomic race, scheduled job keyed by order |
| CR-003 | FR-045, FR-046 | Manager packed exception only before physical handover and booking resolved | Order/shipment state guards, actor audit, cancel vs dispatch lock order; AUT grants not widened |
| CR-004 | FR-057, FR-060–063 | Lock original item; inspection before replacement reservation; same product/equal-value | Source-item linkage, inspection disposition consistency, unit value comparison and replacement history |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | Exact BDT BIGINT; half-up percentage then proportional largest remainder, original allocated unit value and pending commitments | Deterministic unit remainder, monetary bounds, separate shipping/return costs, obligation and refund execution link |
| CR-006 | FR-021, FR-022 | Atomic cart merge with source conversion identity, revalidate price/eligibility and cap quantity | Lock order, conflict/replay outcomes, guest credential lifecycle |
| CR-007 | FR-084, FR-085 | Current scoped authorization, no self-escalation, separate approval and audit | Approval lifecycle/seed, stale grant checks, DB service roles; unresolved candidate grants still denied |
| CR-008 | FR-095–097, DR-015 | Event-based recognition, purchase cost snapshot, later return adjustments, collection ≠ settlement, Asia/Dhaka periods | Recognition facts and timestamps, immutable adjustments, cost reversal/rounding, report queries optional but underlying records mandatory |

Eight independent logical domains (WFS §§5–13): order, overall payment position, payment attempt, reservation, shipment,
return request, refund, settlement. Map each to stored vs derived representation and documented transitions; do not add
a combined order/payment/shipment status. Order and shipment states from WFS must remain distinct. `payments` has no
source status column; evaluate derived aggregate vs persisted projection with transaction/rebuild semantics. Settlement
source has no exhaustive state enum; do not invent binding enum. Refund obligation vs execution, retry/reconciliation
and case closure are separate concepts; final representation pending. Use version/current-state conditional writes and
event histories where applicable, not arbitrary admin status edits.

### 19.4 Outstanding gap register

All findings are analysis-derived. “Open” means a design/verification task remains; source-approved constraints still
apply. Critical entries block the affected operation, not necessarily initial repository setup.

| ID | Severity | Gap | Resolution / acceptance | Gate |
| --- | --- | --- | --- | --- |
| DB-A01 | Critical | Schema only principal columns; no executable types/nullability/FKs/defaults | Produce per-table dictionary and migration acceptance; preserve 70 entries | 10 / each slice |
| DB-A02 | High | Original ERD graphic absent in export | Reconstruct grouped Mermaid ERDs; label inferred relationships | 10 |
| DB-A03 | High | Index timestamps omitted from register | Add candidate timestamp dictionary tied to DR-011; distinguish occurred vs created | 10 |
| DB-A04 | High | Product price CHECK vs no product price | Enforce variant price; confirm if any product-level price needed | Catalog |
| DB-A05 | High | Variant attribute-value belongs to correct attribute not guaranteed | Composite integrity/transaction guard; option-key canonicalization | Catalog |
| DB-A06 | High | Category cycle prevention not a row CHECK | Serialized hierarchy update and cycle test | Catalog |
| DB-A07 | Medium | Primary image representation missing | Design product_media primary selection and publication completeness | Catalog |
| DB-A08 | High | Archive and FK cascade risks | Specify deletion matrix; restrict order/financial references | 10 |
| DB-A09 | Critical | Stock aggregate reconciliation across rows | Guard writes and reconcile active reservations to balances; no cross-row CHECK | Inventory / SPIKE-002 |
| DB-A10 | Critical | Exactly one reservation source and variant match | XOR check and FK consistency with order/exchange | Checkout/after-sales |
| DB-A11 | Critical | Duplicate stock movement/dispatch | Define unique operation+line/effect identity, state guards | Inventory/fulfillment |
| DB-A12 | Critical | Cost average precision and residual | Choose tested rounding/valuation representation, not assumed | Inventory/finance |
| DB-A13 | Critical | Multi-SKU atomicity and shared ORM transaction | Conditional update and all-or-nothing test | SPIKE-002/003 |
| DB-A14 | Critical | Global lock order absent | Propose lock graph and retry boundaries, test cancel/dispatch/confirm races | SPIKE-003 / feature |
| DB-A15 | Critical | Price changes during checkout | Protect authoritative quote and catalog state under transaction | Checkout |
| DB-A16 | High | Guest cart active identity and merge replay | Partial unique index, source conversion identity, version guards | Shopping |
| DB-A17 | Critical | Idempotency lifecycle and result retention incomplete | Define canonical hash, key scope, conflict, in-flight and TTL behavior | Foundation/checkout |
| DB-A18 | Critical | Payment attempts vs overall position representation | Preserve independent states, derive or store with reconciliation | Commerce |
| DB-A19 | Critical | Payment deadlines and unknown result | Persist distinct anchors, avoid blind expiry release, test late success | Commerce / SPIKE-004 |
| DB-A20 | Critical | Provider external-reference NULL/manual semantics | Define unique verified identity including COD without collapsing genuine excess | Finance |
| DB-A21 | Critical | Refund obligation vs execution/retry representation | Commit pending cap under transaction lock; preserve unknown outcomes | After-sales |
| DB-A22 | Critical | Per-unit discount allocation remainder not specified | Propose deterministic residual algorithm and test repeated partial refunds | Finance |
| DB-A23 | High | Shipment operation reference absent | Persist stable booking identity, resolve timeout before retry | Fulfillment |
| DB-A24 | Critical | Shipment primary predicate non-cancelled includes history | Preserve source partial index and one actual dispatch guard | Fulfillment |
| DB-A25 | High | Shipment item source and same-order constraints incomplete | Define type-specific association incl. return inbound and replacement | Fulfillment/after-sales |
| DB-A26 | High | Tracking event dedup and stale ordering | Provider/manual identity, evidence, current-state guard | Fulfillment |
| DB-A27 | Critical | Overlapping return quantities and restock duplication | Lock original item; inspect actual received quantities; disposition dedup | After-sales |
| DB-A28 | High | Inspection quantity/cardinality and RTO reference gaps | Model partial inspection and source reference without double restoration | After-sales |
| DB-A29 | High | Settlement enum/cardinality and partial allocations absent | Model verified allocations and reconciliation; no new binding enum | Finance |
| DB-A30 | High | Reporting event fact representation not selected | Preserve delivery/cost/return/collection/settlement timestamps and immutable adjustments | Finance |
| DB-A31 | High | Background lease fencing field missing | Lease token guarded completion and recovery, outbox dedup | SPIKE-005 |
| DB-A32 | High | Audit actor provenance and polymorphic links | Explicit system vs staff actor, scoped resolution, redaction | Foundation/Doc12 |
| DB-A33 | Critical | Privileged approval requester/approver and seed bootstrap | No unresolved grant effective; decide exact approver/seed and transactional validation | Owner / SPIKE-006 |
| DB-A34 | High | Credential lifecycle and guest grant consumption | Hashed one-time tokens, expiry/revoke, session audience scope | SPIKE-006 |
| DB-A35 | High | Policy content MVP vs optional CMS | Persist publication/version/editor audit, avoid mandatory banner/campaign tables | Content |
| DB-A36 | Medium | Coupon usage status/eligibility not fully modeled | Defer enhancement; define approved semantics before migration | v1.1 |
| DB-A37 | Medium | Wishlist/review and notes scope | Preserve original optional priorities; no mandatory migration | Enhancement |
| DB-A38 | High | Data retention and anonymization unresolved legally | Preserve demo policy and necessary historical facts; separate legal review | Doc12/operations |
| DB-A39 | High | Private media/settlement evidence relation incomplete | Object metadata/reference integrity and cleanup; signed URLs auth | SPIKE-007 |
| DB-A40 | Medium | Search and indexes unbenchmarked | Evaluate pg_trgm/normalized search and stable pagination using realistic queries | Catalog/QA |
| DB-A41 | High | Prisma SQL feature compatibility and drift | Pin versions, version-controlled SQL constraints, inspect actual DB catalog | SPIKE-001 |
| DB-A42 | High | Migration/restore evidence absent | Clean/upgrade/restore tests, backup and staged deployment gate | SPIKE-008/QA |
| DB-A43 | High | Delivery zone/calendar and tax unspecified | No invented geography, statutory tax or working-day rules | Owner / affected slice |
| DB-A44 | High | No actual database/runtime tests | Plan verification matrix, evidence pending; no production readiness claim | Doc21 |

DB-A01/A02/A03/A08 have documentation elaboration in §§2–14; executable schema, rendered diagrams, timestamp semantics
and actual deletion constraints remain unverified. Other audit items retain their gates. Blueprint approval did not
resolve all physical decisions. Treat unresolved critical issues as blockers for the affected operation, not a reason to
invent semantics or block unrelated setup.

### 19.5 Approval and change governance

The Project Owner approved this database design. Approval establishes the reviewed design baseline, not deployed schema,
provider compatibility or activation of candidate grants. Update this specification when physical design intent changes;
record selected alternatives in ADR/decision register, synchronize SRS/BRP only on approved behavior change, and update
migrations and tests. Keep no second independently maintained live dictionary once Prisma/SQL exists. No database,
migration, automated test, compatibility check, external provider call or diagram rendering was executed for this
deliverable.

<a id="section-appendix-a-original-source-traceability"></a>

## Appendix A — Original Source Traceability

| Group | Original principal-column lines | Dictionary section |
| --- | --- | --- |
| A | L6445–6456 | 4 |
| B | L6464–6469 | 5 |
| C | L6477–6487 | 6 |
| D | L6497–6500 | 7 |
| E | L6510–6514 | 8 |
| F | L6524–6531 | 9 |
| G | L6541–6546 | 10 |
| H | L6554–6558 | 11 |
| I | L6566–6571 | 12 |
| J | L6579–6585 | 13 |

| Source | Content | Destination |
| --- | --- | --- |
| §5.15 | Database conventions, money | §1 |
| §5.16–17 | ERD caption and schema register | §§2–13 |
| §5.18–20 | Constraints, indexes, normalization | §14 |
| §5.21–25 | Transaction boundaries, locking, checkout, idempotency | §15 |
| §4.22–27, §4.39–51 | State domains, invariants, policy/financial refinements | §§15–19 |
| §5.37–40 | Jobs, events, media and search | §§14–18 |
| §5.48, 5.50, 5.52–56 | Infrastructure, verification, decisions and limitations | §§17–19 |
| §3.34–36 and SRS v1.1 | Data requirements and effective amendments | §19 |

Original names and principal columns are unchanged; no renamed source table or silently replaced column. Candidate
supplemental fields are flagged P. Original source SQL remains historical illustrative SQL. Reconstructed ERDs are not a
reproduction of unavailable original images.

<a id="section-appendix-b-physical-design-decision-checklist"></a>

## Appendix B — Physical Design Decision Checklist

- [ ] Confirm types, nullable/default rules, UUID generation, status encodings and precise lengths for affected tables.
- [ ] Confirm owner modules and cross-module transactional ports; reconcile Checkout/Orders coordinator location.
- [ ] Confirm all FKs, composite keys, delete/update policies, nullable uniqueness and index predicates in actual
  PostgreSQL catalog.
- [ ] Resolve exact money/cost residuals, payment/refund retry identities, settlement allocation and reporting event storage.
- [ ] Resolve lock graph, shared transaction, idempotency TTL, lease fencing and race tests before relevant slices.
- [ ] Verify synthetic seed and privileged approval model without candidate grants.
- [ ] Validate Mermaid rendering, schema migration, query plans, restoration and provider compatibility; record real
  test evidence.
- [ ] Owner reviews document; no claim of production readiness.
