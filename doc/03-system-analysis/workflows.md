# SHAAJ — Workflows and State Machines

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-WFS-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 04 — System Analysis |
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

This approval establishes the specification. Feature-specific pending decisions and implementation
evidence retain their stated status.

## Table of Contents

- [1. State and Event Conventions](#1-state-and-event-conventions)
  - [1.1 Independent state domains](#11-independent-state-domains)
  - [1.2 Time, diagrams and transition tables](#12-time-diagrams-and-transition-tables)
- [2. Workflow Index](#2-workflow-index)
- [3. Identity and Shopping](#3-identity-and-shopping)
  - [3.1 Identity and protected access](#31-identity-and-protected-access)
  - [3.2 Catalog discovery and publication](#32-catalog-discovery-and-publication)
  - [3.3 Cart and guest merge](#33-cart-and-guest-merge)
  - [3.4 Order access and tracking](#34-order-access-and-tracking)
  - [3.5 Optional customer capabilities](#35-optional-customer-capabilities)
  - [3.6 Staff access and support](#36-staff-access-and-support)
  - [3.7 Policies and optional marketing/reporting](#37-policies-and-optional-marketingreporting)
- [4. Checkout and Inventory](#4-checkout-and-inventory)
  - [4.1 Atomic order placement](#41-atomic-order-placement)
  - [4.2 Reservation lifecycle](#42-reservation-lifecycle)
  - [4.3 Stock effects](#43-stock-effects)
  - [4.4 Receiving, adjustment and disposition](#44-receiving-adjustment-and-disposition)
- [5. Payment and Fulfillment](#5-payment-and-fulfillment)
  - [5.1 Order lifecycle](#51-order-lifecycle)
  - [5.2 Payment position](#52-payment-position)
  - [5.3 Payment attempts](#53-payment-attempts)
  - [5.4 Online initiation and reconciliation](#54-online-initiation-and-reconciliation)
  - [5.5 COD verification and expiry](#55-cod-verification-and-expiry)
  - [5.6 Shipment lifecycle](#56-shipment-lifecycle)
  - [5.7 Shipment-type effects](#57-shipment-type-effects)
  - [5.8 Booking and unknown outcomes](#58-booking-and-unknown-outcomes)
  - [5.9 Tracking-event ordering](#59-tracking-event-ordering)
  - [5.10 Failed delivery and return to origin](#510-failed-delivery-and-return-to-origin)
  - [5.11 Cancellation and expiry coordination](#511-cancellation-and-expiry-coordination)
- [6. After-Sales and Finance](#6-after-sales-and-finance)
  - [6.1 Returns and inspection](#61-returns-and-inspection)
  - [6.2 Exchanges and replacement](#62-exchanges-and-replacement)
  - [6.3 Refund commitments and execution](#63-refund-commitments-and-execution)
  - [6.4 Collections, settlement and recognition](#64-collections-settlement-and-recognition)
- [7. Cross-Domain Recovery](#7-cross-domain-recovery)
  - [7.1 Atomic consistency boundaries](#71-atomic-consistency-boundaries)
  - [7.2 Background jobs](#72-background-jobs)
  - [7.3 Worker execution](#73-worker-execution)
  - [7.4 Business events](#74-business-events)
  - [7.5 Reconciliation and compensation](#75-reconciliation-and-compensation)
  - [7.6 Races and combined-state scenarios](#76-races-and-combined-state-scenarios)
- [8. Open Transitions and Verification](#8-open-transitions-and-verification)
- [References](#references)

## 1. State and Event Conventions

A state describes a domain object's current logical condition; an event records an accountable occurrence; a payment
position summarizes financial evidence; a UI label is a contextual projection. These are not interchangeable. State
names here do not mandate stored enum values. A transition has a current state, trigger, guard (including
authorization), effect and resulting state. Never accept a transition just because a client sends a desired status.

| Rule of interpretation | Application |
| --- | --- |
| Authorized trigger | Current resource/action permission, ownership, session/account status, MFA where applicable, and domain guards must pass. External events require trustworthy evidence and correct correlation. Authorization owns detailed grants. |
| Guard recheck | Revalidate the current committed state and affected balances at the point of mutation; a UI button or earlier read is not authorization. |
| Local consistency | Related local records, history, movement, commitment and required event must commit atomically where the specification defines an atomic operation. |
| Idempotency | Identical operation identity and compatible payload return the recorded outcome without duplicate effect; conflicting payload is rejected. Genuine separate financial events are not duplicates. |
| Invalid transition | Reject forbidden or stale mutation, preserve current committed state; retain relevant verified evidence and audit/exception record, without inventing a successful transition. |
| Unknown external outcome | Persist/reconcile by accountable reference, retain obligations and allocations where required; do not infer failure from timeout or retry blindly. |
| Notification | A post-commit notification failure does not invalidate the business operation. |
| Time | Use elapsed deadlines as defined in BRP; reporting periods use Asia/Dhaka; working-day calendar is not yet fully defined. |

### 1.1 Independent state domains

| Domain | Subject / independence |
| --- | --- |
| Order State | Purchase and fulfillment; not a financial or after-sales status. |
| Payment State | Overall verified collection/refund position. |
| Payment Attempt State | Individual provider interaction, not the overall payment position. |
| Reservation State | Specific inventory allocation; not the physical shipment. |
| Shipment State | Physical movement of merchandise for a specified shipment type. |
| Return Request State | Eligibility, review, receipt, inspection and after-sales resolution. |
| Refund State | Individual reimbursement execution, not the order state or underlying obligation. |
| Settlement State | Merchant receipt and reconciliation of funds; not inferred from delivery/collection. |

Exchange, refund obligation, reconciliation case, catalog lifecycle and background job lifecycle are supporting
concepts, not extra canonical domains. Use the specified logical state names; storage, locking and API contracts
remain separate design deliverables.

### 1.2 Time, diagrams and transition tables

The transition tables define the event, guard and resulting effect. Diagrams visualize the corresponding paths; they
omit unresolved edges explicitly identified in the text. Initial and terminal conditions follow each domain's state
definitions. Independent payment positions preserve underlying financial facts.

Online initiation uses its 15-minute window; unknown outcomes retain their required allocation while reconciliation
continues, with the planned five-minute interval and 60-minute escalation. Pending COD confirmation expires after 24
elapsed hours; confirmed allocation persists. Business Rules defines the return window and working-day targets. The
working-day calendar and provider-specific behavior require their implementation decisions.

## 2. Workflow Index

WF-01–21 identify the workflow catalog in this specification. UC suffixes below refer to UC-001–032. Priorities are
the union of associated requirements, not a new priority assignment. The grouping is not a commitment to separate
services. The direct UC mapping is owned by UCS; FR-055 is cross-cutting.

| Workflow | Title | UC suffixes | Coverage and exceptions | Specification section | Scope |
| --- | --- | --- | --- | --- | --- |
| WF-01 | Customer identity and protected access | 001,002,003 | Register/verify, authenticate/recover, edit profile/address; guest checkout does not require account. Expired credential, invalid session, ownership and optional saved addresses. | [3.1 Identity and protected access](#31-identity-and-protected-access) | M/S |
| WF-02 | Discovery and product eligibility | 004,005 | Published catalog, search/filter, variant selection and current availability. Zero-stock published is visible, not purchasable. | [3.2 Catalog discovery and publication](#32-catalog-discovery-and-publication) | M |
| WF-03 | Cart and guest merge | 006 | Add/update/remove, revalidate current price and eligibility, idempotent merge sum/cap/notify; no reservation; preserve originals on merge failure. | [3.3 Cart and guest merge](#33-cart-and-guest-merge) | M |
| WF-04 | Checkout and atomic placement | 007 | Validate contact/address/quote/availability, optional coupon; claim identified submission, reserve all lines, commit snapshots/order/history/outbox; payment after commit. | [4.1 Atomic order placement](#41-atomic-order-placement) | M/S |
| WF-05 | Online payment and recovery | 008,021,024 | Attempt creation, provider operation, trusted verification, duplicate vs genuine second payment, mismatch, expiry/unknown/late recovery/refund. | [5.4 Online initiation and reconciliation](#54-online-initiation-and-reconciliation) | M |
| WF-06 | COD verification and expiry | 009,021 | Pending allocation, verification success or rejection, 24 elapsed-hour expiry; confirmation does not collect cash. | [5.5 COD verification and expiry](#55-cod-verification-and-expiry) | M |
| WF-07 | Order access, receipt and tracking | 010,015 | Verified own-order or guest-specific access, status history/receipt and published policies; no inference between states. | [3.4 Order access and tracking](#34-order-access-and-tracking) | M |
| WF-08 | Eligible cancellation | 011,021,022,023,027 | Normal pre-pack, manager-only packed exception, no physical handover, payment/booking reconciliation, release once, refund obligation. | [5.11 Cancellation and expiry coordination](#511-cancellation-and-expiry-coordination) | M |
| WF-09 | Optional customer features | 013,014 | Wishlist and verified-purchase review including moderation; no inventory side effects. | [3.5 Optional customer capabilities](#35-optional-customer-capabilities) | C |
| WF-10 | Staff access and administration | 016,028,031,032 | Current role/ownership/state guards, MFA, separate privileged approval; support access, configuration and audit. | [3.6 Staff access and support](#36-staff-access-and-support) | M/S |
| WF-11 | Catalog lifecycle | 017,018 | Draft, validate, publish/unpublish/archive; valid variants independent of stock, preserve references. | [3.2 Catalog discovery and publication](#32-catalog-discovery-and-publication) | M |
| WF-12 | Inventory receiving and adjustment | 019,020 | Identified receipt, movement and cost; adjustment cannot violate allocations; optional low-stock thresholds. | [4.4 Receiving, adjustment and disposition](#44-receiving-adjustment-and-disposition) | M/S |
| WF-13 | Fulfillment preparation | 021,022 | Eligible confirmed order, start processing, verify packed items; allocation retained. | [5.1 Order lifecycle](#51-order-lifecycle) | M |
| WF-14 | Booking, handover and tracking | 023,010 | One active outbound, unknown booking lookup, actual handover consumes allocation once, verified tracking and monotonic history. | [5.8 Booking and unknown outcomes](#58-booking-and-unknown-outcomes) | M |
| WF-15 | Delivery failure and RTO | 023,026,027 | Verified failed delivery, reattempt or returning, physical receipt and inspection, reconcile immediate obligations before order closure. | [5.10 Failed delivery and return to origin](#510-failed-delivery-and-return-to-origin) | M |
| WF-16 | Collections and merchant settlement | 024,030 | Record verified collection, import/record settlement, match allocations, mismatch reconciliation, independent delivery/closure. | [6.4 Collections, settlement and recognition](#64-collections-settlement-and-recognition) | M + S/C |
| WF-17 | Return request and review | 012,025 | Verified delivered items, seven elapsed days, remaining eligibility, exception review, conditional approval/rejection. | [6.1 Returns and inspection](#61-returns-and-inspection) | M |
| WF-18 | Inspection and exchange | 026,023,025 | Receive/inspect, record disposition, sellable restock separately; after inspection reserve eligible same-product equal-value replacement, dispatch once or alternate/refund. | [6.2 Exchanges and replacement](#62-exchanges-and-replacement) | M |
| WF-19 | Refund obligation and execution | 027,024 | Commit capped amount, approved obligation + job, provider/manual evidence outside local transaction, verify or reconcile, safe retry. | [6.3 Refund commitments and execution](#63-refund-commitments-and-execution) | M |
| WF-20 | Policy content, marketing and reporting | 029,030,015 | Publish mandatory policies independently of optional campaign/CMS, coupon validity/usage if enabled; recognize delivered sales, adjustments, collection and settlement separately. | [3.7 Policies and optional marketing/reporting](#37-policies-and-optional-marketingreporting) | M/S/C |
| WF-21 | Notifications, durable recovery and audit | 001,002,007,008,009,010,011,012,021,022,023,024,025,026,027,032 | Significant events and identity messages; post-commit notification, durable scheduling, deduplicated jobs, reconciliation, manual escalation; no rollback of valid purchase on notification failure. | [7.2 Background jobs](#72-background-jobs) | M |

**Release rule:** Preserve 86 M, 11 S and 3 C FRs. FR-006, 026, 081, 087, 090–093 and 095–097 are Should; FR-016, 098
and 100 are Could. FR-094 policy display and authorized policy management remain mandatory. Optional paths apply only
when included in the approved release. FR-055 covers significant order and shipment changes, with identity messages
governed by their own identity requirements. The early COD demonstration is not the full MVP. Mock payment and Pathao
sandbox and mock/manual courier are the demonstration integrations; SSLCOMMERZ sandbox is the selected external
demonstration candidate pending validation.

## 3. Identity and Shopping

### 3.1 Identity and protected access

UC-001–003; FR-001–008; INV-026/027; EX-020. A guest may browse and purchase without registration. Registration and
verification follow identity requirements; invalid/expired credentials do not establish verified identity.
Authenticate or recover access only through the applicable credentials; create/refresh or revoke session as specified
in security design. Before viewing/editing a protected profile or address, validate ownership and current
authorization. Multiple saved addresses are conditional on FR-006. Guest order access requires resource-specific
verified authorization, never merely an order number. Guest-to-account cart merge invokes Section 3.3 once after
successful authentication. Historical delivery snapshots are not modified by profile edits. Failure leaves protected
resources unchanged; account recovery and messages have their own retry path. Staff
identity is separate (Section 3.6).

```mermaid
flowchart TD
    A[Guest or customer action] --> B{Protected resource?}
    B -->|No| C[Browse or guest checkout]
    B -->|Yes| D{Valid authorized session or guest order access?}
    D -->|No| E[Authenticate verify or deny]
    D -->|Yes| F{Ownership and operation guards pass?}
    F -->|No| G[Deny without protected disclosure]
    F -->|Yes| H[Perform permitted action]
```

### 3.2 Catalog discovery and publication

UC-004/005/017/018; FR-009–015, 065–073; BR-001–007. A shopper receives only eligible published catalog data,
including current variant availability and applicable size information. A valid zero-stock product may remain
published; it cannot be purchased until eligible stock exists. Catalog staff create/edit draft information,
categories, collections and valid unique SKU variants; validate required data and price before publication. Unpublish
or archive using authorized catalog operations; never destroy referenced historical purchases. Historical snapshots do
not track live catalog changes. Category classification and collection membership remain distinct. Revalidate
publication and availability at checkout, even if a previously viewed product was eligible.

```mermaid
flowchart TD
    A[Authorized catalog edit] --> B{Required data and valid variants complete?}
    B -->|No| C[Keep unpublished and report validation]
    B -->|Yes| D[Publish product]
    D --> E[Public catalog and variant details]
    E --> F{Selected variant purchasable and available?}
    F -->|Yes| G[Allow cart selection]
    F -->|No| H[Show unavailable]
    D --> I[Authorized unpublish or archive]
    I --> J[Preserve historical references]
```

### 3.3 Cart and guest merge

UC-006/002; FR-017–022; BR-010/011; CR-006; EX-021; SA-TC-014. Add, edit or remove eligible variants in a cart; show
current price and quantity conflicts. Cart contents represent intent, not a stock allocation. On login, identify the
guest merge operation, load both carts, retain eligible account-only items, include eligible guest-only items and sum
quantities for shared variants; revalidate publication and current price, cap to current availability, notify
removed/repriced/capped items. An already completed merge returns its recorded result without adding guest quantities
again. A failed merge preserves carts for retry. A later checkout still revalidates everything; no
availability guarantee is created.

```mermaid
flowchart TD
    A[Successful login with guest cart] --> B{Merge already committed?}
    B -->|Yes| C[Return prior result]
    B -->|No| D[Combine intended quantities by SKU]
    D --> E[Revalidate eligibility price and stock]
    E --> F[Cap quantities and record notices]
    F --> G{Commit merged cart succeeds?}
    G -->|No| H[Preserve carts for retry]
    G -->|Yes| I[Show merged cart and notices]
```

### 3.4 Order access and tracking

UC-010/015; FR-040/041/047/053/094. Verify own-account access or guest-specific authorization; retrieve historical
order snapshots and receipt, order status and tracking for the authorized order only. Show separate order, payment,
shipment and after-sales status facts as applicable. A guessed order ID must not reveal protected data. If the courier
view is unavailable, show recorded progress and a recoverable failure, not an invented delivery state. Public policy
information is accessible independently of authentication and optional CMS. A read does not trigger
fulfillment or alter financial state.

### 3.5 Optional customer capabilities

UC-013/014; FR-016/100 (C). If included in a later approved release, an authenticated shopper can manage a wishlist
without allocating inventory. Review submission checks verified purchase and applicable moderation; invalid
eligibility denies submission. Moderation state semantics and review policy details must be resolved before the
optional feature is built. No inventory, order or payment mutation follows a wishlist or review action.

### 3.6 Staff access and support

UC-016/028/031/032; FR-082–089/099; CR-007; INV-028/029; EX-019; SA-TC-015/018. Authenticate staff with applicable
MFA, verify active account and current permissions for each resource action, check operation guards, then commit
authorized action and audit where required. Support views only permitted customer/order fields; support notes are S.
Role assignment must not permit self-escalation; privileged assignment requires distinct owner-authorized approval.
Revocation denies later requests even if a session remains active. Settings changes validate allowed business settings
and do not rewrite historic purchase snapshots. Audit viewing is itself protected; do not expose secrets.
Authorization owns role/action grants; Security Design owns authentication mechanics. Denial and invalid state must
not change protected business records.

### 3.7 Policies and optional marketing/reporting

UC-029/030/015; FR-090–098; BR-031–035; CR-005/008. Authorized policy content is reviewed/updated/published through
the mandatory policy capability; public users see published policy information. Campaigns, coupons, banners and
dynamic merchandising are S. When enabled, validate eligibility, dates, usage limits and a single coupon per order;
calculate discount with exact arithmetic and revalidate at order placement. Claim applicable coupon usage atomically
with successful placement. Do not retroactively reprice retained items following a return. Optional reports read
authoritative event facts (Section 6.4); CSV export is C and permitted data only. Disabling enhancements must not
disable required policy information, payment/refund/settlement records or audit. Exact policy publication version
representation remains for design.

## 4. Checkout and Inventory

### 4.1 Atomic order placement

WF-04; UC-007 and conditional UC-008/009; FR-007/023–030/077; BR-008–012/016–020; INV-001–016/030; CR-005;
EX-001–004/023; SA-TC-001–003.

1. Customer submits a non-empty cart with required contact and serviceable address; select shipping and payment method.
Present current item prices, discounts if enabled, shipping and payable total.
2. If prices change, show recalculated quote and require reconfirmation. Reject unavailable variants, insufficient
quantities or invalid address; report simultaneous conflicts where applicable.
3. Claim the identified submission. Same identity and same payload recover an already committed order; same identity
with changed payload is a conflict. A previously failed transaction does not create an orphan order or hold.
4. In the local placement transaction, revalidate current quote, availability and eligibility; reserve **all** required
SKUs, claim eligible coupon usage if enabled, persist order/items, immutable price/discount/cost/address snapshots,
payment obligation/initial method and history, and durable outbox event. The initial order state is Pending;
allocation is Active. If any item cannot be reserved, roll back the whole local operation.
5. After commit, return the committed order identity and initiate the selected branch. COD awaits verification
(Section 5.5);
online payment is a separate provider operation (Section 5.2–5.5). A missing response after commit is recovered by
operation identity, not fresh duplicate order placement. Notifications are recoverable independently (Section 7).

```mermaid
sequenceDiagram
    actor C as Customer
    participant S as SHAAJ application
    participant D as Local records
    participant P as Payment adapter
    C->>S: Confirm quote and identified submission
    S->>D: Begin local transaction and claim identity
    alt Same committed submission and payload
        D-->>S: Existing order reference
        S-->>C: Recover order and next action
    else Conflicting payload or invalid quote or stock
        D-->>S: Reject and rollback new effects
        S-->>C: Conflict or revised quote
    else Eligible new submission
        S->>D: Reserve all items and commit order snapshots and outbox
        D-->>S: Commit succeeds
        opt Online payment selected
            S->>P: Initiate outside transaction when eligible
            P-->>S: Result or unknown outcome
        end
        S-->>C: Order reference and branch status
    end
```

```mermaid
sequenceDiagram
    participant A as Checkout A
    participant B as Checkout B
    participant D as Transactional stock records
    Note over D: One available unit
    A->>D: Atomic eligibility and reservation
    B->>D: Competing reservation
    D-->>A: Example winning commit
    D-->>B: Insufficient stock after guarded recheck
    Note over A,B: Either may win; exactly one committed order for the unit
```

The second sequence is an illustrative ordering, not a lock algorithm. Database design owns locking, retries and exact
isolation. Financial allocation uses BRP exact BDT rules; a cart or quote does not reserve stock.

### 4.2 Reservation lifecycle

WF-04/08/12/14/18; UC-007/011/019–023/026; FR-028/037/074–081; BR-008–015; INV-001–008; EX-001/010/011/015/025.
`Available = SellableOnHand - Reserved` ; `0 <= Reserved <= SellableOnHand` . Active allocations reconcile with total
reserved stock. Non-sellable and uninspected merchandise is excluded. Inventory is tracked
per SKU, not product aggregate.

| State | Meaning / permitted creation |
| --- | --- |
| Active | Valid committed allocation at order placement or eligible post-inspection replacement allocation. |
| Consumed | Allocation used at actual applicable physical outbound handover. |
| Released | Eligible authorized release; no stock dispatch. |
| Expired | Safe expiry following applicable payment/COD eligibility and reconciliation. |

| Current | Trigger | Next | Guard / effects |
| --- | --- | --- | --- |
| No allocation | Atomic placement or approved replacement allocation | Active | All required eligible stock available; atomically increase reserved and record accountable movement. |
| Active | Actual applicable outbound handover | Consumed | Valid shipment and allocation, appropriate order/replacement state; decrease on-hand and reserved once. |
| Active | Eligible cancellation or authorized release | Released | No conflicting handover; payment/booking obligations safely handled; decrease reserved once, on-hand unchanged. |
| Active | Eligible reconciled expiry | Expired | Pending unconfirmed COD exceeded deadline or definitively safe online closure; confirmed valid allocations not subject to initial deadlines; decrease reserved once. |
| Consumed / Released / Expired | Replayed or conflicting event | No change | Return existing outcome or reject incompatible mutation; never reactivate. Eligible recovery creates a new accountable allocation. |

```mermaid
stateDiagram-v2
    [*] --> Active : valid atomic allocation
    Active --> Consumed : physical outbound handover
    Active --> Released : eligible release
    Active --> Expired : safe eligible expiry
    Consumed --> [*]
    Released --> [*]
    Expired --> [*]
```

### 4.3 Stock effects

| Event | Δ sellable on-hand | Δ reserved | Δ available |
| --- | ---: | ---: | ---: |
| Receive sellable stock | +q | 0 | +q |
| Add/change/merge cart | 0 | 0 | 0 |
| Reserve valid order/replacement | 0 | +q | −q |
| Eligible release or reconciled expiry | 0 | −q | +q |
| Pack/book shipment | 0 | 0 | 0 |
| Physical outbound handover (consume allocation) | −q | −q | 0 |
| Returned merchandise received, not inspected | 0 | 0 | 0 |
| Restore inspected sellable merchandise | +q | 0 | +q |
| Non-sellable returned merchandise | 0 | 0 | 0 |

These effects are not physical schema fields. Packing, booking, checkout quotation and cart operations do not consume
stock. Every committed inventory quantity change has an accountable movement; cost recognition follows approved moving
weighted-average costing and purchase-time snapshots. Exact arithmetic and movement types belong to Database Design.

### 4.4 Receiving, adjustment and disposition

Authorized inventory staff select SKU, positive quantity and applicable receipt cost, validate operation reference and
record receipt, balance, cost and movement together. Repeated receipt identity must not increment stock twice.
Adjustment requires reason and permitted authorization; reject if the resulting balance would fall below reserved
quantity. Optional low-stock threshold/alerts are S. A physical return receipt records inspection-pending disposition;
inspection records actual condition. Restore sellable stock once only for sellable inspected merchandise;
damaged/quarantined merchandise does not increase availability. Refund status is not the inspection result.

```mermaid
flowchart TD
    A[Authorized stock operation] --> B{Receipt or adjustment?}
    B -->|Receipt| C[Validate SKU quantity cost and operation identity]
    B -->|Adjustment| D[Validate reason and resulting reserved constraint]
    C --> E{Valid and not previously applied?}
    D --> E
    E -->|Yes| F[Atomic balance movement and applicable cost]
    E -->|No| G[Recover prior result or reject]
    F --> H[Expose current balance and history]
```

## 5. Payment and Fulfillment

### 5.1 Order lifecycle

WF-04/06/08/13–15; UC-007/009/011/021–023; FR-043–048/078–079; INV-009–016. Order is created Pending; terminal states
Cancelled and Closed cannot re-enter normal fulfillment. Eligible after-sales may proceed independently against a
delivered item of a Closed order. The transitions below specify 15 guarded order-state changes; guards/effects are
effective clarifications from CRs and dependent models. All actors must be authorized; customer cancellation
is restricted by Section 5.11.

| Current state | Trigger | Next state | guard | Initiator / evidence | Effective guards and local effects |
| --- | --- | --- | --- | --- | --- |
| Pending | Confirm COD | Confirmed | Contact verification, valid allocation | Authorized order operator | Pending COD, verified contact/order before expiry, valid allocation; record confirmation, retain allocation, no collection inferred. |
| Pending | Verify online payment | Confirmed | Required amount verified, valid allocation | Trusted verification / authorized resolution | Verified sufficient matching funds and valid allocation, eligible order; record unique transaction and confirmation; mismatch/late/excess follow Section 5.2–5.5. |
| Pending | Cancel or expire | Cancelled | Payment reconciliation and release eligibility | Authorized cancel / expiry job | Only eligible cancellation or deadline with safe reconciliation; release once, record applicable refund obligation and history. |
| Confirmed | Start fulfillment | Processing | Order eligible for fulfillment | Authorized fulfillment staff | Confirmed eligible order; allocation retained, record processing. |
| Confirmed | Cancel | Cancelled | Authorized cancellation | Eligible customer / authorized staff | Verified access, safe payment and no handover; release allocation once and record applicable refund obligation. |
| Processing | Finish packing | Packed | All required merchandise verified | Authorized fulfillment staff | Verify required SKU quantities; record packing, no stock consumption. |
| Processing | Cancel | Cancelled | No dispatch; restore picked stock to proper location | Eligible customer / authorized staff | No actual handover; resolve picked stock and external ambiguity; release once and record applicable refund obligation. |
| Packed | Confirm handover | Shipped | Valid shipment and actual dispatch | Authorized handover / verified event | Valid outbound shipment, actual handover and active allocation; consume stock once and record shipment/order history. |
| Packed | Exception cancellation | Cancelled | Manager authorization, confirmed no handover | Authorized manager only | No physical handover; existing courier booking cancelled or resolved, payment safe; release once and record refund obligation if applicable. |
| Shipped | Verify delivery | Delivered | Valid delivery confirmation | Verified courier / authorized staff | outbound delivery evidence; record delivery event, no automatic settlement. |
| Shipped | Delivery failure | Delivery Failed | Verified courier or staff event | Verified courier / authorized staff | Record failure evidence, do not restore sellable stock. |
| Delivery Failed | Courier reattempt | Shipped | Valid reattempt | Verified courier / authorized staff | shipment valid reattempt; no second dispatch stock consumption. |
| Delivery Failed | Merchandise returned | Returned to Origin | Physical return receipt confirmed | Authorized receipt evidence | Physical RTO receipt, record return event; inspect before restock. |
| Returned to Origin | Resolve exception | Closed | Inspection and financial obligations resolved | Authorized exception resolution | Inspection, disposition and financial obligations resolved; close fulfillment. |
| Delivered | Close fulfillment | Closed | Delivery processing and immediate obligations resolved | Authorized fulfillment resolution | Delivery processing and immediate obligations resolved; close fulfillment, preserve after-sales eligibility. |

```mermaid
stateDiagram-v2
    state "Delivery Failed" as DF
    state "Returned to Origin" as RTO
    [*] --> Pending : committed placement
    Pending --> Confirmed : verified COD or online funds
    Pending --> Cancelled : eligible cancel or expiry
    Confirmed --> Processing : start fulfillment
    Confirmed --> Cancelled : eligible cancel
    Processing --> Packed : verify packing
    Processing --> Cancelled : eligible cancel
    Packed --> Shipped : physical handover
    Packed --> Cancelled : guarded manager exception
    Shipped --> Delivered : verified delivery
    Shipped --> DF : verified failure
    DF --> Shipped : verified reattempt
    DF --> RTO : physical return receipt
    RTO --> Closed : resolved exception
    Delivered --> Closed : close fulfillment
    Cancelled --> [*]
    Closed --> [*]
```

A repeated transition cannot create a second effect; a stale or incompatible event records evidence if relevant but
does not regress state. Pending cannot skip to Delivered, and a Cancelled order cannot become Shipped. Closing
fulfillment does not assert that settlement is complete. The effect of a verified missing shipment intermediate event
is governed by Section 5.6–5.10; it cannot bypass required payment or inventory guards. WF-13 uses
Confirmed→Processing→Packed without consuming the allocation.

### 5.2 Payment position

WF-05/06/16/19; UC-008/009/024/027; FR-033–039/044; INV-017–022. The following table retains the meanings and supplies
evidence guards; exact storage/derivation precedence is a finance-design gate.

| Payment position | Meaning | Evidence and interpretation |
| --- | --- | --- |
| Unpaid | No verified payment collected | No verified collected funds; pending attempts handled separately. Confirmed COD can be Unpaid. |
| Pending | Online payment result is awaited | Awaiting a conclusive online result; not proof of payment. Unknown outcome also requires persistent reconciliation warning. |
| Paid / Collected | Required funds verified or COD collection verified | Matching sufficient verified funds or verified COD collection; not inferred from order confirmation, redirect, delivery or settlement. |
| Partially Refunded | Some collected funds refunded | Verified successful reimbursement of some collected funds; pending obligation alone does not change collected position. |
| Refunded | Entire applicable collected amount refunded | Entire applicable collected amount successfully reimbursed with verified evidence. No implied order cancellation. |

Refund Pending/Failed belong to refund records. Mismatch, excess and unmatched funds belong to reconciliation records.
Multiple pending attempts, partial collections, late/excess transactions and full refund plus a further payment can
create ambiguous projection precedence; retain underlying facts, flag exception, and defer exact derived-state
algorithm to finance design. Do not create an extra approved payment position or hide verified funds.

### 5.3 Payment attempts

A distinct attempt has its own reference, order, expected amount and currency. The attempt states describe the
lifecycle of each provider interaction. The transitions apply the payment policy and CR-001. Database Design will
choose the physical representation. A retry uses a new accountable attempt when eligible; historic failed
attempts are not overwritten.

| Attempt state | Meaning |
| ------------- | --------------------------------------------------------------------- |
| Created | Local attempt recorded |
| Pending | Provider operation awaiting final result |
| Succeeded | Provider success independently verified |
| Failed | Definitive provider failure |
| Unresolved | Timeout or inconclusive provider result |
| Expired | Attempt closed without verified successful funds after reconciliation |
| Cancelled | Attempt safely cancelled |

| Current | Trigger / evidence | Next | Guard and effect |
| --- | --- | --- | --- |
| No attempt | Eligible online initiation | Created | Committed order, valid initiation eligibility, no unsafe competing unresolved attempt; persist reference. |
| Created | Provider initiation started | Pending | Outside placement transaction; provider operation correlated to local reference. |
| Created / Pending | Definitive verified success | Succeeded | Verify identity, order association, expected amount and currency; record genuine transaction once; eligible confirmation only if sufficient and valid allocation. Mismatch remains financial exception. |
| Created / Pending | Definitive provider failure | Failed | Record evidence; safe retry only within window. |
| Created / Pending | Inconclusive outcome or timeout | Unresolved | Persist evidence, retain relevant allocation; schedule reconciliation. |
| Pending / Unresolved | Trusted definitive success or failure | Succeeded / Failed | Record verified outcome; apply eligible confirmation or safe failure path. Genuine mismatch remains exception. |
| Created / Pending / Unresolved | Reconciled deadline closure | Expired | No verified successful funds, definitive unpaid/failed or safe cancellation evidence and eligibility; deadline alone insufficient. |
| Created / Pending / Unresolved | Verified safe cancellation | Cancelled | No unresolved collection risk; record evidence; any order cancellation coordinated separately. |
| Failed | Eligible retry | New Created attempt | Prior attempt remains accountable; within remaining window, no unknown result. |
| Expired / Cancelled / other historical attempt | Distinct verified late or excess funds | Financial exception (not a new attempt state) | Preserve genuine transaction; recover only eligible order with valid/reacquired stock; otherwise refund obligation. Exact historic attempt-state representation is open. |

```mermaid
stateDiagram-v2
    [*] --> Created
    Created --> Pending : initiate
    Created --> Succeeded : verified success
    Created --> Failed : definitive failure
    Created --> Unresolved : inconclusive
    Pending --> Succeeded : verified success
    Pending --> Failed : definitive failure
    Pending --> Unresolved : unknown
    Unresolved --> Succeeded : reconcile success
    Unresolved --> Failed : reconcile failure
    Created --> Expired : safe closure
    Pending --> Expired : reconciled expiry
    Unresolved --> Expired : reconciled expiry
    Created --> Cancelled : safe cancellation
    Pending --> Cancelled : safe cancellation
    Unresolved --> Cancelled : safe cancellation
```

Late and excess payment exceptions are intentionally not arrows reopening terminal orders or silently rewriting
historical attempts. Preserve facts and route to authorized reconciliation even if an attempt
or order is already terminal.

### 5.4 Online initiation and reconciliation

| Milestone | Guarded action |
| --- | --- |
| Committed order | Initial 15-minute initiation eligibility begins at order creation. Provider initialization follows local commit. |
| Before deadline | Retry only after definitive safe previous outcome and within remaining window. |
| At/after deadline | No new attempt unless eligible recovery or fresh checkout; no timeout-only failure or release. |
| Every 5 minutes while unresolved | Query/reconcile trusted provider result by reference. Preserve allocation while unknown. |
| After 60 minutes unresolved | Escalate to staff exception queue; no automatic release. |
| Definitive unpaid/failed/safely cancelled | Release or expire eligible allocation once, with compatible order transition; confirm no unresolved payment. |
| Verified sufficient matching funds | Record unique transaction, confirm eligible order with valid allocation; if released, recover only if eligible and all stock can be safely reacquired. |
| Terminal Cancelled or recovery unavailable | Keep genuine verified funds and route to refund resolution; never reopen terminal order. |

```mermaid
sequenceDiagram
    actor C as Customer
    participant S as SHAAJ application
    participant P as Payment adapter
    participant D as Local records
    participant W as Recovery worker
    S->>D: Commit attempt reference
    S->>P: Initiate eligible attempt
    P-->>C: Provider experience
    P-->>S: Event or browser return as hint
    S->>P: Trusted verification by reference
    alt Verified matching sufficient funds and eligible order
        S->>D: Atomic unique transaction and confirmation
    else Verified mismatch or late or excess funds
        S->>D: Record evidence and resolution obligation if applicable
    else Unknown or timeout
        S->>D: Persist unresolved attempt and durable recovery
        W->>P: Reconcile by reference outside transaction
        W->>D: Apply verified guarded result or retain unresolved
    end
```

Repeated notification of the same transaction is idempotent; two distinct verified successful attempts are both
recorded, with excess financial resolution. Browser closure does not stop reconciliation. The mock is the primary
deterministic provider; SSLCOMMERZ sandbox behavior, reference mapping and provider capabilities require
spike validation. No live funds.

### 5.5 COD verification and expiry

UC-009/021; FR-031/043/078; CR-002; SA-TC-007. Pending COD holds active allocation for at most 24 elapsed hours while
unconfirmed. Authorized staff verify contact and order; if successful before expiry and allocation valid, atomically
confirm and retain allocation. Rejection or expiry of an unconfirmed order cancels and releases eligible stock once.
Confirmed COD is not subject to the initial deadline and remains unpaid until verified collection. Confirmation and
expiry must recheck the same current state and deadline; one compatible transition wins. Exact equality/time-boundary
implementation must be tested, not assumed from scheduling delay.

```mermaid
flowchart TD
    A[Pending COD with active allocation] --> B{Current Pending and eligible before deadline?}
    B -->|Yes| C{Staff verification result}
    C -->|Accepted| D[Confirm and retain allocation]
    C -->|Rejected| E[Cancel and release once]
    C -->|Awaited| F[Keep pending until eligible decision]
    B -->|Deadline exceeded while pending| E
    B -->|Already confirmed or cancelled| G[No repeated expiry effect]
    D --> H[Unpaid until verified collection]
```

### 5.6 Shipment lifecycle

WF-14/15/18; UC-023/026; FR-049–054/079; EX-010/012/013; SA-TC-008/011. The shipment model defines ten states. Each
shipment has its own identity and type: Original Outbound, Return Inbound, Exchange Outbound. One primary outbound
shipment per
order; separately record return/replacement movements. Creation is not physical handover. All evidence is correlated
with the specific shipment. The following table defines their permitted transitions and guards.

| Current state | Next permitted state | Effective trigger, guard and effects |
| --- | --- | --- |
| Created | Booked, Cancelled | Authorized creation with eligible fulfillment/after-sales context; record accountable booking only after verified result. Cancel only safely before handover. |
| Booked | Handed Over, Cancelled | Verified actual handover or eligible cancellation with booking resolved; original outbound consumes original allocation, exchange outbound consumes replacement allocation, inbound is not new sale dispatch. |
| Handed Over | In Transit | Verified transit event; no second allocation consumption. |
| In Transit | Out for Delivery, Delivered, Delivery Failed | Verified forward tracking or delivery/failure evidence, type-specific effect; no regression. |
| Out for Delivery | Delivered, Delivery Failed | Verified delivery or failure; record event, independent settlement. |
| Delivery Failed | In Transit, Out for Delivery, Returning | Verified reattempt or return initiation; no repeated outbound dispatch consumption. |
| Returning | Returned to Origin | Actual physical return receipt; inspect before any sellable restoration. |
| Delivered | Terminal | No regression; later contradictory evidence goes to reconciliation. |
| Returned to Origin | Terminal | No repeated return receipt/restock; handle inspection separately. |
| Cancelled | Terminal | No physical handover; resolved booking; no reactivation by replay. |

```mermaid
stateDiagram-v2
    state "Handed Over" as HO
    state "In Transit" as IT
    state "Out for Delivery" as OFD
    state "Delivery Failed" as DF
    state "Returned to Origin" as RTO
    [*] --> Created
    Created --> Booked
    Created --> Cancelled
    Booked --> HO
    Booked --> Cancelled
    HO --> IT
    IT --> OFD
    IT --> Delivered
    IT --> DF
    OFD --> Delivered
    OFD --> DF
    DF --> IT
    DF --> OFD
    DF --> Returning
    Returning --> RTO
    Delivered --> [*]
    RTO --> [*]
    Cancelled --> [*]
```

### 5.7 Shipment-type effects

| Type | Handover / delivery evidence | Return evidence |
| --- | --- | --- |
| Original Outbound | Actual handover consumes order allocation and moves eligible Packed order to Shipped. Verified delivery/failure updates order where compatible. | Original failed delivery return follows RTO; inspection and financial obligations before closing exception. |
| Return Inbound | Tracks return transport; no new dispatch or normal order-state regression. Physical receipt at SHAAJ supports return request Received. | Failed/reversed inbound transport requires authorized resolution; exact provider event mapping and stage-specific recovery remain open. |
| Exchange Outbound | Actual handover consumes valid replacement allocation; tracks exchange resolution separately. Does not create a second order or duplicate sale. | Replacement failure/return goes to authorized after-sales exception resolution; no automatic reopening of order. |

Type-specific effects follow CR-004 and Use Cases; exact inbound/replacement exception mapping is a feature-design
gate. Verified forward evidence may justify skipping missing intermediate tracking states only with audit and
current-state validation, and never to bypass physical handover, stock consumption or payment requirements. Older
evidence can be retained without regressing current state.

### 5.8 Booking and unknown outcomes

Authorized operator creates eligible shipment (order Packed), submits correlated booking to Pathao sandbox or
mock/manual adapter outside local transaction; persist verified consignment/tracking or unresolved booking evidence.
On timeout, lookup/reconcile existing operation before any retry. A returned reference is booking evidence, not
physical dispatch. If cancellation requires booking resolution, verify no handover, cancel/resolve booking first and
coordinate Section 5.11. No live courier API is assumed. Actual handover and subsequent movement
evidence follow Section 5.7.

```mermaid
sequenceDiagram
    actor O as Order operator
    participant S as SHAAJ application
    participant D as Local records
    participant P as Courier adapter
    O->>S: Book eligible packed order
    S->>D: Record identified shipment operation
    S->>P: Book outside local transaction
    alt Verified booking
        P-->>S: Consignment reference
        S->>D: Record booked evidence
    else Timeout or inconclusive
        S->>D: Record unresolved booking operation
        S->>P: Lookup existing operation before retry
        S->>D: Record verified result or keep exception
    end
    Note over S,D: No stock consumption until physical handover
```

### 5.9 Tracking-event ordering

Correlate consignment and type, verify event source, store accountable event and timestamp, validate forward
transition or authorized reattempt. A stale event after Delivered does not undo delivery. A duplicate handover cannot
consume stock twice. Contradictory evidence or ambiguous chronology requires reconciliation. FR-055 notifications are
scheduled after durable change; status updates are not themselves settlement evidence.

### 5.10 Failed delivery and return to origin

Verified delivery failure changes the shipment and eligible order to failure state. Authorized reattempt resumes
movement without consuming stock again. If return is selected, record Returning and actual physical receipt; only then
record Returned to Origin and inspect. Determine disposition, restore sellable merchandise once where eligible,
resolve immediate payment/refund/financial obligations and close fulfillment exception. RTO is not a normal
delivered-item return; do not use the standard seven-day request eligibility to gate an undelivered parcel. No
automatic sellable restock at failure or Returning.

```mermaid
flowchart TD
    A[Verified delivery failure] --> B{Eligible verified reattempt?}
    B -->|Yes| C[Resume delivery without new stock consumption]
    B -->|Return| D[Track returning shipment]
    D --> E[Confirm physical RTO receipt]
    E --> F[Record inspection and disposition]
    F --> G{Sellable?}
    G -->|Yes| H[Restore sellable stock once]
    G -->|No| I[Record non-sellable disposition]
    H --> J[Resolve applicable financial obligations]
    I --> J
    J --> K[Close fulfillment exception]
```

### 5.11 Cancellation and expiry coordination

WF-08/06; UC-011/021–024/027; CR-001–003; FR-037/043/045/046/078/079; INV-006/014/015; EX-010; SA-TC-007–009. Eligible
customers cancel Pending, Confirmed or Processing before packing, subject to verified access and safe payment
handling. Authorized staff follow the same normal cutoff; Packed is manager-only exception, no physical handover,
existing courier booking cancelled or resolved. Shipped uses delivery exceptions, Delivered/Closed uses eligible
after-sales; Cancelled has no repeated effect. See BRP for canonical eligibility and refund policy. An unresolved
payment/booking is not permission to release stock.

```mermaid
flowchart TD
    A[Cancellation request or eligible expiry] --> B{Verified authorized and current order eligible?}
    B -->|No| C[Reject or route to applicable exception]
    B -->|Yes| D{Packed?}
    D -->|Yes| E{Manager and no handover and booking resolved?}
    E -->|No| C
    E -->|Yes| F{Payment outcome safe?}
    D -->|No| F
    F -->|No or unknown| G[Reconcile and retain applicable allocation]
    F -->|Yes| H[Atomic state change release and applicable refund obligation]
    H --> I[Record history and schedule recovery or notification]
```

```mermaid
sequenceDiagram
    participant C as Authorized cancellation
    participant H as Verified handover
    participant D as Local guarded records
    C->>D: Cancel if all current guards pass
    H->>D: Dispatch if current state and allocation permit
    alt Cancellation wins with no physical handover
        D-->>C: Cancelled and allocation released once
        D-->>H: Incompatible dispatch rejected
    else Verified handover wins
        D-->>H: Shipped and allocation consumed once
        D-->>C: Normal cancellation rejected
    end
    Note over C,H: External physical evidence must be reconciled before deciding
```

The race model assumes trustworthy current physical evidence. A local lock cannot undo real courier handover. If the
external outcome is uncertain, block unsafe release and reconcile. Expiry and confirmation likewise recheck
eligibility atomically; confirmed allocation is retained. Cancellation may be final while refund obligation is still
pending; it is not a successful reimbursement. Restore picked merchandise location as required on eligible
pre-handover cancellation; reserved release does not create new on-hand units.

## 6. After-Sales and Finance

### 6.1 Returns and inspection

WF-17/18; UC-012/025/026/027; FR-056–064; BR-036–040; INV-008/023–025; CR-004; EX-014–016. The model includes eight
normal states and three alternatives. The table defines the normal sequence and guarded alternatives. The table below
elaborates only supported normal/conditional behavior; exact permitted cancellation stages and exception re-entry
require after-sales design. Do not infer a customer right to cancel at every state.

| Current | Trigger | Next | Guard and effect |
| --- | --- | --- | --- |
| No request | Submit request | Requested | Verified order-specific access, delivered eligible items, seven elapsed days or applicable exception review, remaining eligible quantity, reason and evidence. Claim eligibility against overlapping requests. |
| Requested | Authorized review starts | Under Review | Resource permission, applicable eligibility and evidence; retain quantity claim. |
| Under Review | Approve | Approved | Eligible quantity and policy conditions; record reason. Exchange approval conditional, no replacement hold yet. |
| Approved | Arrange return | Awaiting Return | Applicable return arrangements recorded; keep protected request progress. |
| Awaiting Return | Actual physical receipt | Received | Correlate returned merchandise and quantities; record inspection-pending condition, not sellable stock. |
| Received | Authorized inspection | Inspected | Record actual condition, reason/disposition; no sellable restoration for non-sellable goods. |
| Inspected | Determine applicable resolution | Resolution Pending | Record refund obligation, eligible replacement allocation or dispute resolution as applicable; no unearned stock or money effects. |
| Resolution Pending | Complete resolution | Closed | All applicable refund, exchange and inventory obligations resolved; retain history. |
| Review phase | Authorized rejection | Rejected | Record reason; release eligible quantity claim only where rejection makes quantity eligible again. |
| Eligible cancellable phase | Safe authorized cancellation | Cancelled | No unresolved physical or financial obligation; exact permitted stages open; release eligible quantity only when safely cancelled. |
| Request or disputed inspection | Applicable policy/defect dispute | Exception Review | Authorized review of out-of-window claims or rejected inspection; preserve evidence and obligations. Exact re-entry paths open. |

```mermaid
stateDiagram-v2
    state "Under Review" as UR
    state "Awaiting Return" as AR
    state "Resolution Pending" as RP
    state "Exception Review" as ER
    [*] --> Requested
    Requested --> UR
    UR --> Approved
    UR --> Rejected
    Approved --> AR
    AR --> Received
    Received --> Inspected
    Inspected --> RP
    RP --> Closed
    Requested --> ER : applicable exception review
    Inspected --> ER : disputed inspection
    Closed --> [*]
    Rejected --> [*]
```

Cancelled remains a specified alternative; its allowed edges are deliberately omitted from the diagram pending
stage-specific confirmation. Exception Review is not automatic approval or closure. The quantity guard counts active,
unresolved and resolved returned quantities against purchased eligibility; repeated request submission cannot create
excess quantity rights. Actual receipt/inspection and stock disposition are distinct events. Return window and
shipping/consumer-rights exceptions are owned by BRP.

### 6.2 Exchanges and replacement

WF-18; UC-025/026/023; FR-060–062; CR-004; INV-024; EX-016. Exchange is a supporting lifecycle, not a new approved
enum. Initial review/approval does not reserve replacement stock. Receive and inspect returned goods, record
disposition and restore sellable stock if eligible. Only after successful inspection, verify an eligible equal-value
variant of the same product and safely allocate the replacement quantity. Final exchange confirmation requires
allocation. Retain allocation until actual replacement dispatch or authorized cancellation. If unavailable, offer
eligible alternative or refund; different product or unequal value uses refund and new purchase. Replacement shipment
has separate type and identity; handover consumes its allocation once, not order stock. No
duplicate full-price revenue.

```mermaid
flowchart TD
    A[Conditional exchange approval] --> B[Receive and inspect return]
    B --> C{Successful inspection?}
    C -->|No| D[Record reason and authorized dispute review]
    C -->|Yes| E{Eligible equal-value same-product variant available?}
    E -->|No| F[Offer eligible alternative or refund resolution]
    E -->|Yes| G[Atomically reserve replacement]
    G --> H[Confirm exchange]
    H --> I{Dispatch or eligible cancellation?}
    I -->|Physical handover| J[Consume replacement allocation once]
    I -->|Authorized cancellation| K[Release allocation and resolve obligation]
    J --> L[Track replacement and resolve applicable obligations]
```

Closure belongs to the return request after applicable obligations are resolved. Exact replacement exception routing
and cancellation stages remain open; do not close solely because stock was reserved. Refund
path uses Section 6.3 and BRP.

### 6.3 Refund commitments and execution

WF-19; UC-027/024; FR-039/063; BR-028/030/044; INV-019/020/025; CR-005; EX-017/018; SA-TC-012/013. An obligation is
the accountable liability arising from an approved resolution, not evidence of money returned. The operation executes
that reimbursement; failures do not erase the liability. Financial cap uses verified refundable funds less succeeded
refunds and committed pending amounts; enforce item-level eligible net value as well as transaction-level cap. Exact
BDT arithmetic, deterministic allocation, shipping refund eligibility and per-unit values are in BRP. A provider
timeout cannot free the commitment or permit a second unverified refund.

| State | Meaning / transition guard |
| --- | --- |
| Requested | Record accountable refund request/obligation and correlation to order, applicable items and financial transaction. |
| Approved | Authorized approval, valid obligation and sufficient remaining cap; atomically commit amount and durable job. |
| Processing | Eligible execution claimed using accountable merchant reference; external call outside transaction. |
| Succeeded | Verified reimbursement result recorded once with financial adjustment, obligation update and audit. |
| Rejected | Authorized rejection with reason; do not erase separately valid underlying liability. |
| Failed | Definitive execution failure; keep unresolved obligation for controlled retry or alternative resolution. |
| Unresolved | Outcome unknown, retain commitment; reconcile by reference before another execution. |
| Cancelled | Safely cancelled only with evidence no transfer occurred and authorized obligation resolution or replacement handling; not a blind release. |

| Current | Trigger | Next / outcome | Guard and effect |
| --- | --- | --- | --- |
| Requested | Approve | Approved | Atomic cap/eligibility check, commit pending amount and job. |
| Requested | Reject | Rejected | Authorized reason, applicable liability remains accountable. |
| Approved | Claim execution | Processing | Current approved obligation and operation identity, no competing unsafe execution. |
| Processing | Verified success | Succeeded | Unique financial result, apply adjustment and close corresponding commitment. |
| Processing | Definitive failure | Failed | Record failure, retain obligation for controlled resolution. |
| Processing | Timeout or inconclusive result | Unresolved | Retain commitment; schedule reconciliation. |
| Unresolved | Verified result | Succeeded or Failed | Record genuine evidence once; no blind retry. |
| Failed / safely resolved Unresolved | Controlled retry | Eligible execution path | Authorized only after safe definitive evidence; representation of retry as same operation or separate attempt is open. |
| Eligible operation | Safe authorized cancellation | Cancelled | Prove no unresolved transfer, govern commitment release and liability handling; exact permitted stages open. |

```mermaid
stateDiagram-v2
    [*] --> Requested
    Requested --> Approved
    Requested --> Rejected
    Approved --> Processing
    Processing --> Succeeded : verified reimbursement
    Processing --> Failed : definitive failure
    Processing --> Unresolved : unknown result
    Unresolved --> Succeeded : verified success
    Unresolved --> Failed : definitive failure
    Succeeded --> [*]
    Rejected --> [*]
```

The diagram omits safe cancellation and retry arrows because the exact stages and retry representation are unresolved.
They are not arbitrary state transitions. COD refund records authorized simulated/manual reimbursement evidence; no
actual monetary transfer in demo. An already-successful refund never executes twice.

```mermaid
sequenceDiagram
    actor F as Finance operator
    participant S as SHAAJ application
    participant D as Local records
    participant W as Refund worker
    participant P as Payment adapter
    F->>S: Approve eligible obligation
    S->>D: Atomically validate cap and commit refund plus job
    D-->>S: Commit result
    W->>D: Claim eligible execution
    W->>P: Execute by accountable reference outside transaction
    alt Verified success
        W->>D: Record result adjustment obligation and audit once
    else Unknown response
        W->>D: Record unresolved and retain commitment
        W->>P: Query existing refund before retry
        W->>D: Apply verified outcome or keep unresolved
    else Definitive failure
        W->>D: Keep liability for controlled resolution
    end
```

Example (illustrative): collected BDT 2,770, succeeded refunds 500, committed pending 300 → remaining monetary cap
1,970. A requested 1,620 is within the cap but still requires item eligibility and shipping policy. Two concurrent
approvals whose combined amount exceeds remaining cap cannot both commit. Largest remainder and stable order-item
tie-breaker rules govern order-level allocation; exact per-unit residual distribution remains a documented
finance-design question, not an invitation to approximate with floating point.

### 6.4 Collections, settlement and recognition

WF-16/20; UC-024/030/026/027; FR-038/095–098, DR-015; INV-017–022; CR-008. Settlement is the eighth independent
domain. The evidence flow below defines collection verification and settlement reconciliation. Exact state
representation remains a finance-design decision.

| Evidence milestone (not enum) | Required evidence / next action |
| --- | --- |
| Collection recorded | Verified online transaction or authorized COD collection evidence tied to order/shipment; distinct from delivery. |
| Collection outstanding for settlement | Collected COD less reconciled settlement allocations; calculate from verified records. |
| Settlement received | Record accountable merchant receipt/import reference and applicable amount; not inferred from delivery. |
| Allocate and reconcile | Match eligible collection records, amounts and references; preserve verified facts. |
| Discrepancy | Flag unmatched/partial/mismatched evidence and route to finance review; do not mark reconciled without adequate evidence. |
| Reconciled evidence | Record verified allocation/reconciliation outcome and audit; order fulfillment need not be reopened. |

```mermaid
flowchart TD
    A[Verified collection] --> B[Outstanding collection records]
    C[Verified merchant settlement receipt] --> D[Match eligible collections and allocations]
    B --> D
    D --> E{Evidence reconciles?}
    E -->|Yes| F[Record reconciliation and audit]
    E -->|No| G[Preserve facts and open finance exception]
    G --> H[Authorized evidence review]
    H --> D
```

Partial settlement, correction/reversal, allocation granularity and persisted state representation require finance
design. Do not invent additional binding settlement statuses. COD may be collected and settlement outstanding even
after order Delivered or Closed. Report enhancement is optional, but accountable
collection/settlement records are mandatory.

| Financial or business event | Recognition distinction |
| --- | --- |
| Placed / confirmed / delivered | Count respective creation, confirmation and verified delivery events, not one common timestamp. |
| Gross merchandise sales | Recognized at delivery on merchandise value; allocated discounts reduce recognized sales. |
| Merchandise return | Recognize later approved financial adjustments; do not overwrite historical sales facts. |
| COGS / reversal | Purchase-time cost for delivered items; reverse eligible sellable return cost only with corresponding restoration. Damaged return needs separate loss/write-off treatment, not automatic reversal. |
| Cash collection / merchant settlement | Verified collection and receipt events independently. |
| Refund outstanding | Approved obligations less completed applicable refunds. |
| Reporting periods | Asia/Dhaka, start-inclusive and end-exclusive. |

BRP and SRS own calculation definitions and targets. This is operational reporting, not statutory accounting.
FR-095–097 reports are S, FR-098 export C.

## 7. Cross-Domain Recovery

### 7.1 Atomic consistency boundaries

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

The ten atomic operations above are preserved. Additional guarded coordination for COD expiry, guest merge,
reconciliation, inspection and authorization is described in their respective sections. Provider calls occur outside
local commit; external success followed by local failure is reconciled or compensated with accountable evidence, never
assumed rolled back. All repeated operations must be safe.

### 7.2 Background jobs

| Job | Trigger / schedule |
| --------------------------------- | -------------------------------------- |
| Online reservation deadline | Order creation + 15 minutes |
| Unresolved payment reconciliation | Every 5 minutes per unresolved attempt |
| Manual payment escalation | After 60 minutes unresolved |
| Pending COD expiration | Order creation + 24 hours |
| Payment event processing | Provider event received |
| Shipment reconciliation | Unknown booking outcome |
| Refund execution | Approved refund |
| Refund reconciliation | Unknown provider outcome |
| Transactional email | Relevant business event |
| Outbox recovery | Periodic polling |
| Expired cart cleanup | Daily |
| Data retention cleanup | Daily |

### 7.3 Worker execution

| State | Meaning |
| --------------- | --------------------------------------------- |
| Pending | Waiting for scheduled execution |
| Running | Claimed with an execution lease |
| Succeeded | Processing completed |
| Retry Scheduled | Recoverable failure |
| Unresolved | External outcome requires reconciliation |
| Dead Letter | Retry limit reached; operator review required |

Job delivery is at least once. A short claim transaction obtains a lease; external work executes outside it;
completion must match current lease token. Expired leases recover and stale workers cannot overwrite newer results.
Recoverable failures schedule safe retries, unknown external outcomes require reconciliation, exhausted retry budget
routes to Dead Letter/operator review. Dead Letter does not erase the business obligation. Exact retry budgets,
backoff, timeout and lease values are design gates.

### 7.4 Business events

| Event | Consumer / purpose |
| ---------------------- | --------------------------------------- |
| `order.placed` | Confirmation message, expiry scheduling |
| `order.confirmed` | Fulfillment notification |
| `order.cancelled` | Customer message, refund workflow |
| `payment.verified` | Customer payment status |
| `payment.unresolved` | Reconciliation scheduling |
| `shipment.handed_over` | Tracking notification |
| `shipment.delivered` | Delivery confirmation |
| `shipment.failed` | Operational exception |
| `return.requested` | Support review queue |
| `return.inspected` | After-sales resolution |
| `refund.approved` | Durable refund execution |
| `refund.completed` | Customer notification |
| `inventory.low_stock` | Optional inventory alert |

The 13 event names are the approved design inventory, not a demand that every domain effect be asynchronous.
`inventory.low_stock` is conditional on the optional feature. Durable jobs are deduplicated; dispatch of outbox event
to jobs and marking it dispatched occur in the same local transaction. Consumers must handle replay safely.

```mermaid
sequenceDiagram
    participant S as Business operation
    participant D as Local records
    participant O as Outbox dispatcher
    participant W as Worker
    participant P as External adapter
    S->>D: Commit business facts and outbox event together
    O->>D: Atomically create deduplicated job and mark event dispatched
    W->>D: Claim job with lease
    W->>P: Execute eligible external operation
    alt Verified result
        W->>D: Guard current lease and record result
    else Recoverable notification failure
        W->>D: Schedule retry without undoing business commit
    else External outcome unknown
        W->>D: Record unresolved and reconcile by reference
    end
```

### 7.5 Reconciliation and compensation

| Exception class | Evidence and safe resolution |
| --- | --- |
| Unknown payment | Attempt/reference, trusted verification, retain stock while unknown; 5-minute recovery and 60-minute escalation. |
| Genuine late/excess/mismatch | Record genuine funds, compare expected amount/currency and order eligibility; recover only if safe or create applicable refund obligation. |
| Unknown courier booking | Correlate and lookup consignment before retry; resolve booking before eligible release. |
| Unknown refund | Preserve commitment and liability, query by accountable reference before retry; manual review if unresolved. |
| Notification failure | Preserve committed purchase/decision, retry separately; no duplicate business transition. |
| Worker crash / stale event | Lease recovery, idempotency and event history; reject stale mutations. |

Present each status in its domain context. Order Pending and payment Pending are different; refund processing is not
order processing. Payment Refunded does not imply order Cancelled. Show unresolved payment/refund warning
persistently, not solely as a disappearing toast. Timelines represent recorded order, shipment and return evidence;
don't display fictitious progress. UI specification owns visual treatments. Protect sensitive data and audit
accountable actions; demo data retention and compliance limits remain in BRP.

### 7.6 Races and combined-state scenarios

These are illustrative cross-domain outcomes for review, not executed tests or a universal shared state machine. A
dash means the domain is not applicable to the example, not a proposed persisted state. Use BRP eligibility tables for
exact policies; this section coordinates effects rather than copying policy ownership.

| Scenario | Order | Payment / attempt | Allocation | Shipment / after-sales / settlement |
| --- | --- | --- | --- | --- |
| Online placement committed | Pending | Awaiting result / Created or Pending | Active | No outbound handover; no settlement inferred |
| Verified matching sufficient funds | Confirmed if eligible | Paid / Succeeded | Active | Eligible fulfillment can begin |
| Online unknown beyond initiation deadline | Pending if still unresolved | Unresolved attempt, no assumed failure | Active while unknown | Staff escalation after unresolved threshold |
| Late success after safe release | Recover only if eligible; Cancelled never reopens | Genuine transaction recorded | Safely reacquire only if eligible | Refund resolution if recovery unavailable |
| Two genuine successes | Eligible confirmation only once | Both genuine transactions recorded | No duplicate allocation | Excess payment resolution |
| COD confirmation | Confirmed | Unpaid | Active | No inferred collection |
| Packed and booked | Packed | Independent | Active | Booked; manager exception guarded |
| Physical handover | Shipped | Independent | Consumed once | Handed Over; no repeated stock movement |
| COD delivery | Delivered or later Closed | Collected only with evidence | Already consumed | Delivered; settlement may remain outstanding |
| Failed delivery / RTO | Delivery Failed then Returned to Origin | Independent | Already consumed | Returning then physically received; inspect before sellable restoration |
| Approved exchange request | fulfillment unchanged | Independent | No replacement hold yet | Conditional approval; inspection follows |
| Exchange after successful inspection | fulfillment unchanged | No duplicate sale | New valid replacement allocation | Separate replacement shipment |
| Cancel with applicable refund | Cancelled | Refund still pending or unresolved | Released once if eligible | No handover; liability tracked independently |
| Notification failure | Committed state retained | Committed facts retained | Committed allocation retained | Notification recovery only |

| Competing operation | Required outcome |
| --- | --- |
| Concurrent last-unit checkouts | One committed eligible reservation/order; loser receives availability conflict. |
| COD confirm vs expiry | One compatible outcome under current state and elapsed deadline guard. |
| Cancel vs handover | No double release/consume; physical evidence resolved before safe cancellation. |
| Refund approval vs refund approval | Combined commitments cannot exceed cap or remaining eligible net value. |
| Guest merge replay | guest quantities merged once; no inventory hold. |
| Old tracking vs verified delivered | Preserve old evidence without regression. |
| Staff revocation vs later request | Subsequent unauthorized action denied; actual transaction boundary verified in security design. |

## 8. Open Transitions and Verification

| Open area | Owner / resolution stage | Restriction until resolved |
| --- | --- | --- |
| Overall payment projection and late historic attempt representation | Project Owner / finance and Database Design | Preserve genuine transaction facts and exception; no speculative enum precedence. |
| Settlement state representation, partial allocations and reversals | Finance design / Database Design and API Design | No automatic settlement from delivery; model evidence, not unverified states. |
| Return cancellation stages and exception review re-entry | After-sales feature analysis / Project Owner | Do not enable unsupported cancellation transitions or release eligibility unsafely. |
| Refund retry identity and commitment release detail | Finance feature design and provider spike | No blind repeat transfer or release of unresolved commitment. |
| Exact deadline boundary and concurrent guard semantics | Database/application design and tests | Use the elapsed-time policy in Business Rules; test equality/races before affected feature acceptance. |
| Courier event mapping, forward evidence and typed inbound/replacement exceptions | Fulfillment design / mock-manual integration validation | No inferred physical handover or backward regression. Live courier deferred. |
| Delivery-zone data, working-day calendar, settings ranges | Relevant settings/delivery feature before implementation | Do not hardcode invented zones or promise guaranteed delivery. |
| Per-unit residual rounding and exceptional shipping refund detail | Financial calculation design | Exact deterministic policy and cap required; unresolved cases need approved clarification. |
| Job lease, polling, backoff, retry limits | SDD/DB design and durable-jobs spike | Do not claim exactly-once external side effects. |
| Permission and approval matrix, session/MFA mechanics | Authorization and Security Design | Do not infer grants from job title; deny by default. |
| Sandbox provider capability/reference validation | SPIKE-004 / integration design | Mock is primary; no real payment or merchant launch claim. |
| Data deletion, legal retention, tax and statutory obligations | Security/Operations and commercial review | Demo uses synthetic data; commercial launch outside validated scope. |

Before implementing an affected command, resolve the listed state, identity and evidence questions. Verify both valid
transitions and denied alternatives, including replays and interruption between local commit and provider response.
The SRS and Test Plan define acceptance obligations. Open decisions remain with their accountable domain owner.

## References

- [Business Rules](../01-product/business-rules.md) — policy conditions and deadlines.
- [SRS](../02-requirements/srs.md) — requirements and acceptance scenarios.
- [Use Cases](use-cases.md) — actor interactions.
- [Authorization](authorization.md) — permitted trigger actors and scopes.
- [Software Design](../04-architecture/software-design.md), [Database Design](../04-architecture/database-design.md),
  [API Design](../04-architecture/api-design.md) and [Test Plan](../07-quality/test-plan.md) — technical and
  verification specifications; implementation remains separate.
