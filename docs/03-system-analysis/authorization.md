# SHAAJ — Authorization & Permission Matrix

**SHAAJ-AUT-001 · Version 1.0**
Software Engineering Case Study — Logical authorization specification

Candidate permissions stay denied until the Project Owner explicitly approves the action and its scope.

## Contents

- [SHAAJ — Authorization \& Permission Matrix](#shaaj--authorization--permission-matrix)
  - [Contents](#contents)
  - [00. Document Control](#00-document-control)
    - [Reference baselines](#reference-baselines)
  - [01. Authorization Scope](#01-authorization-scope)
  - [02. Actors and Role Model](#02-actors-and-role-model)
  - [03. Access Contexts](#03-access-contexts)
  - [04. AUTH Rules and Decision Model](#04-auth-rules-and-decision-model)
    - [Effective SRS requirements](#effective-srs-requirements)
    - [Authorization decision sequence](#authorization-decision-sequence)
  - [05. Staff Role Responsibilities](#05-staff-role-responsibilities)
    - [Explicit prose restrictions and grants](#explicit-prose-restrictions-and-grants)
  - [06. Resource-Action Permission Matrix](#06-resource-action-permission-matrix)
    - [Matrix interpretation notes](#matrix-interpretation-notes)
    - [Decomposition validation register](#decomposition-validation-register)
  - [07. Customer and Guest Authorization](#07-customer-and-guest-authorization)
  - [08. Privileged Assignment and Lifecycle](#08-privileged-assignment-and-lifecycle)
  - [09. Financial and Operational Guards](#09-financial-and-operational-guards)
  - [10. Data and Audit Access](#10-data-and-audit-access)
  - [11. Interface and External Boundaries](#11-interface-and-external-boundaries)
  - [12. Use Case Traceability](#12-use-case-traceability)
  - [13. Verification](#13-verification)
    - [Original verification excerpts](#original-verification-excerpts)
    - [Additional matrix-driven verification](#additional-matrix-driven-verification)
  - [14. Gap and Decision Register](#14-gap-and-decision-register)
    - [Candidate grant disposition](#candidate-grant-disposition)
  - [15. Change Governance and Approval](#15-change-governance-and-approval)
  - [Appendix A — Original Permission Matrices and Prose](#appendix-a--original-permission-matrices-and-prose)
    - [A.1 Phase 03 preliminary matrix (historical; not additive)](#a1-phase-03-preliminary-matrix-historical-not-additive)
    - [A.2 Phase 04 business operations — original matrix](#a2-phase-04-business-operations--original-matrix)
    - [A.3 Phase 04 supporting operations — original matrix](#a3-phase-04-supporting-operations--original-matrix)
    - [A.4 Explicit prose grants and restrictions](#a4-explicit-prose-grants-and-restrictions)
  - [Appendix B — Source Traceability](#appendix-b--source-traceability)

<a id="section-00-document-control"></a>

## 00. Document Control

| Attribute | Value |
| --- | --- |
| Document ID | SHAAJ-AUT-001 |
| Version | 1.0 |
| Owner | Project Owner |
| Repository path | `docs/03-system-analysis/authorization.md` |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Method | Source-grounded logical authorization analysis and explicit grant reconciliation |

### Reference baselines

| Reference | Repository location / authority |
| --- | --- |
| SHAAJ-PC-001 v1.0 | [Project Charter](../01-product/project-charter.md) |
| SHAAJ-BRD-001 v1.0 | [Business Requirements](../01-product/business-requirements.md) |
| SHAAJ-BRP-001 v1.0 | [Business Rules & Policies](../01-product/business-rules.md) |
| SHAAJ-SRS-001 v1.1 | [Software Requirements](../02-requirements/srs.md) |
| SHAAJ-SAD-001 v1.0 | [System Analysis](system-analysis.md) |
| SHAAJ-UCS-001 v1.0 | [Use Cases](use-cases.md) |
| SHAAJ-WFS-001 v1.0 | [Workflows](workflows.md) |
| Original source | `SHAAJ.md`, Phases 02–07, especially §§4.43–4.44 |
| Approved preparation | `SHAAJ-authorization-blueprint.md` |

Precedence: SRS v1.1 and BRP govern behavior and constraints; Phase 04 granular matrix and AUTH rules govern role
authority, interpreted with later approved design constraints. Preliminary Phase 03 grants are historical illustrations,
not additive. This specification does not expand the approved release scope. If authority remains unclear, deny the
action and resolve the gap before implementation. The approval status of earlier project documents is based on the
owner's explicit conversation approvals, not their historical file status fields.

Version 1.0 consolidates source grants and restrictions, classifies decompositions and unresolved candidate grants, and
adds a logical action-key matrix. It does not claim implemented security.

<a id="section-01-authorization-scope"></a>

## 01. Authorization Scope

Authorization determines whether a particular principal may perform a specific action on a particular resource in its
current business state. Authentication alone, an actor association, a route, a visible button, or possession of an
identifier is insufficient.

Subjects include public visitors, guest-cart sessions, verified order-scoped guest sessions, customer accounts, staff
accounts, integrations and controlled background jobs. Protected resources include orders, payments, customer
information, returns, inventory, staff accounts, configuration, audit history and private evidence. Public catalog and
policy reads are intentionally public only for published content.

An explicit permission must be intersected with release applicability, identity/session validity, required MFA, resource
ownership or field scope, business guards and required audit/transactional consistency. Deny by default if any required
condition is not satisfied. In particular, optional features remain disabled in MVP even when a role has the relevant
future authority. No grant permits overriding business invariants. No real merchant credentials or unrestricted reviewer
credentials are required for the portfolio demo.

The matrix in §06 owns logical staff action authority. Detailed authentication mechanisms belong to Document 12,
contracts to Document 11, transitions to Document 07, and executable verification to Document 21 and test code.

<a id="section-02-actors-and-role-model"></a>

## 02. Actors and Role Model

The original ACT identifiers are stable. Only ACT-003–011 correspond to internal staff roles; guest verification,
customer identity, integration identity and background execution are different access contexts, not staff roles.

| Actor ID | Actor | System interaction |
| --- | --- | --- |
| ACT-001 | Guest Visitor | Browse, search, cart, checkout, verified order access |
| ACT-002 | Registered Customer | Shopping, profile, addresses, orders, after-sales |
| ACT-003 | Business Owner | Business performance and operational oversight |
| ACT-004 | Store Manager | Supervise store operations and manage exceptions |
| ACT-005 | Catalog Manager | Products, categories, collections, variants |
| ACT-006 | Inventory Manager | Stock receiving, adjustments, inspection |
| ACT-007 | Order Operator | Confirm, process, pack and ship orders |
| ACT-008 | Marketing Manager | Promotions, campaigns and content |
| ACT-009 | Customer Support | Customer assistance and return requests |
| ACT-010 | Finance Operator | Payments, refunds and reconciliation |
| ACT-011 | System Administrator | Staff accounts, permissions and protected settings |
| ACT-012 | Payment Provider | Payment initiation, verification and refund results |
| ACT-013 | Courier Provider | Shipment, tracking, delivery and settlement events |
| ACT-014 | Notification Provider | Transactional message delivery |

One staff account may hold multiple authorized roles. ACT-003–011 are staff roles, not separate user populations. A
customer session cannot become staff authority; provider and job identities are not staff roles. Multiple roles do not
remove resource or state guards; unresolved high-risk combinations are A08-17. Business Owner refers to the simulated
platform role, distinct from the actual project owner who approves the project baseline.

<a id="section-03-access-contexts"></a>

## 03. Access Contexts

| Context | Allowed surface | Deny / guard |
| --- | --- | --- |
| Unauthenticated visitor | Published catalog and policy content, registration/login/recovery entry, own guest cart and guest checkout | No private profile, order, staff or unpublished product access; abuse controls |
| Verified guest | Exact authorized order and permitted tracking/after-sales actions | No other order or account-wide history; recheck order-specific session and eligible action; order ID/email alone insufficient |
| Customer | Own profile, eligible address management, cart, orders, payment and after-sales | Customer audience, active session, ownership; no other customer data or admin API |
| Staff | Explicit permitted actions in assigned domain | Staff audience, current grants, account/session status, MFA where applicable, resource and state scope; no role-name-only shortcuts |
| Payment/courier provider | Designated integration event flow only | Authenticate or independently verify provider result, correlate reference and verify amount/state where applicable; no staff access |
| Notification provider | Transactional message delivery | Only notification data necessary for delivery; no business state authority |
| Background job (technical execution context, not ACT role) | Approved reconciliation, expiration, notification and related application commands | Explicit command allowlist candidate, authoritative state checks, auditable job origin; do not reuse unrestricted staff credentials |

| Configuration | Proposed value |
| ------------------------------ | ------------------------------------------------ |
| Customer idle timeout | 7 days |
| Customer absolute lifetime | 30 days |
| Staff idle timeout | 30 minutes |
| Staff absolute lifetime | 12 hours |
| Password recovery token | 15 minutes, single-use |
| Email verification token | 24 hours, single-use |
| Guest order verification token | 15 minutes, single-use |
| Verified guest order session | 30-minute idle timeout, 2-hour absolute lifetime |
| Cookie transport | Secure, HttpOnly, host-only |
| Cookie SameSite | Lax, with independent CSRF validation |
| Password hashing | Argon2id with benchmarked parameters |

Customer and staff session audiences are separate. Rotate session on authentication or privilege-level changes;
reset/deactivation/revocation invalidate or revalidate access on subsequent protected operations. Staff TOTP selected;
hashed recovery codes, benchmarked Argon2id, opaque random tokens stored as hashes, secure host-only HttpOnly cookies,
SameSite Lax plus independent CSRF validation. Guest order access: order number and matching email initiate single-use
verification; generic response regardless of match; verified credential consumed and scoped session created. No account
enumeration. Exact rate limits, cookie names, MFA enrollment/recovery/reset flows, bootstrap and deployment hardening
belong to security design/spike 006; not decided here.

Configuration is a source snapshot; the Security Design will own implementation. Token expiration and credential
consumption must be checked independently of a UI timer. No account existence disclosure is allowed during guest
verification.

<a id="section-04-auth-rules-and-decision-model"></a>

## 04. AUTH Rules and Decision Model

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

Original decision model (§4.44): verify authenticated identity or valid guest credential → active account/session →
applicable MFA → identify resource/action → explicit grant → ownership/data scope → state/action guards → allow or deny
by default → required audit. Audit denied security-sensitive attempts without leaking private data. Mutations must also
satisfy transactional consistency (INV-030). No browser-side authorization reliance.

### Effective SRS requirements

| ID | Effective requirement | Priority | Provenance | Source |
| --- | --- | --- | --- | --- |
| FR-084 | Authorized administrators shall be able to assign and revoke roles and permissions within the approved predefined MVP roles and applicable authority. Privileged role assignment shall require separate owner-authorized approval; unrestricted self-escalation shall be prevented. | M | CR-007 | L2866 |
| FR-085 | The system shall enforce deny-by-default role and resource-level authorization on every protected operation, checking identity, account/session status, assigned permissions, ownership or resource scope, business state and operation-specific guards. Privileged staff shall meet applicable MFA requirements; revocation shall deny subsequent unauthorized operations. Sensitive role changes and financial actions shall be auditable. System administration shall not automatically confer business or finance permissions, and administrative privileges shall not bypass business invariants. | M | CR-007 | L2867 |
| FR-094 | The system shall display published delivery, return, privacy, contact and terms information. Authorized staff shall be able to manage the mandatory policy/content pages independently of deferred marketing and banner management (approved Phase 05 §§5.17, 5.27). | M | Phase 05 supporting clause | L2903 |

CR-007 original affected set remains FR-084/085; FR-094 is a supporting Phase 05 clarification, not a new CR. Cross
references: BR-023, BR-041–045; INV-026–030; SAD-020–022, SAD-025; RD-004, RD-019, RD-020; NFR-008/010/011/013/014/016;
SEC-003/004/005/011/013/014/016/018. Permission checks never override another business rule or a disabled feature.

### Authorization decision sequence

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

This is a logical reconstruction, not a running guard or a proof of atomicity. For a public operation, apply its public
projection and abuse controls instead of a protected-session requirement. For integration and job commands, apply the
separately verified principal and command scope. All mutation guards must hold at the point of commitment; race handling
remains an implementation decision (A08-30).

<a id="section-05-staff-role-responsibilities"></a>

## 05. Staff Role Responsibilities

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

### Explicit prose restrictions and grants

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
  owner-authorized approval (Phase 04 §4.44); requester and approver must differ (Phase 05 §5.17). Owner oversight does
  not imply an unrestricted role administration API or ability to approve one's own grant.
- FIN may approve and execute an authorized refund per source. Do not invent a two-person refund-approval rule.
  Refund-specific maker/checker restrictions, if desired, require a separate decision.

<a id="section-06-resource-action-permission-matrix"></a>

## 06. Resource-Action Permission Matrix

The following nine-role matrix is the consolidated logical mapping of the approved blueprint's 67 actions. It is not a
physical schema, policy engine, or executable role seed. Action names are stable documentation keys, not claimed
implementation identifiers. Original tables are retained in Appendix A for evidence only.

| Cell | Meaning | Effective disposition |
| --- | --- | --- |
| E | Explicit source grant | Permit only with all §04 guards and applicable scope |
| R | Explicit restricted read | Permit only the relevant fields/resources; no write, no unapproved field projection |
| D | Source-supported decomposition of an existing grant | Not an independent expansion of authority; confirm exact narrower operation and projection within the parent grant before mapping an endpoint/seed |
| P | Unresolved candidate grant or scope | Deny; requires explicit separate decision |
| — | No grant | Deny by default |

M/S/C denote the applicable SRS release priority; mixed requirements remain subject to their individual SRS priorities.
A read with optional analytics does not acquire analytics in MVP. For E/R entries with unresolved data fields, only
already authorized scoped fields may be returned; ambiguous fields remain denied. D entries are held from independent
seed assignment until decomposition validation; the underlying explicit source grant remains valid. Candidate approval
is not implicit in document approval. An unresolved mandatory action is an implementation blocker for the affected
slice, not a scope reduction.

| Action | Release | OWN | MGR | CAT | INV | ORD | MKT | SUP | FIN | ADM | Source evidence | Scope and guard / FR references |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `catalog.read` | M | E | E | E | E | E | E | E | E | — | 4.43 View catalog (both tables) | FR-065–073, UC-017; ADM denied; staff projection distinct from published public catalog |
| `product.write` | M | — | E | E | — | — | — | — | — | — | 4.43 Create/edit product | FR-065, UC-017; no historical mutation |
| `product.publish` | M | — | E | E | — | — | — | — | — | — | 4.43 Publish product | FR-072; valid publication, stock not required for publication |
| `product.unpublish` | M | — | D | D | — | — | — | — | — | — | 4.43 Publish product; 5.27 unpublish endpoint (decomposition) | FR-072, UC-017; separate from archive; verify permitted transition |
| `product.archive` | M | — | E | E | — | — | — | — | — | — | 4.43 Archive product | FR-073; preserve historical references |
| `variant.write` | M | — | D | D | — | — | — | — | — | — | 4.43 Create/edit product; 4.3 catalog responsibility; 5.27 variants (decomposition) | FR-068–071; unique SKU, supported attributes, price and media scope |
| `category.write` | M | — | P | P | — | — | — | — | — | — | 4.3 CAT responsibility; 5.27 endpoint only | FR-066, UC-018; catalog responsibility supports candidate, explicit action grant missing |
| `collection.write` | M | — | P | P | — | — | — | — | — | — | 4.3 CAT responsibility; 5.27 endpoint only | FR-067, UC-018; marketing campaign assignment is not unrestricted collection editing |
| `product.media.manage` | M | — | P | P | — | — | — | — | — | — | FR-071; 5.27 endpoint only | FR-071; product-only upload/attach, no arbitrary private asset read |
| `inventory.read` | M | E | E | E | E | E | — | R | — | — | 4.43 View inventory / View relevant inventory | FR-074, UC-020; SUP limited relevant inventory; no implicit cost access |
| `inventory.movement.read` | M | — | P | — | P | — | — | — | — | — | FR-080; 5.27 endpoint only | FR-080; clarify movement fields and actor visibility |
| `inventory.receive` | M | — | E | — | E | — | — | — | — | — | 4.43 Receive inventory | FR-075, UC-019; duplicate receipt prevention and audit |
| `inventory.adjust` | M | — | E | — | E | — | — | — | — | — | 4.43 Adjust inventory | FR-076; no negative available or reserved encroachment |
| `inventory.inspect_return` | M | — | E | — | E | — | — | — | — | — | 4.43 Inspect returned stock | FR-060–061, UC-026; physical receipt and recorded inspection |
| `inventory.restock` | M | — | D | — | D | — | — | — | — | — | 4.43 Inspect returned stock; 4.27 inspection guard | FR-061; sellable inspection and disposition; no uninspected release |
| `order.read` | M | E | E | — | R | E | — | R | R | — | 4.43 View orders / View permitted orders | FR-042, UC-021; limited projection for INV and purpose-limited reads for SUP FIN; CAT MKT ADM not granted |
| `order.confirm_cod` | M | — | E | — | — | E | — | — | — | — | 4.43 Confirm COD order | FR-043; contact verified, active allocation, deadline |
| `order.process` | M | — | E | — | — | E | — | — | — | — | 4.43 Process and pack order | FR-045; verified payment or COD confirmation |
| `order.pack` | M | — | E | — | — | E | — | — | — | — | 4.43 Process and pack order | FR-045; valid merchandise and allocation |
| `order.cancel_normal` | M | — | E | — | — | E | — | — | — | — | 4.43 Normal order cancellation | FR-046; eligible pre-pack only; safe payment handling |
| `order.cancel_packed` | M | — | E | — | — | — | — | — | — | — | 4.43 Packed-order exception; CR-003 | CR-003; no handover, booking resolved, audit; no ORD or customer |
| `shipment.book` | M | — | P | — | — | P | — | — | — | — | 4.43 Dispatch order (not explicit booking); 5.27 | FR-050–051, UC-023; explicit dispatch grant does not fully define booking authority |
| `shipment.handover` | M | — | E | — | — | E | — | — | — | — | 4.43 Dispatch order; 4.26 handover | FR-079; actual physical handover consumes reservation once |
| `shipment.event.manual` | M | — | P | — | — | P | — | — | — | — | FR-052/054; 5.27 tracking-events | FR-052/054; verified evidence, no stale regression; no financial authority |
| `shipment.reattempt_rto` | M | — | P | — | — | P | — | — | — | — | FR-054; 4.26, 4.47 | FR-054; verified reattempt or receipt, no second consumption |
| `settings.delivery.manage` | M | — | E | — | — | — | — | — | — | — | 4.43 prose, delivery configuration | FR-049/089; serviceability/charge changes; no security settings |
| `payment.transaction.read` | M | — | — | — | — | — | — | — | P | — | 4.43 Reconcile transactions; 5.27 payments read (scope gap) | FR-033–038, UC-024; source reconciliation supports necessary access, field scope unresolved |
| `payment.reconcile` | M | — | — | — | — | — | — | — | E | — | 4.43 Reconcile transactions | FR-034–038; preserve transactions, verified evidence |
| `payment.exception.resolve` | M | — | — | — | — | — | — | — | P | — | 4.45; 5.27 reconciliation-cases (grant gap) | FR-037/038, CR-001; specify resolution types and guards; not arbitrary order confirm |
| `settlement.reconcile` | M | — | — | — | — | — | — | — | E | — | 4.43 Reconcile COD settlement | FR-038; delivery alone does not imply settlement |
| `settlement.read_record` | M | — | — | — | — | — | — | — | D | — | 4.43 Reconcile COD settlement (decomposition) | FR-038; accountable evidence; clarify write and correction split |
| `customer.read` | M | — | — | — | — | — | — | E | R | — | 4.43 View customer information | FR-086; purpose-limited, no secrets; owner unrestricted raw data prohibited |
| `customer.search` | M | — | — | — | — | — | — | D | P | — | 4.43 View customer information; FR-086 | FR-086; scoped search and projections; no arbitrary enumeration |
| `support.note.write` | S | — | — | — | — | — | — | E | — | — | 4.43 Manage support notes | FR-087 S; relevant notes only, scoped and audited |
| `return.review` | M | — | — | — | — | — | — | E | — | — | 4.43 Review return requests | FR-059, UC-025; relevant order only |
| `return.approve` | M | — | — | — | — | — | — | E | — | — | 4.43 Approve policy-eligible returns | FR-059; policy eligibility, quantity; not refund approval |
| `return.reject` | M | — | — | — | — | — | — | D | — | — | 4.43 Review return requests; 4.38 (decomposition) | FR-059; reason, no unjustified approval bypass |
| `return.exception_review` | M | — | P | — | — | — | — | P | — | — | 4.38 exception review (authority gap) | BRP return exceptions; exact policy exception authority not settled |
| `return.receive` | M | — | P | — | P | — | — | — | — | — | 4.27 receipt guard; 5.27 endpoint (grant gap) | FR-060; source inspection grant does not explicitly assign receipt; coordinate SUP case visibility |
| `return.read_inspection` | M | — | P | — | P | — | — | P | — | — | 4.43 Inspect returned stock; 4.27 (projection gap) | FR-060/064; field and evidence scope |
| `exchange.allocate_confirm` | M | — | P | — | P | — | — | — | — | — | 4.47 allocation; 5.27 endpoint (grant gap) | FR-062; after successful inspection, same product/equal value; no early hold |
| `exchange.dispatch` | M | — | P | — | — | P | — | — | — | — | 4.27 dispatch guard; 5.27 endpoint (grant gap) | FR-062/079, UC-026; valid allocation, handover only; role not explicitly granted for replacement |
| `refund.read` | M | P | P | — | — | — | — | P | P | — | 4.43 refund approval/execution; 3.21 historical R (read scope gap) | FR-039/063; Phase 03 broad read vs Phase 04 summary; exact record fields unresolved |
| `refund.approve` | M | — | — | — | — | — | — | — | E | — | 4.43 Approve refund amount | FR-039/063; sufficient refundable balance includes committed pending |
| `refund.execute` | M | — | — | — | — | — | — | — | E | — | 4.43 Execute authorized refund | FR-039/063; valid approval, verified result, no duplicate external transfer |
| `refund.reconcile_retry` | M | — | — | — | — | — | — | — | D | — | 4.43 Reconcile transactions / Execute authorized refund; 4.47 | FR-039, CR-005; unknown outcome reconcile before retry; retained obligation |
| `promotion.manage` | S | — | — | — | — | — | E | — | — | — | 4.43 Manage promotions | FR-090–092 S; eligibility, one coupon, deferred enhancement |
| `campaign.banner.manage` | S | — | — | — | — | — | E | — | — | — | 4.43 Manage banners and campaigns | FR-092–093 S; optional merchandising, no mandatory policy control assumed |
| `review.moderate` | C | — | — | — | — | — | E | E | — | — | 4.43 Moderate reviews | FR-100 C; only if reviews enabled; verified-purchase linkage |
| `policy.content.manage` | M | — | E | — | — | — | — | — | — | — | 4.43 prose, business policies; 5.27 mandatory content | FR-094 M, Phase 04 prose/Phase 05 mandatory content; separate action from banners; split edit/publish candidate |
| `policy.content.publish` | M | — | D | — | — | — | — | — | — | — | 4.43 business policies; FR-094 (decomposition) | FR-094; publish valid business policy, version history; exact approval mechanism open |
| `report.business.read` | S | E | E | — | — | — | — | — | — | — | 4.43 View business reports / summaries prose | FR-095–097 S; authorized summaries, no raw customer details |
| `report.finance.read` | S | — | — | — | — | — | — | — | E | — | 4.43 View financial reports / summaries prose | FR-097 S; finance reports; OWN MGR applicable financial summaries only |
| `report.export` | C | P | P | — | — | — | — | — | P | — | FR-098; 5.27 endpoint only | FR-098 C; no implied export from read; explicit field allowlist required |
| `staff.create_activate_deactivate` | M | — | — | — | — | — | — | — | — | E | 4.43 Manage staff accounts | FR-083; state checks and revoke on deactivation |
| `staff.read` | M | P | — | — | — | — | — | — | — | D | 4.43 Manage staff accounts (decomposition); 3.21 historical owner read | FR-083; Phase 03 OWN broad staff read not confirmed granularly |
| `role.assignment.manage` | M | — | — | — | — | — | — | — | — | E | 4.43 Manage allowed role assignments; 4.44 | FR-084; allowed assignments only; no self-escalation |
| `role.assignment.approval.request` | M | — | — | — | — | — | — | — | — | D | 4.44; 5.17 privileged approvals (decomposition) | FR-084; independent owner-authorized approval prerequisite |
| `role.assignment.approval.decide` | M | — | — | — | — | — | — | — | — | — | 4.44; 5.17 independent approval (identity gap) | FR-084, Phase 05 privileged_approvals; requester ≠ approver; no self-benefit escalation |
| `role.assignment.apply` | M | — | — | — | — | — | — | — | — | D | 4.43 Manage allowed role assignments; 4.44; 5.17 | FR-084; recheck current authority and approval binding; precise consumption mechanism open |
| `settings.security.manage` | M | — | — | — | — | — | — | — | — | E | 4.43 Manage system security settings | FR-089; not business settings or finance |
| `settings.business.manage` | M | — | E | — | — | — | — | — | — | — | 4.43 prose, business policies | FR-089; supported business policies only, no unrestricted arbitrary key access |
| `audit.operational.read` | M | — | E | — | — | — | — | — | — | — | 4.43 audit scope prose | FR-099 M; operational scope only |
| `audit.financial.read` | M | — | — | — | — | — | — | — | E | — | 4.43 audit scope prose | FR-099 M; financial scope only |
| `audit.security.read` | M | — | — | — | — | — | — | — | — | E | 4.43 audit scope prose | FR-099 M; security scope only |
| `audit.oversight.read` | M | E | — | — | — | — | — | — | — | — | 4.43 audit scope prose | FR-099 M; authorized summaries, no raw all-domain log grant |
| `audit.modify_delete` | All (denied) | — | — | — | — | — | — | — | — | — | BR-043/044; SEC-016 (no grant) | BR-043/044, INV-029, SEC-016; no user silent rewrite |

### Matrix interpretation notes

- A role omitted from the relevant original table receives no implicit grant. Permission to reconcile a transaction is
  not permission to browse all financial records; necessary scoped access must be resolved before the feature.
- Owner/manager applicable financial summaries are expressly allowed in §4.43 prose under their summary permissions, not
  detailed `payment.transaction.read` or `refund.read` rights. Restricted audit views do not permit all-domain raw
  record access.
- `role.assignment.approval.decide` has no named role grant in source. Its required independent owner-authorized
  approver is still unidentified; all nine role cells deny until resolved. The approval guard itself remains mandatory.
- `audit.modify_delete` has no staff grant. Required retention/anonymization operations are governed separately; no
  silent audit/financial rewriting.
- Combined logical keys (e.g. `product.write`, `staff.create_activate_deactivate`) describe the approved action family;
  operation-specific checks remain mandatory. Split concrete endpoint permissions only when the narrower operation is
  verified, without widening authority.

### Decomposition validation register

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

<a id="section-07-customer-and-guest-authorization"></a>

## 07. Customer and Guest Authorization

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
regardless of matching result, consumption after verification and a session scoped to one order. Guest verification does
not convert a customer identity into staff authority, grant account-wide history, or authorize an unrelated cart. A
newly placed guest order requires an authorized order context for any protected follow-up; exact proof binding is to be
specified in API/Security Design. Do not expose private order data through guessed identifiers, tracking links,
notification links or unauthorized return evidence. Public and customer views use permitted fields only; customer
ownership is checked on every protected resource, not only its parent order.

<a id="section-08-privileged-assignment-and-lifecycle"></a>

## 08. Privileged Assignment and Lifecycle

Predefined MVP roles are the baseline. ADM can manage allowed role assignments, not arbitrarily increase authority or
create unrestricted roles. Privileged role assignment requires separate owner-authorized approval. Requester and
approver must differ (§5.17); no self-escalation. The source does not identify a universal named approver role, exact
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
| MFA enrollment/recovery | Applicable staff MFA required; detailed enrollment/recovery/reset authority belongs to Document 12/SPIKE-006 |

A role revocation does not rely on client refresh or an old token expiring. Account/session status and current
permission must be checked on subsequent requests. Concurrent changes between check and commitment require an
implementation design and tests (A08-30). Record authorized changes, requester/approver identities and denied sensitive
attempts without secrets. No shared unrestricted super-admin demo credentials; use isolated synthetic roles or a limited
reviewer account.

<a id="section-09-financial-and-operational-guards"></a>

## 09. Financial and Operational Guards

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
| Refund approval/execution | FIN | Valid obligation, original net eligible value, verified funds minus succeeded and committed pending refunds; verified result; reconcile unknown attempt before retry |
| COD settlement | FIN | Verified collection/settlement evidence; not inferred from delivered state |
| Audit recording | System operation, required for critical actions | Preserve history; permission to act does not confer permission to edit audit records |

FIN may both approve and execute an authorized refund under source matrix. Independent approval required for privileged
role assignment is not an additional two-person refund rule. A different maker/checker policy would require separate
approval. Financial reporting recognizes delivery, collection and settlement events independently (CR-008); no authority
to overwrite historical financial facts. See BRP for exact financial and eligibility policies, WFS for transitions and
idempotency semantics.

<a id="section-10-data-and-audit-access"></a>

## 10. Data and Audit Access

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

<a id="section-11-interface-and-external-boundaries"></a>

## 11. Interface and External Boundaries

Representative source endpoints below are logical contract candidates from §5.27, not running APIs. Endpoint
availability is not a grant. The API Design will own the full endpoint inventory and response contract. A D mapping
requires validation as a narrow decomposition of the existing grant; a P mapping is blocked until separately approved.

| Source endpoint / operation | Authorization mapping |
| --- | --- |
| `GET /products`, `GET /content/pages/:slug` | Public published projection |
| `/me/profile`, `/me/addresses` | Active customer audience and ownership |
| `/cart`, `/cart/merge`, `/checkout/orders` | Own guest/account cart and checkout eligibility; CR-006 |
| `/guest-orders/access-request`, `/guest-orders/verify-access` | Generic response, single-use proof, rate limits; one-order scope |
| `/orders/:id/cancel`, `/orders/:id/payment-attempts`, `/orders/:id/return-requests` | Own order or verified guest scope plus respective business guard |
| `GET /admin/products` | `catalog.read` |
| `POST /admin/products`, `PATCH /admin/products/:id` | `product.write` |
| `POST /admin/products/:id/publish`, `/unpublish`, `/archive` | `product.publish`, `product.unpublish` (D), `product.archive` |
| `/admin/products/:id/variants`, `/admin/variants/:id` | Read scoped catalog, `variant.write` (D) |
| `/admin/categories`, `/admin/collections`, `/admin/media/uploads` | Appropriate catalog read; candidate write/media permissions (P) |
| `GET /admin/inventory`, `GET /admin/inventory/:variantId/movements` | `inventory.read`, `inventory.movement.read` (P) |
| `/admin/inventory/receipts`, `/admin/inventory/adjustments` | `inventory.receive`, `inventory.adjust` |
| `/admin/orders/:id/confirm`, `/process`, `/pack` | COD confirmation only under `order.confirm_cod`; `order.process`, `order.pack`; online confirmation governed by verified event, not assumed generic staff grant |
| `/admin/orders/:id/cancel`, `/exception-cancel` | `order.cancel_normal`, `order.cancel_packed` |
| `/admin/orders/:id/shipments`, `/admin/shipments/:id/handover`, `/tracking-events` | `shipment.book` (P), `shipment.handover`, `shipment.event.manual` (P) |
| `/admin/payments`, `/admin/payments/:id/reconcile` | `payment.transaction.read` (P), `payment.reconcile` |
| `/admin/settlements`, `/admin/reconciliation-cases/:id/resolve` | `settlement.read_record` (D), `settlement.reconcile`, `payment.exception.resolve` (P) |
| `/admin/refunds`, `/admin/refund-obligations/:id/approve`, `/admin/refunds/:id/execute` | `refund.read` (P), `refund.approve`, `refund.execute` |
| `/admin/return-requests/:id/approve`, `/reject`, `/receive` | `return.approve`, `return.reject` (D), `return.receive` (P) |
| `/admin/return-items/:id/inspect`, `/exchanges`, `/admin/exchanges/:id/dispatch` | `inventory.inspect_return`, `exchange.allocate_confirm` (P), `exchange.dispatch` (P) |
| `/admin/customers`, `/admin/customers/:id` | `customer.search` (D/P), `customer.read`, scoped fields |
| `/admin/staff`, `/admin/staff/:id/roles`, `/admin/privileged-approvals` | Staff lifecycle, role assignment with independent approval; approver identity pending |
| `/admin/settings` | `settings.business.manage`, `settings.delivery.manage` or `settings.security.manage` by supported key and action; no generic bypass |
| `/admin/audit-logs` | Domain-scoped audit permissions |
| `/admin/content/banners`, `/admin/coupons`, `/admin/campaigns` | Optional marketing authority only; separate mandatory policy content management endpoint to be specified |
| `/admin/reports/sales`, `/inventory`, `/finance`, `/export` | Applicable report read; export candidate, C |
| `/integrations/payments/:provider/events`, `/integrations/couriers/:provider/events` | Designated integration identity/evidence validation, correlation and idempotency; no staff grant |
| `/health/live`, `/health/ready` | Operational exposure rules in deployment/security design; do not disclose secrets |

Provider callbacks cannot directly impersonate a staff action. Independently verify payment results, correlate
provider/reference/amount and enforce business state; courier evidence must be valid and cannot cause stale backward
transitions. Notification provider receives only necessary transactional delivery data; notification failure does not
invalidate a committed purchase. Background jobs use approved reconciliation, expiry and delivery commands with scoped
execution identity, guards, idempotency and audit. Exact job principal/allowlist is a candidate (A08-27), not an
approved broad role. UI navigation and hidden buttons are UX aids, never enforcement. Staff and customer audience
separation applies to direct requests even with stale UI. See SEC-003/004/005/011/013/014/016/018 in source §5.33 and
future Security Design.

<a id="section-12-use-case-traceability"></a>

## 12. Use Case Traceability

Each original UC ID is retained. This is an authorization coverage mapping, not a permission assignment; staff actors
referenced in use cases require explicit grants in §06. Original UC-to-FR associations remain authoritative in SAD/UCS.
FR-055 notifications cross-cut relevant operations; no notification event may grant order access.

| UC | Original use case | Access/guard |
| --- | --- | --- |
| UC-001 | Register and verify account | Public registration; email verification, unique address, abuse limits |
| UC-002 | Authenticate customer | Customer identity; login/recovery public entry, active session for protected password change/logout |
| UC-003 | Manage profile and addresses | Own profile; address management S, ownership |
| UC-004 | Browse and discover products | Public published catalog only |
| UC-005 | View product and select variant | Public published product, valid variant; no draft leak |
| UC-006 | Manage shopping cart | Own guest/account cart, merge authorized source/target, current eligibility |
| UC-007 | Complete checkout and place order | Guest or customer checkout, own cart, final validated quote, idempotency |
| UC-008 | Complete online payment | Authorized order/attempt; verified result, no staff/provider impersonation |
| UC-009 | Place Cash on Delivery order | Guest/customer place COD; MGR/ORD confirmation is separate |
| UC-010 | Access order history and tracking | Own order history or order-scoped verified guest tracking |
| UC-011 | Cancel eligible order | Own eligible order; MGR/ORD normal and MGR exception separately |
| UC-012 | Request return or exchange | Own eligible item or verified guest scope; quantity and evidence protection |
| UC-013 | Manage wishlist | Registered customer own wishlist; C |
| UC-014 | Submit verified product review | Registered verified purchaser; C, moderation MKT/SUP separately |
| UC-015 | View business policies | Public published policies only; mandatory staff management separate |
| UC-016 | Authenticate staff | Staff audience, active account, applicable MFA |
| UC-017 | Manage products and variants | MGR/CAT explicit product grants; split action guards |
| UC-018 | Manage categories and collections | Catalog hierarchy/collection grants unresolved; proposed MGR/CAT |
| UC-019 | Receive inventory | MGR/INV receive, audit and idempotency |
| UC-020 | Adjust and monitor inventory | MGR/INV adjust, scoped reads and movement access |
| UC-021 | Review and confirm orders | MGR/ORD confirm; eligible COD or verified sufficient payment; FIN reconciliation separate |
| UC-022 | Process and pack orders | MGR/ORD process/pack, state/stock guards |
| UC-023 | Dispatch and manage shipments | MGR/ORD handover; booking/manual events candidate; MGR delivery settings |
| UC-024 | Reconcile payment and COD settlement | FIN reconciliation, no arbitrary status overwrite |
| UC-025 | Review return and exchange requests | SUP review/approve/reject eligible cases; refund approval separate |
| UC-026 | Inspect returns and manage replacement | MGR/INV inspect; receipt/exchange allocation/dispatch roles need decision |
| UC-027 | Process refund | FIN approve and execute; obligation, balance and verified result |
| UC-028 | Manage customers and support | SUP customer scope; FIN restricted read; support notes S |
| UC-029 | Manage promotions and content | MKT optional promotions/content; MGR mandatory policy management; distinct permissions |
| UC-030 | View business reports | OWN/MGR summaries, FIN finance; S and C export separate |
| UC-031 | Manage staff, roles and settings | ADM lifecycle/security settings; MGR business settings; separate privileged approval |
| UC-032 | Monitor audit history | Domain-scoped audit readers; no edit/delete grant |

FR-055 remains mandatory cross-cutting notification behavior. Notifications neither create access credentials nor
authorize unrelated actions; any link to a protected order requires its applicable verified scope. Full FR-to-UC
associations remain in SAD/UCS; complete permission-to-endpoint-to-test traceability is maintained in the RTM and code
when available.

<a id="section-13-verification"></a>

## 13. Verification

The following are testable authorization expectations, not completed tests. No test results are fabricated. Existing AC
and SA-TC IDs retain original meanings. The test plan and executable tests will add exact payloads, fixtures and
expected response contracts.

| Condition | Required outcome | Reference |
| --- | --- | --- |
| Unauthenticated request for protected resource | Deny, no private data | NFR-008 |
| Customer A supplies B's order/address/return ID | Deny without exposing private details | AC-018, EX-020 |
| Guest guesses order ID or submits unmatched email | Generic response, no private data, abuse controls | AC-019, AUTH-003 |
| Verified guest accesses second order | Deny; scope is one verified order | INV-027 |
| Customer session sent to staff endpoint | Deny, no staff authority | §5.30 |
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
| Owner requests unrestricted raw customer records | Deny unless separate explicit valid authority/scope exists | §4.43 |
| List/search/export requests include unauthorized records | Filter by scope or deny; no unauthorized counts/fields | AUTH-001/002, INV-028 |
| Valid payment provider event duplicated or invalid evidence | No duplicate mutation; verify evidence and correlate | NFR-014, AC-010 |
| Attempt to set security config through business settings | Deny at resource/key action check | FR-089 |
| Disabled coupon/review/report feature accessed directly | No feature access; no silent release-scope change | FR-090–098/100 |
| Permission revoked while UI still shows button | API denies; UI refreshes safely | UXD-020, FR-085 |
| Unauthorized return evidence link or upload | Deny; scope/media validation, no leaked private URL | SEC-013 |

### Original verification excerpts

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

SPIKE-006 is the approved 8-hour authentication/MFA/RBAC feasibility spike. It is not evidence of implemented controls.
Phase 07's BL-015–017 and BL-077 remain mandatory; early internal COD demo is not publicly deployable with incomplete
MFA or authorization. Release gate includes applicable permission and security tests, no known critical/high exploitable
security findings, and isolated synthetic accounts.

### Additional matrix-driven verification

For each E/R cell, verify at least one valid scoped request and relevant denial cases (wrong audience, inactive account,
missing required MFA, wrong ownership/scope, invalid state). For each P or — cell, verify denial without private-data
disclosure or mutation; D cells need parent-grant validation before independent permission tests. Verify restricted
field projections on list, detail, search and aggregate responses. Use synthetic accounts per role, including combined
roles only where approved. Include privilege revocation and account deactivation during sessions, independent approval
and no self-escalation, provider spoof/replay and unknown outcome handling. Test the candidate grants as denied until
explicitly decided. No verification here is an execution result; Document 21 and executable tests own test evidence.

<a id="section-14-gap-and-decision-register"></a>

## 14. Gap and Decision Register

All entries below are audit-derived, not existing project change-request IDs. `Resolved` means source provides an
answer, not code validation. `Open` means explicit resolution needed before the relevant feature or permission seed.
This document distinguishes approved grants from candidate decisions. Unresolved grants remain denied. No additional
role or mandatory feature is introduced here.

| Finding | Severity | Status | Gap / resolution | Owner or stage |
| --- | --- | --- | --- | --- |
| A08-01 | High | Resolved | Broad Phase 03 read/write labels vs granular Phase 04 matrix; use later specific grants, do not union both. | Doc 08 |
| A08-02 | High | Resolved | Two matrices have nonidentical role columns and overlapping labels; preserve source separately, normalize without widening. | Doc 08 |
| A08-03 | High | Open | Missing exact category/collection actions; propose CAT/MGR, confirm before catalog implementation. | Owner / catalog slice |
| A08-04 | High | Open | Variant/media actions and private asset access require separate scopes, not arbitrary upload/read grants. | Doc 08/12, catalog slice |
| A08-05 | High | Open | Restricted inventory and order fields for INV/SUP/FIN; define safe projections incl. list/search/export. | Doc 08/11 before relevant views |
| A08-06 | High | Resolved | Publication ≠ availability; valid product may be published without stock; no permission overrides eligibility. | BRP / Doc 08 |
| A08-07 | Critical | Resolved | Packed cancellation only MGR, no handover, resolved booking and payment checks; customer/ORD denied. | CR-003, WFS |
| A08-08 | High | Open | Booking, manual tracking, retry/RTO action grants not fully explicit; proposed MGR/ORD, evidence/state guarded. | Owner / fulfillment slice |
| A08-09 | High | Open | Financial transaction read and reconciliation-case resolution permission/field split not exhaustive. | Finance slice / Doc 08/11 |
| A08-10 | Critical | Resolved | Order/payment/shipment/settlement independent; finance reconciliation not blanket order mutation. | CR-001/008, WFS |
| A08-11 | High | Open | Return receipt role not explicit; candidate MGR/INV; scope SUP review separately. | Owner / after-sales slice |
| A08-12 | High | Open | Exchange allocation/confirmation/dispatch grants underspecified; candidate INV/MGR and ORD/MGR respectively. | Owner / after-sales slice |
| A08-13 | High | Open | Policy exception review authority and escalation/record access not finalized. | Owner / BRP, after-sales |
| A08-14 | Critical | Resolved | FIN may approve and execute authorized refund; no source basis for extra dual approval rule; enforce financial guards. | BRP / Doc 08 |
| A08-15 | Critical | Open | Privileged approver identity and exact role classification/approval lifecycle missing; requester≠approver, no self-escalation mandatory. | Owner / SPIKE-006 |
| A08-16 | Critical | Open | Safe initial owner/admin bootstrap and recovery; no shared super admin or bypass via seed/reset flow. | Doc 12 / SPIKE-006 |
| A08-17 | High | Open | Multi-role combinations: source allows multiple roles; how conflicts and high-risk assignments are restricted is not specified. | Owner / Doc 08/12 |
| A08-18 | Critical | Resolved | Current grants required on subsequent operations after revocation/deactivation; no stale token authority. | AUTH-004/005, SA-TC-018 |
| A08-19 | High | Open | Define protected MFA actions, enrollment/recovery/reset and session assurance policy; preserve public deployment requirement. | Doc 12 / SPIKE-006 |
| A08-20 | High | Resolved | Customer/staff audience separation and guest order-specific verified scope; no guessed order access. | AUTH-002/003, §5.31 |
| A08-21 | High | Open | Guest eligible after-sales/cancel/retry scope and proof binding per endpoint; no account-wide access. | Doc 08/11 / identity slice |
| A08-22 | High | Resolved | MGR business/delivery vs ADM security settings; shared settings route not shared authority. | Phase 04 prose |
| A08-23 | High | Open | Mandatory policy management endpoint and edit/publish projection not specified; keep FR-094 mandatory; do not use optional banner permission. | Doc 08/11 / content slice |
| A08-24 | High | Resolved | Optional notes, marketing, reports, wishlist/reviews/export do not become MVP by role assignment. | SRS release priorities |
| A08-25 | High | Open | Report export requires explicit grant/field scope; read does not imply export. | Owner / enhancement slice |
| A08-26 | High | Open | Domain-scoped audit filters, summary fields and sensitive redaction required; no all-domain raw owner access. | Doc 08/11/12 |
| A08-27 | High | Open | Background jobs and provider callbacks need distinct command authority and scoped event verification, not staff RBAC shortcut. | Doc 09/11/12 |
| A08-28 | High | Open | Permission namespace and endpoint/action coverage inventory finalization; API paths do not authorize actions. | Doc 08/11 |
| A08-29 | High | Open | Negative tests for ID substitution, lists, CSV, evidence URLs, direct API calls, stale UI and settings key swapping need executable coverage. | Doc 21 / feature tests |
| A08-30 | Critical | Open | Race between privilege revocation or state change and mutation; exact transactional check strategy pending; subsequent requests must deny. | Doc 09/12 / SPIKE-006 |
| A08-31 | High | Resolved | Demo reviewer account isolated/limited; no unrestricted shared privileged credentials; no real payment data. | SEC-018, §5.33 |
| A08-32 | Medium | Open | Role-specific dashboard UI visibility may exceed available analytics release; use authorized operational queues, not deferred full analytics. | Doc 15 / UI slice |

### Candidate grant disposition

Every row below is non-operative until explicitly decided. Candidate role lists are proposals, not assignments. Where a
row also has an E/R or D part in §06, only the candidate part is held here. No blank approval is inferred from the
document sign-off.

| Action | Blueprint candidate context | Release | Conditions / rationale | Disposition |
| --- | --- | --- | --- | --- |
| `category.write` | MGR CAT (candidate) | M | FR-066, UC-018; catalog responsibility supports candidate, explicit action grant missing | Pending explicit owner decision; deny candidate action |
| `collection.write` | MGR CAT (candidate) | M | FR-067, UC-018; marketing campaign assignment is not unrestricted collection editing | Pending explicit owner decision; deny candidate action |
| `product.media.manage` | MGR CAT (candidate) | M | FR-071; product-only upload/attach, no arbitrary private asset read | Pending explicit owner decision; deny candidate action |
| `inventory.movement.read` | INV MGR (candidate); other authorized readers limited | M | FR-080; clarify movement fields and actor visibility | Pending explicit owner decision; deny candidate action |
| `shipment.book` | MGR ORD (candidate) | M | FR-050–051, UC-023; explicit dispatch grant does not fully define booking authority | Pending explicit owner decision; deny candidate action |
| `shipment.event.manual` | MGR ORD (candidate) | M | FR-052/054; verified evidence, no stale regression; no financial authority | Pending explicit owner decision; deny candidate action |
| `shipment.reattempt_rto` | MGR ORD (candidate) | M | FR-054; verified reattempt or receipt, no second consumption | Pending explicit owner decision; deny candidate action |
| `payment.transaction.read` | FIN (candidate detailed records); OWN MGR summaries only | M | FR-033–038, UC-024; source reconciliation supports necessary access, field scope unresolved | Pending explicit owner decision; deny candidate action |
| `payment.exception.resolve` | FIN (candidate) | M | FR-037/038, CR-001; specify resolution types and guards; not arbitrary order confirm | Pending explicit owner decision; deny candidate action |
| `customer.search` | SUP; FIN restricted (candidate) | M | FR-086; scoped search and projections; no arbitrary enumeration | Pending explicit owner decision; deny candidate action |
| `return.exception_review` | SUP and/or MGR (candidate) | M | BRP return exceptions; exact policy exception authority not settled | Pending explicit owner decision; deny candidate action |
| `return.receive` | INV MGR (candidate) | M | FR-060; source inspection grant does not explicitly assign receipt; coordinate SUP case visibility | Pending explicit owner decision; deny candidate action |
| `return.read_inspection` | INV MGR; SUP relevant summary (candidate) | M | FR-060/064; field and evidence scope | Pending explicit owner decision; deny candidate action |
| `exchange.allocate_confirm` | INV MGR (candidate) | M | FR-062; after successful inspection, same product/equal value; no early hold | Pending explicit owner decision; deny candidate action |
| `exchange.dispatch` | ORD MGR (candidate) | M | FR-062/079, UC-026; valid allocation, handover only; role not explicitly granted for replacement | Pending explicit owner decision; deny candidate action |
| `refund.read` | FIN; SUP/OWN/MGR limited summary (candidate) | M | FR-039/063; Phase 03 broad read vs Phase 04 summary; exact record fields unresolved | Pending explicit owner decision; deny candidate action |
| `report.export` | OWN MGR FIN (candidate scoped) | C | FR-098 C; no implied export from read; explicit field allowlist required | Pending explicit owner decision; deny candidate action |
| `staff.read` | ADM (implied lifecycle); OWN oversight only (candidate) | M | FR-083; Phase 03 OWN broad staff read not confirmed granularly | Pending explicit owner decision; deny candidate action |
| `role.assignment.approval.decide` | separate owner-authorized approver (identity unresolved) | M | FR-084, Phase 05 privileged_approvals; requester ≠ approver; no self-benefit escalation | Pending explicit owner decision; deny candidate action |

Resolution record for each future decision: candidate action, approved role(s), resource/field scope, release, business
guards, source finding, owner decision (approve/reject/defer), approval date, impacted SRS/BRP/API/seed/tests. Until
recorded, deny candidate actions; required capabilities remain in scope. The source does not give actual implementation
evidence or a finalized permission seed.

<a id="section-15-change-governance-and-approval"></a>

## 15. Change Governance and Approval

Authorization changes require explicit owner decision and impact review. Changes to role authority, data scope, approval
conditions or business guards are not incidental code changes. Review affected requirements, business rules, workflows,
UI, endpoints, seeds/migrations, tests and RTM; apply versioned changes. Stable action keys are logical documentation
names; implementation identifiers may differ if a traceable mapping is maintained. Never broaden access via a route,
menu or test fixture alone.

| Review item | Status |
| --- | --- |
| Blueprint | Approved by Project Owner in conversation |
| Original matrices, actors, AUTH statements | Source preserved and checked |
| Effective logical matrix | Approved |
| Candidate grants | Unresolved; denied by default |
| Runtime verification / SPIKE-006 | Pending |
| Final document owner approval | Approved |

Approval of this document accepts the consolidated specification and explicit gap handling; it does not approve any
candidate grant, resolve pending scope/field decisions, or certify security implementation. Resolve blocking items
before the affected feature and test all relevant grants before release.

<a id="section-appendix-a-original-permission-matrices-and-prose"></a>

## Appendix A — Original Permission Matrices and Prose

Historical evidence, not additive authority.

### A.1 Phase 03 preliminary matrix (historical; not additive)

The source expressly calls this an illustration. The granular matrix below supersedes it for specific actions;
unresolved broad reads (e.g., staff list/refund summaries) are not implied by it.

| Role | Catalog | Inventory | Orders | Refunds | Staff |
| ----------------- | ------- | --------- | ------ | ------- | ----- |
| Business Owner | R | R | R | R | R |
| Store Manager | RW | RW | RW | R | — |
| Catalog Manager | RW | R | — | — | — |
| Inventory Manager | R | RW | R | — | — |
| Order Operator | R | R | RW | — | — |
| Marketing Manager | R | — | — | — | — |
| Customer Support | R | R | R | R | — |
| Finance Operator | R | — | R | RW | — |
| System Admin | — | — | — | — | RW |

### A.2 Phase 04 business operations — original matrix

OWN = Business Owner; MGR = Store Manager; CAT = Catalog Manager; INV = Inventory Manager; ORD = Order Operator.

| Permission | OWN | MGR | CAT | INV | ORD |
| ------------------------- | --- | --- | --- | --- | --- |
| View catalog | ✓ | ✓ | ✓ | ✓ | ✓ |
| Create/edit product | — | ✓ | ✓ | — | — |
| Publish product | — | ✓ | ✓ | — | — |
| Archive product | — | ✓ | ✓ | — | — |
| View inventory | ✓ | ✓ | ✓ | ✓ | ✓ |
| Receive inventory | — | ✓ | — | ✓ | — |
| Adjust inventory | — | ✓ | — | ✓ | — |
| Inspect returned stock | — | ✓ | — | ✓ | — |
| View orders | ✓ | ✓ | — | R | ✓ |
| Confirm COD order | — | ✓ | — | — | ✓ |
| Process and pack order | — | ✓ | — | — | ✓ |
| Dispatch order | — | ✓ | — | — | ✓ |
| Normal order cancellation | — | ✓ | — | — | ✓ |
| Packed-order exception | — | ✓ | — | — | — |
| View business reports | ✓ | ✓ | — | — | — |

### A.3 Phase 04 supporting operations — original matrix

MKT = Marketing Manager; SUP = Customer Support; FIN = Finance Operator; ADM = System Administrator.

| Permission | MKT | SUP | FIN | ADM |
| ------------------------------- | --- | --- | --- | --- |
| View catalog | ✓ | ✓ | ✓ | — |
| View permitted orders | — | ✓ | ✓ | — |
| View relevant inventory | — | ✓ | — | — |
| View customer information | — | ✓ | R | — |
| Manage support notes | — | ✓ | — | — |
| Review return requests | — | ✓ | — | — |
| Approve policy-eligible returns | — | ✓ | — | — |
| Approve refund amount | — | — | ✓ | — |
| Execute authorized refund | — | — | ✓ | — |
| Reconcile transactions | — | — | ✓ | — |
| Reconcile COD settlement | — | — | ✓ | — |
| Manage promotions | ✓ | — | — | — |
| Manage banners and campaigns | ✓ | — | — | — |
| Moderate reviews | ✓ | ✓ | — | — |
| View financial reports | — | — | ✓ | — |
| Manage staff accounts | — | — | — | ✓ |
| Manage allowed role assignments | — | — | — | ✓ |
| Manage system security settings | — | — | — | ✓ |

Source legend: ✓ = permitted subject to resource and business guards; R = restricted read-only fields; — = denied by
default. Each original row is preserved exactly. There are 15 + 18 = 33 source rows, not 33 unique permissions across
all roles: catalog visibility appears in both matrices, and order/inventory reads have scope-specific names. Do not fill
cells for roles omitted from a source table by copying a different role. Where a specific grant is absent, default deny
and record the gap.

### A.4 Explicit prose grants and restrictions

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
  owner-authorized approval (Phase 04 §4.44); requester and approver must differ (Phase 05 §5.17). Owner oversight does
  not imply an unrestricted role administration API or ability to approve one's own grant.
- FIN may approve and execute an authorized refund per source. Do not invent a two-person refund-approval rule.
  Refund-specific maker/checker restrictions, if desired, require a separate decision.

<a id="section-appendix-b-source-traceability"></a>

## Appendix B — Source Traceability

| Source | Relevant portions (physical lines in original Markdown) | Treatment |
| --- | --- | --- |
| Phase 02 | §§2.24–2.25, BR-023/041–045 | Business rules and legitimate scope |
| Phase 03 | §§3.11, 3.21, 3.25; L2446–2468, 2858–2893, 2966–3001 | Identity, staff obligations, broad matrix, NFR-006–016 |
| Phase 04 | §§4.2–4.6 L4068–4145 | Actors, use cases and association coverage |
| Phase 04 | §§4.37–4.38, 4.42–4.44 L4940–4969, 5059–5168 | State guards, invariants, two permission matrices, authorization decision model |
| Phase 04 | §§4.53, 4.56, 4.58 L5442–5470, 5505–5531, 5600–5650 | Exception/test references, SAD decisions and CR-007 |
| Phase 05 | §§5.17, 5.27, 5.30–5.33 L6437–6458, 6922–7088, 7206–7336 | Data constraints, candidate endpoint coverage, sessions, guest access and security controls |
| Phase 06 | §§6.29, 6.35–6.38, L9620–9634, 9897–9975 | Scoped dashboards, approvals UI, MFA and permission visibility |
| Phase 07 | BL-015–017, BL-077, SPIKE-006; L11098–11100, 11180, 11249 | Mandatory access foundation and policy management, verification spike |
| Approved project documents | `../01-product/business-rules.md`, `../02-requirements/srs.md`, `system-analysis.md`, `use-cases.md`, `workflows.md` (relative to target) | Cross-check current effective behavior and outstanding decisions |

Line numbers refer to the original project transcript, `SHAAJ.md`. The audit covered the documented permissions. Runtime
enforcement and provider behavior require separate tests.

| Source | Document location |
| --- | --- |
| ACT-001–014, §4.3 | §02 |
| Original broad matrix, §3.21; granular matrices, §4.43 | §05–06, Appendix A |
| AUTH-001–010, §4.44; CR-007, §4.58 | §04, §08 |
| FR-084/085 and mandatory FR-094, SRS v1.1 | §04, §06, §11 |
| §5.17 privileged approvals, §§5.30–5.33 | §03, §08, §11 |
| UC-001–032, §4.6 and UCS | §12 |
| §4.53/4.56, AC and SA-TC excerpts | §13 |
| Approved authorization blueprint A08-01–32 | §14 |
| BL-015–017, BL-077, SPIKE-006 | §13 |

Source limitations: no real staff/client validation, role seed, running endpoints, executed tests or verified provider
contracts. The logical diagram is a reconstruction and its rendering has not been tested. Candidate scope, exact
projections, privileged approval lifecycle, job command authority and implementation race controls remain outstanding.
