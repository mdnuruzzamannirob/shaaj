# SHAAJ — Database Design Specification

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-DBD-001 |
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

- [1. Persistence Conventions](#1-persistence-conventions)
  - [1.1 Ownership, naming and identifiers](#11-ownership-naming-and-identifiers)
  - [1.2 Status of this design and dictionary notation](#12-status-of-this-design-and-dictionary-notation)
- [2. Data Model](#2-data-model)
  - [2.1 Domain and table index](#21-domain-and-table-index)
  - [2.2 Relationships and cardinality](#22-relationships-and-cardinality)
- [3. Domain Dictionary](#3-domain-dictionary)
  - [3.1 Identity and access control](#31-identity-and-access-control)
  - [3.2 Customer and shopping](#32-customer-and-shopping)
  - [3.3 Catalog and media](#33-catalog-and-media)
  - [3.4 Inventory](#34-inventory)
  - [3.5 Orders](#35-orders)
  - [3.6 Payments and finance](#36-payments-and-finance)
  - [3.7 Delivery and fulfillment](#37-delivery-and-fulfillment)
  - [3.8 After-sales](#38-after-sales)
  - [3.9 Marketing and policy content](#39-marketing-and-policy-content)
  - [3.10 Platform persistence](#310-platform-persistence)
- [4. Integrity and Query Design](#4-integrity-and-query-design)
  - [4.1 Keys, checks and uniqueness](#41-keys-checks-and-uniqueness)
  - [4.2 Cross-table integrity and indexes](#42-cross-table-integrity-and-indexes)
  - [4.3 Referential actions and historical snapshots](#43-referential-actions-and-historical-snapshots)
- [5. Transactions and Concurrency](#5-transactions-and-concurrency)
  - [5.1 Atomic boundaries and lock mechanisms](#51-atomic-boundaries-and-lock-mechanisms)
  - [5.2 Checkout and idempotent operations](#52-checkout-and-idempotent-operations)
  - [5.3 Shared transaction and lock ordering](#53-shared-transaction-and-lock-ordering)
  - [5.4 Durable processing and independent state](#54-durable-processing-and-independent-state)
- [6. Monetary and Valuation Design](#6-monetary-and-valuation-design)
  - [6.1 Precision and allocation](#61-precision-and-allocation)
  - [6.2 Inventory cost and recognition](#62-inventory-cost-and-recognition)
- [7. Lifecycle and Migration](#7-lifecycle-and-migration)
  - [7.1 Retention, access and cleanup](#71-retention-access-and-cleanup)
  - [7.2 Migration, recovery and verification](#72-migration-recovery-and-verification)
  - [7.3 Data obligations and pending decisions](#73-data-obligations-and-pending-decisions)
- [References](#references)

## 1. Persistence Conventions

### 1.1 Ownership, naming and identifiers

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
strings, not JSON numbers. Examples above use BDT minor units. No assumption of external provider format or production
compatibility.

### 1.2 Status of this design and dictionary notation

This specification defines the persistence model for 70 planned tables. It is not a deployed schema. The listed
business fields and selected invariants form the design baseline; physical types, nullability, defaults, FK actions,
status encodings and candidate indexes require migration-level review before the affected slice. `N` means proposed
NOT NULL, `Y` means proposed nullable and `—` means no default specified. A field must not become nullable or receive
a default solely because it appears in this dictionary.

Each table record identifies purpose, owning module, release dependency, key, columns, uniqueness, integrity and
lifecycle. Module ownership is a design responsibility, not an access grant. Foreign-key target IDs reference the
named table's primary key unless a composite reference is explicitly stated. Proposed FK actions follow Section 4.3;
final DDL must state them for every relationship. No inferred cascade is approved.

Absolute timestamps use TIMESTAMPTZ. Recording time, provider occurrence and business-effective time are distinct.
Where audit fields are missing, DB-A03 requires explicit created/updated/event fields and clock semantics before
migration. UUID generation strategy, text bounds and status codes remain slice decisions. Money uses BIGINT minor
units, quantities use integers and movement deltas may be signed. Purchase and address snapshots remain immutable
except governed anonymization that preserves business facts.

## 2. Data Model

### 2.1 Domain and table index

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
| Total | planned tables | 70 |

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

| Table | Dictionary |
| --- | --- |
| `users` | [Section 3.1.1](#311-users) |
| `customers` | [Section 3.1.2](#312-customers) |
| `staff_profiles` | [Section 3.1.3](#313-staff_profiles) |
| `roles` | [Section 3.1.4](#314-roles) |
| `permissions` | [Section 3.1.5](#315-permissions) |
| `user_roles` | [Section 3.1.6](#316-user_roles) |
| `role_permissions` | [Section 3.1.7](#317-role_permissions) |
| `sessions` | [Section 3.1.8](#318-sessions) |
| `auth_tokens` | [Section 3.1.9](#319-auth_tokens) |
| `mfa_credentials` | [Section 3.1.10](#3110-mfa_credentials) |
| `mfa_recovery_codes` | [Section 3.1.11](#3111-mfa_recovery_codes) |
| `privileged_approvals` | [Section 3.1.12](#3112-privileged_approvals) |
| `customer_addresses` | [Section 3.2.1](#321-customer_addresses) |
| `customer_notes` | [Section 3.2.2](#322-customer_notes) |
| `carts` | [Section 3.2.3](#323-carts) |
| `cart_items` | [Section 3.2.4](#324-cart_items) |
| `cart_merges` | [Section 3.2.5](#325-cart_merges) |
| `wishlist_items` | [Section 3.2.6](#326-wishlist_items) |
| `categories` | [Section 3.3.1](#331-categories) |
| `collections` | [Section 3.3.2](#332-collections) |
| `products` | [Section 3.3.3](#333-products) |
| `product_collections` | [Section 3.3.4](#334-product_collections) |
| `attributes` | [Section 3.3.5](#335-attributes) |
| `attribute_values` | [Section 3.3.6](#336-attribute_values) |
| `variants` | [Section 3.3.7](#337-variants) |
| `variant_attribute_values` | [Section 3.3.8](#338-variant_attribute_values) |
| `size_guides` | [Section 3.3.9](#339-size_guides) |
| `media_assets` | [Section 3.3.10](#3310-media_assets) |
| `product_media` | [Section 3.3.11](#3311-product_media) |
| `stock_balances` | [Section 3.4.1](#341-stock_balances) |
| `stock_movements` | [Section 3.4.2](#342-stock_movements) |
| `reservations` | [Section 3.4.3](#343-reservations) |
| `inventory_dispositions` | [Section 3.4.4](#344-inventory_dispositions) |
| `orders` | [Section 3.5.1](#351-orders) |
| `order_items` | [Section 3.5.2](#352-order_items) |
| `order_addresses` | [Section 3.5.3](#353-order_addresses) |
| `order_status_history` | [Section 3.5.4](#354-order_status_history) |
| `guest_order_grants` | [Section 3.5.5](#355-guest_order_grants) |
| `payments` | [Section 3.6.1](#361-payments) |
| `payment_attempts` | [Section 3.6.2](#362-payment_attempts) |
| `financial_transactions` | [Section 3.6.3](#363-financial_transactions) |
| `refund_obligations` | [Section 3.6.4](#364-refund_obligations) |
| `refunds` | [Section 3.6.5](#365-refunds) |
| `settlements` | [Section 3.6.6](#366-settlements) |
| `settlement_allocations` | [Section 3.6.7](#367-settlement_allocations) |
| `reconciliation_cases` | [Section 3.6.8](#368-reconciliation_cases) |
| `delivery_zones` | [Section 3.7.1](#371-delivery_zones) |
| `delivery_zone_areas` | [Section 3.7.2](#372-delivery_zone_areas) |
| `shipments` | [Section 3.7.3](#373-shipments) |
| `shipment_items` | [Section 3.7.4](#374-shipment_items) |
| `shipment_addresses` | [Section 3.7.5](#375-shipment_addresses) |
| `tracking_events` | [Section 3.7.6](#376-tracking_events) |
| `return_requests` | [Section 3.8.1](#381-return_requests) |
| `return_items` | [Section 3.8.2](#382-return_items) |
| `return_evidence` | [Section 3.8.3](#383-return_evidence) |
| `return_inspections` | [Section 3.8.4](#384-return_inspections) |
| `exchanges` | [Section 3.8.5](#385-exchanges) |
| `coupons` | [Section 3.9.1](#391-coupons) |
| `coupon_usages` | [Section 3.9.2](#392-coupon_usages) |
| `campaigns` | [Section 3.9.3](#393-campaigns) |
| `banners` | [Section 3.9.4](#394-banners) |
| `content_pages` | [Section 3.9.5](#395-content_pages) |
| `product_reviews` | [Section 3.9.6](#396-product_reviews) |
| `business_settings` | [Section 3.10.1](#3101-business_settings) |
| `audit_logs` | [Section 3.10.2](#3102-audit_logs) |
| `idempotency_records` | [Section 3.10.3](#3103-idempotency_records) |
| `integration_inbox` | [Section 3.10.4](#3104-integration_inbox) |
| `outbox_events` | [Section 3.10.5](#3105-outbox_events) |
| `background_jobs` | [Section 3.10.6](#3106-background_jobs) |
| `notifications` | [Section 3.10.7](#3107-notifications) |

### 2.2 Relationships and cardinality

The grouped ERDs show proposed physical associations. Optionality and one-to-one relationships require confirmation
against final FK nullability and uniqueness. Repeated entities across diagrams refer to the same tables. Polymorphic
references are not concrete foreign keys; their allowed type, existence and scope require guarded writes. The table
dictionary and integrity sections identify incomplete physical details.

#### Identity and access control

```mermaid
erDiagram
    USERS {
        uuid id PK
    }
    CUSTOMERS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o| CUSTOMERS: "user_id"
    STAFF_PROFILES {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o| STAFF_PROFILES: "user_id"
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
    USERS ||--o{ USER_ROLES: "user_id"
    ROLES ||--o{ USER_ROLES: "role_id"
    USERS ||--o{ USER_ROLES: "granted_by"
    ROLE_PERMISSIONS {
        uuid role_id PK, FK
        uuid permission_id PK, FK
    }
    ROLES ||--o{ ROLE_PERMISSIONS: "role_id"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS: "permission_id"
    SESSIONS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ SESSIONS: "user_id"
    AUTH_TOKENS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ AUTH_TOKENS: "user_id"
    MFA_CREDENTIALS {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ MFA_CREDENTIALS: "user_id"
    MFA_RECOVERY_CODES {
        uuid id PK
        uuid user_id FK
    }
    USERS ||--o{ MFA_RECOVERY_CODES: "user_id"
    PRIVILEGED_APPROVALS {
        uuid id PK
        uuid requested_by FK
        uuid approved_by FK
    }
    USERS ||--o{ PRIVILEGED_APPROVALS: "requested_by"
    USERS |o--o{ PRIVILEGED_APPROVALS: "approved_by"
```

#### Customer and shopping

```mermaid
erDiagram
    CUSTOMER_ADDRESSES {
        uuid id PK
        uuid customer_id FK
    }
    CUSTOMERS ||--o{ CUSTOMER_ADDRESSES: "customer_id"
    CUSTOMER_NOTES {
        uuid id PK
        uuid customer_id FK
        uuid author_id FK
    }
    CUSTOMERS ||--o{ CUSTOMER_NOTES: "customer_id"
    USERS ||--o{ CUSTOMER_NOTES: "author_id"
    CARTS {
        uuid id PK
        uuid customer_id FK
    }
    CUSTOMERS |o--o{ CARTS: "customer_id"
    CART_ITEMS {
        uuid id PK
        uuid cart_id FK
        uuid variant_id FK
    }
    CARTS ||--o{ CART_ITEMS: "cart_id"
    VARIANTS ||--o{ CART_ITEMS: "variant_id"
    CART_MERGES {
        uuid id PK
        uuid source_cart_id FK
        uuid target_cart_id FK
    }
    CARTS ||--o{ CART_MERGES: "source_cart_id"
    CARTS ||--o{ CART_MERGES: "target_cart_id"
    WISHLIST_ITEMS {
        uuid customer_id PK, FK
        uuid product_id PK, FK
    }
    CUSTOMERS ||--o{ WISHLIST_ITEMS: "customer_id"
    PRODUCTS ||--o{ WISHLIST_ITEMS: "product_id"
```

#### Catalog and media

```mermaid
erDiagram
    CATEGORIES {
        uuid id PK
        uuid parent_id FK
    }
    CATEGORIES |o--o{ CATEGORIES: "parent_id"
    COLLECTIONS {
        uuid id PK
    }
    PRODUCTS {
        uuid id PK
        uuid category_id FK
    }
    CATEGORIES ||--o{ PRODUCTS: "category_id"
    PRODUCT_COLLECTIONS {
        uuid product_id PK, FK
        uuid collection_id PK, FK
    }
    PRODUCTS ||--o{ PRODUCT_COLLECTIONS: "product_id"
    COLLECTIONS ||--o{ PRODUCT_COLLECTIONS: "collection_id"
    ATTRIBUTES {
        uuid id PK
    }
    ATTRIBUTE_VALUES {
        uuid id PK
        uuid attribute_id FK
    }
    ATTRIBUTES ||--o{ ATTRIBUTE_VALUES: "attribute_id"
    VARIANTS {
        uuid id PK
        uuid product_id FK
    }
    PRODUCTS ||--o{ VARIANTS: "product_id"
    VARIANT_ATTRIBUTE_VALUES {
        uuid variant_id PK, FK
        uuid attribute_id PK, FK
        uuid attribute_value_id FK
    }
    VARIANTS ||--o{ VARIANT_ATTRIBUTE_VALUES: "variant_id"
    ATTRIBUTES ||--o{ VARIANT_ATTRIBUTE_VALUES: "attribute_id"
    ATTRIBUTE_VALUES ||--o{ VARIANT_ATTRIBUTE_VALUES: "attribute_value_id"
    SIZE_GUIDES {
        uuid id PK
        uuid product_id FK
    }
    PRODUCTS ||--o{ SIZE_GUIDES: "product_id"
    MEDIA_ASSETS {
        uuid id PK
    }
    PRODUCT_MEDIA {
        uuid id PK
        uuid product_id FK
        uuid media_id FK
        uuid variant_id FK
    }
    PRODUCTS ||--o{ PRODUCT_MEDIA: "product_id"
    MEDIA_ASSETS ||--o{ PRODUCT_MEDIA: "media_id"
    VARIANTS |o--o{ PRODUCT_MEDIA: "variant_id"
```

#### Inventory

```mermaid
erDiagram
    STOCK_BALANCES {
        uuid variant_id PK, FK
    }
    VARIANTS ||--o| STOCK_BALANCES: "variant_id"
    STOCK_MOVEMENTS {
        uuid id PK
        uuid variant_id FK
        uuid actor_id FK
    }
    VARIANTS ||--o{ STOCK_MOVEMENTS: "variant_id"
    USERS |o--o{ STOCK_MOVEMENTS: "actor_id"
    RESERVATIONS {
        uuid id PK
        uuid variant_id FK
        uuid order_item_id FK
        uuid exchange_id FK
    }
    VARIANTS ||--o{ RESERVATIONS: "variant_id"
    ORDER_ITEMS |o--o{ RESERVATIONS: "order_item_id"
    EXCHANGES |o--o{ RESERVATIONS: "exchange_id"
    INVENTORY_DISPOSITIONS {
        uuid id PK
        uuid variant_id FK
        uuid inspected_by FK
    }
    VARIANTS ||--o{ INVENTORY_DISPOSITIONS: "variant_id"
    USERS |o--o{ INVENTORY_DISPOSITIONS: "inspected_by"
```

#### Orders

```mermaid
erDiagram
    ORDERS {
        uuid id PK
        uuid customer_id FK
    }
    CUSTOMERS |o--o{ ORDERS: "customer_id"
    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid variant_id FK
    }
    ORDERS ||--o{ ORDER_ITEMS: "order_id"
    VARIANTS ||--o{ ORDER_ITEMS: "variant_id"
    ORDER_ADDRESSES {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o| ORDER_ADDRESSES: "order_id"
    ORDER_STATUS_HISTORY {
        uuid id PK
        uuid order_id FK
        uuid actor_id FK
    }
    ORDERS ||--o{ ORDER_STATUS_HISTORY: "order_id"
    USERS |o--o{ ORDER_STATUS_HISTORY: "actor_id"
    GUEST_ORDER_GRANTS {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o{ GUEST_ORDER_GRANTS: "order_id"
```

#### Payments and finance

```mermaid
erDiagram
    PAYMENTS {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o{ PAYMENTS: "order_id"
    PAYMENT_ATTEMPTS {
        uuid id PK
        uuid payment_id FK
    }
    PAYMENTS ||--o{ PAYMENT_ATTEMPTS: "payment_id"
    FINANCIAL_TRANSACTIONS {
        uuid id PK
        uuid payment_id FK
        uuid attempt_id FK
    }
    PAYMENTS ||--o{ FINANCIAL_TRANSACTIONS: "payment_id"
    PAYMENT_ATTEMPTS |o--o{ FINANCIAL_TRANSACTIONS: "attempt_id"
    REFUND_OBLIGATIONS {
        uuid id PK
        uuid order_id FK
        uuid return_request_id FK
    }
    ORDERS ||--o{ REFUND_OBLIGATIONS: "order_id"
    RETURN_REQUESTS |o--o{ REFUND_OBLIGATIONS: "return_request_id"
    REFUNDS {
        uuid id PK
        uuid obligation_id FK
        uuid transaction_id FK
        uuid approved_by FK
    }
    REFUND_OBLIGATIONS ||--o{ REFUNDS: "obligation_id"
    FINANCIAL_TRANSACTIONS ||--o{ REFUNDS: "transaction_id"
    USERS |o--o{ REFUNDS: "approved_by"
    SETTLEMENTS {
        uuid id PK
    }
    SETTLEMENT_ALLOCATIONS {
        uuid id PK
        uuid settlement_id FK
        uuid transaction_id FK
    }
    SETTLEMENTS ||--o{ SETTLEMENT_ALLOCATIONS: "settlement_id"
    FINANCIAL_TRANSACTIONS ||--o{ SETTLEMENT_ALLOCATIONS: "transaction_id"
    RECONCILIATION_CASES {
        uuid id PK
        uuid assigned_to FK
    }
    USERS |o--o{ RECONCILIATION_CASES: "assigned_to"
```

#### Delivery and fulfillment

```mermaid
erDiagram
    DELIVERY_ZONES {
        uuid id PK
    }
    DELIVERY_ZONE_AREAS {
        uuid id PK
        uuid zone_id FK
    }
    DELIVERY_ZONES ||--o{ DELIVERY_ZONE_AREAS: "zone_id"
    SHIPMENTS {
        uuid id PK
        uuid order_id FK
        uuid exchange_id FK
    }
    ORDERS ||--o{ SHIPMENTS: "order_id"
    EXCHANGES |o--o{ SHIPMENTS: "exchange_id"
    SHIPMENT_ITEMS {
        uuid id PK
        uuid shipment_id FK
        uuid order_item_id FK
        uuid exchange_id FK
        uuid variant_id FK
    }
    SHIPMENTS ||--o{ SHIPMENT_ITEMS: "shipment_id"
    ORDER_ITEMS |o--o{ SHIPMENT_ITEMS: "order_item_id"
    EXCHANGES |o--o{ SHIPMENT_ITEMS: "exchange_id"
    VARIANTS ||--o{ SHIPMENT_ITEMS: "variant_id"
    SHIPMENT_ADDRESSES {
        uuid id PK
        uuid shipment_id FK
    }
    SHIPMENTS ||--o{ SHIPMENT_ADDRESSES: "shipment_id"
    TRACKING_EVENTS {
        uuid id PK
        uuid shipment_id FK
    }
    SHIPMENTS ||--o{ TRACKING_EVENTS: "shipment_id"
```

#### After-sales

```mermaid
erDiagram
    RETURN_REQUESTS {
        uuid id PK
        uuid order_id FK
    }
    ORDERS ||--o{ RETURN_REQUESTS: "order_id"
    RETURN_ITEMS {
        uuid id PK
        uuid return_request_id FK
        uuid order_item_id FK
    }
    RETURN_REQUESTS ||--o{ RETURN_ITEMS: "return_request_id"
    ORDER_ITEMS ||--o{ RETURN_ITEMS: "order_item_id"
    RETURN_EVIDENCE {
        uuid id PK
        uuid return_item_id FK
        uuid media_id FK
    }
    RETURN_ITEMS ||--o{ RETURN_EVIDENCE: "return_item_id"
    MEDIA_ASSETS ||--o{ RETURN_EVIDENCE: "media_id"
    RETURN_INSPECTIONS {
        uuid id PK
        uuid return_item_id FK
        uuid inspector_id FK
    }
    RETURN_ITEMS ||--o{ RETURN_INSPECTIONS: "return_item_id"
    USERS ||--o{ RETURN_INSPECTIONS: "inspector_id"
    EXCHANGES {
        uuid id PK
        uuid return_item_id FK
        uuid replacement_variant_id FK
    }
    RETURN_ITEMS ||--o{ EXCHANGES: "return_item_id"
    VARIANTS ||--o{ EXCHANGES: "replacement_variant_id"
```

#### Marketing and policy content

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
    COUPONS ||--o{ COUPON_USAGES: "coupon_id"
    ORDERS ||--o{ COUPON_USAGES: "order_id"
    CUSTOMERS |o--o{ COUPON_USAGES: "customer_id"
    CAMPAIGNS {
        uuid id PK
    }
    BANNERS {
        uuid id PK
        uuid media_id FK
    }
    MEDIA_ASSETS ||--o{ BANNERS: "media_id"
    CONTENT_PAGES {
        uuid id PK
    }
    PRODUCT_REVIEWS {
        uuid id PK
        uuid customer_id FK
        uuid order_item_id FK
    }
    CUSTOMERS ||--o{ PRODUCT_REVIEWS: "customer_id"
    ORDER_ITEMS ||--o{ PRODUCT_REVIEWS: "order_item_id"
```

#### Platform persistence

```mermaid
erDiagram
    BUSINESS_SETTINGS {
        string key PK
        uuid updated_by FK
    }
    USERS ||--o{ BUSINESS_SETTINGS: "updated_by"
    AUDIT_LOGS {
        uuid id PK
        uuid actor_id FK
    }
    USERS |o--o{ AUDIT_LOGS: "actor_id"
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

## 3. Domain Dictionary

### 3.1 Identity and access control

Group A · 12 tables. Requirements associations (domain level, not exhaustive RTM): FR-001–004, 008, 082–085; DR-001,
011–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.1.1 `users`

**Purpose:** Credential-bearing identity and account eligibility.

**Owner:** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `email_normalized` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `password_hash` | TEXT | N | — | Restricted credential hash; Argon2id; never plaintext |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `email_verified_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** email_normalized.

**Integrity and lifecycle:** UUID PK; normalized email unique; password hash restricted; status and verification;
decide normalization and lifecycle timestamps, never store plaintext. All changes use owning domain operations and
applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access
are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.2 `customers`

**Purpose:** Customer profile associated with a registered identity.

**Owner:** Customers. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `user_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `full_name` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `phone` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |

**Uniqueness / indexing:** user_id.

**Integrity and lifecycle:** FK user_id → users; one profile per user candidate; guest order remains possible without
customer row; phone normalization and deletion/anonymization rules. All changes use owning domain operations and
applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access
are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.3 `staff_profiles`

**Purpose:** Staff presentation and lifecycle separate from customer profiles.

**Owner:** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `user_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `display_name` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** user_id.

**Integrity and lifecycle:** FK users; uniqueness of staff profile per user candidate; distinguish staff and customer
audiences; activation/revocation behavior.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.4 `roles`

**Purpose:** Named staff roles used by the approved authorization matrix.

**Owner:** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |

**Uniqueness / indexing:** code.

**Integrity and lifecycle:** Unique code candidate; predefined seeds; no broad superadmin assumption; restrict
destructive changes.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.5 `permissions`

**Purpose:** Resource–action vocabulary, including separately tracked candidate actions.

**Owner:** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `description` | TEXT | N | — | Domain-validated; final bounds require slice review |

**Uniqueness / indexing:** code.

**Integrity and lifecycle:** Unique code candidate; resource/action semantics from AUT; seed only approved grants.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.6 `user_roles`

**Purpose:** Attributed assignment of staff roles to identities.

**Owner:** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
user_id, role_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `user_id` | UUID | N | — | PK; FK → `users`; Domain-validated; final bounds require slice review |
| `role_id` | UUID | N | — | PK; FK → `roles`; Domain-validated; final bounds require slice review |
| `granted_by` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Composite PK (user_id, role_id) baseline; granted_by FK with historical accountability;
privilege approval link and lifecycle history not specified.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.7 `role_permissions`

**Purpose:** Approved role-to-permission associations.

**Owner:** Access Control. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
role_id, permission_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `role_id` | UUID | N | — | PK; FK → `roles`; Domain-validated; final bounds require slice review |
| `permission_id` | UUID | N | — | PK; FK → `permissions`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Composite pair uniqueness; FKs; candidate grants excluded; revocation and historical
audit.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.8 `sessions`

**Purpose:** Hashed opaque sessions with audience, lifetime and assurance metadata.

**Owner:** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `user_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `token_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable |
| `audience` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `revoked_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `mfa_verified_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** token_hash.

**Integrity and lifecycle:** Unique token_hash; user FK; audience and expiry indexes; current authorization on
subsequent requests; rotation/revocation/MFA assurance details Security Design. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.9 `auth_tokens`

**Purpose:** Purpose-bound single-use verification and recovery credentials.

**Owner:** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `user_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `purpose` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `token_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `consumed_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** token_hash.

**Integrity and lifecycle:** Hashed purpose-scoped token; expiry and atomic one-time consume; define uniqueness and
cleanup; no plaintext.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.10 `mfa_credentials`

**Purpose:** Encrypted staff TOTP enrollment and verification metadata.

**Owner:** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `user_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `encrypted_secret` | TEXT | N | — | Restricted encrypted MFA secret; key handling Security Design |
| `verified_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Integrity and lifecycle:** Encrypted secret; user association; verified_at; key rotation and enrollment lifecycle
Security Design; decide multiple credential policy.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.11 `mfa_recovery_codes`

**Purpose:** Hashed single-use staff recovery credentials.

**Owner:** Identity. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `user_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `code_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable |
| `consumed_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** (user_id, code_hash).

**Integrity and lifecycle:** Hashed recovery codes; atomic one-time consumption; uniqueness scope and revocation after
reset.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.1.12 `privileged_approvals`

**Purpose:** Bound independent approval of sensitive role operations.

**Owner:** Governance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `requested_by` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `approved_by` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |
| `action` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `target_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** Requester ≠ approver when approved; nullable approver while pending; target/action
binding and one-time application; approver identity remains unresolved; no seed bypass. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

Approval requires distinct authorized requester/approver; target/action binding, expiry/consumption and bootstrap
model OPEN. Unapproved grants remain denied.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.2 Customer and shopping

Group B · 6 tables. Requirements associations (domain level, not exhaustive RTM): FR-005–006, 016–022, 086–087;
DR-001, 011, 013–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain
in RTM.

#### 3.2.1 `customer_addresses`

**Purpose:** Editable saved customer addresses, separate from order snapshots.

**Owner:** Customers. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `customer_id` | UUID | N | — | FK → `customers`; Domain-validated; final bounds require slice review |
| `district` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `area` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `address_line` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `phone` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |

**Integrity and lifecycle:** Customer FK and ownership; contact and serviceability checks; historical order address
not a mutable FK dependency.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.2.2 `customer_notes`

**Purpose:** Restricted support notes for the optional customer-support enhancement.

**Owner:** Customers. **Release:** S (FR-087). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `customer_id` | UUID | N | — | FK → `customers`; Domain-validated; final bounds require slice review |
| `author_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `note` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |

**Integrity and lifecycle:** Optional FR-087 scope per SRS; customer and author FKs, restricted read/write; no
arbitrary sensitive content in logs.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.2.3 `carts`

**Purpose:** Principal-scoped intended purchases and cart version.

**Owner:** Cart. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `customer_id` | UUID | Y | — | FK → `customers`; Domain-validated; final bounds require slice review |
| `guest_token_hash` | TEXT | Y | — | Hash/digest only; format, scope and rotation as applicable |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable |
| `updated_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** guest_token_hash (non-null); customer_id WHERE registered and active.

**Integrity and lifecycle:** Owner XOR guest credential candidate; active registered cart partial unique; hashed guest
token unique; version and inactivity; converted state and idempotent merge. All changes use owning domain operations
and applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and
access are governed by Section 7.1 and AUT.

Active owner invariant candidate: exactly one registered customer or guest credential. Converted/expired lifecycle may
retain historical ownership metadata; review predicate, do not apply XOR blindly to every historical row.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.2.4 `cart_items`

**Purpose:** Variant quantities in a cart; these records do not reserve stock.

**Owner:** Cart. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `cart_id` | UUID | N | — | FK → `carts`; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |

**Uniqueness / indexing:** (cart_id, variant_id).

**Integrity and lifecycle:** Unique cart/variant; positive quantity; prices and availability revalidated; cart never
reserves; no stock mutation.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.2.5 `cart_merges`

**Purpose:** Durable conversion identity for an idempotent guest-to-customer merge.

**Owner:** Cart. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `source_cart_id` | UUID | N | — | FK → `carts`; Domain-validated; final bounds require slice review |
| `target_cart_id` | UUID | N | — | FK → `carts`; Domain-validated; final bounds require slice review |
| `operation_id` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |

**Uniqueness / indexing:** source_cart_id; operation_id.

**Integrity and lifecycle:** Source/target FKs, unique baseline conversion identity; operation_id uniqueness; atomic
preserve original carts on failure; prevent self-merge.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.2.6 `wishlist_items`

**Purpose:** Optional customer-to-product saved interest.

**Owner:** Customers (candidate). **Release:** C (FR-016). **PK:** customer_id, product_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `customer_id` | UUID | N | — | PK; FK → `customers`; Domain-validated; final bounds require slice review |
| `product_id` | UUID | N | — | PK; FK → `products`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Optional; composite customer/product key candidate; FK deletion behavior reviewed when
implemented.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.3 Catalog and media

Group C · 11 tables. Requirements associations (domain level, not exhaustive RTM): FR-009–015, 065–073; DR-001–003,
011, 013–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.3.1 `categories`

**Purpose:** Hierarchical catalog taxonomy.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `parent_id` | UUID | Y | — | FK → `categories`; Domain-validated; final bounds require slice review |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** slug scope OPEN.

**Integrity and lifecycle:** Self-FK parent; prohibit cycles with serialized changes; slug scope and hierarchy depth
unresolved; no unsafe cascading product deletion.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.2 `collections`

**Purpose:** Curated product groupings.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `description` | TEXT | Y | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** slug.

**Integrity and lifecycle:** Unique slug candidate; archival status; many-to-many assignment; distinguish curated
collections from category taxonomy.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.3 `products`

**Purpose:** Descriptive product identity and publication lifecycle.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `category_id` | UUID | N | — | FK → `categories`; Domain-validated; final bounds require slice review |
| `product_code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `description` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `fabric` | TEXT | Y | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `created_at` | TIMESTAMPTZ | N | now() | Index baseline; DR-011 |

**Uniqueness / indexing:** product_code; slug.

**Integrity and lifecycle:** Unique product_code and slug; category FK; publication completeness cross-row validation;
archived historical references; no base price column required unless approved model justifies it. All changes use
owning domain operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business
history. Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.4 `product_collections`

**Purpose:** Product membership in curated collections.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
product_id, collection_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `product_id` | UUID | N | — | PK; FK → `products`; Domain-validated; final bounds require slice review |
| `collection_id` | UUID | N | — | PK; FK → `collections`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Composite product/collection pair candidate; reverse lookup index baseline; controlled
association removal.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.5 `attributes`

**Purpose:** Supported variant dimensions such as size and color.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |

**Uniqueness / indexing:** code.

**Integrity and lifecycle:** Code uniqueness candidate; define applicable attribute set; do not hardcode universal
size.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.6 `attribute_values`

**Purpose:** Validated values belonging to an attribute.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `attribute_id` | UUID | N | — | FK → `attributes`; Domain-validated; final bounds require slice review |
| `value` | TEXT | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN |
| `display_order` | INTEGER | N | — | Domain-validated; final bounds require slice review |

**Uniqueness / indexing:** (attribute_id, value).

**Integrity and lifecycle:** Attribute FK; uniqueness and normalization per attribute; deterministic display order;
prevent cross-attribute mismatch.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.7 `variants`

**Purpose:** Unique sellable SKU combination and authoritative selling price.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `product_id` | UUID | N | — | FK → `products`; Domain-validated; final bounds require slice review |
| `sku` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `option_key` | TEXT | N | — | Canonical attribute combination; exact canonicalization to validate |
| `selling_price_minor` | BIGINT | N | — | CHECK > 0; exact minor units |
| `active` | BOOLEAN | N | — | Domain-validated; final bounds require slice review |

**Uniqueness / indexing:** sku; (product_id, option_key).

**Integrity and lifecycle:** Unique SKU and (product_id, option_key); positive minor-unit price; normalized option_key
stable; historical SKU reference and inactive behavior.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.8 `variant_attribute_values`

**Purpose:** Variant-to-option associations with attribute consistency.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
variant_id, attribute_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `variant_id` | UUID | N | — | PK; FK → `variants`; Domain-validated; final bounds require slice review |
| `attribute_id` | UUID | N | — | PK; FK → `attributes`; Domain-validated; final bounds require slice review |
| `attribute_value_id` | UUID | N | — | FK → `attribute_values`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Ensure attribute_value belongs to attribute and one value per attribute per variant;
composite FK or transactional enforcement; option_key consistency. All changes use owning domain operations and
applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access
are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.9 `size_guides`

**Purpose:** Structured product measurements and units.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `product_id` | UUID | N | — | FK → `products`; Domain-validated; final bounds require slice review |
| `measurement_unit` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `measurements` | JSONB | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN |

**Integrity and lifecycle:** Product FK; unit and structured measurement shape; validation and applicable size guide
publication; version strategy unresolved.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.10 `media_assets`

**Purpose:** Object-storage metadata and validation/visibility lifecycle.

**Owner:** Media. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `object_key` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `mime_type` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `size_bytes` | BIGINT | N | — | Nonnegative; additional cross-column guards where applicable |
| `visibility` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** object_key.

**Integrity and lifecycle:** Unique generated object key candidate; metadata only, visibility/status guards; private
evidence never public; cleanup tracks attachment and external object state. All changes use owning domain operations
and applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and
access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.3.11 `product_media`

**Purpose:** Ordered product and optional variant media attachment.

**Owner:** Catalog. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `product_id` | UUID | N | — | FK → `products`; Domain-validated; final bounds require slice review |
| `media_id` | UUID | N | — | FK → `media_assets`; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | Y | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `alt_text` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `position` | INTEGER | N | — | Domain-validated; final bounds require slice review |
| `is_primary` | BOOLEAN | N | false | Candidate primary representation; selection policy OPEN |

**Integrity and lifecycle:** Product/media/optional variant FKs; variant must belong to product; primary image
representation absent; baseline position and alt text; exact primary uniqueness candidate.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.4 Inventory

Group D · 4 tables. Requirements associations (domain level, not exhaustive RTM): FR-028, 074–081; DR-002, 004,
011–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.4.1 `stock_balances`

**Purpose:** Current sellable on-hand, reserved quantity and valuation projection per SKU.

**Owner:** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:**
variant_id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `variant_id` | UUID | N | — | PK; FK → `variants`; Domain-validated; final bounds require slice review |
| `on_hand` | INTEGER | N | 0 (selected) | Nonnegative; additional cross-column guards where applicable |
| `reserved` | INTEGER | N | 0 (selected) | Nonnegative; additional cross-column guards where applicable |
| `average_cost_minor` | BIGINT | N | 0 (selected) | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `version` | INTEGER | N | 0 (selected) | Nonnegative; additional cross-column guards where applicable |

**Integrity and lifecycle:** Variant PK/FK; exact baseline CHECKs; derived availability; moving average cost and
version; no independent mutable available field.

Selected stock-balance constraints: see the DDL sketch in Section 4.1. `available` is derived, never a separately
mutable field.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.4.2 `stock_movements`

**Purpose:** Append-only attributable stock and reservation effects.

**Owner:** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `on_hand_delta` | INTEGER | N | — | Signed movement delta; reconcile with balance |
| `reserved_delta` | INTEGER | N | — | Signed movement delta; reconcile with balance |
| `cost_minor` | BIGINT | Y | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `operation_id` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `actor_id` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |
| `reason` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `created_at` | TIMESTAMPTZ | N | now() | Index baseline; movement record time |

**Integrity and lifecycle:** Signed deltas (exception to nonnegative amounts/quantities); operation identity
uniqueness must support multiple lines; actor/service attribution, created_at missing; reconcile active reservations.

`operation_id` is a candidate opaque TEXT identity; uniqueness of operation plus effect/line must allow multiple
legitimate movement rows. DB-A11 remains open.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.4.3 `reservations`

**Purpose:** Order-line or replacement allocation with guarded consume/release lifecycle.

**Owner:** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `order_item_id` | UUID | Y | — | FK → `order_items`; Domain-validated; final bounds require slice review |
| `exchange_id` | UUID | Y | — | FK → `exchanges`; Domain-validated; final bounds require slice review |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `expires_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Integrity and lifecycle:** Exactly one order_item or exchange baseline; positive quantity and variant consistency;
state guarded consume/release once; expiry only when safe; active totals reconcile. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

CHECK exactly one of `order_item_id` / `exchange_id` non-null; baseline variant consistency requires composite FK or
transactional guard. Confirmed allocation is not subject to initial payment expiry.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.4.4 `inventory_dispositions`

**Purpose:** Inspected sellable, damaged or quarantined disposition and restoration evidence.

**Owner:** Inventory. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `source_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |
| `disposition` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `inspected_by` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Trace inspection/RTO baseline; quarantine/damaged not sellable; polymorphic reference
referential gap; prevent duplicate restoration; disposition quantity checks. All changes use owning domain operations
and applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and
access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.5 Orders

Group E · 5 tables. Requirements associations (domain level, not exhaustive RTM): FR-023–030, 040–048; DR-001, 005,
010–015. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.5.1 `orders`

**Purpose:** Purchase aggregate, immutable totals and independent order lifecycle.

**Owner:** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_number` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `customer_id` | UUID | Y | — | FK → `customers`; Domain-validated; final bounds require slice review |
| `email` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `phone` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `payment_method` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `subtotal_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `discount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `shipping_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `total_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `currency` | TEXT | N | — | BDT; check against approved currency constraint |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable |
| `created_at` | TIMESTAMPTZ | N | now() | Index baseline; immutable placement time |
| `confirmed_at` | TIMESTAMPTZ | Y | — | Candidate recognition fact; may derive from history |
| `delivered_at` | TIMESTAMPTZ | Y | — | Candidate recognition fact; may derive from verified delivery history |

**Uniqueness / indexing:** order_number.

**Integrity and lifecycle:** Unique order_number; nullable customer for guest; authoritative immutable
totals/address/items; version/state guard; created_at missing despite index; one-way terminal states. All changes use
owning domain operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business
history. Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.5.2 `order_items`

**Purpose:** Purchase-time SKU, description, quantity, monetary and cost snapshots.

**Owner:** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `product_name_snapshot` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `sku_snapshot` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `attributes_snapshot` | JSONB | N | — | Immutable validated snapshot; governed anonymization exception |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |
| `unit_price_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `discount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `cost_snapshot_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |

**Integrity and lifecycle:** FK order and variant; positive quantity; original name/SKU/attribute/price/discount/cost
snapshots; deterministic per-unit remainder mapping not specified. All changes use owning domain operations and
applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access
are governed by Section 7.1 and AUT.

Unit price is per unit; line discount is allocated at line level. Exact cost snapshot unit/line semantics and
deterministic partial-quantity residual must be selected before financial migration.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.5.3 `order_addresses`

**Purpose:** Purchase-time delivery contact/address snapshot.

**Owner:** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `recipient` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `district` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `area` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `address_line` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `phone` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |

**Uniqueness / indexing:** order_id.

**Integrity and lifecycle:** Order FK; snapshot immutable except governed anonymization; one address per order
candidate; distinguish shipping address from customer profile. All changes use owning domain operations and applicable
shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access are
governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.5.4 `order_status_history`

**Purpose:** Attributable append-only order transition history.

**Owner:** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `from_status` | TEXT | Y | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `to_status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `actor_id` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |
| `reason` | TEXT | Y | — | Domain-validated; final bounds require slice review |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Integrity and lifecycle:** Append-only history; actor or system provenance; occurred_at; initial event
representation and reason; no overwrite.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.5.5 `guest_order_grants`

**Purpose:** Order-bound access proof lifecycle; verified-session representation remains open.

**Owner:** Orders. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `token_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `consumed_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `revoked_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** token_hash.

**Integrity and lifecycle:** Order-specific hashed token; expiry/revoke/consume; baseline grant vs verified session
lifecycle needs design; no guessed order access.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.6 Payments and finance

Group F · 8 tables. Requirements associations (domain level, not exhaustive RTM): FR-031–039, 044, 063, 095–097;
DR-001, 006–007, 010–015. Table-specific enforcement and mutation contracts follow; full requirement-to-test links
remain in RTM.

#### 3.6.1 `payments`

**Purpose:** Order payment obligation, method, expected amount and currency.

**Owner:** Payments. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `method` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `expected_amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `currency` | TEXT | N | — | BDT; check against approved currency constraint |

**Integrity and lifecycle:** Order FK; expected amount/currency/method; cardinality and overall position derived vs
stored unresolved; multiple genuine attempts/transactions not overwritten. All changes use owning domain operations
and applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and
access are governed by Section 7.1 and AUT.

Overall payment position may derive from verified facts or be a guarded projection. Do not silently introduce a
mutable combined order/payment state.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.2 `payment_attempts`

**Purpose:** Individual provider interaction and its independent outcome.

**Owner:** Payments. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `payment_id` | UUID | N | — | FK → `payments`; Domain-validated; final bounds require slice review |
| `provider` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `merchant_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `provider_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `expires_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `unresolved_since` | TIMESTAMPTZ | Y | — | Candidate escalation anchor; confirm semantics |
| `created_at` | TIMESTAMPTZ | N | now() | Attempt creation, not provider occurrence |

**Uniqueness / indexing:** merchant_reference.

**Integrity and lifecycle:** Payment FK; unique merchant reference; provider scope; state and expiry; unresolved timer
anchor, request amount and currency snapshot design; late success preserved. All changes use owning domain operations
and applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and
access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.3 `financial_transactions`

**Purpose:** Unique verified collection/refund financial facts and adjustments.

**Owner:** Payments. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `payment_id` | UUID | N | — | FK → `payments`; Domain-validated; final bounds require slice review |
| `attempt_id` | UUID | Y | — | FK → `payment_attempts`; Domain-validated; final bounds require slice review |
| `provider` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `external_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `currency` | TEXT | N | — | BDT; check against approved currency constraint |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** provider-scoped verified identity (NULL/manual representation OPEN).

**Integrity and lifecycle:** Verified provider/transaction identity unique with null/manual case handled; types,
amounts and baseline links; attempt/payment consistency; append-only corrections; no false uniqueness merging genuine
excess.

`external_reference` candidate nullable only for operations whose stable manual identity is separately enforced; plain
UNIQUE with nullable provider reference is insufficient. DB-A20 blocks financial mutation until dedup identity is
specified.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.4 `refund_obligations`

**Purpose:** Accountable refund liabilities from cancellation, returns or excess funds.

**Owner:** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `return_request_id` | UUID | Y | — | FK → `return_requests`; Domain-validated; final bounds require slice review |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `reason` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** Order and optional return_request references; cancellation/excess obligations not
necessarily returns; original transaction allocation and eligibility commitment scope unresolved; status separate from
execution.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.5 `refunds`

**Purpose:** Approved refund execution identity, amount and outcome.

**Owner:** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `obligation_id` | UUID | N | — | FK → `refund_obligations`; Domain-validated; final bounds require slice review |
| `transaction_id` | UUID | N | — | FK → `financial_transactions`; Domain-validated; final bounds require slice review |
| `refund_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `provider_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `approved_by` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |

**Uniqueness / indexing:** refund_reference.

**Integrity and lifecycle:** Obligation and original transaction FK; refund_reference unique; committed amounts
serialized against verified funds and item eligibility; retry representation, approved actor/time and external
reference unresolved.

Do not double-count a committed obligation and its execution attempts; committed pending and successful funds are
aggregated under original payment scope. Exact linkage/retry representation remains DB-A21.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.6 `settlements`

**Purpose:** Verified provider/courier remittance evidence, separate from delivery.

**Owner:** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `provider` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `external_reference` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `received_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `amount_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |

**Uniqueness / indexing:** (provider, external_reference) when identity is verified.

**Integrity and lifecycle:** Provider-scoped settlement reference and receipt timestamp; actual vs pending
representation unresolved; no inference from delivery; corrections preserve original fact.

Receipt facts are not a complete settlement lifecycle enum. Verified allocation and unresolved case are independent
records.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.7 `settlement_allocations`

**Purpose:** Allocation of remitted gross, fee and net amounts to financial transactions.

**Owner:** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `settlement_id` | UUID | N | — | FK → `settlements`; Domain-validated; final bounds require slice review |
| `transaction_id` | UUID | N | — | FK → `financial_transactions`; Domain-validated; final bounds require slice review |
| `gross_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `fee_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `net_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |

**Integrity and lifecycle:** Link settlement to transaction; gross/fee/net reconciliation; uniqueness and partial
allocation limits under lock; reversal and mismatch model unresolved. All changes use owning domain operations and
applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access
are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.6.8 `reconciliation_cases`

**Purpose:** Accountable investigation of mismatched or uncertain facts.

**Owner:** Finance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `entity_type` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `entity_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK |
| `reason` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `assigned_to` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Polymorphic entity reference needs scoped existence/type guard; assignee permission not
granted here; exception reason/status and resolution history; duplicate case policy. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.7 Delivery and fulfillment

Group G · 6 tables. Requirements associations (domain level, not exhaustive RTM): FR-049–054; DR-008, 011–014.
Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.7.1 `delivery_zones`

**Purpose:** Configurable serviceability charges and delivery estimates.

**Owner:** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `charge_minor` | BIGINT | N | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `active` | BOOLEAN | N | — | Domain-validated; final bounds require slice review |
| `estimated_min_days` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable |
| `estimated_max_days` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable |

**Integrity and lifecycle:** Nonnegative charge and min/max target checks; config authority per BRP; serviceability
boundaries/calendar outstanding.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.7.2 `delivery_zone_areas`

**Purpose:** Normalized district/area membership and serviceability.

**Owner:** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `zone_id` | UUID | N | — | FK → `delivery_zones`; Domain-validated; final bounds require slice review |
| `district` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `area` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `serviceable` | BOOLEAN | N | — | Domain-validated; final bounds require slice review |

**Uniqueness / indexing:** normalized serviceable area mapping OPEN.

**Integrity and lifecycle:** Zone FK; area/district normalization and unique serviceable mapping candidate; no guessed
geography.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.7.3 `shipments`

**Purpose:** Original, return or replacement consignment lifecycle and booking evidence.

**Owner:** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `exchange_id` | UUID | Y | — | FK → `exchanges`; Domain-validated; final bounds require slice review |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `provider` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `consignment_reference` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `operation_id` | TEXT | N | — | Candidate stable booking identity; scope OPEN |

**Uniqueness / indexing:** order_id WHERE ORIGINAL_OUTBOUND and not CANCELLED; provider-scoped consignment reference
when assigned (candidate).

**Integrity and lifecycle:** Order/optional exchange FK and type; baseline partial primary uniqueness; stable booking
operation reference absent; no second physical handover; provider consignment uniqueness scope.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.7.4 `shipment_items`

**Purpose:** Shipment quantities tied to their purchase or replacement source.

**Owner:** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `shipment_id` | UUID | N | — | FK → `shipments`; Domain-validated; final bounds require slice review |
| `order_item_id` | UUID | Y | — | FK → `order_items`; Domain-validated; final bounds require slice review |
| `exchange_id` | UUID | Y | — | FK → `exchanges`; Domain-validated; final bounds require slice review |
| `variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |

**Integrity and lifecycle:** Shipment/variant/baseline refs; positive quantity; same-order/exchange consistency and
type-specific baseline relationship; no duplicate consumption; return item link gap. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

Return-inbound line association has no baseline column; do not dispatch or receive based on an inferred source.
Resolve DB-A25 before affected migration.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.7.5 `shipment_addresses`

**Purpose:** Immutable shipment-specific address snapshot.

**Owner:** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `shipment_id` | UUID | N | — | FK → `shipments`; Domain-validated; final bounds require slice review |
| `address_snapshot` | JSONB | N | — | Restricted profile/contact field; scoped access and redaction |

**Integrity and lifecycle:** Shipment FK, immutable structured address snapshot; one per relevant shipment candidate;
private data handling.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.7.6 `tracking_events`

**Purpose:** Deduplicated occurrence/receipt evidence for a shipment.

**Owner:** Fulfillment. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `shipment_id` | UUID | N | — | FK → `shipments`; Domain-validated; final bounds require slice review |
| `provider_event_id` | TEXT | Y | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `event_type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `received_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** provider/manual event identity OPEN.

**Integrity and lifecycle:** Shipment FK, provider event dedup scope and manual evidence; occurred_at vs received_at;
stale events do not regress current state.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.8 After-sales

Group H · 5 tables. Requirements associations (domain level, not exhaustive RTM): FR-056–064; DR-009–013.
Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.8.1 `return_requests`

**Purpose:** Order-bound return/exchange case, reason, timing and lifecycle.

**Owner:** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `reason` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `requested_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Integrity and lifecycle:** Order FK, request timestamp, type/reason/status; seven elapsed days and exception
authority; close only obligations resolved.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.8.2 `return_items`

**Purpose:** Eligible purchased quantities claimed by a case.

**Owner:** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `return_request_id` | UUID | N | — | FK → `return_requests`; Domain-validated; final bounds require slice review |
| `order_item_id` | UUID | N | — | FK → `order_items`; Domain-validated; final bounds require slice review |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |
| `resolution` | TEXT | Y | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** Return request and original order_item FK; positive quantity; same-order check; lock
original item for overlapping active/resolved eligibility. All changes use owning domain operations and applicable
shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access are
governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.8.3 `return_evidence`

**Purpose:** Private media attached to a return item.

**Owner:** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `return_item_id` | UUID | N | — | FK → `return_items`; Domain-validated; final bounds require slice review |
| `media_id` | UUID | N | — | FK → `media_assets`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Return item/media FKs; private object only; retention after closure; authorization before
signed URL.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.8.4 `return_inspections`

**Purpose:** Actual received-item inspection and quantity disposition.

**Owner:** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `return_item_id` | UUID | N | — | FK → `return_items`; Domain-validated; final bounds require slice review |
| `sellable_quantity` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable |
| `damaged_quantity` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable |
| `rejected_quantity` | INTEGER | N | — | Nonnegative; additional cross-column guards where applicable |
| `inspector_id` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |
| `notes` | TEXT | Y | — | Restricted profile/contact field; scoped access and redaction |

**Integrity and lifecycle:** Quantities nonnegative; reconcile inspected vs actually received quantity; no duplicate
restock; decision and disposition history; partial/multiple inspections cardinality open.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.8.5 `exchanges`

**Purpose:** Same-product equal-value replacement obligation and allocation lifecycle.

**Owner:** After-sales. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `return_item_id` | UUID | N | — | FK → `return_items`; Domain-validated; final bounds require slice review |
| `replacement_variant_id` | UUID | N | — | FK → `variants`; Domain-validated; final bounds require slice review |
| `quantity` | INTEGER | N | — | CHECK > 0; aggregate eligibility where applicable |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** return item and replacement variant FK; positive quantity; same product/equal original
eligible value; allocate after inspection; link reservation and replacement shipment. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.9 Marketing and policy content

Group I · 6 tables. Requirements associations (domain level, not exhaustive RTM): FR-026, 090–094, 100; DR-003,
010–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links remain in RTM.

#### 3.9.1 `coupons`

**Purpose:** Optional discount policy, eligibility and limits.

**Owner:** Promotions. **Release:** S (FR-090–091). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `code` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `discount_type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `value` | BIGINT (candidate; type-specific units OPEN) | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN |
| `min_subtotal_minor` | BIGINT | Y | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `max_discount_minor` | BIGINT | Y | — | Exact BDT minor units; nonnegative magnitude; signed correction semantics separately governed |
| `starts_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `ends_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `usage_limit` | INTEGER | Y | — | Domain-validated; final bounds require slice review |
| `active` | BOOLEAN | N | — | Candidate enabled flag; only enhancement |

**Uniqueness / indexing:** normalized code.

**Integrity and lifecycle:** Enhancement S; type-specific value units, normalized code, valid dates/limits; enabled
state not in baseline columns; usage locking and eligibility details. All changes use owning domain operations and
applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and access
are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.9.2 `coupon_usages`

**Purpose:** Transactional coupon eligibility/usage claims.

**Owner:** Promotions. **Release:** S (FR-091). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `coupon_id` | UUID | N | — | FK → `coupons`; Domain-validated; final bounds require slice review |
| `order_id` | UUID | N | — | FK → `orders`; Domain-validated; final bounds require slice review |
| `customer_id` | UUID | Y | — | FK → `customers`; Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** order_id (candidate; release semantics OPEN).

**Integrity and lifecycle:** Enhancement S; claim with checkout; guest customer null handling and per-order
uniqueness; usage release/cancellation semantics need approval if unspecified. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.9.3 `campaigns`

**Purpose:** Optional scheduled merchandising campaign lifecycle.

**Owner:** Promotions. **Release:** S (FR-092). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `name` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `starts_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `ends_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** Enhancement S; lifecycle and validity; association to collections/products missing,
design when in scope.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.9.4 `banners`

**Purpose:** Optional validated campaign media and safe destination.

**Owner:** Content. **Release:** S (FR-093). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `media_id` | UUID | N | — | FK → `media_assets`; Domain-validated; final bounds require slice review |
| `title` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `target_url` | TEXT | Y | — | Domain-validated; final bounds require slice review |
| `position` | INTEGER | N | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** Enhancement S; media and target validation; stable position; separate from mandatory
policies.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.9.5 `content_pages`

**Purpose:** Versioned public policy and content publication, including mandatory FR-094.

**Owner:** Content. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `slug` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `title` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `content` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable |

**Uniqueness / indexing:** slug (publication version representation OPEN).

**Integrity and lifecycle:** MVP policy publication; slug and version; draft/published history and audit/editor
references incomplete; optional homepage CMS not required.

Mandatory policy display and authorized management are independent of optional CMS. The unresolved permission
candidate is not granted by this table.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.9.6 `product_reviews`

**Purpose:** Optional verified-purchase review and moderation lifecycle.

**Owner:** Catalog (candidate). **Release:** C (FR-100). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `customer_id` | UUID | N | — | FK → `customers`; Domain-validated; final bounds require slice review |
| `order_item_id` | UUID | N | — | FK → `order_items`; Domain-validated; final bounds require slice review |
| `rating` | INTEGER | N | — | Domain-validated; final bounds require slice review |
| `comment` | TEXT | Y | — | Restricted profile/contact field; scoped access and redaction |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Integrity and lifecycle:** Optional C; verified original purchased item and author association; rating
bounds/moderation and uniqueness to be designed when scheduled.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

### 3.10 Platform persistence

Group J · 7 tables. Requirements associations (domain level, not exhaustive RTM): FR-030, 055, 088–089, 099;
applicable NFRs; DR-011–014. Table-specific enforcement and mutation contracts follow; full requirement-to-test links
remain in RTM.

#### 3.10.1 `business_settings`

**Purpose:** Versioned typed configuration owned by approved business/security actions.

**Owner:** Governance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** key.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `key` | TEXT | N | — | PK; Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `value` | JSONB | N | — | Validate by business setting/attribute/measurement/discount type; exact shape OPEN |
| `version` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable |
| `updated_by` | UUID | N | — | FK → `users`; Domain-validated; final bounds require slice review |

**Integrity and lifecycle:** Key PK candidate; typed per-key validation and authorization; optimistic version/audit;
approved defaults only; history retained as needed.

Only approved policy defaults from BRP; no assumption that every timing parameter is editable.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.10.2 `audit_logs`

**Purpose:** Append-only attributable sensitive operation history.

**Owner:** Governance. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `actor_id` | UUID | Y | — | FK → `users`; Domain-validated; final bounds require slice review |
| `action` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `resource_type` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `resource_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK |
| `reason` | TEXT | Y | — | Domain-validated; final bounds require slice review |
| `request_id` | TEXT | Y | — | Domain-validated; final bounds require slice review |
| `occurred_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Integrity and lifecycle:** Append-only ordinary API behavior; actor/system attribution and scoped rebaseline
reference; redact secrets; retention and access; no application admin delete route. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.10.3 `idempotency_records`

**Purpose:** Scoped request identity and committed operation outcome.

**Owner:** Governance / coordinating operation (candidate). **Release:** MVP when required by affected slice (not
necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `principal_scope` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `operation` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `key` | TEXT | N | — | Validate nonempty and normalized where applicable; exact length/normalization OPEN |
| `request_hash` | TEXT | N | — | Hash/digest only; format, scope and rotation as applicable |
| `resource_id` | UUID | Y | — | Polymorphic reference; typed existence and scope guard; not ordinary FK |
| `result_status` | TEXT | Y | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** (principal_scope, operation, key).

**Integrity and lifecycle:** Unique (principal_scope, operation, key); canonical request hash, atomic outcome, replay
vs conflict; in-flight behavior/TTL and rebaseline result shape unresolved. All changes use owning domain operations
and applicable shared transaction in Section 5. No ordinary deletion of referenced business history. Retention and
access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.10.4 `integration_inbox`

**Purpose:** Durable external event receipt, deduplication and processing status.

**Owner:** Jobs / relevant provider module (candidate). **Release:** MVP when required by affected slice (not
necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `provider` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `event_key` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `payload` | JSONB | N | — | Versioned/minimized structured payload; no unnecessary secrets/PII |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `received_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Uniqueness / indexing:** (provider, event_key).

**Integrity and lifecycle:** Unique provider/event identity; verified baseline vs receipt distinction, dedup conflict
and processing status; minimize/redact payload; durable receipt before processing. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.10.5 `outbox_events`

**Purpose:** Business events committed atomically for durable dispatch.

**Owner:** Jobs / emitting module (candidate). **Release:** MVP when required by affected slice (not necessarily
iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `event_type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `aggregate_id` | UUID | N | — | Polymorphic reference; typed existence and scope guard; not ordinary FK |
| `payload` | JSONB | N | — | Versioned/minimized structured payload; no unnecessary secrets/PII |
| `created_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `published_at` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |

**Integrity and lifecycle:** Atomic with business writes; dispatcher creates dedup jobs and marks published in same
transaction; payload version/event identity and dispatch lag index candidates. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.10.6 `background_jobs`

**Purpose:** Durable scheduled work, attempts and recoverable claim lifecycle.

**Owner:** Jobs. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `type` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `deduplication_key` | TEXT | N | — | Stable accountable operation/reference; uniqueness scope as specified below; no invented external format |
| `payload` | JSONB | N | — | Versioned/minimized structured payload; no unnecessary secrets/PII |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `run_at` | TIMESTAMPTZ | N | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `attempts` | INTEGER | N | 0 (candidate) | Nonnegative; additional cross-column guards where applicable |
| `lease_until` | TIMESTAMPTZ | Y | — | Absolute instant; distinguish event occurrence from receipt/creation |
| `lease_token` | UUID | Y | — | Candidate fencing token; renew/complete with matching lease |

**Uniqueness / indexing:** deduplication_key scope OPEN.

**Integrity and lifecycle:** Deduplication key, run_at, status, attempts, lease_until; missing lease_token/fencing,
bounded retry and next execution fields; SKIP LOCKED claim and guarded completion. All changes use owning domain
operations and applicable shared transaction in Section 5. No ordinary deletion of referenced business history.
Retention and access are governed by Section 7.1 and AUT.

Lease token candidate is not a chosen retry contract. Completion/renewal must compare current lease identity and
state; expired worker cannot overwrite successor.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

#### 3.10.7 `notifications`

**Purpose:** Business-event message identity and delivery status.

**Owner:** Notifications. **Release:** MVP when required by affected slice (not necessarily iteration 1). **PK:** id.

| Column | PostgreSQL type | Null | Default | Key / validation / meaning |
| --- | --- | --- | --- | --- |
| `id` | UUID | N | UUID generation (candidate; strategy OPEN) | PK; Domain-validated; final bounds require slice review |
| `recipient_reference` | TEXT | N | — | Restricted profile/contact field; scoped access and redaction |
| `event_id` | UUID | N | — | Logical event identity; FK to retained outbox event is candidate only; retention dependency OPEN |
| `channel` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |
| `template` | TEXT | N | — | Domain-validated; final bounds require slice review |
| `status` | TEXT | N | — | Validated domain code; exact enum representation not frozen; WFS/SRS govern |

**Uniqueness / indexing:** (event_id, recipient_reference, template).

**Integrity and lifecycle:** Business event+recipient+template dedup baseline; delivery attempt/error history and
privacy; no notification failure invalidates committed purchase.

**Physical status:** Proposed dictionary; finalize FK actions, nullability, defaults and applicable constraints in the
reviewed migration. Preserve required history and resolve table-specific gaps before implementation.

## 4. Integrity and Query Design

### 4.1 Keys, checks and uniqueness

These examples express selected integrity requirements and remain unexecuted design sketches. SQL-only constraints
must be tracked in migration tests; do not assume ORM model declaration alone implements them. The shipment predicate
includes all non-cancelled original outbound shipments, including terminal delivered/RTO history. It must not allow a
second physical dispatch. Do not loosen it to merely active shipment without explicit review.

#### Inventory constraints

```sql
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

#### Unique business identifiers

```sql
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

#### Primary shipment constraint

```sql
CREATE UNIQUE INDEX one_primary_shipment
ON shipments (order_id)
WHERE type = 'ORIGINAL_OUTBOUND'
  AND status <> 'CANCELLED';
```

### 4.2 Cross-table integrity and indexes

#### Additional integrity rules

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

#### Query and index candidates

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

#### Cross-table enforcement details

- `products.created_at`, `orders.created_at`, `stock_movements.created_at` appear in index proposals but not principal
  columns. DR-011 supports adding timestamps; final dictionary must specify clock, type, default and event semantics.
  `occurred_at` is not automatically creation time.
- The product dictionary has no base price, but positive product/variant price CHECK is named. Price is variant-level
  unless separate product price has justified meaning; don't introduce duplicated mutable price.
- Unique constraints already create supporting indexes; avoid redundant SKU/slug indexes. FK lookup indexes, job lease
  recovery, audit/pagination and financial reconciliation indexes are candidates driven by actual queries; do not
  blindly index every FK or JSONB field.
- Nullable provider references/manual COD need explicit identity strategy: NULL semantics must not defeat dedup or
  collapse multiple genuine transactions. Keys must be correctly scoped to provider/environment/operation where
  applicable.
- Signed stock deltas cannot obey a blanket positive quantity constraint. Quantities of purchased/reserved/received
  units positive; counters nonnegative; movement deltas signed. Refund/settlement corrections must preserve type/sign
  meaning.
- Cross-row totals, cycle prevention, exact source-line/variant consistency and multi-row allocations need
  locks/transactional validation, not invalid cross-table CHECK assumptions.
- Consider partial unique indexes for active customer carts and source-line allocations, only after defining
  lifecycle/cardinality. Reservation exactly-one-source CHECK plus FKs does not prove order/variant correspondence.
- Search uses `pg_trgm` and normalized text/full-text evaluation; filter by published eligible products, stable
  ordering and cursor tie-breaker; verify query plan under seeded realistic volume. Search availability is read-only
  and never allocation authority.
- All candidate indexes remain unbenchmarked. Test uniqueness and query plans in real PostgreSQL; use EXPLAIN
  (ANALYZE, BUFFERS) on safe read/test workloads, avoid blindly executing mutating plans in production.

#### Additional SQL sketches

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
primary media selection, validate exactly one suitable public, available primary product image at publication;
proposed `is_primary` partial uniqueness handles at-most-one only, not completeness.

### 4.3 Referential actions and historical snapshots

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
EXPLAIN ANALYZE on representative synthetic data; pg_trgm and query-plan targets require compatibility and
measurement. Never use index existence as performance evidence.

FK update/delete action policy is intentionally not inferred from an ERD. For each migration, specify the referenced
key and ON DELETE/ON UPDATE behavior, test forbidden deletion and verify the PostgreSQL catalog. Immutable UUID
identifiers must not be reassigned. RESTRICT/NO ACTION are the review baseline for historical business references;
choose CASCADE, SET NULL or association cleanup only with an explicit lifecycle justification. An anonymized identity
must not erase orders, financial facts, movements or actor accountability. Polymorphic resource references require
application validation because they are not database FKs.

## 5. Transactions and Concurrency

### 5.1 Atomic boundaries and lock mechanisms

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

```sql
UPDATE stock_balances
SET reserved = reserved + $2,
    version = version + 1
WHERE variant_id = $1
  AND $2 > 0
  AND on_hand - reserved >= $2
RETURNING variant_id, on_hand, reserved;
```

### 5.2 Checkout and idempotent operations

```text
PlaceOrder(command):

  Establish authorized customer or guest cart/checkout context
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

Default READ COMMITTED, explicit locks and conditional writes; consider SERIALIZABLE only for justified predicates
with bounded retry. Global lock ordering across cart/order/payment/refund/stock/return/coupon/approval remains open;
reviewed database design may propose a dependency ordering and require a lock graph review and spike evidence, not
assert deadlock freedom. Sorted variant IDs is specified for multi-SKU updates. Lock acquisition and shared
transaction propagation through Prisma services must be tested (SPIKE-002/003). No external HTTP while holding a DB
transaction. Retrying local serialization/deadlock is distinct from repeating an uncertain external action. Retry
preserves idempotency key and canonical payload hash.

### 5.3 Shared transaction and lock ordering

Proposed local lock protocol (not globally approved): establish idempotency claim and operation intent, lock the
relevant mutable aggregate(s), then dependent facts and allocation scopes; sort same-type identifiers
deterministically. For checkout, protect cart, authoritative quote/catalog and stock rows ordered by variant ID;
coupon locking must agree with cancellation and refund paths if enabled. For existing orders, consider order →
payment/attempt or shipment/return → original item/refundable scope → stock rows; the exact order of overlapping
return/refund/stock/coupon locks must be reviewed using a lock graph. Never acquire a second conflicting aggregate in
reverse order. Do not treat this tentative ordering as a proven deadlock-free global order. SPIKE-003 verifies shared
transaction rollback across module calls and lock graph before affected paths are implemented.

At READ COMMITTED, issue conditional updates and inspect affected rows. A 0-row reserve means failure and whole local
transaction rollback; never retain partial order allocations. Lock the authoritative transaction or a single agreed
refundable-scope row before summing successful and committed pending refunds. Every writer in that scope must acquire
the same lock; otherwise concurrent SUM checks race. Lock original order item before return quantity calculation.
Protect the actual current price/variant eligibility while finalizing checkout; quote mismatch requires
reconfirmation. Exact price locking/revision strategy remains DB-A15. Use bounded retries for transient
deadlock/serialization failures only after rolling back the entire local transaction; preserve idempotency identity
and revalidate state. Retry policy/backoff limits are implementation decisions. Unknown external outcomes are not
eligible for blind retry.

### 5.4 Durable processing and independent state

Candidate job claim (not executable contract): select due eligible rows using `FOR UPDATE SKIP LOCKED` in a short
transaction, mark claim with fresh lease identity and expiry, commit, then run external work. Renew/complete only when
job ID, status and current lease identity match. Expired lease recovery must reconcile uncertain external effect
before repeating an external operation. Persist external reference before invocation where applicable. Dispatcher
inserts deduplicated jobs and marks outbox published in the same local transaction; inbox commits receipt before
verified processing, but receipt is not evidence of payment. Duplicate event with inconsistent content goes to
reconciliation rather than silently accepting a conflicting fact. At-least-once delivery requires idempotent handlers;
no exactly-once external guarantee. SPIKE-005 validates crash/lease/replay paths.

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

## 6. Monetary and Valuation Design

### 6.1 Precision and allocation

ADR-007 and ADR-025 govern representation and valuation; Business Rules and SRS DR-010/015 govern financial behavior.
BIGINT integer BDT minor units, API decimal string, TypeScript bigint. Validate representable bounds, currency and
quantity before persistence. Avoid float for arithmetic; check overflow on multiplication/sums. Order total = subtotal
− discount + shipping; original item totals and allocation reconcile exactly. Percentage amount half-up before
allocating; distribute remaining minor units by largest remainder and stable order-item ID. Preserve line discount and
deterministic original unit net values for partial quantity refunds. Example: Panjabi 180000 minor, T-shirt 120000,
discount 30000 split 18000/12000; shipping 7000, collected 277000, Panjabi refund 162000 before eligible shipping. A
unit-level residual algorithm and precise cost residual handling are open design choices: propose and test with
odd-minor-unit quantities, not silently make them binding.

Weighted-average cost on stock receipt is approved, but exact rounding, zero-stock case, cost basis for eligible
returned units, residual valuation and write-off treatment need design decisions. Proposed evaluation: compare
maintaining exact total cost basis vs rounded per-unit average with residual tracking; preserve the selected
average_cost_minor and order purchase-time cost snapshot. Do not infer tax, statutory accounting, FIFO or profit
targets. Recognize gross merchandise at delivery; returns as later adjustments; COGS reversal only eligible sellable
restoration; verified payment collections and reconciled settlements separate. No recognition ledger table is
selected: candidate event-backed facts or derived query from immutable records, assess auditability and
reproducibility before selecting. Time intervals start inclusive/end exclusive in Asia/Dhaka mapped to absolute
instants. Reports optional S/C, underlying facts required M.

| Line | Gross minor | Allocated discount minor | Net minor |
| --- | ---: | ---: | ---: |
| Panjabi | 180000 | 18000 | 162000 |
| T-shirt | 120000 | 12000 | 108000 |
| Total | 300000 | 30000 | 270000 |

Shipping 7000; total 277000. Panjabi merchandise refund 162000 before separate applicable shipping treatment. Compute
percentage discount half-up in minor units; floor each proportional share and distribute remaining minor units in
descending remainder order, stable order-item identifier tie-breaker. Sum allocations exactly to total discount. A
candidate unit allocation for a net 1000 minor across 3 units is 334,333,333 using a stable unit ordinal, but the
exact stable representation and selection across repeated partial returns remain OPEN (DB-A22); never silently round
each return independently or refund above original net. Calculate
`remaining = verified refundable collected - successful refunds - committed pending refunds`, within both original
transaction and eligible item limits. Do not confuse a pending execution and an additional liability.

### 6.2 Inventory cost and recognition

Candidate receipt calculation prior to rounding:
`(prior sellable quantity × prior exact unit cost + receipt quantity × receipt cost) / resulting sellable quantity`.
ADR-025 selects moving weighted-average, not FIFO. Exact residual valuation and zero-stock/return treatment remain
OPEN (DB-A12). Compare total-basis representation to rounded unit cost with residual; retain cost snapshot at purchase
and use verified delivery as sales recognition. Do not use current catalog cost for historical COGS. Record later
return adjustments separately; reverse COGS only for eligible sellable restoration, not damaged goods. Report
collections and settlement evidence separately. Period boundaries start-inclusive/end-exclusive in Asia/Dhaka
converted to instants. No complete statutory accounting model; tax treatment unresolved. Advanced reports S/C,
underlying transaction facts M.

## 7. Lifecycle and Migration

### 7.1 Retention, access and cleanup

- Inbox dedup and verified provider evidence, outbox inserted in atomic local business transaction, dispatcher creates
  deduplicated jobs and marks dispatched in one local transaction. Queue is at-least-once, not exactly-once. Jobs use
  SKIP LOCKED, expiry/lease token guard, unknown provider outcomes reconciled; token missing in baseline column list,
  add candidate fencing field and lifecycle spec. Persist retry attempts and result history only as necessary, redact
  payloads, define retry/dead-letter/reconciliation ownership.
- Identity/session tokens hashed, MFA secret encrypted; public/private media metadata and object ownership, no binary
  file columns; short-lived authorized signed URL; orphan cleanup must not delete attached evidence. Data
  classification from DR/SRS (public/internal/confidential/financial/restricted); least privilege DB accounts,
  migrations vs runtime access candidate, backups encrypted off-host. Staff grants explicitly governed by AUT; SQL
  grants are not equivalent to application business roles. Authorization retains 19 pending action decisions. Required
  functionality stays in scope; do not create broad seeded privileges to unblock migration.
- Business Rules retention baseline: guest carts 30 days inactivity, logs 30 days, security/business audit at least
  180 days demo, return evidence 90 days after case closure unless unresolved, historical transactions demo lifecycle.
  Daily backup 7 daily + 4 weekly, encrypted off-host, RPO ≤24h, RTO ≤4h targets. No statutory compliance claim.
  Governed anonymization preserves facts and IDs, not arbitrary hard delete. Backup restore requires compatible
  migrations, restrict writes, validate balances and reconcile provider facts before resuming.
- Seed fixtures synthetic only; predefined roles and explicit approved permission grants, safe privileged bootstrap
  unresolved (SPIKE-006), no production secrets or live payment data. Migration sequence by vertical slice, clean
  apply and upgrade test, separate deploy migration step; no assumed rollback of destructive schema. Keep DB
  version/extension pinning and ORM compatibility as SPIKE-001 outputs. These requirements need
  implementation-specific evidence.

| Class | Examples | Required handling |
| --- | --- | --- |
| Public | Published product fields, public media | Publish only valid catalog/content; no private object leakage |
| Confidential | Customer addresses, contacts, order/evidence | Resource-scoped access, private responses, governed anonymization |
| Restricted credentials | Password hashes, token hashes, encrypted MFA secrets | Never plaintext; restrict DB/log exposure; Security Design controls |
| Financial/audit | Transactions, refunds, settlements, audit | Authorized access, append facts, no ordinary delete/overwrite |
| Internal operations | Jobs, integration payloads, settings | Minimize data, redaction, dedup, authorization and approved settings only |

SQL runtime access and migration accounts should be separated (candidate operational design); app authorization
remains per AUT, not database grants. Retention exceptions for unresolved matters and legal review must be explicit.
Backup restoration must not inadvertently replay external actions; reconcile durable operation identity and provider
facts first.

### 7.2 Migration, recovery and verification

The [initial identity and catalog schema handoff](initial-schema-handoff.md) records I02 physical mappings,
migration order and the candidate constraint rehearsal.

#### Incremental migration sequence (candidate)

| Increment | Schema work | Gate |
| --- | --- | --- |
| Foundation | Identity/access, governance, migration tooling and initial durable-operation primitives | SPIKE-001/003; secure seed decision pending; no candidate grants |
| Catalog & inventory | Media, catalog, stock balance/movement; category/variant constraints | SPIKE-002/007; cost representation and publication validation |
| Thin COD vertical slice | Cart, checkout, orders, reservations, delivery zones, initial payment obligation | Atomic last-unit/rollback and idempotency tests, not full MVP |
| Commerce and fulfillment | Payment attempts/transactions, inbox/outbox/jobs, shipments/tracking, settlement | SPIKE-004/005; identity and deadline decisions, courier mock |
| After-sales | Return requests/items/inspection/evidence, exchanges/refunds | Quantity and committed-refund race tests, precise money allocation |
| Admin, quality and release | Policy content/settings, audit and missing mandatory operational data, restore | SPIKE-006/008; required NFR/DR/EIR/FR evidence |
| Enhancement | Coupon/campaign/banner, optional notes/wishlist/reviews when scheduled | Approved S/C scope; no mandatory day-one migrations |

Dependencies can require earlier creation of referenced tables; split migrations or add constrained links only when
both sides exist. Cross-group dependencies such as reservations referencing order items or exchanges and refund
obligations referencing return requests are handled by reviewed migration order, not by leaving live data
unconstrained. The exact migration plan is implementation-stage work. Apply migrations to empty and previous-version
synthetic DBs; review destructive changes, use expand/backfill/validate/contract where applicable; take verified
backup before risky migration. Rollback application and database strategy separately; destructive down migrations are
not assumed safe. Verify actual catalog and drift, then restore off-host backup in isolated environment. Never migrate
real customer or production data in the portfolio environment.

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
deployment validate respective slices. See SRS AC and WFS SA-TC references, [Test Plan](../07-quality/test-plan.md)
for full test plan; use real PostgreSQL, not SQLite or mocks for locking. Execution evidence must be recorded during
implementation.

### 7.3 Data obligations and pending decisions

#### Data requirement coverage

| ID | Effective requirement |
| --- | --- |
| DR-001 | Products, variants, users, orders and financial operations shall have stable unique identifiers. |
| DR-002 | Every sellable variant shall have a unique SKU and reference its associated product. |
| DR-003 | Product data shall include name, description, category, attributes, pricing, publication status and relevant media. |
| DR-004 | Inventory data shall preserve current balances and historical stock movements. |
| DR-005 | Orders shall preserve immutable purchase-time product names, SKUs, variant attributes, quantities, unit prices, discounts and address information. |
| DR-006 | Payment records shall preserve amount, currency, status, order association and provider references where applicable. |
| DR-007 | Refund records shall preserve the original payment association, approved amount, reason, status and authorization information. |
| DR-008 | Shipment records shall preserve consignment references, shipment type, address snapshots and tracking history. |
| DR-009 | Return and exchange records shall reference the original order items and applicable quantities. |
| DR-010 | Financial calculations shall use exact decimal or integer minor-unit representations rather than imprecise floating-point arithmetic. BDT values shall have two decimal places; percentage amounts shall be rounded half up to the nearest minor unit before allocation. Proportional eligible-item discount allocation shall distribute residual minor units by largest remainder with a stable order-item identifier tie-breaker, preserving the total. net allocated per-unit purchase values shall support partial refunds. |
| DR-011 | Operational records shall preserve reliable creation timestamps and relevant modification history. |
| DR-012 | Critical administrative records shall identify the responsible staff actor, action, affected resource and timestamp. |
| DR-013 | Historical transactional records shall not be permanently deleted by ordinary application operations. |
| DR-014 | Demo and test datasets shall use synthetic identities, addresses, orders and financial records. |
| DR-015 | Financial reports shall preserve applicable purchase-time merchandise cost snapshots and recognition event timestamps, and distinguish sales, refunds, collections and settlements. sales facts and later adjustments shall remain identifiable; COGS reversal shall require eligible sellable returns with corresponding inventory restoration. The underlying financial facts shall be retained even when advanced reporting is deferred. |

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

#### Invariant enforcement

The BRP remains the normative invariant authority. The invariant statements identify persistence enforcement
obligations, not a second editable policy register. Every invariant needs an enforcement mechanism and real database
or domain test.

| Invariant ID | Invariant | Proposed enforcement focus |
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

| CR | target set | Persistence implications | Remaining design work |
| --- | --- | --- | --- |
| CR-001 | FR-033–037, FR-044 | 15-minute initiation, unresolved reconciliation every 5 min, 60-minute escalation, late/excess transaction facts; do not release on timeout | Distinct deadline/status timestamps, active allocation link, escalation dedup, reconciliation identity; no terminal reopen |
| CR-002 | FR-043, FR-078 | Pending COD expiry after 24 elapsed hours, confirmed allocation retained | Confirm vs expiry atomic race, scheduled job keyed by order |
| CR-003 | FR-045, FR-046 | Manager packed exception only before physical handover and booking resolved | Order/shipment state guards, actor audit, cancel vs dispatch lock order; AUT grants not widened |
| CR-004 | FR-057, FR-060–063 | Lock original item; inspection before replacement reservation; same product/equal-value | Purchase-item linkage, inspection disposition consistency, unit value comparison and replacement history |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | Exact BDT BIGINT; half-up percentage then proportional largest remainder, original allocated unit value and pending commitments | Deterministic unit remainder, monetary bounds, separate shipping/return costs, obligation and refund execution link |
| CR-006 | FR-021, FR-022 | Atomic cart merge with source conversion identity, revalidate price/eligibility and cap quantity | Lock order, conflict/replay outcomes, guest credential lifecycle |
| CR-007 | FR-084, FR-085 | Current scoped authorization, no self-escalation, separate approval and audit | Approval lifecycle/seed, stale grant checks, DB service roles; unresolved candidate grants still denied |
| CR-008 | FR-095–097, DR-015 | Event-based recognition, purchase cost snapshot, later return adjustments, collection ≠ settlement, Asia/Dhaka periods | Recognition facts and timestamps, immutable adjustments, cost reversal/rounding, report queries optional but underlying records mandatory |

Workflows defines eight independent logical domains: order, overall payment position, payment attempt, reservation,
shipment, return request, refund, settlement. Map each to stored vs derived representation and documented transitions;
do not add a combined order/payment/shipment status. Order and shipment states from WFS must remain distinct.
`payments` has no payment-position status column; evaluate derived aggregate vs persisted projection with
transaction/rebuild semantics. The settlement dictionary has no exhaustive state enum; do not invent binding enum.
Refund obligation vs execution, retry/reconciliation and case closure are separate concepts; final representation
pending. Use version/current-state conditional writes and event histories where applicable, not arbitrary admin status
edits.

DB-A01–044 are implementation gates owned by Project Owner and the relevant module. A documented logical model does
not close the executable-schema gate. Review types, keys, referential actions, indexes, clocks and transaction
contracts before the affected migration; attach actual DDL/catalog and test evidence when available.

| ID | Severity | Gap | Resolution / acceptance | Gate |
| --- | --- | --- | --- | --- |
| DB-A01 | Critical | Physical schema is not implemented | Validate the 70-table dictionary against reviewed migrations, including types, nullability, defaults and FKs | Each affected migration |
| DB-A02 | High | Relationship implementation requires validation | Verify proposed ERD cardinality against FK nullability and uniqueness in reviewed migrations | Each affected migration |
| DB-A03 | High | Index timestamps omitted from register | Add candidate timestamp dictionary tied to DR-011; distinguish occurred vs created | Database Design / migration review |
| DB-A04 | High | Product price CHECK vs no product price | Enforce variant price; confirm if any product-level price needed | Catalog |
| DB-A05 | High | Variant attribute-value belongs to correct attribute not guaranteed | Composite integrity/transaction guard; option-key canonicalization | Catalog |
| DB-A06 | High | Category cycle prevention not a row CHECK | Serialized hierarchy update and cycle test | Catalog |
| DB-A07 | Medium | Primary image representation missing | Design product_media primary selection and publication completeness | Catalog |
| DB-A08 | High | Archive and FK cascade risks | Specify deletion matrix; restrict order/financial references | Database Design / migration review |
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
| DB-A24 | Critical | Shipment primary predicate non-cancelled includes history | Preserve the specified partial index and one actual dispatch guard | Fulfillment |
| DB-A25 | High | Shipment item source and same-order constraints incomplete | Define type-specific association incl. return inbound and replacement | Fulfillment/after-sales |
| DB-A26 | High | Tracking event dedup and stale ordering | Provider/manual identity, evidence, current-state guard | Fulfillment |
| DB-A27 | Critical | Overlapping return quantities and restock duplication | Lock original item; inspect actual received quantities; disposition dedup | After-sales |
| DB-A28 | High | Inspection quantity/cardinality and RTO reference gaps | Model partial inspection and source reference without double restoration | After-sales |
| DB-A29 | High | Settlement enum/cardinality and partial allocations absent | Model verified allocations and reconciliation; no new binding enum | Finance |
| DB-A30 | High | Reporting event fact representation not selected | Preserve delivery/cost/return/collection/settlement timestamps and immutable adjustments | Finance |
| DB-A31 | High | Background lease fencing field missing | Lease token guarded completion and recovery, outbox dedup | SPIKE-005 |
| DB-A32 | High | Audit actor provenance and polymorphic links | Explicit system vs staff actor, scoped resolution, redaction | Foundation/Security Design |
| DB-A33 | Critical | Privileged approval requester/approver and seed bootstrap | No unresolved grant effective; decide exact approver/seed and transactional validation | Owner / SPIKE-006 |
| DB-A34 | High | Credential lifecycle and guest grant consumption | Hashed one-time tokens, expiry/revoke, session audience scope | SPIKE-006 |
| DB-A35 | High | Policy content MVP vs optional CMS | Persist publication/version/editor audit, avoid mandatory banner/campaign tables | Content |
| DB-A36 | Medium | Coupon usage status/eligibility not fully modeled | Defer enhancement; define approved semantics before migration | v1.1 |
| DB-A37 | Medium | Wishlist/review and notes scope | Preserve approved optional priorities; no mandatory migration | Enhancement |
| DB-A38 | High | Data retention and anonymization unresolved legally | Preserve demo policy and necessary historical facts; separate legal review | Security Design/operations |
| DB-A39 | High | Private media/settlement evidence relation incomplete | Object metadata/reference integrity and cleanup; signed URLs auth | SPIKE-007 |
| DB-A40 | Medium | Search and indexes unbenchmarked | Evaluate pg_trgm/normalized search and stable pagination using realistic queries | Catalog/QA |
| DB-A41 | High | Prisma SQL feature compatibility and drift | Pin versions, version-controlled SQL constraints, inspect actual DB catalog | SPIKE-001 |
| DB-A42 | High | Migration/restore evidence absent | Clean/upgrade/restore tests, backup and staged deployment gate | SPIKE-008/QA |
| DB-A43 | High | Delivery zone/calendar and tax unspecified | No invented geography, statutory tax or working-day rules | Owner / affected slice |
| DB-A44 | High | No actual database/runtime tests | Plan verification matrix, evidence pending; no production readiness claim | [Test Plan](../07-quality/test-plan.md) |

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
| [API Design](api-design.md) | Operation contracts and interface gaps |
| [Security Design](security-design.md) | Threats, controls and security verification |
| [Architecture Decision Records](adr/README.md) | Decision rationale, consequences and revisit criteria |
| [Engineering Standards](engineering-standards.md) | Engineering conventions and delivery gates |

[UI/UX Specification](../05-design/ui-ux-specification.md) and [Design System](../05-design/design-system.md) define
views and reusable design contracts. [Development Plan](../06-planning/development-plan.md),
[Product Backlog](../06-planning/product-backlog.md) and
[Risk and Decision Register](../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../07-quality/test-plan.md) defines verification strategy and acceptance gates. Implementation evidence
belongs to the relevant test and release records.
