# SHAAJ — Business Rules and Policies

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-BRP-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 02 — Business Analysis |
| Prepared | 12 December 2026 |
| Planning basis | Approved BR-001–045, INV-001–030 and applicable Phase 03–07 refinements |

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

- [1. Rule Scope and Authority](#1-rule-scope-and-authority)
  - [1.1 Purpose and operating scope](#11-purpose-and-operating-scope)
  - [1.2 Rule interpretation and precedence](#12-rule-interpretation-and-precedence)
  - [1.3 Policy ownership and exception authority](#13-policy-ownership-and-exception-authority)
- [2. Catalog and Inventory](#2-catalog-and-inventory)
  - [2.1 Product and variant rules](#21-product-and-variant-rules)
  - [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility)
  - [2.3 Historical catalog preservation](#23-historical-catalog-preservation)
  - [2.4 Inventory rules](#24-inventory-rules)
  - [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition)
  - [2.6 Worked stock example](#26-worked-stock-example)
  - [2.7 Cost and movement accountability](#27-cost-and-movement-accountability)
- [3. Shopping and Order Placement](#3-shopping-and-order-placement)
  - [3.1 Customer and order rules](#31-customer-and-order-rules)
  - [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access)
  - [3.3 Cart merging](#33-cart-merging)
  - [3.4 Order formation and snapshots](#34-order-formation-and-snapshots)
  - [3.5 Promotion rules and release applicability](#35-promotion-rules-and-release-applicability)
  - [3.6 Pricing and coupon constraints](#36-pricing-and-coupon-constraints)
- [4. Payment and COD](#4-payment-and-cod)
  - [4.1 Payment and refund rules](#41-payment-and-refund-rules)
  - [4.2 Payment methods and trusted verification](#42-payment-methods-and-trusted-verification)
  - [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes)
  - [4.4 COD confirmation, collection and settlement](#44-cod-confirmation-collection-and-settlement)
  - [4.5 Confirmation decision table](#45-confirmation-decision-table)
  - [4.6 Portfolio provider modes](#46-portfolio-provider-modes)
- [5. Fulfillment and Cancellation](#5-fulfillment-and-cancellation)
  - [5.1 Delivery defaults and serviceability](#51-delivery-defaults-and-serviceability)
  - [5.2 Shipment and handover rules](#52-shipment-and-handover-rules)
  - [5.3 Cancellation eligibility table](#53-cancellation-eligibility-table)
  - [5.4 Packed cancellation and dispatch races](#54-packed-cancellation-and-dispatch-races)
- [6. Returns, Exchanges and Refunds](#6-returns-exchanges-and-refunds)
  - [6.1 After-sales rules](#61-after-sales-rules)
  - [6.2 Return eligibility and quantity table](#62-return-eligibility-and-quantity-table)
  - [6.3 Inspection and exchange allocation](#63-inspection-and-exchange-allocation)
  - [6.4 Refund limits and commitments](#64-refund-limits-and-commitments)
  - [6.5 Discount allocation and rounding](#65-discount-allocation-and-rounding)
  - [6.6 Worked monetary example](#66-worked-monetary-example)
  - [6.7 Shipping refunds and initiation target](#67-shipping-refunds-and-initiation-target)
- [7. Financial and Governance Policies](#7-financial-and-governance-policies)
  - [7.1 Administrative and information rules](#71-administrative-and-information-rules)
  - [7.2 Approval and accountability](#72-approval-and-accountability)
  - [7.3 Financial recognition and reporting](#73-financial-recognition-and-reporting)
  - [7.4 Customer information and demo data](#74-customer-information-and-demo-data)
  - [7.5 Policy defaults and configuration authority](#75-policy-defaults-and-configuration-authority)
- [8. Invariants and Exceptions](#8-invariants-and-exceptions)
  - [8.1 Inventory invariants](#81-inventory-invariants)
  - [8.2 Order invariants](#82-order-invariants)
  - [8.3 Financial invariants](#83-financial-invariants)
  - [8.4 After-sales, access, audit and atomicity invariants](#84-after-sales-access-audit-and-atomicity-invariants)
  - [8.5 Pending policies and implementation prerequisites](#85-pending-policies-and-implementation-prerequisites)
  - [8.6 Change and amendment traceability](#86-change-and-amendment-traceability)
- [References](#references)
- [Appendices](#appendices)
  - [Appendix A — Domain Glossary](#appendix-a--domain-glossary)
  - [Appendix B — Supplementary Terms](#appendix-b--supplementary-terms)
  - [Appendix C — Technical Retention and Recovery Context](#appendix-c--technical-retention-and-recovery-context)

## 1. Rule Scope and Authority

### 1.1 Purpose and operating scope

This document defines the conditions under which SHAAJ can sell merchandise, allocate stock, accept and fulfill
orders, and resolve customer and financial obligations. It applies to the simulated single-brand retailer serving
Bangladesh, using BDT and Asia/Dhaka business time.

The SRS determines release priorities. The rules for a deferred capability apply when that capability is enabled.
Business Rules owns policy and invariants. Authorization owns action grants, Workflows owns transition detail, and
technical designs own implementation contracts.

### 1.2 Rule interpretation and precedence

A BREQ expresses a business need; a BR constrains an operation; a policy selects a business condition or default; an
INV must hold in each valid committed state. Rule statements and their effective interpretations form this initial
specification. Specific policy conditions govern the scenario to which they apply.

The mandatory portfolio release includes 86 Must functional requirements and applicable quality, data and interface
obligations. Promotion rules apply when enhancement functionality is enabled. Accurate stock, original prices,
financial records, policy information and access controls remain mandatory.

Examples illustrate the policy. Pending questions identify decisions still required. References use
rule IDs and named policy sections.

### 1.3 Policy ownership and exception authority

The project owner approves changes to policy meaning, defaults, financial behavior and scope. Staff may exercise only
the actions granted in Authorization and only while the relevant guards pass. Overrides preserve invariants.
Unresolved grants remain pending in the authoritative access specification.

For a material change, identify affected BR, INV, BREQ, FR, NFR and DR IDs, workflows, interface content,
configuration, API contracts, schema and tests. Record rationale, impact and decision in the change register. Update
dependent artifacts together. Configurable values can be changed only through supported, authorized and audited
operations. Commercial use requires its own review of applicable obligations.

## 2. Catalog and Inventory

### 2.1 Product and variant rules

#### BR-001

**Rule statement** — Every product must have a unique product identifier.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Every product has a unique accountable identifier; preserve references to historical transactions. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-002

**Rule statement** — Every sellable product variant must have a unique SKU.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Each sellable variant has a unique SKU; SKU-level stock and selections refer to the variant, not the product aggregate. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-003

**Rule statement** — A product must have at least one sellable variant before publication.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Publication requires complete product information and at least one valid sellable variant; zero available quantity alone does not prevent publication. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-004

**Rule statement** — Only published products are visible in the public catalog.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Unpublished or archived products are not publicly accessible through listings, search or direct product URLs. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-005

**Rule statement** — Product selling price must be greater than zero.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Applicable product and variant selling prices must be positive; a discount is not a change to the underlying selling price. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-006

**Rule statement** — Products referenced by historical orders cannot be permanently deleted.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Unpublish/archive rather than permanently deleting records referenced by historical orders. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-007

**Rule statement** — A product may belong to multiple collections.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Product and variant administration |
| Effective interpretation | Products can be assigned to multiple collections; category and collection remain distinct business concepts. |
| Conditions and exceptions | [2.2 Publication and purchase eligibility](#22-publication-and-purchase-eligibility) and [2.3 Historical catalog preservation](#23-historical-catalog-preservation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 2.2 Publication and purchase eligibility

Required publication data includes product name, category, description, primary image, valid selling price, applicable
size information and at least one valid sellable variant. A product can remain published when stock is zero, with
unavailable variants clearly represented. Publication and purchase eligibility are distinct. A valid variant does not
necessarily have a size attribute (e.g., a saree).

The following original decision table assumes the other applicable publication and purchase guards pass (including
current publication state and requested SKU availability):

| Condition | Case A | Case B | Case C | Case D |
| ------------------------------------- | ------ | ------ | ------ | ------ |
| Required product information complete | Yes | No | Yes | Yes |
| At least one valid sellable variant | Yes | Yes | No | Yes |
| Price valid | Yes | Yes | Yes | Yes |
| Available stock exists | Yes | Yes | No | No |
| **Allow publication** | Yes | No | No | Yes |
| **Allow purchase** | Yes | No | No | No |

### 2.3 Historical catalog preservation

Product records may be unpublished or archived, but references needed for historical orders must remain intact.
Purchase-time snapshots are independent of current descriptions, media, size/color information and pricing. The
catalog supports a hierarchical category taxonomy and multiple collections; the BRD owns the merchandising taxonomy
and illustrative price bands. These bands are not hard-coded selling-price limits.

### 2.4 Inventory rules

#### BR-008

**Rule statement** — Available inventory cannot be negative.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Available stock is derived from sellable on-hand minus reserved and must never be negative, even under concurrency. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-009

**Rule statement** — Inventory must be tracked at SKU level.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Track balances, allocations and movements at SKU level in the single-warehouse model. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-010

**Rule statement** — Requested purchase quantity cannot exceed available stock.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Revalidate selected quantity against current available stock at checkout and atomic order placement. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-011

**Rule statement** — Cart items do not reserve inventory.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Adding, changing or merging carts does not reserve inventory. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-012

**Rule statement** — Order placement must reserve the required stock.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Create the required active allocation in the same atomic operation as successful order placement. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-013

**Rule statement** — Cancelled, unfulfilled orders must release reserved stock.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Release eligible unfulfilled allocations exactly once, after safe payment reconciliation and applicable courier booking resolution. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-014

**Rule statement** — Returned products must pass inspection before becoming sellable.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Received returns and RTO merchandise must pass inspection before increasing sellable balances. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-015

**Rule statement** — Every stock adjustment must have a recorded reason.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | SKU receipt, reservation, handover or disposition |
| Effective interpretation | Authorized stock adjustments require quantity, reason and accountable movement history. |
| Conditions and exceptions | [2.5 Balance, allocation and physical disposition](#25-balance-allocation-and-physical-disposition) and [2.7 Cost and movement accountability](#27-cost-and-movement-accountability) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 2.5 Balance, allocation and physical disposition

At the SKU level, `Available = SellableOnHand − Reserved` , with `0 ≤ Reserved ≤ SellableOnHand` . Active allocation
quantities reconcile to reserved
stock. Dispatched units are no longer warehouse on-hand; damaged, quarantined and inspection-pending merchandise is
not sellable on-hand. Available is derived, not independently mutable.

| Operation | Sellable on-hand | Reserved | Eligibility / effect |
| --- | --- | --- | --- |
| Receive accepted sellable merchandise | +q | unchanged | Authorized receiving, auditable movement |
| Add/update/merge cart | unchanged | unchanged | Validate intended quantities; no allocation |
| Place eligible order | unchanged | +q | Sufficient availability; atomic placement |
| Confirm order | unchanged | unchanged | Keep active allocation |
| Release eligible reservation | unchanged | −q | One-time release; safe cancellation or reconciled expiry |
| Pack/book courier | unchanged | unchanged | Keep valid allocation |
| Physical courier handover | −q | −q | Consume the allocated units once |
| Receive RTO/return awaiting inspection | unchanged | unchanged | Record disposition; no sellable credit |
| Inspect and approve sellable restock | +q | unchanged | Record inspection and movement |
| Reject inspection/non-sellable disposition | unchanged | unchanged | Record result; no sellable credit |
| Authorized adjustment | according to recorded delta | must remain consistent | Reason required; cannot invalidate active allocations or produce negative available stock |

Derived operation summary; detailed state transitions and transaction implementation are downstream specifications.
`q` is the eligible positive quantity.

```mermaid
flowchart TD
    A[Eligible order placement] --> B[Active SKU allocation]
    B --> C[Confirmed order retains allocation]
    B --> D[Safe cancellation or reconciled expiry]
    D --> E[Release allocation once]
    C --> F[Pack and book courier]
    F --> G[Physical handover consumes allocation]
    G --> H[Delivery or verified RTO]
    H -->|Returned merchandise| I[Inspection pending]
    I -->|Sellable| J[Restock and record movement]
    I -->|Not sellable| K[Record disposition]
```

Illustrative successful and exception paths, not a complete state machine. For a packed cancellation, see Section 5.4.
For replacement allocation, see Section 6.3.

### 2.6 Worked stock example

| Event | On-hand | Reserved | Available |
| --- | ---: | ---: | ---: |
| Initial sellable inventory | 20 | 0 | 20 |
| Customer adds 2 units to cart | 20 | 0 | 20 |
| Order placement reserves 2 units | 20 | 2 | 18 |
| Handover of both units | 18 | 0 | 18 |
| RTO receipt of one unit (uninspected) | 18 | 0 | 18 |
| That unit passes sellable inspection | 19 | 0 | 19 |

An alternative cancellation before handover releases the two reserved units and restores available to 20 without
changing on-hand. Replayed operations must not duplicate effects. Concurrent purchases of the final unit must not both
succeed. This example is not test evidence.

### 2.7 Cost and movement accountability

The inventory costing policy selects moving weighted-average merchandise cost for MVP. Preserve the applicable
order-time merchandise cost snapshot for reporting. Repeated stock receiving must not multiply stock increases
(EX-025). Every committed quantity change has a corresponding stock movement; adjustment reasons and responsible
actors are accountable. The precise arithmetic for cost representation and concurrency enforcement belong to Database
Design and the applicable service contracts; do not infer an unapproved cost treatment for exceptional cases.

## 3. Shopping and Order Placement

### 3.1 Customer and order rules

#### BR-016

**Rule statement** — Customers may purchase without creating an account.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Guest checkout requires no account; verified order-specific access is needed for protected order operations. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-017

**Rule statement** — Every order must have a unique order number.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Every successfully recorded order has a unique order number; duplicate submission must not create another order. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-018

**Rule statement** — A valid customer contact and delivery address are required.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Collect and validate full name, mobile, email and applicable serviceable address information. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-019

**Rule statement** — Order item prices must be preserved at purchase time.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Preserve original item price and allocated discount at purchase; later repricing does not modify the snapshot. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-020

**Rule statement** — Historical order information cannot change when catalog information changes.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Preserve purchase-time product, SKU, attributes, quantities, cost and delivery address; authorized anonymization is separate. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-021

**Rule statement** — Orders cannot transition to incompatible statuses.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Enforce valid independent order, payment, shipment and after-sales lifecycles; no normal fulfillment of cancelled orders. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-022

**Rule statement** — Customers can cancel eligible orders before fulfillment cutoff.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Normal customer cancellation is permitted before packing, subject to access and safe reconciliation; packed cancellation is not a customer option. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-023

**Rule statement** — Only authorized staff may override eligible business operations.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Customer checkout, cart or order action |
| Effective interpretation | Only authorized operations and explicitly permitted exceptions are allowed; packed cancellation is manager-only and subject to handover/booking conditions. |
| Conditions and exceptions | [3.2 Checkout eligibility and access](#32-checkout-eligibility-and-access) and [3.4 Order formation and snapshots](#34-order-formation-and-snapshots) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 3.2 Checkout eligibility and access

Guest and registered checkout are both supported. Registration uses unique email and password with email ownership
verification; account recovery and session invalidation are specified in the SRS and Security Design. Guest purchase
does not create an obligation to register.

| Field | Required |
| ------------------------------ | ---------------------- |
| Customer full name | Yes |
| Mobile number | Yes |
| Email address | Yes — proposed for MVP |
| District | Yes |
| Area / Upazila / Thana | Yes, as applicable |
| Detailed delivery address | Yes |
| Delivery instructions | No |
| Coupon code | No |
| Payment method | Yes |
| Acceptance of applicable terms | Yes |

Coupon code is applicable only when promotions are enabled. The email requirement is an approved portfolio assumption
(RD-003), not a universal commerce requirement. Validate serviceability, current prices and quantities; present
itemized payable total before submission. Changed price requires reconfirmation. The checkout decision table follows:

| Price current | Stock sufficient | Address valid | Expected result |
| ------------- | ---------------- | ------------- | -------------------------------------- |
| Yes | Yes | Yes | Allow order placement |
| No | Yes | Yes | Recalculate and require reconfirmation |
| Yes | No | Yes | Reject insufficient stock |
| Yes | Yes | No | Reject delivery selection |
| No | No | Yes | Show price and availability conflicts |
| Any | Any | No | No order placement until corrected |

A valid order-specific authorization is required for guest tracking and eligible after-sales operations. The approved
Phase 05 approach uses matching order number and email to initiate a single-use credential, then an order-scoped
session after verification. Do not expose account/order existence to unauthenticated requesters; apply rate limits and
expiry. Credential is consumed after successful use. Detailed credential lifetime and implementation belong to
Security Design. Registered customers may access only their own protected resources.

### 3.3 Cart merging

On login, reconcile intended guest and account cart quantities and current availability. Merging is idempotent and
does not allocate inventory. Preserve carts for safe retry on failure. Original approved decision table:

| Condition | Decision |
| ---------------------------------- | -------------------------------------------- |
| Variant only in guest cart | Add to registered cart if eligible |
| Variant only in account cart | Retain |
| Same variant in both carts | Sum intended quantities |
| Merged quantity exceeds stock | Limit to available stock and notify customer |
| Product unavailable or unpublished | Remove from purchasable cart and show notice |
| Product price changed | Apply current price and show notice |
| Merge operation fails | Preserve original carts for safe retry |
| Merge repeated | Do not add the same guest quantity twice |

Example: guest quantity 3 + account quantity 4 with available stock 5 yields retained quantity 5 and a notice that 2
units could not be retained. Repeating the merge cannot add the same guest quantities again.

### 3.4 Order formation and snapshots

The checkout calculation is `T = S − D + C`, where T is total payable, S is merchandise subtotal, D is applicable
merchandise discount and C is delivery charge. D is zero when promotions are not enabled. The authoritative
calculation is server-side and stored as an order-time snapshot. Display the final itemized amount before order
submission. The MVP assumes displayed merchandise prices are final merchandise prices; it does not calculate or claim
actual tax liability. An example with subtotal BDT 2,490, no coupon and shipping BDT 70 yields BDT 2,560. If an
applicable coupon becomes invalid, remove the invalid discount and require reconfirmation. No illustrative coupon is
a required production promotion.

A successfully placed order contains at least one positive-quantity item and a unique order number. Validate current
SKU availability, contact/address and final price. Reserve required stock atomically with order placement. Repeated
submissions of the same checkout operation must return the previously created order without duplication; reuse of the
same submission identifier with conflicting details is rejected. If order creation fails after an allocation attempt,
no partial committed order or orphan reservation may remain (UC-007). Store original name, SKU, attributes, unit
selling price, quantity, allocated discount, applicable merchandise cost and delivery address. Later product or
profile edits do not change historical purchase facts. Governed anonymization is a separate operation. Significant
notifications must be recoverable without invalidating a committed order (SAD-024).

Keep order, payment attempt/financial outcomes, shipment and after-sales states independent. Status history records
actor, timestamp and required reason. Cancelled orders cannot enter normal fulfillment.

### 3.5 Promotion rules and release applicability

#### BR-031

**Rule statement** — Promotions must have applicable eligibility conditions.

| Field | Policy |
| --- | --- |
| Applicability | Enhancement when enabled; simulated Bangladesh retail scope |
| Trigger | Promotion evaluation when the enhancement is enabled |
| Effective interpretation | When promotions are enabled, enforce applicable eligibility before applying a discount. |
| Conditions and exceptions | [3.6 Pricing and coupon constraints](#36-pricing-and-coupon-constraints) and [6.5 Discount allocation and rounding](#65-discount-allocation-and-rounding) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-032

**Rule statement** — Expired or disabled coupons cannot be applied.

| Field | Policy |
| --- | --- |
| Applicability | Enhancement when enabled; simulated Bangladesh retail scope |
| Trigger | Promotion evaluation when the enhancement is enabled |
| Effective interpretation | Expired or disabled coupons are invalid when coupon functionality is enabled. |
| Conditions and exceptions | [3.6 Pricing and coupon constraints](#36-pricing-and-coupon-constraints) and [6.5 Discount allocation and rounding](#65-discount-allocation-and-rounding) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-033

**Rule statement** — Coupon usage limits must be enforced.

| Field | Policy |
| --- | --- |
| Applicability | Enhancement when enabled; simulated Bangladesh retail scope |
| Trigger | Promotion evaluation when the enhancement is enabled |
| Effective interpretation | Enforce approved usage limits when coupons are implemented; no inferred new limit values. |
| Conditions and exceptions | [3.6 Pricing and coupon constraints](#36-pricing-and-coupon-constraints) and [6.5 Discount allocation and rounding](#65-discount-allocation-and-rounding) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-034

**Rule statement** — Discounts cannot reduce payable merchandise value below zero.

| Field | Policy |
| --- | --- |
| Applicability | Enhancement when enabled; simulated Bangladesh retail scope |
| Trigger | Promotion evaluation when the enhancement is enabled |
| Effective interpretation | Discounts may not reduce merchandise payable below zero; use approved exact deterministic allocation. |
| Conditions and exceptions | [3.6 Pricing and coupon constraints](#36-pricing-and-coupon-constraints) and [6.5 Discount allocation and rounding](#65-discount-allocation-and-rounding) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-035

**Rule statement** — Only one coupon may be applied per order in the initial release.

| Field | Policy |
| --- | --- |
| Applicability | Enhancement when enabled; simulated Bangladesh retail scope |
| Trigger | Promotion evaluation when the enhancement is enabled |
| Effective interpretation | When coupon functionality is enabled, at most one coupon per order; Phase 07 defers coupon features beyond MVP. |
| Conditions and exceptions | [3.6 Pricing and coupon constraints](#36-pricing-and-coupon-constraints) and [6.5 Discount allocation and rounding](#65-discount-allocation-and-rounding) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 3.6 Pricing and coupon constraints

FR-026 and FR-090–093 are enhancement scope; BR-035’s reference to the initial release is reconciled by Phase 07: the
one-coupon restriction applies once the functionality is enabled, not as a requirement to implement coupon management
in MVP. Eligibility, validity, enabled status, applicable usage limits and nonnegative merchandise payable must pass.
Exact eligible discount allocations are governed by Section 6.5. No retrospective repricing of retained items after a
return in MVP. Do not infer a universal campaign stacking policy, specific usage limits or discount percentages; these
remain unspecified in this policy. Positive base selling price, itemized checkout and original price
snapshots remain MVP requirements.

## 4. Payment and COD

### 4.1 Payment and refund rules

#### BR-024

**Rule statement** — All initial-release transactions use BDT.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Use BDT and exact two-decimal monetary representations. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-025

**Rule statement** — Online payment success must be independently verified.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Verify online payment independently using trusted provider evidence and matching order, amount, currency and references. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-026

**Rule statement** — Duplicate payment events must not create duplicate financial records.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Deduplicate repeated provider notifications and preserve genuine separate late/excess payments as exceptions. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-027

**Rule statement** — COD orders may be confirmed before payment collection.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Authorized COD verification may confirm an order before collection; unconfirmed orders expire after 24 elapsed hours. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-028

**Rule statement** — Refunds cannot exceed the remaining refundable amount.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Successful and committed pending refunds together cannot exceed verified refundable funds; item eligibility and allocation limits also apply. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-029

**Rule statement** — Payment and order statuses must be maintained independently.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Keep payment, order, shipment and after-sales states separate; delivery does not imply settlement. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-030

**Rule statement** — Every refund must have a reason and transaction record.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Payment verification, confirmation or refund action |
| Effective interpretation | Refunds reference accountable obligations, original order/items and financial transactions; reason and outcome must be recorded. |
| Conditions and exceptions | [4.3 Initiation, retries and unresolved outcomes](#43-initiation-retries-and-unresolved-outcomes) and [6.4 Refund limits and commitments](#64-refund-limits-and-commitments) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 4.2 Payment methods and trusted verification

COD and simulated/sandbox online payment are mandatory capabilities. Mobile financial services and card payments are
intended through an eligible provider, not separate verified live integrations. Partial payment is outside MVP and
installments outside initial release. Each online attempt belongs to an order and expected amount; independent trusted
verification must match merchant/provider references, expected amount, BDT currency and order. A browser redirect,
unverified IPN or timeout is not proof of success or failure. Amount mismatch is an exception, not authorization to
fulfill. Deduplicate repeated notification of the same genuine transaction, but retain genuine distinct late/excess
financial transactions for resolution. If two distinct attempts genuinely succeed, retain both records and resolve the
excess; do not treat the second actual payment as a duplicate event. Invalid events cannot alter financial state.
Browser closure cannot prevent recovery through independent verification.

### 4.3 Initiation, retries and unresolved outcomes

The approved policy below is transcribed from The 5-minute reconciliation interval is a planning/design interval
accepted with the phase, subject to provider verification; it is not a guaranteed provider SLA.

| Parameter | Decision |
| --------------------------- | ------------------------------------------------------------- |
| Initial online reservation | 15 minutes |
| Retry window | Remaining time within the original reservation |
| After deadline | No new payment attempt until order recovery or fresh checkout |
| Reconciliation | Proposed every 5 minutes for unresolved attempts |
| Manual escalation | After 60 minutes of unresolved payment status |
| Unresolved payment | Do not assume failure from timeout alone |
| Safe stock release | After definitive unpaid, failed or safely cancelled outcome |
| Verified successful payment | Preserve allocation for fulfillment |

At 15 minutes, new attempts cease within the original window; this is not unconditional stock expiry. An unresolved
outcome retains the allocation while reconciliation continues. After 60 minutes of unresolved status, escalate to
staff; escalation does not authorize release. Safe release requires definitive unpaid, failed or safely cancelled
outcome and applicable business eligibility. Verified payment preserves allocation; a verified late payment may
recover only if the order is still eligible and required stock can be safely allocated. A terminal Cancelled order
never reopens; when recovery is unavailable create the applicable refund obligation and retain the genuine payment
record. Unknown attempts cannot be blindly retried.

```mermaid
flowchart TD
    A[Order allocated; initiation window active] --> B[Online attempt]
    B --> C{Trusted outcome}
    C -->|Verified sufficient success| D[Confirm if allocation valid]
    C -->|Definitive failure| E{Original window remains?}
    E -->|Yes| B
    E -->|No| F[Eligible release after reconciliation]
    C -->|Unknown| G[Retain allocation and reconcile]
    G --> C
    G -->|Unresolved for 60 minutes| H[Staff exception queue]
    H --> G
    C -->|Late success or mismatch| I[Record and resolve financial exception]
```

Conceptual policy flow; exact state and recovery guards are downstream. No simulated flow asserts
commercial provider availability.

### 4.4 COD confirmation, collection and settlement

| Parameter | Proposed decision |
| ----------------------------------- | -------------------------------------------------- |
| COD initial state | Pending verification |
| Maximum pending confirmation period | 24 elapsed hours |
| Verification method | Authorized staff verification of contact and order |
| Reservation during verification | Active |
| Confirmation successful | Reservation maintained for fulfillment |
| Verification rejected | Cancel and release |
| Confirmation deadline exceeded | Cancel unconfirmed order and release reservation |
| Verified confirmed order | Not subject to initial confirmation expiry |

COD verification is an authorized review of contact and order, not payment collection. Confirmation retains allocation
until dispatch or eligible cancellation and is not subject to the initial 24-hour timeout. Delivery, verified cash
collection and merchant settlement are independent accountable events. Finance staff reconcile collections and
settlements against courier evidence; do not infer settlement from delivery.

```mermaid
flowchart TD
    A[COD order placed with active allocation] --> B{Staff verifies before expiry}
    B -->|Verified| C[Confirm and retain allocation]
    B -->|Rejected or 24 elapsed hours exceeded| D[Cancel unconfirmed order and release]
    C --> E[Eligible fulfillment]
    E --> F[Verified delivery and collection records]
    F --> G[Reconcile merchant settlement separately]
```

### 4.5 Confirmation decision table

Decision table; the safe recovery and cancellation guards in Sections 4.3–4.4 remain applicable.

| Payment method | Payment / verification result | Reservation | Result |
| -------------- | ----------------------------- | ----------- | -------------------------------------- |
| COD | Contact verified | Active | Confirm order |
| COD | Verification pending | Active | Keep pending |
| COD | Verification failed | Active | Cancel and release |
| Online | Verified success | Active | Confirm order |
| Online | Failed | Active | Eligible retry |
| Online | Unknown | Active | Reconcile |
| Online | Verified success | Expired | Safe reallocation or refund resolution |
| Online | Amount mismatch | Active | Financial exception; no confirmation |

### 4.6 Portfolio provider modes

`MockPaymentProvider` is the primary deterministic development/CI provider. SSLCOMMERZ Sandbox is the selected external
demonstration candidate; access and API operations must be verified by spikes. Live payments are disabled. Mock and
manual courier operations are permitted; live courier API access is deferred. COD reimbursements in demo record
authorized simulated evidence; no real transfer. Do not claim sandbox testing occurred until evidence exists.

## 5. Fulfillment and Cancellation

### 5.1 Delivery defaults and serviceability

| Area | Default charge | Estimated delivery |
| --- | ---: | --- |
| Inside Dhaka | BDT 70 | 1–3 working days |
| Outside Dhaka | BDT 130 | 3–5 working days |

These are configurable portfolio business defaults and targets, not guarantees. Accept serviceable Bangladesh delivery
addresses only; international shipping is excluded. Authorized staff configure supported serviceable areas and charges
(FR-049). Exact geographical classifications, serviceability data and working-day calendar are outstanding.
Free-delivery campaigns are enhancement scope. Show charges and final payable total transparently before submission.

### 5.2 Shipment and handover rules

One primary outbound shipment per order; return and replacement shipments are separate records. Split shipment and
multi-warehouse fulfillment are future scope (RD-005; ). An eligible packed order can be assigned to a courier; record
courier identity, consignment and tracking reference. Packing and courier booking do not consume stock. Physical
courier handover consumes the active allocation. Keep independent delivery status and financial records. Authorized
manual/simulated updates are allowed; a courier booking timeout requires reconciliation before retry. Preserve older
tracking events without regressing current shipment state (EX-013). Failed delivery permits verified reattempt or
return-to-origin. Returned merchandise requires inspection before sellable restock. Significant order/shipment events
support notifications; notification failure does not invalidate committed operations.

### 5.3 Cancellation eligibility table

Decision table, now governing the earlier before-packing rule. All entries require verified access and applicable
state/financial guards; no actor has blanket authorization.

| Order state | Customer cancellation | Staff cancellation |
| ----------- | --------------------- | ----------------------------- |
| Pending | Yes | Yes |
| Confirmed | Yes | Yes |
| Processing | Yes | Yes |
| Packed | No | Manager exception only |
| Shipped | No | Delivery exception workflow |
| Delivered | No | Return workflow |
| Closed | No | Eligible after-sales workflow |
| Cancelled | Already cancelled | No repeated effect |

### 5.4 Packed cancellation and dispatch races

A manager-only exception is permitted when physical handover has not occurred. If courier booking exists, cancel or
resolve booking before stock release. Reconcile unknown payment attempts before releasing allocations; preserve
genuine collected funds and create appropriate refund obligation. Once physical handover has occurred, route to
delivery exception, RTO or after-sales rather than normal cancellation. When cancellation and dispatch compete, only
one compatible transition may succeed (EX-010). Replaying a cancellation cannot duplicate release or refund. A
terminal Cancelled order must not be reopened.

## 6. Returns, Exchanges and Refunds

### 6.1 After-sales rules

#### BR-036

**Rule statement** — Only eligible delivered order items may enter the normal return process.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Return, inspection, replacement or resolution action |
| Effective interpretation | Normal returns are for eligible delivered items within seven elapsed days; applicable exceptions can undergo authorized review. |
| Conditions and exceptions | [6.2 Return eligibility and quantity table](#62-return-eligibility-and-quantity-table) and [6.3 Inspection and exchange allocation](#63-inspection-and-exchange-allocation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-037

**Rule statement** — Returned quantity cannot exceed the remaining eligible purchased quantity.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Return, inspection, replacement or resolution action |
| Effective interpretation | Active and resolved requests consume remaining eligible quantity; rejected/safely cancelled requests can restore eligibility. |
| Conditions and exceptions | [6.2 Return eligibility and quantity table](#62-return-eligibility-and-quantity-table) and [6.3 Inspection and exchange allocation](#63-inspection-and-exchange-allocation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-038

**Rule statement** — Exchange requires an available replacement variant.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Return, inspection, replacement or resolution action |
| Effective interpretation | Exchange is for an eligible equal-value variant of the same product; allocate after successful inspection and before final confirmation. |
| Conditions and exceptions | [6.2 Return eligibility and quantity table](#62-return-eligibility-and-quantity-table) and [6.3 Inspection and exchange allocation](#63-inspection-and-exchange-allocation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-039

**Rule statement** — Returned products must undergo quality inspection.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Return, inspection, replacement or resolution action |
| Effective interpretation | Record receipt and quality inspection before deciding restock or exchange; no automatic sellable credit. |
| Conditions and exceptions | [6.2 Return eligibility and quantity table](#62-return-eligibility-and-quantity-table) and [6.3 Inspection and exchange allocation](#63-inspection-and-exchange-allocation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-040

**Rule statement** — Refund and exchange decisions must be recorded.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Return, inspection, replacement or resolution action |
| Effective interpretation | Record approved/rejected refund and exchange decisions, reasons and financial outcomes; unresolved obligations remain accountable. |
| Conditions and exceptions | [6.2 Return eligibility and quantity table](#62-return-eligibility-and-quantity-table) and [6.3 Inspection and exchange allocation](#63-inspection-and-exchange-allocation) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 6.2 Return eligibility and quantity table

Normal requests apply to eligible delivered order items within seven elapsed days from verified delivery, including
eligible after-sales requests against Closed orders. Full and partial item returns are supported. Product condition is
unused with applicable tags and packaging; defect claims and applicable consumer rights may require authorized
exception review. Brand-caused issues are borne by SHAAJ for applicable return transport; preference-based exchange
charges are borne by the customer where applicable. Internal policy cannot override applicable consumer rights. Record
requested quantity, reason and supporting evidence; authorized staff approve/reject with a recorded reason. The
following approved decision table defines standard request eligibility:

| Delivered | Within standard window | Eligible quantity | Decision |
| --------- | ---------------------- | ----------------- | ------------------------------------------------------ |
| Yes | Yes | Yes | Accept request for review |
| Yes | Yes | No | Reject requested quantity |
| Yes | No | Yes | Normal request ineligible; applicable exception review |
| No | Any | Any | Route to cancellation or delivery exception |

Overlapping Requested, Under Review, Approved and unresolved return quantities consume remaining eligibility for the
same purchased item. Active and resolved returned quantities cannot exceed purchased eligible quantity. Rejected or
safely cancelled requests may restore eligibility. Record receipt and inspection; no immediate increase in sellable
stock or automatic completed refund. Incorrect size may be exchanged subject to eligibility; wrong item, incorrect
color or damaged product may require eligible replacement or refund. Used/washed products are generally ineligible,
subject to defect claims and applicable rights. Delivery refusal is an RTO inspection flow.

### 6.3 Inspection and exchange allocation

MVP exchange requires an eligible equal-value variant of the same product (RD-007). Approval at request review is
conditional, not a stock reservation. Reserve replacement only after successful return inspection and before final
exchange confirmation. If unavailable, offer an eligible alternative or refund. Price differences use refund and new
purchase workflow. Once replacement allocated, retain until dispatch or authorized cancellation. Dispatch requires a
valid replacement allocation. Record reasons and escalate inspection disputes. Refund failure keeps the obligation
unresolved for controlled retry or alternative resolution.

```mermaid
flowchart TD
    A[Request return or exchange] --> B{Eligible request?}
    B -->|No| C[Reject or authorized exception review]
    B -->|Yes| D[Approve for receipt]
    D --> E[Receive and inspect]
    E -->|Rejected| F[Record reason and resolve dispute]
    E -->|Pass| G{Resolution}
    G -->|Refund| H[Record eligible refund obligation]
    G -->|Exchange| I{Eligible equal-value replacement available?}
    I -->|No| J[Eligible alternative or refund]
    I -->|Yes| K[Reserve replacement before confirmation]
    K --> L[Confirm exchange and dispatch allocated SKU]
```

Illustrative business flow. Inventory disposition and financial outcome are independent records; the diagram does not
assert automatic restock or payment execution.

### 6.4 Refund limits and commitments

`Refundable = Collected − SucceededRefunds − PendingRefunds` , where PendingRefunds is the sum of approved/committed
obligations not completed or safely
released. Use verified refundable funds of the relevant original financial transaction(s), not an arbitrary order
total or unrelated collections. Both the monetary balance and eligible item-level quantity/value must pass, with
applicable authorization. Reserve the financial commitment when approved so concurrent refund requests cannot exceed
the available amount. Each refund has an accountable reason, original transaction/order/item reference and outcome. A
provider timeout or lost success response requires query/reconciliation using the unique refund reference, not blind
repeat. A failed or unresolved refund must not silently disappear. COD refunds in the demo are simulated
authorized reimbursement records.

Illustration: collected BDT 3,000, succeeded refunds BDT 800, pending commitments BDT 500 -> remaining BDT 1,700. A
new BDT 1,800 refund cannot be committed. A BDT 1,000 request is within the monetary cap but must still satisfy
item/policy eligibility and permission checks.

### 6.5 Discount allocation and rounding

Allocate order-level discount D proportionally across eligible merchandise lines based on their
pre-allocation eligible merchandise value V_i.

`D_i = D × V_i / Σ V_j`

Use exact integer minor units or exact decimals for BDT; round percentages half up to the nearest minor unit before
allocation. Allocate the fractional residual using largest remainder, with stable order-item identifier as
tie-breaker. Allocated amounts must sum exactly to the original discount. Partial quantity refunds use deterministic
per-unit allocated purchase values, never the current catalog price. The per-unit distribution tie-breaker remains an
open design decision; it must be resolved consistently in the relevant design before implementation without changing
total eligible original net value. If no eligible merchandise exists, do not apply an ineligible discount.

### 6.6 Worked monetary example

| Item | Original price | Discount | Net paid |
| ------- | -------------- | -------- | -------- |
| Panjabi | ৳1,800 | ৳180 | ৳1,620 |
| T-shirt | ৳1,200 | ৳120 | ৳1,080 |
| Total | ৳3,000 | ৳300 | ৳2,700 |

Original delivery charge BDT 70; total collected BDT 2,770. Returning only the Panjabi yields BDT 1,620 merchandise
refund before any applicable shipping refund. Eligible full-order brand-caused return: BDT 2,700 merchandise + BDT 70
original shipping = BDT 2,770, before separate return-transport arrangements. The latter total is derived directly
from the approved example and policy, not actual financial evidence.

### 6.7 Shipping refunds and initiation target

| Area | Proposed rule |
| --------------------------------- | --------------------------------------------------------------------- |
| Monetary precision | Two decimal places for BDT amounts |
| Price calculation | Exact decimal or integer minor-unit arithmetic |
| Percentage rounding | Round half up to nearest minor unit before allocation |
| Partial quantity refund | Use deterministic per-unit allocated purchase values |
| Repeated partial refunds | Cumulative refunds cannot exceed original eligible net value |
| Pre-dispatch paid cancellation | Refund entire verified payable amount where applicable |
| Partial preference-based return | Original delivery charge generally retained |
| Full eligible brand-caused return | Refund original delivery charge and cover applicable return transport |
| Exchange revenue | No duplicate full-price revenue for equal-value replacement |
| Coupon repricing after return | Do not retrospectively reprice retained items in MVP |

Refund initiation target: within 3 working days of approval (Phase 02); initiation is not completion or a provider
guarantee. Original delivery charge refund, return transport cost and consumer-rights remedies are separate concepts.
Do not assume that all partial returns refund shipping or that all preference returns follow a single mandatory
full-order shipping rule beyond the stated policy. Outstanding exceptional cost/tax treatments require review. Exact
return/coupon feature release applicability follows Phase 07.

## 7. Financial and Governance Policies

### 7.1 Administrative and information rules

#### BR-041

**Rule statement** — Administrative operations require authorized access.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Protected staff or customer-data operation |
| Effective interpretation | Administrative actions require authorization, resource and state checks; public privileged access requires applicable MFA. |
| Conditions and exceptions | [7.2 Approval and accountability](#72-approval-and-accountability) and [7.4 Customer information and demo data](#74-customer-information-and-demo-data) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-042

**Rule statement** — Staff access is restricted according to assigned responsibilities.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Protected staff or customer-data operation |
| Effective interpretation | Use predefined responsibilities and deny-by-default resource/action grants; no unrestricted self-escalation or automatic finance access. |
| Conditions and exceptions | [7.2 Approval and accountability](#72-approval-and-accountability) and [7.4 Customer information and demo data](#74-customer-information-and-demo-data) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-043

**Rule statement** — Critical business operations must maintain audit records.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Protected staff or customer-data operation |
| Effective interpretation | Critical operations require actor, timestamp and relevant reason/history; audit sensitive role and financial actions. |
| Conditions and exceptions | [7.2 Approval and accountability](#72-approval-and-accountability) and [7.4 Customer information and demo data](#74-customer-information-and-demo-data) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-044

**Rule statement** — Financial records cannot be silently overwritten.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Protected staff or customer-data operation |
| Effective interpretation | Preserve original financial facts and adjustment history; reconcile instead of silently overwriting. |
| Conditions and exceptions | [7.2 Approval and accountability](#72-approval-and-accountability) and [7.4 Customer information and demo data](#74-customer-information-and-demo-data) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

#### BR-045

**Rule statement** — Customer information may only be accessed for authorized business purposes.

| Field | Policy |
| --- | --- |
| Applicability | MVP; simulated Bangladesh retail scope |
| Trigger | Protected staff or customer-data operation |
| Effective interpretation | Access personal information only for authorized business purposes; apply minimization and governed anonymization. |
| Conditions and exceptions | [7.2 Approval and accountability](#72-approval-and-accountability) and [7.4 Customer information and demo data](#74-customer-information-and-demo-data) |
| Authority | [Policy owner and exception authority](#13-policy-ownership-and-exception-authority); action grants follow Authorization |

### 7.2 Approval and accountability

Business responsibilities are described in the BRD. MVP uses predefined roles, with deny-by-default permissions and
resource-specific guards. Check account/session state, resource ownership, assigned permission, business state and
action-specific conditions; privileged staff access must satisfy applicable MFA. Role management may not allow
unrestricted self-escalation; privileged assignment requires owner-authorized approval. System Administration does not
automatically confer finance or general business access. Staff overrides cannot bypass invariants. Revoked staff
permissions must block subsequent unauthorized requests even during an existing session. Critical inventory, order,
financial and role operations preserve audit history with actor, timestamp and reason where applicable. Financial
adjustments preserve original recorded facts. Authorized admins manage supported business/system settings only, not
arbitrary policy editing. See FR-082–089 and FR-099. The full AUTH-001–010 register and
resource-action matrix belong to Authorization.

### 7.3 Financial recognition and reporting

The following table defines operational recognition. The BRD owns the business KPI inventory; the SRS/design owns
exact report contracts and verification.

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

Use Asia/Dhaka business timezone with start-inclusive, end-exclusive reporting ranges. Later return/refund events are
recognized as adjustments rather than silent modification of original historical sales facts. Damaged merchandise cost
is not automatically reversed; appropriate loss/write-off treatment requires definition. Preserve cost snapshots and
use eligible sellable stock restoration for COGS reversal. Equal-value exchange does not duplicate full-price revenue.
Placed order value, verified collections and settlement are distinct metrics. Advanced reports remain enhancement
scope; mandatory financial and audit records remain in MVP. This is not a statutory accounting system.

### 7.4 Customer information and demo data

Access customer data only for authorized business purposes; minimize unnecessary secrets and personal information.
Governed anonymization may remove or replace identity fields while preserving required transaction identifiers,
quantities and financial facts. Ordinary profile edits must not mutate historical orders. Synthetic customers and
business data only; do not expose real customer data. Real payment and live courier dispatch disabled for public
portfolio release; staff access restricted. Published privacy, delivery, return, contact and terms information remains
mandatory (FR-094). Commercial deployment requires separate review of consumer rights, digital commerce rules,
taxation, payment agreements and data protection/retention obligations. No current statutory claim or real provider
capability has been independently validated in this consolidation.

### 7.5 Policy defaults and configuration authority

The following values summarize the approved policies; the detailed sections above retain their conditions. A business
default is not automatically an admin-editable setting. Authorized configuration surfaces, permissible ranges and
validation contracts must follow FR-049/089 and the relevant design; unspecified limits remain outstanding.

| Setting / constraint | Baseline | Classification | Authority / reference |
| --- | --- | --- | --- |
| Serviceable delivery coverage | Bangladesh serviceable areas | Business configuration | Section 5; FR-049 |
| Inside Dhaka charge | BDT 70 | Configurable default | Section 5; |
| Outside Dhaka charge | BDT 130 | Configurable default | Section 5; |
| Inside Dhaka delivery target | 1–3 working days | Configurable business target | Section 5 |
| Outside Dhaka delivery target | 3–5 working days | Configurable business target | Section 5 |
| Standard return window | 7 elapsed days | Policy default; config subject to design | Section 6; |
| Refund initiation target | 3 working days from approval | Policy target | Section 6; |
| Online initiation | 15 minutes | Approved timing policy | Section 4; |
| Unresolved payment reconciliation | Every 5 minutes | Operating interval; provider validation pending | Section 4; |
| Escalation | 60 minutes unresolved | Timing policy; not stock release | Section 4; |
| COD pending verification expiry | 24 elapsed hours | Approved timing policy | Section 4; |
| Maximum coupons per order | 1 when enabled | Enhancement constraint | Section 3; BR-035/RD-008 |
| Low-stock threshold | Configurable; no numerical default specified | Enhancement | FR-081 |
| Currency / precision | BDT, two decimals | Fixed release constraint | Section 6; BR-024 |
| Business timezone | Asia/Dhaka | Release baseline | Section 7; RD-013 |
| Primary outbound shipments | 1 per order | MVP constraint | Section 5; RD-005 |
| Warehouse count | 1 | MVP business assumption | BD-009 |
| Data retention and backup periods | See Appendix C | Technical demo policy | OI-008; |
| Real payment / live dispatch | Disabled | Portfolio release safety constraint | Appendix C; |

## 8. Invariants and Exceptions

### 8.1 Inventory invariants

| ID | Invariant |
| ------- | ----------------------------------------------------------------------------------- |
| INV-001 | Sellable on-hand stock cannot be negative. |
| INV-002 | Reserved stock cannot be negative. |
| INV-003 | Reserved stock cannot exceed sellable on-hand stock. |
| INV-004 | Available stock equals sellable on-hand minus reserved stock. |
| INV-005 | Active reservation quantities must reconcile with reserved stock. |
| INV-006 | A reservation cannot be consumed or released more than once. |
| INV-007 | Every committed inventory quantity change must have a corresponding stock movement. |
| INV-008 | Uninspected or non-sellable returns cannot increase available stock. |

### 8.2 Order invariants

| ID | Invariant |
| ------- | ---------------------------------------------------------------------------------- |
| INV-009 | Every order must have a unique order number. |
| INV-010 | Every successfully placed order contains at least one order item. |
| INV-011 | Every order item has a positive purchased quantity. |
| INV-012 | Order totals must reconcile with item, discount and delivery snapshots. |
| INV-013 | Online orders cannot enter normal fulfillment without verified sufficient payment. |
| INV-014 | Cancelled orders cannot enter the normal fulfillment workflow. |
| INV-015 | Dispatch requires valid allocated inventory. |
| INV-016 | Historical purchase information cannot be overwritten by catalog updates. |

### 8.3 Financial invariants

| ID | Invariant |
| ------- | ----------------------------------------------------------------------------------------- |
| INV-017 | Genuine financial transactions must have unique accountable references. |
| INV-018 | Repeated provider notifications cannot create duplicate transactions. |
| INV-019 | Total successful and committed pending refunds cannot exceed verified refundable funds. |
| INV-020 | Money amounts must use exact monetary representations. |
| INV-021 | Financial corrections must preserve original recorded facts and their adjustment history. |
| INV-022 | Merchant settlement cannot be inferred from shipment delivery alone. |

### 8.4 After-sales, access, audit and atomicity invariants

| ID | Invariant |
| ------- | ---------------------------------------------------------------------------------- |
| INV-023 | Active and resolved returned quantities cannot exceed purchased eligible quantity. |
| INV-024 | Exchange dispatch requires a valid replacement allocation. |
| INV-025 | Every refund must reference an accountable financial obligation. |
| INV-026 | A customer cannot access another customer's protected resources. |
| INV-027 | A guest cannot access an order without valid order-specific authorization. |
| INV-028 | Staff can execute only authorized resource actions. |
| INV-029 | Critical operational and financial actions must have audit records. |
| INV-030 | Failed atomic operations must not leave inconsistent committed business records. |

### 8.5 Pending policies and implementation prerequisites

| Issue | Status / action | Resolve before |
| --- | --- | --- |
| Publication of zero-stock product | Resolved: valid variant and complete information permit publication; purchase remains unavailable | Catalog implementation |
| OI-005–007, OI-013–015 | Approved logical resolutions included in Sections 3–7; preserve corresponding CRs | Relevant feature contracts |
| Coupon release scope | Resolved: enabled only in enhancement; original constraint preserved | Enhancement planning |
| Delivery-zone boundaries and serviceability data | Outstanding; owner-approved dataset/classification needed | Shipping configuration/checkout |
| Working-day calendar | Outstanding; define applicable calendar and calculation | Delivery/refund target calculation |
| Supported setting ranges and edit permissions | Partial; baseline values recorded, detailed contract pending | Settings implementation |
| Per-unit remainder allocation details | Policy mandates deterministic per-unit original net values; unit-level residual rule requires design clarification | Partial quantity refund implementation |
| Exceptional shipping refund and transport treatment | Preserve explicit approved cases; other cases and legal remedies require review | Relevant after-sales feature or commercial release |
| OI-008 data retention | Demo policy and backup design established; deletion procedures and legal obligations pending | Security/operations design; commercial launch |
| OI-002 provider capabilities | Mock and sandbox selected; access and validation not demonstrated | External integration spike |
| OI-003 live courier | Mock/manual selected; live deferred | Commercial integration only |
| OI-012 commercial tax/legal compliance | Outstanding; no claim of legal readiness | Before any real commercial launch |
| Reporting details beyond recognition model | BRD KPI inventory retained; exact status/period rules for further metrics and loss treatment need specification | Applicable reporting enhancement |

No unresolved item is silently decided in this document. This is a specification baseline, not verification of
implementation. The owner must approve changes affecting business semantics and scope.

### 8.6 Change and amendment traceability

Planning decisions CR-001–008 are incorporated in the [SRS](../02-requirements/srs.md#appendix-a--planning-decisions)
. The [RTM](../02-requirements/traceability-matrix.md) maintains
rule-to-requirement associations. Changes to policy meaning follow the authority and
impact-review process in Section 1.3.

## References

| Document | Responsibility |
| --- | --- |
| [Project Charter](project-charter.md) | Project mandate and scope |
| [Business Requirements](business-requirements.md) | Business needs and process inventory |
| [SRS](../02-requirements/srs.md) | Required behavior and release priorities |
| [Workflows](../03-system-analysis/workflows.md) | Detailed state transitions |
| [Authorization](../03-system-analysis/authorization.md) | Roles, grants and conditions |
| [Database Design](../04-architecture/database-design.md) | Transaction and monetary implementation |
| [Security Design](../04-architecture/security-design.md) | Data protection and control design |
| [Risk and Decision Register](../06-planning/risk-and-decisions.md) | Pending decisions and active risks |

Named planned documents will define their related technical contracts and operational procedures.

## Appendices

### Appendix A — Domain Glossary

The following terms define the business vocabulary used across SHAAJ.

| Term | Definition |
| -------------- | --------------------------------------------------- |
| Product | Individual fashion design or offering |
| Variant | Specific sellable variation of a product |
| SKU | Unique stock-keeping identifier |
| Category | Product classification |
| Collection | Curated product grouping |
| Cart | Temporary collection of intended purchases |
| Order | Recorded customer purchase request |
| Reservation | Temporary allocation of available stock |
| Fulfillment | Preparing and dispatching an order |
| Shipment | Physical delivery consignment |
| Return | Product sent back to the business |
| Exchange | Replacement of a purchased item |
| Refund | Money returned to the customer |
| Settlement | Funds transferred to and reconciled by the merchant |
| Coupon | Code-based promotional benefit |
| Campaign | Time-bound marketing activity |
| COGS | Cost of Goods Sold |
| COD | Cash on Delivery |
| Reconciliation | Matching operational and financial records |

### Appendix B — Supplementary Terms

| Term | Meaning / business interpretation | Reference |
| --- | --- | --- |
| Sellable on-hand | Physical stock accepted for sale, excluding non-sellable dispositions | Section 2; INV-001 |
| Reserved stock | Sellable stock allocated to active order or exchange reservations | Section 2; INV-002–005 |
| Available stock | Sellable on-hand less reserved stock | INV-004 |
| Stock movement | Accountable record of a committed inventory quantity change | INV-007 |
| Inventory disposition | Recorded non-sellable, quarantine or inspection-pending merchandise condition | — |
| Physical handover | Transfer of allocated merchandise to courier; consumes reserved/on-hand quantities | SAD-010 |
| RTO | Return-to-origin following delivery exception, subject to inspection | — |
| Payment attempt | Individually accountable attempt to pay an order | FR-033; SAD-002 |
| Verified transaction | Independently validated financial outcome with matching accountable references | — |
| Financial exception | Genuine or unresolved payment requiring reconciliation rather than normal fulfillment | SAD-003; |
| Refund obligation | Approved accountable commitment to return eligible funds | INV-019/025 |
| Pending refund | Committed refund not yet completed or safely released | — |
| Refundable funds | Verified collected funds less succeeded refunds and committed pending refunds | INV-019 |
| Purchase-time snapshot | Preserved original product, price, cost and address facts | SAD-018 |
| Idempotency | Repetition of the same operation does not cause duplicate business effects | FR-030; SAD-019 |
| Recognition event | Verified business event determining reporting recognition | — |
| Equal-value exchange | Eligible same-product replacement variant without price difference | RD-007; SAD-014 |
| Governed anonymization | Authorized removal/replacement of unnecessary identity data without destroying required transaction facts | — |
| Minor unit | One hundredth of BDT used in exact monetary calculation | — |

### Appendix C — Technical Retention and Recovery Context

The following retention settings apply to the portfolio environment. Commercial retention
obligations require separate review.

| Data category | Proposed retention |
| --------------------------------------- | -------------------------------------------------------------------------- |
| Expired guest carts | 30 days after inactivity |
| Expired account-recovery credentials | Invalidated at expiry; remove unnecessary secret data |
| Operational application logs | 30 days |
| Security and business audit records | 180 days minimum in the demo |
| Return evidence files | 90 days after case closure, unless required for unresolved issues |
| Historical orders and financial records | Retained for demonstration lifecycle |
| Backup snapshots | Rolling 7 daily and 4 weekly copies, subject to infrastructure feasibility |

The recovery design requires daily encrypted off-host backups, rolling 7 daily + 4 weekly copies, recoverable
object-storage copies/versioning, 24-hour RPO and 4-hour RTO targets, and restoration verification before release and
periodically. Backup retention is subject to infrastructure feasibility. Actual deletion, restoration, encryption and
monitoring procedures are owned by Security Design and Operations Guide. A target is not an achieved service level.
Restoring a database does not reverse external payments; reconcile external outcomes after restore.
