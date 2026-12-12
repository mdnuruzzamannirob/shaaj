# SHAAJ — Software Design Document

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-SDD-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 05 — System Design |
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

Approval establishes this specification. Open implementation decisions, candidate permissions and verification
obligations retain their stated status. Architecture selections describe intended behavior; they do not certify
implemented or deployed capabilities.

## Architecture Summary

SHAAJ uses one Next.js application for storefront and administration and a modular NestJS backend running API and
worker processes. One PostgreSQL database provides the local atomic boundary for order, stock and financial changes.
External work uses adapters, durable intent and reconciliation. Initial deployment uses Docker Compose, private
application networking and public Nginx ingress. The portfolio uses synthetic data and mock/sandbox transactions.

The SRS and Business Rules govern behavior, Workflows governs transitions and Authorization governs grants. This
document owns component responsibilities and collaboration; specialist documents own schema, wire contracts, security
controls and engineering practices. Package declarations in the repository describe the scaffold; the complete
architecture remains a design target.

## Table of Contents

- [1. Design Drivers](#1-design-drivers)
  - [1.1 Objectives and quality scenarios](#11-objectives-and-quality-scenarios)
  - [1.2 Constraints and assumptions](#12-constraints-and-assumptions)
- [2. Architecture Overview](#2-architecture-overview)
  - [2.1 Context and external interfaces](#21-context-and-external-interfaces)
  - [2.2 Containers and trust boundaries](#22-containers-and-trust-boundaries)
  - [2.3 Architecture style and technology selections](#23-architecture-style-and-technology-selections)
- [3. Application Structure](#3-application-structure)
  - [3.1 Frontend composition](#31-frontend-composition)
  - [3.2 Backend modules and interfaces](#32-backend-modules-and-interfaces)
  - [3.3 Dependency rules and repository organization](#33-dependency-rules-and-repository-organization)
  - [3.4 Worker and durable processing](#34-worker-and-durable-processing)
- [4. Runtime Interactions](#4-runtime-interactions)
  - [4.1 Checkout, payment and module collaboration](#41-checkout-payment-and-module-collaboration)
  - [4.2 Fulfillment and after-sales coordination](#42-fulfillment-and-after-sales-coordination)
  - [4.3 Transactions and committed events](#43-transactions-and-committed-events)
- [5. Cross-Cutting Design](#5-cross-cutting-design)
  - [5.1 Persistence and concurrency](#51-persistence-and-concurrency)
  - [5.2 Integrations, media, search and cache](#52-integrations-media-search-and-cache)
  - [5.3 Security and observability](#53-security-and-observability)
- [6. Deployment View](#6-deployment-view)
  - [6.1 Runtime topology and environments](#61-runtime-topology-and-environments)
  - [6.2 Dependencies and recovery constraints](#62-dependencies-and-recovery-constraints)
- [7. Design Assessment](#7-design-assessment)
  - [7.1 Quality-scenario responses](#71-quality-scenario-responses)
  - [7.2 Decisions and validation obligations](#72-decisions-and-validation-obligations)
  - [7.3 Risks and open design decisions](#73-risks-and-open-design-decisions)
- [References](#references)
- [Architecture Glossary](#architecture-glossary)

## 1. Design Drivers

### 1.1 Objectives and quality scenarios

SHAAJ supports guest and account purchasing, SKU-level inventory, payments, delivery, after-sales and authorized
administrative operations for a simulated Bangladesh fashion retailer. The initial release is one warehouse, BDT,
mock/sandbox external effects and synthetic data. Manufacturing, marketplace sellers, physical POS, native mobile and
live commercial processing are outside initial scope. The 86 mandatory FRs plus applicable NFR/DR/EIR and release
gates define v1.0; 11 Should and 3 Could requirements remain later enhancements. The thin internal COD slice does not
satisfy the full MVP.

The following 14 drivers guide architecture trade-offs and verification.

| Driver ID | Design driver | References |
| --------- | ------------------------------------------------ | ------------------- |
| DD-001 | Atomic order placement and stock reservation | FR-028, INV-030 |
| DD-002 | Prevention of inventory overselling | FR-077, INV-001–008 |
| DD-003 | Idempotent order, payment and refund operations | NFR-018 |
| DD-004 | Independent business lifecycles | Workflows independent lifecycle models |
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

### 1.2 Constraints and assumptions

The initial release supports Bangladesh, BDT, one warehouse and one primary outbound shipment per order. The complete
MVP includes 86 mandatory functional requirements and applicable non-functional, data and interface obligations. The
initial COD implementation slice does not establish MVP completion. Eleven Should and three Could functional
requirements remain later enhancements.

Node.js 24 and PostgreSQL 18 are selected target majors. Dependency compatibility, provider capabilities, deployment
capacity and recovery targets require specific evidence. No live payment or courier dispatch is permitted in the demo.
The single developer and limited infrastructure budget favor local transactions and small operational scope.

## 2. Architecture Overview

### 2.1 Context and external interfaces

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

### 2.2 Containers and trust boundaries

Only the reverse proxy is publicly exposed for HTTP/HTTPS. Browser requests reach the web app or same-origin API
prefix through Nginx. Next.js server rendering may call the API on the private network; it must propagate authorized
request context without exposing secrets. The API and worker share business modules and PostgreSQL; neither is a
separate microservice. Database and worker have no public listener. S3-compatible media storage and encrypted backups
may be off-host. The design assumes a single host initially; no redundancy or availability proof exists.

| Container | Responsibility |
| -------------- | ---------------------------------------------------------------------------- |
| Web | Customer storefront and admin presentation |
| API | Authentication, authorization, validation, business logic and REST endpoints |
| Worker | Expiry, reconciliation, notifications and recoverable external operations |
| PostgreSQL | Authoritative transactional data and durable job storage |
| Object storage | Product images and private evidence files |
| Reverse proxy | TLS termination and request routing |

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

### 2.3 Architecture style and technology selections

ADR-001 selects a modular monolith with one Next.js web application and one NestJS backend codebase, running an API
and a worker process. PostgreSQL provides the common atomic transaction boundary. This fits a solo developer because
commerce consistency needs local transactions and explicit domain boundaries, not distributed transactions.
Microservices would introduce distributed failure/recovery, service discovery and separate deployment overhead.
Traditional unstructured monolith is simpler initially but risks weak boundaries. Revisit only with measured scaling
or independent deployment needs, via ADR.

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

| Selected | Alternatives | Decision rationale |
| --------------- | --------------------------- | -------------------------------------------------------- |
| Next.js | Vite + React SPA | Public catalog SEO and rendering support |
| NestJS | Express, Fastify standalone | Structured backend organization |
| PostgreSQL | MySQL, MongoDB | Relational commerce model and transaction requirements |
| Prisma | Drizzle, TypeORM, raw SQL | Developer productivity, with controlled SQL escape hatch |
| Server sessions | JWT access/refresh tokens | Immediate revocation and browser-focused security |
| PostgreSQL jobs | Redis + BullMQ, RabbitMQ | Lower initial operational complexity |

The stack is a selected design, not a latest-version recommendation or compatibility result. Exact package versions
and the lockfile belong to the repository. SPIKE-001 verifies the web/API/Prisma combination. Sharp is selected for
image processing; Mailpit captures local email. Provider alternatives remain candidates until capability validation.
Prisma supports typed access with explicit SQL where PostgreSQL integrity and locking require it.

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

## 3. Application Structure

### 3.1 Frontend composition

One Next.js App Router application has storefront and admin layout contexts. Public catalog content is server-rendered
where suitable for SEO and performance; dynamic account, checkout and admin pages are protected and never use public
shared caches. Client forms validate for usability, but NestJS independently validates all input, prices,
availability, payment results and permissions. URL parameters own discovery filters, not a second global store. Typed
clients are generated from OpenAPI; local form/interaction state is separate from server state. Use TanStack Query
when useful, not mandatory for every request. No Redux requirement. FR-094 published policies are mandatory even if
optional homepage CMS is deferred. [UI/UX Specification](../05-design/ui-ux-specification.md) and
[Design System](../05-design/design-system.md) own views, accessibility specifications and tokens; 56 logical views do
not imply 56 routes.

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

#### Frontend data flow

```mermaid
flowchart TD
  Store[Storefront layout] --> Fetch[Server fetch or typed client]
  Admin[Protected admin layout] --> Fetch
  Forms[React forms and local UI state] --> Fetch
  Filters[URL search parameters] --> Fetch
  Fetch --> API[NestJS authoritative API]
  API --> DB[(Authoritative state)]
```

### 3.2 Backend modules and interfaces

Pragmatic layers: presentation handles transport and DTO validation; application services coordinate commands,
authorization and transactions; domain policies validate eligibility and invariants independently of HTTP/ORM;
infrastructure implements persistence and adapter ports. Simple CRUD can remain small. Do not force generic
repositories, base classes or an event bus where unnecessary. Cross-module mutations use explicit exported application
services; no direct foreign-module writes or unguarded repository access. Reporting uses authorized read models and
cannot mutate business facts. Module names describe logical responsibilities, not process count or automatically
permitted actions.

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

The following contracts identify conceptual capabilities and protective boundaries. They do not freeze method
signatures, imports or permission assignments. Data ownership follows module responsibilities: each module controls
its own business facts (e.g. Inventory balances and movements, Orders purchase snapshots, Payments attempts and
verified facts, Finance obligations and settlements). Expose authorized queries and guarded commands, propagating
transaction context when needed. Failure must not leave orphan local facts; external failures must leave accountable
recoverable facts. Scope follows associated FR priorities; optional wishlist/reviews require an explicit owner before
enhancement work.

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
| Jobs | Durable scheduling, claim, lease, recovery and exported service invocation | NFR-018–020; Workflows background-processing model | At-least-once; no arbitrary direct writes or broad role bypass |

#### Backend layers

```mermaid
flowchart TD
  HTTP[Controllers and DTOs] --> App[Application use cases and transaction coordination]
  App --> Domain[Domain policies and invariants]
  App --> Ports[Repository and adapter ports]
  Infra[Infrastructure implementations] -. implements.-> Ports
  Infra --> DB[(PostgreSQL)]
  Infra --> Ext[External interfaces]
```

### 3.3 Dependency rules and repository organization

Cross-module mutations use exported application commands with explicit transaction context. A module must not write
another module's tables through a private repository. Domain policies do not depend on HTTP or Prisma. Reporting uses
scoped read models. Simple CRUD does not require artificial layers; complex order, inventory and financial flows
require explicit orchestration and invariant enforcement. Import-cycle prevention and the final module layout must be
reviewed before wiring participating commands.

Target organization:

```text
shaaj/
  apps/web/                  # Storefront and administration
  apps/api/                  # API and worker from one backend codebase
    prisma/                  # Models, migrations and synthetic seeds
    src/modules/             # Business modules with exported interfaces
    src/integrations/        # Provider-specific adapter implementations
    src/infrastructure/      # Database, job persistence, outbox and logging
  packages/contracts/        # Generated API client/contracts
  packages/config/           # Shared tooling configuration
  infra/{docker,nginx,scripts}/
  tests/{e2e,performance}/
  doc/                       # Project specifications and guides.github/workflows/
```

These paths describe responsibilities and intended organization. Existing scaffold paths may differ. Governance
remains an explicit logical module; Jobs exposes scoped application capabilities over infrastructure persistence.
Checkout orchestration has one owner; physical placement remains F-02. Do not implement competing placement flows.
Frontend route groups organize storefront/authentication/account/admin layouts without changing URLs by themselves.
The UI specification will define views and states; a view count is not a route count.

### 3.4 Worker and durable processing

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
pending claim races, key retention and response contracts remain [Database Design](database-design.md) /11 decisions.
External idempotency support cannot be assumed. Reconciliation precedes any uncertain replay.

Transactional outbox records committed business facts with the local transaction. Dispatcher creates deduplicated jobs
and marks event dispatched within one local transaction. Resolve a single scheduling owner per job kind (F-14),
preserving required expiry work and avoiding duplicate creation from both checkout and event dispatch. A unique
logical effect identity prevents duplicate scheduling. Worker claims eligible job in a short `FOR UPDATE SKIP LOCKED`
transaction, records lease token and expiry, releases lock, executes outside transaction, then guards completion by
current token. Expired leases are recoverable; stale completions cannot overwrite newer results. Delivery is at least
once; only verified idempotency and reconciliation prevent duplicate external effects. Retry limits, leases and dedupe
persistence require DB design and SPIKE-005. Unresolved external outcome differs from definitive retryable failure and
dead letter. A dead-letter job does not extinguish a financial obligation; authorized review must respect AUT.
Notification failure cannot invalidate a committed purchase.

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

| State | Meaning |
| --------------- | --------------------------------------------- |
| Pending | Waiting for scheduled execution |
| Running | Claimed with an execution lease |
| Succeeded | Processing completed |
| Retry Scheduled | Recoverable failure |
| Unresolved | External outcome requires reconciliation |
| Dead Letter | Retry limit reached; operator review required |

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

#### Outbox and leased worker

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

## 4. Runtime Interactions

### 4.1 Checkout, payment and module collaboration

Checkout owns quote composition and atomic-placement collaboration. The exact placement of the coordinator between
Checkout and Orders remains open. F-02 remains unresolved: recommend one coordinator in Checkout, using Orders and
Inventory exports; confirm during shared-transaction spike before freezing imports. Do not implement two coordinators.
The diagram describes conceptual interactions, not a validated dependency graph. Governance/Access Control and
financial/fulfillment collaborations must be reviewed for cycles; outbox events are not a substitute for synchronous
atomic changes.

#### Critical logical collaborations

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

#### Conceptual service contracts — conceptual design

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

These contracts are conceptual sketches, not compilable interfaces. The transaction context must be shared for
reserve/release/consume/receive and associated writes. Provider capability declarations, request/result DTOs and
unique operation references are defined in Database, API and Security Design. An unavailable provider capability must
route to authorized reconciliation rather than pretending success. Worker jobs invoke exported services under explicit
operational authorization, not broad staff impersonation.

#### Atomic checkout application sequence

1. Establish authorized customer or guest cart context (not a verified post-purchase order session); validate input
   and request identity.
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

#### Checkout and external initiation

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

### 4.2 Fulfillment and after-sales coordination

Fulfillment confirms an eligible order before packing. Booking a consignment does not consume stock. Actual handover
atomically consumes reserved and sellable on-hand quantities once. Cancellation checks current authority, payment
outcome and courier-booking resolution; the packed exception requires manager authority and no handover. Cancellation
and dispatch must serialize against the same current order/allocation.

After-sales locks remaining eligible purchased quantity, records receipt and inspection, then resolves disposition.
Only sellable inspected stock returns to availability. An equal-value replacement from the same product is reserved
after successful inspection, with separate shipment and allocation references. Finance commits refundable liability
under the original collection scope, including already committed pending refunds. Unknown external execution retains
the obligation and requires reconciliation before retry. Shipment delivery, cash collection and settlement are
distinct facts. Workflows and Use Cases own the complete state and exception sequences.

### 4.3 Transactions and committed events

PostgreSQL is authoritative for financial and stock state. Use UUIDs and unique business identifiers, exact BIGINT
integer BDT minor units, integer quantities, immutable purchase-time snapshots, absolute timestamps with Asia/Dhaka
reporting, and version-controlled migrations. Schema groups, keys, partial uniqueness, checks, indexes, physical
transaction contracts and precise cost residual handling belong to [Database Design](database-design.md). Eight
logical state domains must remain independent; stored versus derived state and settlement representation are
unresolved. Moving weighted-average inventory cost remains ADR-025; no new rounding policy is inferred. Available =
sellable on-hand minus reserved; concurrent updates cannot violate INV-001–008.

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

## 5. Cross-Cutting Design

### 5.1 Persistence and concurrency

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
global lock ordering across order, stock, returns and finance, retry limit and deadlock handling remain open in
Database Design. A participant must never fall back to a separate ORM client or transaction. Keep transactions short;
no external I/O within a lock-held transaction. Refund commitment and coupon scope must be serialized, as must
confirm/expire and cancel/dispatch. Retry preserves operation identity; external unknown outcome requires
reconciliation.

### 5.2 Integrations, media, search and cache

| Provider | Purpose |
| ------------------------- | ------------------------------------------ |
| MockPaymentProvider | Local development, CI and fault simulation |
| SSLCommerzSandboxProvider | External integration demonstration |
| Live payment provider | Disabled and outside portfolio release |

| Adapter | Purpose |
| --------------------- | --------------------------------------------------------- |
| MockCourierProvider | Simulated booking, dispatch, tracking, failure and return |
| ManualCourierProvider | Authorized staff enters external consignment details |
| LiveCourierProvider | Deferred until actual provider API access is available |

MockPaymentProvider is the deterministic primary development and CI adapter. SSLCOMMERZ sandbox is the selected
external demonstration candidate, not a proven live provider. Browser redirects and unverified IPN are never proof.
Verify unique merchant/provider references, exact amount/currency, order association and trusted server-to-server
outcome; deduplicate and check current order/allocation. Preserve genuine late or excess payment even if normal
fulfillment is prohibited. Do not reopen terminal cancelled orders. Reconcile unknown results; safely recover eligible
order with available stock or record refund obligation. The approved 15-minute initiation, 5-minute reconciliation,
60-minute escalation and 24-hour unconfirmed COD rules are in BRP/WFS. No timeout alone implies unpaid status.

Mock/manual courier supports simulated shipment, tracking, failure, return and accountable settlement; live courier
contracts are deferred. Unknown booking requires reconciliation before retry. Resolve any booking before packed
cancellation and establish no physical handover. Shipment delivered does not prove collection or settlement. Refund
approval locks original financial scope and commits obligation/job; execute externally after commit; verify completion
or retain unresolved obligation. Provider success with lost response must be queried or reconciled manually, never
blindly executed again. COD manual evidence is synthetic in demo. The adapter's actual cancellation, refund query,
idempotency and lookup capabilities require SPIKE-004 and later API design.

#### Integration trust and recovery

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

Product media and private return evidence use S3-compatible storage, with metadata in PostgreSQL. Upload to private
staging, validate size/type/signature and decoded image, process via Sharp, publish only approved product assets;
private evidence needs per-resource authorization before short-lived signed access. Generated immutable keys avoid
unsafe overwrite. No uploaded SVG or executable formats. Object writes are not rolled back by DB; track unattached
objects and cleanup, attach only verified assets, define orphan/failure handling during SPIKE-007 and Database
Design–12.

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

### 5.3 Security and observability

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
OpenAPI and generated clients belong to [API Design](api-design.md). Mandatory policy management requires explicit API
coverage independent of optional marketing CMS.

Server-side opaque sessions, Argon2id, TOTP MFA for staff, secure HttpOnly SameSite=Lax cookies and CSRF protections
follow Security Design and Authorization. Staff/customer audiences and guest order-specific verified access are
distinct. Authentication does not establish permission. Evaluate current account status, required MFA, action
permission, resource ownership/scope and business state. Apply transactional guards again at the authoritative write
boundary. Sensitive role assignment requires independent owner-authorized approval; no self-escalation or universal
admin. All 19 candidate actions in AUT remain unapproved, and permission decompositions do not silently create new
grants. See AUT and Security Design for exact security and permission contracts.

| Layer | Check |
| --------------- | -------------------------------------------------- |
| Authentication | Valid identity/session |
| Account status | Active user |
| Staff MFA | Required authentication assurance |
| Permission | Specific allowed action |
| Resource policy | Ownership and permitted data scope |
| Business policy | Current state and eligibility |
| Persistence | Transactional consistency and database constraints |

Pino emits structured, redacted events with request and operation correlation. Audit history preserves actor/system,
resource, action, time and applicable reason; ordinary application operations cannot rewrite it. Monitor API latency,
errors, database saturation, job backlog/age, unresolved payments and refunds, reservation mismatches and backup age.
Exact alert thresholds and runbooks remain operational decisions. Sensitive credentials, raw addresses and private
provider payloads must not appear in logs. Security Design owns SEC-001–018 and verification.

## 6. Deployment View

### 6.1 Runtime topology and environments

| Environment | Purpose |
| --------------------- | -------------------------------------------------- |
| Local | Development, Docker Compose, mock integrations |
| Test / CI | Ephemeral PostgreSQL, isolated deterministic tests |
| Staging | Production-like integration and acceptance tests |
| Portfolio Demo | Publicly accessible synthetic shopping experience |
| Commercial Production | Future, separate credentials and compliance |

| Resource | Starting proposal |
| --------------------- | ---------------------------- |
| Application host | 2–4 vCPU |
| Memory | 8 GB RAM |
| Persistent SSD | 60–80 GB |
| Application processes | One web, one API, one worker |
| Database | PostgreSQL single instance |
| Media | Off-host object storage |
| Backup | Off-host encrypted storage |

Local Compose and test/CI are isolated with deterministic mocks; Mailpit captures email. Staging is production-like
and synthetic; portfolio demo cannot initiate real payments or live courier dispatch. Separate credentials and startup
validation enforce this. Commercial production is future and conditional on merchant/provider and legal review. Only
Nginx accepts public traffic, internal services use private networking. Proposed sizing is not confirmed capacity. One
host is a single point of failure; benchmark and resize if needed. Off-host storage/backups reduce loss but do not
make deployment HA.

Configuration categories: runtime/environment and base URL, database URL, session/MFA secrets, provider selection,
object storage access, SMTP, sandbox credentials and live-transaction safety flag. Commit only `.env.example`
placeholders. `PAYMENT_PROVIDER=mock`, `COURIER_PROVIDER=mock`, `LIVE_TRANSACTIONS_ENABLED=false` are demo-safe
baseline settings. Security and engineering standards specify validation and secret handling. Do not log credentials.

CI/CD sequence: commit/PR → formatting/lint/type checks → unit/integration/API tests against real PostgreSQL →
dependency/secret/container security checks → immutable versioned Docker images → controlled staging migrations and
smoke checks → release approval and backup verification → demo deployment and health checks. Dedicated migration step;
no per-replica startup migration. Prefer backward-compatible expand/contract changes and migration-specific recovery;
application rollback is not automatic schema reversal. No pipeline or hosting is claimed deployed.

#### Delivery and recovery flow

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

### 6.2 Dependencies and recovery constraints

| Attribute | Design target |
| ------------------------- | ------------------------------------- |
| Database backup frequency | Daily |
| Backup retention | 7 daily + 4 weekly copies |
| Backup storage | Encrypted, off-host |
| Object storage recovery | Versioning or recoverable copies |
| RPO | ≤ 24 hours |
| RTO | ≤ 4 hours |
| Restore verification | Before release and periodic rehearsal |

The initial single host is a single point of failure. Off-host encrypted backups and recoverable objects reduce loss;
they do not provide high availability. Restore with writes restricted, a compatible application and verified backup.
Reconcile inventory, orders, jobs, payment and refund outcomes before resuming. A database restore cannot reverse
external transactions. Measure the RPO/RTO in a rehearsal; Operations Guide and Deployment Guide will record verified
procedures after implementation.

## 7. Design Assessment

### 7.1 Quality-scenario responses

Quality targets are those in SRS quality requirements, not measured results. Approved benchmark dataset: 2,000
products, 10,000 variants, 20,000 historical orders and 5,000 synthetic customers. Workload: 100 concurrent simulated
users for 15 minutes after warm-up (70% catalog reads, 20% carts, 10% checkout/order operations). Storefront LCP ≤2.5s
on defined mobile profile; catalog API p95 ≤500ms; internal checkout p95 ≤1s excluding provider latency; unexpected
server errors <1%; monthly availability target 99.5%. Optimize images, pagination, connection pooling, joins and
profile queries before adding infrastructure. WCAG 2.2 AA, keyboard and focus verification, responsive layouts,
English UI with Bengali Unicode and Asia/Dhaka semantics, public SEO and exclusion of private pages remain applicable.
SRS owns precise target conditions. Test plan establishes evidence and measurement profile.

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

| Attribute | Design target |
| ------------------------- | ------------------------------------- |
| Database backup frequency | Daily |
| Backup retention | 7 daily + 4 weekly copies |
| Backup storage | Encrypted, off-host |
| Object storage recovery | Versioning or recoverable copies |
| RPO | ≤ 24 hours |
| RTO | ≤ 4 hours |
| Restore verification | Before release and periodic rehearsal |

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

Use Pino structured redacted logs with request/operation correlation, business reference, duration, event and
timestamp. Never record passwords, session/recovery secrets, PIN or raw personal addresses. Monitor latency, errors,
DB saturation, queue backlog/age, unresolved payments, refunds, reservation inconsistencies, backup age and uptime.
Alert thresholds and operational procedures are unresolved until operations design. Backups are daily encrypted
off-host with target retention; restore with writes restricted, compatible application, reconciliation of
stock/order/financial facts, and verified external outcomes. Backup restore does not reverse provider transactions.
RPO/RTO require rehearsal before release. Real PostgreSQL tests are essential for constraints and concurrency; mock
provider tests support deterministic faults, sandbox contract tests confirm only supported behavior. No release with
unresolved applicable high-risk gates.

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

### 7.2 Decisions and validation obligations

ADR-001–026 record selected alternatives, rationale, consequences and revisit criteria. They are accepted selections;
implementation evidence must identify its build, environment, procedure and result. The following scenarios assess
critical architectural claims; they are planned checks, not executed outcomes.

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

### 7.3 Risks and open design decisions

F-01–034 identify design refinements and verification gates. They do not waive binding behavior or authorize candidate
grants. Project Owner is accountable for decisions; the named specification/component implements the resolution before
its affected slice. The [Risk and Decision Register](../06-planning/risk-and-decisions.md) tracks follow-up gates and
linked execution evidence.

| ID | Severity | Finding | Proposed disposition | Resolution stage |
| --- | --- | --- | --- | --- |
| F-01 | High | Runtime/package compatibility unproven | Retain Node 24/PostgreSQL 18 as approved targets; pin only after build/test spike, capture versions and lockfile. | SPIKE-001; Engineering Standards; kickoff |
| F-02 | High | Checkout versus Orders orchestration ownership | Checkout register owns atomic placement, but order module example locates PlaceOrderUseCase in Orders. Recommend one coordinator in Checkout invoking Orders and Inventory exports; treat location as proposed until confirmed, never two implementations. | Software Design/ADRs; SPIKE-003 |
| F-03 | High | Circular logical dependencies possible | Governance depends on Access Control; Orders on Governance; Payments on Orders, Checkout on Orders and other domains. Design actual import graph and exported ports before wiring; use orchestrator/outbox where appropriate, not asynchronous replacement of atomic operations. | Software Design/Engineering Standards; affected module slices |
| F-04 | Medium | 19 logical modules but folder tree omits Governance and treats Jobs as infrastructure | Preserve both logical modules. Propose explicit Governance module and separate job application interface/infrastructure implementation; reconcile tree rather than invent service deployment. | Software Design/Engineering Standards; repo kickoff |
| F-05 | High | Shared transaction propagation is conceptual | Specify transaction-context lifetime and cross-module propagation. No repository may fall back to independent client for participating writes. Verify rollback and absence of orphan reservation/outbox records. | Database Design; SPIKE-003 |
| F-06 | High | Lock ordering incomplete across competing workflows | Preserve sorted SKU IDs; define global aggregate lock order, guarded state writes, retry boundaries and deadlock handling in DB design. Test cancellation vs dispatch, confirm vs expiry, refund and return races. | Database Design; SPIKE-002/003 |
| F-07 | High | Guest checkout wording in pseudocode risks requiring post-purchase verification | Use authorized guest cart/checkout context; order-scoped verified session applies to protected post-purchase access. Separate identities and ensure quote/idempotency scope do not leak orders. | Software Design/API Design/Security Design |
| F-08 | High | Quote persistence, stale cart/version and expiry contract incomplete | Revalidate authoritative prices, publication, delivery and stock at placement. Define quote identity, principal binding, version and validity in 10/11; never treat quote as reservation. | Database Design/API Design; checkout slice |
| F-09 | High | Idempotency claim races and request canonicalization not fully specified | Define unique principal/operation/key, canonical hash, pending/conflict behavior, atomic result and safe retry; no invented retention TTL. Same key different payload returns 409. | Database Design/API Design; concurrency tests |
| F-10 | High | Payment initialization versus stock release boundary | Provider call after commit; preserve unknown hold, 15-minute initiation cutoff, 5-minute reconciliation and 60-minute escalation per BRP. Never treat timeout as definitive failure. | API Design/Security Design; SPIKE-004/005 |
| F-11 | High | Sandbox selected but provider capabilities unverified | Mock is deterministic primary; verify initiation/validation/refund query and idempotency/cancellation support in sandbox spike. Unsupported/unknown outcomes require reconciliation. No real transactions. | SPIKE-004; API Design |
| F-12 | High | Courier booking timeout and handover evidence | Booking and physical handover differ; reconcile unknown booking before retry, cancel/resolve before packed cancellation. No duplicate dispatch or stock consumption. Live API deferred. | Database Design/API Design; fulfillment slice |
| F-13 | High | Refund obligation, execution and attempt representation incomplete | Commit obligation and lock refundable balance; provider call outside transaction; unresolved/failed remain accountable. Define attempt representation and safe retry/query/manual evidence before execution. | Database Design/API Design; after-sales slice |
| F-14 | High | Outbox/job scheduling responsibility overlaps | Both direct scheduling and outbox dispatch are possible scheduling paths. Establish single logical dedupe identity and ownership for each scheduled effect. Do not drop required expiry scheduling. | Software Design/Database Design; SPIKE-005 |
| F-15 | High | Worker lease token absent from principal-column sketch | Schema lists lease_until but algorithm requires lease token and guarded completion. [Database Design](database-design.md) must specify fencing token, recovery, constraints and stale-worker tests. | Database Design; SPIKE-005 |
| F-16 | High | At-least-once delivery cannot imply exactly-once external effects | Document retry/dead-letter/unresolved distinction, idempotent consumer and provider query semantics. Operator recovery authority follows AUT, not queue access. | Software Design/Database Design/Security Design; SPIKE-005 |
| F-17 | High | Stored vs derived state and settlement representation open | Preserve eight logical domains. Decide aggregate ownership and storage/projection in DB design; no invented final settlement enum or single order-status source for all domains. | Database Design; finance slice |
| F-18 | High | Monetary representation vs per-unit and weighted-average residual precision | BIGINT minor units and decimal strings fixed; define deterministic per-unit residuals, cost rounding and reversal tests. Do not assume arithmetic float or unapproved accounting rule. | Database Design/API Design; finance tests |
| F-19 | High | Refund/return/stock constraints not executable schema | Principal columns/ERD and example SQL are design-only. Define exact keys, FK, CHECK, partial uniqueness, transaction guards, migrations and historical deletion policy. | Database Design; relevant slice |
| F-20 | High | Mandatory policy content can be lost with optional CMS | Content owns mandatory published policy management; explicit API contract and permission checks independent of banner/campaign features. Do not add unapproved grant. | Software Design/API Design/Security Design; policy slice |
| F-21 | High | 19 pending action decisions remain unapproved | Deny candidates. Do not use service/worker accounts or endpoint access to bypass explicit decision. Resolve relevant action/field scope and independent approver before affected mandatory features. | Authorization decision; Security Design/[Risk and Decision Register](../06-planning/risk-and-decisions.md) |
| F-22 | High | Session audience, CSRF and proxy routing interaction not verified | Separate staff/customer/guest scopes; secure cookies, independent CSRF, revocation and current permissions. Specify forwarding/trusted proxy and origin behavior, cross-context tests. | Security Design; SPIKE-006 |
| F-23 | High | Public/private asset isolation and upload cleanup incomplete | Validated private staging, immutable generated keys, signed URL authorization and the specified URL lifetime. Define orphan cleanup, attach consistency, failure paths and private evidence retention. | Database Design/API Design/Security Design; SPIKE-007 |
| F-24 | Medium | Search semantics and Bengali quality not proven | Use PostgreSQL normalized text/full-text/trigram candidate; test multilingual queries, variant filters, stable cursor, indexes. No guarantee of Bengali stemming. | Database Design/API Design; catalog slice |
| F-25 | High | Cache invalidation cannot substitute authoritative availability | Specify publication invalidation and fresh stock/pricing checks; no shared cache for checkout, account or admin sensitive data. Verify unpublished content removal and no cross-principal cache leakage. | Software Design/API Design/Security Design; catalog/checkout slices |
| F-26 | Medium | Optional wishlist and review ownership not explicit | Identify explicit module owner during optional-feature design; do not create mandatory modules or move these features into MVP. | Software Design/Database Design/API Design; enhancement |
| F-27 | Medium | Frontend route tree not complete screen inventory | One web app with route groups; use approved logical views and states (56 not 56 routes) in UI spec. Typed API client generated from OpenAPI; avoid duplicated domain logic. | API Design/[UI/UX Specification](../05-design/ui-ux-specification.md)/[Design System](../05-design/design-system.md); UI slices |
| F-28 | High | Single-host availability and sizing unvalidated | Preserve 2–4 vCPU, 8 GB, 60–80 GB starting proposal, off-host assets/backups, private network. Benchmark/resize; no HA or achieved availability assertion. | [Development Plan](../06-planning/development-plan.md)/operations; SPIKE-008 |
| F-29 | High | Backup restore and external reconciliation need rehearsal | Daily encrypted off-host copies, target RPO/RTO, writes restricted during restore, compatible app, reconcile payment/refund/inventory facts. Demonstrate restore before release. | Security Design/[Test Plan](../07-quality/test-plan.md)/operations |
| F-30 | High | CI migration/rollback not yet implemented | Dedicated migration step, immutable images, staging checks, approval, backup and schema-specific recovery; no startup migrations per replica or automatic schema rollback assumption. | Engineering Standards/[Development Plan](../06-planning/development-plan.md)/operations |
| F-31 | Medium | Performance and quality targets lack evidence | Preserve dataset/workload, device and latency targets; use real PostgreSQL for locking tests; define measured conditions in Test Plan. Do not count design or test spec as passing tests. | [Test Plan](../07-quality/test-plan.md); performance/security/recovery testing |
| F-32 | Medium | Decision and verification traceability | All 26 ADR narratives and the full requirement index are documented. Component-to-executable-test evidence remains pending; maintain the Traceability Matrix as implementation progresses. | ADRs/Traceability Matrix |
| F-33 | Medium | Repository-to-design layout alignment | Use the responsibility-based doc/ tree and preserve apps/packages/infra/tests boundaries. Verify actual module placement and imports against the intended structure before affected slices. | Software Design/Engineering Standards; repo kickoff |
| F-34 | High | Retention and commercial obligations not fully resolved | Demo retention and no-live-transaction restrictions remain. Separate provider secrets, commercial tax/consumer/privacy review and actual merchant readiness; no legal compliance claim. | Security Design/[Risk and Decision Register](../06-planning/risk-and-decisions.md)/operations; before commercial launch |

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

## References

| Reference | Responsibility |
| --- | --- |
| [Project Charter](../01-product/project-charter.md) | Scope, objectives and governance |
| [Business Requirements](../01-product/business-requirements.md) | Operating model and business needs |
| [Business Rules](../01-product/business-rules.md) | Policies, timing and invariants |
| [SRS](../02-requirements/srs.md) | Initial 171-requirement specification, priorities and acceptance criteria |
| [Traceability Matrix](../02-requirements/traceability-matrix.md) | Requirement-to-design and verification relationships |
| [System Analysis](../03-system-analysis/system-analysis.md) | Actors, domains and logical flows |
| [Use Cases](../03-system-analysis/use-cases.md) | Interaction and exception paths |
| [Workflows](../03-system-analysis/workflows.md) | Independent lifecycles and transition guards |
| [Authorization](../03-system-analysis/authorization.md) | Effective resource–action grants and pending decisions |
| [Database Design](database-design.md) | Persistence, integrity and transaction design |
| [API Design](api-design.md) | Operation contracts and interface gaps |
| [Security Design](security-design.md) | Threats, controls and security verification |
| [Architecture Decision Records](adr/README.md) | Decision rationale, consequences and revisit criteria |
| [Engineering Standards](engineering-standards.md) | Engineering conventions and delivery gates |

[UI/UX Specification](../05-design/ui-ux-specification.md) and [Design System](../05-design/design-system.md) define
views and reusable design contracts. [Development Plan](../06-planning/development-plan.md),
[Product Backlog](../06-planning/product-backlog.md) and
[Risk and Decision Register](../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../07-quality/test-plan.md) defines verification strategy and acceptance gates. Implementation evidence
belongs to the relevant test and release records.

## Architecture Glossary

| Term | Meaning |
| --- | --- |
| Container | A runtime process or data service, not a business domain |
| Module | A logical owner of business facts and exported operations |
| Transaction context | One local database transaction shared by all participating writes |
| Durable intent | Persisted work that survives process failure |
| Outbox | Events committed atomically with business facts |
| Reconciliation | Establishing an uncertain external result before further effects |
| Logical state | Business lifecycle governed by Workflows, independent of physical storage |
| Accepted selection | Chosen architecture decision with separate validation obligations |
