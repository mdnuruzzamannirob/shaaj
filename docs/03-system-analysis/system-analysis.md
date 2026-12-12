# SHAAJ — System Analysis Specification

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-SAD-001 |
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

- [1. Introduction](#1-introduction)
  - [1.1 Purpose and analysis scope](#11-purpose-and-analysis-scope)
  - [1.2 Modeling conventions](#12-modeling-conventions)
- [2. System Context](#2-system-context)
  - [2.1 System boundary](#21-system-boundary)
  - [2.2 Actors and external systems](#22-actors-and-external-systems)
  - [2.3 Context diagram](#23-context-diagram)
- [3. Actor Goals and Capabilities](#3-actor-goals-and-capabilities)
  - [3.1 Capability and use-case model](#31-capability-and-use-case-model)
  - [3.2 Actor associations and use-case relationships](#32-actor-associations-and-use-case-relationships)
  - [3.3 User stories and journeys](#33-user-stories-and-journeys)
- [4. Logical Information Flows](#4-logical-information-flows)
  - [4.1 Processes and logical data stores](#41-processes-and-logical-data-stores)
  - [4.2 System-level data flows](#42-system-level-data-flows)
  - [4.3 Order-placement decomposition](#43-order-placement-decomposition)
- [5. Conceptual Domain Model](#5-conceptual-domain-model)
  - [5.1 Domain concepts and relationships](#51-domain-concepts-and-relationships)
  - [5.2 Object responsibilities and ownership](#52-object-responsibilities-and-ownership)
  - [5.3 Capability-to-domain crosswalk](#53-capability-to-domain-crosswalk)
- [6. Cross-Domain Analysis](#6-cross-domain-analysis)
  - [6.1 Lifecycle coordination](#61-lifecycle-coordination)
  - [6.2 Business constraints and access](#62-business-constraints-and-access)
  - [6.3 Exceptions and recovery](#63-exceptions-and-recovery)
- [7. Findings and Handoffs](#7-findings-and-handoffs)
  - [7.1 Model consistency and coverage](#71-model-consistency-and-coverage)
  - [7.2 Open analysis questions and design handoffs](#72-open-analysis-questions-and-design-handoffs)
- [References](#references)
- [Appendix — Modeling Glossary](#appendix--modeling-glossary)

## 1. Introduction

### 1.1 Purpose and analysis scope

This document connects business needs to system responsibilities, actors, information flows and conceptual objects. It
guides the owner, developer, designer and tester through the models that support implementation planning.

The portfolio models a fictional Bangladesh apparel retailer with synthetic data. Logical models describe business
responsibilities; the Software Design will select implementation structure. Use Cases specifies interactions,
Workflows specifies transitions and Authorization owns the resource–action grants.

### 1.2 Modeling conventions

ACT identifies an actor, UC a use case, US a representative user story, EX an exception, P a logical process and D a
logical data store. Diagrams include context, data-flow and conceptual relationship views. A data-flow arrow names the
information transferred. A conceptual relationship identifies business cardinality; physical schema decisions belong
to Database Design. Release priorities follow the SRS, including the mandatory notification and policy capabilities.

## 2. System Context

### 2.1 System boundary

SHAAJ comprises a customer storefront and administration portal supporting single-brand B2C fashion commerce.
Customers discover and purchase merchandise; authorized staff manage catalog, inventory, orders, finance, fulfillment,
after-sales and governance. Optional marketing and reporting follow SRS priorities. The system records business facts;
external providers perform external operations. The demo uses mock/sandbox payments, mock/manual courier and synthetic
data, never live charges or live courier dispatch. Media storage is a supporting interface, not an additional actor.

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

### 2.2 Actors and external systems

Customer actors: ACT-001–002. Internal business actors: ACT-003–011. External system actors: ACT-012–014. A user
account can have multiple authorized roles; an external actor is an interface participant, not a staff account. Guest
protected order access requires verified order-specific authorization.

| ID | Actor | Interaction |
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

One account may hold several authorized staff roles. The actor model identifies participants; the
[Authorization specification](authorization.md) defines actual action authority.

### 2.3 Context diagram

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

## 3. Actor Goals and Capabilities

### 3.1 Capability and use-case model

The 32 use case titles and FR links are retained. Direct priority mix is derived from the approved SRS. Mixed cases
require only the mandatory branch for MVP; S/C branches retain their priority. The FR-055 cross-cutting notification
note is preserved separately; FR-094 policy management under UC-029 is mandatory independently of optional CMS.

| UC ID | Name | Requirements | Direct priority mix |
| --- | --- | --- | --- |
| UC-001 | Register and verify account | FR-001, 003 | M |
| UC-002 | Authenticate customer | FR-002, 004, 008 | M |
| UC-003 | Manage profile and addresses | FR-005, 006 | M/S |
| UC-004 | Browse and discover products | FR-009–014 | M |
| UC-005 | View product and select variant | FR-015 | M |
| UC-006 | Manage shopping cart | FR-017–022 | M |
| UC-007 | Complete checkout and place order | FR-007, 023–030 | M/S |
| UC-008 | Complete online payment | FR-032–037 | M |
| UC-009 | Place Cash on Delivery order | FR-031, 043 | M |
| UC-010 | Access order history and tracking | FR-040, 041, 047, 053 | M |
| UC-011 | Cancel eligible order | FR-046, 078 | M |
| UC-012 | Request return or exchange | FR-056–058, 064 | M |
| UC-013 | Manage wishlist | FR-016 | C |
| UC-014 | Submit verified product review | FR-100 | C |
| UC-015 | View business policies | FR-094 | M |
| UC-016 | Authenticate staff | FR-082, 085 | M |
| UC-017 | Manage products and variants | FR-065, 068–073 | M |
| UC-018 | Manage categories and collections | FR-066, 067 | M |
| UC-019 | Receive inventory | FR-074, 075, 080 | M |
| UC-020 | Adjust and monitor inventory | FR-076, 077, 080, 081 | M/S |
| UC-021 | Review and confirm orders | FR-042–044 | M |
| UC-022 | Process and pack orders | FR-045, 048 | M |
| UC-023 | Dispatch and manage shipments | FR-049–052, 054, 079 | M |
| UC-024 | Reconcile payment and COD settlement | FR-033–035, 038 | M |
| UC-025 | Review return and exchange requests | FR-059, 064 | M |
| UC-026 | Inspect returns and manage replacement | FR-060–062 | M |
| UC-027 | Process refund | FR-039, 063 | M |
| UC-028 | Manage customers and support | FR-086, 087 | M/S |
| UC-029 | Manage promotions and content | FR-090–094 | M/S |
| UC-030 | View business reports | FR-095–098 | S/C |
| UC-031 | Manage staff, roles and settings | FR-083–085, 089 | M |
| UC-032 | Monitor audit history | FR-088, 099 | M |

### 3.2 Actor associations and use-case relationships

Associations below group related use cases for readability; they do not create permission grants. Verified guest order
access is resource-specific; account profile/history and optional registered features require the
corresponding account eligibility.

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

Primary responsibility groupings are illustrative, not an exhaustive authorization matrix. For example, UC-031
configuration and role assignment are restricted operations; ownership approval and separate privileges still apply.
Business Owner oversight is not blanket write access. The mandatory policy-content branch is
distinguished from optional marketing.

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

| Base | Relationship | Related behavior |
| --- | --- | --- |
| UC-007 — Place Order | Mandatory included behavior | Validate price, address and reserve stock |
| UC-008 — Online Payment | Conditional checkout branch | UC-007 |
| UC-009 — COD Order | Conditional checkout branch | UC-007 |
| UC-023 — Dispatch | Requires completed prerequisite | UC-022 |
| UC-026 — Inspect Return | Requires approved return | UC-025 |
| UC-027 — Refund | Conditional resolution | UC-011, UC-026 |

### 3.3 User stories and journeys

| Story ID | User story | Related use cases |
| --- | --- | --- |
| US-001 | As a shopper, I want to filter products by size and color so that I can find suitable apparel. | UC-004 |
| US-002 | As a shopper, I want accurate variant availability so that I avoid ordering unavailable items. | UC-005 |
| US-003 | As a guest, I want to purchase without registration so that checkout remains convenient. | UC-007 |
| US-004 | As a customer, I want transparent order totals so that I understand all charges before payment. | UC-007 |
| US-005 | As a customer, I want to pay online securely so that I can complete my purchase remotely. | UC-008 |
| US-006 | As a customer, I want COD so that I can pay upon delivery. | UC-009 |
| US-007 | As a customer, I want order tracking so that I know delivery progress. | UC-010 |
| US-008 | As a customer, I want to cancel eligible orders so that I can correct purchasing decisions. | UC-011 |
| US-009 | As a customer, I want to exchange an unsuitable size so that I receive a suitable garment. | UC-012 |
| US-010 | As a Catalog Manager, I want to manage product variants so that the catalog reflects fashion inventory. | UC-017 |
| US-011 | As an Inventory Manager, I want stock movements recorded so that inventory remains auditable. | UC-019, 020 |
| US-012 | As an Order Operator, I want to confirm and fulfill eligible orders so that purchases are dispatched correctly. | UC-021–023 |
| US-013 | As a Finance Operator, I want to reconcile COD collections so that outstanding payments remain identifiable. | UC-024 |
| US-014 | As a Finance Operator, I want refund limits enforced so that over-refunding cannot occur. | UC-027 |
| US-015 | As Customer Support, I want structured return requests so that complaints can be resolved consistently. | UC-025 |
| US-016 | As a Marketing Manager, I want configurable promotions so that seasonal campaigns can be managed. | UC-029 |
| US-017 | As a Business Owner, I want accurate sales reports so that I can assess performance. | UC-030 |
| US-018 | As a System Administrator, I want restricted staff permissions so that sensitive operations remain protected. | UC-031 |

| Journey stage | MVP | later |
| --- | --- | --- |
| Discover | Browse, search, filter | Wishlist, reviews |
| Evaluate | Product details, size guide, availability | Related products |
| Purchase | Cart, guest checkout, COD, online payment | Coupons, saved addresses |
| Receive | Confirmation, tracking, delivery | Enhanced delivery updates |
| After-sales | Cancel, return, exchange, refund | Extended support features |

The stories represent selected user goals. Product Backlog will own execution items. Optional capabilities follow the
SRS even when a journey includes them. FR-055 transactional notifications remain mandatory.

## 4. Logical Information Flows

### 4.1 Processes and logical data stores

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
After-sales, D9 Settings and Audit, D10 Communication. D9 supports administration and D10 supports communication;
these are not ten physical databases. Promotions and content are within catalog/configuration at this level.

### 4.2 System-level data flows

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
delivery. The diagram preserves major exchanges across the two views but is not a formally balanced exhaustive DFD;
detailed field-level balancing remains in design.

### 4.3 Order-placement decomposition

| Process | responsibility |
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
the existing order; changed-payload conflicts are rejected. This is logical decomposition, not an
algorithm or distributed transaction.

## 5. Conceptual Domain Model

### 5.1 Domain concepts and relationships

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

The conceptual register includes 25 relationships, including inverse customer/order perspectives. The relationship
diagrams preserve labels rather than strengthening unspecified minimum cardinalities. They are not physical ERDs.
Guest orders retain verified contact/address snapshots even without a registered customer link. A maximum of one
primary outbound shipment applies; return and replacement shipments are separately traceable. Exchange replacement
links to its source return item and order.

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
register are left for Database Design. The register, not the visual shorthand, governs cardinality wording.

### 5.2 Object responsibilities and ownership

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
calculation and schema details belong to Database Design. The domain ownership table is a derived logical grouping,
not a new data schema or permissions specification.

### 5.3 Capability-to-domain crosswalk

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

Derived crosswalk for navigation, not a one-to-one mapping or implementation dependency graph. P11 is cross-cutting
for relevant business events; P10 reads authorized facts and does not own them. Optional capabilities retain their S/C
release priority. FR-094 mandatory policy content management remains independent of optional CMS.

## 6. Cross-Domain Analysis

### 6.1 Lifecycle coordination

| Independent state domain | Logical meaning | Coordination guard / related decision |
| --- | --- | --- |
| Order State | Purchase and fulfillment lifecycle | Confirmed only with valid allocation and required payment/COD verification; terminal cancelled never reopens (SAD-001, 004, 008–011). |
| Payment State | Whether money has been successfully collected | Verified sufficient money is distinct from attempt result and settlement (SAD-001–003). |
| Payment Attempt State | Individual provider interaction | Unknown outcome reconciled; verified late or excess preserved (SAD-002–007). |
| Reservation State | Whether inventory remains allocated | Reserve during placement; consume at handover or safely release once (SAD-004, 009–010). |
| Shipment State | Physical movement of merchandise | outbound, return inbound and exchange outbound distinct; stale events cannot regress state. |
| Return Request State | Post-purchase request lifecycle | Eligibility, actual receipt, inspection and resolution; closure only after obligations resolved (SAD-012–014). |
| Refund State | Financial reimbursement lifecycle | Approval/commitment and verified execution distinct; unresolved obligations retained (SAD-015–017). |
| Settlement State | Merchant receipt and reconciliation of funds | Cannot infer settlement from delivery (SAD-023). |

An order may be delivered or closed while settlement remains outstanding or an eligible after-sales case is active.
Order closure is terminal for normal fulfillment, not a prohibition on independent after-sales. Online initiation
expiry is not a safe stock-release deadline. Confirmed allocations persist until eligible cancellation or physical
handover. Return inspection and exchange are supporting lifecycle concepts; no new stored state enumeration is
introduced here. Workflows owns explicit transitions, event ordering, state diagrams and guards, including missing
payment/refund/settlement paths. The simulator is illustrative, not execution evidence.

### 6.2 Business constraints and access

[Business Rules](../01-product/business-rules.md) defines BR-001–045, INV-001–030 and the effective policy values. Its
eligibility tables cover publication, checkout, confirmation, cancellation and returns. Key cross-domain obligations
are atomic stock reservation, immutable purchase facts, accountable payment outcomes, inspection before restock
and bounded refund commitments.

Protected operations apply current identity/session state, resource/action authority, ownership, business-state guards
and required MFA. [Authorization](authorization.md) defines AUTH-001–010, the role matrix and pending grants. A
business role or diagram association identifies participation; the action matrix determines actual access.

### 6.3 Exceptions and recovery

All 25 analysis exception rows are preserved; added UC and verification links are derived navigation anchors, not new
test cases. EX-007 is distinct from UC-007-specific EX-007-01. A dash indicates verification still to elaborate; the
SRS/test plan owns the eventual evidence.

| Exception ID | scenario | required behavior | UC link (derived) | Verification anchor (derived) |
| --- | --- | --- | --- | --- |
| EX-001 | Two customers order the last SKU simultaneously | Exactly one successful reservation | UC-007,019,020 | SA-TC-001 |
| EX-002 | Customer submits checkout multiple times | Return existing order without duplication | UC-007 | SA-TC-002/003 |
| EX-003 | Price changes while customer is checking out | Require confirmation of updated price | UC-007 | AC-004–007 (checkout scope) |
| EX-004 | Product becomes unpublished during checkout | Prevent new purchase | UC-007,017 | UC-007 verification |
| EX-005 | Customer closes browser during payment | Recover payment status independently | UC-008,024 | SA-TC-004 |
| EX-006 | Payment notification arrives repeatedly | Process transaction once | UC-008,024 | AC-010 (deduplication; distinct from SA-TC-005 excess) |
| EX-007 | Provider success arrives after reservation expiry | Safe recovery or refund resolution | UC-008,024,021 | SA-TC-006 (related unknown-outcome guard) |
| EX-008 | Customer pays successfully through two attempts | Record both payments and resolve excess | UC-008,024,027 | SA-TC-005 |
| EX-009 | Provider reports incorrect payment amount | Flag financial discrepancy | UC-008,024 | SRS payment acceptance |
| EX-010 | Staff cancels order while another staff dispatches it | Only one compatible transition succeeds | UC-011,022,023 | SA-TC-008 |
| EX-011 | Inventory adjustment would reduce reserved stock | Reject inconsistent adjustment | UC-020 | Inventory invariant tests |
| EX-012 | Courier creation succeeds but response times out | Reconcile without duplicate consignment | UC-023 | Courier reconciliation tests |
| EX-013 | Courier sends an older tracking event | Preserve event without regressing current state | UC-023 | SA-TC-011 |
| EX-014 | Customer requests overlapping item returns | Enforce remaining eligible quantity | UC-012,025 | Return eligibility tests |
| EX-015 | Returned merchandise is damaged | Do not increase sellable inventory | UC-026 | SA-TC-016 |
| EX-016 | Replacement variant becomes unavailable | Prevent exchange confirmation without allocation | UC-026 | Exchange allocation tests |
| EX-017 | Two refund requests exceed remaining balance | Reject excess refund commitment | UC-027 | SA-TC-013 |
| EX-018 | Refund succeeds but provider response is lost | Reconcile before submitting another refund | UC-027 | Refund reconciliation tests |
| EX-019 | Staff permission revoked during active session | Deny subsequent unauthorized operations | UC-016,031 | SA-TC-018 |
| EX-020 | Customer guesses another order's identifier | Prevent unauthorized resource access | UC-010,012 | AC-018/019 |
| EX-021 | Guest cart merging operation is repeated | Do not duplicate previously merged quantities | UC-006 | SA-TC-014 |
| EX-022 | Notification provider unavailable | Preserve completed business operation and retry notification | UC-007–012,021–027 | SA-TC-017 |
| EX-023 | Product price updated after order delivery | Preserve historical order and financial data | UC-010,017,030 | INV-016 verification |
| EX-024 | Backup or service failure interrupts an operation | Recover without inconsistent committed records | Cross-cutting | Recovery / atomic rollback tests |
| EX-025 | Staff repeats a stock receiving operation | Prevent duplicate stock increase | UC-019 | SA-TC-010 |

Atomicity: related local business changes complete together or leave no partial committed effect. Idempotency:
repeating an identified operation does not multiply effects. Reconciliation: verify unknown external outcomes before
retry or reversal. Compensation: resolve externally completed operations through accountable corrective operations
when local undo is impossible. Auditability: preserve who, what, when and why. A local database rollback cannot undo
an external payment or courier operation. Technical patterns and transaction mechanics belong to Software Design,
Database Design and API Design. Notification failure does not undo a committed purchase. Detailed failure sequences
and state guards belong to Use Cases and Workflows.

## 7. Findings and Handoffs

### 7.1 Model consistency and coverage

The use-case register associates 99 functional requirements directly with actor goals. FR-055 notifications applies
across identity, purchasing, fulfillment and after-sales events. The [RTM](../02-requirements/traceability-matrix.md)
records associations for all 171 requirements. Review each applicable clause and its scenario; high-level association
alone does not establish complete verification.

Check actor references against this document, case IDs against Use Cases, state changes against Workflows, and actions
against Authorization. Balance the inputs and outputs between data-flow levels. Database design must reconcile the
conceptual relationships with effective integrity requirements.

### 7.2 Open analysis questions and design handoffs

| Area | Required resolution | Before |
| --- | --- | --- |
| Permissions and field scope | Resolve the pending grants listed in Authorization | Affected protected command |
| Financial residuals | Define deterministic per-unit allocation and cost residual treatment | Affected checkout/refund/reporting calculation |
| Delivery configuration | Select serviceability data and working-day calendar | Delivery configuration and checkout |
| External outcomes | Validate payment/courier evidence and reconciliation capability | Affected provider acceptance |
| Recovery and privacy | Define deletion, restoration and external reconciliation procedures | Affected operation or release |

The Risk and Decision Register will own ongoing dispositions. Software Design, Database Design, API Design and
Security Design will elaborate their technical contracts against the accepted behavioral model.

## References

- [Project Charter](../01-product/project-charter.md) — scope and objectives.
- [Business Requirements](../01-product/business-requirements.md) — business needs and process inventory.
- [Business Rules](../01-product/business-rules.md) — policies and invariants.
- [SRS](../02-requirements/srs.md) — requirements and release priorities.
- [Use Cases](use-cases.md), [Workflows](workflows.md), [Authorization](authorization.md) — detailed behavior and access.

## Appendix — Modeling Glossary

| Term | Meaning |
| --- | --- |
| Actor | Person or external system participating in a system goal |
| Process | Logical transformation of information |
| Data store | Logical collection of business information |
| Domain | Group of related business concepts and responsibilities |
| Lifecycle | Permitted progression of an independently recorded business subject |
