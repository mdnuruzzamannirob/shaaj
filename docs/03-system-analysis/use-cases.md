# SHAAJ — Use Case Specifications

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-UCS-001 |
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

- [1. Conventions](#1-conventions)
  - [1.1 Actors and release applicability](#11-actors-and-release-applicability)
  - [1.2 Flows and branch identifiers](#12-flows-and-branch-identifiers)
  - [1.3 Shared safety and access guarantees](#13-shared-safety-and-access-guarantees)
- [2. Use-Case Index and Relationships](#2-use-case-index-and-relationships)
  - [2.1 Customer and staff goals](#21-customer-and-staff-goals)
  - [2.2 Use-case relationships](#22-use-case-relationships)
- [3. Customer Use Cases](#3-customer-use-cases)
  - [3.1 Identity, discovery and cart](#31-identity-discovery-and-cart)
  - [3.2 Checkout, payment and tracking](#32-checkout-payment-and-tracking)
  - [3.3 Cancellation and after-sales](#33-cancellation-and-after-sales)
  - [3.4 Saved items, reviews and policy information](#34-saved-items-reviews-and-policy-information)
- [4. Staff Use Cases](#4-staff-use-cases)
  - [4.1 Staff access, catalog and inventory](#41-staff-access-catalog-and-inventory)
  - [4.2 Orders, fulfillment and finance](#42-orders-fulfillment-and-finance)
  - [4.3 Support, administration and audit](#43-support-administration-and-audit)
- [5. Shared Exceptions and Verification](#5-shared-exceptions-and-verification)
  - [5.1 Cross-cutting business behavior](#51-cross-cutting-business-behavior)
  - [5.2 Verification design](#52-verification-design)
- [6. Open Flow Decisions](#6-open-flow-decisions)
- [References](#references)

## 1. Conventions

### 1.1 Actors and release applicability

Actors and responsibilities are defined in [System Analysis](system-analysis.md#22-actors-and-external-systems) . M
means mandatory v1.0 scope, S planned v1.1 enhancement and C optional v1.2 enhancement. These labels identify software
releases; this document is version 1.0. Mixed cases enable only applicable branches. The SRS controls exact priority.

### 1.2 Flows and branch identifiers

Each case defines its goal, participants, trigger, preconditions, main path, alternatives, exceptions and outcomes.
UC-nnn-Ax and UC-nnn-Ex identify case-local branches. ALT-007-xx and EX-007-xx remain checkout branch IDs; EX-nnn
identifies a global analysis exception. The step column points to the relevant main-path step or steps.

Preconditions include current identity, ownership, permission, MFA where applicable and state guards. A branch
reaching a protected action must pass its own guards. Detailed operation identities and wire
contracts are resolved in API Design.

### 1.3 Shared safety and access guarantees

Every protected action checks current identity/session/account status, actual role/permission, ownership or resource
scope, and business state/action guards; deny by default (FR-085, CR-007). Require applicable staff MFA and separate
owner-authorized approval for privileged assignments. Revocation affects subsequent requests. Guest order access is
verified and order-specific. Public catalog and policy access do not expose unpublished records or private data. For
each case below, these common checks are part of its preconditions where applicable; a read grant does not authorize a
write. All mutation paths preserve required business/audit history and atomic consistency; errors do not disclose
another customer's protected data. External uncertainty may require a durable unresolved state rather than
rollback of real-world effects.

A failed local atomic operation leaves no partial committed business effects. A completed external effect remains
accountable through reconciliation. After a successful commit, notification failure does not invalidate the purchase.

## 2. Use-Case Index and Relationships

### 2.1 Customer and staff goals

| ID | use case | direct FR mapping | Priority mix | Narrative provenance |
| --- | --- | --- | --- | --- |
| [UC-001](#uc-001) | Register and verify account | FR-001, 003 | M | Register only; elaborated here |
| [UC-002](#uc-002) | Authenticate customer | FR-002, 004, 008 | M | Register only; elaborated here |
| [UC-003](#uc-003) | Manage profile and addresses | FR-005, 006 | M/S | Register only; elaborated here |
| [UC-004](#uc-004) | Browse and discover products | FR-009–014 | M | Register only; elaborated here |
| [UC-005](#uc-005) | View product and select variant | FR-015 | M | Register only; elaborated here |
| [UC-006](#uc-006) | Manage shopping cart | FR-017–022 | M | Register only; elaborated here |
| [UC-007](#uc-007) | Complete checkout and place order | FR-007, 023–030 | M/S | (selected) |
| [UC-008](#uc-008) | Complete online payment | FR-032–037 | M | (selected) |
| [UC-009](#uc-009) | Place Cash on Delivery order | FR-031, 043 | M | (selected) |
| [UC-010](#uc-010) | Access order history and tracking | FR-040, 041, 047, 053 | M | Register only; elaborated here |
| [UC-011](#uc-011) | Cancel eligible order | FR-046, 078 | M | (selected) |
| [UC-012](#uc-012) | Request return or exchange | FR-056–058, 064 | M | Register only; elaborated here |
| [UC-013](#uc-013) | Manage wishlist | FR-016 | C | Register only; elaborated here |
| [UC-014](#uc-014) | Submit verified product review | FR-100 | C | Register only; elaborated here |
| [UC-015](#uc-015) | View business policies | FR-094 | M | Register only; elaborated here |
| [UC-016](#uc-016) | Authenticate staff | FR-082, 085 | M | Register only; elaborated here |
| [UC-017](#uc-017) | Manage products and variants | FR-065, 068–073 | M | (selected) |
| [UC-018](#uc-018) | Manage categories and collections | FR-066, 067 | M | Register only; elaborated here |
| [UC-019](#uc-019) | Receive inventory | FR-074, 075, 080 | M | (selected) |
| [UC-020](#uc-020) | Adjust and monitor inventory | FR-076, 077, 080, 081 | M/S | Register only; elaborated here |
| [UC-021](#uc-021) | Review and confirm orders | FR-042–044 | M | Register only; elaborated here |
| [UC-022](#uc-022) | Process and pack orders | FR-045, 048 | M | Register only; elaborated here |
| [UC-023](#uc-023) | Dispatch and manage shipments | FR-049–052, 054, 079 | M | (selected) |
| [UC-024](#uc-024) | Reconcile payment and COD settlement | FR-033–035, 038 | M | Register only; elaborated here |
| [UC-025](#uc-025) | Review return and exchange requests | FR-059, 064 | M | (selected) |
| [UC-026](#uc-026) | Inspect returns and manage replacement | FR-060–062 | M | (selected) |
| [UC-027](#uc-027) | Process refund | FR-039, 063 | M | (selected) |
| [UC-028](#uc-028) | Manage customers and support | FR-086, 087 | M/S | Register only; elaborated here |
| [UC-029](#uc-029) | Manage promotions and content | FR-090–094 | M/S | Register only; elaborated here |
| [UC-030](#uc-030) | View business reports | FR-095–098 | S/C | Register only; elaborated here |
| [UC-031](#uc-031) | Manage staff, roles and settings | FR-083–085, 089 | M | Register only; elaborated here |
| [UC-032](#uc-032) | Monitor audit history | FR-088, 099 | M | Register only; elaborated here |

99 FRs occur directly in the use-case register; FR-055 is cross-cutting and explicitly associated with significant
order/shipment changes and relevant events in UC-001, UC-002, UC-007–012 and UC-021–027, in the applicable business
workflow. Account verification and recovery messages are also governed by their own identity requirements. All 100 FRs
are accounted for; this is not evidence of implementation or full NFR/DR/EIR verification.

### 2.2 Use-case relationships

| Base use case | Relationship | Related use case |
| ----------------------- | ------------------------------- | ----------------------------------------- |
| UC-007 — Place Order | Mandatory included behavior | Validate price, address and reserve stock |
| UC-008 — Online Payment | Conditional checkout branch | UC-007 |
| UC-009 — COD Order | Conditional checkout branch | UC-007 |
| UC-023 — Dispatch | Requires completed prerequisite | UC-022 |
| UC-026 — Inspect Return | Requires approved return | UC-025 |
| UC-027 — Refund | Conditional resolution | UC-011, UC-026 |

Relationships are logical dependencies/conditional branches, not automatically UML include/extend or separate
services. Reference SAD for logical context diagrams. UC-007 owns order placement, UC-008/009 payment branches; UC-021
owns operational confirmation queue. UC-011 owns cancellation, UC-022 packing, UC-023 shipment; UC-024 reconciliation,
UC-025 review, UC-026 inspection/allocation, UC-027 financial refund. A shared operation has one accountable effect,
not two independent implementations.

## 3. Customer Use Cases

### 3.1 Identity, discovery and cart

#### UC-001

**Title:** Register and verify account

**Goal:** Register a customer account and verify email ownership.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001. **Supporting actor(s):** ACT-014.

**Trigger:** Guest submits email and password.

**Preconditions:** Registration request; unique email/password required. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Guest submits email and password.
2. System validates the supplied information and unique email.
3. System creates the account with verification not yet completed and initiates an ownership-verification message.
4. Customer presents the verification credential.
5. System verifies the credential and records email ownership only when proof is valid.
6. Customer can proceed to UC-002 subject to applicable identity policy.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-001-A1 | 4 | Verification is not completed in the same visit — retain accurate unverified status; allow the approved verification path when available. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-001-E1 | 2 | Invalid input or existing email — reject creation of another account; return an appropriate safe response. |
| UC-001-E2 | 5 | Expired, invalid or repeated credential — do not create a second account or grant verification without proof. |
| UC-001-E3 | 3 | Message delivery fails — retain the actual account/verification state; use the approved delivery recovery path, without claiming that verification occurred. |

**Successful postconditions:** Account creation and verification distinguished; invalid input has no unintended account
mutation.

**Handoffs:** UC-002.

**Requirements:** FR-001, 003. **Effective FR priorities:** FR-001 (M), FR-003 (M).

**Related constraints and planned verification:** FR-055 where applicable; NFR security; AC not individually assigned;
propose verification/duplicate/expiry checks. Verify the observable success and exception paths against the linked
requirements; new executable tests are pending.

**Open design details:** Email normalization, credential lifetime and resend rules in security design.

#### UC-002

**Title:** Authenticate customer

**Goal:** Establish and terminate authorized customer access; recover or change credentials safely.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** ACT-014.

**Trigger:** Customer requests login with email and password.

**Preconditions:** Login, logout, recovery or password change; appropriate identity/proof. Applicable Section 1.3
checks and
branch eligibility apply.

##### Main success path

1. Customer requests login with email and password.
2. System checks credentials and applicable account status and grants a customer session only when eligible.
3. If a guest cart exists, invoke UC-006 to merge it; show any merge notices.
4. Customer accesses permitted account resources.
5. Customer requests logout; system terminates the applicable session.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-002-A1 | 1 | Password recovery — accept the recovery request, deliver the secure recovery credential through the approved channel, verify proof and expiry, accept the new password and invalidate applicable existing sessions; return to login. |
| UC-002-A2 | 4 | Password change — validate authorized change and applicable proof; update credentials and invalidate existing sessions as required by FR-008. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-002-E1 | 2 | Invalid credentials or ineligible account — deny session creation; do not disclose private account details. |
| UC-002-E2 | 1 | Invalid/expired recovery proof — reject password reset. |
| UC-002-E3 | 3 | Cart merge fails — preserve both carts for safe retry; do not report a successful merge. |
| UC-002-E4 | 4 | Expired or revoked session — deny protected operation and require eligible authentication. |

**Successful postconditions:** Only eligible customer session active; recovery/password changes invalidate applicable
sessions.

**Handoffs:** UC-006, UC-003.

**Requirements:** FR-002, 004, 008. **Effective FR priorities:** FR-002 (M), FR-004 (M), FR-008 (M).

**Related constraints and planned verification:** FR-021/022, FR-055 relevant events; NFR security; SA-TC-014 related
merge. Verify the observable success and exception paths against the linked requirements; new executable tests are
pending.

**Open design details:** Exact session/token behavior in Security Design; never conflate customer and staff audiences.

#### UC-003

**Title:** Manage profile and addresses

**Goal:** Maintain own customer profile and, when enabled, saved delivery addresses.

**Release applicability:** M/S (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-002. **Supporting actor(s):** None.

**Trigger:** Customer requests own profile.

**Preconditions:** Profile or saved-address request; own authenticated account. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Customer requests own profile.
2. System verifies account ownership and displays permitted fields.
3. Customer submits changes to supported profile fields.
4. System validates changes and persists only authorized fields.
5. System displays the updated profile without altering prior order snapshots.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-003-A1 | 3 | Multiple addresses (S, FR-006 enabled) — add, view, edit or remove permitted saved addresses; validate address and ownership, retain historical order address snapshots. |
| UC-003-A2 | 3 | Address book disabled — continue profile management; one-off checkout delivery address remains available through UC-007. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-003-E1 | 2 | Another account or invalid session — deny without exposing private data. |
| UC-003-E2 | 4 | Invalid profile or address — report validation failure; retain prior valid data. |

**Successful postconditions:** Permitted profile data updated without changing historical orders.

**Handoffs:** UC-007, UC-010.

**Requirements:** FR-005, 006. **Effective FR priorities:** FR-005 (M), FR-006 (S).

**Related constraints and planned verification:** BR-020; INV-016,026; AC-017 related history; propose ownership checks.
Scenario-level AC index: AC-017.

**Open design details:** Saved addresses S; one-off checkout address remains M; exact field validation in API/UX.

#### UC-004

**Title:** Browse and discover products

**Goal:** Discover published merchandise through navigation, search, filters and sorting.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** None.

**Trigger:** Shopper opens the storefront homepage.

**Preconditions:** Homepage, category, collection, search or filter request. Applicable Section 1.3 checks and branch
eligibility
apply.

##### Main success path

1. Shopper opens the storefront homepage.
2. System displays public navigation and eligible featured merchandise.
3. Shopper browses a category or collection or submits product keywords.
4. System retrieves only eligible published results.
5. Shopper applies category, price, size, color or availability filters and price/newest sort as desired.
6. System returns the matching ordered results and preserves the chosen discovery context; shopper can open UC-005.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-004-A1 | 4 | No matches — display an empty result and allow refinement of criteria. |
| UC-004-A2 | 4 | Published zero-stock product — display as unavailable where consistent with selected availability filter; it is not purchasable. |
| UC-004-A3 | 2 | Dynamic featured-content administration disabled — public featured content still works using the approved baseline. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-004-E1 | 5 | Invalid filter or sort — report or safely handle invalid input without exposing unpublished products. |
| UC-004-E2 | 4 | Unavailable public listing/search service — indicate failure rather than an invented result; permit retry. |

**Successful postconditions:** Read-only results restricted to published products; no reservation.

**Handoffs:** UC-005, UC-015.

**Requirements:** FR-009–014. **Effective FR priorities:** FR-009 (M), FR-010 (M), FR-011 (M), FR-012 (M),
FR-013 (M), FR-014 (M).

**Related constraints and planned verification:** BR-003/004/007; AC-001/002 related; US-001. Scenario-level AC index:
AC-030.

**Open design details:** Precise variant filter conjunction, search ranking, pagination in API design; static featured
content M.

#### UC-005

**Title:** View product and select variant

**Goal:** Show accurate merchandise information and enable eligible variant selection.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** None.

**Trigger:** Shopper opens a product from discovery or its public link.

**Preconditions:** Open product and select variant. Applicable Section 1.3 checks and branch eligibility apply.

##### Main success path

1. Shopper opens a product from discovery or its public link.
2. System checks publication eligibility and returns descriptions, images, prices, fabric and applicable size guide.
3. System displays variant attributes and current availability.
4. Shopper selects the desired size/color and quantity.
5. System presents current price and availability for that selection.
6. If eligible, shopper requests addition to cart through UC-006; no stock is reserved.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-005-A1 | 4 | Variant has zero availability — show unavailable and allow another valid selection. |
| UC-005-A2 | 3 | All variants unavailable — allow eligible published product information to remain visible, without purchase. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-005-E1 | 2 | Missing/unpublished product — do not expose private product data. |
| UC-005-E2 | 6 | Availability or price changed — revalidate through cart; do not promise an unavailable purchase or old price. |

**Successful postconditions:** Correct information or unavailable state; no reservation.

**Handoffs:** UC-006.

**Requirements:** FR-015. **Effective FR priorities:** FR-015 (M).

**Related constraints and planned verification:** BR-002–005,008–011; AC-001/002; US-002. Scenario-level AC index:
AC-002, AC-030.

**Open design details:** Variant selection UX and exact media contracts later.

#### UC-006

**Title:** Manage shopping cart

**Goal:** Manage intended purchases and merge carts without duplicate quantity or reservation.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** None.

**Trigger:** Shopper retrieves the eligible guest or account cart.

**Preconditions:** Add/update/remove/clear cart or login with guest cart. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Shopper retrieves the eligible guest or account cart.
2. Shopper selects a variant and requests addition or quantity change.
3. System validates SKU eligibility, current quantity and price against available stock.
4. System persists the permitted cart change and calculates merchandise subtotal.
5. System preserves the cart across page reloads or account sessions as applicable.
6. When shopper proceeds to checkout, system revalidates price, availability and quantity; passes valid cart to UC-007.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-006-A1 | 2 | Remove an item or clear cart — remove intended purchases; recalculate subtotal without changing inventory. |
| UC-006-A2 | 1 | On login (UC-002), identify guest and account carts; retain eligible account-only and guest-only items, sum common SKU quantities, cap to available stock, remove unavailable/unpublished items from purchasable cart, apply current prices, notify changes and commit merge once; continue account cart. |
| UC-006-A3 | 1 | Repeat same successful merge — return existing merge outcome, no quantity added again. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-006-E1 | 3 | Invalid or insufficient quantity — reject invalid cart mutation and identify affected variant. |
| UC-006-E2 | 6 | Stale price or stock — report changed values; require correction/reconfirmation before order placement. |
| UC-006-E3 | 1 | Merge fails — preserve both original carts for safe retry; no partial merge or inventory reservation. |
| UC-006-E4 | 1 | Cart ownership invalid — deny access to another customer's cart. |

**Successful postconditions:** One effective merge; current purchasable cart and notices; no stock allocated.

**Handoffs:** UC-002, UC-007.

**Requirements:** FR-017–022. **Effective FR priorities:** FR-017 (M), FR-018 (M), FR-019 (M), FR-020 (M),
FR-021 (M), FR-022 (M).

**Related constraints and planned verification:** BR-008–012; CR-006; AC-004, SA-TC-014, EX-021. Scenario-level AC
index: AC-002, AC-004, AC-030.

**Open design details:** Exact cart identity and merge token in API/security design.

### 3.2 Checkout, payment and tracking

#### UC-007

**Title:** Complete checkout and place order

**Goal:** Create exactly one valid order with purchase snapshots and inventory allocation.

**Release applicability:** M/S (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** ACT-014 (notification).

**Trigger:** Customer opens checkout from a nonempty shopping cart.

**Preconditions:** Valid non-empty cart; checkout submission. Applicable Section 1.3 checks and branch eligibility
apply.

##### Main success path

1. Customer opens checkout from a nonempty shopping cart.
2. System retrieves current eligible product variants and prices.
3. Customer enters full name, mobile, email, district, applicable area/upazila/thana, detailed address and optional
   delivery instructions; registered profile may populate details.
4. System validates contact and serviceable delivery area, calculates delivery charge.
5. If promotions are enabled, validate coupon and calculate eligible exact BDT discounts using BRP/CR-005; otherwise
   omit promotion. Percentage discounts round half up; allocate proportionally in exact minor units by largest remainder
   with stable order-item tie-breaker, conserving total discount.
6. Customer selects an eligible payment method.
7. System displays itemized merchandise subtotal, applicable discount, shipping and final payable amount; require
   acceptance of applicable terms.
8. Customer confirms submission.
9. System checks submission identity and whether an equivalent order already exists.
10. System revalidates prices, eligibility, quantities and stock; require customer reconfirmation when price changed.
11. System atomically reserves every required SKU quantity.
12. Within the same atomic placement, system creates unique order number, at least one order item and purchase-time
    product/SKU/attribute/price/discount/cost/contact/address snapshots.
13. System records selected payment method and initial payment and order state as applicable.
14. System commits order and reservation together, returns the order identity and starts UC-008 or UC-009; schedule
    applicable notification after commitment.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| ALT-007-01 | 3 | Guest — continue without account creation. |
| ALT-007-02 | 3 | Registered — permit profile details to populate checkout; validate submitted information. |
| ALT-007-03 | 14 | COD — await authorized verification (UC-009). |
| ALT-007-04 | 14 | Online — initiate eligible payment workflow (UC-008). |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| EX-007-01 | 10 | Product price changed — show revised total and require reconfirmation before commit. |
| EX-007-02 | 10 | Insufficient stock, including concurrent last-item purchase — reject affected quantities; no partial order or reservation. |
| EX-007-03 | 4 | Address not serviceable — reject delivery selection until corrected. |
| EX-007-04 | 5 | Expired coupon (S enabled) — remove invalid discount and require reconfirmation. |
| EX-007-05 | 9 | Equivalent duplicate submission — return previously created order, not another allocation. |
| EX-007-06 | 12 | Order creation fails after reservation attempt — roll back incomplete business operation. |
| EX-007-07 | 9 | Same submission ID with different order details — reject conflict. |
| UC-007-E8 | 3, 7 | Required contact/terms missing or invalid — do not place order. |
| UC-007-E9 | 14 | Notification fails after commit — preserve order and allocation, recover notification separately. |

**Successful postconditions:** Exactly one Pending order with valid allocation; failure no new orphan order/reservation;
notification failure does not undo commit.

**Handoffs:** UC-008/009, UC-010.

**Requirements:** FR-007, 023–030. **Effective FR priorities:** FR-007 (M), FR-023 (M), FR-024 (M), FR-025
(M), FR-026 (S), FR-027 (M), FR-028 (M), FR-029 (M), FR-030 (M).

**Related constraints and planned verification:** BR-008–012,016–020; INV-001–016,030; CR-005; AC-003–007/030;
SA-TC-001–003/017; EX-001–004/022. Scenario-level AC index: AC-003, AC-004, AC-005, AC-006, AC-007, AC-027, AC-028,
AC-030.

**Open design details:** Serviceability data, per-unit allocation detail, checkout contract and spikes 002/003.

#### UC-008

**Title:** Complete online payment

**Goal:** Complete online payment with verified financial facts and safe stock allocation.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** ACT-012, ACT-010, ACT-014.

**Trigger:** Customer selects online payment for the pending order with valid allocation and eligible initiation
deadline.

**Preconditions:** Pending eligible online order; original initiation window and prior attempt safe. Applicable
Section 1.3
checks and branch eligibility apply.

##### Main success path

1. Customer selects online payment for the pending order with valid allocation and eligible initiation deadline.
2. System checks prior attempt outcome; create unique payment attempt with order identity, exact amount and BDT currency
   only if safe.
3. Customer proceeds to configured sandbox or simulated payment interface. SHAAJ does not capture card numbers, CVV, MFS
   PINs or provider OTPs; live payments disabled.
4. Provider processes the attempt; system receives notification or independently queries outcome.
5. System independently verifies provider transaction identity, order association, amount, currency and outcome.
6. System records genuine successful transaction exactly once, retaining distinct genuine transactions.
7. System checks sufficient verified payment and valid allocation.
8. System confirms eligible order and permits normal fulfillment via UC-021/022.
9. System records accountable history and schedules confirmation notification.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-008-A1 | 1 | Definitive failed attempt — allow a new distinct attempt only inside remaining original 15-minute window and if order/stock remain eligible. |
| UC-008-A2 | 4 | Browser closes — recover payment independently; customer can later see actual order status through UC-010. |
| UC-008-A3 | 6 | Verified late success after allocation release — recover only if order remains eligible and all stock can safely be allocated; otherwise record refund obligation for UC-027. Never reopen terminal Cancelled. |
| UC-008-A4 | 6 | Distinct additional genuine successful payment — retain it as excess and route to UC-024/027; not a duplicate event. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-008-E1 | 5 | Invalid/unverified event — reject without changing financial facts; browser redirect alone cannot confirm. |
| UC-008-E2 | 6 | Repeated same transaction event — return recorded outcome, no duplicate financial record. |
| UC-008-E3 | 5 | Amount/currency/order discrepancy — flag financial exception; no confirmation. |
| UC-008-E4 | 4 | Unknown outcome/provider unavailable — retain safe allocation, reconcile every 5 minutes and escalate after 60 minutes unresolved; no unsafe retry/release. |
| UC-008-E5 | 1 | 15-minute initiation deadline expired — no new payment attempt until eligible recovery or fresh checkout; release only after definitive safe outcome, not timeout. |
| UC-008-E6 | 7 | Insufficient verified funds or missing allocation — no normal fulfillment; route appropriate reconciliation/refund resolution. |

**Successful postconditions:** Eligible confirmed order or accurately recorded pending/exception/refund obligation; no
unsafe release or second attempt.

**Handoffs:** UC-021/024/027, UC-010.

**Requirements:** FR-032–037. **Effective FR priorities:** FR-032 (M), FR-033 (M), FR-034 (M), FR-035 (M),
FR-036 (M), FR-037 (M).

**Related constraints and planned verification:** BR-024–026,028–030; INV-013,017–021; CR-001; FR-044/039; AC-009–013;
SA-TC-004–006; EX-005–009. Scenario-level AC index: AC-009, AC-010, AC-011, AC-012, AC-013, AC-030.

**Open design details:** Provider capability spike 004; exact attempt/event contracts and scheduler in Docs 07/09/11.

#### UC-009

**Title:** Place Cash on Delivery order

**Goal:** Place and verify a Cash on Delivery order while preserving unpaid status.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002 for selection; ACT-007/004 for verification. **Supporting actor(s):** ACT-014.

**Trigger:** Customer selects COD for serviceable checkout through UC-007.

**Preconditions:** COD selected for serviceable location; UC-007 pending allocated order. Applicable Section 1.3
checks and
branch eligibility apply.

##### Main success path

1. Customer selects COD for serviceable checkout through UC-007.
2. System records Pending verification order with active allocation and unpaid balance.
3. Authorized staff reviews customer contact and order details within 24 elapsed hours.
4. Staff verifies contact/order and submits confirmation.
5. System rechecks current order state, deadline and allocation and confirms eligible order.
6. System preserves allocation, records history, schedules notification and passes confirmed order to UC-021/022;
   payment is collected separately.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-009-A1 | 3 | Verification still pending before deadline — keep Pending and retain allocation. |
| UC-009-A2 | 6 | Already confirmed order — retain valid allocation, not subject to original pending confirmation expiry; collection/settlement in UC-024. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-009-E1 | 3 | Verification rejected or pending deadline exceeded — cancel unconfirmed order and release allocation exactly once. |
| UC-009-E2 | 5 | Confirmation and expiry/retry conflict — recheck authoritative state; only eligible winning effect commits, no release after valid confirmation. |
| UC-009-E3 | 5 | Missing active allocation or invalid state — reject confirmation; resolve exception without marking Paid. |

**Successful postconditions:** Confirmed unpaid eligible order or safely cancelled unconfirmed order; collection
separate.

**Handoffs:** UC-021/022/024.

**Requirements:** FR-031, 043. **Effective FR priorities:** FR-031 (M), FR-043 (M).

**Related constraints and planned verification:** BR-012/013/027/029; CR-002; FR-038/078; AC-008/014; SA-TC-007.
Scenario-level AC index: AC-008.

**Open design details:** Define elapsed-time scheduling and confirmation/expiry race in Doc 07 and tests.

#### UC-010

**Title:** Access order history and tracking

**Goal:** Provide protected order history, receipt and tracking access.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-002 or ACT-001 with verified order access. **Supporting actor(s):** ACT-013 via recorded
events.

**Trigger:** Customer requests order history or details.

**Preconditions:** Access own order history/details or verified specific guest order. Applicable Section 1.3 checks
and branch
eligibility apply.

##### Main success path

1. Customer requests order history or details.
2. System checks authenticated ownership for registered customers, or verified order-specific credentials for guests.
3. System lists own orders for account customer or retrieves only the verified guest order.
4. Customer selects an authorized order and views purchase-time items, totals, receipt and independent statuses.
5. System displays recorded consignment/tracking and current delivery progress if present.
6. Customer may initiate UC-011/012 only if eligible.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-010-A1 | 2 | Guest — verify specific order access before any private detail; no account-wide history. |
| UC-010-A2 | 5 | Shipment not yet created — show actual order progress, not fabricated tracking. |
| UC-010-A3 | 5 | Tracking delayed — show last accountable state without implying delivery. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-010-E1 | 2 | Guessed order number, invalid credential, wrong account or revoked access — deny without leaking protected information. |
| UC-010-E2 | 4 | Read failure — show unavailable state and allow retry; no mutation to order or receipt. |

**Successful postconditions:** Read-only scoped view; no inferred shipment success.

**Handoffs:** UC-011/012.

**Requirements:** FR-040, 041, 047, 053. **Effective FR priorities:** FR-040 (M), FR-041 (M), FR-047 (M),
FR-053 (M).

**Related constraints and planned verification:** BR-019/020/045; INV-016/026/027; AC-017–019; EX-020/023; US-007.
Scenario-level AC index: AC-017, AC-018, AC-019.

**Open design details:** Guest credential design and receipt/tracking contract; no guest account-wide history.

### 3.3 Cancellation and after-sales

#### UC-011

**Title:** Cancel eligible order

**Goal:** Cancel eligible fulfillment safely, preserving financial obligations.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002 or authorized ACT-007/004; ACT-004 manager-only exception. **Supporting actor(s):**
ACT-010/012/013 as applicable; ACT-014.

**Trigger:** Customer or authorized staff requests cancellation; system verifies actor's order-access permission.

**Preconditions:** Cancellation request; verified access and eligible current state. Applicable Section 1.3 checks and
branch
eligibility apply.

##### Main success path

1. Customer or authorized staff requests cancellation; system verifies actor's order-access permission.
2. System retrieves authoritative order and payment/booking/allocation state.
3. System validates ordinary Pending/Confirmed/Processing cutoff or exceptional manager-only Packed branch.
4. System checks unresolved payment attempts and, for Packed, confirms no physical handover and resolves any existing
   courier booking before release.
5. When safe, system cancels order and releases eligible reservation exactly once.
6. System creates applicable refund obligation for verified collected funds, separate from cancellation completion.
7. System records reason and status history.
8. System schedules customer notification and routes refund to UC-027 if applicable.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-011-A1 | 3 | Packed order — only authorized manager exception; no physical handover and resolved/cancelled courier booking required. |
| UC-011-A2 | 5 | Already Cancelled — return recorded result without repeating release or refund commitment. |
| UC-011-A3 | 6 | Verified paid cancellation — refund full verified payable amount where applicable, subject to BRP and remaining caps; cancellation need not wait for refund completion. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-011-E1 | 3 | Customer or non-manager requests Packed cancellation — deny. |
| UC-011-E2 | 3 | Shipped/Delivered/Closed — no ordinary cancellation; route delivery exception or eligible after-sales, as applicable. |
| UC-011-E3 | 4 | Unknown payment or booking outcome — reconcile before safe release; keep allocation protected, no fictitious cancellation success. |
| UC-011-E4 | 5 | Concurrent dispatch/cancellation — apply valid winning guarded transition only; no contradictory committed effects. |
| UC-011-E5 | 5 | Atomic local change fails — no partial cancellation/release. |

**Successful postconditions:** Terminal cancelled fulfillment when safe; no repeated effect; refund completion
independent.

**Handoffs:** UC-024/027; UC-023 if delivery exception.

**Requirements:** FR-046, 078. **Effective FR priorities:** FR-046 (M), FR-078 (M).

**Related constraints and planned verification:** BR-013/022/023/028; INV-006/014/019/030; CR-001/002/003/005;
FR-037/039/045; AC-014/016; SA-TC-008/009; EX-010. Scenario-level AC index: AC-012, AC-014, AC-018, AC-019.

**Open design details:** Exact in-progress cancellation representation and guard sequencing in Doc 07; no automatic
reopen.

#### UC-012

**Title:** Request return or exchange

**Goal:** Submit an eligible item-level return or exchange request and track its progress.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002 with verified access. **Supporting actor(s):** ACT-009, ACT-014.

**Trigger:** Customer opens authorized delivered order item (UC-010).

**Preconditions:** Eligible delivered item and verified access; request reason and quantity. Applicable Section 1.3
checks and
branch eligibility apply.

##### Main success path

1. Customer opens authorized delivered order item (UC-010).
2. System checks verified access, delivered status, seven elapsed-day normal window and remaining eligible purchased
   quantity including active/unresolved requests.
3. Customer chooses return or exchange, enters requested quantity, reason and supporting evidence as applicable.
4. System revalidates eligibility and records an accountable request for review; quantity consumes request eligibility
   but not replacement stock.
5. System displays request progress and passes the request to UC-025.
6. Customer receives significant decision/progress notifications and can view authorized status.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-012-A1 | 2 | Outside normal window but applicable defect or consumer-rights exception — route for authorized review, not automatic approval. |
| UC-012-A2 | 3 | Partial return — request only eligible units; other items retain original purchase facts. |
| UC-012-A3 | 4 | Rejected or safely cancelled request may release remaining quantity eligibility under BRP. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-012-E1 | 2 | Not delivered — route cancellation or delivery exception as applicable. |
| UC-012-E2 | 4 | Requested quantity exceeds remaining eligibility, including concurrent requests — reject excess without committing duplicate eligibility. |
| UC-012-E3 | 1 | Wrong customer or invalid guest credential — deny protected access. |
| UC-012-E4 | 3 | Evidence submission failure — do not expose evidence publicly or claim it was stored; allow safe correction/retry. |

**Successful postconditions:** Accountable request with eligibility reserved logically; not automatic approval/refund or
stock reservation.

**Handoffs:** UC-025.

**Requirements:** FR-056–058, 064. **Effective FR priorities:** FR-056 (M), FR-057 (M), FR-058 (M), FR-064
(M).

**Related constraints and planned verification:** BR-036–040/045; INV-023/026/027; CR-004; AC-021/022; EX-014/020;
US-009. Scenario-level AC index: AC-018, AC-019, AC-021, AC-022.

**Open design details:** Evidence access/retention, exact case state and eligibility concurrency in Docs 07/10/12.

### 3.4 Saved items, reviews and policy information

#### UC-013

**Title:** Manage wishlist

**Goal:** Manage a registered customer's wishlist when the Could feature is enabled.

**Release applicability:** C (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-002. **Supporting actor(s):** None.

**Trigger:** Registered customer opens own wishlist.

**Preconditions:** Wishlist feature enabled (C); own authenticated account. Applicable Section 1.3 checks and branch
eligibility
apply.

##### Main success path

1. Registered customer opens own wishlist.
2. System verifies ownership and feature availability.
3. Customer selects an eligible product to save.
4. System records the wishlist item and displays saved items.
5. Customer requests removal; system removes only the selected own item.
6. System displays current wishlist; no inventory reservation is made.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-013-A1 | 3 | Repeated save/remove — preserve one effective saved-item state; do not imply a purchase. |
| UC-013-A2 | 4 | Unavailable/unpublished item — represent availability according to approved UX; do not expose private catalog data. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-013-E1 | 2 | Guest or wrong account — deny protected mutation. |
| UC-013-E2 | 2 | Feature not enabled — omit wishlist operations; shopping remains available. |

**Successful postconditions:** Own wishlist changes only; no inventory allocation.

**Handoffs:** UC-005.

**Requirements:** FR-016. **Effective FR priorities:** FR-016 (C).

**Related constraints and planned verification:** FR-016 C; INV-026; propose ownership and repeat checks. Verify the
observable success and exception paths against the linked requirements; new executable tests are pending.

**Open design details:** Wishlist representation and unavailable-item UX unspecified; no MVP obligation.

#### UC-014

**Title:** Submit verified product review

**Goal:** Submit a verified-purchase product review when the Could feature is enabled.

**Release applicability:** C (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-002; authorized moderator for moderation. **Supporting actor(s):** ACT-008/009 only within
granted scope.

**Trigger:** Registered customer requests review submission for a purchased product.

**Preconditions:** Reviews enabled (C); verified purchase and authenticated customer. Applicable Section 1.3 checks
and branch
eligibility apply.

##### Main success path

1. Registered customer requests review submission for a purchased product.
2. System validates identity and verified purchase eligibility.
3. Customer supplies review information according to approved review contract.
4. System records eligible review for applicable moderation.
5. Authorized moderation actor reviews under granted scope and records outcome.
6. System exposes review only in accordance with approved moderation behavior.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-014-A1 | 5 | Review rejected by moderation — retain accountable outcome and do not publish contrary to policy. |
| UC-014-A2 | 2 | Feature disabled — no review submission or moderation obligation for MVP. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-014-E1 | 2 | Unverified purchase or wrong customer — reject review submission. |
| UC-014-E2 | 5 | Unauthorized moderation — deny action; no change to moderation result. |
| UC-014-E3 | 3 | Invalid content — reject or route according to approved moderation design; do not invent rating/edit rules. |

**Successful postconditions:** Accountable review and moderation outcome.

**Handoffs:** Moderation within UC-014; UC-005 for eligible display.

**Requirements:** FR-100. **Effective FR priorities:** FR-100 (C).

**Related constraints and planned verification:** FR-100 C; authorized moderation; propose verified-purchase and
moderation checks. Verify the observable success and exception paths against the linked requirements; new executable
tests are pending.

**Open design details:** Review fields, moderation transitions, repeat/edit/delete rules outstanding for enhancement.

#### UC-015

**Title:** View business policies

**Goal:** Read public delivery, return, privacy, contact and terms information.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-001/002. **Supporting actor(s):** Authorized policy staff via UC-029.

**Trigger:** Shopper opens a public policy/contact/terms link.

**Preconditions:** Open published policy/contact/terms page. Applicable Section 1.3 checks and branch eligibility apply.

##### Main success path

1. Shopper opens a public policy/contact/terms link.
2. System retrieves the applicable published content managed through mandatory UC-029 policy branch.
3. System displays current delivery, return, privacy, contact or terms information as requested.
4. Shopper may navigate back to purchase or support.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-015-A1 | 2 | Dynamic homepage CMS disabled — published policy information remains available independently. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-015-E1 | 2 | Missing/unpublished content or invalid link — do not expose drafts or invent policy; indicate unavailable content and record gap for correction. |
| UC-015-E2 | 3 | Read failure — provide safe retry; mandatory policy publication remains a release requirement. |

**Successful postconditions:** Read-only public policy information.

**Handoffs:** UC-029, UC-007.

**Requirements:** FR-094. **Effective FR priorities:** FR-094 (M).

**Related constraints and planned verification:** BREQ-015; FR-094 M; propose published-only and required content
checks. Verify the observable success and exception paths against the linked requirements; new executable tests are
pending.

**Open design details:** Policy versioning and acceptance linkage details open; no live legal compliance claim.

## 4. Staff Use Cases

### 4.1 Staff access, catalog and inventory

#### UC-016

**Title:** Authenticate staff

**Goal:** Authenticate authorized staff with applicable MFA and maintain protected staff access.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-003–011. **Supporting actor(s):** None.

**Trigger:** Staff member requests login in the staff interface.

**Preconditions:** Staff login/logout or protected access; applicable MFA. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Staff member requests login in the staff interface.
2. System validates staff credentials and active account status.
3. System requires applicable MFA and verifies proof.
4. System establishes distinct staff session only after required checks.
5. For each protected action, system checks effective grant, resource scope and applicable business guard.
6. Staff requests logout or session terminates; protected access is no longer granted.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-016-A1 | 5 | Staff role/account status changes while session active — subsequent request uses current authorization; deny revoked privileges. |
| UC-016-A2 | 1 | Customer session exists — staff authentication is independent; no automatic staff access. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-016-E1 | 2 | Invalid credentials or inactive account — deny session. |
| UC-016-E2 | 3 | Failed/invalid required MFA — deny protected staff access. |
| UC-016-E3 | 5 | Expired/revoked session or missing permission — deny operation and record applicable security event. |

**Successful postconditions:** Eligible staff session only; subsequent requests recheck permissions.

**Handoffs:** UC-031; protected UC-017–032.

**Requirements:** FR-082, 085. **Effective FR priorities:** FR-082 (M), FR-085 (M).

**Related constraints and planned verification:** BR-041/042/045; CR-007; INV-028/029; AC-034; SA-TC-018; EX-019.
Scenario-level AC index: AC-020, AC-034.

**Open design details:** Session and MFA mechanics/security spike 006; Doc 08 owns exact grants.

#### UC-017

**Title:** Manage products and variants

**Goal:** Create, maintain and publish eligible catalog products without rewriting history or inventory.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-005; ACT-004 if granted. **Supporting actor(s):** ACT-006 for separate stock operations.

**Trigger:** Authorized Catalog Manager creates a draft product or opens an existing product.

**Preconditions:** Authorized product create/edit/publish/archive request. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Authorized Catalog Manager creates a draft product or opens an existing product.
2. Staff assigns category and applicable collections via UC-018.
3. Staff enters name, description, fabric and applicable size information.
4. Staff defines supported size/color/attribute combinations and sellable variants.
5. System validates unique SKU and positive product/variant selling prices.
6. Staff uploads, reorders or removes product media and maintains size guide; select primary image.
7. System validates publication completeness including at least one valid sellable variant.
8. Authorized staff publishes eligible product; system exposes published information through UC-004/005.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-017-A1 | 1 | Update existing product/variant — validate changed fields and preserve historical snapshots. |
| UC-017-A2 | 7 | Valid complete product with zero available stock — allow publication, but purchase remains unavailable. |
| UC-017-A3 | 8 | Authorized unpublish/archive — remove from public purchase/discovery as applicable; retain historical references and facts. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-017-E1 | 5 | Duplicate SKU, invalid price or identifier conflict — reject invalid update. |
| UC-017-E2 | 7 | Incomplete product or no valid sellable variant — reject publication, retain draft/prior valid state. |
| UC-017-E3 | 6 | Media operation fails — do not claim media is valid; publication must satisfy completeness. |
| UC-017-E4 | 1 | Unauthorized product action or attempted arbitrary inventory overwrite — deny; stock receiving/adjustment belongs to UC-019/020. |

**Successful postconditions:** Valid saved/published/archived state; no arbitrary stock overwrite.

**Handoffs:** UC-018/019/020, UC-004/005.

**Requirements:** FR-065, 068–073. **Effective FR priorities:** FR-065 (M), FR-068 (M), FR-069 (M), FR-070
(M), FR-071 (M), FR-072 (M), FR-073 (M).

**Related constraints and planned verification:** BR-001–007; INV-016; FR-066/067 supporting; AC-001/002/017;
EX-004/023; US-010. Scenario-level AC index: AC-001, AC-002, AC-017.

**Open design details:** Exact product lifecycle and media processing in Docs 07/10/11; spike 007.

#### UC-018

**Title:** Manage categories and collections

**Goal:** Manage categories and curated collections for eligible merchandising.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-005/004 if granted. **Supporting actor(s):** None.

**Trigger:** Authorized staff opens category or collection management.

**Preconditions:** Category/collection management request. Applicable Section 1.3 checks and branch eligibility apply.

##### Main success path

1. Authorized staff opens category or collection management.
2. System displays applicable hierarchy or collection records.
3. Staff creates or changes a supported category hierarchy or collection.
4. System validates structural and referential eligibility.
5. Staff assigns products to categories and one or multiple collections as supported.
6. System saves permitted changes; public product visibility still follows publication eligibility.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-018-A1 | 5 | Product appears in several collections — retain multiple valid memberships, not duplicate product identity. |
| UC-018-A2 | 3 | Change/remove existing grouping — apply approved dependency policy; exact move/deletion semantics remain a design gate. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-018-E1 | 4 | Invalid hierarchy or unsupported dependency — reject unsafe change, no inconsistent references. |
| UC-018-E2 | 1 | Unauthorized action — deny without mutation. |
| UC-018-E3 | 6 | Catalog regrouping — must not modify historical order snapshots. |

**Successful postconditions:** Valid category/collection changes; historical order snapshots unaffected.

**Handoffs:** UC-017, UC-004.

**Requirements:** FR-066, 067. **Effective FR priorities:** FR-066 (M), FR-067 (M).

**Related constraints and planned verification:** BR-007/020/041; FR-010/011 related; propose
hierarchy/assignment/authorization checks. Verify the observable success and exception paths against the linked
requirements; new executable tests are pending.

**Open design details:** Cycle/deletion/move semantics not fully specified; resolve before catalog feature.

#### UC-019

**Title:** Receive inventory

**Goal:** Receive merchandise with a single accountable inventory effect.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-006/004 if granted. **Supporting actor(s):** None.

**Trigger:** Authorized inventory staff receives merchandise and identifies SKU.

**Preconditions:** Warehouse receives merchandise; valid SKU, positive quantity and receiving reference. Applicable
Section 1.3
checks and branch eligibility apply.

##### Main success path

1. Authorized inventory staff receives merchandise and identifies SKU.
2. Staff supplies positive quantity, receiving reference, merchandise cost and condition.
3. System validates SKU, quantity, reference and applicable operation identity.
4. System records receipt and increases sellable on-hand only for sellable goods; applies approved moving
   weighted-average costing principle.
5. System creates corresponding stock movement and records responsible actor in the same consistent local operation.
6. System returns updated sellable on-hand, reserved and available balances and receipt outcome.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-019-A1 | 4 | Damaged or inspection-pending goods — record condition/disposition without increasing available inventory. |
| UC-019-A2 | 3 | Repeated equivalent receipt operation — return existing outcome, do not increase stock again. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-019-E1 | 3 | Invalid SKU, nonpositive quantity or invalid cost/reference — reject receipt. |
| UC-019-E2 | 5 | Concurrent write or atomic failure — no partial receipt/balance/movement update; safely retry. |
| UC-019-E3 | 3 | Conflicting repeated operation data — do not apply a second receipt; resolve conflict under agreed operation-identity contract. |

**Successful postconditions:** Single accountable receipt and consistent balances/history.

**Handoffs:** UC-020, UC-007.

**Requirements:** FR-074, 075, 080. **Effective FR priorities:** FR-074 (M), FR-075 (M), FR-080 (M).

**Related constraints and planned verification:** BR-008/009/015; INV-001–008/030; FR-076/077 supporting; AC-029;
SA-TC-010; EX-025; US-011. Scenario-level AC index: AC-029.

**Open design details:** Moving weighted average exact mechanics in Doc 10; receipt identity and concurrency proof.

#### UC-020

**Title:** Adjust and monitor inventory

**Goal:** Monitor SKU balances and perform authorized consistent stock adjustments.

**Release applicability:** M/S (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-006/004 if granted. **Supporting actor(s):** None.

**Trigger:** Authorized staff requests inventory view for a SKU.

**Preconditions:** View stock or authorized adjustment; reason required for mutation. Applicable Section 1.3 checks
and branch
eligibility apply.

##### Main success path

1. Authorized staff requests inventory view for a SKU.
2. System displays sellable on-hand, reserved, available and relevant stock movement history.
3. Staff initiates an authorized adjustment with quantity and reason.
4. System checks current balances, operation eligibility and resulting on-hand not below reserved.
5. System commits permitted adjustment with corresponding stock movement and audit details.
6. System displays resulting balance and history.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-020-A1 | 2 | Read-only monitoring — no inventory mutation. |
| UC-020-A2 | 2 | Low-stock identification (S) — show approved low-stock indicators if enabled; threshold policy remains design work. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-020-E1 | 4 | Adjustment would yield negative balance or sellable on-hand below reserved — reject. |
| UC-020-E2 | 3 | Missing reason or insufficient action permission — deny adjustment. |
| UC-020-E3 | 5 | Concurrent reservation or failure — revalidate and commit only consistent change; no orphan stock movement. |

**Successful postconditions:** Consistent stock/movement/audit; no negative available.

**Handoffs:** UC-019, UC-007.

**Requirements:** FR-076, 077, 080, 081. **Effective FR priorities:** FR-076 (M), FR-077 (M), FR-080 (M),
FR-081 (S).

**Related constraints and planned verification:** BR-008–015; INV-001–008/030; AC-003/029; EX-011; US-011.
Scenario-level AC index: AC-003, AC-029.

**Open design details:** Adjustment reason taxonomy and thresholds/ranges later; do not infer permission from read
access.

### 4.2 Orders, fulfillment and finance

#### UC-021

**Title:** Review and confirm orders

**Goal:** Review operational orders and confirm eligible COD or independently verified online orders.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-007/004 if granted. **Supporting actor(s):** ACT-010/012, ACT-014.

**Trigger:** Authorized Order Operator opens order queue.

**Preconditions:** Authorized order queue; eligible pending order. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Authorized Order Operator opens order queue.
2. System provides permitted list, search and filters.
3. Staff selects order and reviews current order state, contact, payment evidence and allocation.
4. For eligible COD, apply UC-009 verification within deadline; for online payment, require independent verified
   sufficient payment through UC-008/024.
5. System confirms only eligible Pending order with active allocation and valid guards.
6. System records status history and applicable notification, making the confirmed order eligible for UC-022.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-021-A1 | 4 | Online already confirmed by verified payment workflow — show recorded outcome; no duplicate confirmation. |
| UC-021-A2 | 3 | Pending verification/unknown payment — keep pending and route relevant reconciliation. |
| UC-021-A3 | 4 | COD rejected or expired — follow UC-009 cancellation/release. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-021-E1 | 4 | Amount mismatch, unverified or insufficient online payment — do not confirm by manual override. |
| UC-021-E2 | 5 | Invalid state or missing allocation — deny transition. |
| UC-021-E3 | 5 | Concurrent expiry/cancellation — only eligible guarded transition commits; no contradictory status or allocation. |

**Successful postconditions:** Eligible confirmed order with valid allocation; payment and order statuses independent.

**Handoffs:** UC-008/009/011/022/024.

**Requirements:** FR-042–044. **Effective FR priorities:** FR-042 (M), FR-043 (M), FR-044 (M).

**Related constraints and planned verification:** BR-021/027/029; INV-013–015; CR-001/002; FR-048/078 supporting;
AC-008/009/011/016; SA-TC-007; US-012. Scenario-level AC index: AC-008, AC-009, AC-011, AC-013, AC-016.

**Open design details:** Queue filters and confirmation races in Docs 07/11; no manual paid override.

#### UC-022

**Title:** Process and pack orders

**Goal:** Prepare and pack an eligible confirmed order while retaining inventory allocation.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-007/004 if granted. **Supporting actor(s):** ACT-006 as applicable.

**Trigger:** Authorized staff selects a confirmed order.

**Preconditions:** Confirmed eligible order with allocation. Applicable Section 1.3 checks and branch eligibility apply.

##### Main success path

1. Authorized staff selects a confirmed order.
2. System validates order state, payment/verification and valid allocation.
3. Staff starts fulfillment; system records Processing transition.
4. Staff verifies and prepares purchased SKU quantities for packing.
5. Staff confirms packing; system records Packed transition, timestamp, actor and reason where required.
6. System retains allocation and hands eligible packed order to UC-023.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-022-A1 | 4 | Merchandise discrepancy — stop packing and route authorized exception resolution; do not claim fulfillment complete. |
| UC-022-A2 | 5 | Exceptional packed cancellation — route UC-011 under CR-003; no ordinary customer cancellation. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-022-E1 | 2 | Pending, cancelled or otherwise invalid order — reject fulfillment start. |
| UC-022-E2 | 5 | Missing/invalid allocation or concurrent cancellation — do not commit invalid packed state. |
| UC-022-E3 | 6 | Packing alone — no inventory consumption or Shipped transition. |

**Successful postconditions:** Packed order with retained allocation and history.

**Handoffs:** UC-011/023.

**Requirements:** FR-045, 048. **Effective FR priorities:** FR-045 (M), FR-048 (M).

**Related constraints and planned verification:** BR-012/021/023; INV-006/014/015; CR-003; FR-046/079 supporting;
AC-016; SA-TC-008/009; EX-010; US-012. Scenario-level AC index: AC-016.

**Open design details:** Pack verification fields and state concurrency later.

#### UC-023

**Title:** Dispatch and manage shipments

**Goal:** Book and dispatch eligible shipments and record delivery exceptions without duplicate physical or financial
effects.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-007/004 if granted. **Supporting actor(s):** ACT-013, ACT-006, ACT-014.

**Trigger:** Authorized Order Operator verifies packed merchandise and allocation.

**Preconditions:** Eligible packed order; valid allocation and payment method. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Authorized Order Operator verifies packed merchandise and allocation.
2. System checks current payment and fulfillment eligibility.
3. Staff creates eligible shipment through configured mock integration or authorized manual registration; one primary
   outbound per order.
4. System records courier identity, consignment reference and tracking information.
5. Staff confirms actual physical courier handover; system rechecks order/allocation and guard against cancellation.
6. System consumes corresponding on-hand and reserved quantities exactly once, records stock movement and updates
   order/shipment to dispatched state consistently.
7. System schedules tracking notification and displays actual progress via UC-010.
8. System accepts verified simulated or authorized manual shipment updates and records current delivery outcome and
   history; delivery and COD collection/settlement remain separate facts. Preserve older accountable event history
   without regressing the current state.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-023-A1 | 8 | Delivery failed — record exception, allow verified reattempt or return-to-origin; no delivered inference. |
| UC-023-A2 | 8 | RTO received — inspect merchandise before eligible stock restoration and reconcile before closure; reference UC-026 for inspection principle. |
| UC-023-A3 | 3 | Separate return/replacement shipment — maintain independent record, eligible replacement allocation and handover movement; no duplicate primary outbound or sales revenue. |
| UC-023-A4 | 1 | Delivery area/charge configuration — authorized UC-031 setting operation (FR-049), not order dispatch action. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-023-E1 | 3 | Booking timeout/unknown result — reconcile existing operation before retry, no untracked duplicate consignment. |
| UC-023-E2 | 5 | Cancellation race or missing allocation — deny inconsistent transition; one eligible winning effect only. |
| UC-023-E3 | 6 | Booking without handover — retain stock and do not mark shipped. |
| UC-023-E4 | 8 | Stale/duplicate courier event — preserve newer valid state (e.g., Delivered); no duplicate consumption or false collection. |
| UC-023-E5 | 7 | Notification failure — recover separately without undoing handover. |

**Successful postconditions:** One primary outbound shipment; handover commits consistent inventory and state;
subsequent events accountable.

**Handoffs:** UC-010/011/024/026/031.

**Requirements:** FR-049–052, 054, 079. **Effective FR priorities:** FR-049 (M), FR-050 (M), FR-051 (M),
FR-052 (M), FR-054 (M), FR-079 (M).

**Related constraints and planned verification:** BR-012/014/021/027; INV-006–008/015/030; CR-003; FR-055/046/049;
AC-015/032/033; SA-TC-008/011; EX-010/012/013; US-012. Scenario-level AC index: AC-006, AC-015, AC-016, AC-032, AC-033.

**Open design details:** Courier adapter mock/manual; exact serviceable areas, event identity, state sequencing Doc 07;
no live dispatch.

#### UC-024

**Title:** Reconcile payment and COD settlement

**Goal:** Reconcile payment, COD collection and courier settlement using verified independent facts.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-010. **Supporting actor(s):** ACT-012/013.

**Trigger:** Authorized Finance Operator retrieves an unresolved attempt, financial transaction or COD
collection/settlement record.

**Preconditions:** Unresolved payment attempt, genuine transaction, COD collection or settlement record. Applicable
Section 1.3
checks and branch eligibility apply.

##### Main success path

1. Authorized Finance Operator retrieves an unresolved attempt, financial transaction or COD collection/settlement record.
2. System displays recorded order association, attempts, collected amounts and existing settlement allocations within scope.
3. Operator/system verifies provider identity, amount, currency and outcome using supported evidence; for COD verify
   collection evidence and courier records.
4. System records each genuine verified transaction once and reconciles repeated notifications without duplicating value.
5. For online payment, route valid confirmation/recovery through UC-008/021 or preserve discrepancy/late/excess
   exception and applicable refund obligation through UC-027.
6. For COD, record collection independently of delivery and reconcile verified courier settlement allocations to
   collected amounts.
7. System displays accountable reconciled or outstanding values and retains history/audit.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-024-A1 | 3 | Unknown provider outcome — use CR-001 reconciliation and escalation; maintain protected allocation when required. |
| UC-024-A2 | 4 | Distinct additional payment — record genuine excess, route financial resolution. |
| UC-024-A3 | 6 | Partial or unmatched settlement evidence — retain outstanding/unresolved discrepancy; do not invent settlement. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-024-E1 | 3 | Invalid/mismatched evidence — flag exception; no paid/settled inference. |
| UC-024-E2 | 4 | Duplicate notification — return existing transaction outcome without duplicate financial entry. |
| UC-024-E3 | 6 | Shipment delivered without collection/settlement evidence — keep distinct actual statuses. |
| UC-024-E4 | 1 | Unauthorized finance access — deny, no financial mutation. |

**Successful postconditions:** Accountable reconciled or unresolved financial record; no inference from delivery.

**Handoffs:** UC-008/021/027/030.

**Requirements:** FR-033–035, 038. **Effective FR priorities:** FR-033 (M), FR-034 (M), FR-035 (M), FR-038
(M).

**Related constraints and planned verification:** BR-025–030/044; INV-017–022; CR-001/008; FR-036/037/039/044
supporting; AC-009–013; SA-TC-004–006; EX-005–009; US-013. Scenario-level AC index: AC-009, AC-010, AC-011, AC-012,
AC-013.

**Open design details:** Provider evidence, allocation and matching contracts; no unsupported arbitrary finance
adjustments.

#### UC-025

**Title:** Review return and exchange requests

**Goal:** Review eligible return and exchange requests and record accountable decisions.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-009; authorized approver within granted scope. **Supporting actor(s):** ACT-001/002, ACT-006,
ACT-014.

**Trigger:** Customer Support opens authorized request received via UC-012.

**Preconditions:** Submitted request from UC-012; valid access and eligibility. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Customer Support opens authorized request received via UC-012.
2. System retrieves verified purchase, current request, requested items/quantity, window and evidence.
3. Staff reviews reason, condition information and eligibility, including overlapping unresolved quantities.
4. Authorized staff approves or rejects request with recorded reason; exchange approval remains conditional.
5. System records decision/progress and notifies customer.
6. For approved request, arrange applicable return handling and pass receipt/inspection to UC-026; rejected/safely
   cancelled requests may release eligibility under BRP.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-025-A1 | 3 | Applicable defect or consumer-rights exception — authorized review outside ordinary window; document outcome. |
| UC-025-A2 | 4 | Exchange request — conditional approval only, no replacement reservation until successful inspection. |
| UC-025-A3 | 6 | Dispute or unresolved request — preserve accountable state for authorized review; do not close prematurely. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-025-E1 | 3 | Ineligible or excess quantity — reject or route applicable exception review, no duplicate return commitment. |
| UC-025-E2 | 4 | Unauthorized approval or missing required decision reason — deny. |
| UC-025-E3 | 5 | Notification fails — record decision accurately, recover message separately. |

**Successful postconditions:** Reviewed request with reason and progress; no stock reservation before inspection.

**Handoffs:** UC-012/026/027.

**Requirements:** FR-059, 064. **Effective FR priorities:** FR-059 (M), FR-064 (M).

**Related constraints and planned verification:** BR-036–040; INV-023/025; CR-004; FR-056–058 supporting; AC-021/022;
EX-014; US-015. Scenario-level AC index: AC-021, AC-022.

**Open design details:** Exact disputed-case authority and state transitions Doc 07/08; support approval ≠ finance
approval.

#### UC-026

**Title:** Inspect returns and manage replacement

**Goal:** Inspect returned merchandise and determine eligible refund or replacement resolution.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-006/004 if granted. **Supporting actor(s):** ACT-009/010, ACT-013/014 as applicable.

**Trigger:** Authorized inventory staff receives merchandise for an approved return (or applicable RTO inspection).

**Preconditions:** Authorized approved return received; inspection required. Applicable Section 1.3 checks and branch
eligibility
apply.

##### Main success path

1. Authorized inventory staff receives merchandise for an approved return (or applicable RTO inspection).
2. System verifies request/shipment association and records receipt.
3. Staff inspects actual quantity and condition and records results.
4. System restores only inspected sellable goods with corresponding stock movement; non-sellable goods are classified separately.
5. For exchange after successful inspection, system checks same-product equal-value eligible replacement and current
   available stock.
6. System reserves replacement stock before final exchange confirmation and retains allocation until physical dispatch
   or authorized cancellation.
7. For refund resolution, create or route approved accountable refund obligation through UC-027; replacement dispatch
   goes through UC-023 with independent shipment and stock movement.
8. System records request progress, notifies customer and closes only when required resolution is complete.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-026-A1 | 5 | Replacement unavailable — offer eligible alternative variant or refund, do not confirm exchange without allocation. |
| UC-026-A2 | 5 | Different product or unequal value — refund and new purchase, not an equal-value exchange. |
| UC-026-A3 | 4 | Sellable returned goods — restock independently of refund status; appropriate financial adjustment follows recognition policy. |
| UC-026-A4 | 7 | Equal-value replacement — no duplicate full-price revenue. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-026-E1 | 3 | Failed inspection — record reason, classify disposition and escalate disputed cases; no sellable increase. |
| UC-026-E2 | 6 | Concurrent unavailable replacement or allocation failure — do not confirm exchange; offer eligible alternative/refund. |
| UC-026-E3 | 4 | Repeated receipt/inspection operation — no duplicate inventory restoration. |
| UC-026-E4 | 7 | Refund or shipment unresolved — preserve progress/obligation, no premature completion. |

**Successful postconditions:** Accountable inspection/disposition and eligible allocation or refund path; restock
independent of refund.

**Handoffs:** UC-023/027/030.

**Requirements:** FR-060–062. **Effective FR priorities:** FR-060 (M), FR-061 (M), FR-062 (M).

**Related constraints and planned verification:** BR-014/036–040; INV-008/023–025; CR-004; FR-063/079 supporting;
AC-023/024; SA-TC-016; EX-015/016. Scenario-level AC index: AC-023, AC-024.

**Open design details:** Replacement lifecycle/dispatch and RTO inspection reuse in Doc 07; no new unconditional stock
allocation.

#### UC-027

**Title:** Process refund

**Goal:** Process accountable refunds without exceeding verified refundable funds or item-level eligibility.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-010 if granted. **Supporting actor(s):** ACT-012, ACT-014.

**Trigger:** Authorized Finance Operator retrieves approved refund obligation tied to original order/items and financial
transactions as applicable.

**Preconditions:** Approved refund obligation; original financial evidence; verified refundable amount. Applicable
Section 1.3
checks and branch eligibility apply.

##### Main success path

1. Authorized Finance Operator retrieves approved refund obligation tied to original order/items and financial
   transactions as applicable.
2. System calculates remaining refundable funds: verified collected less succeeded and committed pending refunds,
   including original net item and shipping eligibility limits. Full eligible brand-caused return refunds original
   delivery charge and covers applicable return transport; partial preference-based returns generally retain original
   delivery charge; BRP owns exact policy and exceptions.
3. Operator verifies reason, amount, purchase-time allocated values and relevant evidence.
4. System atomically commits eligible approved amount against remaining balance without double-counting existing commitment.
5. System submits or records a uniquely identified refund operation through supported sandbox/mock or authorized COD
   evidence path.
6. System independently verifies provider result or authorized COD refund evidence.
7. Only on verified success, system records Succeeded and corresponding financial effect once.
8. System updates obligation, audit and customer notification; unresolved or remaining eligible obligations stay accountable.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-027-A1 | 1 | Source is eligible paid cancellation or late/excess payment — use corresponding verified financial obligation, not fabricated return. |
| UC-027-A2 | 2 | Partial item return — refund original net allocated purchase value of eligible units, shipping separately per BRP; exact minor units and no retrospective repricing. |
| UC-027-A3 | 5 | Authorized alternative resolution or controlled retry — preserve existing commitment and verify prior outcome before another monetary effect. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-027-E1 | 4 | Amount exceeds remaining funds or item eligibility, including concurrent requests — reject excess commitment. |
| UC-027-E2 | 6 | Timeout/unknown provider result — reconcile before retry; do not mark success or release pending commitment unsafely. |
| UC-027-E3 | 6 | Definitive failure — keep unresolved obligation for controlled retry or authorized alternative resolution. |
| UC-027-E4 | 5 | Equivalent repeated refund operation — return/account for prior outcome, no duplicate payment. |
| UC-027-E5 | 1 | Unauthorized refund approval/execution — deny and record applicable security event. |

**Successful postconditions:** Verified succeeded refund or accountable unresolved obligation; no duplicate monetary
effect.

**Handoffs:** UC-011/024/026/030.

**Requirements:** FR-039, 063. **Effective FR priorities:** FR-039 (M), FR-063 (M).

**Related constraints and planned verification:** BR-028/030/044; INV-017–022/025/030; CR-004/005; DR-007/010;
AC-025/026; SA-TC-012/013; EX-017/018; US-014. Scenario-level AC index: AC-013, AC-020, AC-025, AC-026.

**Open design details:** Per-unit residual and shipping exceptions unresolved; provider refund capability spike 004.

### 4.3 Support, administration and audit

#### UC-028

**Title:** Manage customers and support

**Goal:** Access customer information only for permitted support operations.

**Release applicability:** M/S (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-009 if granted. **Supporting actor(s):** ACT-010 for separately scoped read.

**Trigger:** Authorized staff opens customer search for legitimate business purpose.

**Preconditions:** Legitimate business purpose, granted customer-access scope. Applicable Section 1.3 checks and branch
eligibility apply.

##### Main success path

1. Authorized staff opens customer search for legitimate business purpose.
2. System checks resource-action and field scope.
3. Staff searches permitted customer records.
4. System displays permitted information and related authorized order/request context.
5. Staff assists customer using applicable case flows.
6. If support notes (S) enabled and permitted, staff records relevant notes; system retains applicable audit history.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-028-A1 | 6 | Notes disabled — core support/customer lookup remains available. |
| UC-028-A2 | 4 | Finance read access — expose only permitted finance-relevant information; no blanket customer data access. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-028-E1 | 2 | Unauthorized resource/field or revoked role — deny; no unnecessary private details exposed. |
| UC-028-E2 | 6 | Invalid/unauthorized note — reject without changing customer record. |
| UC-028-E3 | 4 | Read failure — show actual unavailable result, not fabricated data. |

**Successful postconditions:** Scoped access or permitted note; critical action audited where required.

**Handoffs:** UC-010/012/025 (authorized staff context only).

**Requirements:** FR-086, 087. **Effective FR priorities:** FR-086 (M), FR-087 (S).

**Related constraints and planned verification:** BR-041–045; INV-028/029; FR-085 supporting; propose restricted-read
tests. Verify the observable success and exception paths against the linked requirements; new executable tests are
pending.

**Open design details:** Exact field-level access/notes visibility/retention Doc 08/12; notes S not return reason.

#### UC-029

**Title:** Manage promotions and content

**Goal:** Maintain mandatory published policies independently of optional promotion and merchandising administration.

**Release applicability:** M/S (applicable FR priorities; optional branches gated).

**Primary actor(s):** Authorized policy staff; ACT-008 for permitted S operations. **Supporting actor(s):** ACT-004 as
applicable under the role responsibilities in Authorization.

**Trigger:** Authorized staff selects policy/content or promotion management action.

**Preconditions:** Authorized content or promotion request; release applicability. Applicable Section 1.3 checks and
branch
eligibility apply.

##### Main success path

1. Authorized staff selects policy/content or promotion management action.
2. System checks actual permission and release applicability.
3. For mandatory policy branch, staff manages approved delivery, returns, privacy, contact and terms content (FR-094
   supporting clause).
4. System validates applicable content conditions and records authorized publication/change according to approved policy
   management contract.
5. System makes published policy content available through UC-015 and retains applicable audit history.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-029-A1 | 3 | Promotions enabled (S) — authorized staff creates, updates, activates or deactivates coupons, validates eligibility, dates and usage limits; manage campaigns and featured collections. |
| UC-029-A2 | 3 | Dynamic merchandising enabled (S) — manage homepage banners/featured products within permission; public featured products remain M. |
| UC-029-A3 | 4 | Coupon applied at checkout — UC-007 validates one coupon maximum, eligibility/limits and nonnegative merchandise value, CR-005 allocation; no retrospective historical totals change. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-029-E1 | 2 | Unauthorized policy or promotional action — deny. |
| UC-029-E2 | 3 | Enhancement disabled — reject optional actions without disabling mandatory policy content management. |
| UC-029-E3 | 4 | Invalid or incomplete content — do not expose unapproved publication; exact validation/versioning contract remains open. |
| UC-029-E4 | 4 | Expired/disabled/ineligible coupon or usage limit exceeded — reject application at checkout and reconfirm revised total as applicable. |

**Successful postconditions:** Published policy content or authorized enhancement changes; historical purchase totals
unchanged.

**Handoffs:** UC-015, UC-007, UC-004.

**Requirements:** FR-090–094. **Effective FR priorities:** FR-090 (S), FR-091 (S), FR-092 (S), FR-093 (S),
FR-094 (M).

**Related constraints and planned verification:** BR-031–035/041–043; CR-005 conditional; FR-094 supporting clause;
AC-027/028 conditional; US-016. Scenario-level AC index: AC-027, AC-028.

**Open design details:** Exact policy content actions/permissions/API and tests still open; no new endpoint or publish
workflow asserted.

#### UC-030

**Title:** View business reports

**Goal:** Provide authorized operational business reports when reporting is enabled.

**Release applicability:** S/C (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-003/004/010 within actual grants. **Supporting actor(s):** None.

**Trigger:** Authorized owner/manager/finance staff requests a permitted report with reporting feature enabled.

**Preconditions:** Reporting enabled (S); permitted report and date range; CSV C separately. Applicable Section 1.3
checks and
branch eligibility apply.

##### Main success path

1. Authorized owner/manager/finance staff requests a permitted report with reporting feature enabled.
2. System checks access and report scope.
3. Staff selects applicable date range and business status filters.
4. System uses Asia/Dhaka start-inclusive/end-exclusive reporting boundaries and event-specific facts.
5. System calculates sales/order/inventory summaries, recognized delivered original merchandise sales, discounts and
   return adjustments, purchase-time COGS and eligible sellable-restoration reversal. Placed, confirmed and delivered
   orders use respective event timestamps; low-stock summaries use applicable active-SKU thresholds.
6. System distinguishes verified collections, settlements, outstanding COD and refund obligations; preserves historical
   sales facts and recognizes later adjustments in their applicable period.
7. System displays permitted report and applicable metrics with accountable definitions.
8. If CSV export (C) is enabled, staff may export permitted report data within scope.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-030-A1 | 5 | No matching data — show actual empty/no-data report; do not confuse unknown with zero. |
| UC-030-A2 | 6 | Later recognized return/refund — present adjustment rather than overwriting past sales fact. |
| UC-030-A3 | 8 | CSV disabled — reports remain available if S enabled; no export requirement in MVP. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-030-E1 | 2 | Unauthorized scope or revoked grant — deny report/export. |
| UC-030-E2 | 3 | Invalid period/filter — reject invalid request. |
| UC-030-E3 | 1 | Reporting disabled — do not promise reports; mandatory underlying records and reconciliation still apply. |
| UC-030-E4 | 5 | Missing evidence/undefined metric denominator — flag unavailable metric rather than invent figure; detailed query/measurement design required. |

**Successful postconditions:** Authorized report of event-based facts; original records preserved.

**Handoffs:** UC-024/027 (read facts; no mutation).

**Requirements:** FR-095–098. **Effective FR priorities:** FR-095 (S), FR-096 (S), FR-097 (S), FR-098 (C).

**Related constraints and planned verification:** CR-008, DR-015, BR-044/045; INV-021/022; EX-023; US-017; propose
period and reconciliation tests. Scenario-level AC index: AC-017.

**Open design details:** KPI denominators/eligibility, data query/export specifics deferred; underlying records M.

#### UC-031

**Title:** Manage staff, roles and settings

**Goal:** Manage staff accounts, predefined role assignments and supported settings under restricted authority.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-011; ACT-004 for permitted business settings. **Supporting actor(s):** Separate
owner-authorized approver for privileged assignment.

**Trigger:** Authorized staff selects account, role or supported settings management action.

**Preconditions:** Authorized staff lifecycle/role/settings action; applicable MFA. Applicable Section 1.3 checks and
branch
eligibility apply.

##### Main success path

1. Authorized staff selects account, role or supported settings management action.
2. System verifies active staff session, applicable MFA, granted action and resource scope.
3. For staff lifecycle, authorized administrator creates, activates or deactivates staff account as permitted.
4. For role change, system validates predefined role and authority; privileged assignments require separate
   owner-authorized approval, no self-escalation.
5. For settings, authorized business/security staff changes supported settings within assigned scope, including
   applicable serviceable areas and delivery charges.
6. System validates change and commits authorized mutation and audit history.
7. System enforces updated account/role status on subsequent protected requests and returns accountable outcome.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-031-A1 | 3 | Deactivate account — deny subsequent protected operations, including active session requests. |
| UC-031-A2 | 4 | Role revoked — subsequent access checks use current permissions; do not assume all business privileges for system admin. |
| UC-031-A3 | 5 | Delivery/business settings — apply only authorized supported configuration; exact zone dataset/ranges unresolved. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-031-E1 | 4 | Self-escalation, missing approval or unauthorized assignment — reject, no privilege change. |
| UC-031-E2 | 5 | Unsupported/invalid setting — reject unsafe value, preserve prior valid configuration. |
| UC-031-E3 | 2 | Inactive actor, insufficient permission or failed required MFA — deny. |
| UC-031-E4 | 6 | Failure — no partial role/settings change or unaccounted privileged mutation. |

**Successful postconditions:** Permitted account/role/settings change; no unrestricted finance grant.

**Handoffs:** UC-016/023/032.

**Requirements:** FR-083–085, 089. **Effective FR priorities:** FR-083 (M), FR-084 (M), FR-085 (M), FR-089
(M).

**Related constraints and planned verification:** BR-041–045; INV-028/029; CR-007; FR-049 supporting; AC-034;
SA-TC-015/018; EX-019; US-018. Scenario-level AC index: AC-006, AC-020, AC-034.

**Open design details:** Exact authority workflow, settings ranges and actions Doc 08/11/12; no admin bypass.

#### UC-032

**Title:** Monitor audit history

**Goal:** Provide scoped searchable audit and operational history without silent alteration.

**Release applicability:** M (applicable FR priorities; optional branches gated).

**Primary actor(s):** ACT-003/004/010/011 within respective grants. **Supporting actor(s):** None.

**Trigger:** Authorized staff opens audit history.

**Preconditions:** Authorized audit search/view request. Applicable Section 1.3 checks and branch eligibility apply.

##### Main success path

1. Authorized staff opens audit history.
2. System checks current role, resource and operational/financial/security scope.
3. Staff submits permitted search/filter request.
4. System retrieves relevant recorded event history, actor, timestamp and reason where required.
5. System displays authorized results and linked accountable business facts.
6. Staff reviews history; record generation remains part of relevant domain operations, not a manual overwrite action.

##### Alternative flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-032-A1 | 4 | No matching events — show accurate empty result. |
| UC-032-A2 | 3 | Operational, financial or security history — scope results to actual grants; owner oversight does not imply unrestricted mutation. |

##### Exception flows

| Branch | Main path step | Condition and response / exit |
| --- | ---: | --- |
| UC-032-E1 | 2 | Unauthorized domain or revoked permission — deny protected history. |
| UC-032-E2 | 3 | Invalid query — safely reject/handle without exposing extra records. |
| UC-032-E3 | 6 | Attempted arbitrary modification or silent financial overwrite — deny; corrections follow accountable domain process. |

**Successful postconditions:** Read-only scoped history; critical operations auditable.

**Handoffs:** Relevant domain operation for correction; no mutation here.

**Requirements:** FR-088, 099. **Effective FR priorities:** FR-088 (M), FR-099 (M).

**Related constraints and planned verification:** BR-043–045; INV-021/028/029; FR-048/080 supporting; AC-020/029/034
related; propose scoped search tests. Verify the observable success and exception paths against the linked requirements;
new executable tests are pending.

**Open design details:** Exact audit fields, filtering, retention and permission actions later; not unrestricted admin
audit access.

## 5. Shared Exceptions and Verification

### 5.1 Cross-cutting business behavior

These obligations apply to the relevant cases, even when not repeated in every narrative. Policy and invariant wording
remains authoritative in BRP; normative FRs remain in SRS.

| Concern | Observable system behavior | References |
| --- | --- | --- |
| State separation | Order, payment attempt, transaction, allocation, shipment, return, refund and settlement facts are independent; never infer one from another. | BR-029, INV-013–025, SAD-001–003/023; Doc 07 |
| Identified operation retry | Equivalent retry returns existing result; changed checkout payload with same identity rejected. Genuine separate transactions retained. No duplicate local/financial effect. | FR-030/035/039; CR-001/005/006; SA-TC-002/003/005/010/014 |
| Inventory | Available = sellable on-hand − reserved; cart never reserves; allocate atomically at placement, release once when safe, consume on physical handover; inspected sellable restoration only. | BR-008–015, INV-001–008, FR-028/074–080 |
| External uncertainty | Reconcile unknown payment, booking and refund before unsafe retry/release; preserve commitments and verified late/excess facts. | CR-001/003/004/005; FR-037/039/044/046/050 |
| Notifications | Schedule significant order/shipment notifications after successful business commitment; show actual status and allow recovery if delivery fails. Identity messages use applicable registration/recovery requirements. Notification failure never invalidates a committed purchase or permits repeat purchase. | FR-003/004/055/064, SAD-024, EX-022, SA-TC-017 |
| Money | Exact BDT representation, order-time allocated values, cap committed and succeeded refunds, separate shipping and transport policies. Recognize reporting events without overwriting historical facts. | BR-024–030/044, INV-017–022/025, DR-010/015, CR-005/008 |
| Data protection | Resource-scoped ownership/verified guest access, distinct staff identity, current authorization and applicable MFA; private evidence distinct from public catalog media. | FR-041/085/086, INV-026–029; Authorization and Security Design |
| Audit and recovery | Preserve actor/time/reason where required, movements and financial facts with adjustments. On failure preserve valid committed records and reconcile external outcome. | FR-048/080/088/099, INV-029/030, AC-031 |
| Demo boundary | Synthetic data only, deterministic payment mock or verified sandbox, mock/manual courier, no real payment or live dispatch; provider capabilities and commercial compliance not established. | SRS Sections 6 and 8; Business Rules data policy |

State-transition details, exact resource/action grants, API and database transaction design are downstream; this
document describes the required behavior, not a specific implementation.

### 5.2 Verification design

- Verify unique registration, secure verification/recovery, profile ownership, guest order scope and staff-session
revocation; test permissions separately from UI visibility.
- Exercise all supported catalog fields and filter dimensions, publication with zero stock, variant unavailability,
valid/invalid hierarchy and category/collection membership.
- Test exact checkout and merge calculations, price reconfirmation, conflicting duplicate submissions, last-unit
concurrency, atomic rollback and notification failure after commit.
- Test payment initiation cutoff separately from safe stock release, 5-minute reconciliation, 60-minute escalation, COD
expiry/confirmation race, late/excess successful payments, cancellation versus handover and uncertain courier booking.
- Exercise quantity overlap, seven-day boundary, damaged inspection, replacement exhaustion, net partial
refunds, pending commitments, unknown refund reconciliation and conditional coupon logic.
- Test mandatory policy administration independently of optional CMS, scoped customer and audit access, role
self-escalation prevention, event-based reports and CSV permission when enabled. All unresolved details in Section 6
remain prerequisites to their feature-specific tests.

The global EX exception register belongs to [System Analysis](system-analysis.md#63-exceptions-and-recovery) . The
[SRS acceptance scenarios](../02-requirements/srs.md#72-acceptance-scenarios-and-verification) defines AC and SA-TC
outcomes. Each case links its applicable constraints and planned verification. Test Specifications will add executable
fixtures and commands; Test Report will identify actual outcomes and the build under test.

## 6. Open Flow Decisions

The following are feature-readiness gates, not newly approved decisions or closed implementation tasks.

| Topic | Resolution stage |
| --- | --- |
| Complete detailed use case narratives | 32 approved use cases; implementation verification pending |
| Formal independent state transition models, event ordering and state ownership | Workflows |
| Resource-action permissions, field-level scope, privileged approvals | Authorization |
| Authentication tokens, MFA, rate limits, media access, retention/deletion | Authorization and Security Design and spikes 006/007 |
| Exact delivery-zone data, serviceability/working-day calendar, configurable value ranges | Delivery/settings design before relevant slice |
| Financial per-unit residual allocation, exceptional shipping refunds, provider evidence/matching | Finance design, Doc 10/11; spike 004 |
| Policy content admin action and test/API coverage | Authorization/11/21 before content feature; M branch stays |
| Low-stock thresholds, reporting denominator/eligibility, moderation fields | Applicable enhancement design only |
| API request validation, database constraints, retry identity and transaction mechanics | Software Design, Database Design and API Design; spikes 002/003/004/005 |
| Full RTM across 171 requirements, executable tests and measured evidence | RTM and Test Plan and implementation |
| Legal/statutory compliance and live integrations | Commercial launch prerequisites; portfolio uses synthetic data and mock/sandbox |

OI-004, OI-008 and OI-013 retain the dispositions in SRS Section 8.1. Pending design details must be resolved before
their affected implementation slices. The portfolio uses synthetic records and mock or sandbox integrations.

## References

- [SRS](../02-requirements/srs.md) — effective requirements and priorities.
- [Business Rules](../01-product/business-rules.md) — eligibility and financial policies.
- [System Analysis](system-analysis.md) — actors, exceptions and model context.
- [Workflows](workflows.md) — transitions and recovery.
- [Authorization](authorization.md) — effective grants and pending actions.
- [RTM](../02-requirements/traceability-matrix.md) — requirement associations.
