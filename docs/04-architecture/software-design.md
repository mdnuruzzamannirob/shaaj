# SHAAJ — Software Design Document

**SHAAJ-SDD-001 | Version 1.0 | Document 09 of 21**
**Status:** Approved · [approval register](../../README.md#section-approved-documentation-baseline).
**Date:** 10 December 2026
**Repository:** `docs/04-architecture/software-design.md`

The storefront, administration interface, API and worker share a modular-monolith architecture. This document assigns
responsibilities to those parts and describes how they coordinate transactions, background work and external
integrations.

## Contents

- [SHAAJ — Software Design Document](#shaaj--software-design-document)
  - [Contents](#contents)
  - [00. Document Control](#00-document-control)
    - [Baseline documents inspected](#baseline-documents-inspected)
  - [01. Architecture Context \& Design Drivers](#01-architecture-context--design-drivers)
    - [Amendment-to-design crosswalk](#amendment-to-design-crosswalk)
  - [02. Architecture Selection \& Technology Stack](#02-architecture-selection--technology-stack)
  - [03. High-Level Design](#03-high-level-design)
    - [System context](#system-context)
    - [Runtime and deployment boundaries](#runtime-and-deployment-boundaries)
  - [04. Frontend Architecture](#04-frontend-architecture)
    - [Frontend data flow](#frontend-data-flow)
  - [05. Backend Architecture](#05-backend-architecture)
    - [Backend layers](#backend-layers)
  - [06. Module Collaboration \& Critical Services](#06-module-collaboration--critical-services)
    - [Critical logical collaborations](#critical-logical-collaborations)
    - [Conceptual service contracts — original §5.14](#conceptual-service-contracts--original-514)
    - [Atomic checkout application sequence](#atomic-checkout-application-sequence)
    - [Checkout and external initiation](#checkout-and-external-initiation)
  - [07. Persistence \& Transaction Architecture](#07-persistence--transaction-architecture)
  - [08. API \& Authorization Architecture](#08-api--authorization-architecture)
  - [09. External Integration Design](#09-external-integration-design)
    - [Integration trust and recovery](#integration-trust-and-recovery)
  - [10. Reliability \& Asynchronous Processing](#10-reliability--asynchronous-processing)
    - [Outbox and leased worker](#outbox-and-leased-worker)
  - [11. Media, Search \& Caching](#11-media-search--caching)
  - [12. Infrastructure \& Deployment](#12-infrastructure--deployment)
    - [Delivery and recovery flow](#delivery-and-recovery-flow)
  - [13. Quality Attributes \& Operational Design](#13-quality-attributes--operational-design)
  - [14. Repository \& Engineering Structure](#14-repository--engineering-structure)
    - [Original frontend route sketch](#original-frontend-route-sketch)
    - [Original backend module sketch](#original-backend-module-sketch)
    - [Original complex order module sketch](#original-complex-order-module-sketch)
  - [15. Architecture Decisions \& Design Validation](#15-architecture-decisions--design-validation)
  - [16. Outstanding Decisions \& Change Governance](#16-outstanding-decisions--change-governance)
    - [Source risk and open-issue references](#source-risk-and-open-issue-references)
    - [Ownership boundaries and maintenance](#ownership-boundaries-and-maintenance)
  - [17. Approval](#17-approval)
  - [Appendix A — Original Phase 05 source index](#appendix-a--original-phase-05-source-index)
  - [Appendix B — Documentation validation and source limitations](#appendix-b--documentation-validation-and-source-limitations)

<a id="section-00-document-control"></a>

## 00. Document Control

| Item | Value |
| --- | --- |
| Owner | Project Owner / solo developer |
| Project | SHAAJ — Bangladesh-focused single-brand fashion commerce portfolio |
| Historical baseline | Phase 05, SHAAJ-SDD-001 v1.0, §§5.1–5.58 |
| Current requirements | SHAAJ-SRS-001 v1.1 |
| Revision | First standalone SDD, following owner-approved blueprint |
| Approval | Approved by project owner in conversation; see [approval register](../../README.md#section-approved-documentation-baseline) |

The approved business and software requirements are authoritative for scope and observable behavior. BRP defines
operative policies and invariants; WFS defines logical transitions; AUT defines grants, including explicit denial of
unresolved candidates. Phase 05 supplies selected technical direction, with subsequent Phase 06/07 refinements for UI
and release planning. Where design cannot yet satisfy a binding constraint, retain the constraint and record a gap
rather than changing it. Candidate architecture elaborations in this SDD do not constitute permission grants or final
implementation decisions. The source conversation is historical evidence. No fresh technology/provider research, package
compatibility test, deployment, or runtime verification is claimed.

### Baseline documents inspected

| Document | Current approved authority | Location relative to SDD |
| --- | --- | --- |
| SHAAJ-PC-001 v1.0 | Project scope, objectives, governance | `../01-product/project-charter.md` |
| SHAAJ-BRD-001 v1.0 | Business needs and operating model | `../01-product/business-requirements.md` |
| SHAAJ-BRP-001 v1.0 | Rules, policies, invariants | `../01-product/business-rules.md` |
| SHAAJ-SRS-001 v1.1 | Effective 171 requirements; 8 amendments | `../02-requirements/srs.md` |
| SHAAJ-SAD-001 v1.0 | Actors, conceptual domains, exceptions | `../03-system-analysis/system-analysis.md` |
| SHAAJ-UCS-001 v1.0 | 32 use case specifications | `../03-system-analysis/use-cases.md` |
| SHAAJ-WFS-001 v1.0 | Workflows and independent logical states | `../03-system-analysis/workflows.md` |
| SHAAJ-AUT-001 v1.0 | Authorization; unresolved candidate grants remain denied | `../03-system-analysis/authorization.md` |

Specialist documents 10–14 are planned companions: Database Design, API Design, Security Design, ADRs and Engineering
Standards. Their paths are prospective until created. The full requirements-to-test matrix belongs to Document 20;
operations guides and executable tests become evidence later. The approved SDD blueprint is review evidence, not a
second normative architecture document.

<a id="section-01-architecture-context-design-drivers"></a>

## 01. Architecture Context & Design Drivers

SHAAJ supports guest and account purchasing, SKU-level inventory, payments, delivery, after-sales and authorized
administrative operations for a simulated Bangladesh fashion retailer. The initial release is one warehouse, BDT,
mock/sandbox external effects and synthetic data. Manufacturing, marketplace sellers, physical POS, native mobile and
live commercial processing are outside initial scope. The 86 mandatory FRs plus applicable NFR/DR/EIR and release gates
define v1.0; 11 Should and 3 Could requirements remain later enhancements. The thin internal COD slice does not satisfy
the full MVP.

The following 14 design drivers are the original source register.

_Source: `SHAAJ.md`, physical lines 6015–6030._

| Driver ID | Design driver | Source |
| --------- | ------------------------------------------------ | ------------------- |
| DD-001 | Atomic order placement and stock reservation | FR-028, INV-030 |
| DD-002 | Prevention of inventory overselling | FR-077, INV-001–008 |
| DD-003 | Idempotent order, payment and refund operations | NFR-018 |
| DD-004 | Independent business lifecycles | SAD-001, SAD-002 |
| DD-005 | Financial accuracy and historical records | DR-005, DR-010 |
| DD-006 | Resource-scoped access control and staff MFA | FR-085, NFR-016 |
| DD-007 | External service failure recovery | NFR-019, NFR-020 |
| DD-008 | 100 concurrent simulated users | NFR-004 |
| DD-009 | Search engine visibility and mobile performance | NFR-001, NFR-049 |
| DD-010 | Maintainable module boundaries | NFR-034 |
| DD-011 | Solo developer and limited infrastructure budget | CN-001, CN-004 |
| DD-012 | Sandbox or mock integrations | BD-022 |
| DD-013 | Automated testing and deployment | NFR-035–039 |
| DD-014 | Recoverable business data | NFR-042–045 |

### Amendment-to-design crosswalk

| CR | Source target IDs (unchanged) | SDD design obligation | Deferred detail / proof |
| --- | --- | --- | --- |
| CR-001 | FR-033–037, FR-044 | Persist attempts and verified financial facts; distinct initiation deadline and unresolved hold; schedule reconciliation/escalation; do not blindly retry; recover eligible order only with safe stock or create refund obligation | Payment adapter, inbox dedupe, recovery commands: 10/11; SPIKE-004/005 |
| CR-002 | FR-043, FR-078 | Schedule unconfirmed COD expiry; lock order/current allocation for confirmation vs expiry; confirmed allocation unaffected | DB constraints and worker race tests |
| CR-003 | FR-045, FR-046 | Coordinate authorized packed exception, resolved courier booking and no physical handover; cancellation vs dispatch serialized; release once | AUT grant enforcement, WFS guards, 10/11 |
| CR-004 | FR-057, FR-060–063 | Claim eligible return quantity; record inspection; only then allocate valid same-product equal-value replacement; separate shipments and refund obligation if unavailable | After-sales transactional contracts, candidate grants, DB design |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | BIGINT integer minor units, half-up rounding, deterministic proportional allocation with stable remainder tie-break; immutable purchase net values; committed pending refund cap protected by transaction locks | Unit allocation residual policy, cost precision and JSON schema: 10/11; tests |
| CR-006 | FR-021, FR-022 | Idempotent guest cart merge, current eligibility/price/stock, cap quantity and notify; retain original carts on failure; no allocation | Transaction contract and guest principal binding: 10/11/12 |
| CR-007 | FR-084, FR-085 | Session audience, current permissions, resource scope, MFA and business guards; no self-escalation, distinct approver; deny candidate grants | AUT normative; 12 security design; SPIKE-006 |
| CR-008 | FR-095–097, DR-015 | Event-based recognition of delivery, collections, settlement and later returns; immutable original facts, business timezone, cost restoration only for sellable returns; reporting read-only | Exact report queries/event projections and 10/11; enhancement release |

BRP and WFS own exact operational timings and state guards; SDD owns how components cooperate to enforce them. Original
CR identifiers and direct target sets are unchanged. In particular a payment initiation cutoff is not a release
authorization; cancellation is terminal, closure is only fulfillment closure, and refund failures retain obligations.

<a id="section-02-architecture-selection-technology-stack"></a>

## 02. Architecture Selection & Technology Stack

ADR-001 selects a modular monolith with one Next.js web application and one NestJS backend codebase, running an API and
a worker process. PostgreSQL provides the common atomic transaction boundary. This fits a solo developer because
commerce consistency needs local transactions and explicit domain boundaries, not distributed transactions.
Microservices would introduce distributed failure/recovery, service discovery and separate deployment overhead.
Traditional unstructured monolith is simpler initially but risks weak boundaries. Revisit only with measured scaling or
independent deployment needs, via ADR.

_Source: `SHAAJ.md`, physical lines 6036–6046._

| Criteria | Traditional Monolith | Modular Monolith | Microservices |
| -------------------------- | -------------------- | ---------------------- | ------------------------- |
| Initial development | Easy | Moderate | Complex |
| Module boundaries | Often weak | Explicit | Strong service boundaries |
| Local transactions | Simple | Simple | Complex across services |
| Deployment | Simple | Relatively simple | Complex |
| Operational cost | Low | Low–moderate | Usually higher |
| Independent scaling | Limited | Limited | Strong |
| Solo developer suitability | High | High | Low for current scope |
| Long-term maintainability | Design-dependent | Strong with discipline | Design-dependent |
| SHAAJ suitability | Acceptable | Best fit | Not justified initially |

_Source: `SHAAJ.md`, physical lines 6114–6150._

| Layer | Selected technology |
| ------------------------ | ------------------------------------------ |
| Programming language | TypeScript |
| Runtime | Node.js 24 LTS |
| Frontend framework | Next.js — App Router |
| UI library | React |
| Styling | Tailwind CSS |
| UI components | shadcn/ui |
| Form management | React Hook Form |
| Frontend validation | Zod |
| Client-side server state | TanStack Query, where needed |
| Backend framework | NestJS |
| Backend validation | DTOs, class-validator |
| API architecture | REST |
| API documentation | OpenAPI / Swagger |
| Primary database | PostgreSQL 18 |
| ORM | Prisma |
| Authentication | Server-side opaque sessions |
| Password hashing | Argon2id |
| Staff MFA | TOTP |
| Background processing | PostgreSQL-backed durable jobs |
| Product search | PostgreSQL search and trigram indexes |
| Object storage | S3-compatible storage |
| Payment | Mock provider + SSLCOMMERZ sandbox adapter |
| Courier | Pathao sandbox, with mock provider and authorized manual fallback |
| Local email testing | Mailpit |
| Unit testing | Vitest |
| API integration testing | Vitest + Supertest |
| Browser E2E testing | Playwright |
| Load testing | k6 |
| Accessibility testing | axe-core + manual verification |
| Logging | Pino |
| Package management | pnpm workspaces |
| Version control | Git + GitHub |
| Containerization | Docker + Docker Compose |
| Reverse proxy | Nginx |
| CI/CD | GitHub Actions |

_Source: `SHAAJ.md`, physical lines 6160–6169._

| Technology | Selection rationale |
| --------------------- | ------------------------------------------------------------------------- |
| TypeScript | Same language and type safety across frontend and backend |
| Next.js | SEO-friendly fashion storefront, rendering flexibility |
| NestJS | Explicit modular organization, dependency injection, authorization guards |
| PostgreSQL | Transactions, relational integrity, constraints, row-level locking |
| Prisma | Typed data access, migration workflow and development productivity |
| Docker | Consistent local, test and deployment environments |
| PostgreSQL jobs | Avoid dedicated message broker overhead in the initial release |
| S3-compatible storage | Separate product media and private evidence from the application filesystem |

_Source: `SHAAJ.md`, physical lines 6179–6186._

| Selected | Alternatives | Decision rationale |
| --------------- | --------------------------- | -------------------------------------------------------- |
| Next.js | Vite + React SPA | Public catalog SEO and rendering support |
| NestJS | Express, Fastify standalone | Structured backend organization |
| PostgreSQL | MySQL, MongoDB | Relational commerce model and transaction requirements |
| Prisma | Drizzle, TypeORM, raw SQL | Developer productivity, with controlled SQL escape hatch |
| Server sessions | JWT access/refresh tokens | Immediate revocation and browser-focused security |
| PostgreSQL jobs | Redis + BullMQ, RabbitMQ | Lower initial operational complexity |

The choices in the source technology table are selected baselines, not an independently verified latest-version
recommendation. Node.js 24 LTS and PostgreSQL 18 are target major versions. SPIKE-001 must establish a compatible set of
Next.js, NestJS, Prisma, pnpm and supporting libraries, record exact versions and lockfile, and run the initial
build/tests. No silent substitutions. Sharp is the source image-processing choice; Mailpit is local email testing, not a
commercial notification service. Provider alternatives are candidates, not contracts. Prisma handles typed access and
migrations; custom SQL is explicitly permitted where PostgreSQL constraints/locking require it.

_Source: `SHAAJ.md`, physical lines 6194–6203._

| Technology | Reason |
| ------------- | ---------------------------------------------------------------- |
| Kubernetes | Unnecessary orchestration at the current deployment scale |
| Kafka | No large-scale event streaming requirement |
| Elasticsearch | PostgreSQL is sufficient as a starting point for the initial 2,000-product catalog |
| Redis | Unnecessary until a measured bottleneck is found |
| GraphQL | REST adequately expresses the current workflows |
| Microservices | Would increase transaction and infrastructure complexity |
| Terraform | Optional for the initial single-environment deployment |
| WebSockets | Order status refresh and transactional notifications suffice for MVP |

<a id="section-03-high-level-design"></a>

## 03. High-Level Design

Only the reverse proxy is publicly exposed for HTTP/HTTPS. Browser requests reach the web app or same-origin API prefix
through Nginx. Next.js server rendering may call the API on the private network; it must propagate authorized request
context without exposing secrets. The API and worker share business modules and PostgreSQL; neither is a separate
microservice. Database and worker have no public listener. S3-compatible media storage and encrypted backups may be
off-host. The source assumes a single host initially; no redundancy or availability proof exists.

_Source: `SHAAJ.md`, physical lines 6215–6222._

| Container | Responsibility |
| -------------- | ---------------------------------------------------------------------------- |
| Web | Customer storefront and admin presentation |
| API | Authentication, authorization, validation, business logic and REST endpoints |
| Worker | Expiry, reconciliation, notifications and recoverable external operations |
| PostgreSQL | Authoritative transactional data and durable job storage |
| Object storage | Product images and private evidence files |
| Reverse proxy | TLS termination and request routing |

### System context

The diagrams below reconstruct the planned architecture from its written specifications.

```mermaid
flowchart LR
  Shopper[Guest or registered customer] --> SHAAJ[SHAAJ storefront and administration]
  Staff[Authorized staff] --> SHAAJ
  SHAAJ <-->|Sandbox or mock facts| Pay[Payment provider]
  SHAAJ <-->|Sandbox or mock/manual shipment facts| Courier[Courier interface]
  SHAAJ --> Notify[Notification interface]
  SHAAJ --> Media[Object storage]
```

### Runtime and deployment boundaries

```mermaid
flowchart LR
  Browser[Browser] -->|HTTPS| Proxy
  subgraph Host[Initial single host]
    Proxy[Nginx public ingress] --> Web[Next.js web]
    Proxy -->|/api/v1| API[NestJS API]
    Web -->|Internal API| API
    API --> DB[(PostgreSQL)]
    Worker[NestJS worker] --> DB
  end
  API --> Adapters[Provider adapters]
  Worker --> Adapters
  Adapters --> Pay[Mock or sandbox payment]
  Adapters --> Ship[Pathao sandbox or mock/manual courier]
  Adapters --> Mail[Notification provider]
  Adapters --> S3[(Object storage)]
  DB --> Backup[(Encrypted off-host backup)]
```

<a id="section-04-frontend-architecture"></a>

## 04. Frontend Architecture

One Next.js App Router application has storefront and admin layout contexts. Public catalog content is server-rendered
where suitable for SEO and performance; dynamic account, checkout and admin pages are protected and never use public
shared caches. Client forms validate for usability, but NestJS independently validates all input, prices, availability,
payment results and permissions. URL parameters own discovery filters, not a second global store. Typed clients are
generated from OpenAPI; local form/interaction state is separate from server state. Use TanStack Query when useful, not
mandatory for every request. No Redux requirement. FR-094 published policies are mandatory even if optional homepage CMS
is deferred. Document 15/16 own UI views, accessibility specifications and tokens; 56 logical views do not imply 56
routes.

_Source: `SHAAJ.md`, physical lines 6244–6255._

| Page | Rendering and data strategy |
| --------------------- | -------------------------------------------------------- |
| Homepage | Server-rendered, cacheable public content |
| Category / Collection | Server-rendered with URL-based filters |
| Product details | Server-rendered product information, fresh stock query |
| Search results | Server-rendered or interactive dynamic results |
| Cart | Interactive client components, server-authoritative cart |
| Checkout | Dynamic, no shared cache |
| Customer account | Authenticated dynamic rendering |
| Order tracking | Protected dynamic rendering |
| Admin portal | Authenticated interactive views |
| Policies | Cacheable public content |

_Source: `SHAAJ.md`, physical lines 6261–6270._

| State type | Management approach |
| ------------------------ | -------------------------------------------- |
| Server data | TanStack Query or server-rendered fetching |
| Product filters | URL search parameters |
| Form values | React Hook Form |
| Form validation | Zod, with independent backend validation |
| Modal, drawer, tabs | Local React state |
| Cart data | Server-side persistence, cached client query |
| Authentication | Secure cookie and server session |
| Theme and UI preferences | Local lightweight state |

### Frontend data flow

```mermaid
flowchart TD
  Store[Storefront layout] --> Fetch[Server fetch or typed client]
  Admin[Protected admin layout] --> Fetch
  Forms[React forms and local UI state] --> Fetch
  Filters[URL search parameters] --> Fetch
  Fetch --> API[NestJS authoritative API]
  API --> DB[(Authoritative state)]
```

<a id="section-05-backend-architecture"></a>

## 05. Backend Architecture

Pragmatic layers: presentation handles transport and DTO validation; application services coordinate commands,
authorization and transactions; domain policies validate eligibility and invariants independently of HTTP/ORM;
infrastructure implements persistence and adapter ports. Simple CRUD can remain small. Do not force generic
repositories, base classes or an event bus where unnecessary. Cross-module mutations use explicit exported application
services; no direct foreign-module writes or unguarded repository access. Reporting uses authorized read models and
cannot mutate business facts. Module names describe logical responsibilities, not process count or automatically
permitted actions.

_Source: `SHAAJ.md`, physical lines 6300–6310._

| Component | Responsibility |
| ------------------ | --------------------------------------------------- |
| OrdersController | Receive HTTP requests and return responses |
| PlaceOrderUseCase | Coordinate order placement |
| CancelOrderUseCase | Coordinate authorized cancellation |
| OrderPolicy | Validate state transitions and business rules |
| OrderCalculator | Calculate exact monetary totals |
| OrderRepository | Persist and retrieve order data |
| InventoryService | Allocate, release and consume stock |
| PaymentService | Create payment obligation and process payment facts |
| TransactionManager | Preserve atomic local business changes |

_Source: `SHAAJ.md`, physical lines 6316–6336._

| Module | Responsibilities | Principal dependencies |
| -------------- | ----------------------------------------------- | -------------------------------------------- |
| Identity | Registration, login, sessions, MFA | Notifications |
| Access Control | Roles, permissions, resource policies | Identity |
| Customers | Profiles, addresses, support notes | Identity |
| Catalog | Products, variants, attributes, collections | Media |
| Inventory | Stock balances, reservations, movements | Catalog |
| Cart | Cart items and merge behavior | Catalog, Inventory |
| Checkout | Price quote and atomic order placement | Cart, Catalog, Inventory, Orders, Promotions |
| Orders | Order lifecycle and historical records | Inventory, Governance |
| Payments | Attempts, verification, financial transactions | Orders, Provider adapters |
| Fulfillment | Shipment creation, handover and tracking | Orders, Inventory |
| After-sales | Return eligibility, inspection, exchanges | Orders, Inventory, Fulfillment |
| Finance | Refunds, reconciliation, settlements | Payments, Orders |
| Promotions | Campaigns, coupons and allocations | Catalog |
| Content | Banners, policy pages, merchandising content | Media |
| Reporting | Read-only operational and financial aggregation | Authorized read models |
| Notifications | Transactional communication | Email adapter |
| Media | Uploads, asset metadata and access rules | Object storage |
| Governance | Settings, audit records, privileged approval | Access Control |
| Jobs | Durable background operations | Exported application services |

_Source: `SHAAJ.md`, physical lines 6348–6359._

| Pattern | Application in SHAAJ |
| -------------------- | ---------------------------------------------------- |
| Dependency Injection | Application services and provider replacement |
| Repository | Complex domain persistence abstraction |
| Adapter | Payment, courier, email and object storage |
| Strategy | Payment method, pricing policy, fulfillment provider |
| State Machine | Order, shipment, refund and return transitions |
| Unit of Work | Atomic order/inventory operations |
| Transactional Outbox | Durable publication of committed business events |
| Idempotent Consumer | Safe repeated external event processing |
| Policy Object | Authorization and domain eligibility rules |
| DTO | HTTP request and response contracts |

The following module-contract elaboration is derived from the approved blueprint. Each row identifies a conceptual
capability and protective boundary, not a compile-ready signature, final import graph or permission assignment. Data
ownership follows the original responsibilities: each module controls its own business facts (e.g. Inventory balances
and movements, Orders purchase snapshots, Payments attempts and verified facts, Finance obligations and settlements).
Expose authorized queries and guarded commands, propagating transaction context when needed. Failure must not leave
orphan local facts; external failures must leave accountable recoverable facts. Scope follows associated FR priorities;
optional wishlist/reviews require an explicit owner before enhancement work.

| Module | Proposed SDD contract/ownership description | Related requirements/use cases | Boundary to protect |
| --- | --- | --- | --- |
| Identity | Credential and session lifecycle, MFA challenge and recovery; publish notification requests | FR-001–004, 008, 082; UC-001/002/016 | No implicit staff authority from authentication; separate audiences |
| Access Control | Resolve current permissions and resource policies; validate account/MFA/permission | FR-084–085; AUTH-001–010 | Deny unapproved candidate actions; no universal admin |
| Customers | Customer profile/address and authorized support context | FR-005–006, 086–087; UC-003/028 | Scope PII; no historical order address rewrite |
| Catalog | Product/variant/category/collection lifecycle, publication and product attributes | FR-009–015, 065–073; UC-004/005/017/018 | Inventory owns stock; published != purchasable |
| Inventory | Stock balance, movement, reservation, receiving/disposition operations under transaction | FR-074–081; UC-019/020 | No direct cross-module balance edits, no negative available |
| Cart | Persist principal-scoped intended purchases; revalidation and idempotent merge | FR-017–022; UC-006 | No inventory reservation by cart operations |
| Checkout | Compose authoritative quote and atomic placement across domains | FR-023–030; UC-007 | Orchestration owner ambiguity (F-02); no external call under lock |
| Orders | Order history, snapshots, lifecycle state guards and eligible transitions | FR-040–048; UC-010/011/021/022 | Independent financial and shipment states; terminal cancellation |
| Payments | Payment attempts, verified transaction facts and provider reconciliation inputs | FR-031–037; UC-008/009/024 | No browser redirect as proof; verified late/excess funds retained |
| Fulfillment | Shipment booking, tracking, handover, failure and RTO coordination | FR-049–054; UC-023 | Booking != handover; replacement/return shipments have distinct effects |
| After-sales | Return eligibility, receipt/inspection coordination and replacement obligations | FR-056–064; UC-012/025/026 | No sellable restock without inspection; candidate grants denied |
| Finance | Refund commitments/results, settlements, financial reconciliation | FR-038–039, 063; UC-024/027 | No double refund; no inferred settlement from delivery |
| Promotions | Conditional discount eligibility and usage claims | FR-090–092; UC-029 | S scope only, unless explicitly applicable future release |
| Content | Mandatory policy content plus separately gated optional marketing content | FR-094 M, FR-093 S; UC-015/029 | Mandatory policy management remains available independently of CMS enhancements |
| Reporting | Authorized read-only event-based summaries/reports | FR-095–098; UC-030 | Enhancement scope; no mutation; event recognition per CR-008 |
| Notifications | Transactional messages and retryable communication | FR-055; cross-cutting UC links | Notification failure cannot undo committed purchase |
| Media | Validated upload, metadata and authorized delivery of public/private objects | FR-071, 058; UC-017/012/026 | No arbitrary private access; external media I/O outside DB transaction |
| Governance | Business settings, auditable operations, privileged approval workflow | FR-083–089, 099; UC-031/032 | No self-escalation; independent approval authority unresolved |
| Jobs | Durable scheduling, claim, lease, recovery and exported service invocation | NFR-018–020; WFS §14 | At-least-once; no arbitrary direct writes or broad role bypass |

### Backend layers

```mermaid
flowchart TD
  HTTP[Controllers and DTOs] --> App[Application use cases and transaction coordination]
  App --> Domain[Domain policies and invariants]
  App --> Ports[Repository and adapter ports]
  Infra[Infrastructure implementations] -. implements .-> Ports
  Infra --> DB[(PostgreSQL)]
  Infra --> Ext[External interfaces]
```

<a id="section-06-module-collaboration-critical-services"></a>

## 06. Module Collaboration & Critical Services

Checkout is responsible for quote and atomic placement in the source module register, but the source order-module
example places PlaceOrderUseCase in Orders. F-02 remains unresolved: recommend one coordinator in Checkout, using Orders
and Inventory exports; confirm during shared-transaction spike before freezing imports. Do not implement two
coordinators. The diagram describes conceptual interactions, not a validated dependency graph. Governance/Access Control
and financial/fulfillment collaborations must be reviewed for cycles; outbox events are not a substitute for synchronous
atomic changes.

### Critical logical collaborations

```mermaid
flowchart LR
  Checkout --> Cart
  Checkout --> Catalog
  Checkout --> Inventory
  Checkout --> Orders
  Checkout --> Promotions[Promotions if enabled]
  Payments --> Orders
  Fulfillment --> Orders
  Fulfillment --> Inventory
  AfterSales[After-sales] --> Orders
  AfterSales --> Inventory
  AfterSales --> Fulfillment
  Finance --> Payments
  Finance --> Orders
  Jobs --> Services[Exported application services]
  Orders --> Governance
  Governance --> Access[Access Control]
```

### Conceptual service contracts — original §5.14

```typescript
interface InventoryService {
  reserve(input: ReserveStockInput, tx: TransactionContext): Promise<void>;
  release(input: ReleaseStockInput, tx: TransactionContext): Promise<void>;
  consume(input: ConsumeStockInput, tx: TransactionContext): Promise<void>;
  receive(input: ReceiveStockInput, tx: TransactionContext): Promise<void>;
}

interface PaymentProvider {
  initiate(input: PaymentInitiation): Promise<PaymentSession>;
  verify(reference: string): Promise<VerifiedPayment>;
  query(reference: string): Promise<PaymentResult>;
  refund(input: RefundInstruction): Promise<RefundResult>;
  queryRefund(reference: string): Promise<RefundResult>;
}

interface CourierProvider {
  createShipment(input: ShipmentInstruction): Promise<ShipmentResult>;
  queryShipment(reference: string): Promise<ShipmentResult>;
  cancelShipment(reference: string): Promise<CancellationResult>;
}
```

These contracts are source-level sketches, not compilable interfaces. The transaction context must be shared for
reserve/release/consume/receive and associated writes. Provider capability declarations, request/result DTOs and unique
operation references are defined in Documents 10–12. An unavailable provider capability must route to authorized
reconciliation rather than pretending success. Worker jobs invoke exported services under explicit operational
authorization, not broad staff impersonation.

### Atomic checkout application sequence

1. Establish authorized customer or guest cart context (not a verified post-purchase order session); validate input and
   request identity.
2. Start local transaction; claim idempotency identity, compare request hash, return previously committed equivalent
   outcome or reject conflicting payload.
3. Protect cart/version and authoritative prices; revalidate product publication, variant eligibility,
   address/serviceability, totals and customer-confirmed quote. If changed, require reconfirmation; quote is not stock
   allocation.
4. Reserve every SKU in deterministic order using conditional writes. On insufficient stock or any validation failure,
   roll back all local effects. Claim coupon eligibility/usage only if enabled.
5. Persist order and immutable item/address/price/cost snapshots, reservation and movement facts, payment obligation,
   initial history, outbox and necessary durable scheduling records. Save committed idempotent result and mark cart
   converted.
6. Commit before external initiation. Return order reference and next action. Gateway failure after commit is
   recoverable, not rollback of the accepted order.

Exact quote identity/expiry and single scheduling ownership remain F-08/F-14. Shared transaction propagation and retry
behavior must be verified, not assumed.

### Checkout and external initiation

```mermaid
sequenceDiagram
  participant C as Customer
  participant A as Checkout application
  participant D as PostgreSQL
  participant P as Payment adapter
  C->>A: Confirm checkout and key
  A->>D: Begin and claim operation
  A->>D: Revalidate and reserve all SKUs
  alt Invalid or insufficient stock
    A->>D: Roll back
    A-->>C: Correct or reconfirm
  else Eligible
    A->>D: Persist snapshots, obligation, outbox, result
    A->>D: Commit
    A-->>C: Order reference and next action
    A->>P: Initiate outside transaction if applicable
    P-->>A: Result or unknown outcome
  end
```

Fulfillment confirms eligible order before packing; physical handover consumes stock atomically, not booking.
Cancellation checks authorization, payment and booking resolution before release; packed exception only with manager
approval and no handover. After-sales checks remaining eligible quantity, actual receipt and recorded inspection;
reserve eligible replacement only after successful inspection; Finance owns refund commitment and settlement
reconciliation. For all command-specific state sequences see WFS and UCS. No state shortcut may bypass these guards.

<a id="section-07-persistence-transaction-architecture"></a>

## 07. Persistence & Transaction Architecture

PostgreSQL is authoritative for financial and stock state. Use UUIDs and unique business identifiers, exact BIGINT
integer BDT minor units, integer quantities, immutable purchase-time snapshots, absolute timestamps with Asia/Dhaka
reporting, and version-controlled migrations. Schema groups, keys, partial uniqueness, checks, indexes, physical
transaction contracts and precise cost residual handling belong to Document 10. Eight logical state domains must remain
independent; stored versus derived state and settlement representation are unresolved. Moving weighted-average inventory
cost remains ADR-025; no new rounding policy is inferred. Available = sellable on-hand minus reserved; concurrent
updates cannot violate INV-001–008.

_Source: `SHAAJ.md`, physical lines 6711–6722._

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

_Source: `SHAAJ.md`, physical lines 6803–6812._

| Operation | Selected mechanism |
| ---------------------------- | ---------------------------------------------- |
| Single-SKU reservation | Conditional atomic update |
| Multi-SKU checkout | Single transaction, consistent lock order |
| Order state transition | Order row lock and current-state guard |
| Concurrent refund approval | Lock original transaction/refund balance scope |
| Return quantity eligibility | Lock associated original order item |
| Coupon usage limit | Lock coupon eligibility/usage scope |
| Inventory cost recalculation | Stock balance row lock |
| Background job claim | Row lock with `SKIP LOCKED` |

Use READ COMMITTED with guarded writes and row locks. Conditional update succeeds only if sufficient stock remains;
affected row count establishes reservation result. Multi-SKU operations use deterministic SKU order and all-or-nothing
rollback. Consider SERIALIZABLE and bounded retry where predicates cannot be safely protected by explicit locks. Exact
global lock ordering across order, stock, returns and finance, retry limit and deadlock handling remain open in Document
10. A participant must never fall back to a separate ORM client or transaction. Keep transactions short; no external I/O
within a lock-held transaction. Refund commitment and coupon scope must be serialized, as must confirm/expire and
cancel/dispatch. Retry preserves operation identity; external unknown outcome requires reconciliation.

<a id="section-08-api-authorization-architecture"></a>

## 08. API & Authorization Architecture

_Source: `SHAAJ.md`, physical lines 6904–6918._

| Attribute | Decision |
| ------------------- | ------------------------------------------------- |
| Protocol | HTTPS |
| Format | JSON |
| Authentication | Secure session cookie |
| API style | Resource-oriented REST |
| Versioning | URI-based version |
| Documentation | OpenAPI |
| Public pagination | Cursor-based, default 24 items |
| Admin pagination | Cursor-based or bounded offset where suitable |
| Error format | Consistent structured problem responses |
| Request correlation | Request ID |
| Monetary amounts | Decimal strings in minor units |
| Dates | ISO 8601 |
| Mutating operations | Server-side validation and applicable idempotency |

The API exposes explicit business commands with state guards, not generic arbitrary status updates. JSON money values
are decimal strings representing integer minor units. Backend validation and consistent structured errors are
authoritative; same key with different request payload yields 409. Detailed routes, request/response DTOs, errors,
OpenAPI and generated clients belong to Document 11. Mandatory policy management requires explicit API coverage
independent of optional marketing CMS.

Server-side opaque sessions, Argon2id, TOTP MFA for staff, secure HttpOnly SameSite=Lax cookies and CSRF protections
follow the source and approved AUT. Staff/customer audiences and guest order-specific verified access are distinct.
Authentication does not establish permission. Evaluate current account status, required MFA, action permission, resource
ownership/scope and business state. Apply transactional guards again at the authoritative write boundary. Sensitive role
assignment requires independent owner-authorized approval; no self-escalation or universal admin. All 19 candidate
actions in AUT remain unapproved, and permission decompositions do not silently create new grants. See AUT and Document
12 for exact security and permission contracts.

| Layer | Check |
| --------------- | -------------------------------------------------- |
| Authentication | Valid identity/session |
| Account status | Active user |
| Staff MFA | Required authentication assurance |
| Permission | Specific allowed action |
| Resource policy | Ownership and permitted data scope |
| Business policy | Current state and eligibility |
| Persistence | Transactional consistency and database constraints |

<a id="section-09-external-integration-design"></a>

## 09. External Integration Design

_Source: `SHAAJ.md`, physical lines 7353–7357._

| Provider | Purpose |
| ------------------------- | ------------------------------------------ |
| MockPaymentProvider | Local development, CI and fault simulation |
| SSLCommerzSandboxProvider | External integration demonstration |
| Live payment provider | Disabled and outside portfolio release |

_Source: `SHAAJ.md`, physical lines 7383–7387._

| Adapter | Purpose |
| --------------------- | --------------------------------------------------------- |
| MockCourierProvider | Simulated booking, dispatch, tracking, failure and return |
| ManualCourierProvider | Authorized staff enters external consignment details |
| LiveCourierProvider | Deferred until actual provider API access is available |

MockPaymentProvider is the deterministic primary development and CI adapter. SSLCOMMERZ sandbox is the selected external
demonstration candidate, not a proven live provider. Browser redirects and unverified IPN are never proof. Verify unique
merchant/provider references, exact amount/currency, order association and trusted server-to-server outcome; deduplicate
and check current order/allocation. Preserve genuine late or excess payment even if normal fulfillment is prohibited. Do
not reopen terminal cancelled orders. Reconcile unknown results; safely recover eligible order with available stock or
record refund obligation. The approved 15-minute initiation, 5-minute reconciliation, 60-minute escalation and 24-hour
unconfirmed COD rules are in BRP/WFS. No timeout alone implies unpaid status.

Mock/manual courier supports simulated shipment, tracking, failure, return and accountable settlement; live courier
contracts are deferred. Unknown booking requires reconciliation before retry. Resolve any booking before packed
cancellation and establish no physical handover. Shipment delivered does not prove collection or settlement. Refund
approval locks original financial scope and commits obligation/job; execute externally after commit; verify completion
or retain unresolved obligation. Provider success with lost response must be queried or reconciled manually, never
blindly executed again. COD manual evidence is synthetic in demo. The adapter's actual cancellation, refund query,
idempotency and lookup capabilities require SPIKE-004 and later API design.

### Integration trust and recovery

```mermaid
flowchart TD
  Cmd[Authorized command] --> Local[Commit obligation and operation reference]
  Local --> Adapter[External adapter call outside transaction]
  Adapter --> Verify{Trusted result verified?}
  Verify -->|Yes| Facts[Record unique verified financial or shipment fact]
  Verify -->|No or unknown| Queue[Durable reconciliation]
  Queue --> Query[Query provider or authorized manual evidence]
  Query --> Verify
  Facts --> Guard{Current business guards pass?}
  Guard -->|Yes| Advance[Eligible business transition]
  Guard -->|No| Exception[Accountable exception or refund obligation]
```

<a id="section-10-reliability-asynchronous-processing"></a>

## 10. Reliability & Asynchronous Processing

_Source: `SHAAJ.md`, physical lines 6883–6892._

| Operation | Idempotency scope |
| ----------------- | --------------------------------------- |
| Checkout | Customer/guest principal + checkout key |
| Stock receiving | Receiving operation ID |
| Payment attempt | Unique merchant reference |
| Payment event | Provider + transaction/event identity |
| Shipment creation | Shipment operation reference |
| Refund execution | Refund operation reference |
| Cart merging | Source cart conversion identity |
| Notification | Business event + recipient + template |

Operation identity includes principal, operation, key and canonical request hash. Equivalent committed retries return
the original outcome; conflicting hash returns 409. Record identity and business outcome atomically. Canonicalization,
pending claim races, key retention and response contracts remain Document 10/11 decisions. External idempotency support
cannot be assumed. Reconciliation precedes any uncertain replay.

Transactional outbox records committed business facts with the local transaction. Dispatcher creates deduplicated jobs
and marks event dispatched within one local transaction. The source checkout algorithm also inserts required jobs
directly; resolve single scheduling ownership per job kind (F-14) while preserving mandatory expiry work. A unique
logical effect identity prevents duplicate scheduling. Worker claims eligible job in a short `FOR UPDATE SKIP LOCKED`
transaction, records lease token and expiry, releases lock, executes outside transaction, then guards completion by
current token. Expired leases are recoverable; stale completions cannot overwrite newer results. Delivery is at least
once; only verified idempotency and reconciliation prevent duplicate external effects. Retry limits, leases and dedupe
persistence require DB design and SPIKE-005. Unresolved external outcome differs from definitive retryable failure and
dead letter. A dead-letter job does not extinguish a financial obligation; authorized review must respect AUT.
Notification failure cannot invalidate a committed purchase.

_Source: `SHAAJ.md`, physical lines 7451–7464._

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

_Source: `SHAAJ.md`, physical lines 7468–7475._

| State | Meaning |
| --------------- | --------------------------------------------- |
| Pending | Waiting for scheduled execution |
| Running | Claimed with an execution lease |
| Succeeded | Processing completed |
| Retry Scheduled | Recoverable failure |
| Unresolved | External outcome requires reconciliation |
| Dead Letter | Retry limit reached; operator review required |

_Source: `SHAAJ.md`, physical lines 7485–7499._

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

### Outbox and leased worker

```mermaid
flowchart LR
  Command[Business command] --> Tx[Atomic facts and outbox]
  Tx --> Dispatcher[Outbox dispatcher]
  Dispatcher --> Queue[(Durable deduplicated jobs)]
  Queue --> Claim[Short claim transaction with lease token]
  Claim --> Work[Execute outside transaction]
  Work --> Result{Outcome}
  Result -->|Verified| Complete[Token-guarded completion]
  Result -->|Recoverable| Queue
  Result -->|Unknown| Reconcile[Reconciliation path]
  Reconcile --> Queue
  Result -->|Retry exhausted| Review[Authorized dead-letter review]
```

<a id="section-11-media-search-caching"></a>

## 11. Media, Search & Caching

Product media and private return evidence use S3-compatible storage, with metadata in PostgreSQL. Upload to private
staging, validate size/type/signature and decoded image, process via Sharp, publish only approved product assets;
private evidence needs per-resource authorization before short-lived signed access. Generated immutable keys avoid
unsafe overwrite. No uploaded SVG or executable formats. Object writes are not rolled back by DB; track unattached
objects and cleanup, attach only verified assets, define orphan/failure handling during SPIKE-007 and Documents 10–12.

_Source: `SHAAJ.md`, physical lines 7531–7542._

| Attribute | Proposed decision |
| --------------------------- | -------------------------------------------- |
| Supported product formats | JPEG, PNG, WebP |
| Maximum image size | 10 MB |
| Return evidence size | 5 MB per image |
| Object naming | Generated immutable object keys |
| File validation | File signature, decoded image, size and MIME |
| Image processing | Sharp |
| Image variants | Thumbnail, listing and product detail |
| Metadata | PostgreSQL |
| Private signed URL lifetime | 5 minutes |
| Unattached uploads | Periodic cleanup |

_Source: `SHAAJ.md`, physical lines 7550–7561._

| Search feature | Implementation |
| --------------------- | ----------------------------------- |
| Product name | Full-text or normalized text search |
| Product keywords | Indexed search document |
| Partial matches | `pg_trgm` |
| Typo tolerance | Trigram similarity |
| Category filter | Relational query |
| Size and color filter | Variant-level attribute query |
| Price filter | Eligible variant prices |
| Availability | Stock balance join |
| Sorting | Indexed deterministic ordering |
| Pagination | Cursor with stable ID tie-breaker |

_Source: `SHAAJ.md`, physical lines 7567–7577._

| Data | Strategy |
| -------------------------------- | ---------------------------------------------- |
| Homepage promotional content | Short-lived public cache |
| Product description | Cache with publication invalidation |
| Category and collection metadata | Cache with revalidation |
| Product images | Long-lived immutable URLs |
| Variant availability | Fresh database-backed query |
| Checkout price and stock | No shared cache |
| Customer profile | Private data; no shared cache |
| Admin dashboard | Fresh or explicitly time-bounded query results |
| Order and payment status | No shared cache |

Use normalized text/full-text and trigram search with deterministic cursor tie-break. Evaluate Bengali matching rather
than promising stemming. Variant attributes, eligible prices and stock joins must correctly reflect purchasable
variants. Public cache invalidation on publication change and fresh authoritative checkout checks are mandatory; never
share account, order, checkout or protected admin data. No Redis or search service without measured need.

<a id="section-12-infrastructure-deployment"></a>

## 12. Infrastructure & Deployment

_Source: `SHAAJ.md`, physical lines 7623–7629._

| Environment | Purpose |
| --------------------- | -------------------------------------------------- |
| Local | Development, Docker Compose, mock integrations |
| Test / CI | Ephemeral PostgreSQL, isolated deterministic tests |
| Staging | Production-like integration and acceptance tests |
| Portfolio Demo | Publicly accessible synthetic shopping experience |
| Commercial Production | Future, separate credentials and compliance |

_Source: `SHAAJ.md`, physical lines 7666–7674._

| Resource | Starting proposal |
| --------------------- | ---------------------------- |
| Application host | 2–4 vCPU |
| Memory | 8 GB RAM |
| Persistent SSD | 60–80 GB |
| Application processes | One web, one API, one worker |
| Database | PostgreSQL single instance |
| Media | Off-host object storage |
| Backup | Off-host encrypted storage |

Local Compose and test/CI are isolated with deterministic mocks; Mailpit captures email. Staging is production-like and
synthetic; portfolio demo cannot initiate real payments or live courier dispatch. Separate credentials and startup
validation enforce this. Commercial production is future and conditional on merchant/provider and legal review. Only
Nginx accepts public traffic, internal services use private networking. Proposed sizing is not confirmed capacity. One
host is a single point of failure; benchmark and resize if needed. Off-host storage/backups reduce loss but do not make
deployment HA.

Configuration categories from §5.44: runtime/environment and base URL, database URL, session/MFA secrets, provider
selection, object storage access, SMTP, sandbox credentials and live-transaction safety flag. Commit only `.env.example`
placeholders. `PAYMENT_PROVIDER=mock`, `COURIER_PROVIDER=mock`, `LIVE_TRANSACTIONS_ENABLED=false` are demo-safe baseline
settings. Security and engineering standards specify validation and secret handling. Do not log credentials.

CI/CD sequence: commit/PR → formatting/lint/type checks → unit/integration/API tests against real PostgreSQL →
dependency/secret/container security checks → immutable versioned Docker images → controlled staging migrations and
smoke checks → release approval and backup verification → demo deployment and health checks. Dedicated migration step;
no per-replica startup migration. Prefer backward-compatible expand/contract changes and migration-specific recovery;
application rollback is not automatic schema reversal. No pipeline or hosting is claimed deployed.

### Delivery and recovery flow

```mermaid
flowchart TD
  PR[Commit and review] --> CI[Static checks and tests]
  CI --> Scan[Security checks]
  Scan --> Images[Immutable images]
  Images --> Stage[Staging migration and smoke tests]
  Stage --> Gate{Release approval and backup verified?}
  Gate -->|No| Fix[Resolve defects]
  Gate -->|Yes| Demo[Deploy approved demo]
  Demo --> Health{Health and smoke checks}
  Health -->|Failure| Recovery[Controlled rollback or recovery]
  Health -->|Pass| Observe[Monitor and record evidence]
```

<a id="section-13-quality-attributes-operational-design"></a>

## 13. Quality Attributes & Operational Design

Quality targets are those in SRS §5, not measured results. Approved benchmark dataset: 2,000 products, 10,000 variants,
20,000 historical orders and 5,000 synthetic customers. Workload: 100 concurrent simulated users for 15 minutes after
warm-up (70% catalog reads, 20% carts, 10% checkout/order operations). Storefront LCP ≤2.5s on defined mobile profile;
catalog API p95 ≤500ms; internal checkout p95 ≤1s excluding provider latency; unexpected server errors <1%; monthly
availability target 99.5%. Optimize images, pagination, connection pooling, joins and profile queries before adding
infrastructure. WCAG 2.2 AA, keyboard and focus verification, responsive layouts, English UI with Bengali Unicode and
Asia/Dhaka semantics, public SEO and exclusion of private pages remain applicable. SRS owns precise target conditions.
Test plan establishes evidence and measurement profile.

_Source: `SHAAJ.md`, physical lines 7740–7753._

| Metric | Purpose |
| ------------------------------------- | ---------------------------- |
| API latency p50/p95/p99 | Performance monitoring |
| HTTP 5xx rate | Application health |
| Database connections | Resource saturation |
| Slow database queries | Query optimization |
| CPU and memory | Infrastructure health |
| Job backlog | Background processing health |
| Oldest pending job age | Queue delay |
| Unresolved payments | Financial risk visibility |
| Outstanding refunds | After-sales obligations |
| Reservation reconciliation mismatches | Inventory correctness |
| Backup age | Recovery readiness |
| Uptime | Availability measurement |

_Source: `SHAAJ.md`, physical lines 7757–7765._

| Attribute | Design target |
| ------------------------- | ------------------------------------- |
| Database backup frequency | Daily |
| Backup retention | 7 daily + 4 weekly copies |
| Backup storage | Encrypted, off-host |
| Object storage recovery | Versioning or recoverable copies |
| RPO | ≤ 24 hours |
| RTO | ≤ 4 hours |
| Restore verification | Before release and periodic rehearsal |

_Source: `SHAAJ.md`, physical lines 7779–7789._

| Test type | Tools | Scope |
| ----------------- | ------------------------------------------ | -------------------------------------------------- |
| Unit | Vitest | Pricing, refund math, eligibility, state guards |
| Integration | Vitest + real PostgreSQL | Transactions, constraints, concurrency |
| API | Supertest | Validation, permissions, response contracts |
| Provider contract | Mock and sandbox tests | Payment and courier adapters |
| End-to-end | Playwright | Customer purchase and admin fulfillment |
| Performance | k6 | SRS baseline workloads |
| Accessibility | axe-core + manual | Keyboard, focus, semantics, contrast |
| Security | Automated scanning and manual verification | Authentication, access control, injection, uploads |
| Recovery | Restore exercise | Backup integrity and reconciliation |

Use Pino structured redacted logs with request/operation correlation, business reference, duration, event and timestamp.
Never record passwords, session/recovery secrets, PIN or raw personal addresses. Monitor latency, errors, DB saturation,
queue backlog/age, unresolved payments, refunds, reservation inconsistencies, backup age and uptime. Alert thresholds
and operational procedures are unresolved until operations design. Backups are daily encrypted off-host with target
retention; restore with writes restricted, compatible application, reconciliation of stock/order/financial facts, and
verified external outcomes. Backup restore does not reverse provider transactions. RPO/RTO require rehearsal before
release. Real PostgreSQL tests are essential for constraints and concurrency; mock provider tests support deterministic
faults, sandbox contract tests confirm only supported behavior. No release with unresolved applicable high-risk gates.

<a id="section-14-repository-engineering-structure"></a>

## 14. Repository & Engineering Structure

The target structure is a pnpm workspace monorepo. pnpm manages workspace packages and the shared lockfile.
Turborepo coordinates package scripts for builds, linting and tests through the root `turbo.json`. See
[ADR-023](adr/README.md#adr-023) for the decision and its verification criteria.

```text
shaaj/
  apps/web/                    # Next.js storefront and admin
  apps/api/                    # NestJS API and worker entrypoints; Prisma migrations
  packages/contracts/          # Generated API client / shared contracts
  packages/config/             # Shared lint/TypeScript config
  infra/{docker,nginx,scripts}/
  tests/{e2e,performance}/
  docs/
    01-product/
    02-requirements/
    03-system-analysis/
    04-architecture/
      software-design.md       # this target
      database-design.md       # Document 10
      api-design.md            # Document 11
      security-design.md       # Document 12
      adr/                     # Document 13
      engineering-standards.md # Document 14
    05-design/
    06-planning/
    07-quality/
    08-operations/
    09-guides/
    10-portfolio/
  .github/workflows/
  .env.example
  docker-compose.yml
  pnpm-workspace.yaml
  turbo.json                   # Planned workspace task configuration
  package.json
  pnpm-lock.yaml
  README.md
```

The agreed responsibility-based docs tree supersedes historical phase-folder proposals. Application/infra/test skeleton
remains. Original frontend and backend source sketches follow for navigation; they are not executable layouts or final
route/module placement. Governance is absent from the original physical module tree and Jobs is under infrastructure;
the 19 logical domains remain. F-04 requires resolution before imports are frozen. Checkout coordinator location remains
F-02. Simple modules do not need all four directories. pnpm workspace, Git/GitHub and generated contracts are source
selections; exact lint, branch, test and version conventions belong to Document 14.

### Original frontend route sketch

```text
apps/web/src/
├── app/
│   ├── (storefront)/
│   │   ├── page.tsx
│   │   ├── products/
│   │   ├── categories/
│   │   ├── collections/
│   │   ├── search/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── track-order/
│   ├── (auth)/
│   ├── account/
│   └── admin/
├── components/
│   ├── ui/
│   └── shared/
├── features/
│   ├── catalog/
│   ├── cart/
│   ├── checkout/
│   ├── account/
│   └── admin/
└── lib/
    ├── api/
    ├── auth/
    └── utils/
```

### Original backend module sketch

```text
apps/api/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed/
├── src/
│   ├── main.ts
│   ├── worker.ts
│   ├── app.module.ts
│   ├── modules/
│   │   ├── identity/
│   │   ├── access-control/
│   │   ├── customers/
│   │   ├── catalog/
│   │   ├── inventory/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── payments/
│   │   ├── finance/
│   │   ├── fulfillment/
│   │   ├── after-sales/
│   │   ├── promotions/
│   │   ├── content/
│   │   ├── reporting/
│   │   ├── media/
│   │   └── notifications/
│   ├── integrations/
│   │   ├── payment/
│   │   ├── courier/
│   │   ├── email/
│   │   └── storage/
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── jobs/
│   │   ├── outbox/
│   │   └── logging/
│   └── common/
│       ├── guards/
│       ├── filters/
│       ├── interceptors/
│       └── errors/
└── test/
```

### Original complex order module sketch

```text
modules/orders/
├── orders.module.ts
├── presentation/
│   ├── orders.controller.ts
│   └── dto/
├── application/
│   ├── place-order.use-case.ts
│   ├── cancel-order.use-case.ts
│   └── confirm-order.use-case.ts
├── domain/
│   ├── order.entity.ts
│   ├── order-state.policy.ts
│   ├── order-calculator.ts
│   └── order.repository.ts
├── infrastructure/
│   └── prisma-order.repository.ts
└── tests/
```

<a id="section-15-architecture-decisions-design-validation"></a>

## 15. Architecture Decisions & Design Validation

_Source: `SHAAJ.md`, physical lines 8016–8043._

| ADR ID | Decision |
| ------- | ------------------------------------------- |
| ADR-001 | Modular Monolith architecture |
| ADR-002 | TypeScript across frontend and backend |
| ADR-003 | Next.js App Router frontend |
| ADR-004 | NestJS backend |
| ADR-005 | PostgreSQL relational database |
| ADR-006 | Prisma ORM with explicit SQL where required |
| ADR-007 | Integer minor-unit monetary representation |
| ADR-008 | Atomic conditional stock reservation |
| ADR-009 | Explicit order and financial row locking |
| ADR-010 | REST API and OpenAPI documentation |
| ADR-011 | Server-side opaque sessions |
| ADR-012 | RBAC with resource-scoped authorization |
| ADR-013 | Staff TOTP-based MFA |
| ADR-014 | Provider adapter architecture |
| ADR-015 | Mock payment and SSLCOMMERZ sandbox |
| ADR-016 | Mock/manual courier integration |
| ADR-017 | Transactional Outbox |
| ADR-018 | PostgreSQL-backed durable background jobs |
| ADR-019 | Idempotent business operation processing |
| ADR-020 | S3-compatible media storage |
| ADR-021 | PostgreSQL-based product search |
| ADR-022 | Docker Compose initial deployment |
| ADR-023 | pnpm workspace monorepo |
| ADR-024 | GitHub Actions CI/CD |
| ADR-025 | Moving weighted-average inventory cost |
| ADR-026 | Off-host encrypted backups |

ADR register is a reference index; complete decision narratives (including context, alternatives, consequences, revisit
criteria and evidence) belong to Document 13. Source §5.52 contains only one full example (ADR-001). The following
source matrix is planned verification, not test execution.

_Source: `SHAAJ.md`, physical lines 7795–7810._

| Design capability | Verification scenario |
| ---------------------- | ------------------------------------------ |
| Atomic reservation | Two parallel orders for last available SKU |
| Multi-item transaction | One unavailable SKU causes full rollback |
| Idempotency | Concurrent identical checkout submissions |
| Order state locking | Cancellation and dispatch race |
| Refund consistency | Concurrent refund approvals exceed balance |
| Payment reconciliation | Gateway succeeds but response is lost |
| Durable jobs | Worker terminates after external operation |
| Audit integrity | Unauthorized attempt to edit history |
| Authorization | Customer accesses another order |
| Role revocation | Logged-in staff loses permission |
| Cart merging | Same guest cart merged twice |
| Return eligibility | Overlapping item-level requests |
| Historical data | Product edited after successful purchase |
| Backup recovery | Restore and compare business invariants |

_Source: `SHAAJ.md`, physical lines 8144–8157._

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

_Source: `SHAAJ.md`, physical lines 8116–8125._

| Spike ID | Experiment | Success condition |
| --------- | ------------------------------------------- | --------------------------------------------------------- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement |
| SPIKE-007 | Object storage | Validated public/private media workflow |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks |

| Gate | Evidence needed | Timing / dependencies |
| --- | --- | --- |
| Foundation compatibility | Node/Next/Nest/Prisma/PostgreSQL builds and runs together; lockfile, reproducible env | SPIKE-001, Iteration 01 (5h source estimate) |
| Inventory concurrency | Last available unit, one success; multi-SKU rollback; real PostgreSQL | SPIKE-002, Iteration 01 (6h) |
| Shared transaction | Cross-module transaction propagation and complete rollback | SPIKE-003, Iteration 01 (5h) |
| Deployment | Compose processes communicate, private network, health, env validation | SPIKE-008, Iteration 02 (5h) |
| Identity/security | Revocation, MFA, current role enforcement, separate audiences | SPIKE-006 (8h); before protected flow |
| Storage | Validated public/private flow and signed URL authorization | SPIKE-007 (5h); before media/evidence |
| Provider | Sandbox initiation, validation, query and supported refund capability; documented mock fallback | SPIKE-004 (8h); before online integration |
| Worker reliability | Kill/restart, stale lease fencing, duplicate delivery, unknown provider outcome | SPIKE-005 (8h); before reliable external side effects |

Phase 07 estimates above are planning assumptions; no spike executed. Initial foundation blockers are SPIKE-001–003,
followed by applicable integration/deployment/security/media/worker checks. The source high-risk traceability subset is
not the full RTM. Security control register SEC-001–018 remains in source §5.33 (Document 12); exact source references
in Appendix A. Full 171 requirement coverage and executable verification belong to Documents 20–21 and implementation.
Release v1.0 requires all mandatory requirements, applicable quality/data/interface gates and evidence; no narrowing
without change approval.

<a id="section-16-outstanding-decisions-change-governance"></a>

## 16. Outstanding Decisions & Change Governance

The 34 blueprint audit findings below remain tracked at their stated stage. A recommended disposition is not an approved
implementation choice; even when a source requirement is clear, the proof/design details remain open. High items block
affected implementation, not creation of the SDD. No proposed grant becomes active through approval of this document.
Risk and decision register (Document 19) becomes living owner; this snapshot records architecture review findings and
should be replaced with stable links when that register exists.

| ID | Severity | Finding | Evidence | Proposed disposition | Resolution stage |
| --- | --- | --- | --- | --- | --- |
| F-01 | High | Runtime/package compatibility unproven | 5.5, 5.54; 7.26 | Retain Node 24/PostgreSQL 18 as approved targets; pin only after build/test spike, capture versions and lockfile. | SPIKE-001; 14; kickoff |
| F-02 | High | Checkout versus Orders orchestration ownership | 5.11–5.14, 5.24, 5.51 | Checkout register owns atomic placement, but order module example locates PlaceOrderUseCase in Orders. Recommend one coordinator in Checkout invoking Orders and Inventory exports; treat location as proposed until confirmed, never two implementations. | 09/13; SPIKE-003 |
| F-03 | High | Circular logical dependencies possible | 5.12 | Governance depends on Access Control; Orders on Governance; Payments on Orders, Checkout on Orders and other domains. Design actual import graph and exported ports before wiring; use orchestrator/outbox where appropriate, not asynchronous replacement of atomic operations. | 09/14; affected module slices |
| F-04 | Medium | 19 logical modules but folder tree omits Governance and treats Jobs as infrastructure | 5.12, 5.51 | Preserve both logical modules. Propose explicit Governance module and separate job application interface/infrastructure implementation; reconcile tree rather than invent service deployment. | 09/14; repo kickoff |
| F-05 | High | Shared transaction propagation is conceptual | 5.14, 5.21–5.24 | Specify transaction-context lifetime and cross-module propagation. No repository may fall back to independent client for participating writes. Verify rollback and absence of orphan reservation/outbox records. | 10; SPIKE-003 |
| F-06 | High | Lock ordering incomplete across competing workflows | 5.22–5.23; WFS §§05,09,12 | Preserve sorted SKU IDs; define global aggregate lock order, guarded state writes, retry boundaries and deadlock handling in DB design. Test cancellation vs dispatch, confirm vs expiry, refund and return races. | 10; SPIKE-002/003 |
| F-07 | High | Guest checkout wording in pseudocode risks requiring post-purchase verification | 5.24; FR-007, FR-041; AUT | Use authorized guest cart/checkout context; order-scoped verified session applies to protected post-purchase access. Separate identities and ensure quote/idempotency scope do not leak orders. | 09/11/12 |
| F-08 | High | Quote persistence, stale cart/version and expiry contract incomplete | 5.24, 5.28 | Revalidate authoritative prices, publication, delivery and stock at placement. Define quote identity, principal binding, version and validity in 10/11; never treat quote as reservation. | 10/11; checkout slice |
| F-09 | High | Idempotency claim races and request canonicalization not fully specified | 5.25 | Define unique principal/operation/key, canonical hash, pending/conflict behavior, atomic result and safe retry; no invented retention TTL. Same key different payload returns 409. | 10/11; concurrency tests |
| F-10 | High | Payment initialization versus stock release boundary | 5.24, 5.34, 5.37; CR-001 | Provider call after commit; preserve unknown hold, 15-minute initiation cutoff, 5-minute reconciliation and 60-minute escalation per BRP. Never treat timeout as definitive failure. | 11/12; SPIKE-004/005 |
| F-11 | High | Sandbox selected but provider capabilities unverified | 5.34, 5.55; 7.52 | Mock is deterministic primary; verify initiation/validation/refund query and idempotency/cancellation support in sandbox spike. Unsupported/unknown outcomes require reconciliation. No real transactions. | SPIKE-004; 11 |
| F-12 | High | Courier booking timeout and handover evidence | 5.35; WFS §08 | Booking and physical handover differ; reconcile unknown booking before retry, cancel/resolve before packed cancellation. No duplicate dispatch or stock consumption. Live API deferred. | 10/11; fulfillment slice |
| F-13 | High | Refund obligation, execution and attempt representation incomplete | 5.36; WFS §12; CR-005 | Commit obligation and lock refundable balance; provider call outside transaction; unresolved/failed remain accountable. Define attempt representation and safe retry/query/manual evidence before execution. | 10/11; after-sales slice |
| F-14 | High | Outbox/job scheduling responsibility overlaps | 5.24, 5.37 | Source placement inserts required durable jobs while dispatcher creates jobs from outbox. Establish single logical dedupe identity and ownership for each scheduled effect. Do not drop required expiry scheduling. | 09/10; SPIKE-005 |
| F-15 | High | Worker lease token absent from principal-column sketch | 5.17 Schema J, 5.37 | Schema lists lease_until but algorithm requires lease token and guarded completion. Document 10 must specify fencing token, recovery, constraints and stale-worker tests. | 10; SPIKE-005 |
| F-16 | High | At-least-once delivery cannot imply exactly-once external effects | 5.37–5.38 | Document retry/dead-letter/unresolved distinction, idempotent consumer and provider query semantics. Operator recovery authority follows AUT, not queue access. | 09/10/12; SPIKE-005 |
| F-17 | High | Stored vs derived state and settlement representation open | 5.17, 4.22–4.27; WFS | Preserve eight logical domains. Decide aggregate ownership and storage/projection in DB design; no invented final settlement enum or single order-status source for all domains. | 10; finance slice |
| F-18 | High | Monetary representation vs per-unit and weighted-average residual precision | 5.15, 5.17; CR-005; ADR-025 | BIGINT minor units and decimal strings fixed; define deterministic per-unit residuals, cost rounding and reversal tests. Do not assume arithmetic float or unapproved accounting rule. | 10/11; finance tests |
| F-19 | High | Refund/return/stock constraints not executable schema | 5.17–5.18 | Principal columns/ERD and example SQL are design-only. Define exact keys, FK, CHECK, partial uniqueness, transaction guards, migrations and historical deletion policy. | 10; relevant slice |
| F-20 | High | Mandatory policy content can be lost with optional CMS | 5.17 Schema I, 5.27; FR-094 effective | Content owns mandatory published policy management; explicit API contract and permission checks independent of banner/campaign features. Do not add unapproved grant. | 09/11/12; policy slice |
| F-21 | High | 19 candidate grants remain unapproved | AUT §14; 5.32 | Deny candidates. Do not use service/worker accounts or endpoint access to bypass explicit decision. Resolve relevant action/field scope and independent approver before affected mandatory features. | 08 decision; 12/19 |
| F-22 | High | Session audience, CSRF and proxy routing interaction not verified | 5.30–5.33, 5.43 | Separate staff/customer/guest scopes; secure cookies, independent CSRF, revocation and current permissions. Specify forwarding/trusted proxy and origin behavior, cross-context tests. | 12; SPIKE-006 |
| F-23 | High | Public/private asset isolation and upload cleanup incomplete | 5.39 | Validated private staging, immutable generated keys, signed URL authorization and TTL per source. Define orphan cleanup, attach consistency, failure paths and private evidence retention. | 10/11/12; SPIKE-007 |
| F-24 | Medium | Search semantics and Bengali quality not proven | 5.40 | Use PostgreSQL normalized text/full-text/trigram candidate; test multilingual queries, variant filters, stable cursor, indexes. No guarantee of Bengali stemming. | 10/11; catalog slice |
| F-25 | High | Cache invalidation cannot substitute authoritative availability | 5.9–5.10, 5.41 | Specify publication invalidation and fresh stock/pricing checks; no shared cache for checkout, account or admin sensitive data. Verify unpublished content removal and no cross-principal cache leakage. | 09/11/12; catalog/checkout slices |
| F-26 | Medium | Optional wishlist and review ownership not explicit | 5.12, 5.17; FR-016/100 | Identify explicit module owner during optional-feature design; do not create mandatory modules or move these features into MVP. | 09/10/11; enhancement |
| F-27 | Medium | Frontend route tree not complete screen inventory | 5.51; Phase 06 | One web app with route groups; use approved logical views and states (56 not 56 routes) in UI spec. Typed API client generated from OpenAPI; avoid duplicated domain logic. | 11/15/16; UI slices |
| F-28 | High | Single-host availability and sizing unvalidated | 5.43–5.45; NFR-022 | Preserve 2–4 vCPU, 8 GB, 60–80 GB starting proposal, off-host assets/backups, private network. Benchmark/resize; no HA or achieved availability assertion. | 17/operations; SPIKE-008 |
| F-29 | High | Backup restore and external reconciliation need rehearsal | 5.48; 7.52 | Daily encrypted off-host copies, target RPO/RTO, writes restricted during restore, compatible app, reconcile payment/refund/inventory facts. Demonstrate restore before release. | 12/21/operations |
| F-30 | High | CI migration/rollback not yet implemented | 5.46, 7.51 | Dedicated migration step, immutable images, staging checks, approval, backup and schema-specific recovery; no startup migrations per replica or automatic schema rollback assumption. | 14/17/operations |
| F-31 | Medium | Performance and quality targets lack evidence | 5.42, 5.49–5.50; SRS §5 | Preserve dataset/workload, device and latency targets; use real PostgreSQL for locking tests; define measured conditions in 21. Do not count design or test spec as passing tests. | 21; performance/security/recovery testing |
| F-32 | Medium | Source traceability subset and ADR narratives incomplete | 5.52, 5.56 | 26 ADR rows but only one complete narrative shown; 12 high-risk design rows not full 171-requirement traceability. Preserve original IDs, expand in 13/20; do not claim completed coverage. | 13/20 |
| F-33 | Medium | Documentation layout conflicts with approved lean repo structure | 5.51, 7.54; current agreement | Keep apps/packages/infra/tests structure; replace old docs folder proposal with approved responsibility-based docs, ADR directory under 04-architecture. Existing docs status headers are historical; owner approvals govern. | 09/14; repo kickoff |
| F-34 | High | Retention and commercial obligations not fully resolved | 5.55; BRP; SRS | Demo retention and no-live-transaction restrictions remain. Separate provider secrets, commercial tax/consumer/privacy review and actual merchant readiness; no legal compliance claim. | 12/19/operations; before commercial launch |

### Source risk and open-issue references

_Source: `SHAAJ.md`, physical lines 8097–8110._

| Risk | Severity | Mitigation |
| ----------------------------------------------- | -------- | ------------------------------------------------------- |
| Overly ambitious MVP for a solo developer | High | Vertical-slice implementation and controlled milestones |
| ORM cannot express required constraints | Medium | Version-controlled SQL migrations |
| Inventory or refund race conditions | High | Conditional updates, locks and concurrency tests |
| Payment sandbox capabilities differ from design | High | Mock adapter and integration spike |
| Single-host outage | High | Off-host backups and tested recovery |
| Unknown provider outcome blocks inventory | Medium | Reconciliation queue and manual escalation |
| Stale catalog caches | Medium | Revalidation and authoritative checkout |
| Privileged account compromise | High | MFA, restricted permissions and audit |
| Durable worker duplicates external effects | High | Idempotency, leases and reconciliation |
| Public demo data corruption | Medium | Restricted access, synthetic resettable datasets |
| Infrastructure fails performance targets | Medium | Benchmark, optimize and resize |
| Framework version incompatibility | Medium | Compatibility spike and pinned dependencies |

_Source: `SHAAJ.md`, physical lines 8131–8140._

| Issue ID | Phase 05 outcome |
| ------------------------------------------- | ---------------------------------------------------------------- |
| OI-001 — Technology stack | Selected; compatibility verification pending |
| OI-002 — Payment provider | Mock and SSLCOMMERZ sandbox selected; API access/testing pending |
| OI-003 — Courier provider | Pathao sandbox selected; mock/manual fallback; live provider deferred |
| OI-008 — Data retention | Technical design proposed; commercial/legal retention unresolved |
| OI-009 — Performance testing infrastructure | Deferred to Phase 07–09 |
| OI-010 — Budget and timeline | Deferred to Phase 07 |
| OI-011 — Brand identity | Next phase |
| OI-012 — Commercial compliance | Required before real commercial launch |

The source eight open-issue rows above are historical Phase 05 outcomes. Brand identity and timeline were subsequently
planned in Phases 06–07; no actual performance/compatibility/provider/commercial evidence is implied. Legal retention
remains unresolved. Delivery zone and financial residual definitions remain in BRP/SRS gap registers. Maintain decision
status in Document 19. Changes affecting business behavior require CR, owner approval and SRS/BRP/WFS/UCS/AUT impact
analysis; design-only changes require ADR/design review. Coordinate physical schema, API contract, migration,
authorization and tests with changes; do not silently change baseline or grant scope. Routine renames do not require SDD
edits unless module boundaries or architectural decisions change.

### Ownership boundaries and maintenance

| Information | Authoritative destination |
| --- | --- |
| Business requirements and policies | BRD/BRP |
| Functional/non-functional/data/interface obligations | SRS v1.1 |
| Actors, use case narratives, logical workflows and transitions | SAD/UCS/WFS |
| Staff roles, grants, candidate decisions | AUT; candidate grants remain denied |
| Architecture, module ownership, orchestration and technical patterns | SDD |
| Column-level schema, constraints, indexes, physical transactions | Document 10; schema and migrations executable truth |
| Endpoint definitions, request/response/error contracts | Document 11; OpenAPI executable contract and generated clients |
| Threats, session/MFA details, control design and verification | Document 12; SEC-001–018 |
| Decision context, alternatives, consequences and revisit criteria | Document 13; ADR-001–026 |
| Coding/testing conventions, repository practices, CI implementation | Document 14 |
| UI views, flows, component/design token specifications | Documents 15–16 |
| Effort, sequence, backlog and risks/decisions | Documents 17–19; live issues |
| Full requirements-to-component-to-test links | Document 20 |
| Test strategy, test specs, executable evidence | Document 21 and subsequent test artifacts |
| Operational runbooks, actual deployment/recovery configuration | Later operations docs / infra files |

Change the SDD only when design responsibility, interface boundary, architecture constraints, reliability model or
approved technical direction changes. Routine implementation tasks and class renaming do not require architectural
document edits unless boundary or ADR changes. Use a formal change request for requirements/scope changes; ADR updates
for technical decisions; explicit owner authorization for grants. Maintain one decision register and avoid duplicating
complete tables in multiple normative docs.

<a id="section-17-approval"></a>

## 17. Approval

The Project Owner approved the original Phase 05 and this document's blueprint. Review accepts the consolidated
architecture, source-preserved registers, reconstructed diagrams and explicitly identified unresolved decisions; it does
not prove compatibility, security, performance, recovery, provider capability or implementation readiness for every
feature. No candidate permission or unresolved parameter is approved by implication.

| Review item | Status |
| --- | --- |
| Original Phase 05 architecture | Approved historical baseline |
| SDD blueprint | Approved |
| Standalone SDD | Approved |
| Technical feasibility and executable validation | Pending |
| Mermaid diagram rendering | Not tested |
| Commercial compliance | Unverified / future |

<a id="section-appendix-a-original-phase-05-source-index"></a>

## Appendix A — Original Phase 05 source index

Numbers in the destination column refer to SDD section numbers where applicable; specialist document numbers are
identified by the ownership table in §8. Original source sections remain historical.

| Source section | Title | Physical lines | Destination (SDD section and/or specialist doc) |
| --- | --- | --- | --- |
| 5.1 | Approved project baseline | 5955–5969 | 00 |
| 5.2 | System Design roadmap | 5970–6010 | 00 / Appendix A |
| 5.3 | Architectural design drivers | 6011–6033 | 01 |
| 5.4 | Architecture style evaluation | 6034–6059 | 02 |
| 5.5 | Technology stack selection | 6060–6189 | 02 |
| 5.6 | Technologies intentionally excluded | 6190–6208 | 02 |
| 5.7 | System architecture diagram | 6209–6212 | 03 |
| 5.8 | Application containers | 6213–6227 | 03 |
| 5.9 | Frontend architecture | 6228–6258 | 04 |
| 5.10 | Frontend state management | 6259–6275 | 04 |
| 5.11 | Backend layered architecture | 6276–6313 | 05 |
| 5.12 | Backend module responsibilities | 6314–6345 | 05–06 |
| 5.13 | Architectural design patterns | 6346–6362 | 05 |
| 5.14 | Critical application service design | 6363–6393 | 06 |
| 5.15 | Database architecture | 6394–6432 | 07 / 10 |
| 5.16 | Core Entity Relationship Diagram (ERD) | 6433–6436 | 10 |
| 5.17 | Database schema register | 6437–6590 | 10 |
| 5.18 | Database constraints and integrity | 6591–6675 | 10 |
| 5.19 | Indexing strategy | 6676–6698 | 10 |
| 5.20 | Database normalization strategy | 6699–6708 | 10 |
| 5.21 | Transaction boundary design | 6709–6725 | 07 / 10 |
| 5.22 | Concurrency-safe inventory reservation | 6726–6800 | 07 / 10 |
| 5.23 | Transaction isolation and locking | 6801–6817 | 07 / 10 |
| 5.24 | Order placement algorithm | 6818–6862 | 06–07 |
| 5.25 | Idempotency architecture | 6863–6899 | 10 / 10–11 (documents) |
| 5.26 | REST API conventions | 6900–6921 | 08 / 11 |
| 5.27 | API endpoint register | 6922–7089 | 11 |
| 5.28 | Checkout API contract | 7090–7167 | 11 |
| 5.29 | API error contract | 7168–7205 | 11 |
| 5.30 | Authentication strategy | 7206–7255 | 08 / 12 |
| 5.31 | Guest order access | 7256–7269 | 08 / 12 |
| 5.32 | Authorization implementation | 7270–7300 | 08 / AUT / 12 |
| 5.33 | Threat modeling — STRIDE | 7301–7338 | 12 |
| 5.34 | Payment provider selection | 7339–7378 | 09 |
| 5.35 | Courier integration | 7379–7392 | 09 |
| 5.36 | Refund architecture | 7393–7418 | 09 |
| 5.37 | Durable background job architecture | 7419–7482 | 10 |
| 5.38 | Domain event register | 7483–7504 | 10 |
| 5.39 | File and media storage | 7505–7545 | 11 / 10–12 (documents) |
| 5.40 | Product search architecture | 7546–7564 | 11 / 10 |
| 5.41 | Caching strategy | 7565–7580 | 11 |
| 5.42 | Performance budget | 7581–7610 | 13 |
| 5.43 | Deployment architecture | 7611–7620 | 12 |
| 5.44 | Environment strategy | 7621–7663 | 12 |
| 5.45 | Preliminary infrastructure sizing | 7664–7679 | 12 |
| 5.46 | CI/CD architecture | 7680–7719 | 12 / 14 |
| 5.47 | Logging and monitoring | 7720–7754 | 13 |
| 5.48 | Backup and disaster recovery | 7755–7774 | 13 / operations |
| 5.49 | Testing strategy | 7775–7792 | 13 / 21 |
| 5.50 | Critical design verification matrix | 7793–7815 | 15 / 21 |
| 5.51 | Monorepo structure | 7816–8011 | 14 / 14 (document) |
| 5.52 | ADR register | 8012–8094 | 15 / 13 (document) |
| 5.53 | Technical risk register | 8095–8111 | 16 / 19 |
| 5.54 | Technical spikes before implementation | 8112–8128 | 15 / 17 |
| 5.55 | Open issues status | 8129–8141 | 16 / 19 |
| 5.56 | Requirements-to-design traceability | 8142–8162 | 15 / 20 |
| 5.57 | Phase 05 summary | 8163–8212 | 00 / 15 |
| 5.58 | Final technical specification | 8213–8286 | 02 / 15–17 |

<a id="section-appendix-b-documentation-validation-and-source-limitations"></a>

## Appendix B — Documentation validation and source limitations

The source tables in this document were preserved from the approved blueprint, with source ranges referencing the
original conversation. Mixed Bangla/English rationale cells were translated into English without changing selections.
The actual source includes 10 rendering-strategy and 8 frontend-state rows (the blueprint outline understated them as 9
and 7); all actual rows are retained. Reconstructed Mermaid views represent the textual design, not recovered original
images. Module responsibility elaboration, gap dispositions and diagram arrows are analysis-derived; no unapproved
implementation decision is made operative. Runtime tests, package/provider validation, legal review and actual diagram
rendering remain pending. Original Phase 05 approval is at physical line 8426 of SHAAJ.md. Source physical line ranges
refer to that export, not this document. Specialist source registers are indexed in Appendix A and remain available in
SHAAJ.md; do not maintain multiple independent normative copies.
