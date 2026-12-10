# SHAAJ — System Workflows & State Machines

Software Engineering Case Study | SHAAJ-WFS-001 v1.0

## Contents

- [SHAAJ — System Workflows \& State Machines](#shaaj--system-workflows--state-machines)
  - [Contents](#contents)
  - [00. Document Control](#00-document-control)
    - [00.1 References and interpretation](#001-references-and-interpretation)
  - [01. Workflow Conventions and Event Semantics](#01-workflow-conventions-and-event-semantics)
    - [01.1 Independent state domains](#011-independent-state-domains)
  - [02. Workflow Inventory and Traceability](#02-workflow-inventory-and-traceability)
  - [03. Identity, Catalog and Cart Workflows](#03-identity-catalog-and-cart-workflows)
    - [03.1 WF-01 — Identity and protected access](#031-wf-01--identity-and-protected-access)
    - [03.2 WF-02 / WF-11 — Product discovery, publication and maintenance](#032-wf-02--wf-11--product-discovery-publication-and-maintenance)
    - [03.3 WF-03 — Cart and guest merge](#033-wf-03--cart-and-guest-merge)
    - [03.4 WF-07 — Protected order access, receipt, tracking and policies](#034-wf-07--protected-order-access-receipt-tracking-and-policies)
    - [03.5 WF-09 — Optional customer features](#035-wf-09--optional-customer-features)
    - [03.6 WF-10 — Staff access, support and governance](#036-wf-10--staff-access-support-and-governance)
    - [03.7 WF-20 — Policy content and optional marketing/reporting](#037-wf-20--policy-content-and-optional-marketingreporting)
  - [04. Checkout and Atomic Order Placement](#04-checkout-and-atomic-order-placement)
  - [05. Order Fulfillment State Machine](#05-order-fulfillment-state-machine)
  - [06. Payment Position and Payment Attempt Models](#06-payment-position-and-payment-attempt-models)
    - [06.1 Overall payment position (original five concepts)](#061-overall-payment-position-original-five-concepts)
    - [06.2 Individual payment attempt (seven original states)](#062-individual-payment-attempt-seven-original-states)
    - [06.3 WF-05 — Online initiation, reconciliation and recovery](#063-wf-05--online-initiation-reconciliation-and-recovery)
    - [06.4 WF-06 — COD verification and expiry](#064-wf-06--cod-verification-and-expiry)
  - [07. Inventory Reservation and Stock Movements](#07-inventory-reservation-and-stock-movements)
    - [07.1 Stock effects (relative quantities)](#071-stock-effects-relative-quantities)
    - [07.2 WF-12 — Receiving, adjustment and inspection disposition](#072-wf-12--receiving-adjustment-and-inspection-disposition)
  - [08. Shipment State Machine and Delivery Workflows](#08-shipment-state-machine-and-delivery-workflows)
    - [08.1 Type-specific effects](#081-type-specific-effects)
    - [08.2 WF-14 — Booking and unknown response](#082-wf-14--booking-and-unknown-response)
    - [08.3 Tracking and event ordering](#083-tracking-and-event-ordering)
    - [08.4 WF-15 — Failed delivery and return-to-origin](#084-wf-15--failed-delivery-and-return-to-origin)
  - [09. Cancellation and Expiry Coordination](#09-cancellation-and-expiry-coordination)
  - [10. Return and Inspection State Machine](#10-return-and-inspection-state-machine)
  - [11. Exchange and Replacement Workflow](#11-exchange-and-replacement-workflow)
  - [12. Refund Obligation and Execution State Machine](#12-refund-obligation-and-execution-state-machine)
  - [13. Collection, Settlement and Financial Recognition](#13-collection-settlement-and-financial-recognition)
  - [14. Cross-domain Events, Background Jobs and Recovery](#14-cross-domain-events-background-jobs-and-recovery)
    - [14.1 Source atomic boundaries](#141-source-atomic-boundaries)
    - [14.2 Source job inventory](#142-source-job-inventory)
    - [14.3 Source worker lifecycle (supporting technical model)](#143-source-worker-lifecycle-supporting-technical-model)
    - [14.4 Source domain events](#144-source-domain-events)
    - [14.5 Reconciliation, compensation and presentation](#145-reconciliation-compensation-and-presentation)
  - [15. Combined State Scenarios and Decision Tables](#15-combined-state-scenarios-and-decision-tables)
    - [15.1 Competing decisions and verification focus](#151-competing-decisions-and-verification-focus)
  - [16. Exception and Verification Traceability](#16-exception-and-verification-traceability)
  - [17. Outstanding Decisions, Maintenance and Approval](#17-outstanding-decisions-maintenance-and-approval)
    - [17.1 Resolution gates](#171-resolution-gates)
    - [17.2 Maintenance and approval](#172-maintenance-and-approval)
  - [Appendix A — Source Anchors and Reconciliation](#appendix-a--source-anchors-and-reconciliation)
    - [A.1 Approved amendment crosswalk](#a1-approved-amendment-crosswalk)
    - [A.2 Audit disposition](#a2-audit-disposition)
  - [Appendix B — Workflow / State Domain Crosswalk](#appendix-b--workflow--state-domain-crosswalk)
    - [B.1 Use case coverage index](#b1-use-case-coverage-index)
    - [B.2 Downstream ownership](#b2-downstream-ownership)
    - [B.3 Document validation record](#b3-document-validation-record)

<a id="section-00-document-control"></a>

## 00. Document Control

| Control | Value |
| --- | --- |
| Document ID | SHAAJ-WFS-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner (solo developer) |
| Repository location | `docs/03-system-analysis/workflows.md` |
| Language | English |
| Basis | Approved Document 07 blueprint; original Phases 02–07; approved Documents 01–06 |
| Approval | Approved by project owner in conversation; see [approval register](../../README.md#section-approved-documentation-baseline) |

Each workflow identifies the event that starts a transition, the conditions it must satisfy and its effects. Track
order, shipment, collection and refund states independently. The business rules and SRS govern these transitions.
Enhancement flows carry their own release priorities.

### 00.1 References and interpretation

- [Project Charter](../01-product/project-charter.md) — SHAAJ-PC-001 v1.0; project and release purpose.
- [Business Requirements](../01-product/business-requirements.md) — SHAAJ-BRD-001 v1.0; business goals and scope.
- [Business Rules & Policies](../01-product/business-rules.md) — SHAAJ-BRP-001 v1.0; authoritative rules, invariant
  statements, timings and calculation policies.
- [SRS](../02-requirements/srs.md) — SHAAJ-SRS-001 v1.1; authoritative software obligations, priorities, AC and approved
  amendment history.
- [System Analysis](system-analysis.md) — SHAAJ-SAD-001 v1.0; actor/domain models and logical analysis.
- [Use Cases](use-cases.md) — SHAAJ-UCS-001 v1.0; complete actor narratives and UC/FR/EX/AC associations.

Source Phase 04 (§4.22–4.28) defines the eight original independent domains. CR-001–008 and applicable later approved
design decisions refine those models. The original Markdown transcript `SHAAJ.md` and approved blueprint are historical
audit evidence, not extra competing normative specifications. Source anchors are in Appendix A. If a conflict is
discovered, stop the affected implementation and record a change or clarification; do not silently redefine a business
rule. Tables take precedence over simplified diagrams within this file, subject to SRS/BRP. Diagrams are
source-supported reconstructions, not recovered original graphics. Explicitly labeled elaborations describe logical
coordination of approved requirements; where an edge or business decision is missing, it remains conditional or open.

<a id="section-01-workflow-conventions-and-event-semantics"></a>

## 01. Workflow Conventions and Event Semantics

A state describes a domain object's current logical condition; an event records an accountable occurrence; a payment
position summarizes financial evidence; a UI label is a contextual projection. These are not interchangeable. State
names here do not mandate stored enum values. A transition has a current state, trigger, guard (including
authorization), effect and resulting state. Never accept a transition just because a client sends a desired status.

| Rule of interpretation | Application |
| --- | --- |
| Authorized trigger | Current resource/action permission, ownership, session/account status, MFA where applicable, and domain guards must pass. External events require trustworthy evidence and correct correlation. Doc 08 owns detailed grants. |
| Guard recheck | Revalidate the current committed state and affected balances at the point of mutation; a UI button or earlier read is not authorization. |
| Local consistency | Related local records, history, movement, commitment and required event must commit atomically where the source defines an atomic operation. |
| Idempotency | Identical operation identity and compatible payload return the recorded outcome without duplicate effect; conflicting payload is rejected. Genuine separate financial events are not duplicates. |
| Invalid transition | Reject forbidden or stale mutation, preserve current committed state; retain relevant verified evidence and audit/exception record, without inventing a successful transition. |
| Unknown external outcome | Persist/reconcile by accountable reference, retain obligations and allocations where required; do not infer failure from timeout or retry blindly. |
| Notification | A post-commit notification failure does not invalidate the business operation. |
| Time | Use elapsed deadlines as defined in BRP; reporting periods use Asia/Dhaka; working-day calendar is not yet fully defined. |

### 01.1 Independent state domains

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
concepts, not extra canonical domains. Use the source's logical state names; storage, locking and API contracts remain
separate design deliverables.

<a id="section-02-workflow-inventory-and-traceability"></a>

## 02. Workflow Inventory and Traceability

The approved blueprint introduced WF-01–21 as document-local navigation IDs only. UC suffixes below refer to UC-001–032.
Priorities are the union of associated requirements, not a new priority assignment. The grouping is not a commitment to
separate services. The original direct UC mapping is owned by UCS; FR-055 is cross-cutting.

| Workflow | Title | UC suffixes | Coverage and exceptions | Specification section | Scope |
| --- | --- | --- | --- | --- | --- |
| WF-01 | Customer identity and protected access | 001,002,003 | Register/verify, authenticate/recover, edit profile/address; guest checkout does not require account. Expired credential, invalid session, ownership and optional saved addresses. | §03.1 | M/S |
| WF-02 | Discovery and product eligibility | 004,005 | Published catalog, search/filter, variant selection and current availability. Zero-stock published is visible, not purchasable. | §03.2 | M |
| WF-03 | Cart and guest merge | 006 | Add/update/remove, revalidate current price and eligibility, idempotent merge sum/cap/notify; no reservation; preserve originals on merge failure. | §03.3 | M |
| WF-04 | Checkout and atomic placement | 007 | Validate contact/address/quote/availability, optional coupon; claim identified submission, reserve all lines, commit snapshots/order/history/outbox; payment after commit. | §04 | M/S |
| WF-05 | Online payment and recovery | 008,021,024 | Attempt creation, provider operation, trusted verification, duplicate vs genuine second payment, mismatch, expiry/unknown/late recovery/refund. | §06 | M |
| WF-06 | COD verification and expiry | 009,021 | Pending allocation, verification success or rejection, 24 elapsed-hour expiry; confirmation does not collect cash. | §06.4, 09 | M |
| WF-07 | Order access, receipt and tracking | 010,015 | Verified own-order or guest-specific access, status history/receipt and published policies; no inference between states. | §03.4 | M |
| WF-08 | Eligible cancellation | 011,021,022,023,027 | Normal pre-pack, manager-only packed exception, no physical handover, payment/booking reconciliation, release once, refund obligation. | §09 | M |
| WF-09 | Optional customer features | 013,014 | Wishlist and verified-purchase review including moderation; no inventory side effects. | §03.5 | C |
| WF-10 | Staff access and administration | 016,028,031,032 | Current role/ownership/state guards, MFA, separate privileged approval; support access, configuration and audit. | §03.6 | M/S |
| WF-11 | Catalog lifecycle | 017,018 | Draft, validate, publish/unpublish/archive; valid variants independent of stock, preserve references. | §03.2 | M |
| WF-12 | Inventory receiving and adjustment | 019,020 | Identified receipt, movement and cost; adjustment cannot violate allocations; optional low-stock thresholds. | §07 | M/S |
| WF-13 | Fulfillment preparation | 021,022 | Eligible confirmed order, start processing, verify packed items; allocation retained. | §05 | M |
| WF-14 | Booking, handover and tracking | 023,010 | One active original outbound, unknown booking lookup, actual handover consumes allocation once, verified tracking and monotonic history. | §08 | M |
| WF-15 | Delivery failure and RTO | 023,026,027 | Verified failed delivery, reattempt or returning, physical receipt and inspection, reconcile immediate obligations before order closure. | §08.4 | M |
| WF-16 | Collections and merchant settlement | 024,030 | Record verified collection, import/record settlement, match allocations, mismatch reconciliation, independent delivery/closure. | §13 | M + S/C |
| WF-17 | Return request and review | 012,025 | Verified delivered items, seven elapsed days, remaining eligibility, exception review, conditional approval/rejection. | §10 | M |
| WF-18 | Inspection and exchange | 026,023,025 | Receive/inspect, record disposition, sellable restock separately; after inspection reserve eligible same-product equal-value replacement, dispatch once or alternate/refund. | §11 | M |
| WF-19 | Refund obligation and execution | 027,024 | Commit capped amount, approved obligation + job, provider/manual evidence outside local transaction, verify or reconcile, safe retry. | §12 | M |
| WF-20 | Policy content, marketing and reporting | 029,030,015 | Publish mandatory policies independently of optional campaign/CMS, coupon validity/usage if enabled; recognize delivered sales, adjustments, collection and settlement separately. | §03.7, 13 | M/S/C |
| WF-21 | Notifications, durable recovery and audit | 001,002,007,008,009,010,011,012,021,022,023,024,025,026,027,032 | Significant events and identity messages; post-commit notification, durable scheduling, deduplicated jobs, reconciliation, manual escalation; no rollback of valid purchase on notification failure. | §14 | M |

**Release rule:** Preserve 86 M, 11 S and 3 C FRs. FR-006, 026, 081, 087, 090–093 and 095–097 are Should; FR-016, 098
and 100 are Could. FR-094 policy display and authorized policy management remain mandatory. Optional paths apply only
when included in the approved release. FR-055 covers significant order and shipment changes, with identity messages
governed by their own identity requirements. The early COD demonstration is not the full MVP. Mock payment and
Pathao sandbox and mock/manual courier are the demonstration integrations; SSLCOMMERZ sandbox is the selected external
demonstration candidate pending validation.

<a id="section-03-identity-catalog-and-cart-workflows"></a>

## 03. Identity, Catalog and Cart Workflows

### 03.1 WF-01 — Identity and protected access

UC-001–003; FR-001–008; INV-026/027; EX-020. A guest may browse and purchase without registration. Registration and
verification follow identity requirements; invalid/expired credentials do not establish verified identity. Authenticate
or recover access only through the applicable credentials; create/refresh or revoke session as specified in security
design. Before viewing/editing a protected profile or address, validate ownership and current authorization. Multiple
saved addresses are conditional on FR-006. Guest order access requires resource-specific verified authorization, never
merely an order number. Guest-to-account cart merge invokes §03.3 once after successful authentication. Historical
delivery snapshots are not modified by profile edits. Failure leaves protected resources unchanged; account recovery and
messages have their own retry path. Staff identity is separate (§03.6).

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

### 03.2 WF-02 / WF-11 — Product discovery, publication and maintenance

UC-004/005/017/018; FR-009–015, 065–073; BR-001–007. A shopper receives only eligible published catalog data, including
current variant availability and applicable size information. A valid zero-stock product may remain published; it cannot
be purchased until eligible stock exists. Catalog staff create/edit draft information, categories, collections and valid
unique SKU variants; validate required data and price before publication. Unpublish or archive using authorized catalog
operations; never destroy referenced historical purchases. Historical snapshots do not track live catalog changes.
Category classification and collection membership remain distinct. Revalidate publication and availability at checkout,
even if a previously viewed product was eligible.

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

### 03.3 WF-03 — Cart and guest merge

UC-006/002; FR-017–022; BR-010/011; CR-006; EX-021; SA-TC-014. Add, edit or remove eligible variants in a cart; show
current price and quantity conflicts. Cart contents represent intent, not a stock allocation. On login, identify the
guest merge operation, load both carts, retain eligible account-only items, include eligible guest-only items and sum
quantities for shared variants; revalidate publication and current price, cap to current availability, notify
removed/repriced/capped items. An already completed merge returns its recorded result without adding guest quantities
again. A failed merge preserves original carts for retry. A later checkout still revalidates everything; no availability
guarantee is created.

```mermaid
flowchart TD
    A[Successful login with guest cart] --> B{Merge already committed?}
    B -->|Yes| C[Return prior result]
    B -->|No| D[Combine intended quantities by SKU]
    D --> E[Revalidate eligibility price and stock]
    E --> F[Cap quantities and record notices]
    F --> G{Commit merged cart succeeds?}
    G -->|No| H[Preserve original carts for retry]
    G -->|Yes| I[Show merged cart and notices]
```

### 03.4 WF-07 — Protected order access, receipt, tracking and policies

UC-010/015; FR-040/041/047/053/094. Verify own-account access or guest-specific authorization; retrieve historical order
snapshots and receipt, order status and tracking for the authorized order only. Show separate order, payment, shipment
and after-sales status facts as applicable. A guessed order ID must not reveal protected data. If the courier view is
unavailable, show recorded progress and a recoverable failure, not an invented delivery state. Public policy information
is accessible independently of authentication and optional CMS. A read does not trigger fulfillment or alter financial
state.

### 03.5 WF-09 — Optional customer features

UC-013/014; FR-016/100 (C). If included in a later approved release, an authenticated shopper can manage a wishlist
without allocating inventory. Review submission checks verified purchase and applicable moderation; invalid eligibility
denies submission. Moderation state semantics and review policy details must be resolved before the optional feature is
built. No inventory, order or payment mutation follows a wishlist or review action.

### 03.6 WF-10 — Staff access, support and governance

UC-016/028/031/032; FR-082–089/099; CR-007; INV-028/029; EX-019; SA-TC-015/018. Authenticate staff with applicable MFA,
verify active account and current permissions for each resource action, check operation guards, then commit authorized
action and audit where required. Support views only permitted customer/order fields; support notes are S. Role
assignment must not permit self-escalation; privileged assignment requires distinct owner-authorized approval.
Revocation denies later requests even if a session remains active. Settings changes validate allowed business settings
and do not rewrite historic purchase snapshots. Audit viewing is itself protected; do not expose secrets. Document 08
owns role/action grants; Document 12 owns authentication mechanics. Denial and invalid state must not change protected
business records.

### 03.7 WF-20 — Policy content and optional marketing/reporting

UC-029/030/015; FR-090–098; BR-031–035; CR-005/008. Authorized policy content is reviewed/updated/published through the
mandatory policy capability; public users see published policy information. Campaigns, coupons, banners and dynamic
merchandising are S. When enabled, validate eligibility, dates, usage limits and a single coupon per order; calculate
discount with exact arithmetic and revalidate at order placement. Claim applicable coupon usage atomically with
successful placement. Do not retroactively reprice retained items following a return. Optional reports read
authoritative event facts (§13); CSV export is C and permitted data only. Disabling enhancements must not disable
required policy information, payment/refund/settlement records or audit. Exact policy publication version representation
remains for design.

<a id="section-04-checkout-and-atomic-order-placement"></a>

## 04. Checkout and Atomic Order Placement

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
5. After commit, return the committed order identity and initiate the selected branch. COD awaits verification (§06.4);
   online payment is a separate provider operation (§06). A missing response after commit is recovered by operation
   identity, not fresh duplicate order placement. Notifications are recoverable independently (§14).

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

<a id="section-05-order-fulfillment-state-machine"></a>

## 05. Order Fulfillment State Machine

WF-04/06/08/13–15; UC-007/009/011/021–023; FR-043–048/078–079; INV-009–016. Order is created Pending; terminal states
Cancelled and Closed cannot re-enter normal fulfillment. Eligible after-sales may proceed independently against a
delivered item of a Closed order. All transitions below retain the 15 original §4.23 rows and original guard text; added
guards/effects are effective clarifications from CRs and dependent models. All actors must be authorized; customer
cancellation is restricted by §09.

| Current state | Trigger | Next state | Original guard | Initiator / evidence | Effective guards and local effects |
| --- | --- | --- | --- | --- | --- |
| Pending | Confirm COD | Confirmed | Contact verification, valid allocation | Authorized order operator | Pending COD, verified contact/order before expiry, valid allocation; record confirmation, retain allocation, no collection inferred. |
| Pending | Verify online payment | Confirmed | Required amount verified, valid allocation | Trusted verification / authorized resolution | Verified sufficient matching funds and valid allocation, eligible order; record unique transaction and confirmation; mismatch/late/excess follow §06. |
| Pending | Cancel or expire | Cancelled | Payment reconciliation and release eligibility | Authorized cancel / expiry job | Only eligible cancellation or deadline with safe reconciliation; release once, record applicable refund obligation and history. |
| Confirmed | Start fulfillment | Processing | Order eligible for fulfillment | Authorized fulfillment staff | Confirmed eligible order; allocation retained, record processing. |
| Confirmed | Cancel | Cancelled | Authorized cancellation | Eligible customer / authorized staff | Verified access, safe payment and no handover; release allocation once and record applicable refund obligation. |
| Processing | Finish packing | Packed | All required merchandise verified | Authorized fulfillment staff | Verify required SKU quantities; record packing, no stock consumption. |
| Processing | Cancel | Cancelled | No dispatch; restore picked stock to proper location | Eligible customer / authorized staff | No actual handover; resolve picked stock and external ambiguity; release once and record applicable refund obligation. |
| Packed | Confirm handover | Shipped | Valid shipment and actual dispatch | Authorized handover / verified event | Valid original outbound shipment, actual handover and active allocation; consume stock once and record shipment/order history. |
| Packed | Exception cancellation | Cancelled | Manager authorization, confirmed no handover | Authorized manager only | No physical handover; existing courier booking cancelled or resolved, payment safe; release once and record refund obligation if applicable. |
| Shipped | Verify delivery | Delivered | Valid delivery confirmation | Verified courier / authorized staff | Original outbound delivery evidence; record delivery event, no automatic settlement. |
| Shipped | Delivery failure | Delivery Failed | Verified courier or staff event | Verified courier / authorized staff | Record failure evidence, do not restore sellable stock. |
| Delivery Failed | Courier reattempt | Shipped | Valid reattempt | Verified courier / authorized staff | Original shipment valid reattempt; no second dispatch stock consumption. |
| Delivery Failed | Merchandise returned | Returned to Origin | Physical return receipt confirmed | Authorized receipt evidence | Physical original RTO receipt, record return event; inspect before restock. |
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

A repeated transition cannot create a second effect; a stale or incompatible event records evidence if relevant but does
not regress state. Pending cannot skip to Delivered, and a Cancelled order cannot become Shipped. Closing fulfillment
does not assert that settlement is complete. The effect of a verified missing shipment intermediate event is governed by
§08; it cannot bypass required payment or inventory guards. WF-13 uses Confirmed→Processing→Packed without consuming the
allocation.

<a id="section-06-payment-position-and-payment-attempt-models"></a>

## 06. Payment Position and Payment Attempt Models

### 06.1 Overall payment position (original five concepts)

WF-05/06/16/19; UC-008/009/024/027; FR-033–039/044; INV-017–022. The following table retains the original meanings and
supplies evidence guards; exact storage/derivation precedence is a finance-design gate.

| Source position | Original meaning | Evidence and interpretation |
| --- | --- | --- |
| Unpaid | No verified payment collected | No verified collected funds; pending attempts handled separately. Confirmed COD can be Unpaid. |
| Pending | Online payment result is awaited | Awaiting a conclusive online result; not proof of payment. Unknown outcome also requires persistent reconciliation warning. |
| Paid / Collected | Required funds verified or COD collection verified | Matching sufficient verified funds or verified COD collection; not inferred from order confirmation, redirect, delivery or settlement. |
| Partially Refunded | Some collected funds refunded | Verified successful reimbursement of some collected funds; pending obligation alone does not change collected position. |
| Refunded | Entire applicable collected amount refunded | Entire applicable collected amount successfully reimbursed with verified evidence. No implied order cancellation. |

Refund Pending/Failed belong to refund records. Mismatch, excess and unmatched funds belong to reconciliation records.
Multiple pending attempts, partial collections, late/excess transactions and full refund plus a further payment can
create ambiguous projection precedence; retain underlying facts, flag exception, and defer exact derived-state algorithm
to finance design. Do not create an extra approved payment position or hide verified funds.

### 06.2 Individual payment attempt (seven original states)

A distinct attempt has its own reference, order, expected amount and currency. Source §4.24 defines meanings, not a
complete transition table. The following paths are approved-blueprint logical elaboration of those meanings and CR-001,
not a new persisted enum. A retry uses a new accountable attempt when eligible; historic failed attempts are not
overwritten.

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
| Created / Pending | Definitive provider failure | Failed | Record evidence; safe retry only within original window. |
| Created / Pending | Inconclusive outcome or timeout | Unresolved | Persist evidence, retain relevant allocation; schedule reconciliation. |
| Pending / Unresolved | Trusted definitive success or failure | Succeeded / Failed | Record verified outcome; apply eligible confirmation or safe failure path. Genuine mismatch remains exception. |
| Created / Pending / Unresolved | Reconciled deadline closure | Expired | No verified successful funds, definitive unpaid/failed or safe cancellation evidence and eligibility; deadline alone insufficient. |
| Created / Pending / Unresolved | Verified safe cancellation | Cancelled | No unresolved collection risk; record evidence; any order cancellation coordinated separately. |
| Failed | Eligible retry | New Created attempt | Prior attempt remains accountable; within remaining original window, no unknown result. |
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
historical attempts. Preserve facts and route to authorized reconciliation even if an attempt or order is already
terminal.

### 06.3 WF-05 — Online initiation, reconciliation and recovery

| Milestone | Guarded action |
| --- | --- |
| Committed order | Initial 15-minute initiation eligibility begins at order creation. Provider initialization follows local commit. |
| Before deadline | Retry only after definitive safe previous outcome and within remaining original window. |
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
deterministic provider; SSLCOMMERZ sandbox behavior, reference mapping and provider capabilities require spike
validation. No live funds.

### 06.4 WF-06 — COD verification and expiry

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

<a id="section-07-inventory-reservation-and-stock-movements"></a>

## 07. Inventory Reservation and Stock Movements

WF-04/08/12/14/18; UC-007/011/019–023/026; FR-028/037/074–081; BR-008–015; INV-001–008; EX-001/010/011/015/025.
`Available = SellableOnHand - Reserved`; `0 <= Reserved <= SellableOnHand`. Active allocations reconcile with total
reserved stock. Non-sellable and uninspected merchandise is excluded. Inventory is tracked per SKU, not product
aggregate.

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

### 07.1 Stock effects (relative quantities)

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

### 07.2 WF-12 — Receiving, adjustment and inspection disposition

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

<a id="section-08-shipment-state-machine-and-delivery-workflows"></a>

## 08. Shipment State Machine and Delivery Workflows

WF-14/15/18; UC-023/026; FR-049–054/079; EX-010/012/013; SA-TC-008/011. Source §4.26 defines ten state rows. Each
shipment has its own identity and type: Original Outbound, Return Inbound, Exchange Outbound. One primary outbound
shipment per order; separately record return/replacement movements. Creation is not physical handover. All evidence is
correlated with the specific shipment. The following retains every original adjacency row and adds guarded semantics.

| Current state | Original next permitted state | Effective trigger, guard and effects |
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

### 08.1 Type-specific effects

| Type | Handover / delivery evidence | Return evidence |
| --- | --- | --- |
| Original Outbound | Actual handover consumes order allocation and moves eligible Packed order to Shipped. Verified delivery/failure updates original order where compatible. | Original failed delivery return follows RTO; inspection and financial obligations before closing exception. |
| Return Inbound | Tracks return transport; no new original dispatch or normal order-state regression. Physical receipt at SHAAJ supports return request Received. | Failed/reversed inbound transport requires authorized resolution; exact provider event mapping and stage-specific recovery remain open. |
| Exchange Outbound | Actual handover consumes valid replacement allocation; tracks exchange resolution separately. Does not create a second original order or duplicate sale. | Replacement failure/return goes to authorized after-sales exception resolution; no automatic reopening of original order. |

Type-specific effects are derived from §4.26, CR-004 and UCS; exact inbound/replacement exception mapping is a
feature-design gate. Verified forward evidence may justify skipping missing intermediate tracking states only with audit
and current-state validation, and never to bypass physical handover, stock consumption or payment requirements. Older
evidence can be retained without regressing current state.

### 08.2 WF-14 — Booking and unknown response

Authorized operator creates eligible shipment (original order Packed), submits correlated booking to Pathao sandbox or
mock/manual adapter
outside local transaction; persist verified consignment/tracking or unresolved booking evidence. On timeout,
lookup/reconcile existing operation before any retry. A returned reference is booking evidence, not physical dispatch.
If cancellation requires booking resolution, verify no handover, cancel/resolve booking first and coordinate §09. No
live courier API is assumed. Actual handover and subsequent movement evidence follow §08.1.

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

### 08.3 Tracking and event ordering

Correlate consignment and type, verify event source, store accountable event and timestamp, validate forward transition
or authorized reattempt. A stale event after Delivered does not undo delivery. A duplicate handover cannot consume stock
twice. Contradictory evidence or ambiguous chronology requires reconciliation. FR-055 notifications are scheduled after
durable change; status updates are not themselves settlement evidence.

### 08.4 WF-15 — Failed delivery and return-to-origin

Verified original delivery failure changes the shipment and eligible order to failure state. Authorized reattempt
resumes movement without consuming stock again. If return is selected, record Returning and actual physical receipt;
only then record Returned to Origin and inspect. Determine disposition, restore sellable merchandise once where
eligible, resolve immediate payment/refund/financial obligations and close fulfillment exception. RTO is not a normal
delivered-item return; do not use the standard seven-day request eligibility to gate an undelivered parcel. No automatic
sellable restock at failure or Returning.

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

<a id="section-09-cancellation-and-expiry-coordination"></a>

## 09. Cancellation and Expiry Coordination

WF-08/06; UC-011/021–024/027; CR-001–003; FR-037/043/045/046/078/079; INV-006/014/015; EX-010; SA-TC-007–009. Eligible
customers cancel Pending, Confirmed or Processing before packing, subject to verified access and safe payment handling.
Authorized staff follow the same normal cutoff; Packed is manager-only exception, no physical handover, existing courier
booking cancelled or resolved. Shipped uses delivery exceptions, Delivered/Closed uses eligible after-sales; Cancelled
has no repeated effect. See BRP for canonical eligibility and refund policy. An unresolved payment/booking is not
permission to release stock.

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
external outcome is uncertain, block unsafe release and reconcile. Expiry and confirmation likewise recheck eligibility
atomically; confirmed allocation is retained. Cancellation may be final while refund obligation is still pending; it is
not a successful reimbursement. Restore picked merchandise location as required on eligible pre-handover cancellation;
reserved release does not create new on-hand units.

<a id="section-10-return-and-inspection-state-machine"></a>

## 10. Return and Inspection State Machine

WF-17/18; UC-012/025/026/027; FR-056–064; BR-036–040; INV-008/023–025; CR-004; EX-014–016. The eight original normal
states and three alternatives are retained. The source describes a normal sequence and guard table, not every
alternative edge. The table below elaborates only supported normal/conditional behavior; exact permitted cancellation
stages and exception re-entry require after-sales design. Do not infer a customer right to cancel at every state.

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

Cancelled remains a source-defined alternative; its allowed edges are deliberately omitted from the diagram pending
stage-specific confirmation. Exception Review is not automatic approval or closure. The quantity guard counts active,
unresolved and resolved returned quantities against purchased eligibility; repeated request submission cannot create
excess quantity rights. Actual receipt/inspection and stock disposition are distinct events. Return window and
shipping/consumer-rights exceptions are owned by BRP.

<a id="section-11-exchange-and-replacement-workflow"></a>

## 11. Exchange and Replacement Workflow

WF-18; UC-025/026/023; FR-060–062; CR-004; INV-024; EX-016. Exchange is a supporting lifecycle, not a new approved enum.
Initial review/approval does not reserve replacement stock. Receive and inspect returned goods, record disposition and
restore sellable stock if eligible. Only after successful inspection, verify an eligible equal-value variant of the same
product and safely allocate the replacement quantity. Final exchange confirmation requires allocation. Retain allocation
until actual replacement dispatch or authorized cancellation. If unavailable, offer eligible alternative or refund;
different product or unequal value uses refund and new purchase. Replacement shipment has separate type and identity;
handover consumes its allocation once, not original order stock. No duplicate full-price revenue.

```mermaid
flowchart TD
    A[Conditional exchange approval] --> B[Receive and inspect original return]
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

Closure belongs to the return request after applicable obligations are resolved. Exact replacement exception routing and
cancellation stages remain open; do not close solely because stock was reserved. Refund path uses §12 and BRP.

<a id="section-12-refund-obligation-and-execution-state-machine"></a>

## 12. Refund Obligation and Execution State Machine

WF-19; UC-027/024; FR-039/063; BR-028/030/044; INV-019/020/025; CR-005; EX-017/018; SA-TC-012/013. An obligation is the
accountable liability arising from an approved resolution, not evidence of money returned. The operation executes that
reimbursement; failures do not erase the liability. Financial cap uses verified refundable funds less succeeded refunds
and committed pending amounts; enforce item-level original eligible net value as well as transaction-level cap. Exact
BDT arithmetic, deterministic allocation, shipping refund eligibility and original per-unit values are in BRP. A
provider timeout cannot free the commitment or permit a second unverified refund.

| Source state | Meaning / transition guard |
| --- | --- |
| Requested | Record accountable refund request/obligation and correlation to order, applicable items and original financial transaction. |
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

<a id="section-13-collection-settlement-and-financial-recognition"></a>

## 13. Collection, Settlement and Financial Recognition

WF-16/20; UC-024/030/026/027; FR-038/095–098, DR-015; INV-017–022; CR-008. Settlement is the eighth original independent
domain. No full source state enum or transition table exists. The following is an evidence flow, not a newly approved
database state model.

| Evidence milestone (not enum) | Required evidence / next action |
| --- | --- |
| Collection recorded | Verified online transaction or authorized COD collection evidence tied to order/shipment; distinct from delivery. |
| Collection outstanding for settlement | Collected COD less reconciled settlement allocations; calculate from verified records. |
| Settlement received | Record accountable merchant receipt/import reference and applicable amount; not inferred from delivery. |
| Allocate and reconcile | Match eligible collection records, amounts and references; preserve verified original facts. |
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
design. Do not invent additional binding settlement statuses. COD may be collected and settlement outstanding even after
order Delivered or Closed. Report enhancement is optional, but accountable collection/settlement records are mandatory.

| Financial or business event | Recognition distinction |
| --- | --- |
| Placed / confirmed / delivered | Count respective creation, confirmation and verified delivery events, not one common timestamp. |
| Gross merchandise sales | Recognized at delivery on original merchandise value; allocated discounts reduce recognized sales. |
| Merchandise return | Recognize later approved financial adjustments; do not overwrite historical sales facts. |
| COGS / reversal | Purchase-time cost for delivered items; reverse eligible sellable return cost only with corresponding restoration. Damaged return needs separate loss/write-off treatment, not automatic reversal. |
| Cash collection / merchant settlement | Verified collection and receipt events independently. |
| Refund outstanding | Approved obligations less completed applicable refunds. |
| Reporting periods | Asia/Dhaka, start-inclusive and end-exclusive. |

BRP and SRS own calculation definitions and targets. This is operational reporting, not statutory accounting. FR-095–097
reports are S, FR-098 export C.

<a id="section-14-cross-domain-events-background-jobs-and-recovery"></a>

## 14. Cross-domain Events, Background Jobs and Recovery

WF-21; FR-055/088/099 and NFR reliability requirements; SAD-024/025; EX-022/024; SA-TC-017. Phase 05 selects
PostgreSQL-backed durable jobs and transactional outbox, not an external broker. This section records event
coordination; SDD/Database Design own queue schema, lease implementation and retries. Do not hold database transactions
across network calls.

### 14.1 Source atomic boundaries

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

The original ten atomic operations above are preserved. Additional guarded coordination for COD expiry, guest merge,
reconciliation, inspection and authorization is described in their respective sections. Provider calls occur outside
local commit; external success followed by local failure is reconciled or compensated with accountable evidence, never
assumed rolled back. All repeated operations must be safe.

### 14.2 Source job inventory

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

### 14.3 Source worker lifecycle (supporting technical model)

| State | Meaning |
| --------------- | --------------------------------------------- |
| Pending | Waiting for scheduled execution |
| Running | Claimed with an execution lease |
| Succeeded | Processing completed |
| Retry Scheduled | Recoverable failure |
| Unresolved | External outcome requires reconciliation |
| Dead Letter | Retry limit reached; operator review required |

Job delivery is at least once. A short claim transaction obtains a lease; external work executes outside it; completion
must match current lease token. Expired leases recover and stale workers cannot overwrite newer results. Recoverable
failures schedule safe retries, unknown external outcomes require reconciliation, exhausted retry budget routes to Dead
Letter/operator review. Dead Letter does not erase the business obligation. Exact retry budgets, backoff, timeout and
lease values are design gates.

### 14.4 Source domain events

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
`inventory.low_stock` is conditional on the optional feature. Durable jobs are deduplicated; dispatch of outbox event to
jobs and marking it dispatched occur in the same local transaction. Consumers must handle replay safely.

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

### 14.5 Reconciliation, compensation and presentation

| Exception class | Evidence and safe resolution |
| --- | --- |
| Unknown payment | Attempt/reference, trusted verification, retain stock while unknown; 5-minute recovery and 60-minute escalation. |
| Genuine late/excess/mismatch | Record genuine funds, compare expected amount/currency and order eligibility; recover only if safe or create applicable refund obligation. |
| Unknown courier booking | Correlate and lookup consignment before retry; resolve booking before eligible release. |
| Unknown refund | Preserve commitment and liability, query by accountable reference before retry; manual review if unresolved. |
| Notification failure | Preserve committed purchase/decision, retry separately; no duplicate business transition. |
| Worker crash / stale event | Lease recovery, idempotency and event history; reject stale mutations. |

Phase 06 §6.40–6.42 requires contextual status presentation. Order Pending and payment Pending are different; refund
processing is not order processing. Payment Refunded does not imply order Cancelled. Show unresolved payment/refund
warning persistently, not solely as a disappearing toast. Timelines represent recorded order, shipment and return
evidence; don't display fictitious progress. UI specification owns visual treatments. Protect sensitive data and audit
accountable actions; demo data retention and compliance limits remain in BRP.

<a id="section-15-combined-state-scenarios-and-decision-tables"></a>

## 15. Combined State Scenarios and Decision Tables

These are illustrative cross-domain outcomes for review, not executed tests or a universal shared state machine. A dash
means the domain is not applicable to the example, not a proposed persisted state. Use BRP eligibility tables for exact
policies; this section coordinates effects rather than copying policy ownership.

| Scenario | Order | Payment / attempt | Allocation | Shipment / after-sales / settlement |
| --- | --- | --- | --- | --- |
| Online placement committed | Pending | Awaiting result / Created or Pending | Active | No outbound handover; no settlement inferred |
| Verified matching sufficient funds | Confirmed if eligible | Paid / Succeeded | Active | Eligible fulfillment can begin |
| Online unknown beyond initiation deadline | Pending if still unresolved | Unresolved attempt, no assumed failure | Active while unknown | Staff escalation after unresolved threshold |
| Late success after safe release | Recover only if eligible; Cancelled never reopens | Genuine transaction recorded | Safely reacquire only if eligible | Refund resolution if recovery unavailable |
| Two genuine successes | Eligible confirmation only once | Both genuine transactions recorded | No duplicate allocation | Excess payment resolution |
| COD confirmation | Confirmed | Unpaid | Active | No inferred collection |
| Packed and booked | Packed | Independent | Active | Booked; manager exception guarded |
| Physical original handover | Shipped | Independent | Consumed once | Handed Over; no repeated stock movement |
| COD delivery | Delivered or later Closed | Collected only with evidence | Already consumed | Delivered; settlement may remain outstanding |
| Failed original delivery / RTO | Delivery Failed then Returned to Origin | Independent | Already consumed | Returning then physically received; inspect before sellable restoration |
| Approved exchange request | Original fulfillment unchanged | Independent | No replacement hold yet | Conditional approval; inspection follows |
| Exchange after successful inspection | Original fulfillment unchanged | No duplicate sale | New valid replacement allocation | Separate replacement shipment |
| Cancel with applicable refund | Cancelled | Refund still pending or unresolved | Released once if eligible | No original handover; liability tracked independently |
| Notification failure | Committed state retained | Committed facts retained | Committed allocation retained | Notification recovery only |

### 15.1 Competing decisions and verification focus

| Competing operation | Required outcome |
| --- | --- |
| Concurrent last-unit checkouts | One committed eligible reservation/order; loser receives availability conflict. |
| COD confirm vs expiry | One compatible outcome under current state and elapsed deadline guard. |
| Cancel vs handover | No double release/consume; physical evidence resolved before safe cancellation. |
| Refund approval vs refund approval | Combined commitments cannot exceed cap or remaining eligible net value. |
| Guest merge replay | Original guest quantities merged once; no inventory hold. |
| Old tracking vs verified delivered | Preserve old evidence without regression. |
| Staff revocation vs later request | Subsequent unauthorized action denied; actual transaction boundary verified in security design. |

<a id="section-16-exception-and-verification-traceability"></a>

## 16. Exception and Verification Traceability

All 25 original EX scenarios and 18 original SA-TC planned specifications below retain original identifiers and
statements. WF associations are analysis-derived. Tests and AC are owned by SRS/Test Specifications; no execution or
passing evidence is claimed. Related detailed AC/FR/INV mappings are in UCS and SAD.

| ID | Original scenario | Original expected response | Workflow association | Planned test anchor |
| --- | --- | --- | --- | --- |
| EX-001 | Two customers order the last SKU simultaneously | Exactly one successful reservation | WF-04 | SA-TC-001 |
| EX-002 | Customer submits checkout multiple times | Return existing order without duplication | WF-04 | SA-TC-002/003 |
| EX-003 | Price changes while customer is checking out | Require confirmation of updated price | WF-04 | SRS/UCS; extend test coverage |
| EX-004 | Product becomes unpublished during checkout | Prevent new purchase | WF-04 | SRS/UCS; extend test coverage |
| EX-005 | Customer closes browser during payment | Recover payment status independently | WF-05 | SA-TC-004 |
| EX-006 | Payment notification arrives repeatedly | Process transaction once | WF-05 | SRS/UCS; extend test coverage |
| EX-007 | Provider success arrives after reservation expiry | Safe recovery or refund resolution | WF-05 | SA-TC-004/006 |
| EX-008 | Customer pays successfully through two attempts | Record both payments and resolve excess | WF-05 | SA-TC-005 |
| EX-009 | Provider reports incorrect payment amount | Flag financial discrepancy | WF-05 | SRS/UCS; extend test coverage |
| EX-010 | Staff cancels order while another staff dispatches it | Only one compatible transition succeeds | WF-08/14 | SA-TC-008/009 |
| EX-011 | Inventory adjustment would reduce reserved stock | Reject inconsistent adjustment | WF-12 | SRS/UCS; extend test coverage |
| EX-012 | Courier creation succeeds but response times out | Reconcile without duplicate consignment | WF-14 | SRS/UCS; extend test coverage |
| EX-013 | Courier sends an older tracking event | Preserve event without regressing current state | WF-14 | SA-TC-011 |
| EX-014 | Customer requests overlapping item returns | Enforce remaining eligible quantity | WF-17 | SRS/UCS; extend test coverage |
| EX-015 | Returned merchandise is damaged | Do not increase sellable inventory | WF-18 | SA-TC-016 |
| EX-016 | Replacement variant becomes unavailable | Prevent exchange confirmation without allocation | WF-18 | SRS/UCS; extend test coverage |
| EX-017 | Two refund requests exceed remaining balance | Reject excess refund commitment | WF-19 | SA-TC-013 |
| EX-018 | Refund succeeds but provider response is lost | Reconcile before submitting another refund | WF-19 | SRS/UCS; extend test coverage |
| EX-019 | Staff permission revoked during active session | Deny subsequent unauthorized operations | WF-10 | SA-TC-018 |
| EX-020 | Customer guesses another order's identifier | Prevent unauthorized resource access | WF-01/07 | SRS/UCS; extend test coverage |
| EX-021 | Guest cart merging operation is repeated | Do not duplicate previously merged quantities | WF-03 | SA-TC-014 |
| EX-022 | Notification provider unavailable | Preserve completed business operation and retry notification | WF-21 | SA-TC-017 |
| EX-023 | Product price updated after order delivery | Preserve historical order and financial data | WF-04/11 | SRS/UCS; extend test coverage |
| EX-024 | Backup or service failure interrupts an operation | Recover without inconsistent committed records | WF-21 | SRS/UCS; extend test coverage |
| EX-025 | Staff repeats a stock receiving operation | Prevent duplicate stock increase | WF-12 | SA-TC-010 |

| ID | Original operation | Original expected outcome | Workflow association | Selected requirement / constraint links |
| --- | --- | --- | --- | --- |
| SA-TC-001 | Concurrent last-item purchase | One committed order and one reservation | WF-04 | FR-028/077; INV-001–006; AC-003 |
| SA-TC-002 | Checkout retry with same submission | Same order identifier returned | WF-04 | FR-030; INV-030 |
| SA-TC-003 | Same submission ID with changed data | Conflicting request rejected | WF-04 | FR-030; INV-030 |
| SA-TC-004 | Payment succeeds after browser closes | Payment independently recovered | WF-05 | FR-034/037; INV-017/018 |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded | WF-05 | FR-033/035; INV-017/018 |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released | WF-05 | FR-037; INV-003/006 |
| SA-TC-007 | COD confirmation exceeds 24 hours | Pending order expires and stock released | WF-06 | FR-043/078; INV-006 |
| SA-TC-008 | Cancellation and dispatch attempted concurrently | Consistent single winning transition | WF-08/14 | FR-045/046/079; INV-006/014/015 |
| SA-TC-009 | Packed cancellation without manager authorization | Rejected | WF-08 | FR-046; CR-003 |
| SA-TC-010 | Receive identical stock operation twice | Single inventory increment | WF-12 | FR-074/075/080; INV-007 |
| SA-TC-011 | Stale courier event arrives after delivery | Delivered state preserved | WF-14 | FR-052/054 |
| SA-TC-012 | Partial return after coupon discount | Correct original net purchase value refunded | WF-19 | FR-039; INV-019/020; CR-005 |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected | WF-19 | FR-039/063; INV-019 |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated | WF-03 | FR-021/022; CR-006 |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected | WF-10 | FR-084/085; CR-007 |
| SA-TC-016 | Returned item fails inspection | Sellable stock unchanged | WF-18 | FR-061; INV-008 |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable | WF-21 | FR-055; SAD-024 |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied | WF-10 | FR-084/085; INV-028 |

Additional planned verification: cover all source transition rows, forbidden backward and terminal transitions,
amount/currency mismatch, duplicate versus distinct payment, checkout partial failure, verified late success after safe
expiry, exact deadline boundaries, typed inbound/replacement shipment effects, stale lease completion, invalid
adjustments, overlapping returns, unsupported replacement, unknown refund response, partial settlement discrepancy and
persistent unresolved UX. AC-003 is the reconstructed source anchor as documented in SRS; use all applicable SRS
AC-001–034, not just the selected anchors above. Full RTM and executable verification will be completed in Documents
20–21 and code/CI.

<a id="section-17-outstanding-decisions-maintenance-and-approval"></a>

## 17. Outstanding Decisions, Maintenance and Approval

### 17.1 Resolution gates

| Open area | Owner / resolution stage | Restriction until resolved |
| --- | --- | --- |
| Overall payment projection and late historic attempt representation | Project Owner / finance and Database Design | Preserve genuine transaction facts and exception; no speculative enum precedence. |
| Settlement state representation, partial allocations and reversals | Finance design / Documents 10–11 | No automatic settlement from delivery; model evidence, not unverified states. |
| Return cancellation stages and exception review re-entry | After-sales feature analysis / Project Owner | Do not enable unsupported cancellation transitions or release eligibility unsafely. |
| Refund retry identity and commitment release detail | Finance feature design and provider spike | No blind repeat transfer or release of unresolved commitment. |
| Exact deadline boundary and concurrent guard semantics | Database/application design and tests | Use source elapsed-time policy; test equality/races before affected feature acceptance. |
| Courier event mapping, forward evidence and typed inbound/replacement exceptions | Fulfillment design / mock-manual integration validation | No inferred physical handover or backward regression. Live courier deferred. |
| Delivery-zone data, working-day calendar, settings ranges | Relevant settings/delivery feature before implementation | Do not hardcode invented zones or promise guaranteed delivery. |
| Per-unit residual rounding and exceptional shipping refund detail | Financial calculation design | Exact deterministic policy and cap required; unresolved cases need approved clarification. |
| Job lease, polling, backoff, retry limits | SDD/DB design and durable-jobs spike | Do not claim exactly-once external side effects. |
| Permission and approval matrix, session/MFA mechanics | Documents 08/12 | Do not infer grants from job title; deny by default. |
| Sandbox provider capability/reference validation | SPIKE-004 / integration design | Mock is primary; no real payment or merchant launch claim. |
| Data deletion, legal retention, tax and statutory obligations | Security/Operations and commercial review | Demo uses synthetic data; commercial launch outside validated scope. |

### 17.2 Maintenance and approval

Update this document only when an approved behavioral transition, workflow coordination or source amendment changes.
Change proposals identify affected BRP/SRS IDs, use cases, transition guards, data/API design, tests and user-facing
behavior; record approval and update the authoritative owner before dependent documents. A local WF label is not a new
FR. Keep the diagrams consistent with tables; implementation and evidence belong to code, migrations, tests and CI.
Track ongoing issues in the Risk & Decision Register rather than repeatedly copying full registers.

Version 1.0 consolidates the approved analysis baseline and workflow blueprint. No new binding policy, physical state
enum or security grant is introduced. No provider validation or runtime test execution is claimed.

<a id="section-appendix-a-source-anchors-and-reconciliation"></a>

## Appendix A — Source Anchors and Reconciliation

Original source references below use physical line ranges in `SHAAJ.md`; section labels are the stable semantic anchors.
The approved blueprint is a historical review artifact, not another maintained specification.

| Source sections | Line range | Treatment |
| --- | --- | --- |
| 3.15–3.17 (exclusive end) | L2628–2698 | Original payment and order baseline; CR-001–003 override narrower wording |
| 4.6–4.17 (exclusive end) | L4101–4444 | Use case relationships, ten selected narratives, activity and sequence descriptions |
| 4.19–4.22 (exclusive end) | L4532–4591 | Logical DFD context; SAD remains authoritative |
| 4.22–4.29 (exclusive end) | L4592–4789 | Eight independent domains and original state definitions/transitions; combined simulator illustrative |
| 4.33–4.39 (exclusive end) | L4873–4969 | Snapshots and five eligibility decision tables; BRP owns policy |
| 4.39–4.43 (exclusive end) | L4970–5075 | 30 invariants; reference BRP, do not reproduce |
| 4.45–4.52 (exclusive end) | L5174–5404 | Expiry, cancellation, exchange, money, cart, reporting, retention decisions |
| 4.53–4.58 (exclusive end) | L5441–5601 | 25 exceptions, recovery principles, 18 planned tests and partial traceability |
| 4.58–4.59 (exclusive end) | L5602–5652 | 25 analysis decisions and eight amendments |
| 5.17–5.18 (exclusive end) | L6437–6590 | Planned entity lifecycles and related records; not executable schema |
| 5.21–5.26 (exclusive end) | L6709–6899 | Atomicity, locking, order algorithm, idempotency; design cross-reference |
| 5.34–5.39 (exclusive end) | L7339–7504 | Payment, courier, refund, 12 jobs, six worker states, 13 event names |
| 6.40–6.42 (exclusive end) | L10008–10078 | Domain-specific status presentation and persistent warnings |
| 7.52–7.53 (exclusive end) | L12350–12373 | MVP acceptance, mock/sandbox boundaries and actual evidence pending |

### A.1 Approved amendment crosswalk

Original CR target sets remain unchanged. Workflow links are derived; SRS v1.1 owns effective requirement wording and
amendment history.

| ID | Original target set | Source / workflow | Effective interpretation |
| --- | --- | --- | --- |
| CR-001 | FR-033–037, FR-044 | 4.45; WF-05/08 | 15-minute initiation window, 5-minute reconciliation, 60-minute unresolved escalation; preserve late/excess; no terminal reopen. |
| CR-002 | FR-043, 078 | 4.46; WF-06 | 24 elapsed-hour pending COD; confirmation/expiry race; confirmed stock held. |
| CR-003 | FR-045, 046 | 4.47; WF-08/14 | Manager-only Packed cancellation, no handover and resolved booking; safe payment checks. |
| CR-004 | FR-057, 060–063 | 4.47; WF-17–19 | Quantity eligibility, successful inspection, equal-value replacement, fallback/refund obligation. |
| CR-005 | FR-026, 027, 039, DR-010 | 4.48; WF-04/19 | Exact BDT, half-up, largest remainder stable tie; original allocated net refund; cap includes pending. |
| CR-006 | FR-021, 022 | 4.49; WF-03 | Idempotent cart merge; cap, revalidate, notify; no reservation. |
| CR-007 | FR-084, 085 | 4.43–44; WF-10/21 | Deny by default, resource/current-state authorization and MFA, separate owner-authorized privilege approval. |
| CR-008 | FR-095–097, DR-015 | 4.50; WF-16/20 | Delivery-based sales, later adjustments, purchase-time COGS, sellable reversal, independent collection/settlement, Asia/Dhaka periods. |

### A.2 Audit disposition

The 30 blueprint audit findings are carried forward below. Their resolution approaches are reflected in the indicated
sections, but no runtime validation or speculative closure is implied. Open design/implementation prerequisites remain
in §17.1.

| Finding | Risk | Source | Observation | Treatment from approved blueprint | Specification reference |
| --- | --- | --- | --- | --- | --- |
| A07-01 | High | 4.22 | Eight domains listed but not all complete transition specs | Preserve eight; use explicit source rows, flag elaborated edges and supporting lifecycles. | §01/05–13 |
| A07-02 | High | 3.16/4.23; CR-003 | Packed cancellation differs across phases | Use approved manager exception with booking/payment safeguards; deny customer transition. | §05/09 |
| A07-03 | High | 4.23/4.28 | Closed vs Cancelled and after-sales | Terminal for normal fulfillment only; eligible after-sales independent; no reopen. | §05/10 |
| A07-04 | High | 4.24/4.45 | Attempt expiry mistaken for stock release | 15-minute initiation only, hold unknown, reconcile 5m, escalate 60m; safe release only. | §06/09 |
| A07-05 | High | 4.24/4.45 | Late success vs historic attempt terminal state | Preserve verified transaction and exception; representation of historic attempt status needs finance design. | §06/17 |
| A07-06 | High | 4.24/5.17 | Overall payment position lacks derivation precedence for multiple attempts/excess | Keep five source positions; explicitly mark ambiguous derived-position cases, finance design decides exact mapping. | §06/17 |
| A07-07 | High | 4.9/5.34 | Duplicate event vs second genuine payment | Dedup same transaction; keep distinct successes, resolve excess. | §06 |
| A07-08 | High | 4.46/5.37 | COD confirm and expiry can race | Guard both by current state, deadline and active allocation; exact boundary handling checked during implementation. | §06/09/17 |
| A07-09 | High | 4.25/5.21 | Reservation lifecycle text not complete table | Explicit Active→terminal guards/deltas; no reactivation; eligible recovery uses new accountable allocation. | §07 |
| A07-10 | High | 4.23/4.26 | Booking, packing and physical handover conflated | Different events; consume only actual applicable outbound handover. | §07/08 |
| A07-11 | High | 4.26/5.17 | Shipment types share generic model; original order update unsafe for exchange/inbound | Type-specific effects; original outbound drives normal order fulfillment, replacement/return drive own cases. | §08 |
| A07-12 | High | 4.26/4.53 | Out-of-order and missing provider events | Record stale evidence without regression; permit verified forward bypass only with guards/audit; exact provider mapping pending. | §08/17 |
| A07-13 | High | 4.47/5.35 | Courier booking timed out but may have succeeded | Lookup/reconcile before retry, resolve booking before eligible cancellation; Pathao sandbox or mock/manual. | §08 |
| A07-14 | High | 4.23/4.38 | RTO vs delivered-item return | Separate failed delivery/return-to-origin from normal eligible return; inspection for both. | §08/10 |
| A07-15 | High | 4.27/4.38 | Return alternatives listed without all allowed edges | Explicit normal guards; unresolved cancellation/exception-review transitions marked for feature design, no invented policy. | §10/17 |
| A07-16 | High | 4.15/4.47; CR-004 | Approval may be mistaken for replacement reservation | Conditional approval; post-inspection reserve; equal-value same product; alternate/refund on stock failure. | §11 |
| A07-17 | High | 4.27/5.36 | Refund obligation and execution may be conflated | Separate liability and operation; refund failed/unresolved retains liability/commitment until safely resolved. | §12 |
| A07-18 | High | 4.48/5.36 | Refund timeout/retry and concurrent commitment | Cap includes pending; verify by reference before retry; retry identity and attempt representation pending finance design. | §12/17 |
| A07-19 | High | 4.22/4.50 | Settlement named without complete states | Evidence-based milestone diagram; explicitly defer enum/partial allocation/reversal details; never infer from delivery. | §13/17 |
| A07-20 | High | 4.49; CR-006 | Cart merging repeated or partly failed | Sum/cap/revalidate, preserve original on failure, no stock hold. | §03 |
| A07-21 | Medium | 4.34/FR-072 | Zero stock vs valid sellable variant | Allow complete published product with zero stock; block purchase of unavailable variant. | §03 |
| A07-22 | High | 4.54/5.21/5.24 | External operations cannot roll back with local transaction | Show commit boundary; reconciliation/compensation; durable event scheduling. | §04/14 |
| A07-23 | High | 5.37/5.38 | At-least-once jobs may be treated as exactly-once effects | Separate worker state from business state, dedup/lease guards; no duplicate side effects. | §14 |
| A07-24 | Medium | 4.53 EX-022/FR-055 | Notification failure treated as order failure | Post-commit notification retry; no purchase rollback. | §14 |
| A07-25 | High | CR-007/4.44 | Role alone may be mistaken for transition authority | Current resource-level permission, state/ownership and MFA, no invariant bypass; Doc 08 grants. | §01/03/17 |
| A07-26 | Medium | 6.40 | Same label in several domains; payment/refund confusion | Domain-specific status projection and persistent unresolved warning; no single universal status. | §14 |
| A07-27 | Medium | 4.50/CR-008 | Report period/event recognition ambiguity | Delivered sales and later adjustments; collection/settlement separate; Asia/Dhaka start-inclusive end-exclusive. | §13 |
| A07-28 | Medium | 4.59/4.60 | Source graphical artifacts missing/incomplete | Source-supported Mermaid reconstruction; rendering verification if tooling available; disclose limitations. | §00/17 |
| A07-29 | Medium | 7.7/7.52 | Optional promotions/reports may become mandatory by workflow grouping | Keep FR priorities, mandatory policy content distinct; feature flags/conditional branches only. | §02/03 |
| A07-30 | Medium | BRP/SRS/UCS open issues | Delivery calendar, zone data, unit residual allocation, provider evidence, config ranges remain incomplete | Reference existing open issues; feature-level blockers before dependent implementation; no speculative closure. | §17 |

<a id="section-appendix-b-workflow-state-domain-crosswalk"></a>

## Appendix B — Workflow / State Domain Crosswalk

The following source-supported association table links the original eight domains to upstream and downstream artifacts.
These associations do not alter original FR priorities or the detailed RTM.

| Original domain | Source states/positions | Trace references | Effective model |
| --- | --- | --- | --- |
| Order | Pending; Confirmed; Processing; Packed; Shipped; Delivery Failed; Returned to Origin; Delivered; Cancelled; Closed | UC-007/009/011/021–023; FR-043–048/078–079; INV-009–016; SA-TC-007–009 | §05 |
| Payment position | Unpaid; Pending; Paid / Collected; Partially Refunded; Refunded | UC-008/024/027; FR-033–039/044; INV-017–022 | §06.1 |
| Payment attempt | Created; Pending; Succeeded; Failed; Unresolved; Expired; Cancelled | UC-008/024; FR-033–037/044; CR-001; EX-005–009; SA-TC-004–006 | §06.2–06.3 |
| Reservation | Active; Consumed; Released; Expired | UC-007/011/019–023/026; FR-028/037/078/079; INV-001–008 | §07 |
| Shipment | Created; Booked; Handed Over; In Transit; Out for Delivery; Delivered; Delivery Failed; Returning; Returned to Origin; Cancelled | UC-023/026; FR-049–054/079; EX-010/012/013; SA-TC-008/011 | §08 |
| Return request | Requested; Under Review; Approved; Awaiting Return; Received; Inspected; Resolution Pending; Closed; Rejected; Cancelled; Exception Review | UC-012/025/026/027; FR-056–064; CR-004; INV-023–025 | §10 |
| Refund execution | Requested; Approved; Processing; Succeeded; Rejected; Failed; Unresolved; safely Cancelled | UC-027/024; FR-039/063; CR-005; EX-017/018; INV-019/025 | §12 |
| Settlement | Independent receipt and reconciliation of funds; no approved enumerated state set | UC-024/030; FR-038/095–097; CR-008; INV-022 | §13 |

### B.1 Use case coverage index

Every UC is mapped to at least one WF. Direct original FR associations remain in UCS §3; FR-055 is explicitly
cross-cutting. This index is for workflow navigation, not another owner of the full RTM.

| UC | Original title | Original direct FR mapping | Priority mix | Workflow groups |
| --- | --- | --- | --- | --- |
| UC-001 | Register and verify account | FR-001, 003 | M | WF-01, WF-21 |
| UC-002 | Authenticate customer | FR-002, 004, 008 | M | WF-01, WF-21 |
| UC-003 | Manage profile and addresses | FR-005, 006 | M/S | WF-01 |
| UC-004 | Browse and discover products | FR-009–014 | M | WF-02 |
| UC-005 | View product and select variant | FR-015 | M | WF-02 |
| UC-006 | Manage shopping cart | FR-017–022 | M | WF-03 |
| UC-007 | Complete checkout and place order | FR-007, 023–030 | M/S | WF-04, WF-21 |
| UC-008 | Complete online payment | FR-032–037 | M | WF-05, WF-21 |
| UC-009 | Place Cash on Delivery order | FR-031, 043 | M | WF-06, WF-21 |
| UC-010 | Access order history and tracking | FR-040, 041, 047, 053 | M | WF-07, WF-14, WF-21 |
| UC-011 | Cancel eligible order | FR-046, 078 | M | WF-08, WF-21 |
| UC-012 | Request return or exchange | FR-056–058, 064 | M | WF-17, WF-21 |
| UC-013 | Manage wishlist | FR-016 | C | WF-09 |
| UC-014 | Submit verified product review | FR-100 | C | WF-09 |
| UC-015 | View business policies | FR-094 | M | WF-07, WF-20 |
| UC-016 | Authenticate staff | FR-082, 085 | M | WF-10 |
| UC-017 | Manage products and variants | FR-065, 068–073 | M | WF-11 |
| UC-018 | Manage categories and collections | FR-066, 067 | M | WF-11 |
| UC-019 | Receive inventory | FR-074, 075, 080 | M | WF-12 |
| UC-020 | Adjust and monitor inventory | FR-076, 077, 080, 081 | M/S | WF-12 |
| UC-021 | Review and confirm orders | FR-042–044 | M | WF-05, WF-06, WF-08, WF-13, WF-21 |
| UC-022 | Process and pack orders | FR-045, 048 | M | WF-08, WF-13, WF-21 |
| UC-023 | Dispatch and manage shipments | FR-049–052, 054, 079 | M | WF-08, WF-14, WF-15, WF-18, WF-21 |
| UC-024 | Reconcile payment and COD settlement | FR-033–035, 038 | M | WF-05, WF-16, WF-19, WF-21 |
| UC-025 | Review return and exchange requests | FR-059, 064 | M | WF-17, WF-18, WF-21 |
| UC-026 | Inspect returns and manage replacement | FR-060–062 | M | WF-15, WF-18, WF-21 |
| UC-027 | Process refund | FR-039, 063 | M | WF-08, WF-15, WF-19, WF-21 |
| UC-028 | Manage customers and support | FR-086, 087 | M/S | WF-10 |
| UC-029 | Manage promotions and content | FR-090–094 | M/S | WF-20 |
| UC-030 | View business reports | FR-095–098 | S/C | WF-16, WF-20 |
| UC-031 | Manage staff, roles and settings | FR-083–085, 089 | M | WF-10 |
| UC-032 | Monitor audit history | FR-088, 099 | M | WF-10, WF-21 |

### B.2 Downstream ownership

| Artifact | Workflow handoff |
| --- | --- |
| Document 08 — Authorization | Exact resource/action/actor grants, approval conditions and AUTH rules; workflow guards remain binding. |
| Documents 09–13 — Architecture, database, API, security, ADR | Physical state representation, transaction/locking implementation, provider adapter contracts, operation identity and security enforcement. |
| Documents 15–16 — UI/UX and Design System | Independent status presentation, progress, warnings, recoverable user actions and accessibility. |
| Documents 17–19 — Planning, backlog, risks/decisions | Feature-level resolution of open gates, provider spikes and release applicability. |
| Documents 20–21 — Traceability and Test Plan | Full requirement/UC/transition/EX/AC/test coverage, negative and concurrency verification, release evidence. |

### B.3 Document validation record

Structural checks compare original source tables and IDs, workflow groups and UC associations, Markdown fences, row
shapes and relative links. These checks concern document completeness, not correctness of runtime software. Mermaid
diagrams are reconstructed from source-supported behavior and structurally checked; rendered output and actual
application/provider behavior remain untested. Source-defined normal transitions are retained, with proposed logical
elaboration distinguished from unresolved alternatives. Final project owner approval is pending.
