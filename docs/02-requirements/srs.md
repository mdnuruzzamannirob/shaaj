# SHAAJ — Software Requirements Specification

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-SRS-001 |
| Requirement baseline | Initial specification, including approved CR-001–008 planning decisions |
| Version | 1.0 |
| Status | Approved |
| Owner | Project Owner / Solo Developer |
| Phase | 03 — Requirement Engineering |
| Prepared | 12 December 2026 |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

Version 1.0 is the approved first issue of this document.

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes the documented scope and decisions. Implementation and release acceptance require the evidence
specified for their applicable milestones.

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose, audience and scope](#11-purpose-audience-and-scope)
  - [1.2 Requirement language and identifiers](#12-requirement-language-and-identifiers)
  - [1.3 Interpretation conventions](#13-interpretation-conventions)
  - [1.4 Related documents](#14-related-documents)
- [2. Product Context](#2-product-context)
  - [2.1 Product perspective and context](#21-product-perspective-and-context)
  - [2.2 System boundary](#22-system-boundary)
  - [2.3 Actors](#23-actors)
  - [2.4 Functional modules](#24-functional-modules)
  - [2.5 Constraints and dependencies](#25-constraints-and-dependencies)
- [3. Release Scope](#3-release-scope)
  - [3.1 Requirement inventory](#31-requirement-inventory)
  - [3.2 Release sequence](#32-release-sequence)
  - [3.3 Out-of-scope capabilities](#33-out-of-scope-capabilities)
  - [3.4 Release acceptance obligations](#34-release-acceptance-obligations)
- [4. Functional Requirements](#4-functional-requirements)
  - [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management)
  - [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery)
  - [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management)
  - [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement)
  - [4.5 MOD-05 Payment management](#45-mod-05-payment-management)
  - [4.6 MOD-06 Order management](#46-mod-06-order-management)
  - [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management)
  - [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management)
  - [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration)
  - [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management)
  - [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration)
  - [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting)
  - [4.13 Acceptance and dependency interpretation](#413-acceptance-and-dependency-interpretation)
- [5. Non-Functional Requirements](#5-non-functional-requirements)
  - [5.1 Performance](#51-performance)
  - [5.2 Security](#52-security)
  - [5.3 Reliability and data integrity](#53-reliability-and-data-integrity)
  - [5.4 Usability and accessibility](#54-usability-and-accessibility)
  - [5.5 Localization and compatibility](#55-localization-and-compatibility)
  - [5.6 Maintainability and testability](#56-maintainability-and-testability)
  - [5.7 Backup, observability and recovery](#57-backup-observability-and-recovery)
  - [5.8 Privacy and SEO](#58-privacy-and-seo)
  - [5.9 Quality measurement and approved supporting constraints](#59-quality-measurement-and-approved-supporting-constraints)
  - [5.10 Unresolved measurement parameters](#510-unresolved-measurement-parameters)
- [6. Data and External Interface Requirements](#6-data-and-external-interface-requirements)
  - [6.1 Data requirements](#61-data-requirements)
  - [6.2 External interface requirements](#62-external-interface-requirements)
- [7. Acceptance and Traceability](#7-acceptance-and-traceability)
  - [7.1 Cross-cutting business constraints](#71-cross-cutting-business-constraints)
  - [7.2 Acceptance scenarios and verification](#72-acceptance-scenarios-and-verification)
  - [7.3 Requirement and verification links](#73-requirement-and-verification-links)
- [8. Open Requirements and Change Control](#8-open-requirements-and-change-control)
  - [8.1 Unresolved obligations and dependencies](#81-unresolved-obligations-and-dependencies)
  - [8.2 Change and baseline management](#82-change-and-baseline-management)
  - [8.3 Specification review](#83-specification-review)
- [References](#references)
- [Appendix A — Planning Decisions](#appendix-a--planning-decisions)
  - [A.1 Mandatory policy management](#a1-mandatory-policy-management)
- [Appendix B — Approved Requirements Decisions](#appendix-b--approved-requirements-decisions)
- [Appendix C — Supporting References](#appendix-c--supporting-references)
- [Appendix D — Glossary](#appendix-d--glossary)

## 1. Introduction

### 1.1 Purpose, audience and scope

This specification defines observable behavior and constraints for the SHAAJ portfolio product. The owner, developer,
designer and reviewer use it to determine release obligations and verification intent. The project models a fictional
Bangladeshi apparel retailer with a customer storefront and restricted staff operations.

Business Rules owns policies and invariants. This document owns effective FR, NFR, DR and EIR statements and
priorities. Workflows defines state transitions and Authorization defines grants. The RTM connects these artifacts to
planned work and verification evidence.

### 1.2 Requirement language and identifiers

`Shall` denotes required behavior when the requirement is within the approved release. M = Must, S =
Should, C = Could; conditional S/C features are not MVP obligations. IDs: BO business objective; BREQ business
requirement; BR business rule; FR functional requirement; NFR non-functional requirement; DR data requirement; EIR
external interface requirement; UC use case; US user story; AC acceptance criterion; TC test case; INV invariant; RD
requirement decision; OI open issue; CR change request; OSR out-of-scope requirement. Requirements derive from the
initial brief, approved simulated business decisions, secondary research and scenario analysis, not actual client
interviews or commercial records. No real merchant or customer data is required.

### 1.3 Interpretation conventions

This first specification includes the agreed business rules and planning decisions. Specific clause conditions govern
their applicable scenarios. Pending technical details require a documented decision before dependent implementation.
Requirement IDs identify current obligations and provide stable navigation from the RTM.

### 1.4 Related documents

[Project Charter](../01-product/project-charter.md) , [Business Requirements](../01-product/business-requirements.md)
, [Business Rules](../01-product/business-rules.md) and [RTM](traceability-matrix.md) define the principal context and
links. Analysis, architecture and test-planning references remain linked to their available baseline editions while
the remaining project documents are prepared.

## 2. Product Context

### 2.1 Product perspective and context

SHAAJ supports product discovery, variant selection, purchase, payment, order tracking and after-sales, together with
authorized staff management of catalog, inventory, orders, finance, shipments, customers, policies and audit. Optional
marketing/reporting capabilities follow release priorities. SHAAJ is not itself a bank, payment gateway or courier.

```mermaid
flowchart LR
  G[Guest and registered customers] <--> S[SHAAJ storefront and administration]
  A[Authorized business staff] <--> S
  S <--> P[Payment provider or simulation]
  S <--> C[Pathao sandbox or mock/manual courier]
  S --> N[Notification provider or test mailbox]
  S <--> M[Media storage interface]
```

Conceptual context reconstructed from approved actor and interface inventories; not deployment architecture.

### 2.2 System boundary

| Inside SHAAJ | Outside SHAAJ |
| ------------------------------ | ------------------------------- |
| Customer storefront | Bank and MFS networks |
| Administration portal | Payment gateway infrastructure |
| Product catalog | Courier infrastructure |
| Inventory management | Manufacturing |
| Cart and checkout | Supplier manufacturing systems |
| Order processing | Physical retail POS |
| Payment records | Complete accounting systems |
| Shipment records | External social media platforms |
| Return and exchange management | Native mobile applications |
| Marketing and reporting | Multi-vendor marketplace |

### 2.3 Actors

| Actor ID | Actor | Responsibility |
| -------- | --------------------- | -------------------------------- |
| ACT-001 | Guest Visitor | Browse, search, guest checkout |
| ACT-002 | Registered Customer | Shopping, profile, order history |
| ACT-003 | Business Owner | Business oversight |
| ACT-004 | Store Manager | Overall store operations |
| ACT-005 | Catalog Manager | Products and collections |
| ACT-006 | Inventory Manager | Stock operations |
| ACT-007 | Order Operator | Order fulfillment |
| ACT-008 | Marketing Manager | Promotions and content |
| ACT-009 | Customer Support | Customer service and returns |
| ACT-010 | Finance Operator | Payment, refund and settlement |
| ACT-011 | System Administrator | Staff access and configuration |
| ACT-012 | Payment Provider | External payment events |
| ACT-013 | Courier Provider | Shipment and delivery events |
| ACT-014 | Notification Provider | Transactional communication |

Actor, user account and assigned role are distinct. Staff may hold multiple roles, subject to authorized assignment
and resource/state guards. These are simulated operating roles, not separate developers.

### 2.4 Functional modules

| Module | Functional group | Requirements |
| ------ | ---------------------------------------- | ------------- |
| MOD-01 | Identity and customer account management | FR-001–FR-008 |
| MOD-02 | Storefront and product discovery | FR-009–FR-016 |
| MOD-03 | Shopping cart management | FR-017–FR-022 |
| MOD-04 | Checkout and order placement | FR-023–FR-030 |
| MOD-05 | Payment management | FR-031–FR-039 |
| MOD-06 | Order management | FR-040–FR-048 |
| MOD-07 | Shipping and delivery management | FR-049–FR-055 |
| MOD-08 | Return, refund and exchange management | FR-056–FR-064 |
| MOD-09 | Product catalog administration | FR-065–FR-073 |
| MOD-10 | Inventory management | FR-074–FR-081 |
| MOD-11 | Staff access and customer administration | FR-082–FR-089 |
| MOD-12 | Marketing, content and reporting | FR-090–FR-100 |

These groups are logical capabilities, not separate services. Customer-facing areas include storefront, account,
discovery, product details, cart, checkout/payment, orders and after-sales. Administrative areas include dashboard,
catalog, inventory, orders, finance, delivery, customers, returns, marketing, content, reports, access control,
settings and audit; conditional features retain their priority.

### 2.5 Constraints and dependencies

Bangladesh-only serviceable delivery, BDT, English interface with Bengali Unicode support, Asia/Dhaka business
timezone, one warehouse, one primary outbound shipment per order, guest and account checkout. Synthetic demonstration
data; online payment via deterministic mock or sandbox and courier Pathao sandbox or mock/manual operations. Actual
commercial operation, statutory compliance, live courier and live payments are excluded from the portfolio release.
Technology choices, external access, exact physical schema and API contracts require design and validation;
they are not implied by this SRS.

## 3. Release Scope

### 3.1 Requirement inventory

| Category | Count | Applicability |
| -------- | ----: | ----------------------------------------- |
| FR | 100 | 86 M, 11 S, 3 C |
| NFR | 50 | Applicable quality obligations/targets |
| DR | 15 | Applicable data obligations |
| EIR | 6 | Applicable external interface obligations |
| Total | 171 | No additional or renumbered requirements |

MVP software release v1.0 shall satisfy all 86 mandatory FRs plus applicable NFR, DR, EIR and release gates unless
formally amended. S and C capabilities are planned for later releases, not eliminated. Published policies, mandatory
policy management, collections, transaction records, settings and searchable audit remain MVP even where dynamic CMS,
coupons, campaigns and dashboards are deferred. A mandatory notification is not a retention feature simply because it
also supports BREQ-019. No individual MoSCoW priorities were assigned to NFR/DR/EIR in this specification.

### 3.2 Release sequence

| Release | Original name | Scope |
| ------- | -------------------- | -------------------------------------------------------------- |
| v0.1 | Foundation | Repository, infrastructure, authentication foundation |
| v0.2 | Catalog & Inventory | Products, variants, inventory operations |
| v0.3 | Shopping Experience | Storefront, search, cart |
| v0.4 | Commerce Core | Checkout, COD, online payment simulation |
| v0.5 | Fulfillment | Order processing, shipment, tracking, settlement |
| v0.6 | After-sales | Returns, inspection, exchanges and refunds |
| v0.9 | Release Candidate | All mandatory functionality, security and quality verification |
| v1.0 | Portfolio MVP | Approved mandatory requirements and release evidence |
| v1.1 | Business Enhancement | Should Have functionality |
| v1.2 | Optional Enhancement | Could Have functionality |

The early internal COD slice (product and variant creation, stock receipt, discovery, cart, guest COD checkout,
reservation and confirmation) is not the complete MVP. No release is represented as already shipped.

### 3.3 Out-of-scope capabilities

| ID | Deferred capability |
| ------- | ------------------------------------------- |
| OSR-001 | Native Android and iOS applications |
| OSR-002 | Multi-vendor marketplace |
| OSR-003 | International shipping and multi-currency |
| OSR-004 | Multi-warehouse inventory |
| OSR-005 | Physical outlet POS integration |
| OSR-006 | Manufacturing and supplier ERP |
| OSR-007 | AI recommendation engine |
| OSR-008 | Loyalty points and rewards |
| OSR-009 | Installment and partial payments |
| OSR-010 | Real-time customer support chat |
| OSR-011 | Advanced marketing automation |
| OSR-012 | Full bilingual UI |
| OSR-013 | Split shipment fulfillment |
| OSR-014 | Advanced accounting and taxation automation |
| OSR-015 | Social authentication |

These 15 exclusions are separate from the 14 deferred S/C FRs. Scope reductions and new
features require formal change control.

### 3.4 Release acceptance obligations

| Release criterion | Required outcome |
| ------------------- | ---------------------------------------------------------------- |
| Functional coverage | 86 mandatory FRs accepted, unless formally amended |
| Shopping journey | Guest and registered purchase paths operational |
| Inventory | No overselling in defined concurrency tests |
| Payments | Mock verification, failure recovery and deduplication verified |
| Fulfillment | Valid order, shipment and settlement workflows |
| After-sales | Return, exchange and refund scenarios passing |
| Security | No unresolved known critical or high exploitable findings |
| Performance | Approved targets measured against defined test conditions |
| Accessibility | Storefront AA target evaluated and core keyboard flows verified |
| Recovery | Successful documented backup restoration exercise |
| CI/CD | Build and required tests passing |
| Demo safety | Real payments and live courier dispatch disabled |
| Documentation | Setup, architecture, API and operational documentation available |

All applicable gates require actual verification evidence. The 99.5% monthly availability target requires an operating
measurement period; configure monitoring before release. Deterministic mock is permitted for FR-032 if sandbox access
is unavailable, but sandbox-tested status cannot be claimed. Backup restoration, concurrency, security, accessibility,
provider failure/reconciliation and performance results are not yet available. No public portfolio release may be
called commercially ready on the basis of these requirements alone.

## 4. Functional Requirements

The requirement records define the initial functional specification, including the agreed CR-001–008 planning
decisions and mandatory policy management in FR-094. Module notes explain applicable
behavior and outstanding design work.

### 4.1 MOD-01 Identity and customer account management

#### FR-001

The system shall allow customers to register using a unique email address and password.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Unique email; duplicate/invalid registration rejected; account remains unverified until proof. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-001) |

#### FR-002

The system shall support customer login and logout.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Valid login/logout and wrong credential; rotate/revoke session; verify audience and rate limits. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-002) |

#### FR-003

The system shall verify customer email ownership during registration.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Valid, expired, replayed and wrong-account email proof; no unverified activation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-003) |

#### FR-004

The system shall provide a secure password recovery workflow.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Generic recovery response; single-use expiring token; reset revokes applicable sessions. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-004) |

#### FR-005

Customers shall be able to view and update their profile information.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Read/edit own profile; reject foreign account and disallowed fields. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-005) |

#### FR-006

Customers shall be able to manage multiple delivery addresses.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Add/update/delete own saved addresses; foreign address denied; checkout works without saved address feature. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-006) |

#### FR-007

Guests shall be able to place orders without creating an account.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-005, UX-TC-003 |
| Verification intent — planned | Guest order with required contact and terms; no account forced; post-placement access requires order-specific proof. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-007) |

#### FR-008

Customers shall be able to change their password and invalidate existing sessions.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.1 MOD-01 Identity and customer account management](#41-mod-01-identity-and-customer-account-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Change password with current credential; old sessions invalidated; reject invalid or stale authorization. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-008) |

**Applicable behavior and boundaries.** Email and password registration, email ownership verification, password
recovery and session invalidation apply. Both email and mobile are required for guest checkout (RD-003); verified
order-specific access is required (FR-041). Multiple saved addresses are S, not a condition for checkout. Exact
normalization, password rules, rate limits and session lifecycle details belong to security design.

### 4.2 MOD-02 Storefront and product discovery

#### FR-009

The system shall display a public homepage with navigation and featured products.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Public homepage navigation, featured published content and fallback when optional CMS disabled. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-009) |

#### FR-010

Customers shall be able to browse published products by category.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Category listing exposes only published eligible products; unknown category/empty state. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-010) |

#### FR-011

Customers shall be able to browse published collections.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Collection membership including multi-collection product; unpublished products hidden. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-011) |

#### FR-012

Customers shall be able to search products by name and relevant keywords.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | UX-TC-001 |
| Verification intent — planned | Name/keyword search, empty results, pagination and no draft exposure. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-012) |

#### FR-013

Customers shall be able to filter products by category, price, size, color and availability.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | UX-TC-001 |
| Verification intent — planned | Combined size/color/availability applies to same eligible SKU; price and category boundaries. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-013) |

#### FR-014

Customers shall be able to sort products by price and newest arrival.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | UX-TC-001 |
| Verification intent — planned | Ascending/descending price and newest arrival; stable pagination and tie handling subject to API decision. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-014) |

#### FR-015

The system shall display product descriptions, images, prices, fabric, size guides and available variants.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-002, UX-TC-002 |
| Verification intent — planned | Published details and variant stock; zero-stock product visible but purchase disabled; no draft direct URL. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-015) |

#### FR-016

Registered customers shall be able to save and remove wishlist items.

| Field | Specification |
| --- | --- |
| Priority and release | C — v1.2 optional enhancement |
| Preconditions and dependencies | [4.2 MOD-02 Storefront and product discovery](#42-mod-02-storefront-and-product-discovery); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authenticated own wishlist add/remove; duplicate harmless and feature disabled at v1.0. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-016) |

**Applicable behavior and boundaries.** Unpublished products shall not be exposed through public search, listing or
direct product URLs. Valid complete zero-stock products may remain visible as unavailable. Filters shall account for
variant size/color/availability; exact filter semantics belong to API/UX design. Featured public homepage content is
M; dynamic banner/featured administration is S (FR-093).

### 4.3 MOD-03 Shopping cart management

#### FR-017

Customers shall be able to add a selected product variant to their cart.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-002 |
| Verification intent — planned | Add eligible variant and quantity; reject invalid/unavailable SKU; no inventory reservation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-017) |

#### FR-018

Customers shall be able to update cart item quantities.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Update quantity within stock; zero/invalid/excess handling per API; no inventory reservation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-018) |

#### FR-019

Customers shall be able to remove cart items and clear the cart.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Remove item and clear cart; ownership and replay; no stock effect. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-019) |

#### FR-020

The system shall calculate and display the current merchandise subtotal.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-004 |
| Verification intent — planned | Recompute merchandise subtotal from current server prices; no stale or client-authoritative total. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-020) |

#### FR-021

The system shall preserve guest carts across page reloads and registered carts across sessions. On customer login it
shall merge the guest cart into the account cart idempotently; failure shall preserve the original carts for safe
retry, and repeating the same merge shall not add quantities twice.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-006 |
| Acceptance references | SA-TC-014 |
| Verification intent — planned | Reload/persist carts; atomic idempotent login merge; forced failure preserves both originals. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-021) |

#### FR-022

The system shall revalidate product availability, price and quantity before checkout completion. During guest-cart
merging it shall retain eligible account-only and guest-only items, sum quantities for the same variant, cap them at
available stock, remove unavailable or unpublished items from the purchasable cart, apply current prices and notify
the customer of changes. Merging shall not reserve inventory or replace checkout revalidation.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.3 MOD-03 Shopping cart management](#43-mod-03-shopping-cart-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-006 |
| Acceptance references | AC-002, AC-004, SA-TC-014 |
| Verification intent — planned | Sum same SKU, cap at stock, remove unpublished/unavailable, apply current prices and notify; revalidate checkout separately; no reserve. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-022) |

**Applicable behavior and boundaries.** Cart actions shall validate intended SKU quantity without creating stock
reservations. The cart subtotal is not the final payable amount. CR-006 merge is atomic in its observable effect and
idempotent; failures leave both original carts available for retry.

### 4.4 MOD-04 Checkout and order placement

#### FR-023

The system shall support guest and authenticated checkout.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-005, UX-TC-003 |
| Verification intent — planned | Guest/account checkout valid paths; unauthenticated guest cannot read unrelated order; no optional address dependency. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-023) |

#### FR-024

The system shall collect and validate customer contact and delivery address information.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-005 |
| Verification intent — planned | Required fields including email/mobile/terms; invalid district/area/contact rejected; optional instructions preserved. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-024) |

#### FR-025

The system shall calculate shipping charges according to the selected serviceable delivery area.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-006, UX-TC-004 |
| Verification intent — planned | Serviceable zone charge from configured area; Dhaka/outside default; reject unsupported area; calendar/zone decisions open. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-025) |

#### FR-026

When promotions are enabled, the system shall validate and apply eligible promotional discounts using exact BDT
minor-unit arithmetic. Percentage discounts shall be rounded half up before allocation; order-level discounts shall be
allocated proportionally to eligible merchandise values using largest remainders and a stable order-item identifier to
break ties. Allocated discounts shall sum to the applicable total discount.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-005 |
| Acceptance references | AC-027, AC-028, SA-TC-012 |
| Verification intent — planned | Enabled coupon eligibility and exact minor-unit half-up/largest-remainder allocation with stable tie; disabled no application. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-026) |

#### FR-027

The system shall display the final itemized payable amount before order submission, including merchandise subtotal,
applicable discount and delivery charge. The server-authoritative amount and order-time calculation snapshot shall
reconcile using exact BDT arithmetic and the allocation and rounding rules in FR-026 and DR-010. When promotions are
disabled the payable amount shall still be calculated and displayed without an applied promotion.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-005 |
| Acceptance references | AC-004, AC-006, AC-028, UX-TC-004 |
| Verification intent — planned | Itemized authoritative payable and snapshot reconciliation; price change requires reconfirmation; promotions disabled still works. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-027) |

#### FR-028

The system shall validate prices and atomically reserve sufficient inventory during order placement.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-003, AC-004, AC-007, SA-TC-001 |
| Verification intent — planned | Real PostgreSQL final-stock race and all-lines rollback; exactly one winner at stock one; no negative stock. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-028) |

#### FR-029

The system shall generate a unique order number and preserve the order-time product, price and address information.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-017 |
| Verification intent — planned | Unique order number, immutable names/SKU/attributes/prices/discounts/address and cost after edits. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-029) |

#### FR-030

Repeated submissions of the same checkout operation shall not create duplicate orders.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.4 MOD-04 Checkout and order placement](#44-mod-04-checkout-and-order-placement); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-007, SA-TC-002, SA-TC-003 |
| Verification intent — planned | Same submission/key/payload yields one order and reservation; changed payload conflict; retry after uncertain response. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-030) |

**Applicable behavior and boundaries.** Checkout requires the fields below. The server shall validate price, stock and
serviceable area before committing. A price change requires display of revised amount and customer reconfirmation.
Insufficient stock or invalid address prevents placement. Eligible promotions are validated only when enabled. Order
and reservation commit together or fail together; equivalent checkout retry returns the existing order, conflicting
data with the same submission identifier is rejected. Preserve cost snapshot (RD-009) along with purchase details;
ordinary profile edits do not change historical order data.

**Checkout information.**

| Field | Required |
| ------------------------------ | --------------------- |
| Customer full name | Yes |
| Mobile number | Yes |
| Email address | Yes (approved RD-003) |
| District | Yes |
| Area / Upazila / Thana | Yes, as applicable |
| Detailed delivery address | Yes |
| Delivery instructions | No |
| Coupon code | No |
| Payment method | Yes |
| Acceptance of applicable terms | Yes |

Email is required under RD-003; coupon code is relevant only when enabled. Total payable = merchandise subtotal −
applicable merchandise discount + delivery charge. Demo merchandise prices are final displayed
prices; tax liability is not asserted.

### 4.5 MOD-05 Payment management

#### FR-031

The system shall support Cash on Delivery.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-008, UX-TC-003 |
| Verification intent — planned | Valid simulated COD placement and confirmation; payment unpaid until verified collection; no live transaction. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-031) |

#### FR-032

The system shall support online payment through a configured sandbox or simulated payment provider.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-009 |
| Verification intent — planned | Mock/sandbox online attempt, independent verification and unknown recovery; live mode disabled. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-032) |

#### FR-033

The system shall associate every distinct payment attempt with its corresponding order, amount and currency and
preserve accountable attempt and transaction references. Verified distinct late or excess transactions shall be
retained as financial exceptions rather than discarded as duplicates.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-001 |
| Acceptance references | AC-010, SA-TC-005 |
| Verification intent — planned | Distinct attempt and order/amount/currency refs; genuine late/excess payment retained separately from duplicate. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-033) |

#### FR-034

The system shall independently verify online payment results, including provider transaction identity, order
association, amount and currency, before marking payments successful. A browser redirect or unverified callback shall
not establish success; an amount or currency mismatch shall be flagged and shall not confirm the order.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-001 |
| Acceptance references | AC-009, AC-011, SA-TC-004, UX-TC-005 |
| Verification intent — planned | Verify provider identity, order, amount/currency; forged redirect and mismatch cannot confirm. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-034) |

#### FR-035

The system shall deduplicate repeated provider events for the same financial transaction, without discarding distinct
genuine payments. A verified excess payment shall be recorded and routed to financial resolution.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-001 |
| Acceptance references | AC-010, SA-TC-005 |
| Verification intent — planned | Duplicate event one transaction; distinct genuine excess recorded and escalated; concurrent replay safe. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-035) |

#### FR-036

The system shall support safe retries of failed payments only within the remaining original 15-minute initiation
window and only when the previous outcome permits retry. Unknown outcomes shall be reconciled before retry; after the
deadline no new attempt shall be initiated until eligible order recovery or fresh checkout.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-001 |
| Acceptance references | UX-TC-005 |
| Verification intent — planned | Definitive failed retry within remaining original 15 min only; unknown/expired blocked pending reconciliation/recovery. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-036) |

#### FR-037

The system shall expire abandoned payment initiation eligibility at the original 15-minute deadline, reconcile
unresolved payment attempts every 5 minutes and escalate after 60 minutes of unresolved status. Timeout alone shall
not establish failure or authorize stock release. Eligible reservations shall be released exactly once after
definitive unpaid, failed or safely cancelled outcomes; verified successful payments shall preserve valid allocation
or enter the late-payment resolution in FR-044.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-001 |
| Acceptance references | AC-012, AC-013, SA-TC-004, SA-TC-006, UX-TC-005 |
| Verification intent — planned | 15 min initiation cutoff, 5 min reconciliation, 60 min escalation; timeout alone no release; definitive eligible release once. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-037) |

#### FR-038

Authorized finance staff shall be able to record and reconcile COD collections and courier settlements.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized verified COD collection and courier settlement independently reconciled; duplicate/mismatch and unresolved scope gates. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-038) |

#### FR-039

The system shall support auditable full and partial refunds within verified refundable funds less succeeded and
committed pending refund amounts, and within the remaining original eligible net item values. It shall use
deterministic original per-unit allocated purchase values, exact BDT arithmetic and applicable shipping refund policy.
Paid pre-dispatch cancellation shall refund the verified payable amount where applicable. Failed or uncertain refunds
shall preserve their obligations for controlled reconciliation or retry without duplicate monetary effects.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.5 MOD-05 Payment management](#45-mod-05-payment-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-005 |
| Acceptance references | AC-013, AC-020, AC-025, AC-026, SA-TC-005, SA-TC-012, SA-TC-013, UX-TC-012 |
| Verification intent — planned | Full/partial refund original net units, pending cap and shipping policy; concurrent cap, unknown retry no duplicate; residual rule open. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-039) |

**Applicable behavior and boundaries.** Payment attempts, verified transactions, order status and settlement are
distinct. Provider timeouts and browser closure require independent recovery; failed or cancelled payments may enter
eligible recovery/cancellation. Invalid callbacks are rejected without financial-state changes. SHAAJ shall not store
card numbers, CVV, mobile banking PINs or provider OTPs. Deterministic mock satisfies the simulation requirement;
SSLCOMMERZ sandbox access/capabilities are unverified. Live payments are disabled.

### 4.6 MOD-06 Order management

#### FR-040

Registered customers shall be able to view their own order history and order details.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-018 |
| Verification intent — planned | Authenticated own order list/detail and immutable history; foreign order and sensitive projection denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-040) |

#### FR-041

Guest customers shall be able to securely access their orders using verified order-access credentials.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-019, UX-TC-006 |
| Verification intent — planned | Verified guest order-specific proof; guessed order/email, expired/replayed token and foreign resource denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-041) |

#### FR-042

Authorized staff shall be able to list, search and filter orders.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized order list, search and filter with scoped projection; reject unauthorized access; no optional analytics substitution. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-042) |

#### FR-043

Authorized staff shall be able to verify the contact and order and confirm eligible COD orders with active
allocations. Pending unconfirmed COD orders shall expire after 24 elapsed hours; verification rejection or expiry
shall cancel the order and release eligible reservations exactly once. Confirmed orders shall retain valid allocation
for fulfillment or eligible cancellation; confirmation shall not imply payment collection.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-002 |
| Acceptance references | AC-008, SA-TC-007, UX-TC-010 |
| Verification intent — planned | COD confirmed only after verification; payment unpaid; pending 24 h expiry vs confirmation race. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-043) |

#### FR-044

The system shall confirm online-paid orders only after sufficient independently verified payment and valid stock
allocation. A verified late payment after allocation release shall permit recovery only if the order remains eligible
and all required stock can safely be allocated; otherwise a refund obligation shall be recorded. A terminal Cancelled
order shall not reopen. Amount or currency discrepancies shall enter financial exception
resolution without order confirmation.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-001 |
| Acceptance references | AC-009, AC-011, AC-013, SA-TC-005 |
| Verification intent — planned | Verified late success preserve allocation or recover only if eligible and stock; terminal cancelled never reopen; refund obligation otherwise. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-044) |

#### FR-045

Authorized staff shall be able to transition orders only through valid fulfillment states and applicable operation
guards. Packing or courier booking shall not constitute dispatch; dispatch requires physical handover and valid
allocation. The manager-only packed cancellation exception shall be subject to FR-046, including resolved booking, no
physical handover and safe payment handling.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-003 |
| Acceptance references | AC-015, AC-016, SA-TC-008, SA-TC-009, UX-TC-010 |
| Verification intent — planned | Allowed state transitions and immutable history; reject Pending to Delivered and cross-domain inferred state. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-045) |

#### FR-046

Customers and authorized staff shall be able to cancel eligible orders before packing, subject to verified access and
safe payment handling. An authorized manager may exceptionally cancel a Packed order only when no physical courier
handover has occurred and any courier booking is cancelled or resolved before stock release. Cancelled orders shall
have no repeated cancellation effect; shipped and delivered orders shall use delivery exception or
eligible after-sales workflows instead.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-003 |
| Acceptance references | AC-014, SA-TC-008, SA-TC-009 |
| Verification intent — planned | Pre-pack eligible cancellation; manager-only packed exception, resolved booking and safe payment, no handover; cancel/dispatch race. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-046) |

#### FR-047

The system shall generate an order receipt containing the purchased items and financial summary.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Generate receipt with immutable purchased items and itemized financial summary; authorized retrieval and no tax-invoice compliance claim. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-047) |

#### FR-048

The system shall preserve order status history, including timestamp, actor and reason where required.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.6 MOD-06 Order management](#46-mod-06-order-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Preserve timestamp, actor and reason for order status changes; reject history tampering and verify rollback with transition. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-048) |

**Applicable behavior and boundaries.** Normal fulfillment proceeds Pending → Confirmed → Processing → Packed →
Shipped → Delivered → Closed. Pending/Confirmed/Processing may cancel subject to guards; Packed may exceptionally
cancel under CR-003. Shipped may enter Delivery Failed, which allows verified reattempt or Returned to Origin;
Returned to Origin may close after reconciliation. Cancelled is terminal; Closed is terminal for fulfillment only, and
eligible after-sales may continue. See Workflows for full state machines and guards. Receipt is a portfolio order
receipt, not a claim of statutory tax invoice compliance.

### 4.7 MOD-07 Shipping and delivery management

#### FR-049

Authorized staff shall be able to configure serviceable delivery areas and shipping charges.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-006 |
| Verification intent — planned | Authorized delivery area and charge edit; invalid area/rate rejected; quoted snapshot unchanged. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-049) |

#### FR-050

Authorized staff shall be able to create a shipment for an eligible packed order.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-033, UX-TC-010 |
| Verification intent — planned | Packed eligible shipment booking; unknown response lookup; no second active original outbound; no stock consumption at booking. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-050) |

#### FR-051

The system shall record courier identity, consignment reference and tracking information.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-033 |
| Verification intent — planned | Record courier/consignment/tracking identity and preserve history; duplicate refs and malformed evidence rejected. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-051) |

#### FR-052

The system shall support shipment status updates through simulated integration or authorized manual operations.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-032, SA-TC-011 |
| Verification intent — planned | Verified authorized/manual status event; stale event cannot regress delivery; event replay safe. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-052) |

#### FR-053

Customers shall be able to view delivery progress for their authorized orders.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | UX-TC-006 |
| Verification intent — planned | Own/verified guest tracking; no leaked third-party/private metadata; unknown state accurately shown. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-053) |

#### FR-054

The system shall record delivery failure, reattempt and return-to-origin events.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-032, SA-TC-011 |
| Verification intent — planned | Failed delivery, reattempt or RTO receipt evidence and inspection; no repeated consumption or false delivered state. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-054) |

#### FR-055

The system shall notify customers of significant order and shipment status changes.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.7 MOD-07 Shipping and delivery management](#47-mod-07-shipping-and-delivery-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | SA-TC-017 |
| Verification intent — planned | Significant order/shipment event creates durable notification; dedupe, failure retry; committed order not rolled back. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-055) |

**Applicable behavior and boundaries.** BRP owns configured delivery defaults (৳70 inside Dhaka and ৳130 outside;
target 1–3 and 3–5 working days respectively). Exact serviceability/zone data and calendar remain open. One primary
outbound shipment per order; return/replacement shipments recorded separately. Courier booking does not consume stock.
Reconcile uncertain booking before retry; stale updates shall not regress delivered state. Failed delivery permits
verified reattempt or RTO with inspection. Notification failure shall not invalidate a committed
purchase; recover the notification.

### 4.8 MOD-08 Return, refund and exchange management

#### FR-056

Customers shall be able to submit return or exchange requests for eligible order items.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-021, UX-TC-007 |
| Verification intent — planned | Eligible owned delivered item request; reject unrelated order/item and ineligible quantity. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-056) |

#### FR-057

The system shall validate the normal request window of seven elapsed days from delivery and the remaining eligible
item quantity. Active and unresolved return or exchange requests shall consume remaining eligibility; rejected or
safely cancelled requests may release it. Applicable defect or consumer-rights exceptions outside the normal window
shall be routed to authorized review.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-004 |
| Acceptance references | AC-021, AC-022, UX-TC-007 |
| Verification intent — planned | Seven elapsed-day boundary, overlapping active requests and released rejection/cancellation; exception routed to authorized review. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-057) |

#### FR-058

Customers shall be able to provide a request reason, requested quantity and supporting evidence.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Reason, quantity and private supporting evidence; type/size/ownership validation and authorized retrieval. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-058) |

#### FR-059

Authorized staff shall be able to approve or reject requests with a recorded reason.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | UX-TC-011 |
| Verification intent — planned | Scoped approve/reject with reason and valid state; no early replacement allocation or unapproved reviewer authority. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-059) |

#### FR-060

The system shall record returned product receipt and quality inspection results before final exchange allocation.
Rejected inspections shall have a recorded reason and disputed cases shall be available for authorized resolution.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-004 |
| Acceptance references | AC-023, SA-TC-016 |
| Verification intent — planned | Record physical receipt and inspection; rejected reason, disputes handled by authorized review; allocate only after success. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-060) |

#### FR-061

The system shall permit only inspected, sellable returned merchandise to restore available inventory. Uninspected or
non-sellable returns shall not increase available stock; merchandise disposition shall be
independent of refund completion.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-004 |
| Acceptance references | AC-023, SA-TC-016 |
| Verification intent — planned | Only inspected sellable restock increases availability; non-sellable/uninspected excluded; replay and refund independence. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-061) |

#### FR-062

The system shall reserve an eligible equal-value variant of the same product after successful return inspection and
before final exchange confirmation. Initial request approval is conditional and shall not reserve replacement stock.
The replacement allocation shall remain until dispatch or authorized cancellation. If unavailable, an eligible
alternative or refund shall be offered; different-product or unequal-value replacement
shall use refund and new purchase.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-004 |
| Acceptance references | AC-024, UX-TC-007 |
| Verification intent — planned | Same-product equal-value replacement reserve after successful inspection; retain until handover/cancel; unavailable alternative/refund. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-062) |

#### FR-063

Approved refunds shall be associated with the original order, applicable items and financial transactions. The system
shall retain unresolved refund obligations on failure for authorized controlled retry or alternative resolution,
subject to FR-039 and the original purchase values.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-004 |
| Acceptance references | AC-025, AC-026, SA-TC-012, SA-TC-013, UX-TC-012 |
| Verification intent — planned | Refund obligation ties original order/items/transaction; failed/unknown obligation retained; controlled retry and cap. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-063) |

#### FR-064

The system shall display request progress and notify customers of significant decisions.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.8 MOD-08 Return, refund and exchange management](#48-mod-08-return-refund-and-exchange-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | SA-TC-017 |
| Verification intent — planned | Authorized customer progress and significant decisions notification; no internal evidence leakage. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-064) |

**Applicable behavior and boundaries.** Full and partial item returns are supported. Request reasons and evidence are
protected; receipt does not imply sellable restock or completed refund. Overlapping requested, under-review, approved
and unresolved quantities consume eligibility. Same-product equal-value exchange allocation follows successful
inspection. Shipping refund, return transport and legally required exceptions are distinct (BRP).

### 4.9 MOD-09 Product catalog administration

#### FR-065

Authorized staff shall be able to create and update product records.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-001, UX-TC-008 |
| Verification intent — planned | Create/edit valid product under approved grant; invalid fields and unauthorized writes rejected. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-065) |

#### FR-066

Authorized staff shall be able to manage hierarchical categories.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Hierarchical category parent integrity and cycle protection; candidate write grant remains denied until approved. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-066) |

#### FR-067

Authorized staff shall be able to manage collections and assign products to multiple collections.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Multi-collection membership and removal; category independent; candidate grant gate. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-067) |

#### FR-068

Authorized staff shall be able to manage size, color and other supported product attributes.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Size/color and supported attributes with unique eligible variant combination; invalid attributes rejected. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-068) |

#### FR-069

The system shall support product variants with unique SKUs.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-001 |
| Verification intent — planned | Unique SKU and valid product relation; duplicate rejected; stable SKU references. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-069) |

#### FR-070

Authorized staff shall be able to configure product and variant selling prices.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Positive valid price and variant price behavior; server authority and existing purchase snapshot preserved. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-070) |

#### FR-071

Authorized staff shall be able to upload, reorder and remove product media and manage size guides.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized product-only media upload/reorder/remove and size guide; invalid file and private-evidence cross-scope denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-071) |

#### FR-072

The system shall validate product completeness before publication.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-001, UX-TC-008 |
| Verification intent — planned | Incomplete draft cannot publish; complete zero-stock may publish but not purchased; cache/public projection correct. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-072) |

#### FR-073

Authorized staff shall be able to unpublish and archive products without altering historical orders.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.9 MOD-09 Product catalog administration](#49-mod-09-product-catalog-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-017 |
| Verification intent — planned | Unpublish/archive without deleting historical purchase snapshots; no public exposure; scoped action gate. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-073) |

**Applicable behavior and boundaries.** Publication requires product name, category, description, primary image, valid
selling price, applicable size information and a valid sellable variant. A complete product with zero available stock
may publish but cannot be purchased until stock is available. Product/variant identifiers are stable; prices positive,
product may join multiple collections; archive without altering purchase records. Public product media and private
return evidence must remain distinct.

### 4.10 MOD-10 Inventory management

#### FR-074

The system shall maintain on-hand, reserved and available inventory for each SKU.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | UX-TC-009 |
| Verification intent — planned | On-hand/reserved/available invariant per SKU; excluded inspection/damaged stock; public projection separate. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-074) |

#### FR-075

Authorized staff shall be able to record stock receiving operations.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | SA-TC-010, UX-TC-009 |
| Verification intent — planned | Identified receiving operation and weighted cost movement; duplicate receipt/rollback/concurrent update safe. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-075) |

#### FR-076

Authorized staff shall be able to record stock adjustments with quantities and reasons.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-029 |
| Verification intent — planned | Adjustment quantity/reason and audit; reject below active allocation; atomic movement. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-076) |

#### FR-077

The system shall prevent negative available stock, including during concurrent orders.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-003, SA-TC-001 |
| Verification intent — planned | Real PG concurrent reserve/adjust tests; stock never negative; exactly one success on last unit. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-077) |

#### FR-078

The system shall release eligible active reservations exactly once following cancellation or reconciled expiry,
including unconfirmed COD expiry after 24 elapsed hours. Confirmed orders shall not expire under the original
confirmation deadline. Release shall honor the payment and courier safeguards in FR-037 and FR-046.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-002 |
| Acceptance references | AC-012, AC-013, AC-014, SA-TC-006, SA-TC-007 |
| Verification intent — planned | Release reserved only once after eligible cancellation/reconciled expiry; pending COD 24h, confirmed retained; unknown holds. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-078) |

#### FR-079

The system shall decrease reserved and on-hand quantities when reserved merchandise is dispatched.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-015, SA-TC-008, UX-TC-010 |
| Verification intent — planned | Physical handover decreases both on-hand and reserved once; booking/replay does not consume. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-079) |

#### FR-080

The system shall preserve an auditable history of inventory movements.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-029, SA-TC-010 |
| Verification intent — planned | Every committed balance change has auditable movement; rollback and restricted history fields. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-080) |

#### FR-081

The system shall identify SKUs that fall below configurable low-stock thresholds.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.10 MOD-10 Inventory management](#410-mod-10-inventory-management); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Configurable low-stock threshold boundaries; optional alert/report remains disabled in v1.0. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-081) |

**Applicable behavior and boundaries.** Available = sellable on-hand − reserved. Damaged, quarantined and
inspection-pending stock is excluded from sellable on-hand. Dispatch at physical courier handover consumes both
reserved and on-hand; release decreases reserved only. Receiving retry must not increment twice; every committed
balance change has corresponding movement; adjustments require reason. Stock changes and related business records
shall remain consistent under failure and concurrency (INV-001–008/030). Moving weighted-average costing is an
approved design principle; exact implementation belongs to database design.

### 4.11 MOD-11 Staff access and customer administration

#### FR-082

The system shall provide secure authentication for authorized staff.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Staff-only authentication, required MFA, separate session audience, deactivation/revoke and secure recovery gate. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-082) |

#### FR-083

Authorized administrators shall be able to create, activate and deactivate staff accounts.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-034 |
| Verification intent — planned | Authorized staff lifecycle; subsequent protected operation denied after deactivation; no self escalation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-083) |

#### FR-084

Authorized administrators shall be able to assign and revoke roles and permissions within the approved predefined MVP
roles and applicable authority. Privileged role assignment shall require separate owner-authorized approval;
unrestricted self-escalation shall be prevented.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-007 |
| Acceptance references | SA-TC-015, SA-TC-018, UX-TC-013 |
| Verification intent — planned | Predefined roles and scoped grant/revoke; separate owner-authorized approval, no self-benefit, stale/replayed approval denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-084) |

#### FR-085

The system shall enforce deny-by-default role and resource-level authorization on every protected operation, checking
identity, account/session status, assigned permissions, ownership or resource scope, business state and
operation-specific guards. Privileged staff shall meet applicable MFA requirements; revocation shall deny subsequent
unauthorized operations. Sensitive role changes and financial actions shall be auditable. System administration shall
not automatically confer business or finance permissions, and administrative privileges
shall not bypass business invariants.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-007 |
| Acceptance references | AC-018, AC-019, AC-020, AC-034, SA-TC-009, SA-TC-015, SA-TC-018, UX-TC-013 |
| Verification intent — planned | Every protected command checks current account/session/grant/ownership/state; MFA and audit; wrong audience, foreign resource and candidate grant denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-085) |

#### FR-086

Authorized staff shall be able to search and view customer records for legitimate business operations.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Scoped legitimate customer search/view; approved projection only; unresolved candidate access denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-086) |

#### FR-087

Authorized staff shall be able to record relevant customer support notes.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Scoped support note creation, protected visibility and disabled-feature denial; no public note access. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-087) |

#### FR-088

The system shall preserve audit records for critical administrative and financial operations.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-029 |
| Verification intent — planned | Audit critical admin/finance changes with actor/resource/time; no ordinary modification/deletion; restricted read. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-088) |

#### FR-089

Authorized administrators shall be able to manage supported system and business settings.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.11 MOD-11 Staff access and customer administration](#411-mod-11-staff-access-and-customer-administration); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Supported business vs security settings separation, validated values and audit; no admin implied business grant. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-089) |

**Applicable behavior and boundaries.** Staff authentication and publicly deployed privileged MFA are mandatory.
Deactivation or revocation denies subsequent unauthorized operations. Staff access is scoped to permitted business
purposes; administrative role does not imply unrestricted finance access. Detailed resource-action matrix is Document
Authorization; account/session and token security in Security Design. Support notes are S; mandatory request
reasons/evidence and audit are independent.

### 4.12 MOD-12 Marketing, content and reporting

#### FR-090

Authorized staff shall be able to create, update, activate and deactivate promotional coupons.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized coupon lifecycle and disabled feature; invalid dates/rates/limits rejected. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-090) |

#### FR-091

The system shall enforce coupon validity, eligibility and usage limits, allowing at most one coupon per order.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-027, AC-028 |
| Verification intent — planned | One coupon per order, dates/eligibility/usage limits and concurrent cap; invalid coupon rejected; exact discount. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-091) |

#### FR-092

Authorized staff shall be able to manage promotional campaigns and featured collections.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized campaigns/featured collections if enabled; schedule/public projection and optional management disabled otherwise. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-092) |

#### FR-093

Authorized staff shall be able to manage homepage banners and featured products.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized homepage banner and featured product management when enabled; published content safe; mandatory policies independent. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-093) |

#### FR-094

The system shall display published delivery, return, privacy, contact and terms information. Authorized staff shall be
able to manage the mandatory policy/content pages independently of deferred marketing and banner management.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Phase 05 supporting clause |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Public required policies and authorized mandatory policy management independently of optional CMS; version and publish gate. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-094) |

#### FR-095

When reporting is enabled, authorized staff shall be able to view sales, order and inventory dashboard summaries.
Placed, confirmed and delivered orders shall be recognized by their respective event timestamps; gross merchandise
sales shall be recognized on verified delivery, separately from collections and settlements. Low-stock summaries shall
follow the applicable active-SKU thresholds.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-008 |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Sales/order/inventory summaries, placed/confirmed/delivered event timestamps, gross merchandise sales on verified delivery, active-SKU thresholds; underlying facts retained. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-095) |

#### FR-096

When reporting is enabled, authorized staff shall be able to filter reports by applicable date range and business
status. Reporting periods shall use Asia/Dhaka business time, start-inclusive and end-exclusive, with the appropriate
event timestamp and eligible status for each metric.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-008 |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Filter date range and business status using Asia/Dhaka start-inclusive/end-exclusive event boundaries; verify matching facts. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-096) |

#### FR-097

When reporting is enabled, authorized staff shall be able to view revenue, discounts, refunds and gross profit
reports. Net merchandise sales shall reflect recognized sales less allocated discounts and applicable return
adjustments; COGS shall use recorded purchase-time merchandise cost and reverse only for eligible sellable returns
with corresponding stock restoration. Subsequent adjustments shall not overwrite historical sales facts. Sales,
refunds, verified collections and merchant settlements shall be distinguished.

| Field | Specification |
| --- | --- |
| Priority and release | S — v1.1 planned enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | CR-008 |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Revenue/COGS/returns/collection/settlement distinction; purchase-time cost and sellable-return-only reversal; Asia/Dhaka boundaries. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-097) |

#### FR-098

Authorized staff shall be able to export permitted business reports in CSV format.

| Field | Specification |
| --- | --- |
| Priority and release | C — v1.2 optional enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized scoped CSV export only if enabled; allowed fields, date bounds and no private leak; candidate grant denied. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-098) |

#### FR-099

Authorized staff shall be able to review searchable audit and operational activity history.

| Field | Specification |
| --- | --- |
| Priority and release | M — v1.0 mandatory |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Authorized audit history and permitted filters/projection; security, financial and operational audit scopes separated. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-099) |

#### FR-100

Registered customers shall be able to submit product reviews for verified purchases, subject to moderation.

| Field | Specification |
| --- | --- |
| Priority and release | C — v1.2 optional enhancement |
| Preconditions and dependencies | [4.12 MOD-12 Marketing, content and reporting](#412-mod-12-marketing-content-and-reporting); clause-specific guards and related policies are linked in RTM |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Verified-purchase review submission and distinct moderation when enabled; nonbuyer/foreign review denied; no implicit grant. |
| Traceability | [Business, design and work associations](traceability-matrix.md#fr-100) |

**Applicable behavior and boundaries.** Coupons, campaigns, dynamic banners and dashboard/reporting are S; CSV export
and verified-purchase moderated reviews are C. Mandatory published policy display, authorized policy/content-page
management and searchable audit are M. Exact policy administration operations, API routes and permission/test coverage
remain to be specified; no new FR ID. Reporting recognition rules in Section 7.1 apply when reporting is enabled; the
underlying financial records remain required.

### 4.13 Acceptance and dependency interpretation

Requirement statements and priorities retain the accepted SRS baseline. Each record includes its own verification
focus, acceptance-scenario association and traceability link. Verification intent is a planning association; detailed
test cases must evaluate the full clause and applicable module behavior. Proposed test
associations retain that status.

## 5. Non-Functional Requirements

### 5.1 Performance

#### NFR-001

Storefront loading performance — LCP ≤ 2.5 seconds on key pages under defined mobile test conditions

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | LCP ≤ 2.5 seconds |
| Measurement conditions | Approved mobile test profile; exact device/network profile set in Test Plan |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Measure LCP on agreed mobile profile, cold/warm catalog and representative key pages; <=2.5 s. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-001) |

#### NFR-002

Catalog read operation latency — p95 ≤ 500 ms under baseline load

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Catalog read p95 ≤ 500 ms |
| Measurement conditions | Approved load baseline in Section 5.1 |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Measure catalog p95 <=500 ms at SRS workload; include filter queries and cache conditions. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-002) |

#### NFR-003

Internal checkout processing latency — p95 ≤ 1 second, excluding external provider delays

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Internal checkout p95 ≤ 1 second |
| Measurement conditions | Exclude external-provider delay; approved load baseline |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Measure internal checkout p95 <=1 s excluding provider time, instrument internal latency separately. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-003) |

#### NFR-004

Concurrent usage — Support 100 concurrent simulated users

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | 100 concurrent simulated users |
| Measurement conditions | Approved dataset and workload in Section 5.1 |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Sustain 100 simulated users for 15 min after warm-up with prescribed dataset and 70/20/10 mix. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-004) |

#### NFR-005

Request reliability under baseline load — Unexpected server error rate below 1%

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Unexpected server errors < 1% |
| Measurement conditions | Approved baseline load; define request population in Test Plan |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Measure unexpected server error rate <1% using explicit request denominator and workload. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-005) |

**Approved performance baseline.**

| Parameter | Proposed configuration |
| ------------------------ | ----------------------------------------------------------- |
| Products | 2,000 |
| Product variants | 10,000 |
| Historical orders | 20,000 |
| Synthetic customers | 5,000 |
| Concurrent virtual users | 100 |
| Sustained test duration | 15 minutes after warm-up |
| Workload | 70% catalog reads, 20% carts, 10% checkout/order operations |

Targets are not measured results. Test-plan details still required: infrastructure, device profile, network
throttling, dataset generation, warm-up, workload arrival rate, endpoints, instrumentation and error denominator.

### 5.2 Security

#### NFR-006

All deployed client-server communication shall use HTTPS.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inspect deployed TLS and redirect/transport configuration; verify protected endpoints HTTPS. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-006) |

#### NFR-007

Passwords shall be stored using an appropriate salted adaptive password-hashing algorithm.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inspect stored hashes and salt, verify adaptive algorithm configuration and reject plaintext. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-007) |

#### NFR-008

Protected operations shall enforce server-side authentication and authorization.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-018, AC-019, AC-020, SA-TC-015, SA-TC-018 |
| Verification intent — planned | Test anonymous/wrong audience, foreign resources, revoked roles and denied candidate grants. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-008) |

#### NFR-009

The system shall validate untrusted input and prevent common injection and browser-based attacks.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Test invalid DTO, injection, XSS/CSRF, overposting and malformed file inputs. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-009) |

#### NFR-010

Authentication, recovery and guest-order access endpoints shall enforce abuse prevention and rate limits.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-019 |
| Verification intent — planned | Exercise account recovery/login/guest abuse limits and non-enumerating responses. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-010) |

#### NFR-011

Authentication sessions shall support secure expiry and invalidation.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-034, SA-TC-018 |
| Verification intent — planned | Verify expiry, logout, password change, deactivation and revocation with prior session. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-011) |

#### NFR-012

Application secrets shall not be embedded in public source code or exposed to clients.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inspect repo, build output, environment and client bundles for secret exposure. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-012) |

#### NFR-013

Payment credentials, passwords and authentication tokens shall not be written to application logs.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inject sentinel tokens/passwords/provider credentials and verify redaction in logs/errors. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-013) |

#### NFR-014

External events shall be authenticated or independently verified before affecting business state.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Reject forged/mismatched callbacks; independently verify distinct payment and courier evidence. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-014) |

#### NFR-015

No unresolved known critical or high-severity exploitable security findings shall remain at release.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Review findings and release gate: no unresolved known critical/high exploitable issue. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-015) |

#### NFR-016

Privileged staff operations shall require multi-factor authentication in the publicly
deployed administration environment.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | SA-TC-015 |
| Verification intent — planned | Exercise privileged MFA, recovery/bootstrap, separate approval and bypass attempts. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-016) |

### 5.3 Reliability and data integrity

#### NFR-017

Inventory and order changes within a single business operation shall preserve transactional consistency.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-003, SA-TC-001, SA-TC-008, SA-TC-013 |
| Verification intent — planned | Real PostgreSQL atomic placement rollback, stock race and coupled records consistency. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-017) |

#### NFR-018

Retried business operations shall not create duplicate orders, payments, refunds or stock movements.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-007, AC-010, AC-026, SA-TC-002, SA-TC-003, SA-TC-010, SA-TC-013, SA-TC-014 |
| Verification intent — planned | Replay same/different payload, concurrent receipt/refund/event, assert one accountable effect. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-018) |

#### NFR-019

External service failures shall not silently corrupt order, payment or inventory records.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-033, SA-TC-006, SA-TC-017 |
| Verification intent — planned | Inject provider timeout/partial failure; preserve facts, no unsafe retry/release. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-019) |

#### NFR-020

Failed or incomplete external operations shall remain identifiable and recoverable.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-033, SA-TC-004, SA-TC-006, SA-TC-017 |
| Verification intent — planned | Find unresolved attempts/jobs/refunds, escalate and reconcile with durable references. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-020) |

#### NFR-021

The system shall preserve historical transactional records when mutable catalog information changes.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-017 |
| Verification intent — planned | Edit/archive catalog after purchase; historical purchase snapshot unchanged. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-021) |

#### NFR-022

The system shall target 99.5% monthly availability, excluding documented planned maintenance.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Monthly availability target 99.5% |
| Measurement conditions | Actual operating period; documented planned maintenance excluded |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Measure monthly uptime excluding documented planned maintenance; target 99.5%, no claim from short run. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-022) |

### 5.4 Usability and accessibility

#### NFR-023

The system shall support responsive layouts at viewport widths from 320 px through 1920 px.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Viewport range 320–1920 px |
| Measurement conditions | Applicable customer and staff views |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Check 320–1920 px and approved viewport matrix for overflow and accessible task layout. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-023) |

#### NFR-024

The storefront shall target WCAG 2.2 Level AA accessibility conformance.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | WCAG 2.2 Level AA target |
| Measurement conditions | Storefront workflows; manual and automated evaluation |
| Acceptance references | AC-030 |
| Verification intent — planned | Automated and manual WCAG 2.2 AA storefront review; document scope and findings. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-024) |

#### NFR-025

Core shopping and administrative workflows shall support keyboard navigation.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-030, UX-TC-014 |
| Verification intent — planned | Keyboard-only purchase and core admin task, focus management and escape behavior. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-025) |

#### NFR-026

Form validation shall provide clear, field-specific error messages.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Invalid inputs show field-specific messages without disclosing protected data. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-026) |

#### NFR-027

Core operations shall provide meaningful loading, success, error and empty states.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inspect loading/empty/error/success in core flows; verify unknown payment not failure. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-027) |

#### NFR-028

Destructive or financially significant administrative actions shall require explicit confirmation.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Explicit confirmation on destructive and financial admin actions, server guards retained. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-028) |

### 5.5 Localization and compatibility

#### NFR-029

Financial values shall use BDT and support the ৳ symbol.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-006 |
| Verification intent — planned | Test BDT symbol, integer minor-unit amounts, rounding and display reconciliation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-029) |

#### NFR-030

Business date and time displays shall use Asia/Dhaka unless explicitly stated otherwise.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Check Asia/Dhaka boundary, stored instants and start-inclusive/end-exclusive report periods. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-030) |

#### NFR-031

The system shall support Unicode text, including Bengali product and customer information.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Round-trip Bengali Unicode through forms, storage, search/display and fallback fonts. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-031) |

#### NFR-032

The system shall support Bangladesh-specific contact and address formats.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Validate Bangladesh contact/address, area serviceability and errors. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-032) |

#### NFR-033

Core workflows shall operate on the latest two stable major versions of supported Chrome, Firefox, Edge and
Safari browsers available at release.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Latest two stable major versions at release |
| Measurement conditions | Supported Chrome, Firefox, Edge and Safari |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Record latest two stable major versions of supported four browsers at release; core workflow tests. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-033) |

### 5.6 Maintainability and testability

#### NFR-034

The codebase shall maintain documented module boundaries and consistent coding conventions.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Review module boundaries and conventions; build/lint/typecheck after pinned tool validation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-034) |

#### NFR-035

Business-critical rules shall be covered by automated tests.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Trace each critical invariant to automated positive, negative, race and rollback tests. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-035) |

#### NFR-036

Critical end-to-end business workflow tests shall pass before release.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Run critical E2E suites before release; retain environment and results. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-036) |

#### NFR-037

Identified business-logic modules shall achieve at least 80% statement coverage,
supplemented by rule and branch testing.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Statement coverage ≥ 80% |
| Measurement conditions | Identified business-logic modules; supplemented by rule and branch cases |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Identify business-logic modules; measure >=80% statements plus branch/rule coverage. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-037) |

#### NFR-038

The deployment process shall support automated build, test and controlled release operations.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Demonstrate automated build/test/controlled release and failure stop. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-038) |

#### NFR-039

The repository shall contain sufficient documentation to reproduce the development environment.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Clean clone setup with documented commands and pinned versions, no private secrets. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-039) |

### 5.7 Backup, observability and recovery

#### NFR-040

Structured operational logs shall include timestamps and request or operation identifiers.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inspect structured logs for timestamp/request or operation ID and safe redaction. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-040) |

#### NFR-041

The system shall expose appropriate health and error-monitoring information to authorized operators.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Verify health/monitoring and authorized error visibility without sensitive disclosure. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-041) |

#### NFR-042

Production-like demonstration data shall be backed up at least daily.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | At least daily backups |
| Measurement conditions | Production-like demonstration data |
| Acceptance references | AC-031 |
| Verification intent — planned | Inspect daily encrypted off-host backups and media coverage; backup job failure visible. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-042) |

#### NFR-043

The proposed Recovery Point Objective shall be 24 hours or less.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | RPO ≤ 24 hours |
| Measurement conditions | Measured restoration exercise |
| Acceptance references | AC-031 |
| Verification intent — planned | Measure actual data-loss window on clean restore, <=24 h target. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-043) |

#### NFR-044

The proposed Recovery Time Objective shall be 4 hours or less.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | RTO ≤ 4 hours |
| Measurement conditions | Measured restoration exercise |
| Acceptance references | AC-031 |
| Verification intent — planned | Time end-to-end restore and reconciliation, <=4 h target. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-044) |

#### NFR-045

Backup restoration shall be successfully tested before release.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Measure and threshold | Successful restore before release |
| Measurement conditions | Clean restore with relevant state checks |
| Acceptance references | AC-031 |
| Verification intent — planned | Restore to clean environment, check business invariants and external outcome reconciliation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-045) |

### 5.8 Privacy and SEO

#### NFR-046

Public portfolio demonstrations shall use synthetic business and customer records.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Verify synthetic fixtures, demo labels and no real customer/provider records. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-046) |

#### NFR-047

Customer personal information shall only be exposed to authorized users for permitted purposes.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-018 |
| Verification intent — planned | Test scoped customer projections, foreign IDs, role restrictions and log exposure. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-047) |

#### NFR-048

Customer data retention, deletion and anonymization rules shall be documented without
compromising required transactional records.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Review approved retention/deletion/anonymization policy and financial record preservation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-048) |

#### NFR-049

Published catalog pages shall support meaningful titles, descriptions and canonical URLs.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Inspect public published page title, description, canonical and unpublished suppression. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-049) |

#### NFR-050

The system shall support a sitemap for public catalog pages and prevent indexing of private
administrative and customer pages.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Check public sitemap, private noindex and authentication independently. |
| Traceability | [Business, design and work associations](traceability-matrix.md#nfr-050) |

### 5.9 Quality measurement and approved supporting constraints

- Security: Phase 05 selects Argon2id, opaque sessions and staff TOTP; details and compatibility are design/spike work.
HTTPS applies to deployed environments. No unresolved known critical/high exploitable
security finding may remain at release.
- Availability: 99.5% monthly target excludes documented planned maintenance; configure uptime monitoring before release
and measure over an actual operating period.
- Accessibility: storefront WCAG 2.2 AA target; manual keyboard, focus order, contrast, screen-reader and checkout
verification alongside automated tests. Do not claim conformance before evaluation. Core administrative
workflows must also support keyboard use.
- Localization: English interface; Bengali Unicode product and customer data supported. Latest-two stable major browser
versions at release are determined at that time, not pinned here.
- Testability: 80% statement coverage applies to identified business-logic modules, supplemented by branch/rule tests.
The test plan identifies modules and verification method.
- Recovery: daily encrypted off-host backups, rolling 7 daily and 4 weekly copies subject to feasibility; recoverable
object media, clean restore exercise, reconciliation of external payment/refund outcomes. RPO ≤24 hours and RTO ≤4
hours are targets requiring measured evidence, not inferred from backup configuration.
- Privacy: BRP retention/anonymization rules govern demo data; detailed deletion procedure and statutory obligations
remain open. Private-page indexing prevention does not replace authentication/authorization.

### 5.10 Unresolved measurement parameters

The approved dataset, workload and thresholds remain in Sections 5.1–5.9. Exact test host, browser/device profile,
network conditions, instrumentation and fixture generation are selected in the Test Plan before measurement. The
result report records those conditions, observed values and the build under test. A quality target retains its
requirement status until that evidence is available.

## 6. Data and External Interface Requirements

### 6.1 Data requirements

#### DR-001

Products, variants, users, orders and financial operations shall have stable unique identifiers.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Uniqueness and referential integrity across identity, product, order and financial keys. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-001) |

#### DR-002

Every sellable variant shall have a unique SKU and reference its associated product.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Reject duplicate SKU and missing product relation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-002) |

#### DR-003

Product data shall include name, description, category, attributes, pricing, publication status and relevant media.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Publication completeness, attribute/media association and safe archival. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-003) |

#### DR-004

Inventory data shall preserve current balances and historical stock movements.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-029, SA-TC-010 |
| Verification intent — planned | Reconcile active reservations and movement ledger to balances; concurrent receipt and rollback. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-004) |

#### DR-005

Orders shall preserve immutable purchase-time product names, SKUs, variant attributes, quantities, unit prices,
discounts and address information.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-017 |
| Verification intent — planned | Mutate catalog/address after order; verify immutable purchase snapshot and cost. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-005) |

#### DR-006

Payment records shall preserve amount, currency, status, order association and provider references where applicable.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-010, AC-011, SA-TC-005 |
| Verification intent — planned | Verified amount/currency/order/reference and distinct transaction retention. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-006) |

#### DR-007

Refund records shall preserve the original payment association, approved amount, reason,
status and authorization information.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-025 |
| Verification intent — planned | Refund obligation FK, approval evidence, pending cap and reconciliation. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-007) |

#### DR-008

Shipment records shall preserve consignment references, shipment type, address snapshots and tracking history.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-032, SA-TC-011 |
| Verification intent — planned | Consignment/type/address snapshot, tracking history and stale event. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-008) |

#### DR-009

Return and exchange records shall reference the original order items and applicable quantities.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-022, SA-TC-016 |
| Verification intent — planned | Original item/quantity links and overlapping returns, replacement trace. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-009) |

#### DR-010

Financial calculations shall use exact decimal or integer minor-unit representations rather than imprecise
floating-point arithmetic. BDT values shall have two decimal places; percentage amounts shall be rounded half up to
the nearest minor unit before allocation. Proportional eligible-item discount allocation shall distribute residual
minor units by largest remainder with a stable order-item identifier tie-breaker, preserving the total. Original net
allocated per-unit purchase values shall support partial refunds.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | CR-005 |
| Acceptance references | AC-006, AC-025, AC-028, SA-TC-012 |
| Verification intent — planned | Exact minor units, half-up/largest remainder, unit residual decision, pending cap. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-010) |

#### DR-011

Operational records shall preserve reliable creation timestamps and relevant modification history.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Creation/event timestamp and modification history including ordering. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-011) |

#### DR-012

Critical administrative records shall identify the responsible staff actor, action, affected resource and timestamp.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-029 |
| Verification intent — planned | Audit actor/action/resource/timestamp and denied tampering. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-012) |

#### DR-013

Historical transactional records shall not be permanently deleted by ordinary application operations.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Restrict ordinary deletion; archive and governed anonymization preserve facts. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-013) |

#### DR-014

Demo and test datasets shall use synthetic identities, addresses, orders and financial records.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Synthetic-only fixture and demo dataset review. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-014) |

#### DR-015

Financial reports shall preserve applicable purchase-time merchandise cost snapshots and recognition event timestamps,
and distinguish sales, refunds, collections and settlements. Original sales facts and later adjustments shall remain
identifiable; COGS reversal shall require eligible sellable returns with corresponding inventory restoration. The
underlying financial facts shall be retained even when advanced reporting is deferred.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | CR-008 |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Delivery recognition, separate collections/settlements, purchase cost and sellable return COGS reversal; preserve underlying facts even if reports disabled. |
| Traceability | [Business, design and work associations](traceability-matrix.md#dr-015) |

#### 6.1.1 Conceptual data inventory

| Domain | Conceptual data entities |
| ------------- | -------------------------------------------------------------------- |
| Identity | User, Customer, Staff, Role, Permission, Session |
| Customer | Profile, Address, Support Note |
| Catalog | Product, Category, Collection, Attribute, Variant, Media, Size Guide |
| Inventory | Stock Balance, Stock Movement, Reservation |
| Shopping | Cart, Cart Item, Wishlist |
| Order | Order, Order Item, Order Address, Status History |
| Payment | Payment Attempt, Transaction, Refund, Settlement |
| Delivery | Shipment, Tracking Event, Delivery Zone |
| After-sales | Return Request, Return Item, Inspection, Exchange |
| Marketing | Coupon, Coupon Usage, Campaign |
| Content | Banner, Content Page |
| Communication | Notification |
| Governance | Audit Log, Business Setting |

Logical entities are not a physical schema. Exact tables, columns, constraints and migrations belong to database
design and executable artifacts. The selected implementation uses integer minor units; DR-010 retains the approved
observable exactness obligation. Preserve order-time cost snapshots as required by RD-009, DR-015 and Phase 04 ;
authorized anonymization is a governed exception for identity data, not a change to original financial facts.

#### 6.1.2 Data classification

| Classification | Examples | Access level |
| -------------- | ----------------------------------------------- | -------------------------------------- |
| Public | Published product names, prices, images | Everyone |
| Internal | Unpublished catalog, stock movements | Authorized staff |
| Confidential | Customer contacts, addresses, order details | Customer owner and authorized staff |
| Financial | Costs, payments, refunds, settlement records | Authorized finance and oversight roles |
| Restricted | Password hashes, secrets, authentication tokens | Strict system-controlled access |

### 6.2 External interface requirements

#### EIR-001

The payment interface shall support payment initiation, status verification, transaction
references and refund operations.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | SA-TC-004 |
| Verification intent — planned | Mock/sandbox initiation, independent status query, callback dedupe, refund timeout and evidence; provider specifics SPIKE-004. |
| Traceability | [Business, design and work associations](traceability-matrix.md#eir-001) |

#### EIR-002

The courier interface shall support shipment creation, tracking, delivery status and settlement information, either
through a simulated provider or authorized manual operations.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-033 |
| Verification intent — planned | Mock/manual booking, tracking/stale event, handover, separate COD/settlement, unknown booking recovery. |
| Traceability | [Business, design and work associations](traceability-matrix.md#eir-002) |

#### EIR-003

The notification interface shall support transactional messages for account recovery, order confirmation, shipment
progress and after-sales updates.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | SA-TC-017 |
| Verification intent — planned | Recovery/order/shipment/after-sales events, durable notification retry and dedupe; no public send route. |
| Traceability | [Business, design and work associations](traceability-matrix.md#eir-003) |

#### EIR-004

The media interface shall support secure product image and return-evidence storage and retrieval.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Product public vs order-scoped private media, upload validation, expiry and authorized retrieval. |
| Traceability | [Business, design and work associations](traceability-matrix.md#eir-004) |

#### EIR-005

External communication shall support timeout handling, error reporting and safe recovery without
duplicating business operations.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | AC-033 |
| Verification intent — planned | Inject external timeout/lost ACK/duplicate event, reconcile before retry, durable operation identity. |
| Traceability | [Business, design and work associations](traceability-matrix.md#eir-005) |

#### EIR-006

The system shall distinguish simulated, sandbox and live integration environments and prevent accidental live
transactions in demonstration mode.

| Field | Specification |
| --- | --- |
| Applicability | Enabled capability and mandatory supporting controls; SRS release rules apply |
| Baseline / amendment | Initial specification |
| Acceptance references | Detailed case design required; verification intent below supplies planning focus |
| Verification intent — planned | Verify mock/sandbox separation, disabled live mode and credentials; fail closed on unsafe configuration. |
| Traceability | [Business, design and work associations](traceability-matrix.md#eir-006) |

#### 6.2.1 Integration boundary and approved environment choices

| Integration | MVP decision | Future production option |
| ---------------- | ------------------------------------------- | ------------------------------------- |
| Online payment | Sandbox or mock gateway | Eligible Bangladeshi payment provider |
| Cash on Delivery | Complete simulated workflow | Live courier COD collection |
| Courier | Mock integration and manual update | Live courier API |
| Email | Test mailbox or transactional email service | Production email provider |
| SMS | Simulated or deferred | SMS gateway |
| Media storage | Configured persistent storage | Managed object storage |

Phase 05 selects deterministic mock and SSLCOMMERZ sandbox candidate, Pathao sandbox and manual/mock courier, test
mailbox or transactional email, S3-compatible media storage. SMS is simulated/deferred. No live payment or courier
dispatch in demo. Separate simulated/sandbox/live modes; reconcile uncertain external outcomes before retries; never
duplicate business effects. Product media may be public; return evidence is private and permission scoped. Provider
access and exact API/refund capabilities remain unverified. Interface contracts and adapter
design are separate deliverables.

#### 6.2.2 Logical user interfaces

The UI/UX baseline inventories 48 original and eight supporting logical views (56 total). These are not necessarily
routes or completed designs; conditional views follow FR priorities. UI/UX specification owns layouts, interaction
detail and final visual designs.

## 7. Acceptance and Traceability

### 7.1 Cross-cutting business constraints

The [BRP](../01-product/business-rules.md) owns the 45 business rules, 30 invariants and policy settings. This section
links their system
effects, not a competing policy register.

| Constraint | Software effect | References |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Inventory consistency | Atomic reservation/order, safe release and physical dispatch; no oversell, movement history, inspection before restoration | FR-028, FR-074–080; INV-001–008, INV-030 |
| Purchase history | Stable identifiers, purchase-time prices, costs, quantities, attributes, discounts and address snapshots; no silent overwrite | FR-029, FR-048, FR-073; DR-005/013; INV-009–016 |
| Payment uncertainty | Independent attempt, transaction, order and reservation status; definitive outcome before unsafe release/retry; retain distinct late/excess transactions | FR-033–037/044/078; CR-001/002/003 |
| After-sales | Eligible quantity including unresolved requests; inspection and replacement allocation; auditable refund obligation | FR-056–064; CR-004/005; INV-019/023–025 |
| Authorization | Verified customer/guest ownership, resource scope, state guards, deny default, MFA and separate privileged approval | FR-040/041/084/085; CR-007; INV-026–029 |
| Financial integrity | Exact amounts, deterministic allocation, refund commitments capped, financial corrections traceable; settlement not inferred from delivery | FR-026/027/038/039/063; DR-010/015; INV-017–022 |
| External failure | Notifications recoverable; provider events authenticated/verified; safe retry and reconciliation | NFR-014/018–020; EIR-005/006 |

#### 7.1.1 Financial calculations and recognition

Use the BRP monetary policy for original net item values, full and partial refund eligibility, shipping costs and
adjustments. `Refundable = verified collected funds − succeeded refunds − committed pending refunds` (also enforce
eligible net item limits). A failed or unknown refund retains an
unresolved obligation until safely resolved. Percentage amounts round half up before allocation; for eligible values
`V_i`, proportional order discount `D_i = D × V_i / sum(V_j)` is allocated in exact minor units by largest
remainder and stable item ID tie-break. The allocation total must equal the original discount. Deterministic per-unit
residual allocation details remain an implementation decision, not permission to use floating point or reprice
retained items. No retrospective coupon repricing after return in MVP. Equal-value exchange does not
create duplicate full-price revenue.

| Metric | Recognition rule |
| ----------------------- | ----------------------------------------------------------------------- |
| Placed orders | Order creation timestamp |
| Confirmed orders | Confirmation event timestamp |
| Delivered orders | Verified delivery event timestamp |
| Gross merchandise sales | Delivered original merchandise value before discount |
| Discounts | Allocated discounts for recognized sales |
| Merchandise returns | Approved and financially recognized return adjustments |
| Net merchandise sales | Recognized gross sales less discounts and applicable return adjustments |
| COGS | Recorded purchase-time merchandise cost for delivered items |
| COGS reversal | Eligible sellable returns with corresponding inventory restoration |
| Gross profit | Net merchandise sales minus recognized net COGS |
| Cash collections | Verified payment or COD collection event |
| Merchant settlements | Verified settlement event |
| COD outstanding | Collected COD less reconciled settlement allocations |
| Refund outstanding | Approved refund obligations less completed applicable refunds |

Periods use Asia/Dhaka start-inclusive/end-exclusive ranges. Sales recognized on delivery, subsequent return/refund
adjustments recognized separately without silently changing historical sales facts. Damaged returns do not
automatically reverse COGS; appropriate loss/write-off treatment remains relevant. These are operational reporting
rules, not statutory accounting. Advanced report UI remains S; underlying data integrity and
reconciliation remain M where specified.

#### 7.1.2 Eligibility decision references

Business Rules defines publication, checkout, confirmation, cancellation and return decision tables. The functional
requirements and Business Rules govern the applicable behavior. Workflows, Authorization and Use Cases specify state
transitions, grants and detailed interaction sequences. No additional permission is implied by a
business role or a scenario example.

### 7.2 Acceptance scenarios and verification

All mandatory requirements must be verifiable. Critical scenarios follow Given–When–Then: scenario states
precondition/action; expected result states the outcome. Section 7.2.1 defines the acceptance scenarios. Section 7.2.2
clarifies their applicable guards. AC-003 specifies the concurrent final-unit purchase outcome. These scenarios define
intended verification; execution results require build-specific evidence. AC-027/028 and other coupon-dependent cases
apply only when promotions are enabled; the mandatory pricing and refund constraints remain in force.

#### 7.2.1 Original critical acceptance criteria

| AC | Scenario | Expected result |
| ------ | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| AC-001 | A draft product has no sellable variant; authorized catalog manager attempts publication. | Reject publication, identify missing requirement and retain draft status. |
| AC-002 | Published Panjabi size M available, size L zero stock; attempt to add L. | Reject unavailable variant without affecting M availability. |
| AC-003 | Only one sellable unit remains; two concurrent customers attempt purchase. | Exactly one succeeds; either may win; available stock remains zero, never negative. |
| AC-004 | A product price changes after being added to cart; customer attempts checkout | Updated price is shown and customer reconfirms before ordering |
| AC-005 | A guest submits valid checkout details | Order is created without requiring registration |
| AC-006 | Merchandise subtotal ৳1,000; Dhaka delivery selected; no discount | Final payable amount is ৳1,070 |
| AC-007 | The same checkout submission is retried | Only one order and one stock reservation exist |
| AC-008 | A valid COD order is verified | Order becomes Confirmed; payment remains Unpaid |
| AC-009 | A valid online payment is independently verified | Payment becomes Paid and eligible order becomes Confirmed |
| AC-010 | A successful payment callback is delivered three times | Only one successful financial transaction is recorded |
| AC-011 | A payment callback amount differs from the order amount | Order is not confirmed; discrepancy is flagged |
| AC-012 | Payment reservation expires and provider confirms no successful payment | Reservation is released exactly once |
| AC-013 | Payment succeeds after stock reservation has been released | System safely reallocates stock or records refund resolution; no overselling |
| AC-014 | An unfulfilled order with 3 reserved units is cancelled | Exactly 3 reserved units are released |
| AC-015 | An order with 2 reserved units is dispatched | Reserved and on-hand quantities each decrease by 2 |
| AC-016 | Staff attempts Pending → Delivered transition | Invalid state transition is rejected |
| AC-017 | Product name and price change after purchase | Historical order values remain unchanged |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded |
| AC-021 | A customer submits a normal return on day 5 after delivery | Request is accepted if all eligibility conditions are satisfied |
| AC-022 | Customer requests 3 returned units after purchasing only 2 | Request is rejected |
| AC-023 | A damaged returned item fails quality inspection | Item does not increase sellable inventory |
| AC-024 | Requested replacement variant has no available stock | Exchange is not confirmed; alternative resolution is offered |
| AC-025 | Refundable balance is ৳1,200; refund request is ৳1,500 | Refund is rejected |
| AC-026 | Refund operation is retried following a timeout | No duplicate monetary refund occurs |
| AC-027 | An expired coupon is submitted | Discount is not applied |
| AC-028 | Coupon reduces merchandise amount below zero | Negative merchandise total is prevented |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved |
| AC-030 | Customer completes the purchase journey using keyboard only | Core purchase workflow remains operable |
| AC-031 | Backup is restored into a clean recovery environment | Required business records are recoverable and integrity checks pass |
| AC-032 | Courier reports delivery failure | Shipment and order reflect the exception without falsely recording a successful delivery |
| AC-033 | Provider times out during shipment creation | Retry or reconciliation does not produce an untracked duplicate shipment |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied |

#### 7.2.2 Effective acceptance clarifications

| AC / reference | Effective interpretation / additional planned verification |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-001/002 | Valid complete zero-stock product may publish but not be purchased; test both. |
| AC-003/007 | Check single committed reservation, full rollback on failure, same operation same result; conflicting payload rejected (SA-TC-003). |
| AC-004 | Price change requires reconfirmation; guest cart merge notifications separately verified. |
| AC-006 | BDT itemized total with no discount remains M; allocation tests conditional on promotions. |
| AC-008 | COD confirmation separate from unpaid state, expiry for unconfirmed only. |
| AC-009–013 | Independent verification, mismatch, duplicate event vs distinct payment, late success with safe recovery, never reopen terminal cancelled; unresolved past deadline held and escalated. |
| AC-014/015/016 | Release once only when eligible, consume on physical handover, packed cancellation exception manager-only, race cancellation vs dispatch. |
| AC-018–020/034 | Resource ownership, guest credential scope, denied-by-default, revocation/deactivation, independent privileged assignment; audit sensitive operation. |
| AC-021/022 | Seven elapsed days, active overlapping quantity consumes eligibility, authorized exceptions; boundary tests proposed. |
| AC-023/024 | Inspection before sellable restoration and replacement allocation; no stock no exchange confirmation, offer eligible alternative/refund. |
| AC-025/026 | Committed pending refund counted, original net item cap, controlled retries and failure recovery. |
| AC-027/028 | Conditional enhancement; coupon validity and non-negative merchandise, exact allocation. |
| AC-029 | Stock movement, adjustment reason and audit; receiving retry once. |
| AC-030 | Keyboard-only purchase flow; extend planned checks to core admin without calling it original AC. |
| AC-031 | Clean restore, integrity and external payment/refund reconciliation; measure RPO/RTO. |
| AC-032/033 | No false delivery; stale event rejection and safe booking reconciliation. |

#### 7.2.3 Phase 04 critical verification anchors (not executed)

| ID | Scenario | Expected result |
| --------- | ------------------------------------------------- | ------------------------------------------------ |
| SA-TC-001 | Concurrent last-item purchase | One committed order and one reservation |
| SA-TC-002 | Checkout retry with same submission | Same order identifier returned |
| SA-TC-003 | Same submission ID with changed data | Conflicting request rejected |
| SA-TC-004 | Payment succeeds after browser closes | Payment independently recovered |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released |
| SA-TC-007 | COD confirmation exceeds 24 hours | Pending order expires and stock released |
| SA-TC-008 | Cancellation and dispatch attempted concurrently | Consistent single winning transition |
| SA-TC-009 | Packed cancellation without manager authorization | Rejected |
| SA-TC-010 | Receive identical stock operation twice | Single inventory increment |
| SA-TC-011 | Stale courier event arrives after delivery | Delivered state preserved |
| SA-TC-012 | Partial return after coupon discount | Correct original net purchase value refunded |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected |
| SA-TC-016 | Returned item fails inspection | Sellable stock unchanged |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied |

#### 7.2.4 Planned verification coverage expansion

| Group | Verification approach |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-001–008 | Account registration/verification, recovery, login/logout, profile, guest checkout, session invalidation; saved addresses conditional. |
| FR-009–030 | Public visibility, search/filter/sort, variant stock, cart persistence/merge, checkout fields, pricing/reconfirmation, order snapshots and duplicate submission. |
| FR-031–055 | Mock provider fault matrix, COD confirmation and settlement, authorized order histories/receipt/status, shipping configuration, stale events, notification recovery. |
| FR-056–081 | Return eligibility and quantity, inspection, refund/exchange, catalog completeness, variant uniqueness, inventory movement/receiving concurrency. |
| FR-082–100 | Staff auth/MFA, resource permissions, deactivation/revocation, settings, mandatory policy admin/display and searchable audit; enhancement tests conditional. |
| NFR-001–005 | Defined test environment, dataset and workload; capture LCP, p95 and unexpected error rate. |
| NFR-006–022 | Security review, auth negative tests, failure injection and transaction tests; monitoring evidence for availability. |
| NFR-023–039 | Responsive/browser/accessibility/manual keyboard, localization, code boundary and coverage checks, CI and reproducible setup. |
| NFR-040–050 | Logs/health, backup/restore measurements, synthetic-data and privacy review, SEO/private index controls. |
| DR-001–015 | Schema/constraints and migration review, data integrity and snapshot tests, history/audit/financial invariants. |
| EIR-001–006 | Mock adapter contract/failure testing, sandbox spike if available, media/access/notification recovery, live mode prevention. |

The 34 ACs and 18 SA-TCs do not provide complete individual requirement coverage. Before relevant feature
implementation, define verification and link each affected requirement in the living RTM and test specifications. No
test result or coverage percentage is asserted here.

### 7.3 Requirement and verification links

The [RTM](traceability-matrix.md) owns maintained business, analysis, design, delivery and verification associations.
Each
effective requirement has a stable anchor in this specification. Mapping identifies planned responsibility; execution
evidence requires a test run, build, environment and observed result. Appendix C identifies
related specification responsibilities.

## 8. Open Requirements and Change Control

### 8.1 Unresolved obligations and dependencies

#### 8.1.1 Original open-issue register and current disposition

A resolved policy or selected technology is not a verified implementation. Relevant remaining details must be resolved
before implementing or releasing the affected capability.

| Issue | Original pending decision | Original resolution phase | Current status | Evidence / next step |
| ------ | ------------------------------------------------------------------------ | ----------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| OI-001 | Specific technology stack | Phase 05 | Selected, validation pending | Phase 05 stack chosen; spike 001; compatibility not proven. |
| OI-002 | Payment provider and supported API operations | Phase 05 | Selected, access/testing pending | Mock and SSLCOMMERZ sandbox; spike 004; no live transactions. |
| OI-003 | Courier provider | Phase 05 | Resolved for demo; commercial deferred | Pathao sandbox with mock/manual fallback; live provider outside scope. |
| OI-004 | Detailed role-action permission matrix | Phase 04 | Logical decision approved; verification pending | matrix/AUTH-001–010; resource-action coverage in Authorization, spike 006. |
| OI-005 | Payment reservation reconciliation timeout and manual escalation rules | Phase 04 | Resolved in baseline | CR-001; actual provider behavior and tests pending. |
| OI-006 | COD confirmation deadline and abandoned-order expiration | Phase 04 | Resolved in baseline | CR-002; scheduling and race verification pending. |
| OI-007 | Detailed exchange, inspection rejection and fulfillment exception states | Phase 04 | Resolved at business behavior level | CR-003/004; state-machine baseline exists; detailed exception test execution remains pending. |
| OI-008 | Data retention periods and anonymization process | Phase 04–05 | Partially resolved | + retention/backup; deletion and legal obligations outstanding. |
| OI-009 | Performance test infrastructure and exact load model | Phase 07–09 | Partially specified | baseline; Phase 07 resources; exact performance model/environment in test plan. |
| OI-010 | Hosting budget and development timeline | Phase 07 | Planning assumptions approved | Actual availability, hardware, budget, expertise and velocity require validation. |
| OI-011 | Final visual brand identity | Phase 06 | Design specification selected | Phase 06 brand/design direction; high-fidelity designs and validation outstanding. |
| OI-012 | Live commercial taxation and regulatory compliance | Before real commercial launch | Commercial launch prerequisite | No independently verified statutory compliance, live payments or live courier. |
| OI-013 | Coupon allocation, refund proration and rounding details | Phase 04 | Core decision approved; residual details open | CR-005; per-unit minor-unit tie treatment and exceptional shipping specifics before implementation. |
| OI-014 | Guest cart merging after customer login | Phase 04 | Resolved in baseline | CR-006; merge implementation and tests pending. |
| OI-015 | Exact KPI reporting cutoffs and cost recognition rules | Phase 04 | Recognition rules approved | CR-008; detailed KPI denominator/eligibility and reporting tests where applicable. |

#### 8.1.2 Reconciliation and residual gap register

The open-issue register identifies the unresolved work. Before implementing an affected feature, resolve its exact
permission scope, API contract, persistence constraints and acceptance scenarios. Key outstanding details include
payment-provider evidence, guest proof and privileged bootstrap, per-unit allocation residuals, serviceability and
working-day data, and measured performance/recovery conditions.

The Risk and Decision Register will track owners, dependencies and closure evidence. An agreed policy remains binding
while its implementation details are being resolved.

#### 8.1.3 Technical dependencies

SPIKE-001 runtime/toolchain compatibility, SPIKE-002 concurrent reservation, SPIKE-003 cross-module rollback are
engineering foundation blockers. SPIKE-004 payment sandbox, SPIKE-005 durable jobs, SPIKE-006 sessions/MFA/RBAC,
SPIKE-007 object storage and SPIKE-008 deployment require verified outcomes before their relevant feature/release. The
Development Plan owns timeboxes and dependencies; no spike is executed by this document. Exact delivery-zone dataset,
working-day calendar, allowed configuration ranges, per-unit financial remainder and exceptional shipping refund cases
require feature-level resolution. Commercial tax, provider agreements and statutory retention remain
outside verified portfolio readiness.

### 8.2 Change and baseline management

After standalone approval, no new scope or reduction is silently introduced. Preserve stable IDs and approved
requirement statements; submit a change request with business rationale and affected requirements, rules, design,
security, data, tests, cost, scope, effort, schedule and risk. The owner approves, rejects or defers it. Synchronize
SRS, BRP/BRD where affected, RTM, backlog and tests; then implement and verify. Use Git history and explicit amendment
IDs; do not maintain duplicate normative registers.

#### 8.2.1 Change request template

| Field | Required content |
| ------------------------------------ | --------------------------------------------------------------------------------------- |
| Change request ID / date / requester | Unique ID, date, requester, proposed status |
| Change title and description | Requested addition, change or removal |
| Business justification | Why it is needed |
| Impacted items | Requirement IDs, modules, BR/INV, policies and related artifacts |
| Impact analysis | Scope, effort, schedule, cost, security, data integrity, tests, documentation and risks |
| Proposed priority | Must / Should / Could / Future |
| Decision | Approved / Rejected / Deferred |
| Approval metadata | Approver, decision date, target release and revised SRS version |

#### 8.2.2 Versioning

Version 1.0 is the first issue of this specification. Draft corrections are tracked in Git while owner review is
pending. Any subsequent issued revision requires a recorded change and review decision. Software release labels
identify product delivery scope independently of the document version.

### 8.3 Specification review

Review correctness against approved business needs, completeness, unambiguity, consistency, feasibility,
verifiability, traceability, prioritization, modifiability and atomicity. The document has explicit residual gaps
(Section 8.1); completeness of the requirement inventory does not establish that every detailed contract or
verification scenario is finished. The document review checks requirement preservation and navigation. Actual
execution evidence belongs in test reports.

## References

- [Workflows](../03-system-analysis/workflows.md) — state and event guards.
- [Authorization](../03-system-analysis/authorization.md) — scoped access and pending grants.
- [Risk and Decision Register](../06-planning/risk-and-decisions.md) — current decision responsibility.
- [Test Plan](../07-quality/test-plan.md) — verification strategy and acceptance evidence.

## Appendix A — Planning Decisions

The following agreed planning decisions are incorporated in this version 1.0 specification. Their effective
requirements appear in Sections 4 and 6.1. Other references are dependencies, not additional formal targets.

| CR | Direct affected IDs | Approved change rationale | Verification anchors |
| ------ | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| CR-001 | FR-033, FR-034, FR-035, FR-036, FR-037, FR-044 | 15-minute original initiation window; 5-minute reconciliation; 60-minute unresolved escalation; no unsafe release/retry; verified late/excess retained, safe recovery only when eligible, otherwise refund; terminal cancelled never reopened | AC-009–013; SA-TC-004–006 |
| CR-002 | FR-043, FR-078 | 24 elapsed hours unconfirmed COD; verify contact/order; cancel/release on rejection or expiry; confirmed allocation retained | AC-008/014; SA-TC-007 |
| CR-003 | FR-045, FR-046 | Manager-only packed cancellation, no physical handover, booking resolved, safe payment handling; normal customer before packing | AC-014/016; SA-TC-008/009 |
| CR-004 | FR-057, FR-060, FR-061, FR-062, FR-063 | Inspection first, eligible equal-value same-product variant, conditional approval, allocation retained to dispatch/cancel; alternatives/refund if unavailable | AC-021–024; SA-TC-016 |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | Exact minor units, round half up, largest remainder stable item tie-break, original net unit values, committed pending refunds count, separate shipping policy | AC-006/025–028; SA-TC-012/013 |
| CR-006 | FR-021, FR-022 | Idempotent merge; sum then cap; price/purchasability revalidate, notify, preserve original carts on failure; no reservation | AC-004; SA-TC-014 |
| CR-007 | FR-084, FR-085 | Deny-by-default, resource and state checks, MFA, independent approval and no self-escalation, revocation effective | AC-018–020/034; SA-TC-015/018 |
| CR-008 | FR-095, FR-096, FR-097, DR-015 | Delivered gross sales, event-based returns and adjustments, cost snapshot and eligible sellable reversal, separate collections/settlements; Asia/Dhaka inclusive/exclusive ranges | Report reconciliation and period-boundary cases (proposed) |

### A.1 Mandatory policy management

FR-094 includes published customer policies and authorized staff management of mandatory policy pages. This capability
remains mandatory independently of deferred marketing content. Exact operations, grants and verification are specified
before the content-management implementation slice.

## Appendix B — Approved Requirements Decisions

The approved RD identifiers and original decisions are retained with later interpretation. The Risk and Decision
Register owns the living cross-phase decision and risk register.

| ID | Original decision | Current treatment |
| ------ | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| RD-001 | Email and password-based customer registration | Retain approved decision. |
| RD-002 | Email verification for registered accounts | Retain approved decision. |
| RD-003 | Email and mobile number required during guest checkout | Retain approved decision. |
| RD-004 | Secure guest order-access credentials | Retain approved decision. |
| RD-005 | One primary outbound shipment per order | One primary outbound; separate after-sales shipments. |
| RD-006 | Full and partial item returns supported | Retain approved decision. |
| RD-007 | Equal-value, same-product variant exchanges in MVP | CR-004: after inspection; equal-value same product. |
| RD-008 | One coupon per order | Conditional enhancement, not MVP coupon obligation. |
| RD-009 | Order-time price, address and cost snapshots | Include cost snapshot, DR-015. |
| RD-010 | Separate order, payment, shipment and after-sales states | Phase 04 adds attempt, reservation, settlement and refund lifecycle distinctions. |
| RD-011 | Auditable stock movement history | Retain approved decision. |
| RD-012 | English UI with Bengali Unicode support | Retain approved decision. |
| RD-013 | Asia/Dhaka business timezone | Retain approved decision. |
| RD-014 | 100 concurrent simulated users as baseline load target | Target only; workload design pending. |
| RD-015 | 99.5% targeted monthly availability | Target only; monitoring evidence required. |
| RD-016 | 80% statement coverage target for identified business-logic modules | Identified modules only; branch/rule tests also required. |
| RD-017 | Daily backup with 24-hour RPO and 4-hour RTO | Phase 05 encrypted off-host, retention and restore rehearsal; evidence pending. |
| RD-018 | WCAG 2.2 AA storefront accessibility target | Target, not verified conformance. |
| RD-019 | Multi-factor authentication for publicly deployed privileged staff access | Privileged MFA; Phase 05 TOTP selected, spike pending. |
| RD-020 | Sandbox or mock external integrations in portfolio environment | Mock/sandbox and live disabled; provider verification pending. |

## Appendix C — Supporting References

The [UI/UX Specification](../05-design/ui-ux-specification.md) defines the logical-view inventory and screen behavior.
The [RTM](traceability-matrix.md) maintains business, design, delivery and verification associations. Acceptance and
critical verification scenarios are defined in Section 7.2.

## Appendix D — Glossary

| Term | Meaning |
| --- | --- |
| Effective requirement | Current approved statement after applicable amendments |
| Acceptance criterion | Observable condition used to evaluate required behavior |
| Evidence | Build-specific record of actual verification |
| Conditional capability | Requirement applicable when its deferred feature is enabled |
| Baseline | Accepted reference version for controlled change |
