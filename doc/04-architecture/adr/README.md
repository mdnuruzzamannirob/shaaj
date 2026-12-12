# SHAAJ — Architecture Decision Records

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-ADR-001 |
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

Approval establishes this decision collection. Open implementation decisions, candidate permissions and verification
obligations retain their stated status. Architecture selections describe intended behavior; they do not certify
implemented or deployed capabilities.

## Table of Contents

- [1. Purpose and Reading Guide](#1-purpose-and-reading-guide)
- [2. Decision Index](#2-decision-index)
- [3. Architecture and Technology](#3-architecture-and-technology)
  - [ADR-001](#adr-001)
  - [ADR-002](#adr-002)
  - [ADR-003](#adr-003)
  - [ADR-004](#adr-004)
  - [ADR-005](#adr-005)
  - [ADR-006](#adr-006)
- [4. Data Integrity and API](#4-data-integrity-and-api)
  - [ADR-007](#adr-007)
  - [ADR-008](#adr-008)
  - [ADR-009](#adr-009)
  - [ADR-010](#adr-010)
- [5. Identity and Access](#5-identity-and-access)
  - [ADR-011](#adr-011)
  - [ADR-012](#adr-012)
  - [ADR-013](#adr-013)
- [6. Integrations and Reliability](#6-integrations-and-reliability)
  - [ADR-014](#adr-014)
  - [ADR-015](#adr-015)
  - [ADR-016](#adr-016)
  - [ADR-017](#adr-017)
  - [ADR-018](#adr-018)
  - [ADR-019](#adr-019)
- [7. Media, Discovery and Delivery](#7-media-discovery-and-delivery)
  - [ADR-020](#adr-020)
  - [ADR-021](#adr-021)
  - [ADR-022](#adr-022)
  - [ADR-023](#adr-023)
  - [ADR-024](#adr-024)
- [8. Valuation and Recovery](#8-valuation-and-recovery)
  - [ADR-025](#adr-025)
  - [ADR-026](#adr-026)
- [9. Decision Lifecycle](#9-decision-lifecycle)
  - [9.1 Status and change rules](#91-status-and-change-rules)
  - [9.2 Validation dependencies and evidence](#92-validation-dependencies-and-evidence)
- [References](#references)

## 1. Purpose and Reading Guide

This collection records 26 accepted technical selections for SHAAJ. Each record identifies its context, alternatives,
decision, consequences, validation obligations and revisit trigger. Decision status is separate from evidence status:
Accepted does not mean a provider, framework combination or recovery mechanism has been demonstrated.

The initial issue records the current selected design without an archival document dependency. Project Owner owns all
decisions. Database/API/Security Design own detailed contracts; the SRS, Business Rules and Authorization own behavior
and grants. If a selected mechanism cannot meet a binding constraint, preserve that constraint and review the
decision. Pending role/action decisions remain denied.

## 2. Decision Index

| ID | Decision | Decision status | Evidence status |
| --- | --- | --- | --- |
| [ADR-001](#adr-001) | Modular Monolith architecture | Accepted | Validation obligations pending |
| [ADR-002](#adr-002) | TypeScript across frontend and backend | Accepted | Validation obligations pending |
| [ADR-003](#adr-003) | Next.js App Router frontend | Accepted | Validation obligations pending |
| [ADR-004](#adr-004) | NestJS backend | Accepted | Validation obligations pending |
| [ADR-005](#adr-005) | PostgreSQL relational database | Accepted | Validation obligations pending |
| [ADR-006](#adr-006) | Prisma ORM with explicit SQL where required | Accepted | Validation obligations pending |
| [ADR-007](#adr-007) | Integer minor-unit monetary representation | Accepted | Validation obligations pending |
| [ADR-008](#adr-008) | Atomic conditional stock reservation | Accepted | Validation obligations pending |
| [ADR-009](#adr-009) | Explicit order and financial row locking | Accepted | Validation obligations pending |
| [ADR-010](#adr-010) | REST API and OpenAPI documentation | Accepted | Validation obligations pending |
| [ADR-011](#adr-011) | Server-side opaque sessions | Accepted | Validation obligations pending |
| [ADR-012](#adr-012) | RBAC with resource-scoped authorization | Accepted | Validation obligations pending |
| [ADR-013](#adr-013) | Staff TOTP-based MFA | Accepted | Validation obligations pending |
| [ADR-014](#adr-014) | Provider adapter architecture | Accepted | Validation obligations pending |
| [ADR-015](#adr-015) | Mock payment and SSLCOMMERZ sandbox | Accepted | Validation obligations pending |
| [ADR-016](#adr-016) | Mock/manual courier integration | Accepted | Validation obligations pending |
| [ADR-017](#adr-017) | Transactional Outbox | Accepted | Validation obligations pending |
| [ADR-018](#adr-018) | PostgreSQL-backed durable background jobs | Accepted | Validation obligations pending |
| [ADR-019](#adr-019) | Idempotent business operation processing | Accepted | Validation obligations pending |
| [ADR-020](#adr-020) | S3-compatible media storage | Accepted | Validation obligations pending |
| [ADR-021](#adr-021) | PostgreSQL-based product search | Accepted | Validation obligations pending |
| [ADR-022](#adr-022) | Docker Compose initial deployment | Accepted | Validation obligations pending |
| [ADR-023](#adr-023) | pnpm workspace monorepo | Accepted | Validation obligations pending |
| [ADR-024](#adr-024) | GitHub Actions CI/CD | Accepted | Validation obligations pending |
| [ADR-025](#adr-025) | Moving weighted-average inventory cost | Accepted | Validation obligations pending |
| [ADR-026](#adr-026) | Off-host encrypted backups | Accepted | Validation obligations pending |

## 3. Architecture and Technology

### ADR-001

| Decision metadata | Value |
| --- | --- |
| Title | Modular Monolith architecture |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-001, DD-010, DD-011; FR-028, FR-077, NFR-017, NFR-018, NFR-034, INV-030. |

#### Context and drivers

SHAAJ requires reliable order placement, inventory reservation, payment reconciliation, fulfillment, and refund
processing. The platform is being developed by a solo developer with limited operational resources.

#### Options considered

- Traditional unstructured monolith
- Microservices architecture

#### Decision

Adopt a modular monolith backend with explicit business module boundaries, a single PostgreSQL database, a separate
Next.js frontend, and a dedicated background worker using the same backend codebase.

#### Rationale

Local ACID transactions preserve commerce integrity while explicit modules keep the solo project maintainable with
limited operational overhead.

#### Consequences

**Benefits:**

- Simplified transactional consistency
- Lower deployment complexity
- Clear ownership of business capabilities
- Easier integration testing
- Incremental development and future extensibility

**Costs and limits:**

- Backend modules cannot be deployed independently.
- Modules share the primary database infrastructure.
- Architectural boundaries require continued enforcement.
- Scaling may initially require replicating the complete API application.

#### Validation and revisit

SPIKE-002/003/008: demonstrate concurrent stock reservation, cross-module rollback, container startup and explicit
dependency boundaries. Record actual evidence before claiming the architecture verified.

**Revisit trigger:** Reconsider the architecture if measured workloads, independent team ownership, fault isolation
requirements, or deployment constraints demonstrate a justified need for service extraction.

**Remaining decisions:** Checkout/Orders coordination and module-to-folder mapping are still open in SDD; no automatic
service extraction.

### ADR-002

| Decision metadata | Value |
| --- | --- |
| Title | TypeScript across frontend and backend |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-010, DD-011, DD-013; NFR-034, NFR-039. |

#### Context and drivers

Single developer benefits from a shared language and type-safe contracts.

#### Options considered

Selection rationale: one language and type safety. Comparison options: JavaScript without static typing; separate
backend language.

#### Decision

TypeScript across frontend/backend; Node.js 24 LTS selected baseline, exact compatible versions to be pinned at
kickoff. Runtime validation still required.

#### Rationale

A shared typed language reduces context switching and coordinates client/server changes; runtime validation still
protects untrusted input.

#### Consequences

**Benefits:**

A common language reduces context switching and makes typed contract changes easier to coordinate.

**Costs and limits:**

Compilation and shared packages add configuration overhead; runtime input validation and exact money arithmetic are
still necessary.

#### Validation and revisit

Build the web/API/worker and run type checks using compatible pinned versions; verify input rejection and money
serialization separately. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if compatibility fails or measured runtime/maintenance costs justify a different language.

**Remaining decisions:** Do not claim dependency versions tested; avoid using number for money.

### ADR-003

| Decision metadata | Value |
| --- | --- |
| Title | Next.js App Router frontend |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-009, DD-010; NFR-001, NFR-023, NFR-049, NFR-050. |

#### Context and drivers

Storefront discoverability, mobile performance and separate authenticated admin views.

#### Options considered

Vite + React SPA; selection justified by SEO and rendering support.

#### Decision

Next.js App Router with React; one web app with storefront and admin route groups, deliberate server/client
boundaries, canonical public pages and private routes excluded from indexing.

#### Rationale

Public product discovery benefits from server rendering and metadata while one application can also serve protected
staff views.

#### Consequences

**Benefits:**

Public pages can support discoverability and server rendering without requiring another frontend stack for staff.

**Costs and limits:**

Server/client boundaries, session-dependent rendering and cache revalidation require careful isolation. SEO and LCP
are not guaranteed.

#### Validation and revisit

Run SPIKE-001, then test public metadata, published/unpublished visibility, authenticated cache isolation, mobile
performance and route behavior. Implementation-specific evidence is required.

**Revisit trigger:** Reopen on measured rendering, cache correctness or performance limitations that cannot reasonably
be addressed within Next.js.

**Remaining decisions:** Exact route/cache policy and server rendering choices per view pending; 56 logical views are
not 56 routes.

### ADR-004

| Decision metadata | Value |
| --- | --- |
| Title | NestJS backend |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-006, DD-010; FR-085, NFR-008, NFR-034. |

#### Context and drivers

Commerce domains need explicit boundaries, validated commands and authorization.

#### Options considered

Standalone Express or Fastify, compared with NestJS module organization and dependency injection.

#### Decision

NestJS backend, modules, dependency injection, DTO validation, guards and domain policies. Same backend codebase for
API and worker.

#### Rationale

Explicit modules, dependency injection and guards support controlled business interfaces without requiring separate
service deployments.

#### Consequences

**Benefits:**

Consistent module interfaces and command validation support clear ownership and reusable security enforcement.

**Costs and limits:**

Framework indirection and dependency injection may obscure transaction propagation or enable unwanted cross-module
coupling.

#### Validation and revisit

Run SPIKE-001/003/006; demonstrate successful shared rollback and resource-policy denial in integration tests.
Evidence: not yet available.

**Revisit trigger:** Reopen if the framework prevents required transaction semantics or module boundaries in practice.

**Remaining decisions:** Module ownership and folder mapping unresolved; adapter choice not an extra approved
decision.

### ADR-005

| Decision metadata | Value |
| --- | --- |
| Title | PostgreSQL relational database |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-001, DD-002, DD-005; FR-028, FR-077, DR-010, INV-001–008, INV-030. |

#### Context and drivers

Relational commerce records require transactions, referential integrity and concurrency controls.

#### Options considered

MySQL, MongoDB; relational commerce model and transaction requirements motivate PostgreSQL.

#### Decision

PostgreSQL 18 selected, one authoritative relational database, mainly 3NF with historical snapshots and justified
denormalization. Explicit constraints and locking.

#### Rationale

Relational integrity, guarded transactions and row locks fit inventory, purchase, refund and settlement invariants.

#### Consequences

**Benefits:**

Foreign keys and local transactions support connected commerce records; PostgreSQL-specific constraints reduce invalid
persisted states.

**Costs and limits:**

One database concentrates load and failure exposure; operational recovery and PostgreSQL-specific migrations require
care.

#### Validation and revisit

Run SPIKE-001/002/003/008; execute migrations, constraint tests, concurrent reservation and backup restoration on the
actual database. Implementation-specific evidence is required.

**Revisit trigger:** Reopen when measured contention, workload or recovery constraints justify evaluating an
alternative.

**Remaining decisions:** 70 planned tables not a tested physical schema; version compatibility, constraints, exact
column definitions remain open.

### ADR-006

| Decision metadata | Value |
| --- | --- |
| Title | Prisma ORM with explicit SQL where required |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-001, DD-010; FR-077, NFR-017, NFR-034, INV-030. |

#### Context and drivers

Need typed persistence without sacrificing database-level integrity.

#### Options considered

Drizzle, TypeORM, raw SQL; developer productivity with explicit SQL escape hatch.

#### Decision

Prisma for ordinary data access and migrations, controlled versioned SQL for partial unique indexes, checks and
locking. Use one shared transaction context; no independent client inside atomic workflows.

#### Rationale

Typed routine access and migrations improve productivity while reviewed SQL preserves database-specific integrity and
locking capabilities.

#### Consequences

**Benefits:**

Routine persistence stays typed while database-specific integrity remains enforceable.

**Costs and limits:**

Custom migrations require drift review and parameterized queries; ORM transaction scoping is a correctness risk.

#### Validation and revisit

Run SPIKE-001/003; check actual migrations, SQL constraints, shared transaction rollback and schema drift. Evidence:
not yet available.

**Revisit trigger:** Reopen if a required persistence or transaction operation cannot be proven with the selected ORM
and controlled SQL.

**Remaining decisions:** Exact Prisma/driver versions, transaction propagation and migration strategy validation
pending.

## 4. Data Integrity and API

### ADR-007

| Decision metadata | Value |
| --- | --- |
| Title | Integer minor-unit monetary representation |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-005; DR-010, INV-012, INV-019, INV-020; CR-005. |

#### Context and drivers

Monetary calculations and repeated refunds must reconcile exactly.

#### Options considered

Design states selected representation and precision rationale. Comparison options: binary floating point (precision
risk) versus fixed-scale exact decimal (viable, explicit scale required).

#### Decision

BDT two decimals, BIGINT minor units in database, bigint arithmetic backend, decimal strings of minor units in JSON.
Round half up before deterministic proportional allocation; preserve original purchase snapshots.

#### Rationale

Exact integer arithmetic and explicit serialization avoid floating-point monetary drift across stored facts and API
contracts.

#### Consequences

**Benefits:**

Amounts and allocations can conserve exact minor units; decimal-string transport avoids unsafe numeric conversion.

**Costs and limits:**

Parsing, scale, bounds and rounding must be explicit; per-unit residual and cost valuation details remain open.

#### Validation and revisit

Verify round-half-up, proportional allocation, stable residual ties, partial refunds, committed refund caps and API
serialization with edge-value tests. Implementation-specific evidence is required.

**Revisit trigger:** Reopen only if an approved currency/precision change or demonstrated financial constraint
requires a different representation.

**Remaining decisions:** Per-unit residual ordering and cost-rounding mechanics unresolved; no new rounding policy.

### ADR-008

| Decision metadata | Value |
| --- | --- |
| Title | Atomic conditional stock reservation |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-001, DD-002; FR-028, FR-077, INV-001–008, INV-030. |

#### Context and drivers

Concurrent shoppers may both see last unit before write.

#### Options considered

Design contrasts unsafe read-then-write with atomic conditional update; row locks also available for complex
multi-record operations. Comparison options: global serial queue (extra contention).

#### Decision

Atomic conditional UPDATE checks positive quantity and sufficient available stock; sorted variant IDs in one local
transaction, rollback all on any failure; cart holds no stock.

#### Rationale

A conditional update makes remaining availability part of the write and supports all-or-nothing multi-SKU allocation.

#### Consequences

**Benefits:**

The stock eligibility check and reservation update occur together; multi-item checkout can fail atomically without an
orphan reservation.

**Costs and limits:**

Contending transactions can wait or deadlock; zero-row updates require a business-safe response, not a blind retry.

#### Validation and revisit

SPIKE-002/003: run last-unit competition and multi-item failure; assert exact balances, movements and reservation
reconciliation. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if concurrent tests violate invariants or measured contention justifies a different safe
transaction mechanism.

**Remaining decisions:** Global cross-domain lock order still open; sorted variant order is not a complete lock graph.

### ADR-009

| Decision metadata | Value |
| --- | --- |
| Title | Explicit order and financial row locking |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-001, DD-005; FR-039, FR-045, INV-019, INV-023, INV-030; CR-003, CR-005. |

#### Context and drivers

Competing operations can over-refund, over-return or create inconsistent transitions.

#### Options considered

Design selected explicit locking and considers SERIALIZABLE for difficult predicates. Proposed contrast: relying only
on unlocked reads or blanket SERIALIZABLE (retry overhead).

#### Decision

READ COMMITTED plus explicit row locks/current-state guards on order, financial scope, order item, coupon and
inventory cost as applicable. Short transactions, bounded retry preserving operation identity; SERIALIZABLE considered
where predicates require it.

#### Rationale

Shared row locks and current-state guards serialize competing order and financial writers; aggregate SUM checks alone
cannot prevent races.

#### Consequences

**Benefits:**

Competing actions can be serialized against authoritative current state and aggregate financial constraints.

**Costs and limits:**

Lock ordering and retry behavior need proof; prolonged locks or network calls under lock would increase contention and
failure risk.

#### Validation and revisit

SPIKE-003 plus concurrent cancel/dispatch, expiry/confirmation, refunds and return requests; verify no excess effect
and record deadlock handling. Implementation-specific evidence is required.

**Revisit trigger:** Reopen when measured lock contention or failed race tests require a revised lock/isolation
strategy.

**Remaining decisions:** Global lock graph, exact refund lock scope, revocation ordering and bounded retry settings
unresolved.

### ADR-010

| Decision metadata | Value |
| --- | --- |
| Title | REST API and OpenAPI documentation |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-010, DD-013; EIR-001–006, NFR-034, NFR-038. |

#### Context and drivers

Frontend and backend need stable, testable contracts.

#### Options considered

The design excludes GraphQL as unnecessary for current workflows. Comparison option: RPC-first interfaces, with a
different client/server coupling model.

#### Decision

HTTPS JSON REST /api/v1; explicit lifecycle commands, structured errors, correlation, documented pagination and
OpenAPI with generated client as planned. Exact money strings, server validation.

#### Rationale

Explicit resource/command contracts and OpenAPI give browser clients a reviewable interface with generated types and
contract tests.

#### Consequences

**Benefits:**

A versioned redesign contract supports predictable integration, generated clients and contract testing.

**Costs and limits:**

DTOs, errors, status codes and compatibility need maintenance; the operation list alone is not an executable contract.

#### Validation and revisit

Validate generated OpenAPI and client, request/response conformance, authentication, authorization and
operation-specific idempotency as features are implemented. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if an approved client or workflow need cannot be met cleanly by the existing REST
contract.

**Remaining decisions:** 124 logical operations; missing endpoint candidates/DTOs remain unresolved, executable
OpenAPI not created.

## 5. Identity and Access

### ADR-011

| Decision metadata | Value |
| --- | --- |
| Title | Server-side opaque sessions |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-006; NFR-006–011, NFR-047, INV-026–027. |

#### Context and drivers

Browser application needs revocation and current access checks.

#### Options considered

JWT access/refresh tokens; immediate revocation and current permission checks favor sessions.

#### Decision

Opaque random token; hashed token stored in PostgreSQL; Secure HttpOnly host-only SameSite Lax cookies, independent
CSRF, separate customer/staff/guest audiences, expiry/rotation/revalidation as specified in SEC.

#### Rationale

Server-held session state supports browser security, immediate revocation and isolated customer/staff/guest authority.

#### Consequences

**Benefits:**

A server-side session record permits expiry, revocation and audience-specific checks without trusting claims until
token expiry.

**Costs and limits:**

Database lookups, cleanup, CSRF protection and cookie configuration need careful implementation.

#### Validation and revisit

SPIKE-006: verify login, rotation, expiry, customer/staff/guest separation, CSRF and revocation including concurrent
sensitive actions. Implementation-specific evidence is required.

**Revisit trigger:** Reopen when measured session workload or approved new client requirements justify another session
architecture.

**Remaining decisions:** CSRF mechanism, guest proof binding and revocation race pending; no authorization widening.

### ADR-012

| Decision metadata | Value |
| --- | --- |
| Title | RBAC with resource-scoped authorization |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-006; FR-084, FR-085, NFR-008, NFR-047, INV-026–029; CR-007. |

#### Context and drivers

Staff duties and redesign ownership vary; coarse admin role insufficient.

#### Options considered

Design distinguishes role and resource checks; proposed comparison: single admin role, pure role-only check, full
policy engine.

#### Decision

Deny by default, explicit roles and permissions plus resource/ownership, current state and account/session guards;
independent owner-authorized approval for privileged grants; audit. AUT normative permissions remain authoritative.

#### Rationale

Resource–action grants and ownership policies preserve least privilege without a universal administrator bypass.

#### Consequences

**Benefits:**

Explicit scope helps enforce least privilege, accountability and separate business responsibilities.

**Costs and limits:**

Authorization rules require negative-path tests and ongoing resource/action maintenance; roles cannot bypass domain
invariants.

#### Validation and revisit

SPIKE-006: test unauthorized resources, revoked privileges, candidate-denied actions, role escalation, approval
separation and audit. Implementation-specific evidence is required.

**Revisit trigger:** Reopen on a demonstrated policy-expression problem or approved organizational change, never
simply to ease implementation.

**Remaining decisions:** 19 pending action decisions stay denied until explicit approval; no service-account bypass or
assumed owner wildcard.

### ADR-013

| Decision metadata | Value |
| --- | --- |
| Title | Staff TOTP-based MFA |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-006; NFR-016, NFR-015, AUTH-007. |

#### Context and drivers

Compromise of staff credentials threatens sensitive operations.

#### Options considered

Design specifies TOTP; proposed comparison: password-only (does not satisfy required MFA), SMS OTP, WebAuthn/passkeys
(different dependency/usability/security tradeoffs).

#### Decision

TOTP staff MFA in publicly deployed administration per approved policy; secure enrollment and session privilege
separation; secrets protected and sensitive actions audited.

#### Rationale

A second factor protects privileged staff access while constrained challenge/recovery flows prevent password-only
elevation.

#### Consequences

**Benefits:**

A second factor can protect privileged sessions without requiring an SMS provider.

**Costs and limits:**

Enrollment, secret protection, clock drift, replay control and recovery introduce security and usability work.

#### Validation and revisit

SPIKE-006: validate enrollment, login, challenge expiry, unverified-session denial, recovery and controlled reset.
Implementation-specific evidence is required.

**Revisit trigger:** Reopen on demonstrated factor-security or usability problems and only through an approved
security change.

**Remaining decisions:** Bootstrap, recovery, replay controls and privileged approval lifecycle unresolved; no bypass.

## 6. Integrations and Reliability

### ADR-014

| Decision metadata | Value |
| --- | --- |
| Title | Provider adapter architecture |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-007, DD-012; NFR-019, NFR-020, EIR-001–006. |

#### Context and drivers

External providers fail or differ; deterministic local testing required.

#### Options considered

Design selected Adapter pattern and mock/sandbox providers. Comparison options: inline provider-specific calls;
provider-wide orchestration service (unneeded distributed boundary).

#### Decision

Provider adapters separate business semantics from payment/courier/notification and storage implementation where
applicable; explicit capabilities and normalized outcomes; external calls outside local transactions.

#### Rationale

Provider ports isolate external details and make deterministic failure and reconciliation tests possible.

#### Consequences

**Benefits:**

Mock and actual integration variants can share a business interface; provider-specific failure semantics remain
localized.

**Costs and limits:**

Adapter fidelity, capability mismatches and unknown outcomes must be handled explicitly; abstraction does not
guarantee interoperability.

#### Validation and revisit

SPIKE-004/005/007: exercise adapter contracts, deterministic faults, supported capabilities and safe reconciliation.
Implementation-specific evidence is required.

**Revisit trigger:** Reopen with a verified provider change or evidence that existing boundaries cannot express
required outcomes.

**Remaining decisions:** Exact method signatures and provider capabilities pending; no live integration permission.

### ADR-015

| Decision metadata | Value |
| --- | --- |
| Title | Mock payment and SSLCOMMERZ sandbox |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-007, DD-012; FR-032–037, FR-039, EIR-001, EIR-005, EIR-006, NFR-014, NFR-019; CR-001. |

#### Context and drivers

Portfolio must show online payments safely and test failure cases without real money.

#### Options considered

Design uses mock and sandbox together; live provider explicitly disabled. Comparison options: mock-only (less
integration evidence) or sandbox-only (network-dependent tests).

#### Decision

MockPaymentProvider for local/CI/fault tests; SSLCommerzSandboxProvider for integration demo. Verify
amount/currency/reference independently; preserve late/excess transactions and reconcile unknown outcomes. Live
disabled.

#### Rationale

Deterministic mocks support safe local/CI faults; sandbox validation can demonstrate only capabilities actually
supported by the selected provider.

#### Consequences

**Benefits:**

Mock tests are repeatable; the sandbox can provide bounded integration evidence without real customer funds.

**Costs and limits:**

Credentials and supported refund/verification operations are unknown until tested; sandbox success is not commercial
approval.

#### Validation and revisit

SPIKE-004: initiate and independently validate a payment; record applicable refund query support, replay, mismatch,
late success and timeout handling. Implementation-specific evidence is required.

**Revisit trigger:** Reopen after actual sandbox limitations are documented, or before any separately approved
live-payment proposal.

**Remaining decisions:** Access, refund support, query semantics, webhook verification and credentials pending; mock
cannot prove real capability.

### ADR-016

| Decision metadata | Value |
| --- | --- |
| Title | Mock/manual courier integration |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-007, DD-012; FR-049–054, FR-038, EIR-002, INV-015, INV-022; CR-003. |

#### Context and drivers

Fulfillment, delivery, RTO and settlement require repeatable demo without live courier credentials.

#### Options considered

Mock-only or manual-only courier workflows. Live courier integration is deferred; named providers remain candidates
pending capability/access validation.

#### Decision

MockCourierProvider plus authorized manual workflow for consignment details, verified
booking/lookup/tracking/cancellation and settlement import as supported; separate physical handover from booking.

#### Rationale

Mock/manual courier workflows permit accountable fulfillment simulation without assuming live API access.

#### Consequences

**Benefits:**

Simulated fulfillment and exceptions can be exercised without live contracts; manual evidence can support operational
demonstration.

**Costs and limits:**

Manual mistakes and incomplete or duplicate events can create mismatches; restricted permissions and reconciliation
remain necessary.

#### Validation and revisit

Test mock booking, timeout/reconciliation, duplicate events, actual handover guards, RTO and COD settlement matching.
Implementation-specific evidence is required.

**Revisit trigger:** Reopen only with verified carrier capabilities and separately approved commercial integration or
demonstrated simulation limitations.

**Remaining decisions:** Manual action scopes unresolved where AUT candidates denied; external carrier features
unverified.

### ADR-017

| Decision metadata | Value |
| --- | --- |
| Title | Transactional Outbox |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-001, DD-007; FR-028, FR-055, NFR-017–020, INV-030. |

#### Context and drivers

A committed business change must not lose required downstream events on crash.

#### Options considered

The design selects transactional outbox. Comparison options: direct send after commit (loss gap), send before commit
(phantom side effects), external CDC relay (extra ops).

#### Decision

Persist outbox event with domain change in one local transaction; dispatcher creates deduplicated jobs and marks
dispatch in one transaction. Keep reservation/order synchronous.

#### Rationale

Committing event intent with business facts closes the local commit-versus-publication loss window.

#### Consequences

**Benefits:**

Committed event intent survives process crashes and notifications do not invalidate the purchase.

**Costs and limits:**

Dispatch lag, duplicate delivery, event schema and retention require monitoring and recovery; exactly-once delivery is
not promised.

#### Validation and revisit

SPIKE-003/005: inject failures before commit, after commit and during dispatch; confirm rollback or recoverable
deduplicated effects. Implementation-specific evidence is required.

**Revisit trigger:** Reopen on measured dispatch or retention constraints after testing the selected local outbox.

**Remaining decisions:** Outbox scheduling ownership, event versioning and cleanup policy still open; no split
distributed transaction.

### ADR-018

| Decision metadata | Value |
| --- | --- |
| Title | PostgreSQL-backed durable background jobs |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-007, DD-011; NFR-018–020, NFR-041. |

#### Context and drivers

Expiry, notification and reconciliation must survive restarts without extra infrastructure.

#### Options considered

Redis + BullMQ, RabbitMQ; lower initial operational overhead favored.

#### Decision

PostgreSQL-backed durable jobs, short SKIP LOCKED claim, lease token/expiry, external call outside transaction, fenced
completion, bounded retry/reconciliation/dead letter, at-least-once delivery.

#### Rationale

The existing PostgreSQL authority can persist recoverable jobs without another broker at the initial project scale.

#### Consequences

**Benefits:**

Durable scheduled work can reuse the authoritative database without another broker service.

**Costs and limits:**

Jobs share database capacity; expired leases, fencing, retry scheduling and operational review require disciplined
implementation.

#### Validation and revisit

SPIKE-005: interrupt a worker after an external operation, restart, reclaim expired leases and reject stale
completion; prove safe deduplication. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if measured backlog, database contention or availability needs exceed the proven queue
design.

**Remaining decisions:** Lease schema, scheduling ownership, retry limits and operator redrive decisions remain
unresolved.

### ADR-019

| Decision metadata | Value |
| --- | --- |
| Title | Idempotent business operation processing |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-003; FR-030, NFR-018, INV-006, INV-018; CR-006. |

#### Context and drivers

Repeated submissions, callbacks and worker retries must not duplicate effects.

#### Options considered

Design contrasts new vs existing operation, warns against blind retry. Comparison options: client-only duplicate
prevention or unscoped dedup key (insufficient).

#### Decision

Scope identity by principal/operation/key and canonical request hash; same key different payload 409, same operation
replay prior result. Commit identity with effect; unique provider/operation refs, reconcile unknown external result.

#### Rationale

Stable scoped identity, request hash and committed outcome prevent repeated local effects; uncertain external results
still need reconciliation.

#### Consequences

**Benefits:**

Repeated checkout, events and jobs can avoid duplicate committed effects, and prior outcomes remain accountable.

**Costs and limits:**

Canonicalization, retention, competing requests and replay authorization need precise contracts; external effects
still require reconciliation.

#### Validation and revisit

Test identical concurrent checkout, different payload conflict, duplicate stock/callback/cart/refund operations,
uncertain external outcomes and cross-principal replay denial. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if observed collisions, retention requirements or provider capabilities demand a revised
idempotency contract.

**Remaining decisions:** Canonicalization, expiry/in-progress behavior and provider key support unresolved. No replays
leaking another principal's data.

## 7. Media, Discovery and Delivery

### ADR-020

| Decision metadata | Value |
| --- | --- |
| Title | S3-compatible media storage |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-006, DD-011; NFR-047, NFR-048; EIR-004, EIR-005. |

#### Context and drivers

Public merchandising media and private evidence need separate access and recoverability.

#### Options considered

Design rejects binary columns and separates app filesystem from media. Comparison options: local volume or database
blobs (coupled storage/recovery); dedicated media SaaS (cost).

#### Decision

S3-compatible off-host object storage with generated immutable keys, private staging, validate/transform, approved
public promotion and authorized short-lived private URLs; DB metadata only.

#### Rationale

Object storage separates binary assets from transactional tables and allows distinct public product and private
evidence access.

#### Consequences

**Benefits:**

Object keys and metadata support independent media lifecycle and separate public/private access.

**Costs and limits:**

Storage availability, private link expiry, orphan cleanup and backup coordination introduce additional operational
responsibilities.

#### Validation and revisit

SPIKE-007: verify permitted uploads, invalid-media rejection, public/private isolation, signed-link expiry, failed
attachment cleanup and recovery. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if measured cost, security or provider limitations cannot be addressed with the selected
compatible storage model.

**Remaining decisions:** Bucket/provider, scan details, cleanup scheduling, upload authorization and retention
mechanics remain open.

### ADR-021

| Decision metadata | Value |
| --- | --- |
| Title | PostgreSQL-based product search |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-008, DD-009; FR-010–014, NFR-002, NFR-031. |

#### Context and drivers

Initial ~2,000-product catalog needs discoverability without extra search service.

#### Options considered

The design excludes Elasticsearch initially; PostgreSQL search selected. Comparison options: simple LIKE-only baseline
(limited relevance), dedicated engine later if measured need.

#### Decision

PostgreSQL full-text/normalized text and pg_trgm, relational variant filters and deterministic cursor; evaluate
Bengali normalization, not guarantee stemming. Checkout stays authoritative.

#### Rationale

The initial catalog can be evaluated with relational filters, normalized search and trigram indexes before operating a
separate search service.

#### Consequences

**Benefits:**

Search can use the same authoritative catalog with fewer deployed services and relational variant filters.

**Costs and limits:**

Relevance, Bengali normalization, indexing and query plans need validation; search results do not replace
authoritative checkout checks.

#### Validation and revisit

Benchmark accepted data/workload, inspect query plans, check multilingual relevance, filters, stable pagination and
publication revalidation. Implementation-specific evidence is required.

**Revisit trigger:** Reopen when measured relevance, latency or scaling failures justify a dedicated search service.

**Remaining decisions:** Exact indexing, locale normalization, ranking and cache invalidation unresolved.

### ADR-022

| Decision metadata | Value |
| --- | --- |
| Title | Docker Compose initial deployment |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-011, DD-013, DD-014; NFR-022, NFR-038–039, NFR-042–045. |

#### Context and drivers

Reproducible low-overhead single-host portfolio deployment.

#### Options considered

The design excludes Kubernetes initially; starting single-host, managed or separate DB considered if budget permits.
Proposed contrast: manually installed services or managed platform (different tradeoffs).

#### Decision

Use Docker Compose for the initial Next.js web, NestJS API/worker and PostgreSQL deployment with Nginx as the public
reverse proxy. Keep database/application networking private, persist database data, use off-host media and encrypted
backups, and run controlled migrations separately from application startup.

#### Rationale

A small single-host topology keeps initial deployment understandable; off-host recovery addresses loss without
implying high availability.

#### Consequences

**Benefits:**

Repeatable containers and private service networking simplify local and initial demo operation.

**Costs and limits:**

Single-host availability and capacity limits remain; migrations and persistent state need explicit recovery.

#### Validation and revisit

SPIKE-008: start containers, verify communication/health, test migration, deployment and restore; benchmark actual
sizing. Implementation-specific evidence is required.

**Revisit trigger:** Reopen on measured capacity, availability or isolation needs, not solely because orchestration
tools are available.

**Remaining decisions:** Hosting choice, sizing, hardening, secrets and recovery evidence pending; 99.5% is target not
achievement.

### ADR-023

| Decision metadata | Value |
| --- | --- |
| Title | pnpm workspace monorepo |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-010, DD-011, DD-013; NFR-034, NFR-039. |

#### Context and drivers

Single developer needs shared tooling and synchronized contracts across web/API.

#### Options considered

Compare a single pnpm workspace with multi-repo (cross-repo coordination), alternative npm/yarn workspaces (different
tooling).

#### Decision

pnpm workspace monorepo, apps/web and apps/api, packages/contracts and packages/config, infra and tests, one lockfile;
the responsibility-based `doc/` tree.

Turborepo is selected alongside pnpm for task orchestration. The repository declares Turborepo and a root task
configuration; task ordering and cache correctness require separate validation.

#### Rationale

One workspace and lockfile coordinate web/API contracts and shared tools; Turborepo supplies task orchestration over
the actual package graph.

#### Consequences

**Benefits:**

One repository and lockfile support synchronized contract changes and shared tooling.

**Costs and limits:**

Dependency direction, package exports and CI workspace boundaries need maintenance; physical module layout remains
unresolved.

#### Validation and revisit

SPIKE-001: reproducible install and builds, generated client compatibility, secret isolation and independent
app/worker entrypoints. For Turborepo, verify task selection and dependency ordering, cache hits and invalidation,
output restoration, environment-sensitive builds, and nonzero failure propagation. Development tasks must not cache
long-running processes; integration tests depending on external state must not reuse stale results.
Implementation-specific evidence is required.

**Revisit trigger:** Reopen if independent team or release requirements justify a different repository/package
structure.

**Remaining decisions:** Module/folder mismatches and exact package configuration pending. Do not introduce new
orchestration tools without ADR.

### ADR-024

| Decision metadata | Value |
| --- | --- |
| Title | GitHub Actions CI/CD |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-013; NFR-035–039, NFR-015. |

#### Context and drivers

Repeatable verification and controlled demo releases required.

#### Options considered

Compare GitHub Actions with manual-only deployment (weak evidence), other CI platforms (migration cost).

#### Decision

GitHub Actions PR checks, static checks, unit/real PostgreSQL integration, security scans, versioned immutable images,
staging controlled migration, approval and backup verification before demo deployment.

#### Rationale

Automated checks and controlled immutable artifacts make releases reproducible while retaining explicit migration and
approval gates.

#### Consequences

**Benefits:**

Automated gates and versioned artifacts enable repeatable release evidence.

**Costs and limits:**

Runner configuration, secrets, flaky tests, migrations and rollback must be maintained; a pipeline specification is
not an executed pipeline.

#### Validation and revisit

Demonstrate failing checks block release, generate versioned images, rehearse staging migration/smoke checks and
verified recovery. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if measured platform cost, security or reliability constraints materially impede
controlled delivery.

**Remaining decisions:** Extend the declared lint/test/build workflow with applicable integration, security, artifact,
migration and release gates; credentials and environment approvals require implementation evidence.

## 8. Valuation and Recovery

### ADR-025

| Decision metadata | Value |
| --- | --- |
| Title | Moving weighted-average inventory cost |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-005; DR-010, DR-015, INV-007, INV-020; CR-008. |

#### Context and drivers

Inventory valuation and purchase-time cost needed for gross profit and return adjustments.

#### Options considered

Compare weighted-average with FIFO (lot tracking), specific identification (unit tracking), standard cost (variance
tracking).

#### Decision

Moving weighted-average current cost at SKU level; update under stock balance lock, preserve purchase-time applicable
cost snapshot; reverse COGS only on eligible sellable restoration.

#### Rationale

Moving weighted-average valuation gives a consistent internal inventory cost basis; exact residuals and return
treatment require financial design.

#### Consequences

**Benefits:**

SKU-level costing is consistent with the single-warehouse model and provides preserved cost facts for reporting.

**Costs and limits:**

Exact rounding/residual handling, returns and damaged-stock write-off representation still require design; no
statutory accounting claim.

#### Validation and revisit

Verify receiving/concurrent cost updates, deterministic rounding, purchase snapshot integrity and eligible
sellable-return reversal. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if approved lot-level valuation or commercial accounting review requires a different
costing policy.

**Remaining decisions:** Precise averaging denominator, residual rounding, return cost restoration and write-off
representation unresolved. Do not invent accounting rules.

### ADR-026

| Decision metadata | Value |
| --- | --- |
| Title | Off-host encrypted backups |
| Status | Accepted |
| Decision owner | Project Owner |
| Recorded | 12 December 2026 |
| Evidence status | Required validation pending; no whole-feature completion implied |
| Related drivers and requirements | DD-014; NFR-042–045, NFR-048. |

#### Context and drivers

Single-host failure must not destroy authoritative commerce records.

#### Options considered

Design requires off-host copies; proposed contrast: local-only backup (correlated failure), managed/PITR backup
(possible future improvement).

#### Decision

Daily encrypted off-host database backups, rolling 7 daily + 4 weekly, recoverable object storage, target RPO ≤24h/RTO
≤4h; restore rehearsal, compatible app and external reconciliation.

#### Rationale

Encrypted off-host copies protect recoverable data from host loss; restore and external-fact reconciliation must
establish actual recovery performance.

#### Consequences

**Benefits:**

Independent copies reduce correlated host-loss risk and permit recovery of committed business records.

**Costs and limits:**

Encryption keys, retention, restore compatibility, media consistency and external reconciliation require operating
procedures.

#### Validation and revisit

Restore database and recoverable media in a separate environment; measure RPO/RTO and verify order, stock, payment and
refund invariants. Implementation-specific evidence is required.

**Revisit trigger:** Reopen if measured recovery misses approved targets or commercial retention obligations change.

**Remaining decisions:** Backup provider, key custody, restore tooling and commercial retention pending; backups alone
not proven recovery.

## 9. Decision Lifecycle

### 9.1 Status and change rules

| Status | Meaning |
| --- | --- |
| Proposed | Decision under review; cannot silently replace an accepted selection |
| Accepted | Selected direction; implementation validation remains separately tracked |
| Rejected | Evaluated proposal not adopted; retain rationale and scope |
| Superseded | Replaced by a linked accepted record; preserve the previous context |

All 26 initial records are Accepted. No record is superseded in this issue. Assign the next unused ID to a new
decision; preserve existing IDs. Record changed context, options, impact, consequences, required validation and
revisit criteria. Project Owner approves technical selection. Requirements, business-policy and authorization changes
also require approval under their own governing specification. A completed spike alone does not authorize a new
permission or changed purchase/refund policy.

### 9.2 Validation dependencies and evidence

| Topic | Reference | Required resolution stage |
| ----------------------------------------------------------- | --------------------------- | --------------------------------------------------------------- |
| Runtime/framework compatibility and pinned versions | ADR-002–006, 023 | SPIKE-001, before framework-dependent development |
| Checkout coordinator/shared transaction propagation | ADR-001, 004, 006, 008, 009 | SPIKE-003; before atomic order operations |
| Physical schema, global lock graph and money/cost residuals | ADR-005–009, 025 | DBD + relevant feature design; concurrency and finance tests |
| API missing endpoints/DTOs and generated OpenAPI | ADR-010, 019 | API feature design, before exposed contract |
| MFA recovery, guest proof, CSRF, session revocation | ADR-011–013 | SEC/AUT, SPIKE-006; before public privileged operations |
| Candidate role grants | ADR-012, 016 | Explicit owner approval only; deny until approved |
| Payment/courier capabilities and reconciliation | ADR-014–016 | SPIKE-004 and relevant mock/manual feature; no live integration |
| Outbox ownership, lease schema, retry policies | ADR-017–019 | SPIKE-005; before externally consequential background jobs |
| Object storage provider, cleanup and private access | ADR-020 | SPIKE-007; before media/evidence workflow |
| Search ranking and indexing / cache policy | ADR-003, 021 | Catalog slice, real workload/relevance evidence |
| Deployment, CI, backup and restore | ADR-022, 024, 026 | SPIKE-008, operations design, recovery rehearsal before release |
| Real commercial compliance and retention | ADR-025, 026 | Before real commercial launch; deferred for demo |

For validation capture the decision ID, actual commit/artifact, dependency versions, configuration without secrets,
procedure/input, expected and observed outcome, residual limitation and owner review. Keep failed or inconclusive
results explicit. Update the corresponding design contract before implementation relies on a changed assumption. The
[Risk and Decision Register](../../06-planning/risk-and-decisions.md) owns ongoing issue status; this collection owns
durable rationale. Future records may stay in this collection or use separately linked files; maintain one
authoritative record per ID.

## References

| Reference | Responsibility |
| --- | --- |
| [Project Charter](../../01-product/project-charter.md) | Scope, objectives and governance |
| [Business Requirements](../../01-product/business-requirements.md) | Operating model and business needs |
| [Business Rules](../../01-product/business-rules.md) | Policies, timing and invariants |
| [SRS](../../02-requirements/srs.md) | Initial 171-requirement specification, priorities and acceptance criteria |
| [Traceability Matrix](../../02-requirements/traceability-matrix.md) | Requirement-to-design and verification relationships |
| [System Analysis](../../03-system-analysis/system-analysis.md) | Actors, domains and logical flows |
| [Use Cases](../../03-system-analysis/use-cases.md) | Interaction and exception paths |
| [Workflows](../../03-system-analysis/workflows.md) | Independent lifecycles and transition guards |
| [Authorization](../../03-system-analysis/authorization.md) | Effective resource–action grants and pending decisions |
| [Software Design](../software-design.md) | Runtime structure and module collaboration |
| [Database Design](../database-design.md) | Persistence, integrity and transaction design |
| [API Design](../api-design.md) | Operation contracts and interface gaps |
| [Security Design](../security-design.md) | Threats, controls and security verification |
| [Engineering Standards](../engineering-standards.md) | Engineering conventions and delivery gates |

[UI/UX Specification](../../05-design/ui-ux-specification.md) and [Design System](../../05-design/design-system.md)
define views and reusable design contracts. [Development Plan](../../06-planning/development-plan.md),
[Product Backlog](../../06-planning/product-backlog.md) and
[Risk and Decision Register](../../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../../07-quality/test-plan.md) defines verification strategy and acceptance gates. Implementation evidence
belongs to the relevant test and release records.
