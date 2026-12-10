# SHAAJ — Business Rules & Policies

**Software Engineering Case Study**
**SHAAJ-BRP-001 · Version 1.0**

## Contents

- [0. Document Control](#section-0-document-control)
- [1. Business Rule Framework](#section-1-business-rule-framework)
- [2. Product & Catalog Rules](#section-2-product-catalog-rules)
- [3. Inventory Rules & Policies](#section-3-inventory-rules-policies)
- [4. Customer, Cart & Order Rules](#section-4-customer-cart-order-rules)
- [5. Payment & Financial Rules](#section-5-payment-financial-rules)
- [6. Delivery & Fulfillment Policy](#section-6-delivery-fulfillment-policy)
- [7. Cancellation Policy](#section-7-cancellation-policy)
- [8. Promotion & Pricing Rules](#section-8-promotion-pricing-rules)
- [9. Return & Exchange Policy](#section-9-return-exchange-policy)
- [10. Refund & Monetary Calculation Policy](#section-10-refund-monetary-calculation-policy)
- [11. Administration & Business Governance](#section-11-administration-business-governance)
- [12. Financial Recognition & Reporting](#section-12-financial-recognition-reporting)
- [13. Privacy, Retention & Demo Safety](#section-13-privacy-retention-demo-safety)
- [14. Business Invariants Register](#section-14-business-invariants-register)
- [15. Business Configuration Register](#section-15-business-configuration-register)
- [16. Rule Traceability & Reconciliation](#section-16-rule-traceability-reconciliation)
- [17. Business Domain Glossary](#section-17-business-domain-glossary)
- [18. Change Governance & Approval](#section-18-change-governance-approval)
- [Appendix A — Original Source Traceability](#section-appendix-a-original-source-traceability)

<a id="section-0-document-control"></a>

## 0. Document Control

| Attribute | Value |
| --- | --- |
| Document ID | SHAAJ-BRP-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Project | SHAAJ E-commerce Platform |
| Nature | Self-initiated portfolio project; simulated single-brand retail business |
| Owner | Project Owner / Solo Developer |
| Prepared date | 10 December 2026 |
| Repository location | `docs/01-product/business-rules.md` |
| Language | English |

### 0.1 Purpose and scope

Use these policies to decide when an order can proceed, how stock and money change, and what must still hold after a
transaction commits. The configuration register lists business settings. The glossary defines the terms used across
checkout, fulfillment and after-sales.

### 0.2 Reference baselines

| Baseline | Role |
| --- | --- |
| [SHAAJ-PC-001 v1.0 — Project Charter](project-charter.md) | Approved project scope and governance |
| [SHAAJ-BRD-001 v1.0 — Business Requirements Document](business-requirements.md) | Approved business model, requirements and process inventory |
| SHAAJ-BAD-001 v1.0 | Phase 02 historical rule, policy and glossary source |
| SHAAJ-SRS-001 v1.0 + CR-001–008 | Approved requirements and amendments; incorporated in SRS v1.1 |
| SHAAJ-SAD-001 v1.0 | Approved logical behavior, invariants and policy resolutions |
| SHAAJ-SDD-001 v1.0 | Approved integration, inventory costing and recovery design refinements |
| SHAAJ-UXD-001 v1.0 | Approved customer and staff experience specification |
| SHAAJ-PMP-001 v1.0 | Owner-confirmed release scope and safety gates |
| Documentation Master Plan and Document 03 blueprint | Owner-approved consolidation approach |

Source section numbers refer to the supplied `SHAAJ.md` conversation. The original transcript contains explicit
approvals for Phases 01–06; the owner confirmed Phase 07 approval in the subsequent discussion. The Charter, BRD and
this blueprint have been approved.

### 0.3 Precedence and interpretation

- Original BR and INV statements are preserved verbatim in their respective registers. They are historical evidence as
  well as traceability anchors.
- The effective interpretation and operational policy sections express later approved refinements. A specific approved
  refinement takes precedence over an earlier general formulation for that scenario; the original wording remains
  visible. For example, BR-035 does not make coupons mandatory in v1.0, and BR-013 does not authorize unsafe release
  during unknown payment outcomes.
- Phase 07 determines release applicability; an approved rule for a deferred capability remains valid when that
  capability is implemented. It does not expand MVP scope.
- Explanations, examples and derived links are labeled as such. Outstanding issues are not binding decisions. If a
  remaining ambiguity affects implementation, obtain owner approval through change control instead of guessing.
- No commercial legal compliance is asserted. Applicable consumer rights cannot be overridden by internal policy.

<a id="section-1-business-rule-framework"></a>

## 1. Business Rule Framework

A business requirement describes a desired business outcome (BREQ); a business rule (BR) constrains permissible
operations; a policy specifies a selected business condition or default; an invariant (INV) must be true in every valid
committed state. The SRS specifies required software capabilities (FR/NFR/DR/EIR), and downstream contracts specify how
they are enforced.

| Example | Reference |
| --- | --- |
| Maintain accurate SKU-level inventory | BREQ-006 |
| Cart items do not reserve inventory | BR-011 |
| Reserve sufficient stock atomically at order placement | FR-028 |
| Reserved stock cannot exceed sellable on-hand stock | INV-003 |
| Concurrent attempts to buy the final unit: exactly one succeeds | AC-003 |

### 1.1 Release applicability

The approved v1.0 release requires all 86 mandatory FRs and applicable quality requirements. Rules BR-031–035 govern
promotions when enabled; the promotion features are Should Have and deferred to enhancement. Underlying pricing
integrity, order records, settlement, refund and audit controls remain mandatory. Full reporting and dynamic content
administration are enhancement capabilities, not substitutes for mandatory record integrity or published policy
information. See the BRD and Phase 07 release baseline.

### 1.2 Enforcement responsibilities

| Layer / artifact | Responsibility |
| --- | --- |
| Business policy (this document) | Authoritative business conditions, default values and invariants |
| User interface | Communicate eligibility, prices, required data and clear feedback; not authoritative enforcement |
| Application/domain service | Revalidate permissions, resource ownership, business state, policy and operation eligibility |
| Persistence and transaction boundary | Enforce applicable uniqueness, atomicity, monetary precision and inventory consistency |
| External integration | Verify provider outcomes, reconcile exceptions and prevent duplicate effects |
| Audit and testing | Preserve accountable evidence; verify happy paths, invalid actions, concurrency and failure recovery |

The detailed physical implementation belongs to the SDD, Database Design, API Design, Security Design, Authorization
Specification and executable tests. A UI-disabled button is never sufficient protection. The following registers include
the source wording and a compact effective interpretation; the detailed sections are authoritative for policy
application.

<a id="section-2-product-catalog-rules"></a>

## 2. Product & Catalog Rules

### 2.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-001 | Every product must have a unique product identifier. | Every product has a unique accountable identifier; preserve references to historical transactions. | MVP |
| BR-002 | Every sellable product variant must have a unique SKU. | Each sellable variant has a unique SKU; SKU-level stock and selections refer to the variant, not the product aggregate. | MVP |
| BR-003 | A product must have at least one sellable variant before publication. | Publication requires complete product information and at least one valid sellable variant; zero available quantity alone does not prevent publication. | MVP |
| BR-004 | Only published products are visible in the public catalog. | Unpublished or archived products are not publicly accessible through listings, search or direct product URLs. | MVP |
| BR-005 | Product selling price must be greater than zero. | Applicable product and variant selling prices must be positive; a discount is not a change to the underlying selling price. | MVP |
| BR-006 | Products referenced by historical orders cannot be permanently deleted. | Unpublish/archive rather than permanently deleting records referenced by historical orders. | MVP |
| BR-007 | A product may belong to multiple collections. | Products can be assigned to multiple collections; category and collection remain distinct business concepts. | MVP |

### 2.2 Publication and purchase eligibility

Required publication data includes product name, category, description, primary image, valid selling price, applicable
size information and at least one valid sellable variant. A product can remain published when stock is zero, with
unavailable variants clearly represented. Publication and purchase eligibility are distinct. A valid variant does not
necessarily have a size attribute (e.g., a saree). See §§3.19, 4.34 and 5.17.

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

### 2.3 Historical preservation

Product records may be unpublished or archived, but references needed for historical orders must remain intact.
Purchase-time snapshots are independent of current descriptions, media, size/color information and pricing. The catalog
supports a hierarchical category taxonomy and multiple collections; the BRD owns the merchandising taxonomy and
illustrative price bands. These bands are not hard-coded selling-price limits.

<a id="section-3-inventory-rules-policies"></a>

## 3. Inventory Rules & Policies

### 3.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-008 | Available inventory cannot be negative. | Available stock is derived from sellable on-hand minus reserved and must never be negative, even under concurrency. | MVP |
| BR-009 | Inventory must be tracked at SKU level. | Track balances, allocations and movements at SKU level in the single-warehouse model. | MVP |
| BR-010 | Requested purchase quantity cannot exceed available stock. | Revalidate selected quantity against current available stock at checkout and atomic order placement. | MVP |
| BR-011 | Cart items do not reserve inventory. | Adding, changing or merging carts does not reserve inventory. | MVP |
| BR-012 | Order placement must reserve the required stock. | Create the required active allocation in the same atomic operation as successful order placement. | MVP |
| BR-013 | Cancelled, unfulfilled orders must release reserved stock. | Release eligible unfulfilled allocations exactly once, after safe payment reconciliation and applicable courier booking resolution. | MVP |
| BR-014 | Returned products must pass inspection before becoming sellable. | Received returns and RTO merchandise must pass inspection before increasing sellable balances. | MVP |
| BR-015 | Every stock adjustment must have a recorded reason. | Authorized stock adjustments require quantity, reason and accountable movement history. | MVP |

### 3.2 Inventory balance and physical disposition

At the SKU level, `Available = SellableOnHand − Reserved`, with `0 ≤ Reserved ≤ SellableOnHand`. Active allocation
quantities reconcile to reserved stock. Dispatched units are no longer warehouse on-hand; damaged, quarantined and
inspection-pending merchandise is not sellable on-hand. Available is derived, not independently mutable. Source: §§2.22,
4.39, 5.17–5.18.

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

Derived operation summary; detailed state transitions and transaction implementation are downstream specifications. `q`
is the eligible positive quantity.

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

Illustrative successful and exception paths, not a complete state machine. For a packed cancellation, see §7. For
replacement allocation, see §9.

### 3.3 Worked stock example (derived illustration)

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

### 3.4 Cost recognition and movement history

Phase 05 §5.17 selects moving weighted-average merchandise cost for MVP. Preserve the applicable order-time merchandise
cost snapshot for reporting. Repeated stock receiving must not multiply stock increases (EX-025). Every committed
quantity change has a corresponding stock movement; adjustment reasons and responsible actors are accountable. The
precise arithmetic for cost representation and concurrency enforcement belong to Database Design and the applicable
service contracts; do not infer an unapproved cost treatment for exceptional cases.

<a id="section-4-customer-cart-order-rules"></a>

## 4. Customer, Cart & Order Rules

### 4.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-016 | Customers may purchase without creating an account. | Guest checkout requires no account; verified order-specific access is needed for protected order operations. | MVP |
| BR-017 | Every order must have a unique order number. | Every successfully recorded order has a unique order number; duplicate submission must not create another order. | MVP |
| BR-018 | A valid customer contact and delivery address are required. | Collect and validate full name, mobile, email and applicable serviceable address information. | MVP |
| BR-019 | Order item prices must be preserved at purchase time. | Preserve original item price and allocated discount at purchase; later repricing does not modify the snapshot. | MVP |
| BR-020 | Historical order information cannot change when catalog information changes. | Preserve purchase-time product, SKU, attributes, quantities, cost and delivery address; authorized anonymization is separate. | MVP |
| BR-021 | Orders cannot transition to incompatible statuses. | Enforce valid independent order, payment, shipment and after-sales lifecycles; no normal fulfillment of cancelled orders. | MVP |
| BR-022 | Customers can cancel eligible orders before fulfillment cutoff. | Normal customer cancellation is permitted before packing, subject to access and safe reconciliation; packed cancellation is not a customer option. | MVP |
| BR-023 | Only authorized staff may override eligible business operations. | Only authorized operations and explicitly permitted exceptions are allowed; packed cancellation is manager-only and subject to handover/booking conditions. | MVP |

### 4.2 Checkout eligibility and customer access

Guest and registered checkout are both supported. Registration uses unique email and password with email ownership
verification; account recovery and session invalidation are specified in the SRS and Security Design. Guest purchase
does not create an obligation to register. Source: §§3.11, 3.14, 3.45, 5.31.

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
(RD-003), not a universal commerce requirement. Validate serviceability, current prices and quantities; present itemized
payable total before submission. Changed price requires reconfirmation. The source checkout decision table follows:

| Price current | Stock sufficient | Address valid | Expected result |
| ------------- | ---------------- | ------------- | -------------------------------------- |
| Yes | Yes | Yes | Allow order placement |
| No | Yes | Yes | Recalculate and require reconfirmation |
| Yes | No | Yes | Reject insufficient stock |
| Yes | Yes | No | Reject delivery selection |
| No | No | Yes | Show price and availability conflicts |
| Any | Any | No | No order placement until corrected |

A valid order-specific authorization is required for guest tracking and eligible after-sales operations. The approved
Phase 05 approach uses matching order number and email to initiate a single-use credential, then an order-scoped session
after verification. Do not expose account/order existence to unauthenticated requesters; apply rate limits and expiry.
Credential is consumed after successful use. Detailed credential lifetime and implementation belong to Security Design.
Registered customers may access only their own protected resources.

### 4.3 Cart merging (CR-006; OI-014)

On login, reconcile intended guest and account cart quantities and current availability. Merging is idempotent and does
not allocate inventory. Preserve carts for safe retry on failure. Original approved decision table:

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

### 4.4 Order formation and historical facts

The approved checkout calculation (§3.14) is `T = S − D + C`, where T is total payable, S is merchandise subtotal, D is
applicable merchandise discount and C is delivery charge. D is zero when promotions are not enabled. The authoritative
calculation is server-side and stored as an order-time snapshot. Display the final itemized amount before order
submission. The MVP assumes displayed merchandise prices are final merchandise prices; it does not calculate or claim
actual tax liability. An example with subtotal BDT 2,490, no coupon and shipping BDT 70 yields BDT 2,560. If an
applicable coupon becomes invalid, remove the invalid discount and require reconfirmation. No illustrative coupon is a
required production promotion.

A successfully placed order contains at least one positive-quantity item and a unique order number. Validate current SKU
availability, contact/address and final price. Reserve required stock atomically with order placement. Repeated
submissions of the same checkout operation must return the previously created order without duplication; reuse of the
same submission identifier with conflicting details is rejected. If order creation fails after an allocation attempt, no
partial committed order or orphan reservation may remain (UC-007). Store original name, SKU, attributes, unit selling
price, quantity, allocated discount, applicable merchandise cost and delivery address. Later product or profile edits do
not change historical purchase facts. Governed anonymization is a separate operation. Significant notifications must be
recoverable without invalidating a committed order (SAD-024).

Keep order, payment attempt/financial outcomes, shipment and after-sales states independent. Status history records
actor, timestamp and required reason. Cancelled orders cannot enter normal fulfillment. See §§3.14–3.16, 4.22–4.33 and
INV-009–016; the complete transition specification is owned by System Workflows.

<a id="section-5-payment-financial-rules"></a>

## 5. Payment & Financial Rules

### 5.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-024 | All initial-release transactions use BDT. | Use BDT and exact two-decimal monetary representations. | MVP |
| BR-025 | Online payment success must be independently verified. | Verify online payment independently using trusted provider evidence and matching order, amount, currency and references. | MVP |
| BR-026 | Duplicate payment events must not create duplicate financial records. | Deduplicate repeated provider notifications and preserve genuine separate late/excess payments as exceptions. | MVP |
| BR-027 | COD orders may be confirmed before payment collection. | Authorized COD verification may confirm an order before collection; unconfirmed orders expire after 24 elapsed hours. | MVP |
| BR-028 | Refunds cannot exceed the remaining refundable amount. | Successful and committed pending refunds together cannot exceed verified refundable funds; item eligibility and allocation limits also apply. | MVP |
| BR-029 | Payment and order statuses must be maintained independently. | Keep payment, order, shipment and after-sales states separate; delivery does not imply settlement. | MVP |
| BR-030 | Every refund must have a reason and transaction record. | Refunds reference accountable obligations, original order/items and financial transactions; reason and outcome must be recorded. | MVP |

### 5.2 Historical payment policy and effective verification

Original Phase 02 payment table (historical; the refined initiation and reconciliation policy in §5.3 governs):

| Attribute | Proposed policy |
| -------------------------- | ----------------------------------------------------------- |
| Cash on Delivery | Supported |
| Mobile financial services | Supported through eligible provider |
| Debit/Credit card | Supported through payment gateway |
| Partial payment | Outside MVP scope |
| Installment payment | Outside initial release |
| Online payment reservation | Proposed 15 minutes, subject to safe payment reconciliation |
| COD settlement | Reconciled against courier records |

#### Effective payment verification and event identity

COD and simulated/sandbox online payment are mandatory capabilities. Mobile financial services and card payments are
intended through an eligible provider, not separate verified live integrations. Partial payment is outside MVP and
installments outside initial release. Each online attempt belongs to an order and expected amount; independent trusted
verification must match merchant/provider references, expected amount, BDT currency and order. A browser redirect,
unverified IPN or timeout is not proof of success or failure. Amount mismatch is an exception, not authorization to
fulfill. Deduplicate repeated notification of the same genuine transaction, but retain genuine distinct late/excess
financial transactions for resolution. If two distinct attempts genuinely succeed, retain both records and resolve the
excess; do not treat the second actual payment as a duplicate event. Invalid events cannot alter financial state.
Browser closure cannot prevent recovery through independent verification. See §§3.15, 4.9, 4.24, 5.34.

### 5.3 Online initiation, retry and reconciliation (CR-001; OI-005)

The approved policy below is transcribed from §4.45. The 5-minute reconciliation interval is a planning/design interval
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
outcome retains the allocation while reconciliation continues. After 60 minutes of unresolved status, escalate to staff;
escalation does not authorize release. Safe release requires definitive unpaid, failed or safely cancelled outcome and
applicable business eligibility. Verified payment preserves allocation; a verified late payment may recover only if the
order is still eligible and required stock can be safely allocated. A terminal Cancelled order never reopens; when
recovery is unavailable create the applicable refund obligation and retain the genuine payment record. Unknown attempts
cannot be blindly retried.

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

Conceptual policy flow; exact state and recovery guards are downstream. No simulated flow asserts commercial provider availability.

### 5.4 COD verification and settlement (CR-002; OI-006)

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

### 5.5 Order confirmation decision model

Original §4.36 decision table; the safe recovery and cancellation guards in §§5.3–5.4 remain applicable.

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

### 5.6 Portfolio integration restrictions

`MockPaymentProvider` is the primary deterministic development/CI provider. SSLCOMMERZ Sandbox is the selected external
demonstration candidate; access and API operations must be verified by spikes. Live payments are disabled. Mock and
manual courier operations are permitted; live courier API access is deferred. COD reimbursements in demo record
authorized simulated evidence; no real transfer. Do not claim sandbox testing occurred until evidence exists. Source:
§§5.34–5.36, 5.55 and 7.52.

<a id="section-6-delivery-fulfillment-policy"></a>

## 6. Delivery & Fulfillment Policy

### 6.1 Original delivery policy (Phase 02)

The table below is retained as historical policy evidence; the effective interpretation follows.

| Attribute | Proposed policy |
| ---------------------- | --------------------------------------- |
| Service coverage | Serviceable locations across Bangladesh |
| Inside Dhaka charge | ৳70 |
| Outside Dhaka charge | ৳130 |
| Inside Dhaka target | 1–3 working days |
| Outside Dhaka target | 3–5 working days |
| Delivery partner | Third-party courier |
| Free delivery | Configurable campaign |
| Order tracking | Available |
| International delivery | Not supported |

### 6.2 Effective delivery policy

| Area | Default charge | Estimated delivery |
| --- | ---: | --- |
| Inside Dhaka | BDT 70 | 1–3 working days |
| Outside Dhaka | BDT 130 | 3–5 working days |

These are configurable portfolio business defaults and targets, not guarantees. Accept serviceable Bangladesh delivery
addresses only; international shipping is excluded. Authorized staff configure supported serviceable areas and charges
(FR-049). Exact geographical classifications, serviceability data and working-day calendar are outstanding.
Free-delivery campaigns are enhancement scope. Show charges and final payable total transparently before submission.

### 6.3 Fulfillment and shipment rules

One primary outbound shipment per order; return and replacement shipments are separate records. Split shipment and
multi-warehouse fulfillment are future scope (RD-005; §3.17). An eligible packed order can be assigned to a courier;
record courier identity, consignment and tracking reference. Packing and courier booking do not consume stock. Physical
courier handover consumes the active allocation. Keep independent delivery status and financial records. Authorized
manual/simulated updates are allowed; a courier booking timeout requires reconciliation before retry. Preserve older
tracking events without regressing current shipment state (EX-013). Failed delivery permits verified reattempt or
return-to-origin. Returned merchandise requires inspection before sellable restock. Significant order/shipment events
support notifications; notification failure does not invalidate committed operations.

<a id="section-7-cancellation-policy"></a>

## 7. Cancellation Policy

### 7.1 Customer and staff eligibility

Original §4.37 decision table, now governing the earlier before-packing rule. All entries require verified access and
applicable state/financial guards; no actor has blanket authorization.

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

### 7.2 Exceptional packed cancellation (CR-003)

A manager-only exception is permitted when physical handover has not occurred. If courier booking exists, cancel or
resolve booking before stock release. Reconcile unknown payment attempts before releasing allocations; preserve genuine
collected funds and create appropriate refund obligation. Once physical handover has occurred, route to delivery
exception, RTO or after-sales rather than normal cancellation. When cancellation and dispatch compete, only one
compatible transition may succeed (EX-010). Replaying a cancellation cannot duplicate release or refund. A terminal
Cancelled order must not be reopened. Source: §§4.11, 4.37, 4.45, 4.47, SAD-011.

<a id="section-8-promotion-pricing-rules"></a>

## 8. Promotion & Pricing Rules

### 8.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-031 | Promotions must have applicable eligibility conditions. | When promotions are enabled, enforce applicable eligibility before applying a discount. | Enhancement when enabled |
| BR-032 | Expired or disabled coupons cannot be applied. | Expired or disabled coupons are invalid when coupon functionality is enabled. | Enhancement when enabled |
| BR-033 | Coupon usage limits must be enforced. | Enforce approved usage limits when coupons are implemented; no inferred new limit values. | Enhancement when enabled |
| BR-034 | Discounts cannot reduce payable merchandise value below zero. | Discounts may not reduce merchandise payable below zero; use approved exact deterministic allocation. | Enhancement when enabled |
| BR-035 | Only one coupon may be applied per order in the initial release. | When coupon functionality is enabled, at most one coupon per order; Phase 07 defers coupon features beyond MVP. | Enhancement when enabled |

### 8.2 Applicability and pricing

FR-026 and FR-090–093 are enhancement scope; BR-035’s reference to the initial release is reconciled by Phase 07: the
one-coupon restriction applies once the functionality is enabled, not as a requirement to implement coupon management in
MVP. Eligibility, validity, enabled status, applicable usage limits and nonnegative merchandise payable must pass. Exact
eligible discount allocations are governed by §10. No retrospective repricing of retained items after a return in MVP
(source §4.48). Do not infer a universal campaign stacking policy, specific usage limits or discount percentages; these
are not established by the source. Positive base selling price, itemized checkout and original price snapshots remain
MVP requirements.

<a id="section-9-return-exchange-policy"></a>

## 9. Return & Exchange Policy

### 9.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-036 | Only eligible delivered order items may enter the normal return process. | Normal returns are for eligible delivered items within seven elapsed days; applicable exceptions can undergo authorized review. | MVP |
| BR-037 | Returned quantity cannot exceed the remaining eligible purchased quantity. | Active and resolved requests consume remaining eligible quantity; rejected/safely cancelled requests can restore eligibility. | MVP |
| BR-038 | Exchange requires an available replacement variant. | Exchange is for an eligible equal-value variant of the same product; allocate after successful inspection and before final confirmation. | MVP |
| BR-039 | Returned products must undergo quality inspection. | Record receipt and quality inspection before deciding restock or exchange; no automatic sellable credit. | MVP |
| BR-040 | Refund and exchange decisions must be recorded. | Record approved/rejected refund and exchange decisions, reasons and financial outcomes; unresolved obligations remain accountable. | MVP |

### 9.2 Original return and exchange policy (Phase 02)

Historical source values; §§9.3–9.4 and §10 contain later effective refinements.

| Attribute | Proposed policy |
| ------------------------- | ----------------------------------------- |
| Standard request window | Within 7 days of delivery |
| Size exchange | Subject to availability |
| Product condition | Unused with applicable tags and packaging |
| Brand-caused issue | SHAAJ bears applicable return cost |
| Preference-based exchange | Customer bears applicable delivery cost |
| Refund initiation target | Within 3 working days of approval |
| Cancellation | Before packing, subject to eligibility |
| Refund approval | Authorized staff |

### 9.3 Effective return eligibility and quantity

Normal requests apply to eligible delivered order items within seven elapsed days from verified delivery, including
eligible after-sales requests against Closed orders. Full and partial item returns are supported. Product condition is
unused with applicable tags and packaging; defect claims and applicable consumer rights may require authorized exception
review. Brand-caused issues are borne by SHAAJ for applicable return transport; preference-based exchange charges are
borne by the customer where applicable. Internal policy cannot override applicable consumer rights. Record requested
quantity, reason and supporting evidence; authorized staff approve/reject with a recorded reason. The following approved
decision table defines standard request eligibility:

| Delivered | Within standard window | Eligible quantity | Decision |
| --------- | ---------------------- | ----------------- | ------------------------------------------------------ |
| Yes | Yes | Yes | Accept request for review |
| Yes | Yes | No | Reject requested quantity |
| Yes | No | Yes | Normal request ineligible; applicable exception review |
| No | Any | Any | Route to cancellation or delivery exception |

Overlapping Requested, Under Review, Approved and unresolved return quantities consume remaining eligibility for the
same purchased item. Active and resolved returned quantities cannot exceed purchased eligible quantity. Rejected or
safely cancelled requests may restore eligibility. Record receipt and inspection; no immediate increase in sellable
stock or automatic completed refund. Incorrect size may be exchanged subject to eligibility; wrong item, incorrect color
or damaged product may require eligible replacement or refund. Used/washed products are generally ineligible, subject to
defect claims and applicable rights. Delivery refusal is an RTO inspection flow (source §2.23).

### 9.4 Exchange allocation (CR-004; OI-007)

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
assert automatic restock or payment execution. See §§4.15, 4.38, 4.47.

<a id="section-10-refund-monetary-calculation-policy"></a>

## 10. Refund & Monetary Calculation Policy

### 10.1 Monetary representation and refund obligations

`Refundable = Collected − SucceededRefunds − PendingRefunds`, where PendingRefunds is the sum of approved/committed
obligations not completed or safely released. Use verified refundable funds of the relevant original financial
transaction(s), not an arbitrary order total or unrelated collections. Both the monetary balance and eligible item-level
quantity/value must pass, with applicable authorization. Reserve the financial commitment when approved so concurrent
refund requests cannot exceed the available amount. Each refund has an accountable reason, original
transaction/order/item reference and outcome. A provider timeout or lost success response requires query/reconciliation
using the unique refund reference, not blind repeat. A failed or unresolved refund must not silently disappear. COD
refunds in the demo are simulated authorized reimbursement records. Source: §§4.16, 4.41, 5.36.

Illustration: collected BDT 3,000, succeeded refunds BDT 800, pending commitments BDT 500 -> remaining BDT 1,700. A new
BDT 1,800 refund cannot be committed. A BDT 1,000 request is within the monetary cap but must still satisfy item/policy
eligibility and permission checks.

### 10.2 Discount allocation and rounding (CR-005; OI-013)

Allocate order-level discount D proportionally across eligible merchandise lines based on their pre-allocation eligible
merchandise value V_i:

`D_i = D × V_i / Σ V_j`

Use exact integer minor units or exact decimals for BDT; round percentages half up to the nearest minor unit before
allocation. Allocate the fractional residual using largest remainder, with stable order-item identifier as tie-breaker.
Allocated amounts must sum exactly to the original discount. Partial quantity refunds use deterministic per-unit
allocated purchase values, never the current catalog price. The source does not specify a separate tie-breaker for
unit-level distribution; it must be resolved consistently in the relevant design before implementation without changing
total eligible original net value. If no eligible merchandise exists, do not apply an ineligible discount. Source §4.48.

### 10.3 Original worked example

| Item | Original price | Discount | Net paid |
| ------- | -------------- | -------- | -------- |
| Panjabi | ৳1,800 | ৳180 | ৳1,620 |
| T-shirt | ৳1,200 | ৳120 | ৳1,080 |
| Total | ৳3,000 | ৳300 | ৳2,700 |

Original delivery charge BDT 70; total collected BDT 2,770. Returning only the Panjabi yields BDT 1,620 merchandise
refund before any applicable shipping refund. Eligible full-order brand-caused return: BDT 2,700 merchandise + BDT 70
original shipping = BDT 2,770, before separate return-transport arrangements. The latter total is derived directly from
the approved example and policy, not actual financial evidence.

### 10.4 Approved monetary policy table (Phase 04)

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
guarantee. Original delivery charge refund, return transport cost and consumer-rights remedies are separate concepts. Do
not assume that all partial returns refund shipping or that all preference returns follow a single mandatory full-order
shipping rule beyond the stated policy. Outstanding exceptional cost/tax treatments require review. Exact return/coupon
feature release applicability follows Phase 07.

<a id="section-11-administration-business-governance"></a>

## 11. Administration & Business Governance

### 11.1 Original rule register and effective interpretation

| ID | Original approved statement (Phase 02) | Effective interpretation (consolidated) | Release |
| --- | --- | --- | --- |
| BR-041 | Administrative operations require authorized access. | Administrative actions require authorization, resource and state checks; public privileged access requires applicable MFA. | MVP |
| BR-042 | Staff access is restricted according to assigned responsibilities. | Use predefined responsibilities and deny-by-default resource/action grants; no unrestricted self-escalation or automatic finance access. | MVP |
| BR-043 | Critical business operations must maintain audit records. | Critical operations require actor, timestamp and relevant reason/history; audit sensitive role and financial actions. | MVP |
| BR-044 | Financial records cannot be silently overwritten. | Preserve original financial facts and adjustment history; reconcile instead of silently overwriting. | MVP |
| BR-045 | Customer information may only be accessed for authorized business purposes. | Access personal information only for authorized business purposes; apply minimization and governed anonymization. | MVP |

### 11.2 Approval and accountability principles (CR-007)

Business responsibilities are described in the BRD. MVP uses predefined roles, with deny-by-default permissions and
resource-specific guards. Check account/session state, resource ownership, assigned permission, business state and
action-specific conditions; privileged staff access must satisfy applicable MFA. Role management may not allow
unrestricted self-escalation; privileged assignment requires owner-authorized approval. System Administration does not
automatically confer finance or general business access. Staff overrides cannot bypass invariants. Revoked staff
permissions must block subsequent unauthorized requests even during an existing session. Critical inventory, order,
financial and role operations preserve audit history with actor, timestamp and reason where applicable. Financial
adjustments preserve original recorded facts. Authorized admins manage supported business/system settings only, not
arbitrary policy editing. See §§4.43–4.44, SAD-021–025, FR-082–089, FR-099. Full AUTH-001–010 and resource-action matrix
belong to Document 08.

<a id="section-12-financial-recognition-reporting"></a>

## 12. Financial Recognition & Reporting

### 12.1 Event-based recognition (CR-008; OI-015)

The following source table from §4.50 is the approved operational recognition baseline. The BRD owns the business KPI
inventory; the SRS/design owns exact report contracts and verification.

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
is not automatically reversed; appropriate loss/write-off treatment requires definition. Preserve cost snapshots and use
eligible sellable stock restoration for COGS reversal. Equal-value exchange does not duplicate full-price revenue.
Placed order value, verified collections and settlement are distinct metrics. Advanced reports remain enhancement scope;
mandatory financial and audit records remain in MVP. This is not a statutory accounting system.

<a id="section-13-privacy-retention-demo-safety"></a>

## 13. Privacy, Retention & Demo Safety

### 13.1 Approved technical retention baseline (OI-008)

Phase 04 table retained below. The source describes this as preliminary technical retention for the portfolio
environment, not a verified legal schedule.

| Data category | Proposed retention |
| --------------------------------------- | -------------------------------------------------------------------------- |
| Expired guest carts | 30 days after inactivity |
| Expired account-recovery credentials | Invalidated at expiry; remove unnecessary secret data |
| Operational application logs | 30 days |
| Security and business audit records | 180 days minimum in the demo |
| Return evidence files | 90 days after case closure, unless required for unresolved issues |
| Historical orders and financial records | Retained for demonstration lifecycle |
| Backup snapshots | Rolling 7 daily and 4 weekly copies, subject to infrastructure feasibility |

Phase 05 §5.48 adds daily encrypted off-host backups, rolling 7 daily + 4 weekly copies, recoverable object-storage
copies/versioning, 24-hour RPO and 4-hour RTO targets, and restoration verification before release and periodically.
Backup retention is subject to infrastructure feasibility. Actual deletion, restoration, encryption and monitoring
procedures are owned by Security Design and Operations Guide. A target is not an achieved service level. Restoring a
database does not reverse external payments; reconcile external outcomes after restore.

### 13.2 Personal information and demo restrictions

Access customer data only for authorized business purposes; minimize unnecessary secrets and personal information.
Governed anonymization may remove or replace identity fields while preserving required transaction identifiers,
quantities and financial facts. Ordinary profile edits must not mutate historical orders. Synthetic customers and
business data only; do not expose real customer data. Real payment and live courier dispatch disabled for public
portfolio release; staff access restricted. Published privacy, delivery, return, contact and terms information remains
mandatory (FR-094). Commercial deployment requires separate review of consumer rights, digital commerce rules, taxation,
payment agreements and data protection/retention obligations. No current statutory claim or real provider capability has
been independently validated in this consolidation. See §§2.25, 4.51, 5.55, 7.52.

<a id="section-14-business-invariants-register"></a>

## 14. Business Invariants Register

These are the 30 original Phase 04 statements, preserved verbatim. The effective policies in earlier sections specify
business eligibility; invariants constrain every valid committed state. The SDD, schema, APIs, authorization and test
specifications must enforce the applicable invariants. No test is claimed to have executed.

### 14.1 Inventory (INV-001–008)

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

### 14.2 Orders (INV-009–016)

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

### 14.3 Financial (INV-017–022)

| ID | Invariant |
| ------- | ----------------------------------------------------------------------------------------- |
| INV-017 | Genuine financial transactions must have unique accountable references. |
| INV-018 | Repeated provider notifications cannot create duplicate transactions. |
| INV-019 | Total successful and committed pending refunds cannot exceed verified refundable funds. |
| INV-020 | Money amounts must use exact monetary representations. |
| INV-021 | Financial corrections must preserve original recorded facts and their adjustment history. |
| INV-022 | Merchant settlement cannot be inferred from shipment delivery alone. |

### 14.4 After-sales, authorization, audit and atomic consistency (INV-023–030)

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

<a id="section-15-business-configuration-register"></a>

## 15. Business Configuration Register

The following values summarize the approved policies; the detailed sections above retain their conditions. A business
default is not automatically an admin-editable setting. Authorized configuration surfaces, permissible ranges and
validation contracts must follow FR-049/089 and the relevant design; unspecified limits remain outstanding.

| Setting / constraint | Baseline | Classification | Authority / reference |
| --- | --- | --- | --- |
| Serviceable delivery coverage | Bangladesh serviceable areas | Business configuration | §6; FR-049 |
| Inside Dhaka charge | BDT 70 | Configurable default | §6; §§2.25, 3.17 |
| Outside Dhaka charge | BDT 130 | Configurable default | §6; §§2.25, 3.17 |
| Inside Dhaka delivery target | 1–3 working days | Configurable business target | §6 |
| Outside Dhaka delivery target | 3–5 working days | Configurable business target | §6 |
| Standard return window | 7 elapsed days | Policy default; config subject to design | §9; §4.38 |
| Refund initiation target | 3 working days from approval | Policy target | §10; §2.25 |
| Online initiation | 15 minutes | Approved timing policy | §5; §4.45 |
| Unresolved payment reconciliation | Every 5 minutes | Operating interval; provider validation pending | §5; §4.45 |
| Escalation | 60 minutes unresolved | Timing policy; not stock release | §5; §4.45 |
| COD pending verification expiry | 24 elapsed hours | Approved timing policy | §5; §4.46 |
| Maximum coupons per order | 1 when enabled | Enhancement constraint | §8; BR-035/RD-008 |
| Low-stock threshold | Configurable; no numerical default specified | Enhancement | FR-081 |
| Currency / precision | BDT, two decimals | Fixed release constraint | §10; BR-024 |
| Business timezone | Asia/Dhaka | Release baseline | §12; RD-013 |
| Primary outbound shipments | 1 per order | MVP constraint | §6; RD-005 |
| Warehouse count | 1 | MVP business assumption | BD-009 |
| Data retention and backup periods | See §13 | Technical demo policy | OI-008; §5.48 |
| Real payment / live dispatch | Disabled | Portfolio release safety constraint | §13; §7.52 |

<a id="section-16-rule-traceability-reconciliation"></a>

## 16. Rule Traceability & Reconciliation

### 16.1 Original rule-to-requirement mapping

The original Phase 03 mapping is reproduced unchanged. Grouped identifiers and shorthand follow the source; later
refinements are captured in §16.2. Mapping does not imply every referenced requirement is mandatory. The comprehensive
RTM (Document 20) owns downstream coverage and verification evidence.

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

### 16.2 Approved amendment mapping and effective policy

The original change identifiers and affected requirement sets are preserved. The final column is a derived
cross-reference for this document, not a revised CR scope.

| Amendment | Original affected requirements | Effective reconciliation / related rules |
| --- | --- | --- |
| CR-001 — Payment reconciliation behavior | FR-033–037, FR-044 | §5.3; BR-012/013/025/026/029; INV-005/006/013/017/018 |
| CR-002 — COD reservation expiry | FR-043, 078 | §5.4; BR-012/013/027; INV-005/006 |
| CR-003 — Packed-order exception | FR-045, 046 | §7; BR-013/021/022/023; INV-014/015 |
| CR-004 — Exchange allocation | FR-057, 060–063 | §9; BR-036–040; INV-008/023/024/025 |
| CR-005 — Financial allocation and rounding | FR-026, 027, 039, DR-010 | §10; BR-019/028/030/034; INV-012/019/020/021 |
| CR-006 — Guest cart merging | FR-021, 022 | §4.3; BR-010/011; INV-001–004 |
| CR-007 — Authorization refinements | FR-084, 085 | §11; BR-041–045; INV-026–029 |
| CR-008 — Reporting definitions | FR-095–097, DR-015 | §12; BR-019/020/029/044; INV-021/022 |

Source §4.58; SRS v1.0 is historical, and standalone SRS v1.1 must formally incorporate the eight approved amendments.
Do not silently rewrite the original baseline or change MoSCoW priorities.

### 16.3 Related approved decision references

| Source decision | Relevant policy |
| --- | --- |
| BD-008–010, BD-015 | Owned, single-warehouse SKU-level inventory; placement reservation (§3) |
| BD-011–014, BD-016–017 | Checkout, payment, fulfillment, independent statuses and after-sales (§§4–10) |
| BD-018–022 | Role responsibilities, configurable policies, BDT, synthetic data and sandbox/mock (§§11–15) |
| RD-003–011 | Guest contacts/access, shipment count, returns/exchange, coupon limit, snapshots, states and audit (§§3–11) |
| RD-013, RD-019–020 | Timezone, MFA and demo integrations (§§11–13) |
| SAD-001–010 | Independent lifecycles, attempts, exceptions, timing and handover (§§3–7) |
| SAD-011–018 | Packed cancellation, return inspection, replacement allocation, refund commitments and snapshots (§§7–10) |
| SAD-019–025 | Cart merging, guest access, authorization, reporting, notifications and accountability (§§4, 11, 12) |
| Phase 05 §§5.17, 5.31, 5.34–5.36, 5.48 | Cost method, guest access, provider boundaries and recovery (§§3–6, 10, 13) |
| Phase 07 PD-009/010/014/015/019 and §7.52 | Requirements-based release gate, deferred capabilities, continuous testing, readiness and change control |

The complete BD/RD/SAD/PD registers are maintained in their designated decision artifacts, not duplicated here.

### 16.4 Gap register and implementation prerequisites

| Issue | Status / action | Resolve before |
| --- | --- | --- |
| Publication of zero-stock product | Resolved: valid variant and complete information permit publication; purchase remains unavailable | Catalog implementation |
| OI-005–007, OI-013–015 | Approved logical resolutions included in §§4–12; preserve corresponding CRs | Relevant feature contracts |
| Coupon release scope | Resolved: enabled only in enhancement; original constraint preserved | Enhancement planning |
| Delivery-zone boundaries and serviceability data | Outstanding; owner-approved dataset/classification needed | Shipping configuration/checkout |
| Working-day calendar | Outstanding; define applicable calendar and calculation | Delivery/refund target calculation |
| Supported setting ranges and edit permissions | Partial; baseline values recorded, detailed contract pending | Settings implementation |
| Per-unit remainder allocation details | Source mandates deterministic per-unit original net values; unit-level residual rule requires design clarification | Partial quantity refund implementation |
| Exceptional shipping refund and transport treatment | Preserve explicit approved cases; other cases and legal remedies require review | Relevant after-sales feature or commercial release |
| OI-008 data retention | Demo policy and backup design established; deletion procedures and legal obligations pending | Security/operations design; commercial launch |
| OI-002 provider capabilities | Mock and sandbox selected; access and validation not demonstrated | External integration spike |
| OI-003 live courier | Mock/manual selected; live deferred | Commercial integration only |
| OI-012 commercial tax/legal compliance | Outstanding; no claim of legal readiness | Before any real commercial launch |
| Reporting details beyond recognition model | BRD KPI inventory retained; exact status/period rules for further metrics and loss treatment need specification | Applicable reporting enhancement |

No unresolved item is silently decided in this document. This is a specification baseline, not verification of
implementation. The owner must approve changes affecting business semantics and scope.

<a id="section-17-business-domain-glossary"></a>

## 17. Business Domain Glossary

### 17.1 Original glossary (19 terms)

The following original Phase 02 definitions are preserved verbatim.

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

### 17.2 Supplementary terminology (derived from approved later phases)

| Term | Meaning / business interpretation | Reference |
| --- | --- | --- |
| Sellable on-hand | Physical stock accepted for sale, excluding non-sellable dispositions | §3; INV-001 |
| Reserved stock | Sellable stock allocated to active order or exchange reservations | §3; INV-002–005 |
| Available stock | Sellable on-hand less reserved stock | INV-004 |
| Stock movement | Accountable record of a committed inventory quantity change | INV-007 |
| Inventory disposition | Recorded non-sellable, quarantine or inspection-pending merchandise condition | §5.17 |
| Physical handover | Transfer of allocated merchandise to courier; consumes reserved/on-hand quantities | SAD-010 |
| RTO | Return-to-origin following delivery exception, subject to inspection | §4.47 |
| Payment attempt | Individually accountable attempt to pay an order | FR-033; SAD-002 |
| Verified transaction | Independently validated financial outcome with matching accountable references | §5.34 |
| Financial exception | Genuine or unresolved payment requiring reconciliation rather than normal fulfillment | SAD-003; §4.45 |
| Refund obligation | Approved accountable commitment to return eligible funds | INV-019/025 |
| Pending refund | Committed refund not yet completed or safely released | §4.41 |
| Refundable funds | Verified collected funds less succeeded refunds and committed pending refunds | INV-019 |
| Purchase-time snapshot | Preserved original product, price, cost and address facts | SAD-018 |
| Idempotency | Repetition of the same operation does not cause duplicate business effects | FR-030; SAD-019 |
| Recognition event | Verified business event determining reporting recognition | §4.50 |
| Equal-value exchange | Eligible same-product replacement variant without price difference | RD-007; SAD-014 |
| Governed anonymization | Authorized removal/replacement of unnecessary identity data without destroying required transaction facts | §4.51 |
| Minor unit | One hundredth of BDT used in exact monetary calculation | §4.48 |

<a id="section-18-change-governance-approval"></a>

## 18. Change Governance & Approval

The project owner approves changes to business rules, defaults, eligibility, financial behavior or scope. Identify
affected BR/INV/BREQ/FR/NFR/DR, use cases, state transitions, authorization, configuration, public policy, API, schema
and tests. Record rationale, impact, priority, approval and effective version in the change/decision register; update
only authoritative artifacts and synchronize dependent contracts. Use Git history rather than duplicate change logs. A
policy setting change within a supported configuration range must still follow authorization and audit requirements;
introducing a new policy meaning requires change review. Technical refinements that do not alter business semantics
belong to engineering artifacts.

| Approval item | Status |
| --- | --- |
| Original Phase 02 rules and business policies | Approved historical baseline |
| Subsequent applicable Phase 03–07 refinements | Approved phase baseline; validation outstanding where stated |
| Document 03 blueprint | Owner-approved |
| SHAAJ-BRP-001 v1.0 standalone file | Approved |
| Implementation / tests | Not executed by this document |

Maintain this document when approved business semantics change. Do not duplicate physical schema, code-level validation,
API payloads, detailed permissions or executable tests in it. On approval, it becomes the authoritative consolidated
rule, policy, invariant, configuration-default and domain-glossary reference for SHAAJ.

<a id="section-appendix-a-original-source-traceability"></a>

## Appendix A — Original Source Traceability

| Original conversation section | Content / destination |
| --- | --- |
| 2.12, 2.20–2.23 | §§2–4, 6, 9; inventory and business operation concepts |
| 2.24 | Original BR-001–045, §§2–5, 8–9, 11 |
| 2.25 | Original delivery/payment/return tables and compliance; §§5–7, 9–10, 13, 15 |
| 2.31 | Exact glossary, §17.1 |
| 3.11–3.22 | Applicable functional refinements, §§2–12 |
| 3.35–3.39 | Data/acceptance context and original BR mapping, §16.1 |
| 3.45 | Requirements decision references, §16.3 |
| 4.33–4.38 | Snapshots and decision tables, §§2, 4, 5, 7, 9 |
| 4.39–4.42 | Exact INV-001–030, §14 |
| 4.43–4.44 | Authorization principles, §11; full matrix in Document 08 |
| 4.45–4.51 | Policy resolutions, §§4–13, 15–16 |
| 4.52, 4.58 | Gap and amendment mappings, §16 |
| 5.17–5.18 | Inventory costing and constraints, §3 |
| 5.31–5.36 | Guest access, verification, integration safety and refunds, §§4–6, 10–11 |
| 5.48, 5.55 | Recovery and open issues, §§13, 16 |
| 7.8–7.9, 7.52, 7.55 | Release and scope guardrails, §§1, 8, 13, 16, 18 |

Original business requirements, business processes and KPI inventory remain in the BRD. Business and project
decision/risk registers remain in Document 19. Detailed use-case sequences, state machines, authorization matrices, API
and physical database design, and executable verification belong to their approved dedicated artifacts. The source
transcript is historical evidence; the rejected earlier consolidated documentation package is not an authoritative
input.
