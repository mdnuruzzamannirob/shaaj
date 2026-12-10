# SHAAJ — Architecture Decision Records

| Attribute | Value |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| Collection ID | SHAAJ-ADR-001 |
| Version | 1.0 |
| Owner | Project Owner |
| Status | Approved · [approval register](../../../README.md#section-approved-documentation-baseline) |
| Underlying architecture decisions | Accepted in Phase 05; 26 original selections |
| Evidence status | Planned / unverified |
| Repository location | `docs/04-architecture/adr/README.md` |
| Language | English |

## Contents

- [00. Document Control](#section-00-document-control)
- [01. ADR Governance](#section-01-adr-governance)
- [02. Decision Index](#section-02-decision-index)
- [03. Architecture & Stack](#section-03-architecture-stack)
- [04. Integrity & API](#section-04-integrity-api)
- [05. Identity & Access](#section-05-identity-access)
- [06. External Integration & Reliability](#section-06-external-integration-reliability)
- [07. Media, Discovery & Delivery Engineering](#section-07-media-discovery-delivery-engineering)
- [08. Financial Valuation & Recovery](#section-08-financial-valuation-recovery)
- [09. Cross-cutting Validation](#section-09-cross-cutting-validation)
- [10. Change Control & Approval](#section-10-change-control-approval)
- [Appendix A — Source Traceability](#section-appendix-a-source-traceability)

<a id="section-00-document-control"></a>

## 00. Document Control

This consolidated collection records the accepted architectural choices for the SHAAJ portfolio platform, their
reasoning, consequences, evidence requirements and revisit criteria. It does not declare the implementation verified or
grant additional permissions. The original Phase 05 approval is recorded in `SHAAJ.md` at line 8426: “Phase 05 — System
Design approved. Baseline SHAAJ-SDD-001 v1.0, accept the proposed technology stack and architecture decisions, and
proceed to Phase 06 — UI/UX Design.” The owner subsequently approved Documents 01–12 and this collection's blueprint and
packaging. The root approval register records the accepted collection.

### Reference baseline

| Reference | Responsibility |
| ------------------------------------------------------ | --------------------------------------------------------- |
| [Project Charter](../../01-product/project-charter.md) | Scope, authorization and success criteria |
| [BRD](../../01-product/business-requirements.md) | Business requirements |
| [BRP](../../01-product/business-rules.md) | Rules, invariants, policy values |
| [SRS v1.1](../../02-requirements/srs.md) | Effective requirements, CR-001–008, 86/11/3 FR priorities |
| [SAD](../../03-system-analysis/system-analysis.md) | Logical analysis |
| [UCS](../../03-system-analysis/use-cases.md) | Use case behavior |
| [WFS](../../03-system-analysis/workflows.md) | Independent state models |
| [AUT](../../03-system-analysis/authorization.md) | Operative authorization; candidate grants remain denied |
| [SDD](../software-design.md) | Architecture and module responsibilities |
| [DBD](../database-design.md) | Physical data and concurrency design |
| [API](../api-design.md) | Logical API contracts |
| [SEC](../security-design.md) | Security design and outstanding controls |

The original transcript is an archival reference by section/physical line, not a repository dependency. Document 19
(Risk & Decision Register), Document 20 (RTM), Document 21 (Test Plan), engineering standards and operational guides are
planned; do not imply that they exist yet.

<a id="section-01-adr-governance"></a>

## 01. ADR Governance

- **Accepted selection:** Phase 05 authorized the original 26 decisions. This collection does not create a second
  approval or certify an implementation.
- **Recorded source:** original statement, explicit rationale or alternatives in the source; paraphrases are identified.
  ADR-001 alone has a complete original narrative.
- **Source-supported elaboration:** explanation, consequences and validation/revisit criteria reconstructed from
  accepted specifications. Alternatives explicitly labelled proposed comparisons were not necessarily evaluated
  historically.
- **Open decision:** an unresolved implementation choice or permission grant. Resolve through its owning specification,
  evidence and appropriate approval; do not treat approval of this document as a resolution.
- **Evidence pending:** no spike, runtime test, migration, provider request, security scan or recovery rehearsal has
  been executed for this document.

When requirements and technical design disagree, preserve the accepted requirements and BRP; AUT determines grants,
WFS/UCS determine observable behavior, and SDD/DBD/API/SEC own technical detail. Log the discrepancy and obtain approval
for any substantive change. The ADR collection owns rationale and decision history rather than duplicating executable
contracts. Keep IDs stable; append or supersede a record rather than rewriting its history.

<a id="section-02-decision-index"></a>

## 02. Decision Index

ADR-001 retains its original narrative. The other 25 records explain the accepted decisions using the available source material.

All decisions below are accepted selections; implementation evidence is pending. ADR-001 preserves its original
narrative, ADR-002–026 are source-supported elaborations.

| ID | Original decision (verbatim) | Evidence |
| ------------------- | ------------------------------------------- | -------- |
| [ADR-001](#adr-001) | Modular Monolith architecture | Pending |
| [ADR-002](#adr-002) | TypeScript across frontend and backend | Pending |
| [ADR-003](#adr-003) | Next.js App Router frontend | Pending |
| [ADR-004](#adr-004) | NestJS backend | Pending |
| [ADR-005](#adr-005) | PostgreSQL relational database | Pending |
| [ADR-006](#adr-006) | Prisma ORM with explicit SQL where required | Pending |
| [ADR-007](#adr-007) | Integer minor-unit monetary representation | Pending |
| [ADR-008](#adr-008) | Atomic conditional stock reservation | Pending |
| [ADR-009](#adr-009) | Explicit order and financial row locking | Pending |
| [ADR-010](#adr-010) | REST API and OpenAPI documentation | Pending |
| [ADR-011](#adr-011) | Server-side opaque sessions | Pending |
| [ADR-012](#adr-012) | RBAC with resource-scoped authorization | Pending |
| [ADR-013](#adr-013) | Staff TOTP-based MFA | Pending |
| [ADR-014](#adr-014) | Provider adapter architecture | Pending |
| [ADR-015](#adr-015) | Mock payment and SSLCOMMERZ sandbox | Pending |
| [ADR-016](#adr-016) | Mock/manual courier integration | Pending |
| [ADR-017](#adr-017) | Transactional Outbox | Pending |
| [ADR-018](#adr-018) | PostgreSQL-backed durable background jobs | Pending |
| [ADR-019](#adr-019) | Idempotent business operation processing | Pending |
| [ADR-020](#adr-020) | S3-compatible media storage | Pending |
| [ADR-021](#adr-021) | PostgreSQL-based product search | Pending |
| [ADR-022](#adr-022) | Docker Compose initial deployment | Pending |
| [ADR-023](#adr-023) | pnpm workspace monorepo | Pending |
| [ADR-024](#adr-024) | GitHub Actions CI/CD | Pending |
| [ADR-025](#adr-025) | Moving weighted-average inventory cost | Pending |
| [ADR-026](#adr-026) | Off-host encrypted backups | Pending |

<a id="section-03-architecture-stack"></a>

## 03. Architecture & Stack

<a id="adr-001"></a>

### ADR-001 — Modular Monolith architecture

- **Decision status:** Accepted baseline (Phase 05).
- **Narrative status:** Original complete narrative, with status and evidence annotations.
- **Evidence status:** Pending.
- **Source:** register line 8018; §§5.3–5.4; 5.7–5.14; 5.21; 5.52.
- **Traceability:** DD-001, DD-010, DD-011; FR-028, FR-077, NFR-017, NFR-018, NFR-034, INV-030. (additional associations
  are analytical links, not verification evidence).

#### Context — original source

SHAAJ requires reliable order placement, inventory reservation, payment reconciliation, fulfillment, and refund
processing. The platform is being developed by a solo developer with limited operational resources.

#### Decision — original source

Adopt a modular monolith backend with explicit business module boundaries, a single PostgreSQL database, a separate
Next.js frontend, and a dedicated background worker using the same backend codebase.

#### Alternatives Considered — original source

- Traditional unstructured monolith
- Microservices architecture

#### Rationale — original source

The selected architecture enables local ACID transactions for critical commerce operations while preserving maintainable
business module boundaries. It minimizes distributed-system complexity, infrastructure costs, and operational overhead.

#### Positive Consequences — original source

- Simplified transactional consistency
- Lower deployment complexity
- Clear ownership of business capabilities
- Easier integration testing
- Incremental development and future extensibility

#### Negative Consequences — original source

- Backend modules cannot be deployed independently.
- Modules share the primary database infrastructure.
- Architectural boundaries require continued enforcement.
- Scaling may initially require replicating the complete API application.

#### Revisit Criteria — original source

Reconsider the architecture if measured workloads, independent team ownership, fault isolation requirements, or
deployment constraints demonstrate a justified need for service extraction.

#### Related Requirements — original source

FR-028, FR-077, NFR-017, NFR-018, NFR-034, INV-030.

#### Validation plan and evidence — elaboration

SPIKE-002/003/008: demonstrate concurrent stock reservation, cross-module rollback, container startup and explicit
dependency boundaries. Record actual evidence before claiming the architecture verified.

#### Unresolved decisions and dependencies

Checkout/Orders coordination and module-to-folder mapping are still open in SDD; no automatic service extraction.

<a id="adr-002"></a>

### ADR-002 — TypeScript across frontend and backend

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8019; §§5.5–5.6; 5.51; 7.15.
- **Traceability:** DD-010, DD-011, DD-013; NFR-034, NFR-039. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Single developer benefits from a shared language and type-safe contracts.

#### Decision and boundaries

**Original selection:** TypeScript across frontend and backend.

**Effective scope (source-supported):** TypeScript across frontend/backend; Node.js 24 LTS selected baseline, exact
compatible versions to be pinned at kickoff. Runtime validation still required.

#### Alternatives and provenance

Source rationale: one language and type safety. Proposed comparison for ADR narrative only: JavaScript without static
typing; separate backend language. Neither is recorded as a formally evaluated option.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 explicitly favors one language for frontend and backend
and type safety.

#### Positive consequences — elaboration

A common language reduces context switching and makes typed contract changes easier to coordinate.

#### Negative consequences and trade-offs — elaboration

Compilation and shared packages add configuration overhead; runtime input validation and exact money arithmetic are
still necessary.

#### Validation plan and evidence — planned

Build the web/API/worker and run type checks using compatible pinned versions; verify input rejection and money
serialization separately. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if compatibility fails or measured runtime/maintenance costs justify a different language.

#### Unresolved decisions and dependencies

Do not claim dependency versions tested; avoid using number for money.

<a id="adr-003"></a>

### ADR-003 — Next.js App Router frontend

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8020; §§5.5; 5.9–5.10; 5.41; 6.49–6.54.
- **Traceability:** DD-009, DD-010; NFR-001, NFR-023, NFR-049, NFR-050. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

Storefront discoverability, mobile performance and separate authenticated admin views.

#### Decision and boundaries

**Original selection:** Next.js App Router frontend.

**Effective scope (source-supported):** Next.js App Router with React; one web app with storefront and admin route
groups, deliberate server/client boundaries, canonical public pages and private routes excluded from indexing.

#### Alternatives and provenance

Source: Vite + React SPA; selection justified by SEO and rendering support.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 explicitly favors SEO-friendly storefront rendering and
rendering flexibility over Vite + React SPA.

#### Positive consequences — elaboration

Public pages can support discoverability and server rendering without requiring another frontend stack for staff.

#### Negative consequences and trade-offs — elaboration

Server/client boundaries, session-dependent rendering and cache revalidation require careful isolation. SEO and LCP are
not guaranteed.

#### Validation plan and evidence — planned

Run SPIKE-001, then test public metadata, published/unpublished visibility, authenticated cache isolation, mobile
performance and route behavior. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen on measured rendering, cache correctness or performance limitations that cannot reasonably be addressed within Next.js.

#### Unresolved decisions and dependencies

Exact route/cache policy and server rendering choices per view pending; 56 logical views are not 56 routes.

<a id="adr-004"></a>

### ADR-004 — NestJS backend

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8021; §§5.5; 5.11–5.14; 5.32; 5.51.
- **Traceability:** DD-006, DD-010; FR-085, NFR-008, NFR-034. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Commerce domains need explicit boundaries, validated commands and authorization.

#### Decision and boundaries

**Original selection:** NestJS backend.

**Effective scope (source-supported):** NestJS backend, modules, dependency injection, DTO validation, guards and
resource policies. Same backend codebase for API and worker.

#### Alternatives and provenance

Source: standalone Express and Fastify; structured organization favored.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 explicitly cites modular organization, dependency
injection and authorization guards.

#### Positive consequences — elaboration

Consistent module interfaces and command validation support clear ownership and reusable security enforcement.

#### Negative consequences and trade-offs — elaboration

Framework indirection and dependency injection may obscure transaction propagation or enable unwanted cross-module coupling.

#### Validation plan and evidence — planned

Run SPIKE-001/003/006; demonstrate successful shared rollback and resource-policy denial in integration tests. Evidence:
not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if the framework prevents required transaction semantics or module boundaries in practice.

#### Unresolved decisions and dependencies

Module ownership and folder mapping unresolved; adapter choice not an extra approved decision.

<a id="adr-005"></a>

### ADR-005 — PostgreSQL relational database

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8022; §§5.5; 5.15–5.23.
- **Traceability:** DD-001, DD-002, DD-005; FR-028, FR-077, DR-010, INV-001–008, INV-030. (additional associations are
  analytical links, not verification evidence).

#### Context and drivers — elaboration

Relational commerce records require transactions, referential integrity and concurrency controls.

#### Decision and boundaries

**Original selection:** PostgreSQL relational database.

**Effective scope (source-supported):** PostgreSQL 18 selected, one authoritative relational database, mainly 3NF with
historical snapshots and justified denormalization. Explicit constraints and locking.

#### Alternatives and provenance

Source: MySQL, MongoDB; relational commerce model and transaction requirements motivate PostgreSQL.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 cites transactions, relational integrity, constraints and
row-level locks; §5.15 selects one authoritative relational database.

#### Positive consequences — elaboration

Foreign keys and local transactions support connected commerce records; PostgreSQL-specific constraints reduce invalid
persisted states.

#### Negative consequences and trade-offs — elaboration

One database concentrates load and failure exposure; operational recovery and PostgreSQL-specific migrations require care.

#### Validation plan and evidence — planned

Run SPIKE-001/002/003/008; execute migrations, constraint tests, concurrent reservation and backup restoration on the
actual database. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen when measured contention, workload or recovery constraints justify evaluating an alternative.

#### Unresolved decisions and dependencies

70 planned tables not a tested physical schema; version compatibility, constraints, exact column definitions remain open.

<a id="adr-006"></a>

### ADR-006 — Prisma ORM with explicit SQL where required

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8023; §§5.5; 5.15; 5.18; 5.22–5.23; 5.53.
- **Traceability:** DD-001, DD-010; FR-077, NFR-017, NFR-034, INV-030. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

Need typed persistence without sacrificing database-level integrity.

#### Decision and boundaries

**Original selection:** Prisma ORM with explicit SQL where required.

**Effective scope (source-supported):** Prisma for ordinary data access and migrations, controlled versioned SQL for
partial unique indexes, checks and locking. Use one shared transaction context; no independent client inside atomic
workflows.

#### Alternatives and provenance

Source: Drizzle, TypeORM, raw SQL; developer productivity with explicit SQL escape hatch.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 explicitly chooses typed data access and migration
productivity with custom SQL for required constraints and locking.

#### Positive consequences — elaboration

Routine persistence stays typed while database-specific integrity remains enforceable.

#### Negative consequences and trade-offs — elaboration

Custom migrations require drift review and parameterized queries; ORM transaction scoping is a correctness risk.

#### Validation plan and evidence — planned

Run SPIKE-001/003; check actual migrations, SQL constraints, shared transaction rollback and schema drift. Evidence: not
yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if a required persistence or transaction operation cannot be proven with the selected ORM and controlled SQL.

#### Unresolved decisions and dependencies

Exact Prisma/driver versions, transaction propagation and migration strategy validation pending.

<a id="section-04-integrity-api"></a>

## 04. Integrity & API

<a id="adr-007"></a>

### ADR-007 — Integer minor-unit monetary representation

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8024; §§5.15; 5.26; 4.48.
- **Traceability:** DD-005; DR-010, INV-012, INV-019, INV-020; CR-005. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

Monetary calculations and repeated refunds must reconcile exactly.

#### Decision and boundaries

**Original selection:** Integer minor-unit monetary representation.

**Effective scope (source-supported):** BDT two decimals, BIGINT minor units in database, bigint arithmetic backend,
decimal strings of minor units in JSON. Round half up before deterministic proportional allocation; preserve original
purchase snapshots.

#### Alternatives and provenance

Source states selected representation and precision rationale. Proposed comparison: binary floating point (precision
risk) versus fixed-scale exact decimal (viable, explicit scale required). Not a historical alternative evaluation.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.15 selects BIGINT minor units; §4.48 requires exact monetary
arithmetic and deterministic allocation. The reason is financial reconciliation rather than numeric convenience.

#### Positive consequences — elaboration

Amounts and allocations can conserve exact minor units; decimal-string transport avoids unsafe numeric conversion.

#### Negative consequences and trade-offs — elaboration

Parsing, scale, bounds and rounding must be explicit; per-unit residual and cost valuation details remain open.

#### Validation plan and evidence — planned

Verify round-half-up, proportional allocation, stable residual ties, partial refunds, committed refund caps and API
serialization with edge-value tests. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen only if an approved currency/precision change or demonstrated financial constraint requires a different representation.

#### Unresolved decisions and dependencies

Per-unit residual ordering and cost-rounding mechanics unresolved; no new rounding policy.

<a id="adr-008"></a>

### ADR-008 — Atomic conditional stock reservation

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8025; §§5.18; 5.21–5.24; 4.39.
- **Traceability:** DD-001, DD-002; FR-028, FR-077, INV-001–008, INV-030. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

Concurrent shoppers may both see last unit before write.

#### Decision and boundaries

**Original selection:** Atomic conditional stock reservation.

**Effective scope (source-supported):** Atomic conditional UPDATE checks positive quantity and sufficient available
stock; sorted variant IDs in one local transaction, rollback all on any failure; cart holds no stock.

#### Alternatives and provenance

Source contrasts unsafe read-then-write with atomic conditional update; row locks also available for complex
multi-record operations. Proposed comparison: global serial queue (extra contention).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.22 contrasts a read-then-write approach with atomic
conditional stock updates; §4.39 states the inventory invariants.

#### Positive consequences — elaboration

The stock eligibility check and reservation update occur together; multi-item checkout can fail atomically without an
orphan reservation.

#### Negative consequences and trade-offs — elaboration

Contending transactions can wait or deadlock; zero-row updates require a business-safe response, not a blind retry.

#### Validation plan and evidence — planned

SPIKE-002/003: run last-unit competition and multi-item failure; assert exact balances, movements and reservation
reconciliation. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if concurrent tests violate invariants or measured contention justifies a different safe transaction mechanism.

#### Unresolved decisions and dependencies

Global cross-domain lock order still open; sorted variant order is not a complete lock graph.

<a id="adr-009"></a>

### ADR-009 — Explicit order and financial row locking

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8026; §§5.21; 5.23; 5.36; 4.41–4.42.
- **Traceability:** DD-001, DD-005; FR-039, FR-045, INV-019, INV-023, INV-030; CR-003, CR-005. (additional associations
  are analytical links, not verification evidence).

#### Context and drivers — elaboration

Competing operations can over-refund, over-return or create inconsistent transitions.

#### Decision and boundaries

**Original selection:** Explicit order and financial row locking.

**Effective scope (source-supported):** READ COMMITTED plus explicit row locks/current-state guards on order, financial
scope, order item, coupon and inventory cost as applicable. Short transactions, bounded retry preserving operation
identity; SERIALIZABLE considered where predicates require it.

#### Alternatives and provenance

Source selected explicit locking and considers SERIALIZABLE for difficult predicates. Proposed contrast: relying only on
unlocked reads or blanket SERIALIZABLE (retry overhead).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.23 selects explicit locking for operations such as
cancellation, dispatch and refund approval and considers SERIALIZABLE where needed.

#### Positive consequences — elaboration

Competing actions can be serialized against authoritative current state and aggregate financial constraints.

#### Negative consequences and trade-offs — elaboration

Lock ordering and retry behavior need proof; prolonged locks or network calls under lock would increase contention and
failure risk.

#### Validation plan and evidence — planned

SPIKE-003 plus concurrent cancel/dispatch, expiry/confirmation, refunds and return requests; verify no excess effect and
record deadlock handling. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen when measured lock contention or failed race tests require a revised lock/isolation strategy.

#### Unresolved decisions and dependencies

Global lock graph, exact refund lock scope, revocation ordering and bounded retry settings unresolved.

<a id="adr-010"></a>

### ADR-010 — REST API and OpenAPI documentation

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8027; §§5.26–5.29; 5.6; 5.51.
- **Traceability:** DD-010, DD-013; EIR-001–006, NFR-034, NFR-038. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Frontend and backend need stable, testable contracts.

#### Decision and boundaries

**Original selection:** REST API and OpenAPI documentation.

**Effective scope (source-supported):** HTTPS JSON REST /api/v1; explicit lifecycle commands, structured errors,
correlation, documented pagination and OpenAPI with generated client as planned. Exact money strings, server validation.

#### Alternatives and provenance

Source excludes GraphQL as unnecessary for current workflows. Proposed comparison: RPC-first interface without resource
contracts (different coupling); not historically evaluated.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.26 selects REST conventions and OpenAPI; §5.6 states current
workflows can be expressed with REST rather than GraphQL.

#### Positive consequences — elaboration

A versioned resource contract supports predictable integration, generated clients and contract testing.

#### Negative consequences and trade-offs — elaboration

DTOs, errors, status codes and compatibility need maintenance; the original endpoint list alone is not an executable contract.

#### Validation plan and evidence — planned

Validate generated OpenAPI and client, request/response conformance, authentication, authorization and
operation-specific idempotency as features are implemented. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if an approved client or workflow need cannot be met cleanly by the existing REST contract.

#### Unresolved decisions and dependencies

124 logical operations; missing endpoint candidates/DTOs remain unresolved, executable OpenAPI not created.

<a id="section-05-identity-access"></a>

## 05. Identity & Access

<a id="adr-011"></a>

### ADR-011 — Server-side opaque sessions

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8028; §§5.5; 5.30–5.31; 5.33.
- **Traceability:** DD-006; NFR-006–011, NFR-047, INV-026–027. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Browser application needs revocation and current access checks.

#### Decision and boundaries

**Original selection:** Server-side opaque sessions.

**Effective scope (source-supported):** Opaque random token; hashed token stored in PostgreSQL; Secure HttpOnly
host-only SameSite Lax cookies, independent CSRF, separate customer/staff/guest audiences, expiry/rotation/revalidation
as specified in SEC.

#### Alternatives and provenance

Source: JWT access/refresh tokens; immediate revocation and current permission checks favor sessions.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.30 and §5.5 favor server-side sessions for immediate
revocation and browser-focused security.

#### Positive consequences — elaboration

A server-side session record permits expiry, revocation and audience-specific checks without trusting claims until token
expiry.

#### Negative consequences and trade-offs — elaboration

Database lookups, cleanup, CSRF protection and cookie configuration need careful implementation.

#### Validation plan and evidence — planned

SPIKE-006: verify login, rotation, expiry, customer/staff/guest separation, CSRF and revocation including concurrent
sensitive actions. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen when measured session workload or approved new client requirements justify another session architecture.

#### Unresolved decisions and dependencies

CSRF mechanism, guest proof binding and revocation race pending; no authorization widening.

<a id="adr-012"></a>

### ADR-012 — RBAC with resource-scoped authorization

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8029; §§4.43–4.44; 5.32–5.33.
- **Traceability:** DD-006; FR-084, FR-085, NFR-008, NFR-047, INV-026–029; CR-007. (additional associations are
  analytical links, not verification evidence).

#### Context and drivers — elaboration

Staff duties and resource ownership vary; coarse admin role insufficient.

#### Decision and boundaries

**Original selection:** RBAC with resource-scoped authorization.

**Effective scope (source-supported):** Deny by default, explicit roles and permissions plus resource/ownership, current
state and account/session guards; independent owner-authorized approval for privileged grants; audit. AUT normative
permissions remain authoritative.

#### Alternatives and provenance

Source distinguishes role and resource checks; proposed comparison: single admin role, pure role-only check, full policy
engine. None recorded as a formal comparative selection.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §4.43–4.44 and §5.32 require role permissions plus resource
ownership, status and operation-specific guards.

#### Positive consequences — elaboration

Explicit scope helps enforce least privilege, accountability and separate business responsibilities.

#### Negative consequences and trade-offs — elaboration

Authorization rules require negative-path tests and ongoing resource/action maintenance; roles cannot bypass domain invariants.

#### Validation plan and evidence — planned

SPIKE-006: test unauthorized resources, revoked privileges, candidate-denied actions, role escalation, approval
separation and audit. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen on a demonstrated policy-expression problem or approved organizational change, never simply to ease implementation.

#### Unresolved decisions and dependencies

19 candidate grants stay denied until explicit approval; no service-account bypass or assumed owner wildcard.

<a id="adr-013"></a>

### ADR-013 — Staff TOTP-based MFA

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8030; §§5.5; 5.30; 5.33; 4.44.
- **Traceability:** DD-006; NFR-016, NFR-015, AUTH-007. (additional associations are analytical links, not verification
  evidence).

#### Context and drivers — elaboration

Compromise of staff credentials threatens sensitive operations.

#### Decision and boundaries

**Original selection:** Staff TOTP-based MFA.

**Effective scope (source-supported):** TOTP staff MFA in publicly deployed administration per approved policy; secure
enrollment and session privilege separation; secrets protected and sensitive actions audited.

#### Alternatives and provenance

Source specifies TOTP; proposed comparison: password-only (does not satisfy required MFA), SMS OTP, WebAuthn/passkeys
(different dependency/usability/security tradeoffs). Not previously evaluated.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 and §5.30 select TOTP and AUTH-007 requires applicable
staff MFA. The source records the control, not a full factor comparison.

#### Positive consequences — elaboration

A second factor can protect privileged sessions without requiring an SMS provider.

#### Negative consequences and trade-offs — elaboration

Enrollment, secret protection, clock drift, replay control and recovery introduce security and usability work.

#### Validation plan and evidence — planned

SPIKE-006: validate enrollment, login, challenge expiry, unverified-session denial, recovery and controlled reset.
Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen on demonstrated factor-security or usability problems and only through an approved security change.

#### Unresolved decisions and dependencies

Bootstrap, recovery, replay controls and privileged approval lifecycle unresolved; no bypass.

<a id="section-06-external-integration-reliability"></a>

## 06. External Integration & Reliability

<a id="adr-014"></a>

### ADR-014 — Provider adapter architecture

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8031; §§5.13; 5.34–5.36; 5.39.
- **Traceability:** DD-007, DD-012; NFR-019, NFR-020, EIR-001–006. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

External providers fail or differ; deterministic local testing required.

#### Decision and boundaries

**Original selection:** Provider adapter architecture.

**Effective scope (source-supported):** Provider adapters separate business semantics from payment/courier/notification
and storage implementation where applicable; explicit capabilities and normalized outcomes; external calls outside local
transactions.

#### Alternatives and provenance

Source selected Adapter pattern and mock/sandbox providers. Proposed comparison: inline provider-specific calls;
provider-wide orchestration service (unneeded distributed boundary).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.13 and §5.34–5.36 select adapters for integration boundaries
and normalized provider interactions.

#### Positive consequences — elaboration

Mock and actual integration variants can share a business interface; provider-specific failure semantics remain localized.

#### Negative consequences and trade-offs — elaboration

Adapter fidelity, capability mismatches and unknown outcomes must be handled explicitly; abstraction does not guarantee
interoperability.

#### Validation plan and evidence — planned

SPIKE-004/005/007: exercise adapter contracts, deterministic faults, supported capabilities and safe reconciliation.
Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen with a verified provider change or evidence that existing boundaries cannot express required outcomes.

#### Unresolved decisions and dependencies

Exact method signatures and provider capabilities pending; no live integration permission.

<a id="adr-015"></a>

### ADR-015 — Mock payment and SSLCOMMERZ sandbox

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8032; §§5.34; 5.36; 4.45; 7.15.
- **Traceability:** DD-007, DD-012; FR-032–037, FR-039, EIR-001, EIR-005, EIR-006, NFR-014, NFR-019; CR-001. (additional
  associations are analytical links, not verification evidence).

#### Context and drivers — elaboration

Portfolio must show online payments safely and test failure cases without real money.

#### Decision and boundaries

**Original selection:** Mock payment and SSLCOMMERZ sandbox.

**Effective scope (source-supported):** MockPaymentProvider for local/CI/fault tests; SSLCommerzSandboxProvider for
integration demo. Verify amount/currency/reference independently; preserve late/excess transactions and reconcile
unknown outcomes. Live disabled.

#### Alternatives and provenance

Source uses mock and sandbox together; live provider explicitly disabled. Proposed comparison: mock-only (less
integration evidence) or sandbox-only (network-dependent tests).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.34 selects mock payment and SSLCOMMERZ sandbox, and excludes
real payment in portfolio demonstrations.

#### Positive consequences — elaboration

Mock tests are repeatable; the sandbox can provide bounded integration evidence without real customer funds.

#### Negative consequences and trade-offs — elaboration

Credentials and supported refund/verification operations are unknown until tested; sandbox success is not commercial approval.

#### Validation plan and evidence — planned

SPIKE-004: initiate and independently validate a payment; record applicable refund query support, replay, mismatch, late
success and timeout handling. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen after actual sandbox limitations are documented, or before any separately approved live-payment proposal.

#### Unresolved decisions and dependencies

Access, refund support, query semantics, webhook verification and credentials pending; mock cannot prove real capability.

<a id="adr-016"></a>

### ADR-016 — Mock/manual courier integration

**Current decision (11 December 2026):** Use Pathao sandbox with mock/manual fallback. Sandbox capabilities remain subject to integration testing; live dispatch is excluded.

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8033; §§5.35; 4.26; 4.47.
- **Traceability:** DD-007, DD-012; FR-049–054, FR-038, EIR-002, INV-015, INV-022; CR-003. (additional associations are
  analytical links, not verification evidence).

#### Context and drivers — elaboration

Fulfillment, delivery, RTO and settlement require repeatable demo without live courier credentials.

#### Decision and boundaries

**Original selection:** Mock/manual courier integration.

**Effective scope (source-supported):** MockCourierProvider plus authorized manual workflow for consignment details,
verified booking/lookup/tracking/cancellation and settlement import as supported; separate physical handover from
booking.

#### Alternatives and provenance

Source: live provider deferred; Pathao, Steadfast and REDX named only as future candidates. Proposed comparison:
mock-only vs manual-only.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.35 selects mock and authorized manual courier workflows;
live carrier integration is deferred.

#### Positive consequences — elaboration

Simulated fulfillment and exceptions can be exercised without live contracts; manual evidence can support operational demonstration.

#### Negative consequences and trade-offs — elaboration

Manual mistakes and incomplete or duplicate events can create mismatches; restricted permissions and reconciliation
remain necessary.

#### Validation plan and evidence — planned

Test mock booking, timeout/reconciliation, duplicate events, actual handover guards, RTO and COD settlement matching.
Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen only with verified carrier capabilities and separately approved commercial integration or demonstrated simulation
limitations.

#### Unresolved decisions and dependencies

Manual action scopes unresolved where AUT candidates denied; external carrier features unverified.

<a id="adr-017"></a>

### ADR-017 — Transactional Outbox

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8034; §§5.21; 5.37–5.38.
- **Traceability:** DD-001, DD-007; FR-028, FR-055, NFR-017–020, INV-030. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

A committed business change must not lose required downstream events on crash.

#### Decision and boundaries

**Original selection:** Transactional Outbox.

**Effective scope (source-supported):** Persist outbox event with domain change in one local transaction; dispatcher
creates deduplicated jobs and marks dispatch in one transaction. Keep reservation/order synchronous.

#### Alternatives and provenance

Source explicitly selects transactional outbox. Proposed comparison: direct send after commit (loss gap), send before
commit (phantom side effects), external CDC relay (extra ops).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.37 describes a domain change and outbox insert in one
transaction, then atomic deduplicated job creation and dispatched marking.

#### Positive consequences — elaboration

Committed event intent survives process crashes and notifications do not invalidate the purchase.

#### Negative consequences and trade-offs — elaboration

Dispatch lag, duplicate delivery, event schema and retention require monitoring and recovery; exactly-once delivery is
not promised.

#### Validation plan and evidence — planned

SPIKE-003/005: inject failures before commit, after commit and during dispatch; confirm rollback or recoverable
deduplicated effects. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen on measured dispatch or retention constraints after testing the selected local outbox.

#### Unresolved decisions and dependencies

Outbox scheduling ownership, event versioning and cleanup policy still open; no split distributed transaction.

<a id="adr-018"></a>

### ADR-018 — PostgreSQL-backed durable background jobs

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8035; §§5.5–5.6; 5.37; 5.53.
- **Traceability:** DD-007, DD-011; NFR-018–020, NFR-041. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Expiry, notification and reconciliation must survive restarts without extra infrastructure.

#### Decision and boundaries

**Original selection:** PostgreSQL-backed durable background jobs.

**Effective scope (source-supported):** PostgreSQL-backed durable jobs, short SKIP LOCKED claim, lease token/expiry,
external call outside transaction, fenced completion, bounded retry/reconciliation/dead letter, at-least-once delivery.

#### Alternatives and provenance

Source: Redis + BullMQ, RabbitMQ; lower initial operational overhead favored.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 explicitly favors PostgreSQL jobs over Redis + BullMQ or
RabbitMQ for lower initial operational complexity; §5.37 defines leasing and at-least-once semantics.

#### Positive consequences — elaboration

Durable scheduled work can reuse the authoritative database without another broker service.

#### Negative consequences and trade-offs — elaboration

Jobs share database capacity; expired leases, fencing, retry scheduling and operational review require disciplined implementation.

#### Validation plan and evidence — planned

SPIKE-005: interrupt a worker after an external operation, restart, reclaim expired leases and reject stale completion;
prove safe deduplication. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if measured backlog, database contention or availability needs exceed the proven queue design.

#### Unresolved decisions and dependencies

Lease schema, scheduling ownership, retry limits and operator redrive decisions remain unresolved.

<a id="adr-019"></a>

### ADR-019 — Idempotent business operation processing

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8036; §§5.25; 5.21; 5.34–5.38; 4.49.
- **Traceability:** DD-003; FR-030, NFR-018, INV-006, INV-018; CR-006. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

Repeated submissions, callbacks and worker retries must not duplicate effects.

#### Decision and boundaries

**Original selection:** Idempotent business operation processing.

**Effective scope (source-supported):** Scope identity by principal/operation/key and canonical request hash; same key
different payload 409, same operation replay prior result. Commit identity with effect; unique provider/operation refs,
reconcile unknown external result.

#### Alternatives and provenance

Source contrasts new vs existing operation, warns against blind retry. Proposed comparison: client-only duplicate
prevention or unscoped dedup key (insufficient).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.25 defines operation-scoped idempotency, request identity
and conflict behavior; §4.49 extends the principle to guest cart merging.

#### Positive consequences — elaboration

Repeated checkout, events and jobs can avoid duplicate committed effects, and prior outcomes remain accountable.

#### Negative consequences and trade-offs — elaboration

Canonicalization, retention, competing requests and replay authorization need precise contracts; external effects still
require reconciliation.

#### Validation plan and evidence — planned

Test identical concurrent checkout, different payload conflict, duplicate stock/callback/cart/refund operations,
uncertain external outcomes and cross-principal replay denial. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if observed collisions, retention requirements or provider capabilities demand a revised idempotency contract.

#### Unresolved decisions and dependencies

Canonicalization, expiry/in-progress behavior and provider key support unresolved. No replays leaking another
principal's data.

<a id="section-07-media-discovery-delivery-engineering"></a>

## 07. Media, Discovery & Delivery Engineering

<a id="adr-020"></a>

### ADR-020 — S3-compatible media storage

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8037; §§5.5; 5.39; 5.48.
- **Traceability:** DD-006, DD-011; NFR-047, NFR-048; EIR-004, EIR-005. (additional associations are analytical links,
  not verification evidence).

#### Context and drivers — elaboration

Public merchandising media and private evidence need separate access and recoverability.

#### Decision and boundaries

**Original selection:** S3-compatible media storage.

**Effective scope (source-supported):** S3-compatible off-host object storage with generated immutable keys, private
staging, validate/transform, approved public promotion and authorized short-lived private URLs; DB metadata only.

#### Alternatives and provenance

Source rejects binary columns and separates app filesystem from media. Proposed comparison: local volume or database
blobs (coupled storage/recovery); dedicated media SaaS (cost).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 and §5.39 separate product media and private evidence from
application filesystem/database binary storage.

#### Positive consequences — elaboration

Object keys and metadata support independent media lifecycle and separate public/private access.

#### Negative consequences and trade-offs — elaboration

Storage availability, private link expiry, orphan cleanup and backup coordination introduce additional operational responsibilities.

#### Validation plan and evidence — planned

SPIKE-007: verify permitted uploads, invalid-media rejection, public/private isolation, signed-link expiry, failed
attachment cleanup and recovery. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if measured cost, security or provider limitations cannot be addressed with the selected compatible storage model.

#### Unresolved decisions and dependencies

Bucket/provider, scan details, cleanup scheduling, upload authorization and retention mechanics remain open.

<a id="adr-021"></a>

### ADR-021 — PostgreSQL-based product search

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8038; §§5.6; 5.40–5.42.
- **Traceability:** DD-008, DD-009; FR-010–014, NFR-002, NFR-031. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Initial ~2,000-product catalog needs discoverability without extra search service.

#### Decision and boundaries

**Original selection:** PostgreSQL-based product search.

**Effective scope (source-supported):** PostgreSQL full-text/normalized text and pg_trgm, relational variant filters and
deterministic cursor; evaluate Bengali normalization, not guarantee stemming. Checkout stays authoritative.

#### Alternatives and provenance

Source excludes Elasticsearch initially; PostgreSQL search selected. Proposed comparison: simple LIKE-only baseline
(limited relevance), dedicated engine later if measured need.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.6 states the initial 2,000-product catalog can start with
PostgreSQL; §5.40 selects database search and trigram indexing.

#### Positive consequences — elaboration

Search can use the same authoritative catalog with fewer deployed services and relational variant filters.

#### Negative consequences and trade-offs — elaboration

Relevance, Bengali normalization, indexing and query plans need validation; search results do not replace authoritative
checkout checks.

#### Validation plan and evidence — planned

Benchmark accepted data/workload, inspect query plans, check multilingual relevance, filters, stable pagination and
publication revalidation. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen when measured relevance, latency or scaling failures justify a dedicated search service.

#### Unresolved decisions and dependencies

Exact indexing, locale normalization, ranking and cache invalidation unresolved.

<a id="adr-022"></a>

### ADR-022 — Docker Compose initial deployment

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8039; §§5.5–5.6; 5.43–5.46; 7.15.
- **Traceability:** DD-011, DD-013, DD-014; NFR-022, NFR-038–039, NFR-042–045. (additional associations are analytical
  links, not verification evidence).

#### Context and drivers — elaboration

Reproducible low-overhead single-host portfolio deployment.

#### Decision and boundaries

**Original selection:** Docker Compose initial deployment.

**Current decision (11 December 2026):** Nginx replaces Caddy as the selected reverse proxy.

**Historical source scope:** Docker Compose initial web/API/worker/PostgreSQL with Caddy reverse proxy,
private DB network and persistent volume, off-host media/backups; separate migration step and controlled deployment.

#### Alternatives and provenance

Source excludes Kubernetes initially; starting single-host, managed or separate DB considered if budget permits.
Proposed contrast: manually installed services or managed platform (different tradeoffs).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 favors Docker for consistent environments; §5.43–5.46
define initial deployment and §5.6 excludes Kubernetes at the current scale.

#### Positive consequences — elaboration

Repeatable containers and private service networking simplify local and initial demo operation.

#### Negative consequences and trade-offs — elaboration

Single-host availability and capacity limits remain; migrations and persistent state need explicit recovery.

#### Validation plan and evidence — planned

SPIKE-008: start containers, verify communication/health, test migration, deployment and restore; benchmark actual
sizing. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen on measured capacity, availability or isolation needs, not solely because orchestration tools are available.

#### Unresolved decisions and dependencies

Hosting choice, sizing, hardening, secrets and recovery evidence pending; 99.5% is target not achievement.

<a id="adr-023"></a>

### ADR-023 — pnpm workspace monorepo

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8040; §§5.5; 5.51; 7.6–7.7.
- **Traceability:** DD-010, DD-011, DD-013; NFR-034, NFR-039. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Single developer needs shared tooling and synchronized contracts across web/API.

#### Decision and boundaries

**Original selection:** pnpm workspace monorepo.

**Effective scope (source-supported):** pnpm workspace monorepo, apps/web and apps/api, packages/contracts and
packages/config, infra and tests, one lockfile; approved lean docs tree.

**Owner decision (11 December 2026):** Add Turborepo for workspace task orchestration alongside pnpm. pnpm remains the
package manager and workspace authority. Turborepo is not yet installed or configured; task execution and caching
remain unverified. This addition does not change package boundaries or replace the original workspace selection.

#### Alternatives and provenance

Source selects workspace layout. Proposed comparison: multi-repo (cross-repo coordination), alternative npm/yarn
workspaces (different tooling). Not a historical evaluation.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 selects pnpm workspaces; §5.51 defines apps, shared
packages, infrastructure and tests. The source records layout rather than a package-manager comparison.

#### Positive consequences — elaboration

One repository and lockfile support synchronized contract changes and shared tooling.

#### Negative consequences and trade-offs — elaboration

Dependency direction, package exports and CI workspace boundaries need maintenance; physical module layout remains unresolved.

#### Validation plan and evidence — planned

SPIKE-001: reproducible install and builds, generated client compatibility, secret isolation and independent app/worker
entrypoints. For Turborepo, verify task selection and dependency ordering, cache hits and invalidation, output
restoration,
environment-sensitive builds, and nonzero failure propagation. Development tasks must not cache long-running processes;
integration tests depending on external state must not reuse stale results. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if independent team or release requirements justify a different repository/package structure.

#### Unresolved decisions and dependencies

Module/folder mismatches and exact package configuration pending. Do not introduce new orchestration tools without ADR.

<a id="adr-024"></a>

### ADR-024 — GitHub Actions CI/CD

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8041; §§5.5; 5.46; 7.51.
- **Traceability:** DD-013; NFR-035–039, NFR-015. (additional associations are analytical links, not verification evidence).

#### Context and drivers — elaboration

Repeatable verification and controlled demo releases required.

#### Decision and boundaries

**Original selection:** GitHub Actions CI/CD.

**Effective scope (source-supported):** GitHub Actions PR checks, static checks, unit/real PostgreSQL integration,
security scans, versioned immutable images, staging controlled migration, approval and backup verification before demo
deployment.

#### Alternatives and provenance

Source selects GitHub Actions and pipeline. Proposed comparison: manual-only deployment (weak evidence), other CI
platforms (migration cost).

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.5 selects GitHub Actions; §5.46 and §7.51 specify automated
verification and controlled release.

#### Positive consequences — elaboration

Automated gates and versioned artifacts enable repeatable release evidence.

#### Negative consequences and trade-offs — elaboration

Runner configuration, secrets, flaky tests, migrations and rollback must be maintained; a pipeline specification is not
an executed pipeline.

#### Validation plan and evidence — planned

Demonstrate failing checks block release, generate versioned images, rehearse staging migration/smoke checks and
verified recovery. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if measured platform cost, security or reliability constraints materially impede controlled delivery.

#### Unresolved decisions and dependencies

Workflow files, scan configuration, credentials and environment approval implementation pending; no claim CI ran.

<a id="section-08-financial-valuation-recovery"></a>

## 08. Financial Valuation & Recovery

<a id="adr-025"></a>

### ADR-025 — Moving weighted-average inventory cost

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8042; §§5.17 Schema D; 5.21; 5.23; 4.50.
- **Traceability:** DD-005; DR-010, DR-015, INV-007, INV-020; CR-008. (additional associations are analytical links, not
  verification evidence).

#### Context and drivers — elaboration

Inventory valuation and purchase-time cost needed for gross profit and return adjustments.

#### Decision and boundaries

**Original selection:** Moving weighted-average inventory cost.

**Effective scope (source-supported):** Moving weighted-average current cost at SKU level; update under stock balance
lock, preserve purchase-time applicable cost snapshot; reverse COGS only on eligible sellable restoration.

#### Alternatives and provenance

Source selects weighted-average. Proposed comparison: FIFO (lot tracking), specific identification (unit tracking),
standard cost (variance tracking). No documented comparative cost analysis.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.17 selects moving weighted-average cost and purchase-time
snapshots; §4.50 defines cost recognition and eligible reversal.

#### Positive consequences — elaboration

SKU-level costing is consistent with the single-warehouse model and provides preserved cost facts for reporting.

#### Negative consequences and trade-offs — elaboration

Exact rounding/residual handling, returns and damaged-stock write-off representation still require design; no statutory
accounting claim.

#### Validation plan and evidence — planned

Verify receiving/concurrent cost updates, deterministic rounding, purchase snapshot integrity and eligible
sellable-return reversal. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if approved lot-level valuation or commercial accounting review requires a different costing policy.

#### Unresolved decisions and dependencies

Precise averaging denominator, residual rounding, return cost restoration and write-off representation unresolved. Do
not invent accounting rules.

<a id="adr-026"></a>

### ADR-026 — Off-host encrypted backups

- **Decision status:** Accepted baseline (Phase 05).
- **Evidence status:** Pending.
- **Source:** register line 8043; §§5.48; 5.45; 7.52; 4.51.
- **Traceability:** DD-014; NFR-042–045, NFR-048. (additional associations are analytical links, not verification evidence).

#### Context and drivers — elaboration

Single-host failure must not destroy authoritative commerce records.

#### Decision and boundaries

**Original selection:** Off-host encrypted backups.

**Effective scope (source-supported):** Daily encrypted off-host database backups, rolling 7 daily + 4 weekly,
recoverable object storage, target RPO ≤24h/RTO ≤4h; restore rehearsal, compatible app and external reconciliation.

#### Alternatives and provenance

Source requires off-host copies; proposed contrast: local-only backup (correlated failure), managed/PITR backup
(possible future improvement). Not historical evaluation.

#### Rationale

**Source rationale / selection evidence (paraphrased):** §5.48 explicitly requires encrypted off-host copies and
rehearsal; it notes external payment effects are not reversed by database restoration.

#### Positive consequences — elaboration

Independent copies reduce correlated host-loss risk and permit recovery of committed business records.

#### Negative consequences and trade-offs — elaboration

Encryption keys, retention, restore compatibility, media consistency and external reconciliation require operating procedures.

#### Validation plan and evidence — planned

Restore database and recoverable media in a separate environment; measure RPO/RTO and verify order, stock, payment and
refund invariants. Evidence: not yet available.

#### Revisit criteria — proposed analytical triggers

Reopen if measured recovery misses approved targets or commercial retention obligations change.

#### Unresolved decisions and dependencies

Backup provider, key custody, restore tooling and commercial retention pending; backups alone not proven recovery.

<a id="section-09-cross-cutting-validation"></a>

## 09. Cross-cutting Validation

### 09.1 Design drivers (original §5.3)

The following drivers remain the basis for architecture decisions; they are not evidence of implementation.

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

### 09.2 Technical spikes (original §5.54)

All eight experiments are planned, not completed.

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

### 09.3 Planning timeboxes (original §7.15)

Timeboxes are estimates. SPIKE-001–003 are early blockers. The other spikes must precede relevant features. A failed or
inconclusive result requires review, not a success label.

| Spike ID | Experiment | Timebox | Completion evidence |
| --------- | ----------------------------------- | ------- | ------------------------------------------------- |
| SPIKE-001 | Framework and runtime compatibility | 5h | Working build with pinned dependencies |
| SPIKE-002 | PostgreSQL concurrent reservations | 6h | Passing last-item concurrency test |
| SPIKE-003 | Cross-module transaction context | 5h | Verified full rollback |
| SPIKE-004 | SSLCOMMERZ sandbox | 8h | Verified integration capabilities and limitations |
| SPIKE-005 | Durable job failure recovery | 8h | Worker restart and deduplication evidence |
| SPIKE-006 | Sessions, MFA and RBAC | 8h | Authentication and revocation demonstration |
| SPIKE-007 | S3-compatible object storage | 5h | Secure public/private media tests |
| SPIKE-008 | Docker deployment | 5h | Running containers and health checks |
| **Total** | | **50h** | |

### 09.4 Critical design verification scenarios (original §5.50)

These 14 scenarios complement the 12-row requirements-to-design subset. No actual tests have run.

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

### 09.5 Requirements-to-design traceability (original §5.56)

This is the original subset, not a full RTM.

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

### 09.6 Technical risk snapshot (original §5.53)

Historical design risks retained for context; the planned Document 19 will own live tracking.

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

### 09.7 Audit findings and disposition

IDs are blueprint-local. “Documented” means the design concern is recorded, not that its implementation is complete. For
all open technical gates below, the owner remains Project Owner; resolve at the named stage with evidence.

| Finding | Severity | Related ADR | Evidence / gap | Handling and remaining gate | Disposition |
| ------- | -------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| ADR-A01 | Medium | 001–026 | Only one complete narrative in §5.52 | Preserve all original titles, ADR-001 full example and source anchors; elaborate 25 other records without pretending historical narratives exist. | Documented; no runtime verification claimed |
| ADR-A02 | High | 001–026 | Accepted architecture versus validated implementation conflated easily | Separate accepted selection, narrative approval and evidence status; leave all spike results pending unless evidence exists. | Documented; no runtime verification claimed |
| ADR-A03 | Medium | 002, 007, 008, 009, 012–014, 017, 019, 020, 023–026 | Not all alternatives explicitly recorded | Label new comparison as proposed analysis, avoid claims of previous evaluation or rejection. | Documented; no runtime verification claimed |
| ADR-A04 | High | 001, 004, 006 | Checkout/Orders orchestration ownership and transaction propagation unresolved | Preserve shared local ACID boundary; resolve owner and transaction handle before first commerce slice (SPIKE-003). | Open implementation / validation gate |
| ADR-A05 | Medium | 001, 004, 023 | Logical module register and folder sketch differ | Keep accepted 19 module responsibilities; resolve physical layout with SDD and engineering standards; no stealth module split. | Open implementation / validation gate |
| ADR-A06 | High | 002–006, 023 | Exact framework/runtime/ORM compatibility not tested | Pin tested versions only after SPIKE-001; no current-version research implied. | Open implementation / validation gate |
| ADR-A07 | High | 005, 006, 008, 009 | Schema candidates not executable; ORM cannot enforce all cross-row rules | Versioned SQL and transactional validation; DBD/schema own physical details. | Open implementation / validation gate |
| ADR-A08 | High | 007, 025 | Minor-unit allocation and average-cost residual policy incomplete | Preserve approved rounding and snapshots; resolve deterministic residual mechanics before financial features. | Open implementation / validation gate |
| ADR-A09 | High | 008, 009 | Global lock order beyond sorted SKU IDs absent | Design and test lock graph, deadlock retry and cancel/dispatch/refund/return races; no network calls under lock. | Open implementation / validation gate |
| ADR-A10 | High | 010 | 124 operations are logical contracts; gaps in mandatory policy admin and other endpoints | API candidates/DTOs remain pending; OpenAPI generated/validated during feature implementation. | Open implementation / validation gate |
| ADR-A11 | High | 011, 013 | Session scopes, CSRF, guest proof and MFA bootstrap/recovery incomplete | SEC owns controls; validate via SPIKE-006 and explicit recovery design. | Open implementation / validation gate |
| ADR-A12 | Critical | 012, 013, 016 | Candidate permission assignments not approved | Deny 19 candidate grants; no implied grant through adapter, owner role or worker. Explicit decision needed before relevant action enabled. | Open implementation / validation gate |
| ADR-A13 | High | 009, 011, 012 | Permission revocation race and privileged approval order unresolved | Test current scope at action boundary; approval lifecycle separate; do not assume precise locking solution. | Open implementation / validation gate |
| ADR-A14 | High | 014–016 | Provider capability and access not verified | Mock and sandbox remain selected; record supported/unsupported operations in SPIKE-004; live payment/courier deferred. | Open implementation / validation gate |
| ADR-A15 | High | 008, 015, 018, 019 | Online payment timeout risks unsafe release or retry | CR-001: 15-min initiation deadline, 5-min reconciliation, 60-min escalation; no automatic release on unknown outcome; do not reopen terminal cancelled. | Open implementation / validation gate |
| ADR-A16 | High | 009, 015, 016, 019 | Refund and courier timeout can duplicate external side effects | Reconcile by accountable references; verify current state and committed refund balance; no blind repeat. | Open implementation / validation gate |
| ADR-A17 | High | 017, 018 | Outbox/queue ownership and lease-fencing details not finalized | Preserve atomic outbox dispatch and at-least-once model; resolve scheduling, dedup, lease token and recovery mechanics in SPIKE-005. | Open implementation / validation gate |
| ADR-A18 | High | 019 | Idempotency canonicalization, expiry and replay contract incomplete | Define key scope, canonical request hash, concurrent/in-progress behavior, retention and safe prior result replay; API/DBD own exact representation. | Open implementation / validation gate |
| ADR-A19 | High | 020 | Private staging, media attach, cleanup and authorization need validation | SPIKE-007; verify signed URL access, metadata consistency, invalid format rejection and orphan recovery. | Open implementation / validation gate |
| ADR-A20 | Medium | 003, 021 | Search relevance, Bengali matching and cache invalidation unproven | Benchmark with accepted dataset; keep checkout fresh and private data isolated; no Bengali stemming or performance claim. | Open implementation / validation gate |
| ADR-A21 | High | 022, 026 | Single-host risk and sizing untested | SPIKE-008 plus load/restore evidence; avoid claiming HA or 99.5% achieved. | Open implementation / validation gate |
| ADR-A22 | High | 024 | Release workflow, migration recovery and scanning not implemented | Engineering Standards/Operations own workflows and gates; require staged migration and recovery evidence. | Open implementation / validation gate |
| ADR-A23 | High | 026 | Backup scheduling does not prove RPO/RTO | Rehearse restore, validate app/media and reconcile external outcomes; preserve recovery measurements. | Open implementation / validation gate |
| ADR-A24 | High | 025, 026 | Commercial accounting, retention and compliance unresolved | Portfolio-only assumptions; review before commercial launch; no legal/commercial readiness claim. | Open implementation / validation gate |
| ADR-A25 | Medium | 001–026 | Design risks and live tracking could be duplicated | ADR holds decision rationale and revisit triggers; Document 19 owns live risk/issue/decision tracking. | Documented; no runtime verification claimed |
| ADR-A26 | Medium | 001–026 | Source traceability subset is not full RTM | Preserve 12 original design verification rows; map ADRs to relevant drivers/requirements; Document 20 maintains full traceability. | Documented; no runtime verification claimed |
| ADR-A27 | Medium | 003, 010, 012, 021 | Enhancement choices may be mistaken for mandatory scope | Keep 86/11/3 FR priorities, 56 logical UI views not routes, FR-094 mandatory policy publication/management independent of optional CMS. | Documented; no runtime verification claimed |
| ADR-A28 | Medium | 001–026 | Architecture growth could add needless infrastructure | Retain original exclusions and revisit only with evidence and owner approval; no new ADR/stack selection here. | Documented; no runtime verification claimed |

### 09.8 Outstanding dependency ownership

The following gates carry forward; none has been closed by document approval.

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

The above are unresolved technical issues, not a blanket authorization to choose implementations. Candidate role grants
remain denied even after Document 13 narrative approval. Decisions that affect behavior or permission must follow the
appropriate change governance process.

### 09.9 Evidence and decision review

For each experiment capture the actual environment and dependency versions, input dataset, test command or reproducible
procedure, expected and observed result, relevant issue/PR or artifact, and owner review. Report failed/inconclusive
results explicitly. Do not claim a performance, security, recovery or compatibility target from a specification or a
successful mock alone. Review an ADR when its revisit criteria are met; preserve its accepted selection until an
approved superseding decision exists. The 19 candidate authorization grants remain unapproved and denied.

<a id="section-10-change-control-approval"></a>

## 10. Change Control & Approval

To introduce a new or superseding ADR, assign the next unused ID, state context and constraints, distinguish evidence
from assumptions, compare alternatives, record the proposed decision, consequences, dependencies, requirement/security
impact, validation plan and revisit criteria. Obtain owner approval, link the affected previous record and update the
index. Preserve prior rationale; do not renumber. If a requirement, policy or permission is affected, obtain the
corresponding explicit approval before implementation. A completed spike alone does not authorize such a change.

Maintain this consolidated file for the original 26 records. Future decisions can be appended or placed in individual
`ADR-NNN-short-title.md` files linked from this index. Keep source of truth in the appropriate design document or
executable artifact; avoid copying schemas and contracts here. Link living risk tracking and test evidence when
available.

**Collection approval:** Approved. Underlying Phase 05 selections remain accepted. No new architecture selection,
package pin, permission grant, financial convention or provider approval has been made by this collection.

<a id="section-appendix-a-source-traceability"></a>

## Appendix A — Source Traceability

| Source | Content |
| ---------------------------------- | ----------------------------------------------------------------------------------------------- |
| `SHAAJ.md` §5.52, lines 8018–8043 | 26 exact original decision titles; order matches index |
| §5.52, lines 8047–8092 | ADR-001 complete narrative, historically Proposed — Pending Approval; subsequently accepted |
| §5.3–5.6 | Drivers, architecture comparison, stack rationale, recorded alternatives, excluded technologies |
| §5.7–5.14 | Module and application boundaries, patterns |
| §5.15–5.25 | Persistence, finance, transactions and idempotency |
| §5.26–5.29 | API conventions and contracts |
| §5.30–5.33 | Session, authorization and threat controls |
| §5.34–5.36 | External integration |
| §5.37–5.38 | Outbox, jobs and domain events |
| §5.39–5.42 | Media, search, cache and performance |
| §5.43–5.48 | Deployment and recovery |
| §5.49–5.56 | Test strategy, repository, ADRs, risks, spikes and traceability |
| §4.45–4.51, §4.58 | Approved behavior and CR-001–008 |
| §7.15, §7.51–7.55 | Timeboxes, release/change governance |
| Phase 05 owner approval, line 8426 | Acceptance of technical baseline |

### A.1 Recorded alternative comparisons

The following are the six comparisons actually recorded in §5.5, translated into English where necessary; all other
comparisons in reconstructed records are labelled analytical unless source-supported.

| Selected | Alternatives | Recorded rationale (English paraphrase) |
| --------------- | --------------------------- | ------------------------------------------------------- |
| Next.js | Vite + React SPA | Public catalog SEO and rendering support |
| NestJS | Express, Fastify standalone | Structured backend organization |
| PostgreSQL | MySQL, MongoDB | Relational commerce model and transaction requirements |
| Prisma | Drizzle, TypeORM, raw SQL | Developer productivity with controlled SQL escape hatch |
| Server sessions | JWT access/refresh tokens | Immediate revocation and browser-focused security |
| PostgreSQL jobs | Redis + BullMQ, RabbitMQ | Lower initial operational complexity |

### A.2 Initial exclusions (original §5.6, English paraphrase)

| Technology | Reason |
| ------------- | -------------------------------------------------------------- |
| Kubernetes | Unnecessary orchestration at current deployment scale |
| Kafka | No large-scale event-streaming requirement |
| Elasticsearch | Initial 2,000-product catalog can use PostgreSQL |
| Redis | Not needed until a measured bottleneck justifies it |
| GraphQL | Current workflows can be expressed through REST |
| Microservices | Increased transaction and infrastructure complexity |
| Terraform | Optional for initial single-environment deployment |
| WebSockets | Status refresh and transactional notifications suffice for MVP |

These exclusions are initial scope decisions, not permanent prohibitions.

### A.3 Validation scope and limitations

All 26 original titles and the full ADR-001 narrative are preserved. Other narratives are elaborations, not invented
historical deliberations. No runtime or external provider verification was performed. Proposed technical details and
unapproved grants remain open. The 12 original requirements-to-design rows and 14 original critical verification
scenarios are distinct source tables; both are retained. The 28 blueprint audit findings are carried forward without
claiming unsupported implementation closure.
