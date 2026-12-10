# SHAAJ — Engineering Standards

| Field | Value |
| --- | --- |
| Document ID | SHAAJ-ENG-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner / solo developer |
| Repository path | `docs/04-architecture/engineering-standards.md` |
| Purpose | Practical engineering handbook for implementation, review, verification and controlled release |
| Upstream baseline | Original Phases 01–07; approved Documents 01–13 |

**Version history:** 1.0 — initial consolidated engineering standards, following owner approval of the Document 14
blueprint. No execution date, independent sign-off, tool installation or test result is inferred.

## Contents

- [SHAAJ — Engineering Standards](#shaaj--engineering-standards)
  - [Contents](#contents)
  - [00. Document Control](#00-document-control)
  - [01. Engineering Principles](#01-engineering-principles)
    - [1.1 Maintainability and testability obligations (source §3.29)](#11-maintainability-and-testability-obligations-source-329)
  - [02. Toolchain \& Development Environment](#02-toolchain--development-environment)
    - [2.1 Environment separation (source §5.44)](#21-environment-separation-source-544)
  - [03. Repository \& Module Conventions](#03-repository--module-conventions)
  - [04. Coding Conventions](#04-coding-conventions)
  - [05. Frontend Engineering](#05-frontend-engineering)
  - [06. Backend \& Integration Engineering](#06-backend--integration-engineering)
    - [6.1 API, provider adapters and durable processing](#61-api-provider-adapters-and-durable-processing)
  - [07. Data \& Transaction Engineering](#07-data--transaction-engineering)
  - [08. Secure Engineering \& Observability](#08-secure-engineering--observability)
    - [8.1 Logging, audit and recovery](#81-logging-audit-and-recovery)
  - [09. Git \& Development Workflow](#09-git--development-workflow)
    - [9.1 Branch and commit conventions (source §7.41)](#91-branch-and-commit-conventions-source-741)
    - [9.2 Work item fields and workflow (source §7.43)](#92-work-item-fields-and-workflow-source-743)
  - [10. Testing Standards \& Evidence](#10-testing-standards--evidence)
    - [10.1 Test categories (source §5.49)](#101-test-categories-source-549)
    - [10.2 Critical design verification matrix (source §5.50)](#102-critical-design-verification-matrix-source-550)
    - [10.3 Test practices and evidence](#103-test-practices-and-evidence)
    - [10.4 Performance verification (source §3.24)](#104-performance-verification-source-324)
      - [Performance test baseline](#performance-test-baseline)
  - [11. CI/CD \& Release Engineering](#11-cicd--release-engineering)
    - [11.1 Release acceptance criteria (source §7.52)](#111-release-acceptance-criteria-source-752)
  - [12. Quality Gates \& Defect Management](#12-quality-gates--defect-management)
    - [Definition of Ready (source §7.36)](#definition-of-ready-source-736)
    - [Definition of Done (source §7.37)](#definition-of-done-source-737)
    - [Quality gates (source §7.38)](#quality-gates-source-738)
    - [Defect severity (source §7.39)](#defect-severity-source-739)
    - [Milestone verification (source §7.40)](#milestone-verification-source-740)
    - [Gate application (derived practice)](#gate-application-derived-practice)
  - [13. Kickoff \& Technical Validation](#13-kickoff--technical-validation)
    - [13.1 Architecture validation spikes (source §7.15)](#131-architecture-validation-spikes-source-715)
    - [13.2 Iteration 01 scope (source §7.26; planning estimate)](#132-iteration-01-scope-source-726-planning-estimate)
    - [13.3 Phase 08 kickoff sequence (source lines 12688–12711)](#133-phase-08-kickoff-sequence-source-lines-1268812711)
  - [14. Change Control, Open Decisions \& Maintenance](#14-change-control-open-decisions--maintenance)
    - [14.1 Initial candidate resolution gates](#141-initial-candidate-resolution-gates)
    - [14.2 Audit handoff snapshot](#142-audit-handoff-snapshot)
    - [14.3 Maintenance ownership](#143-maintenance-ownership)
  - [15. Approval](#15-approval)
  - [Appendix A — Review and Work Item Templates](#appendix-a--review-and-work-item-templates)
    - [A.1 Pull request template (source §7.42)](#a1-pull-request-template-source-742)
    - [A.2 Issue template (source §7.44)](#a2-issue-template-source-744)
    - [A.3 Verification evidence record (derived example)](#a3-verification-evidence-record-derived-example)
  - [Appendix B — Source Traceability and Document Validation](#appendix-b--source-traceability-and-document-validation)
    - [B.1 Original conversation source map](#b1-original-conversation-source-map)
    - [B.2 Planning decision references (source §7.55; historical extract)](#b2-planning-decision-references-source-755-historical-extract)
    - [B.3 Validation and limitations](#b3-validation-and-limitations)

<a id="section-00-document-control"></a>

## 00. Document Control

Apply these standards when changing application code, migrations, API contracts, infrastructure, tests or documentation.
The review checklist defines the evidence to attach to a change, and the issue template records its scope and acceptance
criteria.

**Interpretation and precedence.** Approved [SRS v1.1](../02-requirements/srs.md) and
[BRP](../01-product/business-rules.md) own requirements and policy; [AUT](../03-system-analysis/authorization.md) owns
grants; [UCS](../03-system-analysis/use-cases.md) and [WFS](../03-system-analysis/workflows.md) own logical behavior.
[SDD](software-design.md), [ADR](adr/README.md), [DBD](database-design.md), [API](api-design.md) and
[SEC](security-design.md) own their design decisions. Approved Phase 07 governs planning practices. Record conflicts and
resolve through change control; do not silently weaken a requirement or grant a permission.

- **Baseline:** approved source decision or specification; preserve semantics.
- **Derived practice:** guidance for applying the approved baseline in day-to-day engineering work.
- **Candidate:** suggested convention/configuration, non-operative until the appropriate decision and validation.
  Blueprint approval is not implementation proof.
- **Gate / unresolved:** a decision or evidence required before affected work or release, not automatically a blocker
  for unrelated tasks.

The original transcript records Phase 07 as ready for approval; the Project Owner's explicit confirmation of all seven
phases is the planning authority. Actual repository bootstrap, independent review, executed tests and deployment are not
established by this document. Source locations appear in Appendix B.

<a id="section-01-engineering-principles"></a>

## 01. Engineering Principles

Use the simplest design that preserves the approved invariants. Keep module responsibilities explicit; enforce business
rules on the server, not only in the UI. Deliver small vertical slices with continuous testing and review. Keep
reproducible source, configuration, schema, contracts and test evidence as the operational source of truth. Maintain
only the documents affected by a change. Do not add speculative infrastructure or duplicate architecture abstractions.

### 1.1 Maintainability and testability obligations (source §3.29)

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

<a id="section-02-toolchain-development-environment"></a>

## 02. Toolchain & Development Environment

| Topic | Baseline / proposed operationalization | Status and resolution |
| --- | --- | --- |
| Runtime | TypeScript on Node.js 24 LTS; PostgreSQL 18; Next.js App Router, React, NestJS, Prisma; pnpm workspace | Baseline selection, compatibility not proven; SPIKE-001 |
| Package versions | Pin compatible framework/package versions using committed pnpm lockfile | Baseline; exact versions, pnpm and runtime pin file pending |
| Installation | Clean local/CI install from locked dependency graph; use the same package manager version | Derived; proposed `pnpm install --frozen-lockfile` after bootstrap; verify command works |
| Task orchestration | Turborepo alongside pnpm workspaces | Selected by owner; installation, task graph and cache behavior pending verification |
| Shared config | `packages/config` owns shared lint and TS configuration; per-app overrides only when justified | Baseline path; exact config and scripts candidate |
| Source generation | `packages/contracts` generated typed API client from OpenAPI; regeneration reviewed with contract changes | Baseline; generator, drift check and output policy unresolved |
| Environment setup | Docker Compose local services and Mailpit; mock providers by default; `.env.example` tracked | Baseline; actual service names, ports and commands pending |
| Upgrade strategy | Small dependency update PRs, review compatibility/security changes, run relevant tests | Derived from source risks and CI; cadence/scanner unresolved |
| Exclusions | No initial Redis, Kubernetes, Kafka, Elasticsearch, GraphQL, microservices or forced infrastructure additions | Baseline scope; change via ADR if evidence warrants |

Candidate kickoff settings: root scripts `format:check`, `lint`, `typecheck`, `test`, `test:integration`, `test:e2e`,
`build`; names are proposed interface only. Determine exact filters, per-package scripts, environment prerequisites and
test command behavior in I01. A root script must fail nonzero on applicable failure. Record verified commands in root
README/Developer Guide, not two authoritative copies. This document does not generate package.json, lockfile, tsconfig,
lint config or workflow YAML.

For the Turborepo setup, define package scripts before orchestrating them, and verify actual workspace dependencies
before
using dependency-based task ordering. Review build inputs, outputs and relevant environment variables for cache
correctness;
do not cache long-running development tasks or tests dependent on external state. Confirm clean-clone installation,
task failures, cache hits and invalidation before describing the workflow as verified. Remote caching is optional and
not
required for local development.

### 2.1 Environment separation (source §5.44)

| Environment | Purpose |
| --------------------- | -------------------------------------------------- |
| Local | Development, Docker Compose, mock integrations |
| Test / CI | Ephemeral PostgreSQL, isolated deterministic tests |
| Staging | Production-like integration and acceptance tests |
| Portfolio Demo | Publicly accessible synthetic shopping experience |
| Commercial Production | Future, separate credentials and compliance |

`.env.example` contains names and safe defaults only. `PAYMENT_PROVIDER=mock`, `COURIER_PROVIDER=mock`,
`LIVE_TRANSACTIONS_ENABLED=false` are source defaults. Environment validation must reject prohibited live
configurations; no secrets, actual customers, real money or courier dispatch in portfolio demo. Exact settings and
credential handling belong to SEC and operational guides. Never publish raw `.env` or unredacted test evidence.

**Setup verification (derived practice):** record installed runtime, package manager and Docker versions; verify
supported host resources and working ports; install the selected pinned dependencies; start local services; apply
migrations and seed synthetic data; run health checks and tests from a clean checkout. Record only verified commands in
README/Developer Guide. Never substitute a secret-bearing local `.env` for a safe `.env.example`. See Section 13 for the
ordered kickoff.

<a id="section-03-repository-module-conventions"></a>

## 03. Repository & Module Conventions

Target repository view using Phase 05 layout plus the already-approved lean documentation paths:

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
  docs/01-product/
  docs/02-requirements/
  docs/03-system-analysis/
  docs/04-architecture/
    adr/README.md
    engineering-standards.md
  docs/05-design/
  docs/06-planning/
  docs/07-quality/
  docs/08-operations/
  docs/09-guides/
  docs/10-portfolio/
  .github/workflows/
  .env.example
  docker-compose.yml
  pnpm-workspace.yaml
  package.json
  pnpm-lock.yaml
  README.md
```

This is the approved target organization, not evidence of an initialized Git repository. Existing locally generated
documents do not establish repository or CI implementation. The source backend module sketch lacks settings/audit
entries compared with logical register; SDD has recorded the discrepancy. Keep the 19 logical module boundaries; do not
infer a folder or coordinator ownership resolution from this tree. Feature-specific subdirectories and owners require
SDD/ADR consistency. Candidate Git ignore policy excludes secrets, caches, build output, local DB volumes and raw
reports with private content; decide generated client policy and committed fixtures explicitly. Commit reproducible
migrations, scripts, safe configuration, lockfile and source; avoid committing credentials and machine-specific output.
Verify new checkout setup from README. Do not create a separate repository for each app or separate docs for every tiny
convention.

<a id="section-04-coding-conventions"></a>

## 04. Coding Conventions

| Area | Standard / proposed convention | Provenance / status |
| --- | --- | --- |
| Type safety | Enable strict TypeScript; use `unknown` at trust boundaries, narrow/validate before use; avoid unreviewed `any` or assertions | Candidate convention supporting NFR-034 |
| Naming | PascalCase for types/classes/components; camelCase for values/functions; kebab-case for feature/service files following source examples; database plural snake_case from DBD | Derived from source examples; exact exceptions candidate |
| Formatting | Shared automated formatter/linter with check-only CI mode; editor settings follow repo config | Source requires formatting/lint; specific formatter/tool/rules candidate |
| Imports | Public module interfaces, no private cross-module persistence imports; explicit alias and cycle rules after bootstrap | Derived from SDD; exact aliases/enforcement candidate |
| Error handling | Explicit typed/domain errors mapped once to API problem contract; don't suppress failures or log private payloads | Baseline API/SEC + derived |
| Functions | Prefer focused units; names reflect business intent; use comments to explain invariant or non-obvious decision; no arbitrary line-count gate | Candidate convention |
| Abstraction | Stronger domain separation for complex modules; simple CRUD stays small; avoid generic repositories/base classes everywhere | Baseline §5.11, §5.13 |
| Async | Await consequential work or record durable intent; no untracked fire-and-forget for financial/inventory operations | Derived from SDD reliability design |
| Money/time | Integer minor units in database; exact arithmetic; API decimal strings of minor units; ISO 8601 timestamps; Asia/Dhaka business periods | Baseline BRP/DBD/API; no JS floating-point money calculation |
| Configuration | Validate inputs/config at startup and request boundaries; never rely on UI validation | Baseline SRS/SEC |

Candidate conventions are not claims that strict mode, linter or formatter exist. Avoid introducing a new framework,
generic base architecture, arbitrary style mandates or a blanket prohibition on necessary SQL. Exact lint severity,
formatting (quotes, semicolons, indentation), path aliases and test filename patterns will be selected at kickoff and
reflected in actual config. Prefer autoformat rather than manual style review.

<a id="section-05-frontend-engineering"></a>

## 05. Frontend Engineering

- Source layering: design tokens → primitive UI → domain components → feature composition → Next.js pages. Primitives
  never make business API calls; features handle application state. Reuse shadcn/ui and tokens; no parallel component
  framework.
- Source rendering/state policy: SSR/cacheable public catalog and policies; fresh stock data, URL filters, persisted
  server cart, protected dynamic account/checkout/admin; no shared cache of private data. React Hook Form and Zod aid
  UX, backend remains authoritative. TanStack Query where needed; local state for modal/drawer/tab; no default Redux.
- Derive practical standards: render money and dates via shared formatting respecting BDT and Asia/Dhaka; distinguish
  loading, empty, success, validation, unknown payment, and failure states; confirm destructive or financial commands;
  prevent duplicate accidental submit without relying on UI for idempotency. Ensure screen-reader semantics, keyboard
  navigation, accessible errors and focus recovery. 320–1920px viewport scope, WCAG 2.2 AA storefront target, core admin
  keyboard flows, 44px project touch target (not a claim of WCAG minimum). See UI/UX and Design System documents for
  exact screen/tokens; use 12-item source handoff checklist before affected work.
- UI conditional display never grants permission. Deny unresolved candidate operations; enforce authorization
  server-side. Public catalog SEO requirements and private route indexing guards follow NFR-049/050. No unsupported
  route-count claims; logical views ≠ routes.
- Candidate patterns: colocate component-specific tests; use semantic role/name selectors, stable data hooks only when
  needed; visual diff tools optional, not new mandatory dependencies. Choose exact client/server boundary and caching
  invalidation per feature design.

<a id="section-06-backend-integration-engineering"></a>

## 06. Backend & Integration Engineering

- Preserve presentation (HTTP/controller DTO), application (use case/transactions), domain (policies/invariants),
  infrastructure (Prisma/adapter) roles. Domain code independent of HTTP/DB implementation. Complex modules may use
  repositories/policies; simple modules do not require artificial layers. `OrdersController` is not a pricing or
  transaction authority.
- Use NestJS DTO validation and explicit field allowlists; enforce rules and authorization at authoritative operation,
  not just decorator presence. Input parsing, domain errors, structured response and correlation use approved API
  specification. Lifecycle commands are explicit; no unrestricted status patch. Avoid leaking internals or private
  fields in errors.
- Respect approved transaction boundary, cross-module transaction context and post-commit outbox. Never hold DB locks
  while calling external providers. Idempotency identity is stable across safe retries; duplicate or mismatched payload
  handled by approved policy, not a generic blind retry. Preserve unknown/late/excess payment facts; no terminal
  cancelled reopen. Review source state guards and BRP before writing mutation. No silent role grants to jobs/worker or
  adapter.
- Candidate code organization: module public export and use-case naming from SDD examples; provider-specific adapter
  names and typed failure classification finalized with API/SEC. Checkout vs Orders coordination, global lock order and
  worker lease/retry parameters remain unresolved; block affected slice until reviewed.

### 6.1 API, provider adapters and durable processing

- `/api/v1`, JSON, HTTPS, secure session, structured problem response, request ID, cursor/bounded pagination and exact
  money/date representations from API. Generate clients from the reviewed contract; no manual duplicate wire types that
  drift. 124 original operations and 20 endpoint gaps remain API-owned; candidates need approved resolution.
- Provider calls through adapters; validate responses and externally supplied facts. Test mock deterministic failures
  and supported sandbox capabilities independently. Verify payment outcome server-to-server; deduplicate notifications
  and preserve unresolved refund/settlement evidence. Notification failure cannot roll back already committed purchase.
  Never use provider sandbox success as proof of live support.
- Durable PostgreSQL jobs/outbox: claim safely, retain accountable attempt/error status, recover interrupted external
  operation by query/reconciliation rather than blind resend. Job retries bounded and idempotent according to
  feature/DBD/SDD. Lease duration, retry schedule and dead-letter/manual resolution require documented decision. No
  Redis/broker added by convention.

<a id="section-07-data-transaction-engineering"></a>

## 07. Data & Transaction Engineering

- PostgreSQL is authoritative; use Prisma with reviewed parameterized SQL for database-specific locking/constraints.
  Keep table/column naming, UUIDs, `BIGINT` minor money, `TIMESTAMPTZ` and indexes aligned with DBD. Data dictionary
  candidates do not automatically become approved columns. Use real PostgreSQL for relevant verification.
- Approved default `READ COMMITTED` with conditional updates/explicit locks; consider `SERIALIZABLE` plus bounded
  retries where necessary (DBD § transaction specification). Preserve atomic order+reservation, financial commitment and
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

**Review before merge (derived practice):** inspect migration SQL and constrained fields; verify negative, duplicate and
concurrent paths against real PostgreSQL; preserve snapshots and audit history; check retry boundaries and the
post-commit handling of external side effects. If a failed external operation has an unknown result, reconcile rather
than rolling back the historical fact or issuing an unsafe duplicate. Keep schema and migrations in their own source
artifacts; ENG is not a second schema specification.

<a id="section-08-secure-engineering-observability"></a>

## 08. Secure Engineering & Observability

- Use SEC's 18 controls and AUTH's ten rules; deny by default with current resource/action/ownership/business guards.
  Staff MFA and separation of customer/guest/staff audiences; no self-escalation. The 19 unresolved candidate actions
  remain non-operative; a permission decomposition is not automatically a grant.
- Secrets never in source, logs, URLs or generated artifacts; use safe example values, environment validation,
  least-privilege credentials and restricted private evidence storage. Validate untrusted DTOs, SQL parameters, upload
  content, CSRF protection and provider authenticity. Apply safe output escaping, headers, logging redaction and
  negative access tests. Do not replace approval flows with UI hiding or generic admin bypass.
- Dependency/secret/container scanning and manual authorization/abuse verification are source-required. Candidate
  scanner choices and ASVS version/level remain pending; no new external security certification is implied. Fail closed
  on unavailable mandatory checks; record security finding severity and exploitability. No unresolved known
  critical/high exploitable findings at release.
- Demo safety must be enforced at startup and configuration; only synthetic data, deterministic mocks or allowed
  sandbox. For evidence export redact credentials, PII, order proof secrets and provider payloads. No commercial
  compliance claim. Exact CSRF approach, MFA bootstrap/recovery, revocation race and guest proof binding remain SEC
  gates.

### 8.1 Logging, audit and recovery

Use Pino structured events with timestamp, request/operation correlation, safe business identifier, duration and level;
do not record passwords, session/recovery secrets, payment PIN, raw personal address or private payloads. Source
monitoring includes latency, errors, DB connections, slow queries, CPU/memory, job backlog/age, unresolved payments,
refunds, stock reconciliation, backup age and uptime. Logging and audit history are distinct: preserve accountable
business event records (BR-043/044); do not overwrite financial facts. Operational alert thresholds, backup retention
implementation and incident playbook belong to operations guide. Source backup target daily encrypted off-host, rolling
7 daily + 4 weekly, RPO ≤24h/RTO ≤4h; prove restore with reconciliation before release. No achieved
availability/recovery claims without evidence.

<a id="section-09-git-development-workflow"></a>

## 09. Git & Development Workflow

1. Select one Ready issue, link the baseline IDs, verify applicable design/authorization decisions and required spikes;
   honor two-week planning cycles and WIP limits. Block affected work when unresolved critical choices remain.
2. Create a short-lived branch using source conventions; refine only required design details and keep changes scoped. No
   scope reduction/addition without formal CR. Architecture changes require ADR review; candidate permissions require
   explicit owner-approved authorization decision.
3. Implement incremental vertical slices, including tests and documentation changes together. Run local checks against
   applicable real services, use mocks for safe provider flows; verify security and state guards.
4. Open a PR with traceability, changes, evidence and migration risks. Self-review explicitly as solo developer, not a
   fictitious independent approval. Use external feedback where feasible, automated checks and structured review to
   compensate. Check generated schema/contracts, public/private access, financial and state transitions, sensitive logs,
   test evidence, docs drift.
5. Merge to `main` only after required CI/review and applicable DoD. Mark Done with PR/test evidence. Release only after
   release gates, controlled migration and recovery evidence; deploy approved tagged artifact and run smoke/health
   checks. Report issues and rollback/recovery as required.

Candidate branch protection: require passing named checks before merge, disallow force-push/deletion of protected main,
require review evidence without an impossible independent reviewer requirement on a solo account. Exact GitHub rulesets,
merge method (squash vs merge), release tag format, workflow trigger details, permissions and artifact retention must be
validated on actual repository settings. Never assert GitHub Project/PRs exist from this document. GitHub
Issues/Projects remain execution source; no separate manually synchronized daily progress document. Weekly review and
two-week increment/retrospective per Phase 07; actual calendar/schedule in Document 17.

### 9.1 Branch and commit conventions (source §7.41)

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

These are source examples, not evidence of actual branches or commits. Keep commits small, meaningful and logically
grouped. Retain lightweight trunk-based development (`main`, short-lived branches, PR and passing CI); no `develop` or
long-lived environment branches by default.

### 9.2 Work item fields and workflow (source §7.43)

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
`Blocked` is present in the source fields. Document 17/18 will settle exact board configuration and maintain live work,
not this standards document. Maximum one active implementation task and two awaiting review are planning baseline;
25h/week is an unvalidated capacity assumption, not a productivity target.

**Review checklist (derived practice):** check scope and traceability, correctness and exception paths, module
boundaries, access controls, transactions and migrations, tests and reproducibility, UI states/accessibility where
relevant, privacy and safe evidence. Record self-review explicitly. Use Appendix A's templates until installed
repository templates supersede them. No mandatory duplicate daily reports.

<a id="section-10-testing-standards-evidence"></a>

## 10. Testing Standards & Evidence

### 10.1 Test categories (source §5.49)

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

### 10.2 Critical design verification matrix (source §5.50)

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

The 14 source design scenarios complement the 34 original AC and 18 SA-TC scenarios in approved SRS. Document 21/Test
Specifications will own the complete test catalog; ENG owns the engineering expectations and evidence conventions, not
repeat all tests.

### 10.3 Test practices and evidence

| Type | Planned convention / evidence | Gate |
| --- | --- | --- |
| Unit (Vitest) | Deterministic pure domain tests: money/rounding, state guards, eligibility, errors; boundary values and rule branches; meaningful assertions, not snapshot-only | QG-003/004; NFR-035/037 |
| DB integration (Vitest + PostgreSQL) | Apply migrations to isolated DB; concurrent last-SKU, rollback, duplicate mutation, refund cap, return quantities, locks and history; confirm final balances and events | QG-005; SPIKE-002/003 |
| API (Supertest) | Validate DTOs, wire contracts, authorized/unauthorized actors, ownership, state errors, duplicate request, problem format, correlation and PII redaction | QG-004/006; API, AUT |
| Provider contracts | Deterministic mock for success/failure/timeout/dedup; sandbox only with approved credentials and feature evidence; verify query and safe reconciliation | QG-004/005; SPIKE-004/005 |
| E2E (Playwright) | Guest & account purchase, admin fulfillment, after-sales; critical paths plus meaningful negative/exception cases; no real payment/courier | QG-004/007/008; NFR-036 |
| Performance (k6) | Original dataset/workload/thresholds; record commit, hardware, browser/device/network where relevant, warm-up, test duration and raw summary | QG-008; NFR-001–005 |
| Accessibility (axe-core + manual) | Keyboard, focus, form errors, contrast, labels, reflow, dialog, authentication and checkout; report automated and manual scope | QG-007; NFR-023–028 |
| Security | Static/dependency/secret/container scans, negative access, rate limiting, CSRF, upload, revocation, provider tamper checks | QG-006; NFR-006–016 |
| Recovery | Restore isolated synthetic backup; compare inventory/order/financial invariants and reconcile external facts; measure RPO/RTO | QG-008; NFR-042–045 |

Derived test conventions: Given/When/Then or arrange/act/assert with one observable behavior per test; fixture factories
for synthetic IDs and explicit state; isolate database records and test sessions across tests; control clocks for
expiry, avoid uncontrolled network calls and arbitrary sleeps in concurrency checks; exercise actual parallel operations
with synchronization and assert postconditions, not just HTTP status. Failures are evidence, not a reason to weaken
invariant or increase retry indefinitely. Track flaky tests as defects; do not use retries to claim a clean first pass.
Exact database lifecycle, clock injection, test file naming (`*.spec.ts` candidate), Vitest config and test environments
remain kickoff decisions.

For each evidence record capture test/requirement/UC/INV references, commit SHA, environment/version/config without
secrets, command, dataset, expected/actual result, pass/fail/not run/not applicable with reason, artifact link, and
residual defect. Keep full tests in test code and full test plan/specs in Documents 21 and later quality artifacts; SRS
owns AC. ENG defines how evidence is collected, not fabricated test case results. No fixed testing-pyramid numerical
ratio or arbitrary global coverage increase.

### 10.4 Performance verification (source §3.24)

| ID | Requirement | Proposed target |
| ------- | --------------------------------------- | ------------------------------------------------------------------- |
| NFR-001 | Storefront loading performance | LCP ≤ 2.5 seconds on key pages under defined mobile test conditions |
| NFR-002 | Catalog read operation latency | p95 ≤ 500 ms under baseline load |
| NFR-003 | Internal checkout processing latency | p95 ≤ 1 second, excluding external provider delays |
| NFR-004 | Concurrent usage | Support 100 concurrent simulated users |
| NFR-005 | Request reliability under baseline load | Unexpected server error rate below 1% |

#### Performance test baseline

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
Keep workload, dataset and target identifiers in SRS/Test Plan; use exact source figures rather than arbitrary
performance budgets.

<a id="section-11-ci-cd-release-engineering"></a>

## 11. CI/CD & Release Engineering

| Stage | Required evidence from original design |
| --- | --- |
| 1. Code commit / Pull request | Feature branch and peer/self review |
| 2. Static verification | Formatting, linting, TypeScript type checks |
| 3. Automated testing | Unit, PostgreSQL integration and API contract tests |
| 4. Security checks | Dependency, secret and container scanning |
| 5. Build artifacts | Versioned immutable Docker images |
| 6. Staging deployment | Apply controlled migrations and smoke tests |
| 7. Release approval | Deployment gate and backup verification |
| 8. Demo deployment | Deploy approved images and verify health |

The eight stages reflect the source sequence; exact workflow YAML, job graph, triggers and commands are pending
implementation. Dedicated migration execution; prefer backward-compatible expand/contract schema changes; application
rollback does not automatically reverse migrations. Keep production-like secrets unavailable to untrusted PR code.
Deployment uses the approved immutable artifact and verified migration/recovery plan, not an unverified rebuild. Source
§7.51 additionally calls for post-release verification.

### 11.1 Release acceptance criteria (source §7.52)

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

<a id="section-12-quality-gates-defect-management"></a>

## 12. Quality Gates & Defect Management

### Definition of Ready (source §7.36)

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

### Definition of Done (source §7.37)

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

Record justification for non-applicable checks. A merged change does not prove release readiness. A completed spike is a
verified technical outcome, not completion of a product feature. Defects retain severity and release impact.

### Quality gates (source §7.38)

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

### Defect severity (source §7.39)

| Severity | Definition | Example | Resolution policy |
| ---------------- | ------------------------------------ | ------------------------------------- | ----------------------------------- |
| Critical — SEV-1 | Core integrity or security failure | Duplicate refund, unauthorized access | Immediate priority; release blocked |
| High — SEV-2 | Major workflow cannot complete | Checkout fails for valid purchases | Resolve before affected release |
| Medium — SEV-3 | Feature works with substantial issue | Filter inconsistency | Prioritize by impact |
| Low — SEV-4 | Minor visual or non-critical issue | Misaligned icon | Schedule in backlog |

Severity describes impact; priority describes scheduling. SEV-1 blocks release, SEV-2 must be resolved before the
affected release. NFR-015 independently bars known unresolved critical/high exploitable security findings. No
self-approved exception may relax an approved release condition.

### Milestone verification (source §7.40)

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

### Gate application (derived practice)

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

This operational matrix supplements rather than replaces original QG evidence text. Feature-specific gates can run in
parallel within the actual CI plan; source does not require eight distinct CI jobs. No fake sign-offs.

<a id="section-13-kickoff-technical-validation"></a>

## 13. Kickoff & Technical Validation

### 13.1 Architecture validation spikes (source §7.15)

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

All eight remain unverified in this review. SPIKE-001–003 are early blockers; other spikes precede their relevant slice.
A timebox is not proof. If a spike fails, capture reproducible result and limitations, review the relevant ADR, and
block affected work until a safe decision exists. No silent stack replacement.

### 13.2 Iteration 01 scope (source §7.26; planning estimate)

| Task ID | Task | Effort |
| --------- | ------------------------------------------------------ | ------- |
| I01-001 | Consolidate approved SRS amendments and document index | 6h |
| I01-002 | Initialize Git repository and pnpm workspace | 4h |
| I01-003 | Bootstrap Next.js and NestJS applications | 4h |
| I01-004 | Runtime and framework compatibility spike | 5h |
| I01-005 | PostgreSQL, Prisma and Docker Compose foundation | 7h |
| I01-006 | Environment validation and secret handling | 3h |
| I01-007 | CI, lint, type check and test foundation | 5h |
| I01-008 | Atomic reservation concurrency spike | 6h |
| I01-009 | Shared transaction rollback spike | 5h |
| I01-010 | README, review and next iteration planning | 5h |
| **Total** | | **50h** |

The 50h is a planning estimate, not a commitment or measured velocity. I01-001 includes consolidation and document index
verification; existing approved documents are evidence of preparation, not proof that the entire work item or kickoff is
complete. Current document preparation is separate from executing these tasks. Document 17/18 and GitHub Issues own the
live task status and estimates.

### 13.3 Phase 08 kickoff sequence (source lines 12688–12711)

| Step | Task |
| ---- | --------------------------------------------------------- |
| 01 | Consolidate previous approved project documents |
| 02 | Verify local development environment |
| 03 | Initialize Git repository |
| 04 | Configure pnpm workspace monorepo |
| 05 | Bootstrap Next.js frontend |
| 06 | Bootstrap NestJS backend |
| 07 | Configure PostgreSQL and Prisma |
| 08 | Configure Docker Compose |
| 09 | Establish shared configuration and environment validation |
| 10 | Configure CI and automated testing foundations |
| 11 | Execute initial concurrency and transaction spikes |
| 12 | Verify first working SHAAJ development environment |

**Exit gate:** running web and API applications, PostgreSQL and migration foundation, verified configuration/secret
handling, initial passing CI, clean README reproduction, and verified initial concurrency/rollback experiments. Capture
the actual commands, versions, relevant test evidence and commit history. SPIKE-001–003 are early feasibility gates;
failed experiments must be documented and escalated to the relevant ADR or risk decision before affected work continues.
Do not treat a timebox expiry as success. Later spikes precede their dependent slices.

<a id="section-14-change-control-open-decisions-maintenance"></a>

## 14. Change Control, Open Decisions & Maintenance

Change business behavior or release scope only through approved CR with affected IDs, rationale, impact, decision and
synchronized tests. Architecture changes require ADR review. Technical configuration changes must be recorded in the
actual config and reviewed; update this handbook only when the governing practice changes. Unapproved permissions
require explicit owner-approved authorization decisions; no implicit grant from implementation or document approval. Use
the living Risk & Decision Register (Document 19) for ongoing decisions, owners and outcomes. The tables below are the
initial audit handoff snapshot, not a second live issue tracker.

### 14.1 Initial candidate resolution gates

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

These candidates are non-operative pending explicit decision and/or kickoff/feature validation, as specified. ENG is not
a mechanism for resolving existing candidate permission grants or architecture decisions by implication. No new grant,
state, column, endpoint, package version or business policy is approved here.

### 14.2 Audit handoff snapshot

Severity below is an engineering design impact assessment, not a count of actual software defects. **Gate** means
unresolved before affected work/release, not that every issue blocks I01. Candidates require selection/approval; no new
binding business rule or permission is introduced.

| ID | Impact | Finding / source | Proposed disposition and resolution stage |
| --- | --- | --- | --- |
| ENG-GAP-01 | High | Exact stack/package compatibility unverified (§5.5, SPIKE-001) | Pin runtime, pnpm and packages after clean web/API/Prisma build on selected versions; I01-004. |
| ENG-GAP-02 | Medium | Shared lint/TS config exists only as proposed path (§5.51, NFR-034) | Choose formatter/lint rules and strict config; verify scripts in I01-007; candidate not installed. |
| ENG-GAP-03 | Medium | No exact package script interface (§5.46, I01-007) | Define and test root/per-package command names; README owns executed commands; I01. |
| ENG-GAP-04 | High | Original repo sketch differs from logical 19-module register (§5.12/5.51; SDD) | Keep logical ownership; resolve folder placement and cross-module exports during bootstrap/affected slice. |
| ENG-GAP-05 | High | Checkout vs Orders orchestration ownership unresolved (SDD) | Review ADR/design and transaction propagation before checkout; no accidental duplicate owner. |
| ENG-GAP-06 | Medium | TypeScript naming/style not exhaustively defined (NFR-034) | Adopt minimal proposed naming and strictness only after final review; config owns exact rules. |
| ENG-GAP-07 | Medium | Frontend primitives and features risk business-logic duplication (§5.9, §6.47) | Use layer boundaries and server authority; enforce in review; UI/UX spec owns screen detail. |
| ENG-GAP-08 | High | Migration execution and rollback not fully scripted (§5.46, DBD) | Dedicated step, review recovery and representative upgrade; before relevant deployment. |
| ENG-GAP-09 | High | Global lock order and transaction propagation open (DBD, SPIKE-002/003) | Prove actual PostgreSQL concurrency/rollback and document ordering; early blockers. |
| ENG-GAP-10 | High | Potential floating-point loss or unsafe API money representation (BRP/API) | Exact minor-unit calculations, explicit formatting, deterministic allocation tests; before commerce. |
| ENG-GAP-11 | High | Idempotency and external result unknown require recovery, not retries alone (WFS/API) | Verify duplicate/mismatch/late success and preserve unknown result; before provider/checkout. |
| ENG-GAP-12 | High | Worker lease and interrupted external operation recovery not finalized (SDD/DBD) | SPIKE-005; explicit attempt identity, bounded retry/query/manual evidence; before worker slice. |
| ENG-GAP-13 | High | 19 candidate permission actions unapproved (AUT §14) | Deny candidates, escalate affected feature before implementation; no generic admin or worker bypass. |
| ENG-GAP-14 | High | MFA bootstrap, guest proof, CSRF and revocation details remain open (SEC) | SPIKE-006 plus feature-specific negative verification; no security waiver. |
| ENG-GAP-15 | High | Demo configuration cannot be inferred from environment name (§5.44, NFR-046) | Fail closed on live flags/provider combinations; test negative startup and external operation denial. |
| ENG-GAP-16 | High | Secrets in logs, fixtures or CI artifacts risk disclosure (§5.47, SEC) | Redact and scan; synthetic fixtures; never expose protected evidence; before any shared CI/demo. |
| ENG-GAP-17 | High | Security scan tool and severity triage unresolved (§5.46, NFR-015) | Choose tools and document result interpretation; required release scan, no claim of certification. |
| ENG-GAP-18 | High | Test DB may not exercise PostgreSQL locking (§5.49) | Ephemeral real PostgreSQL with migrations for integration/concurrency; no SQLite substitute. |
| ENG-GAP-19 | Medium | 80% statement coverage denominator not fixed (NFR-037) | Identify business-logic modules and branch/rule tests in Test Plan; define instrumentation in I01. |
| ENG-GAP-20 | Medium | Test data lifecycle, clock, isolation and concurrency harness undefined (§5.49) | Design deterministic factories and parallel tests; record actual behavior; I01 and relevant slices. |
| ENG-GAP-21 | Medium | No formal flaky-test handling (DoD/quality gates) | Propose defect tracking, explain retry/quarantine; required gate cannot pass on hidden failure. |
| ENG-GAP-22 | Medium | Generated API client workflow unresolved (§5.51, API) | Select generator and drift check; OpenAPI authoritative; before typed client integration. |
| ENG-GAP-23 | Medium | Public performance test environment undefined (§3.24) | Define benchmark device/network/host/load/seed; preserve targets; Document 21 and before load verification. |
| ENG-GAP-24 | Medium | Accessibility automation alone insufficient (§6.43, NFR-024) | Manual keyboard/focus/contrast and applicable success criteria; no unverified WCAG conformance claim. |
| ENG-GAP-25 | Medium | Full high-fidelity design not ready (§7.58) | Progressive handoff for affected slices; QG-002 blocks only relevant work; Documents 15–16. |
| ENG-GAP-26 | Medium | Solo review lacks independent peer (§7.5, §7.41) | Structured self-review and automated checks; optional external feedback; branch ruleset compatibility pending. |
| ENG-GAP-27 | Medium | Git board status, merge strategy and check names unresolved (§7.41–43) | Preserve source labels/examples; resolve actual settings at I01/Document 17; no invented live board. |
| ENG-GAP-28 | Medium | DoD N/A handling and evidence shape unspecified (§7.37) | Record reason and evidence in PR/issue, never waive mandatory release conditions. |
| ENG-GAP-29 | High | Quality gates and release criteria can be confused with feature completion (§7.38/52) | Keep QG IDs, 13 release rows, SEV rules separate; early slice not v1.0; Test Plan/release checklist. |
| ENG-GAP-30 | High | Rollback cannot reverse external financial outcomes (§5.48) | Document tested restore and reconciliation; writes restricted; recovery exercise before release. |
| ENG-GAP-31 | Medium | 99.5% uptime target requires operational measurement (NFR-022, §7.52) | Configure monitoring, report observed period; no release-time claim without evidence. |
| ENG-GAP-32 | Medium | Document upkeep could become a second source of truth (§7.37, PR-010) | Use code/config/CI evidence and linked baseline; update only impacted docs; avoid parallel manual registers. |
| ENG-GAP-33 | Medium | Timeboxed spikes and review cadence not execution evidence (§7.15, §7.50) | Track outcome and blockers in issue; failed spike escalates ADR; schedule and estimates remain assumptions. |
| ENG-GAP-34 | High | Unverified live provider and legal compliance (§7.52/58) | Deterministic mock path allowed; commercial launch separate; no unsupported claims. |
| ENG-GAP-35 | Medium | Exact delivery/config/financial residual details still open (BRP, DBD, API) | DoR gate affected operations; standards must not choose new business values or candidate fields. |
| ENG-GAP-36 | Medium | Original PR/issue template not executable configuration (§7.42/44) | Preserve fields and implement once in repository; no duplicate required daily reports. |

### 14.3 Maintenance ownership

| Information | Authoritative location |
| --- | --- |
| Business behavior, policies and invariants | BRP; SRS for requirements and AC |
| Actor grants and candidate permissions | AUT, owner approval |
| Logical behavior and states | UCS/WFS |
| Module boundaries, stack, patterns, architecture decision rationale | SDD and ADR |
| Physical schema, SQL/migrations, wire contract | DBD/API and executable schema/OpenAPI |
| Technical security control parameters | SEC |
| Coding practices, Git/review process, cross-cutting engineering standards and DoR/DoD | ENG (Document 14) |
| UI behavior, tokens, handoff assets | Documents 15–16 and design source |
| Capacity, milestones, backlog and live execution | Documents 17–18 / GitHub Issues and Projects |
| Living risk/decision register | Document 19 |
| Full traceability | Document 20 |
| Test cases, test plan, reports, raw verification evidence | Document 21, later quality artifacts, test code and CI |
| Executable config and scripts | Actual repo files; README/Developer Guide for verified commands |
| Deployment/recovery steps, release verification | Operations docs and release checklist |

Do not copy full permissions, 70-table schema, 124-operation API contracts, 171 SRS requirements, 26 ADR narratives or
full risk register into ENG. A new lint rule usually changes config, not all specs. A business behavior change must
trigger impact analysis and CR; architecture changes require ADR; routine code changes update only relevant docs and
evidence. The approved blueprint is a historical review artifact outside the repository; do not maintain it as a second
operative standard.

<a id="section-15-approval"></a>

## 15. Approval

| Approval item | Status |
| --- | --- |
| Blueprint | Approved by Project Owner |
| Document 14 v1.0 | Approved |
| Candidate implementation choices | Open unless explicitly resolved and validated |
| Candidate permission grants | Unapproved; remain denied |
| Executable repository configuration, CI and test evidence | Not created or executed by this document |

On owner approval this handbook becomes the engineering standards baseline, not an assertion of working software or a
blanket approval of open choices. Maintain it with version control. The approval record belongs to the owner and must
not be fabricated.

<a id="section-appendix-a-review-and-work-item-templates"></a>

## Appendix A — Review and Work Item Templates

### A.1 Pull request template (source §7.42)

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

### A.2 Issue template (source §7.44)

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

### A.3 Verification evidence record (derived example)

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

These templates are content examples, not installed GitHub templates. Transfer them into `.github/` when implemented and
replace the duplicate example with a link. Use real evidence; never mark prefilled template statements as passed without
verification.

<a id="section-appendix-b-source-traceability-and-document-validation"></a>

## Appendix B — Source Traceability and Document Validation

### B.1 Original conversation source map

| Source | Content | Planned destination |
| --- | --- | --- |
| Phase 03 §§3.24–3.31 (source lines 2935–3099) | NFR targets, quality, demo and privacy constraints | Standards quality references; SRS remains normative |
| Phase 05 §§5.5–5.6 (6060–6208) | Selected stack, version pinning, exclusions | Toolchain and dependencies |
| §§5.9–5.14 (6228–6393) | Rendering, state, layers, patterns, conceptual service contracts | Frontend/backend conventions |
| §§5.15, 5.18–5.25 (6394–6432, 6591–6899) | Naming, database integrity, locking, transactions, idempotency | Persistence engineering practices; DBD owns schema |
| §§5.26, 5.29–5.33 (6900–6921, 7168–7338) | REST, errors, auth, threat controls | API and security engineering |
| §§5.42–5.48 (7581–7774) | Performance, environments, CI, logging and recovery | Environment, CI, release evidence |
| §§5.49–5.50 (7775–7815) | Test strategy and design verification | Test standards |
| §5.51 (7816–8011) | Repository tree and module layouts | Repository practice, adjusted approved docs tree |
| §§5.52–5.56 (8012–8162) | ADR, risks, spikes, design traceability | Change control, verification gates |
| §§6.43–6.44, 6.47–6.51 (10094–10144, 10185–10403) | Accessibility, component boundaries, handoff | UI engineering and QA |
| §§7.4–7.6, 7.7–7.9 (10804–10942) | Iterations, WIP, scope freeze | Workflow rules; schedule in Document 17 |
| §§7.15, 7.24–7.26 (11238–11259, 11541–11607) | Spike and milestone evidence, kickoff | Readiness gate |
| §§7.36–7.44 (11839–12150) | DoR/DoD, QG, severity, testing, Git, templates, issues | Core engineering standards |
| §§7.47, 7.48, 7.50–7.52 (12189–12222, 12259–12373) | Risk triggers, metrics, review and release | Evidence and quality gates |
| §§7.55–7.58 (12432–12581) | Planning decisions and limitations | Decision references, no duplicate register |
| Phase 08 kickoff preview (12688–12711) | Reproducible setup and first validation | Implementation entry checklist |

### B.2 Planning decision references (source §7.55; historical extract)

| Decision ID | Proposed planning decision |
| ----------- | ------------------------------------------------------ |
| PD-001 | Agile-inspired iterative development |
| PD-002 | Two-week planning iterations |
| PD-003 | Kanban-based task tracking |
| PD-005 | Maximum one active implementation task |
| PD-006 | GitHub Issues and Projects for execution management |
| PD-007 | Short-lived feature branches and pull requests |
| PD-008 | Early end-to-end vertical slice |
| PD-009 | Requirements-based MVP release gates |
| PD-010 | Should/Could features deferred to enhancement releases |
| PD-013 | Rolling-wave iteration planning |
| PD-014 | Continuous testing throughout implementation |
| PD-015 | Explicit Definition of Ready and Definition of Done |
| PD-016 | Timeboxed architecture validation spikes |
| PD-017 | Progressive high-fidelity UI design completion |
| PD-019 | Formal change control after baseline approval |
| PD-020 | Evidence-based portfolio presentation |

All 20 planning decisions remain in the original baseline; Document 19 will own the living decision register. The
selected 16 above support engineering standards and do not redefine capacity, cost or milestone commitments.

### B.3 Validation and limitations

This document was assembled against the approved blueprint and the original `SHAAJ.md` source, preserving stable
registers and original checklists. The engineering gates are requirements for future work; no configuration, GitHub
ruleset, database, CI pipeline, security scanner, provider, benchmark or runtime test has been executed by this
document. No new permission is granted. Exact package versions, command interfaces, tooling choices,
implementation-specific rules and candidate choices remain open as recorded. The final Test Plan, live backlog, decision
register, and executable configs will own detailed test/evidence and implementation state. Source line anchors refer to
the original exported conversation, not to this handbook.
