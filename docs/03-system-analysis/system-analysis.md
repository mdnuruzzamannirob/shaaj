# SHAAJ — System Analysis Specification

SHAAJ-SAD-001 · Version 1.0 · Approved baseline

Software Engineering Case Study | Self-initiated portfolio project | Bangladesh

## Contents

- [SHAAJ — System Analysis Specification](#shaaj--system-analysis-specification)
  - [Contents](#contents)
  - [0. Document Control](#0-document-control)
  - [1. Purpose and Analysis Approach](#1-purpose-and-analysis-approach)
    - [1.1 References](#11-references)
  - [2. System Context and Boundary](#2-system-context-and-boundary)
  - [3. Actor Analysis](#3-actor-analysis)
  - [4. Use Case Model](#4-use-case-model)
    - [4.1 Customer associations (derived)](#41-customer-associations-derived)
    - [4.2 Administration associations (derived)](#42-administration-associations-derived)
    - [4.3 Original use case relationships](#43-original-use-case-relationships)
    - [4.4 Narrative coverage and handoff](#44-narrative-coverage-and-handoff)
  - [5. User Stories and Journey Map](#5-user-stories-and-journey-map)
  - [6. Logical Data Flow](#6-logical-data-flow)
    - [6.1 Context / Level 0 (derived)](#61-context--level-0-derived)
    - [6.2 Level 1 — Original process register](#62-level-1--original-process-register)
    - [6.3 Level 1 — Grouped data-flow reconstruction](#63-level-1--grouped-data-flow-reconstruction)
    - [6.4 Level 2 — Order placement decomposition](#64-level-2--order-placement-decomposition)
  - [7. Conceptual Domain Model](#7-conceptual-domain-model)
    - [7.1 Domain inventory](#71-domain-inventory)
    - [7.2 Original relationship register](#72-original-relationship-register)
      - [Catalog and inventory (derived)](#catalog-and-inventory-derived)
      - [Purchase and finance (derived)](#purchase-and-finance-derived)
      - [Fulfillment and after-sales (derived)](#fulfillment-and-after-sales-derived)
      - [Identity and governance (derived)](#identity-and-governance-derived)
    - [7.3 Core object responsibilities](#73-core-object-responsibilities)
    - [7.4 Ownership and snapshots](#74-ownership-and-snapshots)
  - [8. Domain and Capability Crosswalk](#8-domain-and-capability-crosswalk)
  - [9. Lifecycle Coordination Overview](#9-lifecycle-coordination-overview)
  - [10. Business Constraints and Authorization](#10-business-constraints-and-authorization)
  - [11. Exception and Recovery Analysis](#11-exception-and-recovery-analysis)
    - [11.1 Recovery principles](#111-recovery-principles)
  - [12. Analysis Validation and Traceability](#12-analysis-validation-and-traceability)
  - [13. Reconciliation and Outstanding Decisions](#13-reconciliation-and-outstanding-decisions)
    - [13.1 Amendment crosswalk](#131-amendment-crosswalk)
    - [13.2 Decision links and residual work](#132-decision-links-and-residual-work)
  - [14. Document Boundaries and Maintenance](#14-document-boundaries-and-maintenance)
  - [15. Approval](#15-approval)
  - [Appendix A — Original Source Traceability](#appendix-a--original-source-traceability)
  - [Appendix B — Diagram Inventory and Provenance](#appendix-b--diagram-inventory-and-provenance)
  - [Appendix C — Downstream Handoff](#appendix-c--downstream-handoff)

<a id="section-0-document-control"></a>

## 0. Document Control

| Attribute | Value |
| --- | --- |
| Document ID | SHAAJ-SAD-001 |
| Version | 1.0 |
| Owner | Project Owner / System Analyst (solo developer) |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Repository path | `docs/03-system-analysis/system-analysis.md` |
| Method | Object-oriented and process-oriented logical analysis |
| Source | Original `SHAAJ.md`, Phase 04; approved Document 05 blueprint |
| Revision history | v1.0: consolidate approved Phase 04 analysis against effective SRS v1.1 and BRP |

The project owner has approved Documents 01–04 and the Document 05 blueprint. The current SRS and BRP govern
requirements and business constraints respectively; historical source wording is retained in registers, with explicit
effective interpretation when later approvals refine it. No new business rule, requirement ID, or priority is
established here. If unresolved conflicts remain, use documented change control rather than silently changing the
baseline.

<a id="section-1-purpose-and-analysis-approach"></a>

## 1. Purpose and Analysis Approach

This specification transforms business requirements into logical system responsibilities, interactions, data movement
and object relationships. It is the navigation and coherence layer between the SRS and detailed behavior/design. It is
intended for the project owner, developer, tester and technical reviewer. Actor associations are not permission grants;
logical processes and domains are not independently deployed services; conceptual relationships are not physical tables.

### 1.1 References

| Document | Reference and responsibility |
| --- | --- |
| SHAAJ-PC-001 v1.0 | [Project Charter](../01-product/project-charter.md): scope and authorization |
| SHAAJ-BRD-001 v1.0 | [BRD](../01-product/business-requirements.md): business needs and process context |
| SHAAJ-BRP-001 v1.0 | [Business Rules & Policies](../01-product/business-rules.md): normative rules, policies and invariants |
| SHAAJ-SRS-001 v1.1 | [SRS](../02-requirements/srs.md): requirements, priorities, acceptance, amendments |
| Original SHAAJ-SAD-001 v1.0 | Phase 04 in conversation; provenance in Appendix A |
| Later approved phases | System Design, UI/UX and Project Planning: relevant refinements only |

Analysis is based on a simulated business baseline, not actual SHAAJ operations, customer interviews or executed
software. Some original diagram graphics are missing in the text export. All diagrams here are derived logical
reconstructions, not recovered formal UML artifacts. ACT = actor, UC = use case, US = user story, EX = analysis
exception, P = process, D = logical data store, INV = invariant, AUTH = authorization rule, SA-TC = planned analysis
test, CR = approved amendment. See SRS §1 and BRP §17 for further definitions.

<a id="section-2-system-context-and-boundary"></a>

## 2. System Context and Boundary

SHAAJ comprises a customer storefront and administration portal supporting single-brand B2C fashion commerce. Customers
discover and purchase merchandise; authorized staff manage catalog, inventory, orders, finance, fulfillment, after-sales
and governance. Optional marketing and reporting follow SRS priorities. The system records business facts; external
providers perform external operations. The demo uses mock/sandbox payments, mock/manual courier and synthetic data,
never live charges or live courier dispatch. Media storage is a supporting interface, not an additional original actor.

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

Context data flow is shown in §6.1. SRS EIR-001–006 govern the payment, courier, notification and media interfaces,
timeout recovery and environment isolation. The physical deployment boundary is specified later in the SDD.

<a id="section-3-actor-analysis"></a>

## 3. Actor Analysis

Customer actors: ACT-001–002. Internal business actors: ACT-003–011. External system actors: ACT-012–014. A user account
can have multiple authorized roles; an external actor is an interface participant, not a staff account. Guest protected
order access requires verified order-specific authorization.

| ID | Actor | Original interaction | Source line |
| --- | --- | --- | --- |
| ACT-001 | Guest Visitor | Browse, search, cart, checkout, verified order access | 4068 |
| ACT-002 | Registered Customer | Shopping, profile, addresses, orders, after-sales | 4069 |
| ACT-003 | Business Owner | Business performance and operational oversight | 4070 |
| ACT-004 | Store Manager | Supervise store operations and manage exceptions | 4071 |
| ACT-005 | Catalog Manager | Products, categories, collections, variants | 4072 |
| ACT-006 | Inventory Manager | Stock receiving, adjustments, inspection | 4073 |
| ACT-007 | Order Operator | Confirm, process, pack and ship orders | 4074 |
| ACT-008 | Marketing Manager | Promotions, campaigns and content | 4075 |
| ACT-009 | Customer Support | Customer assistance and return requests | 4076 |
| ACT-010 | Finance Operator | Payments, refunds and reconciliation | 4077 |
| ACT-011 | System Administrator | Staff accounts, permissions and protected settings | 4078 |
| ACT-012 | Payment Provider | Payment initiation, verification and refund results | 4079 |
| ACT-013 | Courier Provider | Shipment, tracking, delivery and settlement events | 4080 |
| ACT-014 | Notification Provider | Transactional message delivery | 4081 |

The nine staff roles are simulated operating responsibilities, not nine developers. Resource ownership, account/session
status, permission and business-state guards apply to every protected operation. Detailed resource-action authorization
belongs to Document 08.

<a id="section-4-use-case-model"></a>

## 4. Use Case Model

The original 32 use case titles and FR links are retained. Direct priority mix is derived from the approved SRS. Mixed
cases require only the mandatory branch for MVP; S/C branches retain their original priority. The original FR-055
cross-cutting notification note is preserved separately; FR-094 policy management under UC-029 is mandatory
independently of optional CMS.

| UC ID | Original name | Original FR reference | Direct priority mix | Source line |
| --- | --- | --- | --- | --- |
| UC-001 | Register and verify account | FR-001, 003 | M | 4109 |
| UC-002 | Authenticate customer | FR-002, 004, 008 | M | 4110 |
| UC-003 | Manage profile and addresses | FR-005, 006 | M/S | 4111 |
| UC-004 | Browse and discover products | FR-009–014 | M | 4112 |
| UC-005 | View product and select variant | FR-015 | M | 4113 |
| UC-006 | Manage shopping cart | FR-017–022 | M | 4114 |
| UC-007 | Complete checkout and place order | FR-007, 023–030 | M/S | 4115 |
| UC-008 | Complete online payment | FR-032–037 | M | 4116 |
| UC-009 | Place Cash on Delivery order | FR-031, 043 | M | 4117 |
| UC-010 | Access order history and tracking | FR-040, 041, 047, 053 | M | 4118 |
| UC-011 | Cancel eligible order | FR-046, 078 | M | 4119 |
| UC-012 | Request return or exchange | FR-056–058, 064 | M | 4120 |
| UC-013 | Manage wishlist | FR-016 | C | 4121 |
| UC-014 | Submit verified product review | FR-100 | C | 4122 |
| UC-015 | View business policies | FR-094 | M | 4123 |
| UC-016 | Authenticate staff | FR-082, 085 | M | 4129 |
| UC-017 | Manage products and variants | FR-065, 068–073 | M | 4130 |
| UC-018 | Manage categories and collections | FR-066, 067 | M | 4131 |
| UC-019 | Receive inventory | FR-074, 075, 080 | M | 4132 |
| UC-020 | Adjust and monitor inventory | FR-076, 077, 080, 081 | M/S | 4133 |
| UC-021 | Review and confirm orders | FR-042–044 | M | 4134 |
| UC-022 | Process and pack orders | FR-045, 048 | M | 4135 |
| UC-023 | Dispatch and manage shipments | FR-049–052, 054, 079 | M | 4136 |
| UC-024 | Reconcile payment and COD settlement | FR-033–035, 038 | M | 4137 |
| UC-025 | Review return and exchange requests | FR-059, 064 | M | 4138 |
| UC-026 | Inspect returns and manage replacement | FR-060–062 | M | 4139 |
| UC-027 | Process refund | FR-039, 063 | M | 4140 |
| UC-028 | Manage customers and support | FR-086, 087 | M/S | 4141 |
| UC-029 | Manage promotions and content | FR-090–094 | M/S | 4142 |
| UC-030 | View business reports | FR-095–098 | S/C | 4143 |
| UC-031 | Manage staff, roles and settings | FR-083–085, 089 | M | 4144 |
| UC-032 | Monitor audit history | FR-088, 099 | M | 4145 |

### 4.1 Customer associations (derived)

Associations below group related use cases for readability; they do not create permission grants. Verified guest order
access is resource-specific; account profile/history and optional registered features require the corresponding account
eligibility.

```mermaid
flowchart LR
  G[Guest ACT-001] --> DISC[UC-004–006 Discovery and cart]
  R[Registered ACT-002] --> DISC
  G --> ACC[UC-001–002 Account registration and login]
  R --> PROF[UC-003 Profile and addresses]
  R --> ACC
  G --> BUY[UC-007–009 Checkout and payment]
  R --> BUY
  G --> ORD[UC-010–012 Verified order access and after-sales]
  R --> ORD
  R --> OPT[UC-013–014 Wishlist and verified reviews - optional]
  G --> POL[UC-015 Published policies]
  R --> POL
  BUY --- PAY[ACT-012 Payment provider]
  ORD --- COU[ACT-013 Courier provider]
  BUY --- NOT[ACT-014 Notification provider]
  ACC --- NOT
  ORD --- NOT
```

### 4.2 Administration associations (derived)

Primary responsibility groupings are illustrative, not an exhaustive authorization matrix. For example, UC-031
configuration and role assignment are restricted operations; ownership approval and separate privileges still apply.
Business Owner oversight is not blanket write access. The mandatory policy-content branch is distinguished from optional
marketing.

```mermaid
flowchart LR
  STAFF[Authorized staff ACT-003–011] --> LOGIN[UC-016 Authenticate staff]
  CAT[ACT-005 Catalog Manager] --> CATUC[UC-017–018 Catalog]
  INV[ACT-006 Inventory Manager] --> INVUC[UC-019–020 Inventory]
  ORD[ACT-007 Order Operator] --> ORDuc[UC-021–023 Fulfillment]
  MGR[ACT-004 Store Manager] --> ORDuc
  MGR --> POL[UC-029 Mandatory policy content branch]
  MKT[ACT-008 Marketing Manager] --> PROM[UC-029 Optional promotion and CMS]
  FIN[ACT-010 Finance Operator] --> FINUC[UC-024 and 027 Finance]
  SUP[ACT-009 Customer Support] --> RET[UC-025 and 028 Return review and support]
  INV --> INSP[UC-026 Inspection and replacement]
  OWNER[ACT-003 Business Owner] --> REP[UC-030 Optional reports]
  SYS[ACT-011 System Administrator] --> GOV[UC-031 Restricted staff and settings]
  OWNER --> AUD[UC-032 Authorized audit]
  FINUC --- PAY[ACT-012 Payment provider]
  ORDuc --- COU[ACT-013 Courier provider]
  FINUC --- COU
  ORDuc --- N[ACT-014 Notification provider]
  RET --- N
```

### 4.3 Original use case relationships

| Base | Relationship | Related behavior |
| --- | --- | --- |
| UC-007 — Place Order | Mandatory included behavior | Validate price, address and reserve stock |
| UC-008 — Online Payment | Conditional checkout branch | UC-007 |
| UC-009 — COD Order | Conditional checkout branch | UC-007 |
| UC-023 — Dispatch | Requires completed prerequisite | UC-022 |
| UC-026 — Inspect Return | Requires approved return | UC-025 |
| UC-027 — Refund | Conditional resolution | UC-011, UC-026 |

### 4.4 Narrative coverage and handoff

The original source supplies nine narrative sections covering ten UC IDs (one combined return/exchange section). They
vary in depth; only UC-007 has explicit detailed numbered alternatives/exceptions and postconditions in the export. The
other 22 UC IDs lack dedicated detailed narratives. Do not call the original 32 use cases exhaustively specified.

| Source section | UC IDs | Narrative scope / required refinement in Document 06 |
| --- | --- | --- |
| 4.8 | 007 | Full main sequence, ALT-007-01–04, EX-007-01–07, success/failure postconditions; distinguish same payload retry from changed-payload conflict. |
| 4.9 | 008 | Main sequence and eight exception outcomes; reconcile CR-001 and distinct actual payments. |
| 4.10 | 009 | Compact flow; use 24-hour unconfirmed expiry and separate COD collection/settlement. |
| 4.11 | 011 | Eight cancellation steps; precondition omits packed manager exception, refine using CR-003. |
| 4.12 | 017 | Catalog publication flow; valid zero-stock publication allowed. |
| 4.13 | 019 | Receiving prose; duplicate receipt and non-sellable disposition handling. |
| 4.14 | 023 | Eight dispatch steps; reconcile booking timeout and physical handover; cover notification. |
| 4.15 | 025, 026 | Combined return and exchange; split by responsibility; UC-012 submission cross-link; CR-004. |
| 4.16 | 027 | Eight refund steps; existing committed amounts, retry/reconciliation, shipping policy and CR-005. |

Dedicated narratives still to elaborate: UC-001, UC-002, UC-003, UC-004, UC-005, UC-006, UC-010, UC-012, UC-013, UC-014,
UC-015, UC-016, UC-018, UC-020, UC-021, UC-022, UC-024, UC-028, UC-029, UC-030, UC-031, UC-032. In Document 06, provide
compact specifications for every UC ID, with critical cases expanded; label analysis-derived branches and flag
unresolved decisions. Do not add new UC IDs solely for notification or payment reconciliation unless approved. Preserve
original UC mapping, then attach supporting FR/DR/EIR/AC/INV links separately.

Document 06 will supply complete specifications for all 32 IDs, with compact narratives for routine cases and expanded
critical alternatives and exceptions. The remaining 22 IDs are not treated as already specified. No new UC ID is needed
for notifications or reconciliation. Source-level narrative coverage is nine sections for ten IDs, not exhaustive
behavior coverage.

<a id="section-5-user-stories-and-journey-map"></a>

## 5. User Stories and Journey Map

| Story ID | Original story | Original use case link | Source line |
| --- | --- | --- | --- |
| US-001 | As a shopper, I want to filter products by size and color so that I can find suitable apparel. | UC-004 | 4455 |
| US-002 | As a shopper, I want accurate variant availability so that I avoid ordering unavailable items. | UC-005 | 4456 |
| US-003 | As a guest, I want to purchase without registration so that checkout remains convenient. | UC-007 | 4457 |
| US-004 | As a customer, I want transparent order totals so that I understand all charges before payment. | UC-007 | 4458 |
| US-005 | As a customer, I want to pay online securely so that I can complete my purchase remotely. | UC-008 | 4459 |
| US-006 | As a customer, I want COD so that I can pay upon delivery. | UC-009 | 4460 |
| US-007 | As a customer, I want order tracking so that I know delivery progress. | UC-010 | 4461 |
| US-008 | As a customer, I want to cancel eligible orders so that I can correct purchasing decisions. | UC-011 | 4462 |
| US-009 | As a customer, I want to exchange an unsuitable size so that I receive a suitable garment. | UC-012 | 4463 |
| US-010 | As a Catalog Manager, I want to manage product variants so that the catalog reflects fashion inventory. | UC-017 | 4464 |
| US-011 | As an Inventory Manager, I want stock movements recorded so that inventory remains auditable. | UC-019, 020 | 4465 |
| US-012 | As an Order Operator, I want to confirm and fulfill eligible orders so that purchases are dispatched correctly. | UC-021–023 | 4466 |
| US-013 | As a Finance Operator, I want to reconcile COD collections so that outstanding payments remain identifiable. | UC-024 | 4467 |
| US-014 | As a Finance Operator, I want refund limits enforced so that over-refunding cannot occur. | UC-027 | 4468 |
| US-015 | As Customer Support, I want structured return requests so that complaints can be resolved consistently. | UC-025 | 4469 |
| US-016 | As a Marketing Manager, I want configurable promotions so that seasonal campaigns can be managed. | UC-029 | 4470 |
| US-017 | As a Business Owner, I want accurate sales reports so that I can assess performance. | UC-030 | 4471 |
| US-018 | As a System Administrator, I want restricted staff permissions so that sensitive operations remain protected. | UC-031 | 4472 |

| Journey stage | Original MVP | Original later |
| --- | --- | --- |
| Discover | Browse, search, filter | Wishlist, reviews |
| Evaluate | Product details, size guide, availability | Related products |
| Purchase | Cart, guest checkout, COD, online payment | Coupons, saved addresses |
| Receive | Confirmation, tracking, delivery | Enhanced delivery updates |
| After-sales | Cancel, return, exchange, refund | Extended support features |

Story-map “later” items are historical planning descriptors. Related products and enhanced delivery updates do not
create new approved FRs; verify against SRS before adding work. Mandatory notifications cannot be deferred by a broad
“enhanced updates” label. Source §4.18.

The 18 stories are representative, not an exhaustive backlog. Original “later” labels are historical; actual priorities
come from the SRS. Related products and enhanced updates do not create new approved FRs. Mandatory FR-055 notifications
remain MVP. Document 18 owns work decomposition.

<a id="section-6-logical-data-flow"></a>

## 6. Logical Data Flow

DFD levels describe information exchange and transformation, not time sequence, infrastructure or database transaction
mechanisms. Arrows in the following reconstructions are direction-labelled data associations derived from the original
process register and SRS interfaces; implementation routing is not implied.

### 6.1 Context / Level 0 (derived)

```mermaid
flowchart LR
  C[Customers] -->|Credentials, searches, checkout, requests| S[SHAAJ logical system]
  S -->|Catalog, session, totals, order and service status| C
  A[Authorized staff] -->|Credentials, catalog, stock, decisions, settings| S
  S -->|Access result, work queues, authorized records and reports| A
  S -->|Initiation, verification, refund requests| P[Payment interface]
  P -->|Payment and refund results| S
  S -->|Booking, tracking and reconciliation requests| K[Courier interface]
  K -->|Shipment, delivery and settlement data| S
  S -->|Transactional messages| N[Notification interface]
  N -->|Delivery outcome| S
  S -->|Authorized storage and retrieval requests| M[Media interface]
  M -->|Media references and content| S
```

### 6.2 Level 1 — Original process register

| Process | Input | Output | Logical data store |
| --- | --- | --- | --- |
| P1 — Identity | Credentials, profile changes | Session, access result | D1 — Identity |
| P2 — Catalog | Product data, search query | Published catalog | D2 — Catalog |
| P3 — Shopping | Variant selection, quantities | Cart and subtotal | D3 — Cart |
| P4 — Order processing | Checkout data, stock availability | Order and reservation | D4 — Orders, D5 — Inventory |
| P5 — Payment | Order amount, provider result | Transaction, payment state | D6 — Finance |
| P6 — Inventory | Receiving, reservation, movement | Stock balance | D5 — Inventory |
| P7 — Fulfillment | Confirmed order, courier data | Shipment and tracking | D4, D7 — Shipment |
| P8 — After-sales | Request, inspection, approval | Return, exchange, refund obligation | D8 — After-sales, D5, D6 |
| P9 — Administration | Staff actions, configuration | Updated operational data | D1–D9 as authorized |
| P10 — Reporting | Operational and financial records | Business metrics | Authorized read access to relevant stores |
| P11 — Communication | Business events, recipient details | Notification status | D10 — Communication |

The ten logical stores are D1 Identity, D2 Catalog, D3 Cart, D4 Orders, D5 Inventory, D6 Finance, D7 Shipment, D8
After-sales, D9 Settings and Audit, D10 Communication. The source groups D9 with administration and D10 with
communication; these are not ten physical databases. Promotions and content are within catalog/configuration at this
level.

### 6.3 Level 1 — Grouped data-flow reconstruction

The following two views share P4 and D4/D5 where appropriate. Grouping avoids an unreadable single diagram; P1–P11 and
D1–D10 collectively appear. Reads/writes denote logical data association, not permission or transaction design.

```mermaid
flowchart LR
  C[Customers] -->|Credentials and profile| P1[P1 Identity]
  A[Staff] -->|Credentials| P1
  P1 -->|Session and access| C
  P1 -->|Session and access| A
  P1 <-->|Identity records| D1[(D1 Identity)]
  C -->|Search| P2[P2 Catalog]
  A -->|Product data| P2
  P2 -->|Published catalog| C
  P2 <-->|Catalog records| D2[(D2 Catalog)]
  P2 <-->|Media references and content| M[Media interface]
  C -->|Variant and quantity| P3[P3 Shopping]
  P3 -->|Cart and subtotal| C
  P3 <-->|Cart records| D3[(D3 Cart)]
  D2 -->|Current merchandise data| P3
  C -->|Checkout data| P4[P4 Order processing]
  D3 -->|Cart| P4
  D2 -->|Prices and product eligibility| P4
  D5[(D5 Inventory)] <-->|Availability and allocations| P4
  D9[(D9 Settings and audit)] -->|Delivery settings| P4
  P4 -->|Order snapshot| D4[(D4 Orders)]
  P4 -->|Order and payable result| C
  A -->|Stock receiving and adjustments| P6[P6 Inventory]
  P6 <-->|Balances and movements| D5
  P6 -->|Stock position| A
```

```mermaid
flowchart LR
  D4[(D4 Orders)] -->|Payable and order reference| P5[P5 Payment]
  P5 <-->|Initiation verification refund and results| PAY[Payment interface]
  P5 <-->|Financial facts| D6[(D6 Finance)]
  P5 -->|Verified payment facts| P4[P4 Order processing]
  D4 -->|Confirmed order| P7[P7 Fulfillment]
  A[Authorized staff] -->|Packing dispatch and delivery data| P7
  P7 <-->|Booking tracking settlement data| K[Courier interface]
  P7 -->|Tracking and status| C[Customers]
  P7 <-->|Shipment records| D7[(D7 Shipment)]
  P7 -->|Fulfillment facts| D4
  P7 -->|Handover movement| P6[P6 Inventory]
  P6 <-->|Stock changes| D5[(D5 Inventory)]
  C -->|After-sales requests| P8[P8 After-sales]
  A -->|Inspection and approval| P8
  P8 -->|Case status| C
  D4 -->|Purchased items| P8
  P8 <-->|Case and inspection records| D8[(D8 After-sales)]
  P8 -->|Disposition and replacement request| P6
  P8 -->|Refund obligation| P5
  P8 <-->|Evidence references| M[Media interface]
  A -->|Authorized actions and settings| P9[P9 Administration]
  P9 <-->|Settings and audit| D9[(D9 Settings and audit)]
  P9 <-->|Authorized operations only| OP[Relevant D1–D8 via logical operations]
  P9 -->|Operation results| A
  OP -->|Authorized operational reads| P10[P10 Reporting]
  D9 -->|Authorized governance reads| P10
  P10 -->|Business metrics if enabled| A
  OP -->|Committed business events| P11[P11 Communication]
  P11 <-->|Message status| D10[(D10 Communication)]
  P11 <-->|Messages and outcomes| N[Notification interface]
```

P9/P10 grouped associations represent authorized D1–D9 access, not direct unrestricted writes. P11 receives relevant
committed events and recipient details; failure does not invalidate the originating operation. Exact event contracts,
media authorization and provider fields are future design work. Settlement information is distinct from shipment
delivery. The diagram preserves major L0 exchanges across the two views but is not a formally balanced exhaustive DFD;
detailed field-level balancing remains in design.

### 6.4 Level 2 — Order placement decomposition

| Process | Original responsibility |
| --- | --- |
| P4.1 Validate checkout | Reads customer contact, delivery settings and cart data. |
| P4.2 Calculate payable amount | Reads current product price, applicable promotions and delivery charges. |
| P4.3 Validate and allocate inventory | Reads stock balances and creates eligible reservations. |
| P4.4 Record purchase | Writes order, order items, address snapshot and payment obligation. |

```mermaid
flowchart LR
  C[Customer checkout] -->|Contact address and submission| V[P4.1 Validate checkout]
  D3[(D3 Cart)] -->|Intended items| V
  D9[(D9 Settings)] -->|Serviceability and charges| V
  V -->|Validated input| T[P4.2 Calculate payable]
  D2[(D2 Catalog)] -->|Current price and enabled promotions| T
  D9 -->|Delivery charge| T
  subgraph AT[Atomic consistency boundary]
    R[P4.3 Validate and allocate inventory] -->|Eligible allocation| O[P4.4 Record purchase]
    R <-->|Stock and reservations| D5[(D5 Inventory)]
    O -->|Order items and address snapshot| D4[(D4 Orders)]
  end
  T -->|Confirmed current totals| R
  O -->|Order result| C
  O -->|Payment obligation data| P5[P5 Payment]
```

P4.3 and P4.4 must preserve atomic consistency: no incomplete committed order or orphan allocation. Changed price
requires reconfirmation; insufficient stock or invalid address prevents purchase. Identical submission retries return
the existing order; changed-payload conflicts are rejected. This is logical decomposition, not an algorithm or
distributed transaction.

<a id="section-7-conceptual-domain-model"></a>

## 7. Conceptual Domain Model

### 7.1 Domain inventory

| Domain | Principal concepts |
| --- | --- |
| Identity & Access | User, Customer, Staff, Role, Permission |
| Catalog | Product, Category, Collection, Variant, Attribute, Media |
| Inventory | Stock Balance, Reservation, Stock Movement |
| Shopping | Cart, Cart Item |
| Sales | Order, Order Item, Order Address, Order History |
| Payment & Finance | Payment Attempt, Transaction, Refund, Settlement |
| Fulfillment | Shipment, Shipment Item, Tracking Event, Delivery Zone |
| After-sales | Return Request, Return Item, Inspection, Exchange |
| Marketing | Coupon, Coupon Usage, Campaign |
| Governance | Business Setting, Audit Record, Notification |

### 7.2 Original relationship register

| Entity A | Relationship | Entity B |
| --- | --- | --- |
| Customer | 1 to 0..many | Orders |
| Order | 0..1 registered customer | Customer |
| User | Many-to-many | Roles |
| Role | Many-to-many | Permissions |
| Category | 0..1 parent, 0..many children | Category |
| Category | One-to-many | Products |
| Collection | Many-to-many | Products |
| Product | One-to-many | Variants |
| Product | One-to-many | Media |
| Variant | One-to-one in single warehouse | Stock Balance |
| Variant | One-to-many | Stock Movements |
| Cart | One-to-many | Cart Items |
| Order | One-to-many | Order Items |
| Order | One-to-many | Payment Attempts |
| Order | One-to-many | Financial Transactions |
| Order Item | One-to-many | Reservation records |
| Variant | One-to-many | Reservation records |
| Order | One-to-many | Shipments, by shipment type |
| Shipment | One-to-many | Tracking Events |
| Order | One-to-many | Return Requests |
| Return Request | One-to-many | Return Items |
| Order Item | One-to-many | Return Items |
| Return Item | One-to-many | Inspection records |
| Financial Transaction | One-to-many | Refunds |
| Settlement | One-to-many | Settlement allocation records |

The source has 25 relationship rows, including inverse customer/order perspectives. The following relationship diagrams
preserve labels rather than strengthening unspecified minimum cardinalities. They are not physical ERDs. Guest orders
retain verified contact/address snapshots even without a registered customer link. A maximum of one primary outbound
shipment applies; return and replacement shipments are separately traceable. Exchange replacement links to its source
return item and order.

#### Catalog and inventory (derived)

```mermaid
flowchart LR
  CAT[Category] -->|0..1 parent; 0..many children| CAT
  CAT -->|One-to-many| P[Product]
  C[Collection] ---|Many-to-many| P
  P -->|One-to-many| V[Variant]
  P -->|One-to-many| M[Media]
  V ---|One-to-one single warehouse| B[Stock Balance]
  V -->|One-to-many| SM[Stock Movement]
  V -->|One-to-many| R[Reservation records]
```

#### Purchase and finance (derived)

```mermaid
flowchart LR
  C[Customer] ---|Customer has 0..many orders; order has 0..1 customer| O[Order]
  CART[Cart] -->|One-to-many| CI[Cart Items]
  O -->|One-to-many| I[Order Items]
  I -->|One-to-many| R[Reservation records]
  O -->|One-to-many| P[Payment Attempts]
  O -->|One-to-many| F[Financial Transactions]
  F -->|One-to-many| REF[Refunds]
  S[Settlement] -->|One-to-many| SA[Settlement allocation records]
```

#### Fulfillment and after-sales (derived)

```mermaid
flowchart LR
  O[Order] -->|One-to-many by shipment type| SH[Shipment]
  SH -->|One-to-many| TR[Tracking Events]
  O -->|One-to-many| RR[Return Request]
  RR -->|One-to-many| RI[Return Items]
  I[Order Item] -->|One-to-many| RI
  RI -->|One-to-many| INS[Inspection records]
```

#### Identity and governance (derived)

```mermaid
flowchart LR
  U[User] ---|Many-to-many| R[Roles]
  R ---|Many-to-many| P[Permissions]
  G[Governance concepts] --- S[Business Setting]
  G --- A[Audit Record]
  G --- N[Notification]
```

Governance grouping edges indicate conceptual membership, not cardinality. Ancillary relationships not defined in the
original register are left for Document 10. The register, not the visual shorthand, governs original cardinality
wording.

### 7.3 Core object responsibilities

| Object | Responsibility |
| --- | --- |
| Product | Merchandising identity and publication eligibility |
| Variant | Sellable SKU, attributes and applicable price |
| Stock Balance | Current sellable inventory position |
| Reservation | Allocated quantity and reservation lifecycle |
| Stock Movement | Historical inventory change |
| Cart | Customer's current intended purchases |
| Order | Purchase identity, totals and fulfillment state |
| Order Item | Immutable purchased merchandise details |
| Payment Attempt | Individual payment interaction |
| Transaction | Verified financial event |
| Shipment | Physical merchandise movement |
| Return Request | After-sales case and eligibility |
| Refund | Reimbursement authorization and execution |
| Settlement | Merchant receipt and reconciliation |
| Audit Record | Accountable business action history |

### 7.4 Ownership and snapshots

| Owner | Authoritative business fact |
| --- | --- |
| Catalog | Current merchandise identity, publication and selling price |
| Inventory | SKU availability, allocations and stock movement history |
| Shopping | Intended purchases, not reserved merchandise |
| Sales | Purchase-time snapshots, totals and fulfillment coordination |
| Payment & Finance | Verified transactions, refund obligations and settlement facts |
| Fulfillment | Physical dispatch and delivery facts |
| After-sales | Eligibility, request, inspection and resolution |
| Identity & Access | Account and authorized role information |
| Marketing | Enabled promotional eligibility and campaign configuration |
| Governance | Settings, audit history and notification accountability |

Order items preserve purchase-time product name, SKU, attributes, price, quantity, allocated discount and applicable
merchandise cost. Address updates and catalog price changes never silently rewrite historical facts. Authorized
anonymization is a separately governed operation. Costing is moving weighted average per approved Phase 05; physical
calculation and schema details belong to Database Design. The domain ownership table is a derived logical grouping, not
a new data schema or permissions specification.

<a id="section-8-domain-and-capability-crosswalk"></a>

## 8. Domain and Capability Crosswalk

| SRS module | Logical process(es) | Principal domain(s) |
| --- | --- | --- |
| MOD-01 Identity and customer account | P1, P9, P11 | Identity & Access, Governance |
| MOD-02 Storefront and discovery | P2, P3 | Catalog, Shopping |
| MOD-03 Cart | P3, P2, P6 | Shopping, Catalog, Inventory |
| MOD-04 Checkout and placement | P4, P3, P2, P6, P5 | Sales, Shopping, Catalog, Inventory, Payment & Finance, Fulfillment |
| MOD-05 Payment | P5, P4, P7 | Payment & Finance, Sales, Fulfillment |
| MOD-06 Order management | P4, P7, P9 | Sales, Fulfillment, Inventory |
| MOD-07 Shipping and delivery | P7, P6, P11 | Fulfillment, Inventory, Governance |
| MOD-08 Return, refund, exchange | P8, P5, P6, P7 | After-sales, Payment & Finance, Inventory, Fulfillment |
| MOD-09 Catalog administration | P2, P9 | Catalog, Governance |
| MOD-10 Inventory | P6, P9 | Inventory, Governance |
| MOD-11 Staff and customer administration | P1, P9 | Identity & Access, Governance |
| MOD-12 Marketing, content, reporting | P2, P9, P10 | Marketing, Catalog, Governance; authorized cross-domain reads |

Derived crosswalk for navigation, not a one-to-one mapping or implementation dependency graph. P11 is cross-cutting for
relevant business events; P10 reads authorized facts and does not own them. Optional capabilities retain their S/C
release priority. FR-094 mandatory policy content management remains independent of optional CMS.

<a id="section-9-lifecycle-coordination-overview"></a>

## 9. Lifecycle Coordination Overview

| Independent state domain | Logical meaning | Coordination guard / related decision |
| --- | --- | --- |
| Order State | Purchase and fulfillment lifecycle | Confirmed only with valid allocation and required payment/COD verification; terminal cancelled never reopens (SAD-001, 004, 008–011). |
| Payment State | Whether money has been successfully collected | Verified sufficient money is distinct from attempt result and settlement (SAD-001–003). |
| Payment Attempt State | Individual provider interaction | Unknown outcome reconciled; verified late or excess preserved (SAD-002–007). |
| Reservation State | Whether inventory remains allocated | Reserve during placement; consume at handover or safely release once (SAD-004, 009–010). |
| Shipment State | Physical movement of merchandise | Original outbound, return inbound and exchange outbound distinct; stale events cannot regress state. |
| Return Request State | Post-purchase request lifecycle | Eligibility, actual receipt, inspection and resolution; closure only after obligations resolved (SAD-012–014). |
| Refund State | Financial reimbursement lifecycle | Approval/commitment and verified execution distinct; unresolved obligations retained (SAD-015–017). |
| Settlement State | Merchant receipt and reconciliation of funds | Cannot infer settlement from delivery (SAD-023). |

An order may be delivered or closed while settlement remains outstanding or an eligible after-sales case is active.
Order closure is terminal for normal fulfillment, not a prohibition on independent after-sales. Online initiation expiry
is not a safe stock-release deadline. Confirmed allocations persist until eligible cancellation or physical handover.
Return inspection and exchange are supporting lifecycle concepts; no new stored state enumeration is introduced here.
Document 07 owns explicit transitions, event ordering, state diagrams and guards, including missing
payment/refund/settlement paths. The original simulator is illustrative, not execution evidence.

<a id="section-10-business-constraints-and-authorization"></a>

## 10. Business Constraints and Authorization

The BRP owns BR-001–045 and INV-001–030 (BRP §14), including exact policy values. The five source decision tables
(§§4.34–4.38) cover publication, checkout, order confirmation, cancellation and return eligibility. Use BRP effective
interpretations and SRS v1.1, not superseded source conditions. Key links:

| Decision | Effective guard | Reference |
| --- | --- | --- |
| Publish / purchase | Complete valid product may publish at zero stock; purchase requires availability | BR-003/004/010; SRS FR-072 |
| Checkout | Current price, valid address and eligible stock; reconfirm changed price; atomic placement | BR-008–012, INV-001–008; FR-023–030 |
| Confirmation | Verified sufficient payment or eligible COD verification; valid allocation | CR-001/002; INV-013 |
| Cancellation | Customer before packing; manager exception before handover with safe payment and resolved booking | CR-003; FR-045/046 |
| Return | Delivered eligible items and remaining quantity; policy and authorized exception review | CR-004; INV-023–025 |

Protected operations require deny-by-default resource/action and state guards, verified ownership where relevant,
applicable MFA and restricted privilege assignment. AUTH-001–010 (source §4.44) and the full role-resource matrix belong
to Document 08. Sensitive changes require audit. Staff cannot bypass invariants. Policy-content authorization must
reflect approved Store Manager policy responsibility; exact action/endpoint assignments remain to be specified, not
inferred from a diagram. The source decision tables are not copied as independent normative registers.

<a id="section-11-exception-and-recovery-analysis"></a>

## 11. Exception and Recovery Analysis

All 25 original analysis exception rows are preserved; added UC and verification links are derived navigation anchors,
not new test cases. EX-007 is distinct from UC-007-specific EX-007-01. A dash indicates verification still to elaborate;
the SRS/test plan owns the eventual evidence.

| Exception ID | Original scenario | Original required behavior | Source line | UC link (derived) | Verification anchor (derived) |
| --- | --- | --- | --- | --- | --- |
| EX-001 | Two customers order the last SKU simultaneously | Exactly one successful reservation | 5447 | UC-007,019,020 | SA-TC-001 |
| EX-002 | Customer submits checkout multiple times | Return existing order without duplication | 5448 | UC-007 | SA-TC-002/003 |
| EX-003 | Price changes while customer is checking out | Require confirmation of updated price | 5449 | UC-007 | AC-004–007 (checkout scope) |
| EX-004 | Product becomes unpublished during checkout | Prevent new purchase | 5450 | UC-007,017 | UC-007 verification |
| EX-005 | Customer closes browser during payment | Recover payment status independently | 5451 | UC-008,024 | SA-TC-004 |
| EX-006 | Payment notification arrives repeatedly | Process transaction once | 5452 | UC-008,024 | AC-010 (deduplication; distinct from SA-TC-005 excess) |
| EX-007 | Provider success arrives after reservation expiry | Safe recovery or refund resolution | 5453 | UC-008,024,021 | SA-TC-006 (related unknown-outcome guard) |
| EX-008 | Customer pays successfully through two attempts | Record both payments and resolve excess | 5454 | UC-008,024,027 | SA-TC-005 |
| EX-009 | Provider reports incorrect payment amount | Flag financial discrepancy | 5455 | UC-008,024 | SRS payment acceptance |
| EX-010 | Staff cancels order while another staff dispatches it | Only one compatible transition succeeds | 5456 | UC-011,022,023 | SA-TC-008 |
| EX-011 | Inventory adjustment would reduce reserved stock | Reject inconsistent adjustment | 5457 | UC-020 | Inventory invariant tests |
| EX-012 | Courier creation succeeds but response times out | Reconcile without duplicate consignment | 5458 | UC-023 | Courier reconciliation tests |
| EX-013 | Courier sends an older tracking event | Preserve event without regressing current state | 5459 | UC-023 | SA-TC-011 |
| EX-014 | Customer requests overlapping item returns | Enforce remaining eligible quantity | 5460 | UC-012,025 | Return eligibility tests |
| EX-015 | Returned merchandise is damaged | Do not increase sellable inventory | 5461 | UC-026 | SA-TC-016 |
| EX-016 | Replacement variant becomes unavailable | Prevent exchange confirmation without allocation | 5462 | UC-026 | Exchange allocation tests |
| EX-017 | Two refund requests exceed remaining balance | Reject excess refund commitment | 5463 | UC-027 | SA-TC-013 |
| EX-018 | Refund succeeds but provider response is lost | Reconcile before submitting another refund | 5464 | UC-027 | Refund reconciliation tests |
| EX-019 | Staff permission revoked during active session | Deny subsequent unauthorized operations | 5465 | UC-016,031 | SA-TC-018 |
| EX-020 | Customer guesses another order's identifier | Prevent unauthorized resource access | 5466 | UC-010,012 | AC-018/019 |
| EX-021 | Guest cart merging operation is repeated | Do not duplicate previously merged quantities | 5467 | UC-006 | SA-TC-014 |
| EX-022 | Notification provider unavailable | Preserve completed business operation and retry notification | 5468 | UC-007–012,021–027 | SA-TC-017 |
| EX-023 | Product price updated after order delivery | Preserve historical order and financial data | 5469 | UC-010,017,030 | INV-016 verification |
| EX-024 | Backup or service failure interrupts an operation | Recover without inconsistent committed records | 5470 | Cross-cutting | Recovery / atomic rollback tests |
| EX-025 | Staff repeats a stock receiving operation | Prevent duplicate stock increase | 5471 | UC-019 | SA-TC-010 |

### 11.1 Recovery principles

Atomicity: related local business changes complete together or leave no partial committed effect. Idempotency: repeating
an identified operation does not multiply effects. Reconciliation: verify unknown external outcomes before retry or
reversal. Compensation: resolve externally completed operations through accountable corrective operations when local
undo is impossible. Auditability: preserve who, what, when and why. A local database rollback cannot undo an external
payment or courier operation. Technical patterns and transaction mechanics belong to Documents 09–11. Notification
failure does not undo a committed purchase. Detailed failure sequences and state guards belong to Documents 06–07.

<a id="section-12-analysis-validation-and-traceability"></a>

## 12. Analysis Validation and Traceability

The direct 32-row UC register covers 99 distinct FR IDs. FR-055 is the only missing direct row and is explicitly
cross-cutting across applicable events (UC-001, 002, 007–012 and 021–027). Thus all 100 FRs are accounted for at
high-level association only. This does not establish narrative completeness, NFR/DR/EIR coverage or test success. Full
RTM in Document 20 will extend source mapping and evidence status for all 171 requirements.

Source duplicate-refund chain (§4.57): BO-004 → BREQ-009 → BR-028 → FR-039 → UC-027 → INV-019 → SA-TC-013. The SRS §10.4
retains the refined source matrix. The following compact verification index is a reference to SRS §9.3, not executed
evidence.

| Planned test IDs | Focus |
| --- | --- |
| SA-TC-001–003 | Concurrent purchase, repeated submission, changed-payload conflict |
| SA-TC-004–006 | Recovered payment, genuine excess, unresolved deadline |
| SA-TC-007–009 | COD expiry, cancellation/dispatch race, manager exception |
| SA-TC-010–011 | Repeated receipt, stale shipment event |
| SA-TC-012–013 | Original net refund (coupon conditional), concurrent refund limit |
| SA-TC-014–016 | Cart merge, self-escalation, failed inspection |
| SA-TC-017–018 | Notification recovery, revoked permission |

All 18 original SA-TC references are retained by range; exact scenarios and outcomes are authoritative in SRS §9.3. No
automated tests or technical spikes have run here.

<a id="section-13-reconciliation-and-outstanding-decisions"></a>

## 13. Reconciliation and Outstanding Decisions

The following 24 approved blueprint findings are preserved as audit/navigation findings, not new requirements.
Treatments assigned to this document are addressed at logical specification level only. Downstream owners and
implementation verification remain open.

| ID | Risk | Source | Finding | Treatment | Owner |
| --- | --- | --- | --- | --- | --- |
| A05-01 | High | 4.59–4.60 | Original phase approved but full deliverables not produced; 20-file proposal conflicts with lean master plan. | Keep 05/06/07/08 split; reference the approved BRP, SRS and RTM. | 05–08 |
| A05-02 | High | 4.4–4.5,4.19,4.30 | Diagram captions remain without diagram source. | Reconstruct labelled conceptual diagrams from actor, flow and relationship registers; do not claim original rendered diagrams recovered. | 05 |
| A05-03 | High | 4.6–4.16 | 32 UC register, only ten UC IDs have selected narrative sections. | Document 06 expands all 32; do not duplicate narratives here. | 06 |
| A05-04 | Medium | 4.6; FR-055 | 99 FRs direct; notification cross-cutting. | Explicit event-linked FR-055 index; do not call mapping verified test coverage. | 05/06/20 |
| A05-05 | High | UC-011 §4.11 vs §4.37,4.47; CR-003 | Original precondition excludes Packed but manager exception approved. | Use SRS v1.1/BRP; manager only, no handover, booking resolved and payment safe. | 06/07/08 |
| A05-06 | High | 4.9,4.45; CR-001 | Payment attempt expiry vs order allocation; duplicate event vs genuine second payment. | Distinct attempt/payment/order/stock facts; 15m initiation, reconcile unknown, escalate after 60m, never reopen terminal Cancelled; recover eligible or refund. | 06/07 |
| A05-07 | High | 4.10,4.46; CR-002 | Unconfirmed COD expiry differs from online initiation and confirmed allocation. | 24 elapsed hours; confirmation retains stock; safe release exactly once for rejected/expired pending. | 06/07 |
| A05-08 | High | 4.14,4.23,4.26,4.47 | Booking ≠ physical handover; shipment types could cause incorrect order transitions. | Primary outbound handover transitions original fulfillment; return/replacement tracked separately; reconcile provider timeout and race with cancellation. | 07/10/11 |
| A05-09 | High | 4.15,4.38,4.47; CR-004 | Combined return/exchange narrative can suggest reservation before inspection or double consumption of eligible quantity. | Validate seven elapsed days, overlapping requests, same-product equal-value replacement after inspection, alternative/refund; independent restock. | 06/07 |
| A05-10 | High | 4.16,4.48; CR-005 | Refund approval and execution distinct; provider timeout and competing commitments. | Exact amounts; pending commitments count; original net unit allocations; per-unit residual and exceptional shipping treatment remain unresolved as BRP/SRS state. | 06/07/10 |
| A05-11 | High | 4.49; CR-006 | Cart merge not fully represented in original UC-006 narrative. | Idempotent sum/cap and notice; revalidate price/eligibility; preserve carts on failure; no stock reservation. | 06 |
| A05-12 | High | 4.43–4.44; CR-007 | Actor participation mistaken for authority; grouped matrices not complete action catalog. | Deny default, scope/ownership/state, MFA, restricted role assignment and no self-escalation; exact resource permissions in 08. | 08 |
| A05-13 | High | 4.50; CR-008 | Reporting recognition may conflate delivery, collection, settlement, refunds. | Reference BRP event facts; Asia/Dhaka periods; preserve history and sellable-only COGS reversal; reports remain S. | 05/07/10 |
| A05-14 | High | UC-029, UC-031; FR-094; 5.17,5.27 | Mandatory policy/content management hidden inside optional marketing grouping. | Explicit M branch and UC-015 published read; relate policy settings and role constraints. No new FR or UC; endpoint/actions/tests remain open. | 05/06/08/11 |
| A05-15 | Medium | 4.18; FR-006,016,055,090–100 | Story-map future labels and mixed-priority UC can imply missing or mandatory enhancements. | Keep original story map as source; overlay actual SRS priorities; related products and enhanced updates are not new commitments. | 05/18 |
| A05-16 | Medium | 4.20 vs 4.29 vs SRS MOD-01–12 | 11 processes, 10 domains, 12 functional groups are different abstractions. | Crosswalk by responsibilities; no one-to-one service assumption. | 05/09 |
| A05-17 | High | 4.22–4.27 | Overall payment, attempt and refund statuses distinct; settlement lifecycle listed but detailed transitions missing. | Preserve source states and guards; classify derived transitions and unresolved paths; distinguish terminal fulfillment from ongoing after-sales. | 07 |
| A05-18 | Medium | 4.31–4.33; DR-005 | Conceptual cardinality incomplete for ancillary records; guest order nullable; snapshots distinct from live catalog. | Keep 25 original relationships; only derive additional associations with approved source; physical ERD deferred. | 05/10 |
| A05-19 | High | 4.53–4.57 | 25 exceptions and 18 high-risk tests not exhaustive, source traceability partial. | Preserve register and test IDs; extend coverage with RTM/test plan for all 171 requirements, no invented evidence. | 05/20/21 |
| A05-20 | Medium | 4.51–4.52; SRS §12 | Earlier issue statuses stale; retention partially resolved; providers selected but not verified. | Use SRS current dispositions, BRP gap register and 19 live status; no commercial compliance assertion. | 05/19 |
| A05-21 | High | 4.8,4.55,4.56; SRS §4.4 | Atomic checkout and same-id changed-payload conflict; simulator export incomplete. | Keep source ALT/EX links; derive concurrent case from text/test, not a test result; separate transaction proof spikes 002/003. | 06/07/21 |
| A05-22 | Medium | 4.23–4.27; 4.29–4.33 | Conceptual models and source ownership do not define stored/derived states, physical cardinality or provider event IDs. | Defer implementation choices to approved design and schema/API deliverables; flag any conflict requiring owner review. | 07/09/10/11 |
| A05-23 | Medium | BRP §16.4; SRS §12.2 | Delivery zone dataset, working-day calendar, config ranges, data deletion and provider capabilities unresolved. | Keep feature-level readiness blockers visible; no hardcoded invented defaults. | 06/07/11/12/19 |
| A05-24 | Medium | 4.19–4.21; EIR-001–006 | DFD source direction incomplete; media and other supporting data boundaries not all visible. | Use approved SRS interfaces for reconstruction, distinguish inferred links, validate levels and store labels; do not add actors or services. | 05 |

### 13.1 Amendment crosswalk

| CR | Original affected IDs | Analysis focus |
| --- | --- | --- |
| 001 | FR-033–037, FR-044 | UC-008, UC-011, UC-021/024; attempt/order/allocation and late/excess payment |
| 002 | FR-043, FR-078 | UC-009, UC-021, UC-011; unconfirmed COD expiry |
| 003 | FR-045, FR-046 | UC-011, UC-022, UC-023; packed exception and handover race |
| 004 | FR-057, FR-060–063 | UC-012, UC-025–027; eligibility, inspection, replacement |
| 005 | FR-026, FR-027, FR-039, DR-010 | UC-007, UC-027; exact financial allocation |
| 006 | FR-021, FR-022 | UC-006; guest merge |
| 007 | FR-084, FR-085 | UC-016, UC-031, all protected operations |
| 008 | FR-095–097, DR-015 | UC-030 and finance/fulfillment event facts |

### 13.2 Decision links and residual work

| Decision IDs | Location in this document / downstream owner |
| --- | --- |
| SAD-001–003 | §9 independent lifecycles; 07 payment and workflow |
| SAD-004–010 | §§6,9,10 atomic allocation, safe reconciliation, expiry and handover; 06/07 |
| SAD-011–014 | §§9–11 cancellation, inspection and exchange; 06/07/08 |
| SAD-015–018 | §§7,10,11 financial and historical preservation; 06/07/10 |
| SAD-019–022 | §§3,4,10,11 cart, guest and staff access; 06/08 |
| SAD-023–025 | §§8,9,11 reporting events, notifications, audit; 07/09/19 |

All 25 original SAD decision IDs are accounted for. The
[Risk and Decision Register](../06-planning/risk-and-decisions.md) tracks current decisions; the original source §4.58
and approved blueprint retain exact wording. CR targets and history are authoritative in SRS Appendix A. SRS §12
contains OI-001–015 and current dispositions; this SAD does not close additional issues. Delivery-zone and working-day
data, configuration ranges, per-unit monetary residuals and exceptional shipping treatment, anonymization/deletion,
policy-content action/API/test coverage and provider behavior must be resolved before affected features. Commercial
compliance remains deferred to commercial launch. Runtime compatibility, payment provider access, concurrent reservation
and shared rollback spikes remain unverified.

<a id="section-14-document-boundaries-and-maintenance"></a>

## 14. Document Boundaries and Maintenance

| Artifact | Authoritative content |
| --- | --- |
| 03 Business Rules & Policies | BR, INV, exact effective policy values, business decision tables, glossary |
| 04 SRS | FR/NFR/DR/EIR, release priority, AC, CR history, original verification anchors |
| 05 System Analysis | Actor and UC registers, representative stories, conceptual domain model, logical DFD, exception register |
| 06 Use Case Specifications | Detailed UC flows, pre/postconditions, alternatives and exceptions, actor/requirements/AC links |
| 07 System Workflows & State Machines | Transition guards, independent state machines, activity/sequence models, event coordination |
| 08 Authorization | Resource-action permission matrix, AUTH-001–010, restricted read and approval rules |
| 09–14 Design and standards | Engineering mechanisms, physical schema, API, security, ADR, standards |
| 15–16 UI/UX | Logical screen mapping, design system and actual design source |
| 17–19 Planning | Release plan, backlog, living risks/decisions |
| 20–21 RTM / Test Plan | Full coverage map, verification plan, actual evidence references |

Document 05 owns the actor/UC registers, representative stories, exception register and conceptual logical model. Update
only affected relationships when approved requirements or business rules change; keep IDs stable and synchronize
affected use cases, workflows, permissions and tests through SRS change control. Documents 06–21 referenced by number
are planned artifacts, not claims of existing files. Before a feature starts, its relevant narrative, workflow,
authorization and contracts must be ready. Repository bootstrap need not wait for unrelated optional-feature detail.

<a id="section-15-approval"></a>

## 15. Approval

| Review item | Status |
| --- | --- |
| Original Phase 04 | Approved in original project baseline |
| Document 05 blueprint | Approved in current conversation |
| Standalone SAD v1.0 | Approved |
| Standalone approval date | Individual date unrecorded |
| Detailed UC specifications | Document 06, pending |
| Workflow and authorization completion | Documents 07–08, pending |
| Implementation and verification | Pending |

<a id="section-appendix-a-original-source-traceability"></a>

## Appendix A — Original Source Traceability

| Source sections | Lines | Treatment |
| --- | --- | --- |
| 4.1–4.3 | 4005–4092 | 05: purpose, actor categories and responsibilities |
| 4.4–4.6 | 4093–4163 | 05: use case register, association diagrams and relationships; 06 detailed behavior |
| 4.7–4.16 | 4164–4444 | 06: standard template and critical narratives; 05 coverage inventory only |
| 4.17–4.18 | 4445–4529 | 05: stories and story map; 18 backlog reference |
| 4.19–4.21 | 4532–4589 | 05: DFD context, Level 1 and Level 2 |
| 4.22–4.28 | 4592–4788 | 07: detailed independent state models; 05 domain overview |
| 4.29–4.33 | 4790–4900 | 05: conceptual model and snapshot ownership |
| 4.34–4.38 | 4901–4969 | 03: policy decisions; 07: transition guards |
| 4.39–4.42 | 4970–5075 | 03: invariant register; 05 cross-reference only |
| 4.43–4.44 | 5076–5173 | 08: permission matrix and AUTH rules; 05 actor distinctions |
| 4.45–4.52 | 5174–5440 | 03/04: reconciled policies and issues; 19 live issue ownership |
| 4.53–4.54 | 5441–5500 | 05: exception register and failure principles; 06/07 handling detail |
| 4.55–4.56 | 5501–5535 | 04 existing SA-TC; 05 verification index; 21 executable test plan |
| 4.57 | 5536–5601 | 04 source traceability retained; 20 complete RTM |
| 4.58 | 5602–5652 | 19 decision register; 04 amendments; 05 decision links |
| 4.59–4.60 | 5653–5773 | 05 completion limits and consolidation; avoid original 20-file layout |
| Phase 05 §§5.17, 5.27 | 6573, 7077 | Mandatory policy/content management; use case coverage, not an added FR |
| Phase 05 inventory design | 6504 | Moving weighted-average cost and disposition; physical model stays in 10 |
| Phase 06 screen registers | §§6.36–6.38 | Logical views only; UI/UX owns screen mapping |
| Phase 07 §§7.8–7.9,7.52 | section anchors | Release and evidence gates; 17 planning owns schedule |

<a id="section-appendix-b-diagram-inventory-and-provenance"></a>

## Appendix B — Diagram Inventory and Provenance

| Diagram | Source basis | Treatment |
| --- | --- | --- |
| Context / Level 0 | §§3.6–3.8, 4.2–4.3, 4.19; EIRs | Labelled logical exchanges, derived |
| Customer and staff associations | §§4.4–4.6, 4.43 | Grouped associations, not UML include/extend or permissions |
| Level 1 (two views) | §4.20 | P1–P11/D1–D10, derived major flow directions |
| Checkout Level 2 | §4.21 | P4.1–P4.4, atomic consistency annotation |
| Conceptual views (four) | §§4.29–4.33 | Original relation labels, grouped and inverse deduplicated |

All Mermaid flowcharts are reconstructed from surviving source text/tables and approved SRS; arrows are logical
associations unless data labels explicitly specify direction. No original missing graphic is claimed recovered. Mermaid
rendering was not executed; code fences and diagram coverage were checked structurally. No test, provider or
implementation evidence is asserted.

<a id="section-appendix-c-downstream-handoff"></a>

## Appendix C — Downstream Handoff

Document 06: use §4.4 narrative coverage, all 32 register rows, §11 exceptions and SRS/BRP constraints. Document 07:
expand eight lifecycles and critical activity/sequence models; reconcile guards across payment, order, inventory,
shipment and after-sales. Document 08: preserve AUTH-001–010 and source resource-action matrix; clarify policy
operations and restricted role assignment. Document 10: complete physical ERD and constraints from §7. Document 20/21:
expand traceability and executable verification, with coverage and actual evidence recorded separately.
