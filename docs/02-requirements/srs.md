# SHAAJ — Software Requirements Specification

**SHAAJ-SRS-001 · Version 1.1**
Software Engineering Case Study · English · Markdown
**Status: Approved and baselined.** See [approval register](../../README.md#section-approved-documentation-baseline);
earlier drafting and handoff remarks are historical; implementation evidence remains pending.

## Contents

- [0. Document Control](#section-0-document-control)
- [1. Introduction](#section-1-introduction)
- [2. Overall System Description](#section-2-overall-system-description)
- [3. Release Scope and Prioritization](#section-3-release-scope-and-prioritization)
- [4. Functional Requirements](#section-4-functional-requirements)
- [5. Non-functional Requirements](#section-5-non-functional-requirements)
- [6. External Interface Requirements](#section-6-external-interface-requirements)
- [7. Data Requirements](#section-7-data-requirements)
- [8. Cross-cutting Business Constraints](#section-8-cross-cutting-business-constraints)
- [9. Acceptance Criteria and Verification](#section-9-acceptance-criteria-and-verification)
- [10. Requirements Traceability](#section-10-requirements-traceability)
- [11. Approved Requirements Decisions](#section-11-approved-requirements-decisions)
- [12. Open Issues and Dependencies](#section-12-open-issues-and-dependencies)
- [13. Change Control and Baseline Management](#section-13-change-control-and-baseline-management)
- [14. Requirements Validation and Release Acceptance](#section-14-requirements-validation-and-release-acceptance)
- [15. Approval](#section-15-approval)
- [Appendix A — Amendment History](#section-appendix-a-amendment-history)
- [Appendix B — Source Traceability and Validation](#section-appendix-b-source-traceability-and-validation)
- [Appendix C — Logical Interface View Inventory](#section-appendix-c-logical-interface-view-inventory)
- [Appendix D — Acceptance and Verification Source Anchors](#section-appendix-d-acceptance-and-verification-source-anchors)

<a id="section-0-document-control"></a>

## 0. Document Control

| Attribute | Value |
| -------------------------- | --------------------------------------------------------------------------------------- |
| Document identifier | SHAAJ-SRS-001 |
| Version | 1.1 |
| Owner and approver | Project Owner (Nirob) |
| Source baseline | Approved Phase 03 SRS v1.0 and Phase 04 CR-001–008; relevant approved Phases 01–07 |
| Target repository location | `docs/02-requirements/srs.md` |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Preparation date | 10 December 2026 |

| Revision | Description | Status |
| -------- | ------------------------------------------------------------------------------------------------ | ---------------------------- |
| 1.0 | Original 171-requirement baseline in the conversation | Approved historical baseline |
| 1.1 | Consolidated effective requirements; eight approved amendments; traceable supporting refinements | Approved effective baseline |

**Precedence.** This specification defines observable software obligations. The approved Charter, BRD and BRP establish
project/business context and rules. Later approved specific decisions govern the applicable scenario over earlier
general text; Appendix A preserves the original amended statements. Original IDs and priorities are retained. Supporting
refinements are attributed and do not expand formal CR target sets. An unresolved contradiction requires owner decision
rather than an assumed rule. The approved source transcript remains historical evidence. Software release v1.1
(enhancement) is not the SRS revision v1.1. No software implementation or runtime verification is claimed.

<a id="section-1-introduction"></a>

## 1. Introduction

### 1.1 Purpose and audience

Define the functional, non-functional, external interface and data requirements of SHAAJ, a Bangladesh-focused,
single-brand B2C fashion e-commerce platform. This is the basis for system analysis, design, implementation,
verification, deployment and maintenance. It is intended for the project owner, developer, designer, tester and
reviewers; all development responsibilities are performed by a solo developer in this portfolio project.

### 1.2 Reference documents

- [Project Charter](../01-product/project-charter.md) — SHAAJ-PC-001 v1.0.
- [Business Requirements Document](../01-product/business-requirements.md) — SHAAJ-BRD-001 v1.0, consolidating SHAAJ-BAD-001.
- [Business Rules & Policies](../01-product/business-rules.md) — SHAAJ-BRP-001 v1.0 (authoritative policies, rules and invariants).
- Original `SHAAJ.md`, Phases 01–07, and owner-approved `SHAAJ-SRS-v1.1-blueprint.md` (historical review artifact, not a
  second live SRS).
- Planned Documents 05–21: system analysis, use cases, workflows, authorization, design, database, API, security, ADRs,
  standards, UI/UX, design system, planning, backlog, risk/decisions, RTM and test plan. These are not represented as
  completed.

### 1.3 Conventions and elicitation limitations

`Shall` denotes required behavior when the requirement is within the approved release. M = Must, S = Should, C = Could;
conditional S/C features are not MVP obligations. IDs: BO business objective; BREQ business requirement; BR business
rule; FR functional requirement; NFR non-functional requirement; DR data requirement; EIR external interface
requirement; UC use case; US user story; AC acceptance criterion; TC test case; INV invariant; RD requirement decision;
OI open issue; CR change request; OSR out-of-scope requirement. Source line references are physical lines in the
original transcript. Requirements derive from the initial brief, approved simulated business decisions, secondary
research and scenario analysis, not actual client interviews or commercial records. No real merchant or customer data is
required.

<a id="section-2-overall-system-description"></a>

## 2. Overall System Description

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

Actor, user account and assigned role are distinct. Staff may hold multiple roles, subject to authorized assignment and
resource/state guards. These are simulated operating roles, not separate developers.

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
catalog, inventory, orders, finance, delivery, customers, returns, marketing, content, reports, access control, settings
and audit; conditional features retain their priority.

### 2.5 Constraints and dependencies

Bangladesh-only serviceable delivery, BDT, English interface with Bengali Unicode support, Asia/Dhaka business timezone,
one warehouse, one primary outbound shipment per order, guest and account checkout. Synthetic demonstration data; online
payment via deterministic mock or sandbox and courier Pathao sandbox or mock/manual operations. Actual commercial
operation, statutory
compliance, live courier and live payments are excluded from the portfolio release. Technology choices, external access,
exact physical schema and API contracts require design and validation; they are not implied by this SRS.

<a id="section-3-release-scope-and-prioritization"></a>

## 3. Release Scope and Prioritization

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
also supports BREQ-019. No individual MoSCoW priorities were assigned to NFR/DR/EIR in the source.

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

| ID | Deferred capability | Line |
| ------- | ------------------------------------------- | ---- |
| OSR-001 | Native Android and iOS applications | 3584 |
| OSR-002 | Multi-vendor marketplace | 3585 |
| OSR-003 | International shipping and multi-currency | 3586 |
| OSR-004 | Multi-warehouse inventory | 3587 |
| OSR-005 | Physical outlet POS integration | 3588 |
| OSR-006 | Manufacturing and supplier ERP | 3589 |
| OSR-007 | AI recommendation engine | 3590 |
| OSR-008 | Loyalty points and rewards | 3591 |
| OSR-009 | Installment and partial payments | 3592 |
| OSR-010 | Real-time customer support chat | 3593 |
| OSR-011 | Advanced marketing automation | 3594 |
| OSR-012 | Full bilingual UI | 3595 |
| OSR-013 | Split shipment fulfillment | 3596 |
| OSR-014 | Advanced accounting and taxation automation | 3597 |
| OSR-015 | Social authentication | 3598 |

These 15 exclusions are separate from the 14 deferred S/C FRs. Scope reductions and new features require formal change control.

<a id="section-4-functional-requirements"></a>

## 4. Functional Requirements

The main tables are the effective normative register. Original statements are unchanged except for the 27 direct
CR-target requirement revisions (25 FRs and 2 DRs in §7) and the traceable FR-094 supporting clause. Module notes
explain approved behavior and identify outstanding design work.

### 4.1 MOD-01 Identity and customer account management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | --------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-001 | The system shall allow customers to register using a unique email address and password. | M | v1.0 retained | L2457 |
| FR-002 | The system shall support customer login and logout. | M | v1.0 retained | L2458 |
| FR-003 | The system shall verify customer email ownership during registration. | M | v1.0 retained | L2459 |
| FR-004 | The system shall provide a secure password recovery workflow. | M | v1.0 retained | L2460 |
| FR-005 | Customers shall be able to view and update their profile information. | M | v1.0 retained | L2461 |
| FR-006 | Customers shall be able to manage multiple delivery addresses. | S | v1.0 retained | L2462 |
| FR-007 | Guests shall be able to place orders without creating an account. | M | v1.0 retained | L2463 |
| FR-008 | Customers shall be able to change their password and invalidate existing sessions. | M | v1.0 retained | L2464 |

**Applicable behavior and boundaries.** Email and password registration, email ownership verification, password recovery
and session invalidation apply. Both email and mobile are required for guest checkout (RD-003); verified order-specific
access is required (FR-041). Multiple saved addresses are S, not a condition for checkout. Exact normalization, password
rules, rate limits and session lifecycle details belong to security design.

### 4.2 MOD-02 Storefront and product discovery

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ---------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-009 | The system shall display a public homepage with navigation and featured products. | M | v1.0 retained | L2479 |
| FR-010 | Customers shall be able to browse published products by category. | M | v1.0 retained | L2480 |
| FR-011 | Customers shall be able to browse published collections. | M | v1.0 retained | L2481 |
| FR-012 | Customers shall be able to search products by name and relevant keywords. | M | v1.0 retained | L2482 |
| FR-013 | Customers shall be able to filter products by category, price, size, color and availability. | M | v1.0 retained | L2483 |
| FR-014 | Customers shall be able to sort products by price and newest arrival. | M | v1.0 retained | L2484 |
| FR-015 | The system shall display product descriptions, images, prices, fabric, size guides and available variants. | M | v1.0 retained | L2485 |
| FR-016 | Registered customers shall be able to save and remove wishlist items. | C | v1.0 retained | L2486 |

**Applicable behavior and boundaries.** Unpublished products shall not be exposed through public search, listing or
direct product URLs. Valid complete zero-stock products may remain visible as unavailable. Filters shall account for
variant size/color/availability; exact filter semantics belong to API/UX design. Featured public homepage content is M;
dynamic banner/featured administration is S (FR-093).

### 4.3 MOD-03 Shopping cart management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-017 | Customers shall be able to add a selected product variant to their cart. | M | v1.0 retained | L2506 |
| FR-018 | Customers shall be able to update cart item quantities. | M | v1.0 retained | L2507 |
| FR-019 | Customers shall be able to remove cart items and clear the cart. | M | v1.0 retained | L2508 |
| FR-020 | The system shall calculate and display the current merchandise subtotal. | M | v1.0 retained | L2509 |
| FR-021 | The system shall preserve guest carts across page reloads and registered carts across sessions. On customer login it shall merge the guest cart into the account cart idempotently; failure shall preserve the original carts for safe retry, and repeating the same merge shall not add quantities twice. | M | CR-006 | L2510 |
| FR-022 | The system shall revalidate product availability, price and quantity before checkout completion. During guest-cart merging it shall retain eligible account-only and guest-only items, sum quantities for the same variant, cap them at available stock, remove unavailable or unpublished items from the purchasable cart, apply current prices and notify the customer of changes. Merging shall not reserve inventory or replace checkout revalidation. | M | CR-006 | L2511 |

**Applicable behavior and boundaries.** Cart actions shall validate intended SKU quantity without creating stock
reservations. The cart subtotal is not the final payable amount. CR-006 merge is atomic in its observable effect and
idempotent; failures leave both original carts available for retry.

### 4.4 MOD-04 Checkout and order placement

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-023 | The system shall support guest and authenticated checkout. | M | v1.0 retained | L2551 |
| FR-024 | The system shall collect and validate customer contact and delivery address information. | M | v1.0 retained | L2552 |
| FR-025 | The system shall calculate shipping charges according to the selected serviceable delivery area. | M | v1.0 retained | L2553 |
| FR-026 | When promotions are enabled, the system shall validate and apply eligible promotional discounts using exact BDT minor-unit arithmetic. Percentage discounts shall be rounded half up before allocation; order-level discounts shall be allocated proportionally to eligible merchandise values using largest remainders and a stable order-item identifier to break ties. Allocated discounts shall sum to the applicable total discount. | S | CR-005 | L2554 |
| FR-027 | The system shall display the final itemized payable amount before order submission, including merchandise subtotal, applicable discount and delivery charge. The server-authoritative amount and order-time calculation snapshot shall reconcile using exact BDT arithmetic and the allocation and rounding rules in FR-026 and DR-010. When promotions are disabled the payable amount shall still be calculated and displayed without an applied promotion. | M | CR-005 | L2555 |
| FR-028 | The system shall validate prices and atomically reserve sufficient inventory during order placement. | M | v1.0 retained | L2556 |
| FR-029 | The system shall generate a unique order number and preserve the order-time product, price and address information. | M | v1.0 retained | L2557 |
| FR-030 | Repeated submissions of the same checkout operation shall not create duplicate orders. | M | v1.0 retained | L2558 |

**Applicable behavior and boundaries.** Checkout requires the fields below. The server shall validate price, stock and
serviceable area before committing. A price change requires display of revised amount and customer reconfirmation.
Insufficient stock or invalid address prevents placement. Eligible promotions are validated only when enabled. Order and
reservation commit together or fail together; equivalent checkout retry returns the existing order, conflicting data
with the same submission identifier is rejected. Preserve cost snapshot (RD-009) along with purchase details; ordinary
profile edits do not change historical order data.

**Checkout information (source §3.14).**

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

Email is required under approved RD-003 (the source table originally labeled it proposed for MVP); coupon code is
relevant only when enabled. Total payable = merchandise subtotal − applicable merchandise discount + delivery charge.
Demo merchandise prices are final displayed prices; tax liability is not asserted.

### 4.5 MOD-05 Payment management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-031 | The system shall support Cash on Delivery. | M | v1.0 retained | L2634 |
| FR-032 | The system shall support online payment through a configured sandbox or simulated payment provider. | M | v1.0 retained | L2635 |
| FR-033 | The system shall associate every distinct payment attempt with its corresponding order, amount and currency and preserve accountable attempt and transaction references. Verified distinct late or excess transactions shall be retained as financial exceptions rather than discarded as duplicates. | M | CR-001 | L2636 |
| FR-034 | The system shall independently verify online payment results, including provider transaction identity, order association, amount and currency, before marking payments successful. A browser redirect or unverified callback shall not establish success; an amount or currency mismatch shall be flagged and shall not confirm the order. | M | CR-001 | L2637 |
| FR-035 | The system shall deduplicate repeated provider events for the same financial transaction, without discarding distinct genuine payments. A verified excess payment shall be recorded and routed to financial resolution. | M | CR-001 | L2638 |
| FR-036 | The system shall support safe retries of failed payments only within the remaining original 15-minute initiation window and only when the previous outcome permits retry. Unknown outcomes shall be reconciled before retry; after the deadline no new attempt shall be initiated until eligible order recovery or fresh checkout. | M | CR-001 | L2639 |
| FR-037 | The system shall expire abandoned payment initiation eligibility at the original 15-minute deadline, reconcile unresolved payment attempts every 5 minutes and escalate after 60 minutes of unresolved status. Timeout alone shall not establish failure or authorize stock release. Eligible reservations shall be released exactly once after definitive unpaid, failed or safely cancelled outcomes; verified successful payments shall preserve valid allocation or enter the late-payment resolution in FR-044. | M | CR-001 | L2640 |
| FR-038 | Authorized finance staff shall be able to record and reconcile COD collections and courier settlements. | M | v1.0 retained | L2641 |
| FR-039 | The system shall support auditable full and partial refunds within verified refundable funds less succeeded and committed pending refund amounts, and within the remaining original eligible net item values. It shall use deterministic original per-unit allocated purchase values, exact BDT arithmetic and applicable shipping refund policy. Paid pre-dispatch cancellation shall refund the verified payable amount where applicable. Failed or uncertain refunds shall preserve their obligations for controlled reconciliation or retry without duplicate monetary effects. | M | CR-005 | L2642 |

**Applicable behavior and boundaries.** Payment attempts, verified transactions, order status and settlement are
distinct. Provider timeouts and browser closure require independent recovery; failed or cancelled payments may enter
eligible recovery/cancellation. Invalid callbacks are rejected without financial-state changes. SHAAJ shall not store
card numbers, CVV, mobile banking PINs or provider OTPs. Deterministic mock satisfies the simulation requirement;
SSLCOMMERZ sandbox access/capabilities are unverified. Live payments are disabled.

### 4.6 MOD-06 Order management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-040 | Registered customers shall be able to view their own order history and order details. | M | v1.0 retained | L2668 |
| FR-041 | Guest customers shall be able to securely access their orders using verified order-access credentials. | M | v1.0 retained | L2669 |
| FR-042 | Authorized staff shall be able to list, search and filter orders. | M | v1.0 retained | L2670 |
| FR-043 | Authorized staff shall be able to verify the contact and order and confirm eligible COD orders with active allocations. Pending unconfirmed COD orders shall expire after 24 elapsed hours; verification rejection or expiry shall cancel the order and release eligible reservations exactly once. Confirmed orders shall retain valid allocation for fulfillment or eligible cancellation; confirmation shall not imply payment collection. | M | CR-002 | L2671 |
| FR-044 | The system shall confirm online-paid orders only after sufficient independently verified payment and valid stock allocation. A verified late payment after allocation release shall permit recovery only if the order remains eligible and all required stock can safely be allocated; otherwise a refund obligation shall be recorded. A terminal Cancelled order shall not reopen. Amount or currency discrepancies shall enter financial exception resolution without order confirmation. | M | CR-001 | L2672 |
| FR-045 | Authorized staff shall be able to transition orders only through valid fulfillment states and applicable operation guards. Packing or courier booking shall not constitute dispatch; dispatch requires physical handover and valid allocation. The manager-only packed cancellation exception shall be subject to FR-046, including resolved booking, no physical handover and safe payment handling. | M | CR-003 | L2673 |
| FR-046 | Customers and authorized staff shall be able to cancel eligible orders before packing, subject to verified access and safe payment handling. An authorized manager may exceptionally cancel a Packed order only when no physical courier handover has occurred and any courier booking is cancelled or resolved before stock release. Cancelled orders shall have no repeated cancellation effect; shipped and delivered orders shall use delivery exception or eligible after-sales workflows instead. | M | CR-003 | L2674 |
| FR-047 | The system shall generate an order receipt containing the purchased items and financial summary. | M | v1.0 retained | L2675 |
| FR-048 | The system shall preserve order status history, including timestamp, actor and reason where required. | M | v1.0 retained | L2676 |

**Applicable behavior and boundaries.** Normal fulfillment proceeds Pending → Confirmed → Processing → Packed → Shipped
→ Delivered → Closed. Pending/Confirmed/Processing may cancel subject to guards; Packed may exceptionally cancel under
CR-003. Shipped may enter Delivery Failed, which allows verified reattempt or Returned to Origin; Returned to Origin may
close after reconciliation. Cancelled is terminal; Closed is terminal for fulfillment only, and eligible after-sales may
continue. See Document 07 for full state machines and guards. Receipt is a portfolio order receipt, not a claim of
statutory tax invoice compliance.

### 4.7 MOD-07 Shipping and delivery management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | --------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-049 | Authorized staff shall be able to configure serviceable delivery areas and shipping charges. | M | v1.0 retained | L2705 |
| FR-050 | Authorized staff shall be able to create a shipment for an eligible packed order. | M | v1.0 retained | L2706 |
| FR-051 | The system shall record courier identity, consignment reference and tracking information. | M | v1.0 retained | L2707 |
| FR-052 | The system shall support shipment status updates through simulated integration or authorized manual operations. | M | v1.0 retained | L2708 |
| FR-053 | Customers shall be able to view delivery progress for their authorized orders. | M | v1.0 retained | L2709 |
| FR-054 | The system shall record delivery failure, reattempt and return-to-origin events. | M | v1.0 retained | L2710 |
| FR-055 | The system shall notify customers of significant order and shipment status changes. | M | v1.0 retained | L2711 |

**Applicable behavior and boundaries.** BRP owns configured delivery defaults (৳70 inside Dhaka and ৳130 outside; target
1–3 and 3–5 working days respectively). Exact serviceability/zone data and calendar remain open. One primary outbound
shipment per order; return/replacement shipments recorded separately. Courier booking does not consume stock. Reconcile
uncertain booking before retry; stale updates shall not regress delivered state. Failed delivery permits verified
reattempt or RTO with inspection. Notification failure shall not invalidate a committed purchase; recover the
notification.

### 4.8 MOD-08 Return, refund and exchange management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-056 | Customers shall be able to submit return or exchange requests for eligible order items. | M | v1.0 retained | L2730 |
| FR-057 | The system shall validate the normal request window of seven elapsed days from delivery and the remaining eligible item quantity. Active and unresolved return or exchange requests shall consume remaining eligibility; rejected or safely cancelled requests may release it. Applicable defect or consumer-rights exceptions outside the normal window shall be routed to authorized review. | M | CR-004 | L2731 |
| FR-058 | Customers shall be able to provide a request reason, requested quantity and supporting evidence. | M | v1.0 retained | L2732 |
| FR-059 | Authorized staff shall be able to approve or reject requests with a recorded reason. | M | v1.0 retained | L2733 |
| FR-060 | The system shall record returned product receipt and quality inspection results before final exchange allocation. Rejected inspections shall have a recorded reason and disputed cases shall be available for authorized resolution. | M | CR-004 | L2734 |
| FR-061 | The system shall permit only inspected, sellable returned merchandise to restore available inventory. Uninspected or non-sellable returns shall not increase available stock; merchandise disposition shall be independent of refund completion. | M | CR-004 | L2735 |
| FR-062 | The system shall reserve an eligible equal-value variant of the same product after successful return inspection and before final exchange confirmation. Initial request approval is conditional and shall not reserve replacement stock. The replacement allocation shall remain until dispatch or authorized cancellation. If unavailable, an eligible alternative or refund shall be offered; different-product or unequal-value replacement shall use refund and new purchase. | M | CR-004 | L2736 |
| FR-063 | Approved refunds shall be associated with the original order, applicable items and financial transactions. The system shall retain unresolved refund obligations on failure for authorized controlled retry or alternative resolution, subject to FR-039 and the original purchase values. | M | CR-004 | L2737 |
| FR-064 | The system shall display request progress and notify customers of significant decisions. | M | v1.0 retained | L2738 |

**Applicable behavior and boundaries.** Full and partial item returns are supported. Request reasons and evidence are
protected; receipt does not imply sellable restock or completed refund. Overlapping requested, under-review, approved
and unresolved quantities consume eligibility. Same-product equal-value exchange allocation follows successful
inspection. Shipping refund, return transport and legally required exceptions are distinct (BRP).

### 4.9 MOD-09 Product catalog administration

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ---------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-065 | Authorized staff shall be able to create and update product records. | M | v1.0 retained | L2759 |
| FR-066 | Authorized staff shall be able to manage hierarchical categories. | M | v1.0 retained | L2760 |
| FR-067 | Authorized staff shall be able to manage collections and assign products to multiple collections. | M | v1.0 retained | L2761 |
| FR-068 | Authorized staff shall be able to manage size, color and other supported product attributes. | M | v1.0 retained | L2762 |
| FR-069 | The system shall support product variants with unique SKUs. | M | v1.0 retained | L2763 |
| FR-070 | Authorized staff shall be able to configure product and variant selling prices. | M | v1.0 retained | L2764 |
| FR-071 | Authorized staff shall be able to upload, reorder and remove product media and manage size guides. | M | v1.0 retained | L2765 |
| FR-072 | The system shall validate product completeness before publication. | M | v1.0 retained | L2766 |
| FR-073 | Authorized staff shall be able to unpublish and archive products without altering historical orders. | M | v1.0 retained | L2767 |

**Applicable behavior and boundaries.** Publication requires product name, category, description, primary image, valid
selling price, applicable size information and a valid sellable variant. A complete product with zero available stock
may publish but cannot be purchased until stock is available. Product/variant identifiers are stable; prices positive,
product may join multiple collections; archive without altering purchase records. Public product media and private
return evidence must remain distinct.

### 4.10 MOD-10 Inventory management

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------- | --------------- |
| FR-074 | The system shall maintain on-hand, reserved and available inventory for each SKU. | M | v1.0 retained | L2779 |
| FR-075 | Authorized staff shall be able to record stock receiving operations. | M | v1.0 retained | L2780 |
| FR-076 | Authorized staff shall be able to record stock adjustments with quantities and reasons. | M | v1.0 retained | L2781 |
| FR-077 | The system shall prevent negative available stock, including during concurrent orders. | M | v1.0 retained | L2782 |
| FR-078 | The system shall release eligible active reservations exactly once following cancellation or reconciled expiry, including unconfirmed COD expiry after 24 elapsed hours. Confirmed orders shall not expire under the original confirmation deadline. Release shall honor the payment and courier safeguards in FR-037 and FR-046. | M | CR-002 | L2783 |
| FR-079 | The system shall decrease reserved and on-hand quantities when reserved merchandise is dispatched. | M | v1.0 retained | L2784 |
| FR-080 | The system shall preserve an auditable history of inventory movements. | M | v1.0 retained | L2785 |
| FR-081 | The system shall identify SKUs that fall below configurable low-stock thresholds. | S | v1.0 retained | L2786 |

**Applicable behavior and boundaries.** Available = sellable on-hand − reserved. Damaged, quarantined and
inspection-pending stock is excluded from sellable on-hand. Dispatch at physical courier handover consumes both reserved
and on-hand; release decreases reserved only. Receiving retry must not increment twice; every committed balance change
has corresponding movement; adjustments require reason. Stock changes and related business records shall remain
consistent under failure and concurrency (INV-001–008/030). Moving weighted-average costing is an approved design
principle; exact implementation belongs to database design.

### 4.11 MOD-11 Staff access and customer administration

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | -------------------- | --------------- |
| FR-082 | The system shall provide secure authentication for authorized staff. | M | v1.0 retained | L2864 |
| FR-083 | Authorized administrators shall be able to create, activate and deactivate staff accounts. | M | v1.0 retained | L2865 |
| FR-084 | Authorized administrators shall be able to assign and revoke roles and permissions within the approved predefined MVP roles and applicable authority. Privileged role assignment shall require separate owner-authorized approval; unrestricted self-escalation shall be prevented. | M | CR-007 | L2866 |
| FR-085 | The system shall enforce deny-by-default role and resource-level authorization on every protected operation, checking identity, account/session status, assigned permissions, ownership or resource scope, business state and operation-specific guards. Privileged staff shall meet applicable MFA requirements; revocation shall deny subsequent unauthorized operations. Sensitive role changes and financial actions shall be auditable. System administration shall not automatically confer business or finance permissions, and administrative privileges shall not bypass business invariants. | M | CR-007 | L2867 |
| FR-086 | Authorized staff shall be able to search and view customer records for legitimate business operations. | M | v1.0 retained | L2868 |
| FR-087 | Authorized staff shall be able to record relevant customer support notes. | S | v1.0 retained | L2869 |
| FR-088 | The system shall preserve audit records for critical administrative and financial operations. | M | v1.0 retained | L2870 |
| FR-089 | Authorized administrators shall be able to manage supported system and business settings. | M | v1.0 retained | L2871 |

**Applicable behavior and boundaries.** Staff authentication and publicly deployed privileged MFA are mandatory.
Deactivation or revocation denies subsequent unauthorized operations. Staff access is scoped to permitted business
purposes; administrative role does not imply unrestricted finance access. Detailed resource-action matrix is Document
08; account/session and token security in Document 12. Support notes are S; mandatory request reasons/evidence and audit
are independent.

### 4.12 MOD-12 Marketing, content and reporting

| ID | Effective requirement | Priority | Baseline / amendment | Original source |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------------- | --------------- |
| FR-090 | Authorized staff shall be able to create, update, activate and deactivate promotional coupons. | S | v1.0 retained | L2899 |
| FR-091 | The system shall enforce coupon validity, eligibility and usage limits, allowing at most one coupon per order. | S | v1.0 retained | L2900 |
| FR-092 | Authorized staff shall be able to manage promotional campaigns and featured collections. | S | v1.0 retained | L2901 |
| FR-093 | Authorized staff shall be able to manage homepage banners and featured products. | S | v1.0 retained | L2902 |
| FR-094 | The system shall display published delivery, return, privacy, contact and terms information. Authorized staff shall be able to manage the mandatory policy/content pages independently of deferred marketing and banner management (approved Phase 05 §§5.17, 5.27). | M | Phase 05 supporting clause | L2903 |
| FR-095 | When reporting is enabled, authorized staff shall be able to view sales, order and inventory dashboard summaries. Placed, confirmed and delivered orders shall be recognized by their respective event timestamps; gross merchandise sales shall be recognized on verified delivery, separately from collections and settlements. Low-stock summaries shall follow the applicable active-SKU thresholds. | S | CR-008 | L2904 |
| FR-096 | When reporting is enabled, authorized staff shall be able to filter reports by applicable date range and business status. Reporting periods shall use Asia/Dhaka business time, start-inclusive and end-exclusive, with the appropriate event timestamp and eligible status for each metric. | S | CR-008 | L2905 |
| FR-097 | When reporting is enabled, authorized staff shall be able to view revenue, discounts, refunds and gross profit reports. Net merchandise sales shall reflect recognized sales less allocated discounts and applicable return adjustments; COGS shall use recorded purchase-time merchandise cost and reverse only for eligible sellable returns with corresponding stock restoration. Subsequent adjustments shall not overwrite historical sales facts. Sales, refunds, verified collections and merchant settlements shall be distinguished. | S | CR-008 | L2906 |
| FR-098 | Authorized staff shall be able to export permitted business reports in CSV format. | C | v1.0 retained | L2907 |
| FR-099 | Authorized staff shall be able to review searchable audit and operational activity history. | M | v1.0 retained | L2908 |
| FR-100 | Registered customers shall be able to submit product reviews for verified purchases, subject to moderation. | C | v1.0 retained | L2909 |

**Applicable behavior and boundaries.** Coupons, campaigns, dynamic banners and dashboard/reporting are S; CSV export
and verified-purchase moderated reviews are C. Mandatory published policy display, authorized policy/content-page
management and searchable audit are M. Exact policy administration operations, API routes and permission/test coverage
remain to be specified; no new FR ID. Reporting recognition rules in §8 apply when reporting is enabled; the underlying
financial records remain required.

<a id="section-5-non-functional-requirements"></a>

## 5. Non-functional Requirements

### 5.1 Performance

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | ---------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-001 | Storefront loading performance — LCP ≤ 2.5 seconds on key pages under defined mobile test conditions | v1.0 retained | L2946 |
| NFR-002 | Catalog read operation latency — p95 ≤ 500 ms under baseline load | v1.0 retained | L2947 |
| NFR-003 | Internal checkout processing latency — p95 ≤ 1 second, excluding external provider delays | v1.0 retained | L2948 |
| NFR-004 | Concurrent usage — Support 100 concurrent simulated users | v1.0 retained | L2949 |
| NFR-005 | Request reliability under baseline load — Unexpected server error rate below 1% | v1.0 retained | L2950 |

**Approved performance baseline (source §3.24).**

| Parameter | Proposed configuration |
| ------------------------ | ----------------------------------------------------------- |
| Products | 2,000 |
| Product variants | 10,000 |
| Historical orders | 20,000 |
| Synthetic customers | 5,000 |
| Concurrent virtual users | 100 |
| Sustained test duration | 15 minutes after warm-up |
| Workload | 70% catalog reads, 20% carts, 10% checkout/order operations |

Targets are not measured results. Test-plan details still required: infrastructure, device profile, network throttling,
dataset generation, warm-up, workload arrival rate, endpoints, instrumentation and error denominator.

### 5.2 Security

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-006 | All deployed client-server communication shall use HTTPS. | v1.0 retained | L2970 |
| NFR-007 | Passwords shall be stored using an appropriate salted adaptive password-hashing algorithm. | v1.0 retained | L2971 |
| NFR-008 | Protected operations shall enforce server-side authentication and authorization. | v1.0 retained | L2972 |
| NFR-009 | The system shall validate untrusted input and prevent common injection and browser-based attacks. | v1.0 retained | L2973 |
| NFR-010 | Authentication, recovery and guest-order access endpoints shall enforce abuse prevention and rate limits. | v1.0 retained | L2974 |
| NFR-011 | Authentication sessions shall support secure expiry and invalidation. | v1.0 retained | L2975 |
| NFR-012 | Application secrets shall not be embedded in public source code or exposed to clients. | v1.0 retained | L2976 |
| NFR-013 | Payment credentials, passwords and authentication tokens shall not be written to application logs. | v1.0 retained | L2977 |
| NFR-014 | External events shall be authenticated or independently verified before affecting business state. | v1.0 retained | L2978 |
| NFR-015 | No unresolved known critical or high-severity exploitable security findings shall remain at release. | v1.0 retained | L2979 |
| NFR-016 | Privileged staff operations shall require multi-factor authentication in the publicly deployed administration environment. | v1.0 retained | L2980 |

### 5.3 Reliability and data integrity

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | -------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-017 | Inventory and order changes within a single business operation shall preserve transactional consistency. | v1.0 retained | L3010 |
| NFR-018 | Retried business operations shall not create duplicate orders, payments, refunds or stock movements. | v1.0 retained | L3011 |
| NFR-019 | External service failures shall not silently corrupt order, payment or inventory records. | v1.0 retained | L3012 |
| NFR-020 | Failed or incomplete external operations shall remain identifiable and recoverable. | v1.0 retained | L3013 |
| NFR-021 | The system shall preserve historical transactional records when mutable catalog information changes. | v1.0 retained | L3014 |
| NFR-022 | The system shall target 99.5% monthly availability, excluding documented planned maintenance. | v1.0 retained | L3015 |

### 5.4 Usability and accessibility

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | -------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-023 | The system shall support responsive layouts at viewport widths from 320 px through 1920 px. | v1.0 retained | L3023 |
| NFR-024 | The storefront shall target WCAG 2.2 Level AA accessibility conformance. | v1.0 retained | L3024 |
| NFR-025 | Core shopping and administrative workflows shall support keyboard navigation. | v1.0 retained | L3025 |
| NFR-026 | Form validation shall provide clear, field-specific error messages. | v1.0 retained | L3026 |
| NFR-027 | Core operations shall provide meaningful loading, success, error and empty states. | v1.0 retained | L3027 |
| NFR-028 | Destructive or financially significant administrative actions shall require explicit confirmation. | v1.0 retained | L3028 |

### 5.5 Localization and compatibility

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-029 | Financial values shall use BDT and support the ৳ symbol. | v1.0 retained | L3040 |
| NFR-030 | Business date and time displays shall use Asia/Dhaka unless explicitly stated otherwise. | v1.0 retained | L3041 |
| NFR-031 | The system shall support Unicode text, including Bengali product and customer information. | v1.0 retained | L3042 |
| NFR-032 | The system shall support Bangladesh-specific contact and address formats. | v1.0 retained | L3043 |
| NFR-033 | Core workflows shall operate on the latest two stable major versions of supported Chrome, Firefox, Edge and Safari browsers available at release. | v1.0 retained | L3044 |

### 5.6 Maintainability and testability

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-034 | The codebase shall maintain documented module boundaries and consistent coding conventions. | v1.0 retained | L3052 |
| NFR-035 | Business-critical rules shall be covered by automated tests. | v1.0 retained | L3053 |
| NFR-036 | Critical end-to-end business workflow tests shall pass before release. | v1.0 retained | L3054 |
| NFR-037 | Identified business-logic modules shall achieve at least 80% statement coverage, supplemented by rule and branch testing. | v1.0 retained | L3055 |
| NFR-038 | The deployment process shall support automated build, test and controlled release operations. | v1.0 retained | L3056 |
| NFR-039 | The repository shall contain sufficient documentation to reproduce the development environment. | v1.0 retained | L3057 |

### 5.7 Backup, observability and recovery

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | ---------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-040 | Structured operational logs shall include timestamps and request or operation identifiers. | v1.0 retained | L3065 |
| NFR-041 | The system shall expose appropriate health and error-monitoring information to authorized operators. | v1.0 retained | L3066 |
| NFR-042 | Production-like demonstration data shall be backed up at least daily. | v1.0 retained | L3067 |
| NFR-043 | The proposed Recovery Point Objective shall be 24 hours or less. | v1.0 retained | L3068 |
| NFR-044 | The proposed Recovery Time Objective shall be 4 hours or less. | v1.0 retained | L3069 |
| NFR-045 | Backup restoration shall be successfully tested before release. | v1.0 retained | L3070 |

### 5.8 Privacy and SEO

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| NFR-046 | Public portfolio demonstrations shall use synthetic business and customer records. | v1.0 retained | L3092 |
| NFR-047 | Customer personal information shall only be exposed to authorized users for permitted purposes. | v1.0 retained | L3093 |
| NFR-048 | Customer data retention, deletion and anonymization rules shall be documented without compromising required transactional records. | v1.0 retained | L3094 |
| NFR-049 | Published catalog pages shall support meaningful titles, descriptions and canonical URLs. | v1.0 retained | L3095 |
| NFR-050 | The system shall support a sitemap for public catalog pages and prevent indexing of private administrative and customer pages. | v1.0 retained | L3096 |

### 5.9 Quality measurement and approved supporting constraints

- Security: Phase 05 selects Argon2id, opaque sessions and staff TOTP; details and compatibility are design/spike work.
  HTTPS applies to deployed environments. No unresolved known critical/high exploitable security finding may remain at
  release.
- Availability: 99.5% monthly target excludes documented planned maintenance; configure uptime monitoring before release
  and measure over an actual operating period.
- Accessibility: storefront WCAG 2.2 AA target; manual keyboard, focus order, contrast, screen-reader and checkout
  verification alongside automated tests. Do not claim conformance before evaluation. Core administrative workflows must
  also support keyboard use.
- Localization: English interface; Bengali Unicode product and customer data supported. Latest-two stable major browser
  versions at release are determined at that time, not pinned here.
- Testability: 80% statement coverage applies to identified business-logic modules, supplemented by branch/rule tests.
  The test plan identifies modules and verification method.
- Recovery: daily encrypted off-host backups, rolling 7 daily and 4 weekly copies subject to feasibility; recoverable
  object media, clean restore exercise, reconciliation of external payment/refund outcomes. RPO ≤24 hours and RTO ≤4
  hours are targets requiring measured evidence, not inferred from backup configuration.
- Privacy: BRP retention/anonymization rules govern demo data; detailed deletion procedure and statutory obligations
  remain open. Private-page indexing prevention does not replace authentication/authorization.

<a id="section-6-external-interface-requirements"></a>

## 6. External Interface Requirements

| ID | Effective requirement | Baseline / amendment | Original source |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
| EIR-001 | The payment interface shall support payment initiation, status verification, transaction references and refund operations. | v1.0 retained | L3186 |
| EIR-002 | The courier interface shall support shipment creation, tracking, delivery status and settlement information, either through a simulated provider or authorized manual operations. | v1.0 retained | L3187 |
| EIR-003 | The notification interface shall support transactional messages for account recovery, order confirmation, shipment progress and after-sales updates. | v1.0 retained | L3188 |
| EIR-004 | The media interface shall support secure product image and return-evidence storage and retrieval. | v1.0 retained | L3189 |
| EIR-005 | External communication shall support timeout handling, error reporting and safe recovery without duplicating business operations. | v1.0 retained | L3190 |
| EIR-006 | The system shall distinguish simulated, sandbox and live integration environments and prevent accidental live transactions in demonstration mode. | v1.0 retained | L3191 |

### 6.1 Integration boundary and approved environment choices

| Integration | MVP decision | Future production option |
| ---------------- | ------------------------------------------- | ------------------------------------- |
| Online payment | Sandbox or mock gateway | Eligible Bangladeshi payment provider |
| Cash on Delivery | Complete simulated workflow | Live courier COD collection |
| Courier | Mock integration and manual update | Live courier API |
| Email | Test mailbox or transactional email service | Production email provider |
| SMS | Simulated or deferred | SMS gateway |
| Media storage | Configured persistent storage | Managed object storage |

Phase 05 selects deterministic mock and SSLCOMMERZ sandbox candidate, Pathao sandbox and manual/mock courier, test
mailbox or transactional
email, S3-compatible media storage. SMS is simulated/deferred. No live payment or courier dispatch in demo. Separate
simulated/sandbox/live modes; reconcile uncertain external outcomes before retries; never duplicate business effects.
Product media may be public; return evidence is private and permission scoped. Provider access and exact API/refund
capabilities remain unverified. Interface contracts and adapter design are separate deliverables.

### 6.2 Logical user interfaces

Appendix C retains 48 original and 8 later supporting logical views (56 total). These are not necessarily routes or
completed designs; conditional views follow FR priorities. UI/UX specification owns layouts, interaction detail and
final visual designs.

<a id="section-7-data-requirements"></a>

## 7. Data Requirements

| ID | Effective requirement | Baseline / amendment | Original source |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------- |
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

### 7.1 Conceptual data inventory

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

Logical entities are not a physical schema. Exact tables, columns, constraints and migrations belong to database design
and executable artifacts. The selected implementation uses integer minor units; DR-010 retains the approved observable
exactness obligation. Preserve order-time cost snapshots as required by RD-009, DR-015 and Phase 04 §4.33; authorized
anonymization is a governed exception for identity data, not a change to original financial facts.

### 7.2 Data classification

| Classification | Examples | Access level |
| -------------- | ----------------------------------------------- | -------------------------------------- |
| Public | Published product names, prices, images | Everyone |
| Internal | Unpublished catalog, stock movements | Authorized staff |
| Confidential | Customer contacts, addresses, order details | Customer owner and authorized staff |
| Financial | Costs, payments, refunds, settlement records | Authorized finance and oversight roles |
| Restricted | Password hashes, secrets, authentication tokens | Strict system-controlled access |

<a id="section-8-cross-cutting-business-constraints"></a>

## 8. Cross-cutting Business Constraints

The [BRP](../01-product/business-rules.md) owns the 45 business rules, 30 invariants and policy settings. This section
links their system effects, not a competing policy register.

| Constraint | Software effect | References |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Inventory consistency | Atomic reservation/order, safe release and physical dispatch; no oversell, movement history, inspection before restoration | FR-028, FR-074–080; INV-001–008, INV-030 |
| Purchase history | Stable identifiers, purchase-time prices, costs, quantities, attributes, discounts and address snapshots; no silent overwrite | FR-029, FR-048, FR-073; DR-005/013; INV-009–016 |
| Payment uncertainty | Independent attempt, transaction, order and reservation status; definitive outcome before unsafe release/retry; retain distinct late/excess transactions | FR-033–037/044/078; CR-001/002/003 |
| After-sales | Eligible quantity including unresolved requests; inspection and replacement allocation; auditable refund obligation | FR-056–064; CR-004/005; INV-019/023–025 |
| Authorization | Verified customer/guest ownership, resource scope, state guards, deny default, MFA and separate privileged approval | FR-040/041/084/085; CR-007; INV-026–029 |
| Financial integrity | Exact amounts, deterministic allocation, refund commitments capped, financial corrections traceable; settlement not inferred from delivery | FR-026/027/038/039/063; DR-010/015; INV-017–022 |
| External failure | Notifications recoverable; provider events authenticated/verified; safe retry and reconciliation | NFR-014/018–020; EIR-005/006 |

### 8.1 Financial calculations and recognition

Use the BRP monetary policy for original net item values, full and partial refund eligibility, shipping costs and
adjustments. `Refundable = verified collected funds − succeeded refunds − committed pending refunds` (also enforce
eligible net item limits). A failed or unknown refund retains an unresolved obligation until safely resolved. Percentage
amounts round half up before allocation; for eligible values `V_i`, proportional order discount
`D_i = D × V_i / sum(V_j)` is allocated in exact minor units by largest remainder and stable item ID tie-break. The
allocation total must equal the original discount. Deterministic per-unit residual allocation details remain an
implementation decision, not permission to use floating point or reprice retained items. No retrospective coupon
repricing after return in MVP. Equal-value exchange does not create duplicate full-price revenue.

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
adjustments recognized separately without silently changing historical sales facts. Damaged returns do not automatically
reverse COGS; appropriate loss/write-off treatment remains relevant. These are operational reporting rules, not
statutory accounting. Advanced report UI remains S; underlying data integrity and reconciliation remain M where
specified.

### 8.2 Eligibility decision references

Source §§4.34–4.38 establish publication, checkout, confirmation, cancellation and return decision tables. The effective
FRs in §4 and approved BRP govern. Full state machines, permission matrix and detailed exception sequences belong to
Documents 06–08. No additional permission is implied by a business role or a scenario example.

<a id="section-9-acceptance-criteria-and-verification"></a>

## 9. Acceptance Criteria and Verification

All mandatory requirements must be verifiable. Critical scenarios follow Given–When–Then: scenario states
precondition/action; expected result states the outcome. The original AC register is preserved; §9.2 applies later
approved guards. These are planned specifications, not executed tests. AC-003 reconstructs the two-buyer condition from
§3.40 and §4.55 because the interactive export does not retain the full scenario. AC-027/028 and other coupon-dependent
cases apply only when promotions are enabled; the mandatory pricing and refund constraints remain in force.

### 9.1 Original critical acceptance criteria

| AC | Scenario | Expected result | Source |
| ------ | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------- |
| AC-001 | A draft product has no sellable variant; authorized catalog manager attempts publication. | Reject publication, identify missing requirement and retain draft status. | FR-065/069/072; L3278–3292 |
| AC-002 | Published Panjabi size M available, size L zero stock; attempt to add L. | Reject unavailable variant without affecting M availability. | FR-015/017/022; L3294–3308 |
| AC-003 | Only one sellable unit remains; two concurrent customers attempt purchase (reconstructed from §3.40). | Exactly one succeeds; either may win; available stock remains zero, never negative. | FR-028/077; NFR-017; L3310–3316, §3.40 |
| AC-004 | A product price changes after being added to cart; customer attempts checkout | Updated price is shown and customer reconfirms before ordering | L3322 |
| AC-005 | A guest submits valid checkout details | Order is created without requiring registration | L3323 |
| AC-006 | Merchandise subtotal ৳1,000; Dhaka delivery selected; no discount | Final payable amount is ৳1,070 | L3324 |
| AC-007 | The same checkout submission is retried | Only one order and one stock reservation exist | L3325 |
| AC-008 | A valid COD order is verified | Order becomes Confirmed; payment remains Unpaid | L3326 |
| AC-009 | A valid online payment is independently verified | Payment becomes Paid and eligible order becomes Confirmed | L3327 |
| AC-010 | A successful payment callback is delivered three times | Only one successful financial transaction is recorded | L3328 |
| AC-011 | A payment callback amount differs from the order amount | Order is not confirmed; discrepancy is flagged | L3329 |
| AC-012 | Payment reservation expires and provider confirms no successful payment | Reservation is released exactly once | L3330 |
| AC-013 | Payment succeeds after stock reservation has been released | System safely reallocates stock or records refund resolution; no overselling | L3331 |
| AC-014 | An unfulfilled order with 3 reserved units is cancelled | Exactly 3 reserved units are released | L3332 |
| AC-015 | An order with 2 reserved units is dispatched | Reserved and on-hand quantities each decrease by 2 | L3333 |
| AC-016 | Staff attempts Pending → Delivered transition | Invalid state transition is rejected | L3334 |
| AC-017 | Product name and price change after purchase | Historical order values remain unchanged | L3335 |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details | L3336 |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible | L3337 |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded | L3338 |
| AC-021 | A customer submits a normal return on day 5 after delivery | Request is accepted if all eligibility conditions are satisfied | L3339 |
| AC-022 | Customer requests 3 returned units after purchasing only 2 | Request is rejected | L3340 |
| AC-023 | A damaged returned item fails quality inspection | Item does not increase sellable inventory | L3341 |
| AC-024 | Requested replacement variant has no available stock | Exchange is not confirmed; alternative resolution is offered | L3342 |
| AC-025 | Refundable balance is ৳1,200; refund request is ৳1,500 | Refund is rejected | L3343 |
| AC-026 | Refund operation is retried following a timeout | No duplicate monetary refund occurs | L3344 |
| AC-027 | An expired coupon is submitted | Discount is not applied | L3345 |
| AC-028 | Coupon reduces merchandise amount below zero | Negative merchandise total is prevented | L3346 |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved | L3347 |
| AC-030 | Customer completes the purchase journey using keyboard only | Core purchase workflow remains operable | L3348 |
| AC-031 | Backup is restored into a clean recovery environment | Required business records are recoverable and integrity checks pass | L3349 |
| AC-032 | Courier reports delivery failure | Shipment and order reflect the exception without falsely recording a successful delivery | L3350 |
| AC-033 | Provider times out during shipment creation | Retry or reconciliation does not produce an untracked duplicate shipment | L3351 |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied | L3352 |

### 9.2 Effective acceptance clarifications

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

### 9.3 Phase 04 critical verification anchors (not executed)

| ID | Scenario | Expected result | Line |
| --------- | ------------------------------------------------- | ------------------------------------------------ | ---- |
| SA-TC-001 | Concurrent last-item purchase | One committed order and one reservation | 5513 |
| SA-TC-002 | Checkout retry with same submission | Same order identifier returned | 5514 |
| SA-TC-003 | Same submission ID with changed data | Conflicting request rejected | 5515 |
| SA-TC-004 | Payment succeeds after browser closes | Payment independently recovered | 5516 |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded | 5517 |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released | 5518 |
| SA-TC-007 | COD confirmation exceeds 24 hours | Pending order expires and stock released | 5519 |
| SA-TC-008 | Cancellation and dispatch attempted concurrently | Consistent single winning transition | 5520 |
| SA-TC-009 | Packed cancellation without manager authorization | Rejected | 5521 |
| SA-TC-010 | Receive identical stock operation twice | Single inventory increment | 5522 |
| SA-TC-011 | Stale courier event arrives after delivery | Delivered state preserved | 5523 |
| SA-TC-012 | Partial return after coupon discount | Correct original net purchase value refunded | 5524 |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected | 5525 |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated | 5526 |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected | 5527 |
| SA-TC-016 | Returned item fails inspection | Sellable stock unchanged | 5528 |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable | 5529 |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied | 5530 |

### 9.4 Planned verification coverage expansion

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

<a id="section-10-requirements-traceability"></a>

## 10. Requirements Traceability

The BRD owns original BO-to-BREQ mapping; the following is a source snapshot for traceability, not a second maintained
register. Original BR/FR and BREQ/FR/verification mappings below remain evidence, not a claim that all 171 are fully
traced. Document 20 owns expanded RTM.

### 10.1 Original BO-to-BREQ mapping

| Business objective | Related requirements |
| ------------------------------- | --------------------------------- |
| BO-001 — Digital sales channel | BREQ-001, 004 |
| BO-002 — Nationwide reach | BREQ-005, 008 |
| BO-003 — Shopping experience | BREQ-002, 003, 010, 011, 015 |
| BO-004 — Centralized operations | BREQ-007, 009, 012, 013, 014, 018 |
| BO-005 — Inventory efficiency | BREQ-006, 007 |
| BO-006 — Marketing | BREQ-016, 018, 019, 020, 021 |
| BO-007 — Data-driven decisions | BREQ-009, 014, 017 |
| BO-008 — Business expansion | BREQ-019, 021, 022 |

### 10.2 Original BR-to-requirement mapping (§3.39)

| Business rules | Related functional requirements |
| -------------------------------------------- | ------------------------------- |
| BR-001, 002 — Unique identifiers | FR-065, 069; DR-001, 002 |
| BR-003, 004 — Publication and visibility | FR-010, 015, 072 |
| BR-005 — Valid selling price | FR-070, 072 |
| BR-006 — Historical product preservation | FR-073 |
| BR-007 — Multiple collections | FR-067 |
| BR-008, 009 — Valid SKU-level inventory | FR-074, 077 |
| BR-010 — Quantity validation | FR-017, 018, 022, 028 |
| BR-011 — Cart does not reserve stock | FR-017, 028 |
| BR-012, 013 — Reservation and release | FR-028, 037, 078 |
| BR-014, 015 — Inspection and adjustment | FR-060, 061, 076, 080 |
| BR-016, 017 — Guest checkout and order ID | FR-007, 023, 029 |
| BR-018 — Contact and delivery address | FR-024 |
| BR-019, 020 — Historical order snapshots | FR-029, 073 |
| BR-021 — Valid state transition | FR-045, 048 |
| BR-022, 023 — Cancellation and authorization | FR-046, 085 |
| BR-024 — BDT currency | NFR-029, DR-006 |
| BR-025, 026 — Payment verification | FR-034, 035 |
| BR-027 — COD confirmation | FR-031, 043 |
| BR-028 — Refund amount constraint | FR-039 |
| BR-029 — Independent statuses | FR-033, 044, 045 |
| BR-030 — Refund records | FR-039, 063 |
| BR-031, 032, 033 — Coupon eligibility | FR-090, 091 |
| BR-034, 035 — Discount limits | FR-026, 027, 091 |
| BR-036, 037 — Return eligibility | FR-056, 057 |
| BR-038 — Replacement availability | FR-062 |
| BR-039, 040 — Inspection and resolution | FR-059, 060, 063 |
| BR-041, 042 — Staff access | FR-082, 084, 085 |
| BR-043 — Audit records | FR-048, 080, 088 |
| BR-044 — Financial record integrity | FR-035, 039; DR-006, 007, 013 |
| BR-045 — Customer information privacy | FR-086, NFR-047 |

### 10.3 Original BREQ-to-requirement mapping (§3.40)

| Business requirement | Related FR | Verification reference |
| --------------------------------------- | ----------------------- | ------------------------------- |
| BREQ-001 — Digital sales channel | 009–015 | Storefront walkthrough |
| BREQ-002 — Accurate product information | 015, 065–072 | AC-001, 002 |
| BREQ-003 — Product discovery | 010–014 | Search and filter tests |
| BREQ-004 — Online purchasing | 017–030 | AC-003–007 |
| BREQ-005 — Payment methods | 031–037 | AC-008–013 |
| BREQ-006 — Accurate inventory | 074–081 | AC-003, 014, 015 |
| BREQ-007 — Order processing | 040–048 | AC-016, 017 |
| BREQ-008 — Delivery operations | 049–054 | AC-006, 032, 033 |
| BREQ-009 — Financial records | 033–039, 063 | AC-010, 025, 026 |
| BREQ-010 — Order tracking | 040, 041, 051–055 | AC-018, 019, 032 |
| BREQ-011 — Returns and exchanges | 056–064 | AC-021–026 |
| BREQ-012 — Staff operations | 082–089, 099 | AC-020, 029, 034 |
| BREQ-013 — Information protection | 085, 086; NFR-006–016 | AC-018–020, 034 |
| BREQ-014 — Historical records | 029, 048, 073, 080, 088 | AC-017, 029, 031 |
| BREQ-015 — Business policies | 089, 094 | Policy publication tests |
| BREQ-016 — Promotions | 026, 090–092 | AC-027, 028 |
| BREQ-017 — Reporting | 095–098 | Report reconciliation tests |
| BREQ-018 — Content management | 093, 094 | Content publication tests |
| BREQ-019 — Customer retention | 016, 055 | Wishlist and notification tests |
| BREQ-020 — Product reviews | 100 | Verified purchase tests |
| BREQ-021 — Loyalty program | Deferred | Future release |
| BREQ-022 — POS integration | Deferred | Future release |

Phase 04 §4.57 provides a refined subset of UC/invariant/test mappings; Phase 05 §5.56 adds high-risk
design-to-verification links. Neither is complete. The full RTM should track requirement ID, source, BREQ/BR/INV where
applicable, UC/AC or verification method, release, work item, test ID/evidence and status. Mark deferred or
not-yet-mapped explicitly rather than falsely claiming coverage.

### 10.4 Refined traceability source anchors

| Business requirement | Functional requirement | Use case | Verification |
| -------------------- | ---------------------- | ----------------------------- | ---------------------------------- |
| BREQ-002 | FR-072 | UC-017 | AC-001 |
| BREQ-003 | FR-012–014 | UC-004 | Search/filter scenarios |
| BREQ-004 | FR-028 | UC-007 | SA-TC-001 |
| BREQ-004 | FR-030 | UC-007 | SA-TC-002, 003 |
| BREQ-005 | FR-034, 035 | UC-008 | AC-009–011 |
| BREQ-005 | FR-037 | UC-008 | SA-TC-006 |
| BREQ-006 | FR-077–080 | UC-019, 020, 023 | SA-TC-001, 010 |
| BREQ-007 | FR-043–046 | UC-021, 022, 011 | SA-TC-007–009 |
| BREQ-008 | FR-050–054 | UC-023 | SA-TC-011, AC-032, 033 |
| BREQ-009 | FR-035, 039 | UC-024, 027 | SA-TC-005, 013 |
| BREQ-010 | FR-040, 041, 053 | UC-010 | AC-018, 019 |
| BREQ-011 | FR-056–064 | UC-012, 025–027 | SA-TC-012, 016 |
| BREQ-012 | FR-083–085 | UC-031 | SA-TC-015, 018 |
| BREQ-013 | FR-085, NFR-047 | UC-016, 031 | Authorization scenarios |
| BREQ-014 | FR-029, 048, 080, 088 | UC-007, 020, 032 | AC-017, 029 |
| BREQ-015 | FR-089, 094 | UC-015, 031 | Policy validation |
| BREQ-016 | FR-026, 090–092 | UC-029 | AC-027, 028 |
| BREQ-017 | FR-095–098 | UC-030 | Financial reconciliation scenarios |
| BREQ-018 | FR-093, 094 | UC-029 | Publication scenarios |
| BREQ-019 | FR-016, 055 | UC-013, notification behavior | SA-TC-017 |
| BREQ-020 | FR-100 | UC-014 | Verified purchase scenarios |

<a id="section-11-approved-requirements-decisions"></a>

## 11. Approved Requirements Decisions

The approved RD identifiers and original decisions are retained with later interpretation. Document 19 owns the living
cross-phase decision and risk register.

| ID | Original decision | Line | Current treatment |
| ------ | ------------------------------------------------------------------------- | ---- | --------------------------------------------------------------------------------- |
| RD-001 | Email and password-based customer registration | 3610 | Retain approved decision. |
| RD-002 | Email verification for registered accounts | 3611 | Retain approved decision. |
| RD-003 | Email and mobile number required during guest checkout | 3612 | Retain approved decision. |
| RD-004 | Secure guest order-access credentials | 3613 | Retain approved decision. |
| RD-005 | One primary outbound shipment per order | 3614 | One primary outbound; separate after-sales shipments. |
| RD-006 | Full and partial item returns supported | 3615 | Retain approved decision. |
| RD-007 | Equal-value, same-product variant exchanges in MVP | 3616 | CR-004: after inspection; equal-value same product. |
| RD-008 | One coupon per order | 3617 | Conditional enhancement, not MVP coupon obligation. |
| RD-009 | Order-time price, address and cost snapshots | 3618 | Include cost snapshot, DR-015. |
| RD-010 | Separate order, payment, shipment and after-sales states | 3619 | Phase 04 adds attempt, reservation, settlement and refund lifecycle distinctions. |
| RD-011 | Auditable stock movement history | 3620 | Retain approved decision. |
| RD-012 | English UI with Bengali Unicode support | 3621 | Retain approved decision. |
| RD-013 | Asia/Dhaka business timezone | 3622 | Retain approved decision. |
| RD-014 | 100 concurrent simulated users as baseline load target | 3623 | Target only; workload design pending. |
| RD-015 | 99.5% targeted monthly availability | 3624 | Target only; monitoring evidence required. |
| RD-016 | 80% statement coverage target for identified business-logic modules | 3625 | Identified modules only; branch/rule tests also required. |
| RD-017 | Daily backup with 24-hour RPO and 4-hour RTO | 3626 | Phase 05 encrypted off-host, retention and restore rehearsal; evidence pending. |
| RD-018 | WCAG 2.2 AA storefront accessibility target | 3627 | Target, not verified conformance. |
| RD-019 | Multi-factor authentication for publicly deployed privileged staff access | 3628 | Privileged MFA; Phase 05 TOTP selected, spike pending. |
| RD-020 | Sandbox or mock external integrations in portfolio environment | 3629 | Mock/sandbox and live disabled; provider verification pending. |

<a id="section-12-open-issues-and-dependencies"></a>

## 12. Open Issues and Dependencies

### 12.1 Original open-issue register and current disposition

A resolved policy or selected technology is not a verified implementation. Relevant remaining details must be resolved
before implementing or releasing the affected capability.

| Issue | Original pending decision | Original resolution phase | Current status | Evidence / next step |
| ------ | ------------------------------------------------------------------------ | ----------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| OI-001 | Specific technology stack | Phase 05 | Selected, validation pending | Phase 05 stack chosen; spike 001; compatibility not proven. |
| OI-002 | Payment provider and supported API operations | Phase 05 | Selected, access/testing pending | Mock and SSLCOMMERZ sandbox; spike 004; no live transactions. |
| OI-003 | Courier provider | Phase 05 | Resolved for demo; commercial deferred | Pathao sandbox with mock/manual fallback; live provider outside scope. |
| OI-004 | Detailed role-action permission matrix | Phase 04 | Logical decision approved; verification pending | §4.43–4.44 matrix/AUTH-001–010; complete resource-action coverage in Document 08, spike 006. |
| OI-005 | Payment reservation reconciliation timeout and manual escalation rules | Phase 04 | Resolved in baseline | CR-001; actual provider behavior and tests pending. |
| OI-006 | COD confirmation deadline and abandoned-order expiration | Phase 04 | Resolved in baseline | CR-002; scheduling and race verification pending. |
| OI-007 | Detailed exchange, inspection rejection and fulfillment exception states | Phase 04 | Resolved at business behavior level | CR-003/004; detailed state machines and exception tests later. |
| OI-008 | Data retention periods and anonymization process | Phase 04–05 | Partially resolved | §4.51 + §5.48 retention/backup; deletion and legal obligations outstanding. |
| OI-009 | Performance test infrastructure and exact load model | Phase 07–09 | Partially specified | §3.24/5.42 baseline; Phase 07 resources; exact performance model/environment in test plan. |
| OI-010 | Hosting budget and development timeline | Phase 07 | Planning assumptions approved | §7.58: actual availability, hardware, budget, expertise, velocity not verified. |
| OI-011 | Final visual brand identity | Phase 06 | Design specification selected | Phase 06 brand/design direction; high-fidelity designs and validation outstanding. |
| OI-012 | Live commercial taxation and regulatory compliance | Before real commercial launch | Commercial launch prerequisite | No independently verified statutory compliance, live payments or live courier. |
| OI-013 | Coupon allocation, refund proration and rounding details | Phase 04 | Core decision approved; residual details open | CR-005; per-unit minor-unit tie treatment and exceptional shipping specifics before implementation. |
| OI-014 | Guest cart merging after customer login | Phase 04 | Resolved in baseline | CR-006; merge implementation and tests pending. |
| OI-015 | Exact KPI reporting cutoffs and cost recognition rules | Phase 04 | Recognition rules approved | CR-008; detailed KPI denominator/eligibility and reporting tests where applicable. |

### 12.2 Reconciliation and residual gap register

The 26 findings from the approved blueprint are recorded as documentation/implementation risks, not new priorities.
G-01–09, G-10 supporting wording, G-11/12/13/22/23/24 and G-26 acceptance anchors are addressed in this consolidation at
specification level; remaining implementation, coverage and evidence tasks are open as stated below. Other gaps remain
assigned to their named resolution artifact.

| ID | Risk | Source | Finding | Approved blueprint treatment / outstanding work | Resolution owner/artifact |
| ---- | ------ | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| G-01 | High | SRS v1.0 + CRs, §4.58 | Standalone effective SRS missing; FR-046 blanket cutoff obsolete. | Apply all eight CRs; retain originals and direct mappings. | Document 04 |
| G-02 | High | FR-033–037/044; §§4.9,4.45 | Expiry is initiation cutoff, not safe stock-release deadline; duplicate event vs genuine second payment. | Specify verified outcomes, unresolved holds, late/excess payment and terminal cancellation. | SRS + workflows; spike 004 |
| G-03 | High | FR-043/078, §4.46 | COD expiry separate from online deadline and confirmed allocation. | 24 elapsed hours unconfirmed; release once; confirmed retained. | SRS + workflows |
| G-04 | High | FR-045/046, §4.47 | Packed exception, booking timeout and physical handover race. | Manager-only guard, safe reconciliation, no physical handover; concurrency verification. | SRS + workflow/test spec |
| G-05 | High | FR-057/060–063, §§4.38,4.47 | Overlapping return quantities and replacement reservation timing. | Seven elapsed days; inspection before allocation; eligible same-product equal value; preserve failure obligations. | SRS + after-sales design |
| G-06 | High | FR-026/027/039, DR-010, §4.48 | Rounding and concurrent refund caps; per-unit residual details not exhaustively specified. | Preserve exact BDT/minor-unit model and deterministic allocation; resolve per-unit remainder and exceptional shipping before feature. | SRS + finance design |
| G-07 | High | FR-021/022, §4.49 | Guest merge conflicts and repeated merge; no reservation. | Apply approved merge conditions, notifications, safe retry. | SRS + use cases |
| G-08 | High | FR-084/085, §4.44 | Role-only permission insufficient; unrestricted self-escalation. | Deny-by-default resource/state checks, separate approval, session revocation, MFA. | SRS + authorization; spike 006 |
| G-09 | High | FR-095–097/DR-015, §4.50 | Placed orders not sales; return adjustments and COGS reversal. | Event recognition, period rules; reporting stays S while financial facts remain required. | SRS + finance design |
| G-10 | High | FR-094; §5.27 L7077; §5.17 L6573 | Display is explicit M; later approved design also requires admin policy/content-page management. Endpoint/permission/AC coverage incomplete. | Record later approved mandatory capability as FR-094 supporting clause with provenance, no new ID/priority; exact admin operations, API routes and tests to be resolved in content design. | Document 04 + API/authorization design |
| G-11 | High | FR-028/030; UC-007; SA-TC-001–003 | Atomic failure and conflicting idempotency payload require explicit coverage. | Preserve same-result retry, changed-payload rejection and rollback. | SRS + spikes 002/003 |
| G-12 | Medium | FR-072, §4.34; AC-001/002 | Zero-stock publication vs purchase eligibility. | Valid complete product may publish without available stock; purchase cannot. | SRS + catalog design |
| G-13 | Medium | FR-055/064, NFR-019/020; SA-TC-017 | Notification failure not purchase failure. | Retain committed purchase and recover notifications. | SRS + durable jobs spike 005 |
| G-14 | Medium | FR-025/049; BRP gap register | Exact serviceable zones, validation, working-day calendar and setting ranges incomplete. | Retain approved defaults and target; resolve implementation data and ranges before feature. | Delivery/settings design |
| G-15 | High | NFR-001–005; §3.24, §5.42 | Load baseline exists, not a reproducible complete test profile. | Preserve targets/data/workload; define test environment, endpoints, arrival model, warm-up, device/network and measurement method. | Test plan, before performance tests |
| G-16 | Medium | NFR-022, §7.52 | 99.5% availability target not verified by pre-release smoke test. | Configure monitoring pre-release; measure over actual operating period. | Operations/Test report |
| G-17 | High | NFR-015/016/024/037/042–045; §7.52 | Security/accessibility/coverage/recovery targets not yet evidenced. | Define measurable test scope, identified modules and restore exercise; do not claim conformance. | Security/test/operations design |
| G-18 | Medium | NFR-048, OI-008; §§4.51,5.48,5.55 | Technical retention selected; deletion/anonymization and statutory obligations incomplete. | Reference BRP retention, encrypted off-host backup; preserve financial facts; defer legal claims. | Security/Operations |
| G-19 | High | EIR-001/002/005/006, §§5.34–5.36,7.52 | Provider selection does not prove access or capability. | Mock accepted for FR-032; sandbox spike; Pathao sandbox and manual/mock courier; live disabled. | Provider integration design |
| G-20 | Medium | §3.32, §6.38, §6.57 | 48 original views plus 8 supporting; high-fidelity designs not complete. | Keep logical coverage, not route count; reference UX artifact. | UI/UX design |
| G-21 | Medium | §§3.39–3.40,4.57,5.56 | Mappings are partial, especially NFR/DR/EIR and individual test cases. | Preserve source mappings; expand as living RTM with all 171 IDs and evidence status. | Document 20 + milestones |
| G-22 | Medium | AC-027/028, FR-026/090–093 | Coupon scenarios approved but enhancement conditional; mandatory itemized total still applies. | Do not mark coupon AC as mandatory MVP or remove from baseline. | SRS + test plan |
| G-23 | Medium | RD-009, DR-005, §4.33 | DR-005 list lacks explicit cost snapshot; other approved requirements include it. | Link RD-009/DR-015; preserve cost and authorized anonymization distinction. | SRS + database design |
| G-24 | Medium | FR-006/087/081 and FR-016/098/100 | Optional capabilities may appear in screen/architecture registers. | Keep S/C priority and conditional view coverage; avoid implicit MVP expansion. | SRS + planning |
| G-25 | Medium | §3.46, §5.55, §7.58 | Earlier issues marked deferred despite later selections; actual capacity/budget not validated. | Update status transparently, retain original issue IDs and proposed resolution phases. | SRS issue summary + Document 19 |
| G-26 | Medium | §3.38, §4.56 | 34 AC and 18 critical tests not exhaustive; AC-003 export lacks full interactive scenario. | Preserve visible expected result, reconstruct two-buyer Given/When only from explicit 3.40/4.55 references; label reconstruction. Add proposed verification coverage without inventing approved AC IDs. | SRS + test specifications |

### 12.3 Technical dependencies

SPIKE-001 runtime/toolchain compatibility, SPIKE-002 concurrent reservation, SPIKE-003 cross-module rollback are
engineering foundation blockers. SPIKE-004 payment sandbox, SPIKE-005 durable jobs, SPIKE-006 sessions/MFA/RBAC,
SPIKE-007 object storage and SPIKE-008 deployment require verified outcomes before their relevant feature/release. The
Development Plan owns timeboxes and dependencies; no spike is executed by this document. Exact delivery-zone dataset,
working-day calendar, allowed configuration ranges, per-unit financial remainder and exceptional shipping refund cases
require feature-level resolution. Commercial tax, provider agreements and statutory retention remain outside verified
portfolio readiness.

<a id="section-13-change-control-and-baseline-management"></a>

## 13. Change Control and Baseline Management

After standalone approval, no new scope or reduction is silently introduced. Preserve IDs and historical statements;
submit a change request with business rationale and affected requirements, rules, design, security, data, tests, cost,
scope, effort, schedule and risk. The owner approves, rejects or defers it. Synchronize SRS, BRP/BRD where affected,
RTM, backlog and tests; then implement and verify. Use Git history and explicit amendment IDs; do not maintain duplicate
normative registers.

### 13.1 Change request template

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

### 13.2 Versioning

0.x = working drafts; 1.0 = initial approved baseline; 1.1 = approved minor changes consolidated; 2.0 = significant
scope/behavior revisions. Software release labels are independent. Retain original source and approved versions in
history.

<a id="section-14-requirements-validation-and-release-acceptance"></a>

## 14. Requirements Validation and Release Acceptance

### 14.1 Specification review

Review correctness against approved business needs, completeness, unambiguity, consistency, feasibility, verifiability,
traceability, prioritization, modifiability and atomicity. The document has explicit residual gaps (§12); completeness
of the requirement inventory does not establish that every detailed contract or verification scenario is finished. The
actual checks performed are listed in Appendix B.

### 14.2 Portfolio v1.0 acceptance gates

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
measurement period; configure monitoring before release. Deterministic mock is permitted for FR-032 if sandbox access is
unavailable, but sandbox-tested status cannot be claimed. Backup restoration, concurrency, security, accessibility,
provider failure/reconciliation and performance results are not yet available. No public portfolio release may be called
commercially ready on the basis of these requirements alone.

<a id="section-15-approval"></a>

## 15. Approval

| Item | Status |
| ----------------------------------------- | ----------------------------------------- |
| Original Phase 03 SRS v1.0 and CR-001–008 | Approved historical requirements baseline |
| Project Charter, BRD, BRP | Owner approved in conversation |
| SRS v1.1 blueprint | Owner approved |
| Standalone SRS v1.1 | Approved |
| Approval date / effective baseline date | Individual date unrecorded |

The owner reviews this standalone document for correctness, completeness and consistency. Approval establishes the
consolidated SRS v1.1 as the requirements baseline, not proof of implementation or test success. Future revisions use
§13. No source document was altered by preparation of this SRS.

<a id="section-appendix-a-amendment-history"></a>

## Appendix A — Amendment History

The following direct CR target sets are preserved exactly from Phase 04 §4.58; effective statements are in §§4 and 7.
Other references are dependencies, not additional formal targets.

| CR | Direct affected IDs | Source | Approved change rationale | Verification anchors |
| ------ | ---------------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| CR-001 | FR-033, FR-034, FR-035, FR-036, FR-037, FR-044 | §§4.9,4.45 | 15-minute original initiation window; 5-minute reconciliation; 60-minute unresolved escalation; no unsafe release/retry; verified late/excess retained, safe recovery only when eligible, otherwise refund; terminal cancelled never reopened | AC-009–013; SA-TC-004–006 |
| CR-002 | FR-043, FR-078 | §4.46 | 24 elapsed hours unconfirmed COD; verify contact/order; cancel/release on rejection or expiry; confirmed allocation retained | AC-008/014; SA-TC-007 |
| CR-003 | FR-045, FR-046 | §§4.37,4.47 | Manager-only packed cancellation, no physical handover, booking resolved, safe payment handling; normal customer before packing | AC-014/016; SA-TC-008/009 |
| CR-004 | FR-057, FR-060, FR-061, FR-062, FR-063 | §§4.15,4.38,4.47 | Inspection first, eligible equal-value same-product variant, conditional approval, allocation retained to dispatch/cancel; alternatives/refund if unavailable | AC-021–024; SA-TC-016 |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | §§4.16,4.48 | Exact minor units, round half up, largest remainder stable item tie-break, original net unit values, committed pending refunds count, separate shipping policy | AC-006/025–028; SA-TC-012/013 |
| CR-006 | FR-021, FR-022 | §4.49 | Idempotent merge; sum then cap; price/purchasability revalidate, notify, preserve original carts on failure; no reservation | AC-004; SA-TC-014 |
| CR-007 | FR-084, FR-085 | §4.44 | Deny-by-default, resource and state checks, MFA, independent approval and no self-escalation, revocation effective | AC-018–020/034; SA-TC-015/018 |
| CR-008 | FR-095, FR-096, FR-097, DR-015 | §4.50 | Delivered gross sales, event-based returns and adjustments, cost snapshot and eligible sellable reversal, separate collections/settlements; Asia/Dhaka inclusive/exclusive ranges | Report reconciliation and period-boundary cases (proposed) |

### A.1 Original statements of the 27 direct targets (historical v1.0)

| Requirement | Original v1.0 statement | Priority (FR only) | CR | Source |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ------ | ------ |
| FR-021 | The system shall preserve guest carts across page reloads and registered carts across sessions. | M | CR-006 | L2510 |
| FR-022 | The system shall revalidate product availability, price and quantity before checkout completion. | M | CR-006 | L2511 |
| FR-026 | The system shall validate and apply eligible promotional discounts when promotions are enabled. | S | CR-005 | L2554 |
| FR-027 | The system shall display the final itemized payable amount before order submission. | M | CR-005 | L2555 |
| FR-033 | The system shall associate each payment attempt with its corresponding order and amount. | M | CR-001 | L2636 |
| FR-034 | The system shall independently verify online payment results before marking payments successful. | M | CR-001 | L2637 |
| FR-035 | The system shall prevent duplicate provider events from creating duplicate financial records. | M | CR-001 | L2638 |
| FR-036 | The system shall support failed-payment retries within the applicable reservation period. | M | CR-001 | L2639 |
| FR-037 | The system shall expire abandoned payment attempts and release stock after safe payment reconciliation. | M | CR-001 | L2640 |
| FR-039 | The system shall support auditable full and partial refunds without exceeding the refundable balance. | M | CR-005 | L2642 |
| FR-043 | Authorized staff shall be able to verify and confirm eligible COD orders. | M | CR-002 | L2671 |
| FR-044 | The system shall confirm online-paid orders only after payment verification and valid stock allocation. | M | CR-001 | L2672 |
| FR-045 | Authorized staff shall be able to transition orders through valid fulfillment states. | M | CR-003 | L2673 |
| FR-046 | Customers and authorized staff shall be able to cancel eligible orders before packing. | M | CR-003 | L2674 |
| FR-057 | The system shall validate the request window and remaining eligible item quantity. | M | CR-004 | L2731 |
| FR-060 | The system shall record returned product receipt and quality inspection results. | M | CR-004 | L2734 |
| FR-061 | The system shall permit inspected sellable products to be returned to available inventory. | M | CR-004 | L2735 |
| FR-062 | The system shall reserve an eligible replacement variant before confirming an exchange. | M | CR-004 | L2736 |
| FR-063 | Approved refunds shall be associated with the original order, applicable items and financial transactions. | M | CR-004 | L2737 |
| FR-078 | The system shall release eligible reservations following cancellation or reconciled expiry. | M | CR-002 | L2783 |
| FR-084 | Authorized administrators shall be able to assign and revoke roles and permissions. | M | CR-007 | L2866 |
| FR-085 | The system shall enforce role and resource-level permissions on every protected operation. | M | CR-007 | L2867 |
| FR-095 | Authorized staff shall be able to view sales, order and inventory dashboard summaries. | S | CR-008 | L2904 |
| FR-096 | Authorized staff shall be able to filter reports by an applicable date range and business status. | S | CR-008 | L2905 |
| FR-097 | Authorized staff shall be able to view revenue, discounts, refunds and gross profit reports. | S | CR-008 | L2906 |
| DR-010 | Financial calculations shall use exact decimal or integer minor-unit representations rather than imprecise floating-point arithmetic. | — | CR-005 | L3243 |
| DR-015 | Financial reports shall preserve the applicable merchandise cost snapshot and distinguish sales, refunds, collections and settlements. | — | CR-008 | L3248 |

### A.2 Supporting clause outside the CR target sets

FR-094 original statement: The system shall display published delivery, return, privacy, contact and terms information.
The later Phase 05 approved mandatory admin policy/content-page management (§5.17, L6573; §5.27, L7077) is integrated
under the same M ID as a source-attributed supporting clause, not a ninth CR. Exact admin operations, routes,
permissions and test coverage are still open. Other retained statements are supplemented by applicable approved module
notes; their priorities and original wording remain intact.

<a id="section-appendix-b-source-traceability-and-validation"></a>

## Appendix B — Source Traceability and Validation

Source line pointers refer to physical lines in `SHAAJ.md`; no new citations or external market/provider verification
are asserted. The following source inventory is retained from the approved blueprint.

| Source | Coverage | Consolidation scope |
| ------------------------------------------------------ | -------------------------------------------------------------- | -------------------------------------------------------------------- |
| Phase 03 §§3.2–3.9 (2285–2435) | Purpose, scope, elicitation, IDs, system context, 14 actors | Consolidate context; original actor register retained |
| §§3.10–3.22 (2438–2927) | 12 FR groups, 100 IDs and contextual rules | Effective FR tables, original statements in history/appendix |
| §§3.23–3.31 (2930–3099) | 50 NFR; performance targets and quality boundaries | Preserve exact measurement targets; mark test profiles pending |
| §§3.32–3.36 (3102–3263) | 48 UI candidates, 6 EIR, 15 DR, data classification | Reference UX views, preserve interface/data requirements |
| §3.38 (3276–3357) | 34 AC; AC-001–003 prose, AC-004–034 rows | Preserve original scenarios and apply approved clarifications |
| §§3.39–3.40 (3360–3453) | BR/FR, BREQ/FR verification mapping | Source snapshot; full living RTM belongs to Document 20 |
| §§3.41–3.49 (3456–3747) | Release strategy, 15 OSR, 20 RD, 15 OI, change process | Consolidate status and governance without duplicate living registers |
| Phase 04 §§4.8–4.16, 4.22–4.51, 4.53–4.58 | Behavior, invariants, exceptions, 18 SA-TC, CR mapping | Effective refinements, linked use-case/state/authorization docs |
| Phase 05 §§5.27–5.28, 5.30–5.36, 5.42, 5.48, 5.55–5.56 | Design selections, policy admin, provider/recovery constraints | Record derived constraints; no unvalidated capability claims |
| Phase 06 §§6.38, 6.43, 6.57 | 8 additional views; accessibility; incomplete visual design | 56 logical views, not routes; UX owns detailed design |
| Phase 07 §§7.7–7.9, 7.15, 7.36–7.40, 7.52, 7.58 | Release boundaries, spikes, quality gates | Preserve approved MVP scope and evidence requirements |

### B.1 Document validation performed

- Parsed the original source and compared each of the 171 worksheet statements and FR priorities with its original row.
  Verified sequential unique identifiers and counts, including 86 M / 11 S / 3 C.
- Checked the 27 direct CR targets against the approved sets and preserved their historical originals; verified all 27
  have effective requirement rows. The FR-094 supporting clause is separately attributed.
- Checked 34 AC, 18 SA-TC, 20 RD, 15 OI, 15 OSR, 14 ACT, 12 MOD and 56 UI identifiers in their relevant registers.
- Checked main section sequence 0–15, Markdown table column consistency, code fences, local parent-document links and
  requirement source pointers.
- No Mermaid rendering, executable test, provider, security, performance or commercial compliance validation was
  performed. Review of semantic correctness by the project owner remains pending.

### B.2 Maintenance boundary

| Information | Authoritative destination |
| --------------------------------------------------------------------------------- | ------------------------------------ |
| Business scope, business requirements, original BO mapping | Charter / BRD |
| Business rules, invariant and policy values | BRP |
| Observable software obligations, FR priorities, AC, requirement amendment history | SRS |
| Full actor/use-case behavior and state machines | Documents 05–07 |
| Detailed role-action matrix, MFA/security implementation | Documents 08/12 |
| Physical schema, API contracts, architecture and ADR | Documents 09–13 and source artifacts |
| UI design and token/screen specifications | Documents 15–16 |
| Active work, risk/decision registers, schedule | Documents 17–19 / GitHub Projects |
| Full living traceability | Document 20 |
| Test strategy, executable tests and evidence | Document 21 / test code / CI |

<a id="section-appendix-c-logical-interface-view-inventory"></a>

## Appendix C — Logical Interface View Inventory

Original Phase 03 48 logical customer/admin views plus Phase 06 eight supporting views. UI inventory is a historical
coverage snapshot, not a route map or a requirement that optional views ship with MVP. UI-C-014 saved addresses,
UI-C-019 wishlist, UI-A-019/020 coupon/campaign, UI-A-022 advanced reports and corresponding optional subviews remain
conditional; UI-A-021 mandatory policies are distinguished from deferred banners. Detailed design is Document 15.

| ID | Original view | Source |
| -------- | -------------------------------- | ------ |
| UI-C-001 | Homepage | L3110 |
| UI-C-002 | Category Listing | L3111 |
| UI-C-003 | Collection Listing | L3112 |
| UI-C-004 | Search Results | L3113 |
| UI-C-005 | Product Details | L3114 |
| UI-C-006 | Shopping Cart | L3115 |
| UI-C-007 | Checkout | L3116 |
| UI-C-008 | Payment Result / Recovery | L3117 |
| UI-C-009 | Order Confirmation | L3118 |
| UI-C-010 | Login | L3119 |
| UI-C-011 | Registration | L3120 |
| UI-C-012 | Password Recovery | L3121 |
| UI-C-013 | Customer Account | L3122 |
| UI-C-014 | Address Management | L3123 |
| UI-C-015 | Order History | L3124 |
| UI-C-016 | Order Details | L3125 |
| UI-C-017 | Guest Order Tracking | L3126 |
| UI-C-018 | Return / Exchange Request | L3127 |
| UI-C-019 | Wishlist — optional | L3128 |
| UI-C-020 | About SHAAJ | L3129 |
| UI-C-021 | Contact and Support | L3130 |
| UI-C-022 | Business Policy Pages | L3131 |
| UI-A-001 | Staff Login | L3137 |
| UI-A-002 | Dashboard | L3138 |
| UI-A-003 | Product Listing | L3139 |
| UI-A-004 | Product Create / Edit | L3140 |
| UI-A-005 | Category Management | L3141 |
| UI-A-006 | Collection Management | L3142 |
| UI-A-007 | Product Variant Management | L3143 |
| UI-A-008 | Inventory Overview | L3144 |
| UI-A-009 | Inventory Movements | L3145 |
| UI-A-010 | Order Listing | L3146 |
| UI-A-011 | Order Details | L3147 |
| UI-A-012 | Shipment Management | L3148 |
| UI-A-013 | Payment Transactions | L3149 |
| UI-A-014 | Refund Management | L3150 |
| UI-A-015 | Settlement Reconciliation | L3151 |
| UI-A-016 | Return and Exchange Management | L3152 |
| UI-A-017 | Customer Management | L3153 |
| UI-A-018 | Customer Details | L3154 |
| UI-A-019 | Coupon Management | L3155 |
| UI-A-020 | Campaign Management | L3156 |
| UI-A-021 | Content and Banner Management | L3157 |
| UI-A-022 | Sales and Inventory Reports | L3158 |
| UI-A-023 | Staff Management | L3159 |
| UI-A-024 | Roles and Permissions | L3160 |
| UI-A-025 | Business Settings | L3161 |
| UI-A-026 | Audit Logs | L3162 |
| UI-X-001 | Email verification | L9969 |
| UI-X-002 | Staff MFA setup | L9970 |
| UI-X-003 | Staff MFA challenge | L9971 |
| UI-X-004 | Privileged approval review | L9972 |
| UI-X-005 | Reconciliation case details | L9973 |
| UI-X-006 | Session expired / access denied | L9974 |
| UI-X-007 | System unavailable / maintenance | L9975 |
| UI-X-008 | Data privacy request handling | L9976 |

<a id="section-appendix-d-acceptance-and-verification-source-anchors"></a>

## Appendix D — Acceptance and Verification Source Anchors

AC-001–034: source §3.38 (L3278–3352). AC-003: visible interactive result plus §3.40 and §4.55 two-buyer condition.
SA-TC-001–018: §4.56 (L5513–5530), planned verification only. BR mapping §3.39, BREQ mapping §3.40 and refined mapping
§4.57 are preserved in §10. Phase 05 §5.56 contains additional high-risk design-to-verification links; these must be
expanded in the living RTM.

| Requirement | Design solution | Verification |
| ----------- | --------------------------------------- | ------------------------------------ |
| FR-028 | Atomic checkout transaction | Concurrent checkout integration test |
| FR-030 | Idempotency records | Duplicate submission test |
| FR-034 | Verified payment adapter | Sandbox validation test |
| FR-039 | Transaction-scoped refund guards | Concurrent refund test |
| FR-077 | Conditional stock update and CHECK | Inventory concurrency test |
| FR-085 | Guards and resource policies | Authorization test matrix |
| NFR-016 | Staff MFA | MFA workflow test |
| NFR-018 | Idempotency and unique constraints | Repeated operation tests |
| NFR-019 | Outbox, durable jobs and reconciliation | Failure injection tests |
| DR-005 | Immutable order snapshots | Historical data test |
| DR-010 | BIGINT minor units | Financial calculation tests |
| NFR-042–045 | Encrypted backup and restore plan | Recovery rehearsal |
