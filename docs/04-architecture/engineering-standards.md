# SHAAJ — Engineering Standards

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-ENG-001 |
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

Approval establishes this engineering handbook. Open implementation decisions, candidate permissions and verification
obligations retain their stated status. Architecture selections describe intended behavior; they do not certify
implemented or deployed capabilities.

## Table of Contents

- [1. Principles and Applicability](#1-principles-and-applicability)
  - [1.1 Engineering principles](#11-engineering-principles)
  - [1.2 Requirement levels and exceptions](#12-requirement-levels-and-exceptions)
- [2. Repository and Code Standards](#2-repository-and-code-standards)
  - [2.1 Packages, modules and ownership](#21-packages-modules-and-ownership)
  - [2.2 Types, naming, validation and errors](#22-types-naming-validation-and-errors)
  - [2.3 Dependencies and generated files](#23-dependencies-and-generated-files)
  - [2.4 Toolchain, configuration and secrets](#24-toolchain-configuration-and-secrets)
- [3. Implementation Standards](#3-implementation-standards)
  - [3.1 Frontend and accessibility](#31-frontend-and-accessibility)
  - [3.2 Backend, API and provider adapters](#32-backend-api-and-provider-adapters)
  - [3.3 Data and transactional changes](#33-data-and-transactional-changes)
  - [3.4 Secure engineering and observability](#34-secure-engineering-and-observability)
- [4. Development Workflow](#4-development-workflow)
  - [4.1 Definition of Ready](#41-definition-of-ready)
  - [4.2 Branches, commits and review](#42-branches-commits-and-review)
  - [4.3 Definition of Done and traceability](#43-definition-of-done-and-traceability)
- [5. Verification and Defects](#5-verification-and-defects)
  - [5.1 Test levels, isolation and evidence](#51-test-levels-isolation-and-evidence)
  - [5.2 Checks by change type](#52-checks-by-change-type)
  - [5.3 Quality gates and defect handling](#53-quality-gates-and-defect-handling)
- [6. CI and Release Engineering](#6-ci-and-release-engineering)
  - [6.1 Checks and immutable artifact identity](#61-checks-and-immutable-artifact-identity)
  - [6.2 Migration, deployment and recovery](#62-migration-deployment-and-recovery)
- [7. Templates and Open Conventions](#7-templates-and-open-conventions)
  - [7.1 Review, work item and evidence templates](#71-review-work-item-and-evidence-templates)
  - [7.2 Exception record](#72-exception-record)
  - [7.3 Open conventions and maintenance](#73-open-conventions-and-maintenance)
- [References](#references)

## 1. Principles and Applicability

### 1.1 Engineering principles

Use the simplest design that preserves the approved invariants. Keep module responsibilities explicit; enforce
business rules on the server, not only in the UI. Deliver small vertical slices with continuous testing and review.
Keep reproducible source, configuration, schema, contracts and test evidence as the operational source of truth.
Maintain only the documents affected by a change. Do not add speculative infrastructure or duplicate architecture
abstractions.

| ID | Requirement |
| ------- | ------------------------------------------------------------------------------------------------------------------------- |
| NFR-034 | The codebase shall maintain documented module boundaries and consistent coding conventions. |
| NFR-035 | Business-critical rules shall be covered by automated tests. |
| NFR-036 | Critical end-to-end business workflow tests shall pass before release. |
| NFR-037 | Identified business-logic modules shall achieve at least 80% statement coverage, supplemented by rule and branch testing. |
| NFR-038 | The deployment process shall support automated build, test and controlled release operations. |
| NFR-039 | The repository shall contain sufficient documentation to reproduce the development environment. |

The coverage target is **at least 80% statement coverage of identified business-logic modules**, supplemented by rule
and branch testing. It is not a blanket repository coverage promise. Define the exact measured module paths and
exclusions at kickoff; do not exclude critical branches to manufacture a pass. The test report must state measured
scope, failures and evidence.

### 1.2 Requirement levels and exceptions

These standards apply to application code, schema/migrations, API contracts, infrastructure, tests and project
documentation in this repository. **MUST** denotes a required practice or approved requirement; **SHOULD** denotes a
recommended practice with a recorded reason for departure. **Candidate** identifies a mechanism or configuration that
still needs selection or validation. Examples illustrate intent and do not create executable configuration.

Engineers MUST preserve approved business invariants, explicit grants and release conditions. A technical exception
requires rationale, affected scope, owner, approving decision and review trigger. An exception cannot silently waive a
binding SRS requirement or activate a pending permission. Requirements changes use change control; architecture
changes use ADRs. Exact tool rules live in repository configuration; this handbook defines the governing practice.

## 2. Repository and Code Standards

### 2.1 Packages, modules and ownership

Target responsibility-based organization:

```text
shaaj/
  apps/web/                  # Next.js storefront/admin
  apps/api/                  # NestJS API and worker entrypoints
    prisma/                  # schema, migrations, seed
  packages/contracts/        # generated client/contracts
  packages/config/           # shared tooling configuration
  infra/docker/
  infra/nginx/
  infra/scripts/
  tests/e2e/
  tests/performance/
  doc/01-product/
  doc/02-requirements/
  doc/03-system-analysis/
  doc/04-architecture/
    adr/README.md
    engineering-standards.md
  doc/05-design/
  doc/06-planning/
  doc/07-quality/
  doc/08-operations/
  doc/09-guides/
  doc/10-portfolio/.github/workflows/.env.example
  docker-compose.yml
  pnpm-workspace.yaml
  package.json
  pnpm-lock.yaml
  README.md
```

Modules MUST use public exported interfaces for cross-module commands. Do not import another module's private
persistence to bypass guards or shared transactions. Simple modules SHOULD stay small. Keep complex commerce policies
testable independently of HTTP and ORM. Physical layout is a target, not a claim that every directory exists. Only
configuration, generated artifacts with an agreed policy, safe fixtures and source required to reproduce the project
belong in version control. Exclude secrets, local volumes, caches and private raw evidence.

### 2.2 Types, naming, validation and errors

| Area | Standard / proposed convention |
| --- | --- |
| Type safety | Enable strict TypeScript; use `unknown` at trust boundaries, narrow/validate before use; avoid unreviewed `any` or assertions |
| Naming | PascalCase for types/classes/components; camelCase for values/functions; kebab-case for feature/service files following design examples; database plural snake_case from DBD |
| Formatting | Shared automated formatter/linter with check-only CI mode; editor settings follow repo config |
| Imports | Public module interfaces, no private cross-module persistence imports; explicit alias and cycle rules after bootstrap |
| Error handling | Explicit typed/domain errors mapped once to API problem contract; don't suppress failures or log private payloads |
| Functions | Prefer focused units; names reflect business intent; use comments to explain invariant or non-obvious decision; no arbitrary line-count gate |
| Abstraction | Stronger domain separation for complex modules; simple CRUD stays small; avoid generic repositories/base classes everywhere |
| Async | Await consequential work or record durable intent; no untracked fire-and-forget for financial/inventory operations |
| Money/time | Integer minor units in database; exact arithmetic; API decimal strings of minor units; ISO 8601 timestamps; Asia/Dhaka business periods |
| Configuration | Validate inputs/config at startup and request boundaries; never rely on UI validation |

Candidate conventions are not claims that strict mode, linter or formatter exist. Avoid introducing a new framework,
generic base architecture, arbitrary style mandates or a blanket prohibition on necessary SQL. Exact lint severity,
formatting (quotes, semicolons, indentation), path aliases and test filename patterns will be selected at kickoff and
reflected in actual config. Prefer autoformat rather than manual style review.

### 2.3 Dependencies and generated files

Use pnpm as the workspace package manager and commit the lockfile. Dependency changes MUST identify the owning package
and compatibility/security impact; verify the changed feature and relevant build surface. Do not add another
framework, queue, cache or search service without an architectural need and decision. Generated API clients belong to
the reviewed OpenAPI contract; choose the generator and committed-output policy before client integration. Review
generation drift with contract changes rather than maintaining duplicate handwritten wire models.

Turborepo coordinates package scripts. Its task graph MUST reflect actual workspace dependencies. Cache inputs,
outputs and environment dependencies require verification; long-running development tasks and external-state tests
must not reuse stale cached success. Exact remote-cache policy remains optional. Selected image processing with Sharp
requires its installed runtime/build configuration to be validated before media features.

### 2.4 Toolchain, configuration and secrets

| Topic | Baseline / proposed operationalization | Status and resolution |
| --- | --- | --- |
| Runtime | TypeScript on Node.js 24 LTS; PostgreSQL 18; Next.js App Router, React, NestJS, Prisma; pnpm workspace | Baseline selection, compatibility not proven; SPIKE-001 |
| Package versions | Use declared runtime/package-manager pins and committed pnpm lockfile | Pins exist; verify compatibility of the complete selected toolchain as features are added |
| Installation | Clean local/CI install from locked dependency graph; use the same package manager version | Derived; proposed `pnpm install --frozen-lockfile` verify against the current repository |
| Task orchestration | Turborepo alongside pnpm workspaces | Declared with root task configuration; task graph and cache behavior need runtime verification |
| Shared config | `packages/config` owns shared lint and TS configuration; per-app overrides only when justified | Baseline path; exact config and scripts candidate |
| Contract generation | `packages/contracts` generated typed API client from OpenAPI; regeneration reviewed with contract changes | Baseline; generator, drift check and output policy unresolved |
| Environment setup | Docker Compose local services and Mailpit; mock providers by default; `.env.example` tracked | Baseline; full environment and service integration requires verification |
| Upgrade strategy | Small dependency update PRs, review compatibility/security changes, run relevant tests | Recommended dependency-review practice; cadence/scanner unresolved |
| Exclusions | No initial Redis, Kubernetes, Kafka, Elasticsearch, GraphQL, microservices or forced infrastructure additions | Baseline scope; change via ADR if evidence warrants |

Root `build`, `lint` and `test` scripts already exist. Additional `format:check`, `typecheck`, `test:integration`
and `test:e2e` interfaces remain candidates until implemented and verified. Define package filters, environment
prerequisites and failure behavior for each check. A root script must fail nonzero on an applicable failure.
Package manifests and configuration own exact commands; README and the future Developer Guide record verified setup.

For the Turborepo setup, define package scripts before orchestrating them, and verify actual workspace dependencies
before using dependency-based task ordering. Review build inputs, outputs and relevant environment variables for cache
correctness; do not cache long-running development tasks or tests dependent on external state. Confirm clean-clone
installation, task failures, cache hits and invalidation before describing the workflow as verified. Remote caching is
optional and not required for local development.

| Environment | Purpose |
| --------------------- | -------------------------------------------------- |
| Local | Development, Docker Compose, mock integrations |
| Test / CI | Ephemeral PostgreSQL, isolated deterministic tests |
| Staging | Production-like integration and acceptance tests |
| Portfolio Demo | Publicly accessible synthetic shopping experience |
| Commercial Production | Future, separate credentials and compliance |

`.env.example` contains names and safe defaults only. `PAYMENT_PROVIDER=mock`, `COURIER_PROVIDER=mock`,
`LIVE_TRANSACTIONS_ENABLED=false` are selected defaults. Environment validation must reject prohibited live
configurations; no secrets, actual customers, real money or courier dispatch in portfolio demo. Exact settings and
credential handling belong to SEC and operational guides. Never publish raw `.env` or unredacted test evidence.

**Setup verification (derived practice):** record installed runtime, package manager and Docker versions; verify
supported host resources and working ports; install the selected pinned dependencies; start local services; apply
migrations and seed synthetic data; run health checks and tests from a clean checkout. Record only verified commands
in README/Developer Guide. Never substitute a secret-bearing local `.env` for a safe `.env.example`. Verify the
remaining prerequisites for the affected slice rather than repeating completed scaffold setup.

Repository inspection on 12 December 2026 confirms root `build`, `lint` and `test` scripts and a pnpm package-manager
pin. The API declares Vitest, Oxlint and Prettier; the web app declares ESLint. Turborepo is declared and configured.
The current CI workflow declares frozen-lockfile installation, lint, test and build. These declarations establish
available configuration, not a passing run, verified cache or complete release pipeline.
Root `typecheck`, `format:check`, `test:integration` and `test:e2e` remain proposed interfaces unless added and
verified. Use the root README for current setup commands and package manifests for exact scripts; do not recreate
completed bootstrap steps simply because an earlier plan listed them.

## 3. Implementation Standards

### 3.1 Frontend and accessibility

- Component layering: design tokens → primitive UI → domain components → feature composition → Next.js pages.
  Primitives never make business API calls; features handle application state. Reuse shadcn/ui and tokens; no parallel
  component framework.
- Rendering and state policy: SSR/cacheable public catalog and policies; fresh stock data, URL filters, persisted
  server cart, protected dynamic account/checkout/admin; no shared cache of private data. React Hook Form and Zod aid
  UX, backend remains authoritative. TanStack Query where needed; local state for modal/drawer/tab; no default Redux.
- Derive practical standards: render money and dates via shared formatting respecting BDT and Asia/Dhaka; distinguish
  loading, empty, success, validation, unknown payment, and failure states; confirm destructive or financial commands;
  prevent duplicate accidental submit without relying on UI for idempotency. Ensure screen-reader semantics, keyboard
  navigation, accessible errors and focus recovery. 320–1920px viewport scope, WCAG 2.2 AA storefront target, core
  admin keyboard flows, 44px project touch target (not a claim of WCAG minimum). See UI/UX and Design System documents
  for exact screen/tokens; use applicable UI handoff checklist before affected work.
- UI conditional display never grants permission. Deny unresolved candidate operations; enforce authorization
  server-side. Public catalog SEO requirements and private route indexing guards follow NFR-049/050. No unsupported
  route-count claims; logical views ≠ routes.
- Candidate patterns: colocate component-specific tests; use semantic role/name selectors, stable data hooks only when
  needed; visual diff tools optional, not new mandatory dependencies. Choose exact client/server boundary and caching
  invalidation per feature design.

### 3.2 Backend, API and provider adapters

- Preserve presentation (HTTP/controller DTO), application (use case/transactions), domain (policies/invariants),
  infrastructure (Prisma/adapter) roles. Domain code independent of HTTP/DB implementation. Complex modules may use
  repositories/policies; simple modules do not require artificial layers. `OrdersController` is not a pricing or
  transaction authority.
- Use NestJS DTO validation and explicit field allowlists; enforce rules and authorization at authoritative operation,
  not just decorator presence. Input parsing, domain errors, structured response and correlation use approved API
  specification. Lifecycle commands are explicit; no unrestricted status patch. Avoid leaking internals or private
  fields in errors.
- Respect approved transaction boundary, cross-module transaction context and post-commit outbox. Never hold DB locks
  while calling external providers. Idempotency identity is stable across safe retries; duplicate or mismatched
  payload handled by approved policy, not a generic blind retry. Preserve unknown/late/excess payment facts; no
  terminal cancelled reopen. Review Workflows state guards and BRP before writing mutation. No silent role grants to
  jobs/worker or adapter.
- Candidate code organization: module public export and use-case naming from SDD examples; provider-specific adapter
  names and typed failure classification finalized with API/SEC. Checkout vs Orders coordination, global lock order
  and worker lease/retry parameters remain unresolved; block affected slice until reviewed.

#### API, provider adapters and durable processing

- `/api/v1`, JSON, HTTPS, secure session, structured problem response, request ID, cursor/bounded pagination and exact
  money/date representations from API. Generate clients from the reviewed contract; no manual duplicate wire types
  that drift. 124 catalog operations and 20 endpoint gaps remain API-owned; candidates need approved resolution.
- Provider calls through adapters; validate responses and externally supplied facts. Test mock deterministic failures
  and supported sandbox capabilities independently. Verify payment outcome server-to-server; deduplicate notifications
  and preserve unresolved refund/settlement evidence. Notification failure cannot roll back already committed
  purchase. Never use provider sandbox success as proof of live support.
- Durable PostgreSQL jobs/outbox: claim safely, retain accountable attempt/error status, recover interrupted external
  operation by query/reconciliation rather than blind resend. Job retries bounded and idempotent according to
  feature/DBD/SDD. Lease duration, retry schedule and dead-letter/manual resolution require documented decision. No
  Redis/broker added by convention.

### 3.3 Data and transactional changes

- PostgreSQL is authoritative; use Prisma with reviewed parameterized SQL for database-specific locking/constraints.
  Keep table/column naming, UUIDs, `BIGINT` minor money, `TIMESTAMPTZ` and indexes aligned with DBD. Data dictionary
  candidates do not automatically become approved columns. Use real PostgreSQL for relevant verification.
- Approved default `READ COMMITTED` with conditional updates/explicit locks; consider `SERIALIZABLE` plus bounded
  retries where necessary (DBD transaction design). Preserve atomic order+reservation, financial commitment and
  return-quantity checks. Cross-row invariants require transaction-safe domain operations. Short transactions and
  consistent lock ordering; exact global order pending SPIKE-002/003 and feature design. Do not use read-then-write
  stock logic without proof.
- Derived migration standard: versioned checked-in migrations; review constraint/index impact, data backfill and
  rollback/recovery; test clean application and upgrade of a representative synthetic previous state. Dedicated
  deployment migration step, not each replica startup. Prefer expand/contract; no destructive production-like reset. A
  failed migration must stop release and invoke migration-specific recovery plan; restore does not undo provider
  transactions.
- Candidate commands: Prisma migration generation in local environment and controlled deployment command after
  compatibility spike; exact command, migration ownership and SQL testing strategy remain pending. Do not create
  executable schema in ENG.

**Review before merge (derived practice):** inspect migration SQL and constrained fields; verify negative, duplicate
and concurrent paths against real PostgreSQL; preserve snapshots and audit history; check retry boundaries and the
post-commit handling of external side effects. If a failed external operation has an unknown result, reconcile rather
than rolling back the historical fact or issuing an unsafe duplicate. Keep schema and migrations in their own source
artifacts; ENG is not a second schema specification.

### 3.4 Secure engineering and observability

- Use SEC's 18 controls and Authorization's ten rules; deny by default with current resource/action/ownership/business
  guards. Staff MFA and separation of customer/guest/staff audiences; no self-escalation. The 19 pending action
  decisions remain non-operative; a permission decomposition is not automatically a grant.
- Secrets never in source, logs, URLs or generated artifacts; use safe example values, environment validation,
  least-privilege credentials and restricted private evidence storage. Validate untrusted DTOs, SQL parameters, upload
  content, CSRF protection and provider authenticity. Apply safe output escaping, headers, logging redaction and
  negative access tests. Do not replace approval flows with UI hiding or generic admin bypass.
- Dependency/secret/container scanning and manual authorization/abuse verification are required. Candidate scanner
  choices and ASVS version/level remain pending; no new external security certification is implied. Fail closed on
  unavailable mandatory checks; record security finding severity and exploitability. No unresolved known critical/high
  exploitable findings at release.
- Demo safety must be enforced at startup and configuration; only synthetic data, deterministic mocks or allowed
  sandbox. For evidence export redact credentials, PII, order proof secrets and provider payloads. No commercial
  compliance claim. Exact CSRF approach, MFA bootstrap/recovery, revocation race and guest proof binding remain SEC
  gates.

#### Logging, audit and recovery

Use Pino structured events with timestamp, request/operation correlation, safe business identifier, duration and
level; do not record passwords, session/recovery secrets, payment PIN, raw personal address or private payloads.
Monitoring design includes latency, errors, DB connections, slow queries, CPU/memory, job backlog/age, unresolved
payments, refunds, stock reconciliation, backup age and uptime. Logging and audit history are distinct: preserve
accountable business event records (BR-043/044); do not overwrite financial facts. Operational alert thresholds,
backup retention implementation and incident playbook belong to operations guide. Backup target daily encrypted
off-host, rolling 7 daily + 4 weekly, RPO ≤24h/RTO ≤4h; prove restore with reconciliation before release. No achieved
availability/recovery claims without evidence.

## 4. Development Workflow

### 4.1 Definition of Ready

- [ ] Requirement and backlog ID identified
- [ ] Business purpose and scope understood
- [ ] Acceptance criteria defined
- [ ] Relevant business rules identified
- [ ] Dependencies resolved or explicitly managed
- [ ] Required UI/UX specification available
- [ ] API and data implications understood
- [ ] Security and authorization requirements identified
- [ ] Task effort estimated
- [ ] Task small enough for manageable execution

Use once per ready work item, proportionate to scope. A docs-only change need not invent an API or UI design, but must
explain non-applicability where meaningful. A blocked permission candidate, undefined financial invariant or required
spike cannot be bypassed by a checklist tick.

Before dependent work, record relevant spike results: compatibility (SPIKE-001), reservation concurrency (SPIKE-002),
shared transaction rollback (SPIKE-003), provider capability (SPIKE-004), worker recovery (SPIKE-005),
sessions/MFA/access (SPIKE-006), storage isolation (SPIKE-007) and deployment topology (SPIKE-008). A task proceeds
when its applicable dependencies are satisfied. A timebox is not proof; a failed or inconclusive spike retains a
blocker.

### 4.2 Branches, commits and review

1. Select one Ready issue, link the baseline IDs, verify applicable design/authorization decisions and required
   spikes; honor two-week planning cycles and WIP limits. Block affected work when unresolved critical choices remain.
2. Create a short-lived branch using the conventions below; refine only required design details and keep changes
   scoped. No scope reduction/addition without formal CR. Architecture changes require ADR review; candidate
   permissions require explicit owner-approved authorization decision.
3. Implement incremental vertical slices, including tests and documentation changes together. Run local checks against
   applicable real services, use mocks for safe provider flows; verify security and state guards.
4. Open a PR with traceability, changes, evidence and migration risks. Self-review explicitly as solo developer, not a
   fictitious independent approval. Use external feedback where feasible, automated checks and structured review to
   compensate. Check generated schema/contracts, public/private access, financial and state transitions, sensitive
   logs, test evidence, docs drift.
5. Merge to `main` only after required CI/review and applicable DoD. Mark Done with PR/test evidence. Release only
   after release gates, controlled migration and recovery evidence; deploy approved tagged artifact and run
   smoke/health checks. Report issues and rollback/recovery as required.

Candidate branch protection: require passing named checks before merge, disallow force-push/deletion of protected
main, require review evidence without an impossible independent reviewer requirement on a solo account. Exact GitHub
rulesets, merge method (squash vs merge), release tag format, workflow trigger details, permissions and artifact
retention must be validated on actual repository settings. Never assert GitHub Project/PRs exist from this document.
GitHub Issues/Projects remain execution source; no separate manually synchronized daily progress document. Weekly
review and two-week increment/retrospective per Phase 07; actual calendar/schedule in
[Development Plan](../06-planning/development-plan.md).

| Purpose | Example |
| --------------- | ------------------------------- |
| New feature | `feat/BL-028-stock-reservation` |
| Bug fix | `fix/BUG-014-payment-status` |
| Refactoring | `refactor/order-policy` |
| Documentation | `docs/ADR-001` |
| Technical spike | `spike/SPIKE-002-concurrency` |
| Maintenance | `chore/update-dependencies` |

```text
feat(inventory): implement atomic stock reservation
fix(payment): deduplicate verified provider events
test(checkout): cover concurrent last-item purchase
docs(architecture): record modular monolith decision
refactor(orders): extract order transition policy
chore(ci): configure PostgreSQL integration tests
```

These are design examples, not evidence of actual branches or commits. Keep commits small, meaningful and logically
grouped. Retain lightweight trunk-based development (`main`, short-lived branches, PR and passing CI); no `develop` or
long-lived environment branches by default.

| Field | Values |
| --------------- | -------------------------------------------------- |
| Type | Epic, feature, task, bug, spike, documentation |
| Priority | Must, Should, Could |
| Status | Backlog, Ready, In Progress, Review, Done, Blocked |
| Module | Catalog, inventory, checkout, payments, etc. |
| Estimate | Hours |
| Actual effort | Hours spent |
| Iteration | I01, I02, etc. |
| Milestone | MS-001–010 |
| Requirement IDs | Related FR, NFR, BR or INV |
| Dependency | Blocking issue references |

The illustrative board is not an actual GitHub Project. `Review / Testing` is the display label of the review stage;
`Blocked` is a supported workflow state. [Development Plan](../06-planning/development-plan.md) and
[Product Backlog](../06-planning/product-backlog.md) will settle exact board configuration and maintain live work, not
this standards document. Maximum one active implementation task and two awaiting review are planning baseline;
25h/week is an unvalidated capacity assumption, not a productivity target.

**Review checklist (derived practice):** check scope and traceability, correctness and exception paths, module
boundaries, access controls, transactions and migrations, tests and reproducibility, UI states/accessibility where
relevant, privacy and safe evidence. Record self-review explicitly. Use the templates in the applicable specification
until installed repository templates supersede them. No mandatory duplicate daily reports.

### 4.3 Definition of Done and traceability

- [ ] Approved acceptance criteria satisfied
- [ ] Business rules and invariants enforced
- [ ] Code follows module boundaries and conventions
- [ ] Input validation implemented
- [ ] Authentication and authorization verified
- [ ] Relevant unit tests passing
- [ ] Relevant database and API integration tests passing
- [ ] Applicable UI and accessibility states verified
- [ ] Loading, empty and error states handled
- [ ] No unresolved critical defects
- [ ] Lint, type checks and CI passing
- [ ] Database migrations reviewed where applicable
- [ ] Documentation and traceability updated
- [ ] Code changes reviewed
- [ ] Working increment integrated into main branch

Record justification for non-applicable checks. A merged change does not prove release readiness. A completed spike is
a verified technical outcome, not completion of a product feature. Defects retain severity and release impact.

Completion MUST include relevant evidence and updated impacted contracts/specifications. Distinguish self-review from
independent review. An implemented feature, merged change and releasable product are different acceptance states. Use
the Traceability Matrix for requirement relationships and issues/PRs for actual delivery status.

## 5. Verification and Defects

### 5.1 Test levels, isolation and evidence

#### Test categories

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

Real PostgreSQL is required for locking, constraints and concurrency verification; SQLite or in-memory persistence is
not a substitute. Mock and sandbox have distinct purposes. All nine test types above are required as applicable;
execution evidence is pending.

#### Critical design verification matrix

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

The 14 selected design scenarios complement the 34 acceptance criteria and 18 SA-TC scenarios in approved SRS. Test
Plan and Test Specifications (planned documents) will own the complete test catalog; ENG owns the engineering
expectations and evidence conventions, not repeat all tests.

#### Test practices and evidence

| Type | Planned convention / evidence | Gate |
| --- | --- | --- |
| Unit (Vitest) | Deterministic pure domain tests: money/rounding, state guards, eligibility, errors; boundary values and rule branches; meaningful assertions, not snapshot-only | QG-003/004; NFR-035/037 |
| DB integration (Vitest + PostgreSQL) | Apply migrations to isolated DB; concurrent last-SKU, rollback, duplicate mutation, refund cap, return quantities, locks and history; confirm final balances and events | QG-005; SPIKE-002/003 |
| API (Supertest) | Validate DTOs, wire contracts, authorized/unauthorized actors, ownership, state errors, duplicate request, problem format, correlation and PII redaction | QG-004/006; API, AUT |
| Provider contracts | Deterministic mock for success/failure/timeout/dedup; sandbox only with approved credentials and feature evidence; verify query and safe reconciliation | QG-004/005; SPIKE-004/005 |
| E2E (Playwright) | Guest & account purchase, admin fulfillment, after-sales; critical paths plus meaningful negative/exception cases; no real payment/courier | QG-004/007/008; NFR-036 |
| Performance (k6) | dataset/workload/thresholds; record commit, hardware, browser/device/network where relevant, warm-up, test duration and raw summary | QG-008; NFR-001–005 |
| Accessibility (axe-core + manual) | Keyboard, focus, form errors, contrast, labels, reflow, dialog, authentication and checkout; report automated and manual scope | QG-007; NFR-023–028 |
| Security | Static/dependency/secret/container scans, negative access, rate limiting, CSRF, upload, revocation, provider tamper checks | QG-006; NFR-006–016 |
| Recovery | Restore isolated synthetic backup; compare inventory/order/financial invariants and reconcile external facts; measure RPO/RTO | QG-008; NFR-042–045 |

Derived test conventions: Given/When/Then or arrange/act/assert with one observable behavior per test; fixture
factories for synthetic IDs and explicit state; isolate database records and test sessions across tests; control
clocks for expiry, avoid uncontrolled network calls and arbitrary sleeps in concurrency checks; exercise actual
parallel operations with synchronization and assert postconditions, not just HTTP status. Failures are evidence, not a
reason to weaken invariant or increase retry indefinitely. Track flaky tests as defects; do not use retries to claim a
clean first pass. Exact database lifecycle, clock injection, test file naming (`*.spec.ts` candidate), Vitest config
and test environments remain kickoff decisions.

For each evidence record capture test/requirement/UC/INV references, commit SHA, environment/version/config without
secrets, command, dataset, expected/actual result, pass/fail/not run/not applicable with reason, artifact link, and
residual defect. Keep full tests in test code and full test plan/specs in [Test Plan](../07-quality/test-plan.md) and
later quality artifacts; SRS owns AC. ENG defines how evidence is collected, not fabricated test case results. No
fixed testing-pyramid numerical ratio or arbitrary global coverage increase.

#### Performance verification

| ID | Requirement | Proposed target |
| ------- | --------------------------------------- | ------------------------------------------------------------------- |
| NFR-001 | Storefront loading performance | LCP ≤ 2.5 seconds on key pages under defined mobile test conditions |
| NFR-002 | Catalog read operation latency | p95 ≤ 500 ms under baseline load |
| NFR-003 | Internal checkout processing latency | p95 ≤ 1 second, excluding external provider delays |
| NFR-004 | Concurrent usage | Support 100 concurrent simulated users |
| NFR-005 | Request reliability under baseline load | Unexpected server error rate below 1% |

##### Performance test baseline

| Parameter | Proposed configuration |
| ------------------------ | ----------------------------------------------------------- |
| Products | 2,000 |
| Product variants | 10,000 |
| Historical orders | 20,000 |
| Synthetic customers | 5,000 |
| Concurrent virtual users | 100 |
| Sustained test duration | 15 minutes after warm-up |
| Workload | 70% catalog reads, 20% carts, 10% checkout/order operations |

Performance environment, devices, network, warm-up details and arrival model remain unresolved. No benchmark was run.
Keep workload, dataset and target identifiers in SRS/Test Plan; use exact specified figures rather than arbitrary
performance budgets.

### 5.2 Checks by change type

| Change | Required focused checks |
| --- | --- |
| Documentation only | Facts, IDs, TOC/local links, Markdown structure and affected cross-document consistency |
| Pure domain rule | Boundary/rule tests and affected callers; exact financial arithmetic where applicable |
| Schema or transactional mutation | Migration/upgrade, constraints, rollback and actual parallel operations against PostgreSQL |
| API or permissions | DTO/contract, wrong audience/role, ownership/field scope, replay and relevant state guards |
| UI | Changed states, responsive behavior, keyboard/focus and applicable accessibility checks |
| Provider or worker | Deterministic faults, unknown result, dedupe, crash/restart, lease fencing and supported sandbox contract |
| Configuration or dependency | Relevant install/build/checks, startup rejection and changed runtime behavior |
| Release | Applicable regression, security, performance, accessibility, migration, restore and deployment smoke evidence |

Run checks proportionate to the changed surface. Broaden only when dependencies, observed failures or release scope
justify it. Do not describe source inspection as runtime verification. Every reported pass identifies actual executed
scope; retain failures, skipped checks and provider limitations explicitly.

### 5.3 Quality gates and defect handling

#### Quality-gate definitions

| Gate ID | Quality gate | Required evidence |
| ------- | ---------------------- | ---------------------------------------------- |
| QG-001 | Requirements readiness | Approved specification and acceptance criteria |
| QG-002 | Design readiness | Necessary UI and technical design |
| QG-003 | Implementation quality | Reviewed code and passing static checks |
| QG-004 | Functional correctness | Passing acceptance tests |
| QG-005 | Data integrity | Database constraint and concurrency tests |
| QG-006 | Security | Access control and vulnerability verification |
| QG-007 | User experience | Responsive and accessibility verification |
| QG-008 | Release readiness | Deployment, recovery and smoke-test evidence |

#### Defect severity

| Severity | Definition | Example | Resolution policy |
| ---------------- | ------------------------------------ | ------------------------------------- | ----------------------------------- |
| Critical — SEV-1 | Core integrity or security failure | Duplicate refund, unauthorized access | Immediate priority; release blocked |
| High — SEV-2 | Major workflow cannot complete | Checkout fails for valid purchases | Resolve before affected release |
| Medium — SEV-3 | Feature works with substantial issue | Filter inconsistency | Prioritize by impact |
| Low — SEV-4 | Minor visual or non-critical issue | Misaligned icon | Schedule in backlog |

Severity describes impact; priority describes scheduling. SEV-1 blocks release, SEV-2 must be resolved before the
affected release. NFR-015 independently bars known unresolved critical/high exploitable security findings. No
self-approved exception may relax an approved release condition.

#### Milestone checks

| Milestone | Principal verification |
| ------------- | ---------------------------------------------------------- |
| Foundation | Build, environment, migration and health tests |
| Identity | Session, MFA, revocation and authorization |
| Catalog | Product lifecycle, variant and publication validation |
| Inventory | Concurrency, reservation and stock movement consistency |
| Storefront | Search, filtering, responsive UI and accessibility |
| Checkout | Pricing, duplicate submission and transaction rollback |
| Payment | Verification, timeout, reconciliation and duplicate events |
| Fulfillment | Valid transitions, handover and delivery exceptions |
| After-sales | Eligibility, refund limits and exchange allocation |
| Final release | E2E regression, performance, security and restore tests |

#### Gate application

| Gate | Check when | Minimum evidence | Fail disposition |
| --- | --- | --- | --- |
| QG-001 | Before ready | Approved requirement/AC and resolved scope | Keep backlog/blocked |
| QG-002 | Before affected implementation | Needed UI/data/API/security design; approved grants; spike evidence | Resolve design/decision; do not code around it |
| QG-003 | PR | Static checks, review, build where applicable | Fix or explicitly justify non-applicable check |
| QG-004 | Feature acceptance | Applicable AC, unit/integration/API/E2E evidence | Defect; no Done on failed required criteria |
| QG-005 | Data-affecting slice | Real PostgreSQL constraints, concurrency/rollback and financial evidence | Pause affected progression, resolve consistency |
| QG-006 | Protected/security-affecting slice and release | Negative access tests, applicable scan findings, demo safeguards | Deny unsafe operation; release blocked for applicable critical/high exploitable findings |
| QG-007 | UI slice and release | Responsive, keyboard/accessibility and error-state evidence | Fix affected UX acceptance; record limitations without false conformance |
| QG-008 | Release | Mandatory scope, verified deployment/recovery/smoke and backup evidence | Do not release v1.0; correct and rerun |

This operational matrix applies the QG evidence requirements. Feature-specific gates can run in parallel within the
actual CI plan; the gates do not require eight distinct CI jobs. Review records must identify the actual reviewer and
evidence.

## 6. CI and Release Engineering

### 6.1 Checks and immutable artifact identity

| Stage | Required evidence |
| --- | --- |
| 1. Code commit / Pull request | Feature branch and peer/self review |
| 2. Static verification | Formatting, linting, TypeScript type checks |
| 3. Automated testing | Unit, PostgreSQL integration and API contract tests |
| 4. Security checks | Dependency, secret and container scanning |
| 5. Build artifacts | Versioned immutable Docker images |
| 6. Staging deployment | Apply controlled migrations and smoke tests |
| 7. Release approval | Deployment gate and backup verification |
| 8. Demo deployment | Deploy approved images and verify health |

The eight stages define the delivery sequence. Existing workflow configuration must be checked against the complete
release obligations; a declared job does not establish an executed release pipeline. Dedicated migration execution
should prefer backward-compatible expand/contract schema changes; application
rollback does not automatically reverse migrations. Keep production-like secrets unavailable to untrusted PR code.
Deployment uses the approved immutable artifact and verified migration/recovery plan, not an unverified rebuild.
Post-release verification is required.

#### Release acceptance criteria

| Release criterion | Required outcome |
| ------------------- | ---------------------------------------------------------------- |
| Functional coverage | 86 mandatory FRs accepted, unless formally amended |
| Shopping journey | Guest and registered purchase paths operational |
| Inventory | No overselling in defined concurrency tests |
| Payments | Mock verification, failure recovery and deduplication verified |
| Fulfillment | Valid order, shipment and settlement workflows |
| After-sales | Return, exchange and refund scenarios passing |
| Security | No unresolved known critical or high exploitable findings |
| Performance | Approved targets measured against defined test conditions |
| Accessibility | Storefront AA target evaluated and core keyboard flows verified |
| Recovery | Successful documented backup restoration exercise |
| CI/CD | Build and required tests passing |
| Demo safety | Real payments and live courier dispatch disabled |
| Documentation | Setup, architecture, API and operational documentation available |

99.5% monthly availability excluding documented planned maintenance is an operational target (NFR-022); configure
monitoring before release, collect sufficient later evidence. Sandbox unavailable does not justify claiming verified
SSLCOMMERZ integration; deterministic mock can satisfy the simulation requirement as approved. v1.0 must cover all 86
mandatory FRs and applicable quality/data/interface obligations, unless a formally approved change alters scope. The
early COD slice is not a release substitute.

**Release evidence (derived practice):** identify reviewed commit and immutable image version; record required check
results, migration/recovery plan, backup/restore proof, staging smoke test, owner release decision and post-deployment
smoke/health evidence. Stop on failed applicable gates. Keep rollback/recovery instructions in Operations Guide and
deployment checklist, not a duplicate operational runbook in ENG. No commercial transactions in demo.

### 6.2 Migration, deployment and recovery

Migrations MUST run as a controlled deployment step with reviewed DDL, representative upgrade evidence and a
migration-specific recovery plan. Prefer backward-compatible expand/contract changes. Application rollback does not
automatically reverse schema changes. Record source commit and immutable image digest; deploy the reviewed artifact
rather than rebuilding an untracked revision. Verify staging, backup/restore readiness, release approval and
post-deployment health/smoke checks. Preserve release evidence without secrets.

Restrict writes during recovery and reconcile provider financial outcomes, stock and jobs before resumption.
Deployment Guide, Operations Guide, Release Checklist and Test Report will document verified procedures and results
after implementation. Current standards do not certify an operating release pipeline.

## 7. Templates and Open Conventions

### 7.1 Review, work item and evidence templates

#### Pull request record

```markdown
## Summary

Describe the implemented changes and their purpose.

## Traceability

- Backlog ID:
- Related requirements:
- Related use cases:
- Business rules / invariants:

## Changes

- Backend
- Frontend
- Database / migrations
- Infrastructure
- Documentation

## Verification

- Unit tests passed
- Integration tests passed
- Applicable E2E tests passed
- Security and permission checks completed
- Responsive and accessibility checks completed
- Lint and type checks passed

## Screenshots / Demonstration

Include relevant screenshots or demonstration evidence.

## Risks and Limitations

Describe known limitations, migration risks, unresolved issues, and deferred work.

## Definition of Done

- Acceptance criteria satisfied
- Documentation updated
- Changes reviewed
- Ready to merge
```

#### Work item record

```markdown
# [BL-ID] Feature / Task Title

## Objective

Describe the business or technical outcome.

## Traceability

- Epic:
- Requirement IDs:
- Use case IDs:
- Business rules:
- Acceptance criteria:

## Scope

### In scope

### Out of scope

## Technical Approach

Describe the proposed implementation and affected modules.

## Dependencies

Identify prerequisites and blocking work.

## Acceptance Criteria

- Given...
- When...
- Then...

## Development Tasks

- Database / domain changes
- API implementation
- UI implementation, if applicable
- Automated tests
- Documentation

## Planning

- Priority:
- Estimated effort:
- Target iteration:
- Milestone:

## Completion Evidence

Link the pull request, test results, and relevant screenshots.
```

#### Verification evidence record

| Field | Example placeholder |
| --- | --- |
| Traceability | `[BL-ID / FR / AC / INV / UC]` |
| Commit / artifact | `[commit SHA / immutable image digest]` |
| Environment | `[runtime versions, isolated services, redacted config]` |
| Command / dataset | `[executed command and fixture profile]` |
| Expected / observed | `[expected behavior / actual observation]` |
| Result | `Not run` (replace only with observed status) |
| Evidence / defect | `[CI artifact or PR link / defect reference]` |
| N/A reason | `[only when applicable]` |

These templates are content examples, not installed GitHub templates. Transfer them into `.github/` when implemented
and replace the duplicate example with a link. Use real evidence; never mark prefilled template statements as passed
without verification.

### 7.2 Exception record

| Field | Required information |
| --- | --- |
| ID and scope | Unique reference; affected practice, files or operation |
| Rationale | Concrete constraint and alternatives considered |
| Impact | Business, security, data, test and release consequences |
| Owner | Person accountable for mitigation and follow-up |
| Decision | Approved/rejected/pending, approver and date |
| Mitigation and evidence | Protective measures and verification needed |
| Review trigger | Expiry condition, dependency change or next milestone |

An exception must not authorize a pending grant or relax approved release conditions without the corresponding
requirements/authorization change. Preserve links to the decision and affected PR; avoid another daily tracker.

### 7.3 Open conventions and maintenance

ENG-C01–013 identify remaining configuration decisions. Existing package declarations are recorded in the applicable
specification; execution evidence and whole-project tool integration remain separate. Project Owner owns resolution
before the named affected surface. Preserve selected module boundaries and behavior while implementing the required
tooling.

| Candidate / open item | Recommendation | Disposition / evidence |
| --- | --- | --- |
| ENG-C01 exact tool versions | Pin compatible selected versions and runtime/package manager metadata | SPIKE-001; record versions + reproducible build |
| ENG-C02 lint, formatter, TS strict options and import rules | Minimal shared config, strict by default, per-package justified exceptions | I01-007; config + check commands; proposed defaults not active |
| ENG-C03 root commands and CI job graph | Small consistent commands with relevant scopes, real PG service in integration | I01-007; failed checks block merge, test actual job |
| ENG-C04 Git rulesets/merge method | Main protected with required checks and solo-review evidence | I01-002/007; verify GitHub capabilities/account settings |
| ENG-C05 coverage scope and test fixture lifecycle | Identify domain modules; isolate real database/clock/provider tests | Test Plan + I01 foundations; record measured scope |
| ENG-C06 generated client drift | Choose generator and whether generated output is committed | API contract slice; deterministic regeneration check |
| ENG-C07 migration and recovery workflow | Dedicated controlled migration; expand/contract and rehearsal | SPIKE-008/operations; verified migration/restore evidence |
| ENG-C08 security scanner and configuration | Choose lean dependency/secret/container tools; record severity policy | SEC/test plan; before release and CI as applicable |
| ENG-C09 concurrency and transactional coordinator | Resolve lock hierarchy and shared tx context; preserve SDD unresolved ownership | SPIKE-002/003, checkout design; real PG proof |
| ENG-C10 worker lease/retry configuration | Bound retries, safe query/reconciliation, recover lease without duplicate effects | SPIKE-005; failure/restart evidence |
| ENG-C11 exact benchmark profile | Fix environment and load parameters without changing SRS targets | Test Plan, release quality verification |
| ENG-C12 auth and permission decisions | No candidate grants active; resolve individual action scopes and technical auth gaps | AUT/SEC owner decision + SPIKE-006; before affected work |
| ENG-C13 test evidence and report retention | Redacted reproducible CI/PR artifacts, minimal retention consistent with SEC | Test/operations guide; choose policy before publication |

Update this handbook when a governing practice changes. Exact scripts, lint rules and CI jobs live in repository
configuration; schema and wire contracts live with their executable artifacts. The
[Risk and Decision Register](../06-planning/risk-and-decisions.md) will own ongoing delivery decisions. Do not
duplicate full requirement, permission, schema, operation or ADR catalogs here.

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
| [Software Design](software-design.md) | Runtime structure and module collaboration |
| [Database Design](database-design.md) | Persistence, integrity and transaction design |
| [API Design](api-design.md) | Operation contracts and interface gaps |
| [Security Design](security-design.md) | Threats, controls and security verification |
| [Architecture Decision Records](adr/README.md) | Decision rationale, consequences and revisit criteria |

[UI/UX Specification](../05-design/ui-ux-specification.md) and [Design System](../05-design/design-system.md) define
views and reusable design contracts. [Development Plan](../06-planning/development-plan.md),
[Product Backlog](../06-planning/product-backlog.md) and
[Risk and Decision Register](../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../07-quality/test-plan.md) defines verification strategy and acceptance gates. Implementation evidence
belongs to the relevant test and release records.
