# SHAAJ — Authorization and Permission Matrix

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-AUT-001 |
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

- [1. Access Model](#1-access-model)
  - [1.1 Principals and audiences](#11-principals-and-audiences)
  - [1.2 Policy rules and decision sequence](#12-policy-rules-and-decision-sequence)
  - [1.3 Grant types and matrix legend](#13-grant-types-and-matrix-legend)
- [2. Role Responsibilities](#2-role-responsibilities)
  - [2.1 Explicit grants and restrictions](#21-explicit-grants-and-restrictions)
- [3. Resource–Action Matrix](#3-resourceaction-matrix)
  - [3.1 Matrix interpretation](#31-matrix-interpretation)
  - [3.2 Narrow-operation validation](#32-narrow-operation-validation)
- [4. Access Conditions](#4-access-conditions)
  - [4.1 Customer and verified guest ownership](#41-customer-and-verified-guest-ownership)
  - [4.2 Business-state guards](#42-business-state-guards)
  - [4.3 Field, customer and audit scope](#43-field-customer-and-audit-scope)
  - [4.4 Integration and service execution](#44-integration-and-service-execution)
- [5. Privileged Access Lifecycle](#5-privileged-access-lifecycle)
  - [5.1 Session and credential context](#51-session-and-credential-context)
- [6. Pending Grants and Decisions](#6-pending-grants-and-decisions)
  - [6.1 Candidate action disposition](#61-candidate-action-disposition)
  - [6.2 Privilege, scope and concurrency decisions](#62-privilege-scope-and-concurrency-decisions)
- [7. Verification Scenarios](#7-verification-scenarios)
  - [7.1 Allowed and denied operations](#71-allowed-and-denied-operations)
  - [7.2 Matrix-driven and revocation checks](#72-matrix-driven-and-revocation-checks)
- [References](#references)

## 1. Access Model

### 1.1 Principals and audiences

Authorization determines whether a particular principal may perform a specific action on a particular resource in its
current business state. Authentication alone, an actor association, a route, a visible button, or possession of
an identifier is insufficient.

Subjects include public visitors, guest-cart sessions, verified order-scoped guest sessions, customer accounts, staff
accounts, integrations and controlled background jobs. Protected resources include orders, payments, customer
information, returns, inventory, staff accounts, configuration, audit history and private evidence. Public catalog and
policy reads are intentionally public only for published content.

An explicit permission must be intersected with release applicability, identity/session validity, required MFA,
resource ownership or field scope, business guards and required audit/transactional consistency. Deny by default if
any required condition is not satisfied. In particular, optional features remain disabled in MVP even when a role has
the relevant future authority. No grant permits overriding business invariants. No real merchant credentials or
unrestricted reviewer credentials are required for the portfolio demo.

| Context | Allowed surface | Deny / guard |
| --- | --- | --- |
| Unauthenticated visitor | Published catalog and policy content, registration/login/recovery entry, own guest cart and guest checkout | No private profile, order, staff or unpublished product access; abuse controls |
| Verified guest | Exact authorized order and permitted tracking/after-sales actions | No other order or account-wide history; recheck order-specific session and eligible action; order ID/email alone insufficient |
| Customer | Own profile, eligible address management, cart, orders, payment and after-sales | Customer audience, active session, ownership; no other customer data or admin API |
| Staff | Explicit permitted actions in assigned domain | Staff audience, current grants, account/session status, MFA where applicable, resource and state scope; no role-name-only shortcuts |
| Payment/courier provider | Designated integration event flow only | Authenticate or independently verify provider result, correlate reference and verify amount/state where applicable; no staff access |
| Notification provider | Transactional message delivery | Only notification data necessary for delivery; no business state authority |
| Background job (technical execution context, not ACT role) | Approved reconciliation, expiration, notification and related application commands | Explicit command allowlist candidate, authoritative state checks, auditable job origin; do not reuse unrestricted staff credentials |

### 1.2 Policy rules and decision sequence

| Rule ID | Rule |
| --- | --- |
| AUTH-001 | Staff permissions shall be denied by default. |
| AUTH-002 | Customers shall access only their own protected resources. |
| AUTH-003 | Guest credentials shall be limited to the authorized order. |
| AUTH-004 | Deactivated accounts shall lose protected access. |
| AUTH-005 | Role revocation shall affect subsequent protected operations. |
| AUTH-006 | Administrative role management shall not permit unrestricted self-escalation. |
| AUTH-007 | Privileged staff shall satisfy applicable MFA requirements. |
| AUTH-008 | Staff shall not bypass business invariants through administrative privileges. |
| AUTH-009 | Sensitive role changes and financial operations shall be auditable. |
| AUTH-010 | System Administration shall not automatically grant business or finance permissions. |

Authorization decision model: verify authenticated identity or valid guest credential → active account/session →
applicable MFA → identify resource/action → explicit grant → ownership/data scope → state/action guards → allow or
deny by default → required audit. Audit denied security-sensitive attempts without leaking private data. Mutations
must also satisfy transactional consistency (INV-030). No browser-side authorization reliance.

```mermaid
flowchart TD
 A[Protected operation] --> B{Valid principal and audience?}
 B -->|No| X[Deny safely and audit as required]
 B -->|Yes| C{Active account/session and required MFA?}
 C -->|No| X
 C -->|Yes| D{Explicit effective action authority?}
 D -->|No or candidate only| X
 D -->|Yes| E{Ownership, data scope and release valid?}
 E -->|No| X
 E -->|Yes| F{Business guards satisfied?}
 F -->|No| X
 F -->|Yes| G[Execute scoped action and preserve required audit]
```

This is a logical reconstruction, not a running guard or a proof of atomicity. For a public operation, apply its
public projection and abuse controls instead of a protected-session requirement. For integration and job commands,
apply the separately verified principal and command scope. All mutation guards must hold at the point of commitment;
race handling remains an implementation decision (A08-30).

### 1.3 Grant types and matrix legend

| Cell | Meaning | Effective disposition |
| --- | --- | --- |
| E | Explicit approved grant | Permit only with all Section 1.2 guards and applicable scope |
| R | Explicit restricted read | Permit only the relevant fields/resources; no write, no unapproved field projection |
| D | Scoped decomposition of an existing grant | Not an independent expansion of authority; confirm exact narrower operation and projection within the parent grant before mapping an endpoint/seed |
| P | Unresolved candidate grant or scope | Deny; requires explicit separate decision |
| — | No grant | Deny by default |

M/S/C denote the applicable SRS release priority; mixed requirements remain subject to their individual SRS
priorities. A read with optional analytics does not acquire analytics in MVP. For E/R entries with unresolved data
fields, only already authorized scoped fields may be returned; ambiguous fields remain denied. D entries are held from
independent seed assignment until decomposition validation; the underlying explicit approved grant remains valid.
Candidate approval is not implicit in document approval. An unresolved mandatory action is an implementation blocker
for the affected slice, not a scope reduction.

## 2. Role Responsibilities

| Role | ACT | Approved primary authority | Critical boundary |
| --- | --- | --- | --- |
| OWN — Business Owner | ACT-003 | Catalog, inventory and order visibility; applicable business/financial summaries; oversight audit summaries | No unrestricted raw customer, staff or financial transaction access |
| MGR — Store Manager | ACT-004 | Catalog/product management, inventory, orders, packed cancellation exception, applicable reports, business/delivery policies, operational audits | No refund execution or security role administration by default |
| CAT — Catalog Manager | ACT-005 | Catalog/product management, publication, archival; inventory visibility | No order or finance mutation; category/collection/media action split pending |
| INV — Inventory Manager | ACT-006 | Inventory receiving/adjustment/inspection, catalog and inventory read; restricted order view | No fulfillment or refund execution by default; return receipt and exchange allocation candidate |
| ORD — Order Operator | ACT-007 | View catalog/inventory/orders, confirm COD, process, pack, dispatch, normal cancellation | No packed exception, refund or payment authority; shipment booking/events candidate |
| MKT — Marketing Manager | ACT-008 | View catalog; promotions/banners/campaigns, moderation (later releases) | No mandatory policy authority inferred from marketing, no finance or order data grant |
| SUP — Customer Support | ACT-009 | Permitted orders, relevant inventory, customer information, review/approve eligible returns, support notes and review moderation when enabled | No refund approval or exchange dispatch authority inferred |
| FIN — Finance Operator | ACT-010 | Permitted orders, restricted customer information, refund approval/execution, financial reconciliation, applicable financial reports and audit | No arbitrary order state mutation, no unrestricted customer data |
| ADM — System Administrator | ACT-011 | Staff accounts, allowed role assignments, security settings and security audits | No automatic business or finance authority; no self-escalation |

### 2.1 Explicit grants and restrictions

- Business Owner and Store Manager may view applicable business and financial summaries; owner does not receive
unrestricted raw customer data.
- Store Manager may manage business policies and delivery configuration; System Administrator manages security/account
configuration. A shared settings interface is not a shared permission.
- Audit scope: FIN financial audits; ADM security audits; MGR operational audits; OWN authorized oversight summaries.
FR-099 is mandatory; FR-095–098 reporting features have their own release scope.
- Staff may have multiple authorized business roles. Privileged assignments require independent approval; all
assignments remain subject to active status, current permissions, MFA where applicable, field/resource scope and
business guards. No role grants universal bypass.
- Predefined MVP roles. System Administrator cannot increase own privileges. Privileged assignment needs separate
owner-authorized approval ; requester and approver must differ . Owner oversight does not imply an unrestricted role
administration API or ability to approve one's own grant.
- FIN may approve and execute an authorized refund under this policy. Do not invent a two-person refund-approval rule.
Refund-specific maker/checker restrictions, if desired, require a separate decision.

## 3. Resource–Action Matrix

| Action | Release | OWN | MGR | CAT | INV | ORD | MKT | SUP | FIN | ADM | Scope and guard / FR references |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `catalog.read` | M | E | E | E | E | E | E | E | E | — | FR-065–073, UC-017; ADM denied; staff projection distinct from published public catalog |
| `product.write` | M | — | E | E | — | — | — | — | — | — | FR-065, UC-017; no historical mutation |
| `product.publish` | M | — | E | E | — | — | — | — | — | — | FR-072; valid publication, stock not required for publication |
| `product.unpublish` | M | — | D | D | — | — | — | — | — | — | FR-072, UC-017; separate from archive; verify permitted transition |
| `product.archive` | M | — | E | E | — | — | — | — | — | — | FR-073; preserve historical references |
| `variant.write` | M | — | D | D | — | — | — | — | — | — | FR-068–071; unique SKU, supported attributes, price and media scope |
| `category.write` | M | — | P | P | — | — | — | — | — | — | FR-066, UC-018; catalog responsibility supports candidate, explicit action grant missing |
| `collection.write` | M | — | P | P | — | — | — | — | — | — | FR-067, UC-018; marketing campaign assignment is not unrestricted collection editing |
| `product.media.manage` | M | — | P | P | — | — | — | — | — | — | FR-071; product-only upload/attach, no arbitrary private asset read |
| `inventory.read` | M | E | E | E | E | E | — | R | — | — | FR-074, UC-020; SUP limited relevant inventory; no implicit cost access |
| `inventory.movement.read` | M | — | P | — | P | — | — | — | — | — | FR-080; clarify movement fields and actor visibility |
| `inventory.receive` | M | — | E | — | E | — | — | — | — | — | FR-075, UC-019; duplicate receipt prevention and audit |
| `inventory.adjust` | M | — | E | — | E | — | — | — | — | — | FR-076; no negative available or reserved encroachment |
| `inventory.inspect_return` | M | — | E | — | E | — | — | — | — | — | FR-060–061, UC-026; physical receipt and recorded inspection |
| `inventory.restock` | M | — | D | — | D | — | — | — | — | — | FR-061; sellable inspection and disposition; no uninspected release |
| `order.read` | M | E | E | — | R | E | — | R | R | — | FR-042, UC-021; limited projection for INV and purpose-limited reads for SUP FIN; CAT MKT ADM not granted |
| `order.confirm_cod` | M | — | E | — | — | E | — | — | — | — | FR-043; contact verified, active allocation, deadline |
| `order.process` | M | — | E | — | — | E | — | — | — | — | FR-045; verified payment or COD confirmation |
| `order.pack` | M | — | E | — | — | E | — | — | — | — | FR-045; valid merchandise and allocation |
| `order.cancel_normal` | M | — | E | — | — | E | — | — | — | — | FR-046; eligible pre-pack only; safe payment handling |
| `order.cancel_packed` | M | — | E | — | — | — | — | — | — | — | CR-003; no handover, booking resolved, audit; no ORD or customer |
| `shipment.book` | M | — | P | — | — | P | — | — | — | — | FR-050–051, UC-023; explicit dispatch grant does not fully define booking authority |
| `shipment.handover` | M | — | E | — | — | E | — | — | — | — | FR-079; actual physical handover consumes reservation once |
| `shipment.event.manual` | M | — | P | — | — | P | — | — | — | — | FR-052/054; verified evidence, no stale regression; no financial authority |
| `shipment.reattempt_rto` | M | — | P | — | — | P | — | — | — | — | FR-054; verified reattempt or receipt, no second consumption |
| `settings.delivery.manage` | M | — | E | — | — | — | — | — | — | — | FR-049/089; serviceability/charge changes; no security settings |
| `payment.transaction.read` | M | — | — | — | — | — | — | — | P | — | FR-033–038, UC-024; financial reconciliation supports necessary access, field scope unresolved |
| `payment.reconcile` | M | — | — | — | — | — | — | — | E | — | FR-034–038; preserve transactions, verified evidence |
| `payment.exception.resolve` | M | — | — | — | — | — | — | — | P | — | FR-037/038, CR-001; specify resolution types and guards; not arbitrary order confirm |
| `settlement.reconcile` | M | — | — | — | — | — | — | — | E | — | FR-038; delivery alone does not imply settlement |
| `settlement.read_record` | M | — | — | — | — | — | — | — | D | — | FR-038; accountable evidence; clarify write and correction split |
| `customer.read` | M | — | — | — | — | — | — | E | R | — | FR-086; purpose-limited, no secrets; owner unrestricted raw data prohibited |
| `customer.search` | M | — | — | — | — | — | — | D | P | — | FR-086; scoped search and projections; no arbitrary enumeration |
| `support.note.write` | S | — | — | — | — | — | — | E | — | — | FR-087 S; relevant notes only, scoped and audited |
| `return.review` | M | — | — | — | — | — | — | E | — | — | FR-059, UC-025; relevant order only |
| `return.approve` | M | — | — | — | — | — | — | E | — | — | FR-059; policy eligibility, quantity; not refund approval |
| `return.reject` | M | — | — | — | — | — | — | D | — | — | FR-059; reason, no unjustified approval bypass |
| `return.exception_review` | M | — | P | — | — | — | — | P | — | — | BRP return exceptions; exact policy exception authority not settled |
| `return.receive` | M | — | P | — | P | — | — | — | — | — | FR-060; inspection grant does not explicitly assign receipt; coordinate SUP case visibility |
| `return.read_inspection` | M | — | P | — | P | — | — | P | — | — | FR-060/064; field and evidence scope |
| `exchange.allocate_confirm` | M | — | P | — | P | — | — | — | — | — | FR-062; after successful inspection, same product/equal value; no early hold |
| `exchange.dispatch` | M | — | P | — | — | P | — | — | — | — | FR-062/079, UC-026; valid allocation, handover only; role not explicitly granted for replacement |
| `refund.read` | M | P | P | — | — | — | — | P | P | — | FR-039/063; Phase 03 broad read vs Phase 04 summary; exact record fields unresolved |
| `refund.approve` | M | — | — | — | — | — | — | — | E | — | FR-039/063; sufficient refundable balance includes committed pending |
| `refund.execute` | M | — | — | — | — | — | — | — | E | — | FR-039/063; valid approval, verified result, no duplicate external transfer |
| `refund.reconcile_retry` | M | — | — | — | — | — | — | — | D | — | FR-039, CR-005; unknown outcome reconcile before retry; retained obligation |
| `promotion.manage` | S | — | — | — | — | — | E | — | — | — | FR-090–092 S; eligibility, one coupon, deferred enhancement |
| `campaign.banner.manage` | S | — | — | — | — | — | E | — | — | — | FR-092–093 S; optional merchandising, no mandatory policy control assumed |
| `review.moderate` | C | — | — | — | — | — | E | E | — | — | FR-100 C; only if reviews enabled; verified-purchase linkage |
| `policy.content.manage` | M | — | E | — | — | — | — | — | — | — | FR-094 M, Phase 04 prose/Phase 05 mandatory content; separate action from banners; split edit/publish candidate |
| `policy.content.publish` | M | — | D | — | — | — | — | — | — | — | FR-094; publish valid business policy, version history; exact approval mechanism open |
| `report.business.read` | S | E | E | — | — | — | — | — | — | — | FR-095–097 S; authorized summaries, no raw customer details |
| `report.finance.read` | S | — | — | — | — | — | — | — | E | — | FR-097 S; finance reports; OWN MGR applicable financial summaries only |
| `report.export` | C | P | P | — | — | — | — | — | P | — | FR-098 C; no implied export from read; explicit field allowlist required |
| `staff.create_activate_deactivate` | M | — | — | — | — | — | — | — | — | E | FR-083; state checks and revoke on deactivation |
| `staff.read` | M | P | — | — | — | — | — | — | — | D | FR-083; Phase 03 OWN broad staff read not confirmed granularly |
| `role.assignment.manage` | M | — | — | — | — | — | — | — | — | E | FR-084; allowed assignments only; no self-escalation |
| `role.assignment.approval.request` | M | — | — | — | — | — | — | — | — | D | FR-084; independent owner-authorized approval prerequisite |
| `role.assignment.approval.decide` | M | — | — | — | — | — | — | — | — | — | FR-084, Phase 05 privileged_approvals; requester ≠ approver; no self-benefit escalation |
| `role.assignment.apply` | M | — | — | — | — | — | — | — | — | D | FR-084; recheck current authority and approval binding; precise consumption mechanism open |
| `settings.security.manage` | M | — | — | — | — | — | — | — | — | E | FR-089; not business settings or finance |
| `settings.business.manage` | M | — | E | — | — | — | — | — | — | — | FR-089; supported business policies only, no unrestricted arbitrary key access |
| `audit.operational.read` | M | — | E | — | — | — | — | — | — | — | FR-099 M; operational scope only |
| `audit.financial.read` | M | — | — | — | — | — | — | — | E | — | FR-099 M; financial scope only |
| `audit.security.read` | M | — | — | — | — | — | — | — | — | E | FR-099 M; security scope only |
| `audit.oversight.read` | M | E | — | — | — | — | — | — | — | — | FR-099 M; authorized summaries, no raw all-domain log grant |
| `audit.modify_delete` | All (denied) | — | — | — | — | — | — | — | — | — | BR-043/044, INV-029, SEC-016; no user silent rewrite |

### 3.1 Matrix interpretation

- A role omitted from the relevant permission matrix receives no implicit grant. Permission to reconcile a transaction is
not permission to browse all financial records; necessary scoped access must be resolved before the feature.
- Owner/manager applicable financial summaries are expressly allowed in Section 2 under their summary permissions, not
detailed `payment.transaction.read` or `refund.read` rights. Restricted audit views do not permit
all-domain raw record access.
- `role.assignment.approval.decide` has no named role grant in the current specification. Its required independent owner-authorized
approver is still unidentified; all nine role cells deny until resolved. The approval guard itself remains mandatory.
- `audit.modify_delete` has no staff grant. Required retention/anonymization operations are governed separately; no
silent audit/financial rewriting.
- Combined logical keys (e.g. `product.write`, `staff.create_activate_deactivate`) describe the approved action family;
operation-specific checks remain mandatory. Split concrete endpoint permissions only when the narrower operation is
verified, without widening authority.

### 3.2 Narrow-operation validation

| Logical action | Role(s) | Narrow scope | Disposition |
| --- | --- | --- | --- |
| `product.unpublish` | MGR, CAT | FR-072, UC-017; separate from archive; verify permitted transition | Validate narrow scope against parent grant before use |
| `variant.write` | MGR, CAT | FR-068–071; unique SKU, supported attributes, price and media scope | Validate narrow scope against parent grant before use |
| `inventory.restock` | MGR, INV | FR-061; sellable inspection and disposition; no uninspected release | Validate narrow scope against parent grant before use |
| `settlement.read_record` | FIN | FR-038; accountable evidence; clarify write and correction split | Validate narrow scope against parent grant before use |
| `customer.search` | SUP | FR-086; scoped search and projections; no arbitrary enumeration | Validate narrow scope against parent grant before use |
| `return.reject` | SUP | FR-059; reason, no unjustified approval bypass | Validate narrow scope against parent grant before use |
| `refund.reconcile_retry` | FIN | FR-039, CR-005; unknown outcome reconcile before retry; retained obligation | Validate narrow scope against parent grant before use |
| `policy.content.publish` | MGR | FR-094; publish valid business policy, version history; exact approval mechanism open | Validate narrow scope against parent grant before use |
| `staff.read` | ADM | FR-083; Phase 03 OWN broad staff read not confirmed granularly | Validate narrow scope against parent grant before use |
| `role.assignment.approval.request` | ADM | FR-084; independent owner-authorized approval prerequisite | Validate narrow scope against parent grant before use |
| `role.assignment.apply` | ADM | FR-084; recheck current authority and approval binding; precise consumption mechanism open | Validate narrow scope against parent grant before use |

## 4. Access Conditions

### 4.1 Customer and verified guest ownership

| Resource/action | Public / unverified guest | Verified order guest | Registered customer | Required guard |
| --- | --- | --- | --- | --- |
| Published catalog and policies | Allowed | Allowed | Allowed | Published content only |
| Register, login, initiate recovery | Allowed entry | Allowed entry | Allowed entry where applicable | Abuse limits; generic responses; valid single-use credential for completion |
| Profile, password, address book | Denied | Denied | Own account; multiple addresses S | Active customer audience; ownership; password-change session invalidation |
| Shopping cart | Own guest cart only | Own guest cart only | Own account cart | Cart identity; merge authorized source and target; CR-006; no reservation |
| Checkout quote and placement | Own guest cart | Own guest cart | Own account cart | Valid contact/address, serviceability, eligible quote; idempotency |
| Order history | Denied | Denied account-wide | Own orders | No other customer resource |
| Order detail and tracking | Denied | Exact verified order | Own order | Valid scoped credential/session; minimal projection |
| Payment attempt/status | Denied unless authorized order context established | Exact authorized order, eligible attempt | Own eligible order | Safe retry and reconciliation; no provider/staff impersonation; proof binding pending A08-21 |
| Customer cancellation | Denied without authorized order context | Exact eligible verified order | Own eligible order | Pre-pack only, payment safe; never manager exception |
| Return/exchange request and status | Denied without authorized order context | Exact eligible verified order | Own eligible order | BRP return rules; quantity, evidence and scope; no staff approval action |
| Wishlist / review | Denied | Denied | Own wishlist / verified purchase review, C | Feature enabled; review moderation separate |
| Staff resources | Denied | Denied | Denied | Separate staff audience and explicit staff action authority |

Guest order verification uses order number and matching email to initiate a single-use credential, generic response
regardless of matching result, consumption after verification and a session scoped to one order. Guest verification
does not convert a customer identity into staff authority, grant account-wide history, or authorize an unrelated cart.
A newly placed guest order requires an authorized order context for any protected follow-up; exact proof binding is to
be specified in API/Security Design. Do not expose private order data through guessed identifiers, tracking links,
notification links or unauthorized return evidence. Public and customer views use permitted fields only; customer
ownership is checked on every protected resource, not only its parent order.

### 4.2 Business-state guards

| Operation | Effective staff authority | Additional guard / outcome |
| --- | --- | --- |
| Product publication | MGR/CAT | Required product information and valid variant; stock zero is not publication prohibition; purchase requires availability |
| Inventory receipt/adjustment | MGR/INV | Movement/audit, no negative availability, protected existing allocations, no duplicate effect |
| COD confirmation | MGR/ORD | Verified contact, active allocation, 24-hour unconfirmed deadline; confirmed allocation retained |
| Online payment reconciliation | FIN | Independently verified provider evidence; do not infer success/failure from browser redirect/timeout, preserve verified financial facts; order confirmation follows validated business workflow, not arbitrary FIN order mutation |
| Process and pack | MGR/ORD | Verified sufficient online payment or confirmed COD, valid allocation, state guards |
| Normal cancellation | MGR/ORD; eligible customer under own-order scope | Before packing; safe payment reconciliation and release eligibility |
| Packed cancellation | MGR only | No physical handover, courier booking resolved, payment safely handled, audit |
| Shipment handover | MGR/ORD | Physical dispatch and valid shipment/allocation; consume once; not booking or packing |
| Return review/eligible approval | SUP | Eligible delivered quantity, return window and policy; not refund authorization |
| Returned stock inspection | MGR/INV | Physical receipt and recorded disposition; only sellable items restored; receipt authority separately unresolved |
| Exchange allocation/dispatch | Candidate grants only | Same-product equal-value replacement, successful inspection first; no dispatch without allocation; candidate authority unresolved |
| Refund approval/execution | FIN | Valid obligation, net eligible value, verified funds minus succeeded and committed pending refunds; verified result; reconcile unknown attempt before retry |
| COD settlement | FIN | Verified collection/settlement evidence; not inferred from delivered state |
| Audit recording | System operation, required for critical actions | Preserve history; permission to act does not confer permission to edit audit records |

FIN may both approve and execute an authorized refund under the action matrix. Independent approval required for
privileged role assignment is not an additional two-person refund rule. A different maker/checker policy would require
separate approval. Financial reporting recognizes delivery, collection and settlement events independently (CR-008);
no authority to overwrite historical financial facts. See BRP for exact financial and eligibility policies, WFS for
transitions and idempotency semantics.

### 4.3 Field, customer and audit scope

| Information | Approved authority/scope | Exclusions / open work |
| --- | --- | --- |
| Staff catalog | OWN/MGR/CAT/INV/ORD/MKT/SUP/FIN | No ADM grant; private media and costs need appropriate projection |
| Inventory | OWN/MGR/CAT/INV/ORD; SUP relevant only | No implicit finance or unit cost access; movement read scope pending |
| Orders | OWN/MGR/ORD; INV restricted; SUP/FIN permitted orders | No cross-domain general search or unrelated customer details |
| Customer records | SUP legitimate business purpose; FIN restricted | OWN not unrestricted raw access; no secrets; FIN search candidate |
| Support notes | SUP, S release | Relevant notes, protect sensitive information; no unrelated access |
| Operational audit | MGR | Operational domain only |
| Financial audit | FIN | Finance domain only |
| Security audit | ADM | Security domain only; no business/financial logs merely by admin role |
| Oversight summaries | OWN | Authorized summaries, not unrestricted raw logs |
| Reports | OWN/MGR business and applicable financial summaries; FIN finance, S | CSV export C, explicit role/field grant pending |
| Return evidence | Authorized case-specific access only | Exact role/projection/storage binding pending; no public object URL |

Scope applies to list, search, detail, count, aggregate, download and export as well as writes. Apply authorization
before returning any unauthorized record or count; use safe field projections and redaction. Never disclose password
hashes, session token hashes, recovery credentials, MFA secrets, provider secrets or unnecessary personal information.
Do not silently modify financial facts or audit history. Retention and lawful anonymization follow BRP and
Operations/Security Design, not arbitrary staff delete authority. Exact field-level projections remain A08-05/09/21/26
and must be decided before the relevant read interface is implemented.

### 4.4 Integration and service execution

Provider events require trusted verification, reference correlation and applicable amount/currency checks before
changing business state. The provider principal is limited to its integration surface. Background jobs execute
allowlisted application commands and recheck current state; they retain an accountable origin and operation identity.
Notification providers receive only delivery-required data. Client UI visibility never substitutes for server checks.

API Design and Security Design will specify exact service credentials, command boundaries and field projections.
Pending scopes remain denied until explicitly resolved.

## 5. Privileged Access Lifecycle

Predefined MVP roles are the baseline. ADM can manage allowed role assignments, not arbitrarily increase authority or
create unrestricted roles. Privileged role assignment requires separate owner-authorized approval. Requester and
approver must differ; no self-escalation. The pending decisions include the independent approver identity and exact
privileged-role set, approval expiry/consumption, or safe bootstrap and recovery procedure. Those remain open
A08-15/16/17; until resolved, deny a privileged assignment lacking valid independent approval. Do not grant OWN a
blanket role-administration endpoint merely because the role oversees business operations.

| Lifecycle event | Effective constraint |
| --- | --- |
| Create/activate staff | ADM permitted, valid account lifecycle; no automatic privilege escalation |
| Request sensitive assignment | Narrow decomposition of allowed role administration; exact mechanism pending |
| Approve privileged assignment | Separate owner-authorized approver required, identity unresolved; no self-approval |
| Apply assignment | ADM only within approved authority and valid applicable approval; recheck target/current grants and audit |
| Revoke role | Allowed administration within scope; subsequent unauthorized operations denied |
| Deactivate account | ADM within staff lifecycle; subsequent protected operations denied |
| Password reset or privilege change | Invalidate/revalidate existing access as applicable; rotate session on authentication/privilege-level changes |
| MFA enrollment/recovery | Applicable staff MFA required; detailed enrollment/recovery/reset authority belongs to Security Design/SPIKE-006 |

A role revocation does not rely on client refresh or an old token expiring. Account/session status and current
permission must be checked on subsequent requests. Concurrent changes between check and commitment require an
implementation design and tests (A08-30). Record authorized changes, requester/approver identities and denied
sensitive attempts without secrets. No shared unrestricted super-admin demo credentials; use isolated synthetic roles
or a limited reviewer account.

### 5.1 Session and credential context

Customer, staff and verified guest sessions have distinct audiences. Authentication and privilege changes rotate
session identity where applicable. Deactivation, password reset and role revocation invalidate or revalidate
subsequent protected operations. Security Design will specify credentials, cookies, timeouts, MFA recovery and
bootstrap. The access decision must recheck account/session validity and current grants at the protected operation.

## 6. Pending Grants and Decisions

### 6.1 Candidate action disposition

The 19 candidate decisions comprise 18 actions with P cells and the independent approval action with no named approver
grant. Every candidate part remains non-operative until explicitly decided. Candidate role lists are proposals, not
assignments. Where
a row also has an E/R or D part in Section 3, only the candidate part is held here. No blank approval is
inferred from the document sign-off.

| Action | Candidate roles | Release | Conditions / rationale | Disposition |
| --- | --- | --- | --- | --- |
| `category.write` | MGR CAT (candidate) | M | FR-066, UC-018; catalog responsibility supports candidate, explicit action grant missing | Pending explicit owner decision; deny candidate action |
| `collection.write` | MGR CAT (candidate) | M | FR-067, UC-018; marketing campaign assignment is not unrestricted collection editing | Pending explicit owner decision; deny candidate action |
| `product.media.manage` | MGR CAT (candidate) | M | FR-071; product-only upload/attach, no arbitrary private asset read | Pending explicit owner decision; deny candidate action |
| `inventory.movement.read` | INV MGR (candidate); other authorized readers limited | M | FR-080; clarify movement fields and actor visibility | Pending explicit owner decision; deny candidate action |
| `shipment.book` | MGR ORD (candidate) | M | FR-050–051, UC-023; explicit dispatch grant does not fully define booking authority | Pending explicit owner decision; deny candidate action |
| `shipment.event.manual` | MGR ORD (candidate) | M | FR-052/054; verified evidence, no stale regression; no financial authority | Pending explicit owner decision; deny candidate action |
| `shipment.reattempt_rto` | MGR ORD (candidate) | M | FR-054; verified reattempt or receipt, no second consumption | Pending explicit owner decision; deny candidate action |
| `payment.transaction.read` | FIN (candidate detailed records); OWN MGR summaries only | M | FR-033–038, UC-024; financial reconciliation supports necessary access, field scope unresolved | Pending explicit owner decision; deny candidate action |
| `payment.exception.resolve` | FIN (candidate) | M | FR-037/038, CR-001; specify resolution types and guards; not arbitrary order confirm | Pending explicit owner decision; deny candidate action |
| `customer.search` | SUP; FIN restricted (candidate) | M | FR-086; scoped search and projections; no arbitrary enumeration | Pending explicit owner decision; deny candidate action |
| `return.exception_review` | SUP and/or MGR (candidate) | M | BRP return exceptions; exact policy exception authority not settled | Pending explicit owner decision; deny candidate action |
| `return.receive` | INV MGR (candidate) | M | FR-060; inspection grant does not explicitly assign receipt; coordinate SUP case visibility | Pending explicit owner decision; deny candidate action |
| `return.read_inspection` | INV MGR; SUP relevant summary (candidate) | M | FR-060/064; field and evidence scope | Pending explicit owner decision; deny candidate action |
| `exchange.allocate_confirm` | INV MGR (candidate) | M | FR-062; after successful inspection, same product/equal value; no early hold | Pending explicit owner decision; deny candidate action |
| `exchange.dispatch` | ORD MGR (candidate) | M | FR-062/079, UC-026; valid allocation, handover only; role not explicitly granted for replacement | Pending explicit owner decision; deny candidate action |
| `refund.read` | FIN; SUP/OWN/MGR limited summary (candidate) | M | FR-039/063; Phase 03 broad read vs Phase 04 summary; exact record fields unresolved | Pending explicit owner decision; deny candidate action |
| `report.export` | OWN MGR FIN (candidate scoped) | C | FR-098 C; no implied export from read; explicit field allowlist required | Pending explicit owner decision; deny candidate action |
| `staff.read` | ADM (implied lifecycle); OWN oversight only (candidate) | M | FR-083; Phase 03 OWN broad staff read not confirmed granularly | Pending explicit owner decision; deny candidate action |
| `role.assignment.approval.decide` | separate owner-authorized approver (identity unresolved) | M | FR-084, Phase 05 privileged_approvals; requester ≠ approver; no self-benefit escalation | Pending explicit owner decision; deny candidate action |

Resolution record for each future decision: candidate action, approved role(s), resource/field scope, release,
business guards, decision reference, owner decision (approve/reject/defer), approval date, impacted
SRS/BRP/API/seed/tests. Until recorded, deny candidate actions; required capabilities remain in scope. Implementation
and permission-seed validation are required after the relevant action scope is accepted.

### 6.2 Privilege, scope and concurrency decisions

The following decisions must be resolved before the affected feature or permission seed is accepted. Existing explicit
grants retain their narrow scope while pending extensions remain denied. The Risk and Decision Register will link each
decision to its owner, resolution and evidence.

| Decision ID | Severity | Required resolution | Accountable owner or gate |
| --- | --- | --- | --- |
| A08-03 | High | Missing exact category/collection actions; propose CAT/MGR, confirm before catalog implementation. | Owner / catalog slice |
| A08-04 | High | Variant/media actions and private asset access require separate scopes, not arbitrary upload/read grants. | Authorization / Security Design, catalog slice |
| A08-05 | High | Restricted inventory and order fields for INV/SUP/FIN; define safe projections incl. list/search/export. | Authorization / API Design before relevant views |
| A08-08 | High | Booking, manual tracking, retry/RTO action grants not fully explicit; proposed MGR/ORD, evidence/state guarded. | Owner / fulfillment slice |
| A08-09 | High | Financial transaction read and reconciliation-case resolution permission/field split not exhaustive. | Finance slice / Authorization / API Design |
| A08-11 | High | Return receipt role not explicit; candidate MGR/INV; scope SUP review separately. | Owner / after-sales slice |
| A08-12 | High | Exchange allocation/confirmation/dispatch grants underspecified; candidate INV/MGR and ORD/MGR respectively. | Owner / after-sales slice |
| A08-13 | High | Policy exception review authority and escalation/record access not finalized. | Owner / BRP, after-sales |
| A08-15 | Critical | Privileged approver identity and exact role classification/approval lifecycle missing; requester≠approver, no self-escalation mandatory. | Owner / SPIKE-006 |
| A08-16 | Critical | Safe initial owner/admin bootstrap and recovery; no shared super admin or bypass via seed/reset flow. | Security Design / SPIKE-006 |
| A08-17 | High | Multi-role combinations: multiple roles are allowed; how conflicts and high-risk assignments are restricted is not specified. | Owner / Authorization / Security Design |
| A08-19 | High | Define protected MFA actions, enrollment/recovery/reset and session assurance policy; preserve public deployment requirement. | Security Design / SPIKE-006 |
| A08-21 | High | Guest eligible after-sales/cancel/retry scope and proof binding per endpoint; no account-wide access. | Authorization / API Design / identity slice |
| A08-23 | High | Mandatory policy management endpoint and edit/publish projection not specified; keep FR-094 mandatory; do not use optional banner permission. | Authorization / API Design / content slice |
| A08-25 | High | Report export requires explicit grant/field scope; read does not imply export. | Owner / enhancement slice |
| A08-26 | High | Domain-scoped audit filters, summary fields and sensitive redaction required; no all-domain raw owner access. | Authorization / API Design / Security Design |
| A08-27 | High | Background jobs and provider callbacks need distinct command authority and scoped event verification, not staff RBAC shortcut. | Software Design / API Design / Security Design |
| A08-28 | High | Permission namespace and endpoint/action coverage inventory finalization; API paths do not authorize actions. | Authorization / API Design |
| A08-29 | High | Negative tests for ID substitution, lists, CSV, evidence URLs, direct API calls, stale UI and settings key swapping need executable coverage. | Test Plan / feature tests |
| A08-30 | Critical | Race between privilege revocation or state change and mutation; exact transactional check strategy pending; subsequent requests must deny. | Software Design / Security Design / SPIKE-006 |
| A08-32 | Medium | Role-specific dashboard UI visibility may exceed available analytics release; use authorized operational queues, not deferred full analytics. | UI/UX Specification / UI slice |

## 7. Verification Scenarios

The following are testable authorization expectations, not completed tests. No test results are fabricated. Existing
AC and SA-TC IDs retain meanings. The test plan and executable tests will add exact payloads, fixtures and
expected response contracts.

| Condition | Required outcome | Reference |
| --- | --- | --- |
| Unauthenticated request for protected resource | Deny, no private data | NFR-008 |
| Customer A supplies B's order/address/return ID | Deny without exposing private details | AC-018, EX-020 |
| Guest guesses order ID or submits unmatched email | Generic response, no private data, abuse controls | AC-019, AUTH-003 |
| Verified guest accesses second order | Deny; scope is one verified order | INV-027 |
| Customer session sent to staff endpoint | Deny, no staff authority | AUTH-001; audience isolation |
| Staff lacks applicable MFA | Deny privileged action; follow secure challenge | NFR-016, AUTH-007 |
| CAT tries refund approval | Deny, record security event | AC-020 |
| ORD attempts packed cancellation | Deny even with normal cancellation grant | SA-TC-009 |
| MGR attempts packed cancel after physical handover | Reject invalid guard even with permission | CR-003, INV-030 |
| ADM attempts self-escalation or same requester approval | Reject and audit | AUTH-006, SA-TC-015 |
| Role revoked during session | Subsequent unauthorized operations denied | AUTH-005, EX-019, SA-TC-018 |
| Staff account deactivated while active | Subsequent protected requests denied | AC-034 |
| Authorized inventory adjustment | Preserve movement and audit | AC-029 |
| Authorized FIN exceeds balance or retries uncertain refund | Reject excess; reconcile before retry | AC-025/026, INV-019 |
| ADM requests financial records without FIN grant | Deny; security role not finance | AUTH-010 |
| Owner requests unrestricted raw customer records | Deny unless separate explicit valid authority/scope exists | Section 2 |
| List/search/export requests include unauthorized records | Filter by scope or deny; no unauthorized counts/fields | AUTH-001/002, INV-028 |
| Valid payment provider event duplicated or invalid evidence | No duplicate mutation; verify evidence and correlate | NFR-014, AC-010 |
| Attempt to set security config through business settings | Deny at resource/key action check | FR-089 |
| Disabled coupon/review/report feature accessed directly | No feature access; no silent release-scope change | FR-090–098/100 |
| Permission revoked while UI still shows button | API denies; UI refreshes safely | UXD-020, FR-085 |
| Unauthorized return evidence link or upload | Deny; scope/media validation, no leaked private URL | SEC-013 |

### 7.1 Allowed and denied operations

| ID | Given / When | Expected result |
| --- | --- | --- |
| AC-016 | Staff attempts Pending → Delivered transition | Invalid state transition is rejected |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded |
| AC-025 | Refundable balance is ৳1,200; refund request is ৳1,500 | Refund is rejected |
| AC-026 | Refund operation is retried following a timeout | No duplicate monetary refund occurs |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied |

| Scenario ID | Operation | Expected outcome |
| --- | --- | --- |
| SA-TC-009 | Packed cancellation without manager authorization | Rejected |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied |

SPIKE-006 is the approved 8-hour authentication/MFA/RBAC feasibility spike. It is not evidence of implemented
controls. Phase 07's BL-015–017 and BL-077 remain mandatory; early internal COD demo is not publicly deployable with
incomplete MFA or authorization. Release gate includes applicable permission and security tests, no known
critical/high exploitable security findings, and isolated synthetic accounts.

### 7.2 Matrix-driven and revocation checks

For each E/R cell, verify at least one valid scoped request and relevant denial cases (wrong audience, inactive
account, missing required MFA, wrong ownership/scope, invalid state). For each P or — cell, verify denial without
private-data disclosure or mutation; D cells need parent-grant validation before independent permission tests. Verify
restricted field projections on list, detail, search and aggregate responses. Use synthetic accounts per role,
including combined roles only where approved. Include privilege revocation and account deactivation during sessions,
independent approval and no self-escalation, provider spoof/replay and unknown outcome handling. Test the candidate
grants as denied until explicitly decided. No verification here is an execution result; Test Plan and
executable tests own test evidence.

## References

- [System Analysis](system-analysis.md) — actors and domain responsibilities.
- [Use Cases](use-cases.md) — actor goals and branches.
- [Workflows](workflows.md) — state and operation guards.
- [Business Rules](../01-product/business-rules.md) — policies and invariants.
- [SRS](../02-requirements/srs.md) — effective access requirements.
- [API Design](../04-architecture/api-design.md), [Security Design](../04-architecture/security-design.md) and
  [Test Plan](../07-quality/test-plan.md) — technical contracts and verification strategy; execution evidence remains
  separate.
