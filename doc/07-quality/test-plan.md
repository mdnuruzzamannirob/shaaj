# SHAAJ — Test Plan

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-TST-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Preparation phase | 07 — Project Planning |
| Application | Phase 08 — Implementation; Phase 09 — Testing; applicable release and recovery checks |
| Prepared | 12 December 2026 |
| Requirements basis | SRS 1.0 and approved product, analysis, architecture, design and planning specifications |
| Evidence scope | Planned verification; this document does not establish application test results |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes the verification strategy and acceptance policy. It does not establish passing tests, settle
pending permissions or measurement profiles, authorize live transactions, or accept a release. Observed results
require build-specific evidence and their own review.

## Table of Contents

- [1. Purpose, Scope and Quality Objectives](#1-purpose-scope-and-quality-objectives)
  - [1.1 Purpose and authority](#11-purpose-and-authority)
  - [1.2 In-scope and deferred verification](#12-in-scope-and-deferred-verification)
  - [1.3 Deliverables and responsibility](#13-deliverables-and-responsibility)
  - [1.4 Current repository foundation](#14-current-repository-foundation)
- [2. Verification Strategy and Test Organization](#2-verification-strategy-and-test-organization)
  - [2.1 Test levels and methods](#21-test-levels-and-methods)
  - [2.2 Risk-based suite register](#22-risk-based-suite-register)
  - [2.3 Selection and test design policy](#23-selection-and-test-design-policy)
  - [2.4 Statement coverage and business-rule depth](#24-statement-coverage-and-business-rule-depth)
- [3. Environments, Tooling and Test Data](#3-environments-tooling-and-test-data)
  - [3.1 Environment matrix](#31-environment-matrix)
  - [3.2 Declared commands and remaining automation](#32-declared-commands-and-remaining-automation)
  - [3.3 Synthetic fixture families](#33-synthetic-fixture-families)
  - [3.4 Isolation, clocks and cleanup](#34-isolation-clocks-and-cleanup)
- [4. Requirement Verification Matrix](#4-requirement-verification-matrix)
  - [4.1 Matrix conventions](#41-matrix-conventions)
  - [4.2 Functional requirements](#42-functional-requirements)
  - [4.3 Nonfunctional requirements](#43-nonfunctional-requirements)
  - [4.4 Data requirements](#44-data-requirements)
  - [4.5 External interface requirements](#45-external-interface-requirements)
  - [4.6 Coverage accounting and acceptance](#46-coverage-accounting-and-acceptance)
- [5. Critical Business and Integrity Scenarios](#5-critical-business-and-integrity-scenarios)
  - [5.1 Critical SRS acceptance scenarios](#51-critical-srs-acceptance-scenarios)
  - [5.2 System analysis verification anchors](#52-system-analysis-verification-anchors)
  - [5.3 Critical design verification](#53-critical-design-verification)
  - [5.4 Effective amendment scenarios](#54-effective-amendment-scenarios)
  - [5.5 Concurrency, rollback and boundary depth](#55-concurrency-rollback-and-boundary-depth)
- [6. API, Persistence and Integration Verification](#6-api-persistence-and-integration-verification)
  - [6.1 Contract inventory](#61-contract-inventory)
  - [6.2 API and generated contract checks](#62-api-and-generated-contract-checks)
  - [6.3 Persistence, state and migration](#63-persistence-state-and-migration)
  - [6.4 Idempotency and external uncertainty](#64-idempotency-and-external-uncertainty)
- [7. Security, Authorization and Privacy Verification](#7-security-authorization-and-privacy-verification)
  - [7.1 Security control coverage](#71-security-control-coverage)
  - [7.2 Authorization rules and negative cases](#72-authorization-rules-and-negative-cases)
  - [7.3 Threat, resource and privilege boundaries](#73-threat-resource-and-privilege-boundaries)
  - [7.4 Privacy, uploads, abuse and evidence handling](#74-privacy-uploads-abuse-and-evidence-handling)
- [8. Performance, Reliability and Measurement](#8-performance-reliability-and-measurement)
  - [8.1 Required thresholds and workload](#81-required-thresholds-and-workload)
  - [8.2 Load protocol and error accounting](#82-load-protocol-and-error-accounting)
  - [8.3 Mobile page loading protocol](#83-mobile-page-loading-protocol)
  - [8.4 Reliability and monthly availability](#84-reliability-and-monthly-availability)
- [9. UI, Accessibility, Usability and Compatibility](#9-ui-accessibility-usability-and-compatibility)
  - [9.1 Usability task coverage](#91-usability-task-coverage)
  - [9.2 Evaluation targets](#92-evaluation-targets)
  - [9.3 View, component and responsive coverage](#93-view-component-and-responsive-coverage)
  - [9.4 Accessibility, locale, browsers and SEO](#94-accessibility-locale-browsers-and-seo)
- [10. Recovery and Deployment Verification](#10-recovery-and-deployment-verification)
  - [10.1 Backup and recovery targets](#101-backup-and-recovery-targets)
  - [10.2 Isolated restore drill](#102-isolated-restore-drill)
  - [10.3 Release smoke and failure recovery](#103-release-smoke-and-failure-recovery)
- [11. Execution, Defects and Reporting](#11-execution-defects-and-reporting)
  - [11.1 Execution cadence and change selection](#111-execution-cadence-and-change-selection)
  - [11.2 Evidence record](#112-evidence-record)
  - [11.3 Defect severity and workflow](#113-defect-severity-and-workflow)
  - [11.4 Metrics and report assembly](#114-metrics-and-report-assembly)
- [12. Milestone and Release Acceptance](#12-milestone-and-release-acceptance)
  - [12.1 Engineering gates](#121-engineering-gates)
  - [12.2 Milestone verification handoff](#122-milestone-verification-handoff)
  - [12.3 Entry, suspension and resumption](#123-entry-suspension-and-resumption)
  - [12.4 MVP release criteria](#124-mvp-release-criteria)
  - [12.5 Technical spike evidence](#125-technical-spike-evidence)
- [13. Open Decisions and Verification Readiness](#13-open-decisions-and-verification-readiness)
  - [13.1 Parameter and harness decisions](#131-parameter-and-harness-decisions)
  - [13.2 Verification readiness review](#132-verification-readiness-review)
- [14. Maintenance and Later Quality Deliverables](#14-maintenance-and-later-quality-deliverables)
  - [14.1 Change and evidence maintenance](#141-change-and-evidence-maintenance)
  - [14.2 Test Specifications and Test Report preparation gates](#142-test-specifications-and-test-report-preparation-gates)
- [References](#references)

## 1. Purpose, Scope and Quality Objectives

### 1.1 Purpose and authority

Plan how SHAAJ will verify approved behavior, detect failure and decide whether an increment or release is acceptable.
The scope is a Bangladesh-only, single-brand apparel retailer modeled as a solo engineering portfolio project. Use
synthetic data, mock or supported sandbox payments and mock/manual courier operations. Commercial transactions and
real dispatch remain outside the verification environment.

SRS owns normative requirements and priorities; Business Rules owns effective policy. Workflows and Authorization own
state/actor/resource guards; architecture and design own their contracts. Development Plan owns capacity and milestone
sequencing; Product Backlog owns work acceptance; Risk and Decision Register owns unresolved decisions. Traceability
Matrix owns the complete requirement chain. Resolve a conflict in its owning specification through the relevant change
process before dependent implementation or acceptance.

### 1.2 In-scope and deferred verification

| Scope | Verification commitment |
| --- | --- |
| v1.0 mandatory FRs | 86 M; every applicable requirement and critical flow accepted before release |
| v1.1 enhancements | 11 S; deferred until explicitly enabled; verify safe absence in v1.0 |
| v1.2 enhancements | 3 C; deferred until explicitly enabled; verify safe absence in v1.0 |
| Cross-cutting obligations | 50 NFR + 15 DR + 6 EIR; apply to enabled scope and mandatory safety; document any real N/A |
| Early internal COD slice | MS-002 scope only; not v1.0 acceptance |
| Excluded | Commercial launch, real financial/dispatch activities, unapproved permission grants, actual operational claims without evidence |

Mandatory policy management, financial facts, audit and operational queues remain required when optional CMS,
promotions or reports are disabled. Deferred functional scope is not accepted by absence; v1.0 must remain safe and
usable with those enhancements disabled. A genuine N/A requires a reviewed applicability reason. A missing contract,
blocked environment or unimplemented mandatory behavior is not N/A.

### 1.3 Deliverables and responsibility

| Artifact | Responsibility | Preparation basis |
| --- | --- | --- |
| Test Plan — this document | Strategy, selection, environments, verification intent, measurement and release policy | Approved requirements/design/planning; prospective execution |
| Test Specifications — later deliverable | Concrete cases, preconditions, input values, fixtures, steps, expected effects and executable references | Reviewed feature/API/schema/permission contracts and test harness during Phase 08–09 |
| Test Report — later deliverable | Actual build/environment, executed scope, results, defects, metrics, limitations and release recommendation | Executed tests with reproducible artifacts during Phase 09 or relevant increment/release |
| Traceability Matrix | Requirement → rule/design/work/case/evidence associations | Maintain as real cases and evidence become available |
| CI artifacts and issue records | Actual runs, defects, decisions and retests | Existing execution system; actual links only |

The Project Owner / Solo Developer performs test design, execution, investigation and acceptance review. QA, Security,
UI/UX and Operations identify responsibility areas; they do not imply additional staff or independent review.
Usability participants and any external review must be arranged before use. Application-level privileged approval
still requires its separately authorized actor; project-level self-review cannot bypass that control.

### 1.4 Current repository foundation

Static inspection on 12 December 2026 identifies the following foundation. Run results and historical acceptance were
not assessed in preparing this plan; reconcile any retained evidence before assigning actual work state.

| Artifact | Declared or present | Remaining verification |
| --- | --- | --- |
| Workspace | pnpm/Turborepo scripts for lint, test and build; Node 24 constraint and pnpm pin | Reproducible complete stack, actual command/run evidence and applicable quality coverage |
| API test foundation | Vitest configuration with Nest/Supertest starter and database-URL tests | Domain rules, real database races, contracts, failure/recovery and scoped security coverage |
| Web foundation | Next.js scaffold; lint/build scripts, without a package test script | Actual component/browser/accessibility/critical-journey test setup and evidence |
| Database | Prisma generator/datasource; no domain models in the inspected schema | Reviewed domain migrations, constraints, isolated fixtures and transactional harness |
| CI | Workflow declares frozen-lock install, lint, test and build | Actual run/failure propagation; domain/DB/browser/security/coverage evidence as implemented |

A starter response or configuration test is useful foundation evidence within its own scope; it cannot accept a
commerce requirement. A successful aggregate command cannot establish tests for a package with no test script or an
unimplemented suite. This plan assigns verification intent rather than fabricating a zero or passing execution count.

## 2. Verification Strategy and Test Organization

### 2.1 Test levels and methods

| Test type | Selected tools / method | Scope |
| --- | --- | --- |
| Unit | Vitest | Pricing, refund math, eligibility, state guards |
| Integration | Vitest + real PostgreSQL | Transactions, constraints, concurrency |
| API | Supertest | Validation, permissions, response contracts |
| Provider contract | Mock and sandbox tests | Payment and courier adapters |
| End-to-end | Playwright | Customer purchase and admin fulfillment |
| Performance | k6 | SRS baseline workloads |
| Accessibility | axe-core + manual | Keyboard, focus, semantics, contrast |
| Security | Automated scanning and manual verification | Authentication, access control, injection, uploads |
| Recovery | Restore exercise | Backup integrity and reconciliation |

Use fast domain checks for deterministic rules, real PostgreSQL for persistence/concurrency, API tests for boundary
contracts, and browser tests for user-visible flows. Provider mocks make faults reproducible; sandbox evidence is
conditional on actual access/capability. Review and monitoring provide additional evidence. There is no fixed pyramid
ratio or artificial minimum test count. Selected tools must be configured and verified before use; their mention here
does not establish installation or an executable suite.

### 2.2 Risk-based suite register

| Suite ID | Focus | Methods | Verification purpose | Related gate |
| --- | --- | --- | --- | --- |
| TP-S01 | Foundation & quality | Unit/static review; deployment smoke | Toolchain, lint/type/build, migration, docs reproducibility, CI | QG-001/002/003; SPIKE-001/008 |
| TP-S02 | Customer identity & session | Unit/API/DB/E2E/security | Registration, verification, reset, profile, session isolation, ownership | QG-004/006; RDR-G09 |
| TP-S03 | Public catalog & discovery | Unit/API/DB/E2E | Published projections, SKU filters, sort, search, pagination, hidden drafts | QG-004/005/007; RDR-G06 |
| TP-S04 | Cart & quote | Unit/API/DB/E2E | No reserve, persistent cart, merge, stale price, totals, terms, address | QG-004/005; RDR-G10 |
| TP-S05 | Checkout & reservation | Unit/API/DB/E2E | All-line atomic order/reserve, last SKU race, retry/conflict, immutable snapshots | QG-004/005; SPIKE-002/003 |
| TP-S06 | Payment & reconciliation | Unit/API/DB/provider/E2E | Verified amount/currency/ref, unknown/late/excess, refund obligations | QG-004/005/006; RDR-G11/12 |
| TP-S07 | Orders, shipment & COD | Unit/API/DB/provider/E2E | State guards, expiry, packing, handover, stale events, RTO, collection/settlement | QG-004/005; RDR-G13 |
| TP-S08 | Return, exchange & refund | Unit/API/DB/provider/E2E | Elapsed window, overlap, inspection, replacement, cap, controlled retry | QG-004/005/006; RDR-G14/15 |
| TP-S09 | Admin catalog & inventory | Unit/API/DB/E2E | Publication, variants, receipt/adjustment, movement evidence, archive | QG-004/005; RDR-G06/07 |
| TP-S10 | Staff authorization & audit | Unit/API/DB/security/E2E | Roles, MFA, scope, revoked sessions, approvals, candidate denial, audit | QG-006; RDR-G07/08/09/18 |
| TP-S11 | Policy & optional features | Unit/API/DB/E2E | Mandatory content, conditional promotions, reporting, notes, wishlist, reviews | QG-004/006; RDR-G16/23 |
| TP-S12 | External integrations & worker | Provider/API/DB/security | Mock/sandbox boundary, lost ACK, retries, jobs, media, email and callback auth | QG-004/005/006; SPIKE-004/005/007 |
| TP-S13 | Performance & availability | Performance/monitoring | k6 dataset and load, LCP browser profile, p95, errors, uptime observation | QG-008; RDR-G21/22 |
| TP-S14 | Accessibility & usability | E2E/accessibility/manual | Reflow, keyboard, semantic states, contrast, cross-browser, task comprehension | QG-007; RDR-G20/21 |
| TP-S15 | Data integrity & migration | DB integration/review | Keys, constraints, audit/snapshots, money, migration and history | QG-005; RDR-G04/05/15 |
| TP-S16 | Recovery & release safety | Recovery/security/smoke | Off-host restore, RPO/RTO, reconciliation, deployment, live disabled | QG-008; RDR-G22/24 |
| TP-S17 | Privacy, security & abuse | Security/API/DB/review | Secrets, rate limits, CSRF, uploads, private projection, retention, scanning | QG-006; RDR-G17/18 |
| TP-S18 | Localization, SEO & compatibility | E2E/API/review | BDT, Asia/Dhaka, Unicode, Bangladesh addresses, canonical URLs, private indexing | QG-007; NFR-029–033/049–050 |

TP-S01–TP-S18 are local planning groups. They are not implemented runner commands, actual test-case IDs, staffing
assignments or passed suites. Cases may support several suites; keep one executable test and one evidence record where
the same boundary is exercised. Apply all relevant obligations beyond the primary suite shown in Section 4.

### 2.3 Selection and test design policy

Start with the complete requirement, business rule and invariant. Define the positive outcome and meaningful
invalid/boundary cases; add state, authorization, concurrency, interruption and recovery cases according to risk.
Assert persisted state and forbidden side effects alongside HTTP or browser output. Unit/mocked tests cannot prove
PostgreSQL locks or database rollback. Use independent transactions and real constraints for those claims.

Run affected checks for each change and applicable regression before integration. Review skipped, quarantined, flaky,
blocked and unimplemented cases against release scope even when the runner exits successfully. A retry does not erase
an earlier failure. Resolve the cause and retain original and retest evidence. Decompose high-level scenarios into
concrete cases when reviewed contracts and fixtures are available.

### 2.4 Statement coverage and business-rule depth

NFR-037 targets at least 80% statement coverage for identified business-logic modules, supplemented by meaningful
branch/rule tests. It is not a repository-wide or line-coverage threshold. Initial functional areas are pricing and
money allocation, cart conversion, checkout/reservation, state transitions, eligibility/exchange/refund caps,
idempotency, authorization/policy enforcement and financial recognition.

Before accepting affected business logic, record actual code paths, include/exclude rules, instrumentation and the
statement denominator. Retain the same scope for a comparison; review any changed denominator. Report uncovered
critical rules even above 80%. Scaffold/generated code and an aggregate passing test command cannot substitute for
identified domain coverage. TP-D03 owns the concrete measurement configuration before use.

## 3. Environments, Tooling and Test Data

### 3.1 Environment matrix

| Environment | Planned use and safeguards | Required evidence / dependency |
| --- | --- | --- |
| Local | Docker Compose, synthetic fixtures, mock providers, Mailpit, isolated object store; no actual customer records | Reproducible setup, pinned toolchain, validated env; SPIKE-001 |
| Test/CI | Ephemeral real PostgreSQL (selected PG18, validate actual version), migrations, separate worker/provider stubs and private storage; fresh deterministic dataset per suite | Seed and isolation proof, migration, concurrency; RDR-G02/03/04/05 |
| Staging | Production-like configuration, HTTPS, scoped test staff, mock and authorized sandbox only; separate bucket, DB, credentials and email sink | Record hardware/runtime/config, deploy smoke and no live calls; SPIKE-004/008 |
| Portfolio Demo | Synthetic records; mock/sandbox with explicit safe config; constrained admin/reviewer accounts; no destructive load or restore against public demo | Demo label, live-disabled checks, monitoring, smoke, controlled rollback; RDR-G22/24 |
| Commercial Production | Out of scope; no live credentials, real payment, courier dispatch or commercial readiness claim | Separate approval and compliance evidence |

Commercial Production is listed to make the boundary explicit; it is not an environment to provision or test under
this plan. Keep local/test/staging storage, credentials, sessions, callback destinations and notification sinks
separate. No destructive load, reset or restore drill runs against the public demo.

### 3.2 Declared commands and remaining automation

| Declared command / configuration | Current role | Coverage limitation / required handoff |
| --- | --- | --- |
| `pnpm lint` | Root Turborepo lint task | Runs package lint scripts; verify affected type/static scope and actual failure propagation |
| `pnpm test` | Root Turborepo test task with Prisma generation dependency | API Vitest includes unit/config and starter Supertest files; web has no test script; real domain and browser suites remain to implement |
| `pnpm build` | Root Turborepo build with configured generation dependency | Build evidence does not establish runtime, security or behavioral acceptance |
| `pnpm --filter api test` | Declared API Vitest runner | Requires valid isolated environment; exact DB integration fixtures/worker lifecycle still need implementation |
| `.github/workflows/ci.yml` | Declares frozen-lock install with lifecycle scripts disabled, local test configuration, lint/test/build | Review generated-client preparation, safe test configuration and actual CI results; no inferred DB/browser/scanner job |
| Future specialized runners | Playwright, k6, accessibility, scans, coverage and restore tooling per approved engineering design | Choose/configure exact version, command, environment and artifact output before execution; no nonexistent root scripts prescribed |

Record executable commands in the actual harness and Test Specifications once available. Keep configuration failures
visible. A feature test must use the intended isolated database and fake provider boundary, regardless of which
aggregate script invokes it. Do not reuse a developer or demo database implicitly.

### 3.3 Synthetic fixture families

| Fixture family | Variation and expected behavior |
| --- | --- |
| Identity and access | Guest carts, verified/unverified customers A/B, expired/revoked sessions, each approved staff role and no-permission identity; wrong audience, independent approver fixture only after approval, all 19 pending action decisions denied. Never use live credentials. |
| Catalog | Draft/incomplete, published, archived, multiple collections, category tree; size M/L and colors across variants including same-SKU combined filter, zero stock and stable sort tie. Product and SKU unique; public visibility oracle. |
| Inventory | 0/1/2/3 units, competing reservations, receive duplicate, insufficient multi-line order, adjustment reason, failed inspection, sellable restock, replacement shipment; reconcile ledger and balances before/after. |
| Money/checkout | BDT integer minor units, subtotal 100000 and Dhaka charge 7000 = 107000; outside Dhaka 13000; stale version, terms and address, exact tie/half-up/discount residual, partial refund cap incl. pending commitments. No invented per-unit residual rule. |
| Payment | COD unpaid then verified collection, mock successful/failed/unknown/late/excess attempts, wrong amount/currency/ref, callback replay, lost ACK, provider event reordering. Use provider-independent query facts and clocks. |
| Fulfillment | Pending/confirmed/packed/shipped/delivered/failed/RTO, resolved and unresolved booking, no handover vs handover proof, duplicate/stale event, separate settlement facts. |
| After-sales | Delivered at known UTC and business date; day 5, seven elapsed day boundary, quantities 2 vs 3, overlapping requests, damaged item, same product/equal value replacement and no stock, approved refund retry. |
| Media & privacy | Synthetic Unicode text and images; valid/invalid signature, oversize, private order evidence, expired access, cross-customer and log redaction sentinels. No real customer image or address. |
| Operational | Seeded outbox/inbox/job rows, interrupted worker, stale lease, idempotency key and matching/different canonical request, audit record, corrupt/valid backup copies in isolated restore environment. |
| Performance | Baseline of 2,000 products, 10,000 variants, 20,000 historical orders, 5,000 synthetic customers as baseline; additional cart/order operations generated during run; seed/report actual counts and stock pool. |

The listed amounts and data variations are fixtures, not real customer or merchant data. Verify checkout charges
against the current configured delivery policy. Use non-deliverable test contacts, local email capture and safe
provider stubs. The independent approver fixture is valid only after its authority is explicitly resolved; otherwise
test denial and keep the affected success case blocked.

### 3.4 Isolation, clocks and cleanup

Use deterministic seeds/clocks, distinct operation identities and separate sessions/transactions. Confirm the
connection target before migrations or destructive cleanup. Choose isolated databases/schemas and a worker lifecycle
that prevents cross-test consumption; prove reset and orphan cleanup. Never wrap competing operations in a single
shared rollback transaction to simulate concurrency.

Use synchronization barriers to force a race and record observed ordering; arbitrary sleeps are not a concurrency
oracle. Capture pre/post balances, rows, audit/outbox and external mock facts. Inject faults only in the isolated
authorized environment. Redact secrets and personal-like sentinels in artifacts, and apply approved retention and
access controls. The exact fixture and artifact lifecycle is TP-D02/TP-D13 and the relevant privacy gate.

## 4. Requirement Verification Matrix

### 4.1 Matrix conventions

Each row links the owning SRS clause and identifies release applicability, selected scenario anchors, verification
focus, primary suite and unresolved gate. Read the entire clause and effective amendments before authoring cases. The
short focus and associations do not replace the requirement. Traceability Matrix owns the full business, analysis,
architecture, UI and BL relationships.

All rows are planning intent. “Planned” does not assert a test exists or has not previously run; “Deferred” identifies
release scope. Observed outcomes belong to actual test records. A missing selected scenario/gate association is not an
exemption. Link actual case IDs and build-specific evidence into the RTM when available.

### 4.2 Functional requirements

| Requirement | Release applicability | Selected scenario anchors | Verification focus | Primary suite / methods | Related gates | Planning disposition |
| --- | --- | --- | --- | --- | --- | --- |
| [FR-001](../02-requirements/srs.md#fr-001) | M / v1.0 | — | Unique email; duplicate/invalid registration rejected; account remains unverified until proof. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-002](../02-requirements/srs.md#fr-002) | M / v1.0 | — | Valid login/logout and wrong credential; rotate/revoke session; verify audience and rate limits. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-003](../02-requirements/srs.md#fr-003) | M / v1.0 | — | Valid, expired, replayed and wrong-account email proof; no unverified activation. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-004](../02-requirements/srs.md#fr-004) | M / v1.0 | — | Generic recovery response; single-use expiring token; reset revokes applicable sessions. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-005](../02-requirements/srs.md#fr-005) | M / v1.0 | — | Read/edit own profile; reject foreign account and disallowed fields. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-006](../02-requirements/srs.md#fr-006) | S / deferred v1.1 | — | Add/update/delete own saved addresses; foreign address denied; checkout works without saved address feature. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Deferred; verification planned |
| [FR-007](../02-requirements/srs.md#fr-007) | M / v1.0 | AC-005, UX-TC-003 | Guest order with required contact and terms; no account forced; post-placement access requires order-specific proof. | TP-S05; API/DB/E2E | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-008](../02-requirements/srs.md#fr-008) | M / v1.0 | — | Change password with current credential; old sessions invalidated; reject invalid or stale authorization. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | Planned; evidence recorded with actual case |
| [FR-009](../02-requirements/srs.md#fr-009) | M / v1.0 | — | Public homepage navigation, featured published content and fallback when optional CMS disabled. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-010](../02-requirements/srs.md#fr-010) | M / v1.0 | — | Category listing exposes only published eligible products; unknown category/empty state. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-011](../02-requirements/srs.md#fr-011) | M / v1.0 | — | Collection membership including multi-collection product; unpublished products hidden. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-012](../02-requirements/srs.md#fr-012) | M / v1.0 | UX-TC-001 | Name/keyword search, empty results, pagination and no draft exposure. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-013](../02-requirements/srs.md#fr-013) | M / v1.0 | UX-TC-001 | Combined size/color/availability applies to same eligible SKU; price and category boundaries. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-014](../02-requirements/srs.md#fr-014) | M / v1.0 | UX-TC-001 | Ascending/descending price and newest arrival; stable pagination and tie handling subject to API decision. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-015](../02-requirements/srs.md#fr-015) | M / v1.0 | AC-002, UX-TC-002 | Published details and variant stock; zero-stock product visible but purchase disabled; no draft direct URL. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | Planned; evidence recorded with actual case |
| [FR-016](../02-requirements/srs.md#fr-016) | C / deferred v1.2 | — | Authenticated own wishlist add/remove; duplicate harmless and feature disabled at v1.0. | TP-S11; API/DB/E2E | RDR-G23 | Deferred; verification planned |
| [FR-017](../02-requirements/srs.md#fr-017) | M / v1.0 | AC-002 | Add eligible variant and quantity; reject invalid/unavailable SKU; no inventory reservation. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-018](../02-requirements/srs.md#fr-018) | M / v1.0 | — | Update quantity within stock; zero/invalid/excess handling per API; no inventory reservation. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-019](../02-requirements/srs.md#fr-019) | M / v1.0 | — | Remove item and clear cart; ownership and replay; no stock effect. | TP-S04; API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-020](../02-requirements/srs.md#fr-020) | M / v1.0 | AC-004 | Recompute merchandise subtotal from current server prices; no stale or client-authoritative total. | TP-S04; API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-021](../02-requirements/srs.md#fr-021) | M / v1.0 | SA-TC-014 | Reload/persist carts; atomic idempotent login merge; forced failure preserves both originals. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-022](../02-requirements/srs.md#fr-022) | M / v1.0 | AC-002, AC-004, SA-TC-014 | Sum same SKU, cap at stock, remove unpublished/unavailable, apply current prices and notify; revalidate checkout separately; no reserve. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-023](../02-requirements/srs.md#fr-023) | M / v1.0 | AC-005, UX-TC-003 | Guest/account checkout valid paths; unauthenticated guest cannot read unrelated order; no optional address dependency. | TP-S05; API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-024](../02-requirements/srs.md#fr-024) | M / v1.0 | AC-005 | Required fields including email/mobile/terms; invalid district/area/contact rejected; optional instructions preserved. | TP-S04; Unit/API/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-025](../02-requirements/srs.md#fr-025) | M / v1.0 | AC-006, UX-TC-004 | Serviceable zone charge from configured area; Dhaka/outside default; reject unsupported area; calendar/zone decisions open. | TP-S04; Unit/API/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-026](../02-requirements/srs.md#fr-026) | S / deferred v1.1 | AC-027, AC-028, SA-TC-012 | Enabled coupon eligibility and exact minor-unit half-up/largest-remainder allocation with stable tie; disabled no application. | TP-S04; Unit/API/DB | RDR-G04, RDR-G10 | Deferred; verification planned |
| [FR-027](../02-requirements/srs.md#fr-027) | M / v1.0 | AC-004, AC-006, AC-028, UX-TC-004 | Itemized authoritative payable and snapshot reconciliation; price change requires reconfirmation; promotions disabled still works. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-028](../02-requirements/srs.md#fr-028) | M / v1.0 | AC-003, AC-004, AC-007, SA-TC-001 | Real PostgreSQL final-stock race and all-lines rollback; exactly one winner at stock one; no negative stock. | TP-S05; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-029](../02-requirements/srs.md#fr-029) | M / v1.0 | AC-017 | Unique order number, immutable names/SKU/attributes/prices/discounts/address and cost after edits. | TP-S05; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-030](../02-requirements/srs.md#fr-030) | M / v1.0 | AC-007, SA-TC-002, SA-TC-003 | Same submission/key/payload yields one order and reservation; changed payload conflict; retry after uncertain response. | TP-S05; Unit/API/DB/E2E | RDR-G04, RDR-G10 | Planned; evidence recorded with actual case |
| [FR-031](../02-requirements/srs.md#fr-031) | M / v1.0 | AC-008, UX-TC-003 | Valid simulated COD placement and confirmation; payment unpaid until verified collection; no live transaction. | TP-S06; Unit/API/DB/E2E | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-032](../02-requirements/srs.md#fr-032) | M / v1.0 | AC-009 | Mock/sandbox online attempt, independent verification and unknown recovery; live mode disabled. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-033](../02-requirements/srs.md#fr-033) | M / v1.0 | AC-010, SA-TC-005 | Distinct attempt and order/amount/currency refs; genuine late/excess payment retained separately from duplicate. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-034](../02-requirements/srs.md#fr-034) | M / v1.0 | AC-009, AC-011, SA-TC-004, UX-TC-005 | Verify provider identity, order, amount/currency; forged redirect and mismatch cannot confirm. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-035](../02-requirements/srs.md#fr-035) | M / v1.0 | AC-010, SA-TC-005 | Duplicate event one transaction; distinct genuine excess recorded and escalated; concurrent replay safe. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-036](../02-requirements/srs.md#fr-036) | M / v1.0 | UX-TC-005 | Definitive failed retry within remaining original 15 min only; unknown/expired blocked pending reconciliation/recovery. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-037](../02-requirements/srs.md#fr-037) | M / v1.0 | AC-012, AC-013, SA-TC-004, SA-TC-006, UX-TC-005 | 15 min initiation cutoff, 5 min reconciliation, 60 min escalation; timeout alone no release; definitive eligible release once. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [FR-038](../02-requirements/srs.md#fr-038) | M / v1.0 | — | Authorized verified COD collection and courier settlement independently reconciled; duplicate/mismatch and unresolved scope gates. | TP-S07; Unit/API/DB/provider | RDR-G13, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-039](../02-requirements/srs.md#fr-039) | M / v1.0 | AC-013, AC-020, AC-025, AC-026, SA-TC-005, SA-TC-012, SA-TC-013, UX-TC-012 | Full/partial refund original net units, pending cap and shipping policy; concurrent cap, unknown retry no duplicate; residual rule open. | TP-S08; Unit/API/DB/provider | RDR-G13, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-040](../02-requirements/srs.md#fr-040) | M / v1.0 | AC-018 | Authenticated own order list/detail and immutable history; foreign order and sensitive projection denied. | TP-S07; API/DB/E2E/security | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-041](../02-requirements/srs.md#fr-041) | M / v1.0 | AC-019, UX-TC-006 | Verified guest order-specific proof; guessed order/email, expired/replayed token and foreign resource denied. | TP-S02; API/DB/security/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-042](../02-requirements/srs.md#fr-042) | M / v1.0 | — | Authorized order list, search and filter with scoped projection; reject unauthorized access; no optional analytics substitution. | TP-S07; API/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-043](../02-requirements/srs.md#fr-043) | M / v1.0 | AC-008, SA-TC-007, UX-TC-010 | COD confirmed only after verification; payment unpaid; pending 24 h expiry vs confirmation race. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-044](../02-requirements/srs.md#fr-044) | M / v1.0 | AC-009, AC-011, AC-013, SA-TC-005 | Verified late success preserve allocation or recover only if eligible and stock; terminal cancelled never reopen; refund obligation otherwise. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-045](../02-requirements/srs.md#fr-045) | M / v1.0 | AC-015, AC-016, SA-TC-008, SA-TC-009, UX-TC-010 | Allowed state transitions and immutable history; reject Pending to Delivered and cross-domain inferred state. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-046](../02-requirements/srs.md#fr-046) | M / v1.0 | AC-014, SA-TC-008, SA-TC-009 | Pre-pack eligible cancellation; manager-only packed exception, resolved booking and safe payment, no handover; cancel/dispatch race. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-047](../02-requirements/srs.md#fr-047) | M / v1.0 | — | Generate receipt with immutable purchased items and itemized financial summary; authorized retrieval and no tax-invoice compliance claim. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-048](../02-requirements/srs.md#fr-048) | M / v1.0 | — | Preserve timestamp, actor and reason for order status changes; reject history tampering and verify rollback with transition. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | Planned; evidence recorded with actual case |
| [FR-049](../02-requirements/srs.md#fr-049) | M / v1.0 | AC-006 | Authorized delivery area and charge edit; invalid area/rate rejected; quoted snapshot unchanged. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | Planned; evidence recorded with actual case |
| [FR-050](../02-requirements/srs.md#fr-050) | M / v1.0 | AC-033, UX-TC-010 | Packed eligible shipment booking; unknown response lookup; no second active original outbound; no stock consumption at booking. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | Planned; evidence recorded with actual case |
| [FR-051](../02-requirements/srs.md#fr-051) | M / v1.0 | AC-033 | Record courier/consignment/tracking identity and preserve history; duplicate refs and malformed evidence rejected. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | Planned; evidence recorded with actual case |
| [FR-052](../02-requirements/srs.md#fr-052) | M / v1.0 | AC-032, SA-TC-011 | Verified authorized/manual status event; stale event cannot regress delivery; event replay safe. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | Planned; evidence recorded with actual case |
| [FR-053](../02-requirements/srs.md#fr-053) | M / v1.0 | UX-TC-006 | Own/verified guest tracking; no leaked third-party/private metadata; unknown state accurately shown. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | Planned; evidence recorded with actual case |
| [FR-054](../02-requirements/srs.md#fr-054) | M / v1.0 | AC-032, SA-TC-011 | Failed delivery, reattempt or RTO receipt evidence and inspection; no repeated consumption or false delivered state. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | Planned; evidence recorded with actual case |
| [FR-055](../02-requirements/srs.md#fr-055) | M / v1.0 | SA-TC-017 | Significant order/shipment event creates durable notification; dedupe, failure retry; committed order not rolled back. | TP-S12; DB/provider/E2E | RDR-G12 | Planned; evidence recorded with actual case |
| [FR-056](../02-requirements/srs.md#fr-056) | M / v1.0 | AC-021, UX-TC-007 | Eligible owned delivered item request; reject unrelated order/item and ineligible quantity. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-057](../02-requirements/srs.md#fr-057) | M / v1.0 | AC-021, AC-022, UX-TC-007 | Seven elapsed-day boundary, overlapping active requests and released rejection/cancellation; exception routed to authorized review. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-058](../02-requirements/srs.md#fr-058) | M / v1.0 | — | Reason, quantity and private supporting evidence; type/size/ownership validation and authorized retrieval. | TP-S08; API/DB/security/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-059](../02-requirements/srs.md#fr-059) | M / v1.0 | UX-TC-011 | Scoped approve/reject with reason and valid state; no early replacement allocation or unapproved reviewer authority. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-060](../02-requirements/srs.md#fr-060) | M / v1.0 | AC-023, SA-TC-016 | Record physical receipt and inspection; rejected reason, disputes handled by authorized review; allocate only after success. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-061](../02-requirements/srs.md#fr-061) | M / v1.0 | AC-023, SA-TC-016 | Only inspected sellable restock increases availability; non-sellable/uninspected excluded; replay and refund independence. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-062](../02-requirements/srs.md#fr-062) | M / v1.0 | AC-024, UX-TC-007 | Same-product equal-value replacement reserve after successful inspection; retain until handover/cancel; unavailable alternative/refund. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-063](../02-requirements/srs.md#fr-063) | M / v1.0 | AC-025, AC-026, SA-TC-012, SA-TC-013, UX-TC-012 | Refund obligation ties original order/items/transaction; failed/unknown obligation retained; controlled retry and cap. | TP-S08; Unit/API/DB/provider | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-064](../02-requirements/srs.md#fr-064) | M / v1.0 | SA-TC-017 | Authorized customer progress and significant decisions notification; no internal evidence leakage. | TP-S12; API/DB/provider/E2E | RDR-G14, RDR-G15 | Planned; evidence recorded with actual case |
| [FR-065](../02-requirements/srs.md#fr-065) | M / v1.0 | AC-001, UX-TC-008 | Create/edit valid product under approved grant; invalid fields and unauthorized writes rejected. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-066](../02-requirements/srs.md#fr-066) | M / v1.0 | — | Hierarchical category parent integrity and cycle protection; candidate write grant remains denied until approved. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-067](../02-requirements/srs.md#fr-067) | M / v1.0 | — | Multi-collection membership and removal; category independent; candidate grant gate. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-068](../02-requirements/srs.md#fr-068) | M / v1.0 | — | Size/color and supported attributes with unique eligible variant combination; invalid attributes rejected. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-069](../02-requirements/srs.md#fr-069) | M / v1.0 | AC-001 | Unique SKU and valid product relation; duplicate rejected; stable SKU references. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-070](../02-requirements/srs.md#fr-070) | M / v1.0 | — | Positive valid price and variant price behavior; server authority and existing purchase snapshot preserved. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-071](../02-requirements/srs.md#fr-071) | M / v1.0 | — | Authorized product-only media upload/reorder/remove and size guide; invalid file and private-evidence cross-scope denied. | TP-S09; API/DB/security/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-072](../02-requirements/srs.md#fr-072) | M / v1.0 | AC-001, UX-TC-008 | Incomplete draft cannot publish; complete zero-stock may publish but not purchased; cache/public projection correct. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-073](../02-requirements/srs.md#fr-073) | M / v1.0 | AC-017 | Unpublish/archive without deleting historical purchase snapshots; no public exposure; scoped action gate. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | Planned; evidence recorded with actual case |
| [FR-074](../02-requirements/srs.md#fr-074) | M / v1.0 | UX-TC-009 | On-hand/reserved/available invariant per SKU; excluded inspection/damaged stock; public projection separate. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-075](../02-requirements/srs.md#fr-075) | M / v1.0 | SA-TC-010, UX-TC-009 | Identified receiving operation and weighted cost movement; duplicate receipt/rollback/concurrent update safe. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-076](../02-requirements/srs.md#fr-076) | M / v1.0 | AC-029 | Adjustment quantity/reason and audit; reject below active allocation; atomic movement. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-077](../02-requirements/srs.md#fr-077) | M / v1.0 | AC-003, SA-TC-001 | Real PG concurrent reserve/adjust tests; stock never negative; exactly one success on last unit. | TP-S05; Unit/DB/API | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-078](../02-requirements/srs.md#fr-078) | M / v1.0 | AC-012, AC-013, AC-014, SA-TC-006, SA-TC-007 | Release reserved only once after eligible cancellation/reconciled expiry; pending COD 24h, confirmed retained; unknown holds. | TP-S05; Unit/DB/API | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-079](../02-requirements/srs.md#fr-079) | M / v1.0 | AC-015, SA-TC-008, UX-TC-010 | Physical handover decreases both on-hand and reserved once; booking/replay does not consume. | TP-S07; Unit/DB/API | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-080](../02-requirements/srs.md#fr-080) | M / v1.0 | AC-029, SA-TC-010 | Every committed balance change has auditable movement; rollback and restricted history fields. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | Planned; evidence recorded with actual case |
| [FR-081](../02-requirements/srs.md#fr-081) | S / deferred v1.1 | — | Configurable low-stock threshold boundaries; optional alert/report remains disabled in v1.0. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | Deferred; verification planned |
| [FR-082](../02-requirements/srs.md#fr-082) | M / v1.0 | — | Staff-only authentication, required MFA, separate session audience, deactivation/revoke and secure recovery gate. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | Planned; evidence recorded with actual case |
| [FR-083](../02-requirements/srs.md#fr-083) | M / v1.0 | AC-034 | Authorized staff lifecycle; subsequent protected operation denied after deactivation; no self escalation. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | Planned; evidence recorded with actual case |
| [FR-084](../02-requirements/srs.md#fr-084) | M / v1.0 | SA-TC-015, SA-TC-018, UX-TC-013 | Predefined roles and scoped grant/revoke; separate owner-authorized approval, no self-benefit, stale/replayed approval denied. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | Planned; evidence recorded with actual case |
| [FR-085](../02-requirements/srs.md#fr-085) | M / v1.0 | AC-018, AC-019, AC-020, AC-034, SA-TC-009, SA-TC-015, SA-TC-018, UX-TC-013 | Every protected command checks current account/session/grant/ownership/state; MFA and audit; wrong audience, foreign resource and candidate grant denied. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | Planned; evidence recorded with actual case |
| [FR-086](../02-requirements/srs.md#fr-086) | M / v1.0 | — | Scoped legitimate customer search/view; approved projection only; unresolved candidate access denied. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G18 | Planned; evidence recorded with actual case |
| [FR-087](../02-requirements/srs.md#fr-087) | S / deferred v1.1 | — | Scoped support note creation, protected visibility and disabled-feature denial; no public note access. | TP-S10; API/DB/security | RDR-G07, RDR-G18 | Deferred; verification planned |
| [FR-088](../02-requirements/srs.md#fr-088) | M / v1.0 | AC-029 | Audit critical admin/finance changes with actor/resource/time; no ordinary modification/deletion; restricted read. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G18 | Planned; evidence recorded with actual case |
| [FR-089](../02-requirements/srs.md#fr-089) | M / v1.0 | — | Supported business vs security settings separation, validated values and audit; no admin implied business grant. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G18 | Planned; evidence recorded with actual case |
| [FR-090](../02-requirements/srs.md#fr-090) | S / deferred v1.1 | — | Authorized coupon lifecycle and disabled feature; invalid dates/rates/limits rejected. | TP-S11; Unit/API/DB/E2E | RDR-G23 | Deferred; verification planned |
| [FR-091](../02-requirements/srs.md#fr-091) | S / deferred v1.1 | AC-027, AC-028 | One coupon per order, dates/eligibility/usage limits and concurrent cap; invalid coupon rejected; exact discount. | TP-S11; Unit/API/DB/E2E | RDR-G23 | Deferred; verification planned |
| [FR-092](../02-requirements/srs.md#fr-092) | S / deferred v1.1 | — | Authorized campaigns/featured collections if enabled; schedule/public projection and optional management disabled otherwise. | TP-S11; Unit/API/DB/E2E | RDR-G23 | Deferred; verification planned |
| [FR-093](../02-requirements/srs.md#fr-093) | S / deferred v1.1 | — | Authorized homepage banner and featured product management when enabled; published content safe; mandatory policies independent. | TP-S11; Unit/API/DB/E2E | RDR-G23 | Deferred; verification planned |
| [FR-094](../02-requirements/srs.md#fr-094) | M / v1.0 | — | Public required policies and authorized mandatory policy management independently of optional CMS; version and publish gate. | TP-S11; API/DB/E2E/security | RDR-G16 | Planned; evidence recorded with actual case |
| [FR-095](../02-requirements/srs.md#fr-095) | S / deferred v1.1 | — | Sales/order/inventory summaries, placed/confirmed/delivered event timestamps, gross merchandise sales on verified delivery, active-SKU thresholds; underlying facts retained. | TP-S11; Unit/API/DB/E2E | RDR-G15, RDR-G23 | Deferred; verification planned |
| [FR-096](../02-requirements/srs.md#fr-096) | S / deferred v1.1 | — | Filter date range and business status using Asia/Dhaka start-inclusive/end-exclusive event boundaries; verify matching facts. | TP-S11; Unit/API/DB/E2E | RDR-G15, RDR-G23 | Deferred; verification planned |
| [FR-097](../02-requirements/srs.md#fr-097) | S / deferred v1.1 | — | Revenue/COGS/returns/collection/settlement distinction; purchase-time cost and sellable-return-only reversal; Asia/Dhaka boundaries. | TP-S11; Unit/API/DB/E2E | RDR-G15, RDR-G23 | Deferred; verification planned |
| [FR-098](../02-requirements/srs.md#fr-098) | C / deferred v1.2 | — | Authorized scoped CSV export only if enabled; allowed fields, date bounds and no private leak; candidate grant denied. | TP-S11; API/DB/security | RDR-G15, RDR-G23 | Deferred; verification planned |
| [FR-099](../02-requirements/srs.md#fr-099) | M / v1.0 | — | Authorized audit history and permitted filters/projection; security, financial and operational audit scopes separated. | TP-S10; API/DB/security | RDR-G07, RDR-G18 | Planned; evidence recorded with actual case |
| [FR-100](../02-requirements/srs.md#fr-100) | C / deferred v1.2 | — | Verified-purchase review submission and distinct moderation when enabled; nonbuyer/foreign review denied; no implicit grant. | TP-S11; API/DB/E2E | RDR-G23 | Deferred; verification planned |

### 4.3 Nonfunctional requirements

| Requirement | Release applicability | Selected scenario anchors | Verification focus | Primary suite / methods | Related gates | Planning disposition |
| --- | --- | --- | --- | --- | --- | --- |
| [NFR-001](../02-requirements/srs.md#nfr-001) | Applicable / enabled scope | — | Measure LCP on agreed mobile profile, cold/warm catalog and representative key pages; <=2.5 s. | TP-S13; Performance/browser measurement | RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-002](../02-requirements/srs.md#nfr-002) | Applicable / enabled scope | — | Measure catalog p95 <=500 ms at SRS workload; include filter queries and cache conditions. | TP-S13; Performance/k6 | RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-003](../02-requirements/srs.md#nfr-003) | Applicable / enabled scope | — | Measure internal checkout p95 <=1 s excluding provider time, instrument internal latency separately. | TP-S13; Performance/k6 | RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-004](../02-requirements/srs.md#nfr-004) | Applicable / enabled scope | — | Sustain 100 simulated users for 15 min after warm-up with prescribed dataset and 70/20/10 mix. | TP-S13; Performance/k6 | RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-005](../02-requirements/srs.md#nfr-005) | Applicable / enabled scope | — | Measure unexpected server error rate <1% using explicit request denominator and workload. | TP-S13; Performance/k6 | RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-006](../02-requirements/srs.md#nfr-006) | Applicable / enabled scope | — | Inspect deployed TLS and redirect/transport configuration; verify protected endpoints HTTPS. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-007](../02-requirements/srs.md#nfr-007) | Applicable / enabled scope | — | Inspect stored hashes and salt, verify adaptive algorithm configuration and reject plaintext. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-008](../02-requirements/srs.md#nfr-008) | Applicable / enabled scope | AC-018, AC-019, AC-020, SA-TC-015, SA-TC-018 | Test anonymous/wrong audience, foreign resources, revoked roles and denied candidate grants. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-009](../02-requirements/srs.md#nfr-009) | Applicable / enabled scope | — | Test invalid DTO, injection, XSS/CSRF, overposting and malformed file inputs. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-010](../02-requirements/srs.md#nfr-010) | Applicable / enabled scope | AC-019 | Exercise account recovery/login/guest abuse limits and non-enumerating responses. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-011](../02-requirements/srs.md#nfr-011) | Applicable / enabled scope | AC-034, SA-TC-018 | Verify expiry, logout, password change, deactivation and revocation with prior session. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-012](../02-requirements/srs.md#nfr-012) | Applicable / enabled scope | — | Inspect repo, build output, environment and client bundles for secret exposure. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-013](../02-requirements/srs.md#nfr-013) | Applicable / enabled scope | — | Inject sentinel tokens/passwords/provider credentials and verify redaction in logs/errors. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-014](../02-requirements/srs.md#nfr-014) | Applicable / enabled scope | — | Reject forged/mismatched callbacks; independently verify distinct payment and courier evidence. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-015](../02-requirements/srs.md#nfr-015) | Applicable / enabled scope | — | Review findings and release gate: no unresolved known critical/high exploitable issue. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-016](../02-requirements/srs.md#nfr-016) | Applicable / enabled scope | SA-TC-015 | Exercise privileged MFA, recovery/bootstrap, separate approval and bypass attempts. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | Planned; evidence recorded with actual case |
| [NFR-017](../02-requirements/srs.md#nfr-017) | Applicable / enabled scope | AC-003, SA-TC-001, SA-TC-008, SA-TC-013 | Real PostgreSQL atomic placement rollback, stock race and coupled records consistency. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [NFR-018](../02-requirements/srs.md#nfr-018) | Applicable / enabled scope | AC-007, AC-010, AC-026, SA-TC-002, SA-TC-003, SA-TC-010, SA-TC-013, SA-TC-014 | Replay same/different payload, concurrent receipt/refund/event, assert one accountable effect. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [NFR-019](../02-requirements/srs.md#nfr-019) | Applicable / enabled scope | AC-033, SA-TC-006, SA-TC-017 | Inject provider timeout/partial failure; preserve facts, no unsafe retry/release. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [NFR-020](../02-requirements/srs.md#nfr-020) | Applicable / enabled scope | AC-033, SA-TC-004, SA-TC-006, SA-TC-017 | Find unresolved attempts/jobs/refunds, escalate and reconcile with durable references. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [NFR-021](../02-requirements/srs.md#nfr-021) | Applicable / enabled scope | AC-017 | Edit/archive catalog after purchase; historical purchase snapshot unchanged. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [NFR-022](../02-requirements/srs.md#nfr-022) | Applicable / enabled scope | — | Measure monthly uptime excluding documented planned maintenance; target 99.5%, no claim from short run. | TP-S13; Monitoring/config review | RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-023](../02-requirements/srs.md#nfr-023) | Applicable / enabled scope | — | Check 320–1920 px and approved viewport matrix for overflow and accessible task layout. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-024](../02-requirements/srs.md#nfr-024) | Applicable / enabled scope | AC-030 | Automated and manual WCAG 2.2 AA storefront review; document scope and findings. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-025](../02-requirements/srs.md#nfr-025) | Applicable / enabled scope | AC-030, UX-TC-014 | Keyboard-only purchase and core admin task, focus management and escape behavior. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-026](../02-requirements/srs.md#nfr-026) | Applicable / enabled scope | — | Invalid inputs show field-specific messages without disclosing protected data. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-027](../02-requirements/srs.md#nfr-027) | Applicable / enabled scope | — | Inspect loading/empty/error/success in core flows; verify unknown payment not failure. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-028](../02-requirements/srs.md#nfr-028) | Applicable / enabled scope | — | Explicit confirmation on destructive and financial admin actions, server guards retained. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-029](../02-requirements/srs.md#nfr-029) | Applicable / enabled scope | AC-006 | Test BDT symbol, integer minor-unit amounts, rounding and display reconciliation. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-030](../02-requirements/srs.md#nfr-030) | Applicable / enabled scope | — | Check Asia/Dhaka boundary, stored instants and start-inclusive/end-exclusive report periods. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-031](../02-requirements/srs.md#nfr-031) | Applicable / enabled scope | — | Round-trip Bengali Unicode through forms, storage, search/display and fallback fonts. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-032](../02-requirements/srs.md#nfr-032) | Applicable / enabled scope | — | Validate Bangladesh contact/address, area serviceability and errors. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-033](../02-requirements/srs.md#nfr-033) | Applicable / enabled scope | — | Record latest two stable major versions of supported four browsers at release; core workflow tests. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-034](../02-requirements/srs.md#nfr-034) | Applicable / enabled scope | — | Review module boundaries and conventions; build/lint/typecheck after pinned tool validation. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | Planned; evidence recorded with actual case |
| [NFR-035](../02-requirements/srs.md#nfr-035) | Applicable / enabled scope | — | Trace each critical invariant to automated positive, negative, race and rollback tests. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | Planned; evidence recorded with actual case |
| [NFR-036](../02-requirements/srs.md#nfr-036) | Applicable / enabled scope | — | Run critical E2E suites before release; retain environment and results. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | Planned; evidence recorded with actual case |
| [NFR-037](../02-requirements/srs.md#nfr-037) | Applicable / enabled scope | — | Identify business-logic modules; measure >=80% statements plus branch/rule coverage. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | Planned; evidence recorded with actual case |
| [NFR-038](../02-requirements/srs.md#nfr-038) | Applicable / enabled scope | — | Demonstrate automated build/test/controlled release and failure stop. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | Planned; evidence recorded with actual case |
| [NFR-039](../02-requirements/srs.md#nfr-039) | Applicable / enabled scope | — | Clean clone setup with documented commands and pinned versions, no private secrets. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | Planned; evidence recorded with actual case |
| [NFR-040](../02-requirements/srs.md#nfr-040) | Applicable / enabled scope | — | Inspect structured logs for timestamp/request or operation ID and safe redaction. | TP-S16; API/operational review | RDR-G18, RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-041](../02-requirements/srs.md#nfr-041) | Applicable / enabled scope | — | Verify health/monitoring and authorized error visibility without sensitive disclosure. | TP-S16; API/operational review | RDR-G18, RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-042](../02-requirements/srs.md#nfr-042) | Applicable / enabled scope | AC-031 | Inspect daily encrypted off-host backups and media coverage; backup job failure visible. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-043](../02-requirements/srs.md#nfr-043) | Applicable / enabled scope | AC-031 | Measure actual data-loss window on clean restore, <=24 h target. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-044](../02-requirements/srs.md#nfr-044) | Applicable / enabled scope | AC-031 | Time end-to-end restore and reconciliation, <=4 h target. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-045](../02-requirements/srs.md#nfr-045) | Applicable / enabled scope | AC-031 | Restore to clean environment, check business invariants and external outcome reconciliation. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | Planned; evidence recorded with actual case |
| [NFR-046](../02-requirements/srs.md#nfr-046) | Applicable / enabled scope | — | Verify synthetic fixtures, demo labels and no real customer/provider records. | TP-S17; Security/API/privacy review | RDR-G18, RDR-G24 | Planned; evidence recorded with actual case |
| [NFR-047](../02-requirements/srs.md#nfr-047) | Applicable / enabled scope | AC-018 | Test scoped customer projections, foreign IDs, role restrictions and log exposure. | TP-S17; Security/API/privacy review | RDR-G18, RDR-G24 | Planned; evidence recorded with actual case |
| [NFR-048](../02-requirements/srs.md#nfr-048) | Applicable / enabled scope | — | Review approved retention/deletion/anonymization policy and financial record preservation. | TP-S17; Security/API/privacy review | RDR-G18, RDR-G24 | Planned; evidence recorded with actual case |
| [NFR-049](../02-requirements/srs.md#nfr-049) | Applicable / enabled scope | — | Inspect public published page title, description, canonical and unpublished suppression. | TP-S18; API/E2E/SEO review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |
| [NFR-050](../02-requirements/srs.md#nfr-050) | Applicable / enabled scope | — | Check public sitemap, private noindex and authentication independently. | TP-S18; API/E2E/SEO review | RDR-G20, RDR-G21 | Planned; evidence recorded with actual case |

### 4.4 Data requirements

| Requirement | Release applicability | Selected scenario anchors | Verification focus | Primary suite / methods | Related gates | Planning disposition |
| --- | --- | --- | --- | --- | --- | --- |
| [DR-001](../02-requirements/srs.md#dr-001) | Applicable / enabled scope | — | Uniqueness and referential integrity across identity, product, order and financial keys. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-002](../02-requirements/srs.md#dr-002) | Applicable / enabled scope | — | Reject duplicate SKU and missing product relation. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-003](../02-requirements/srs.md#dr-003) | Applicable / enabled scope | — | Publication completeness, attribute/media association and safe archival. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-004](../02-requirements/srs.md#dr-004) | Applicable / enabled scope | AC-029, SA-TC-010 | Reconcile active reservations and movement ledger to balances; concurrent receipt and rollback. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-005](../02-requirements/srs.md#dr-005) | Applicable / enabled scope | AC-017 | Mutate catalog/address after order; verify immutable purchase snapshot and cost. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-006](../02-requirements/srs.md#dr-006) | Applicable / enabled scope | AC-010, AC-011, SA-TC-005 | Verified amount/currency/order/reference and distinct transaction retention. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-007](../02-requirements/srs.md#dr-007) | Applicable / enabled scope | AC-025 | Refund obligation FK, approval evidence, pending cap and reconciliation. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-008](../02-requirements/srs.md#dr-008) | Applicable / enabled scope | AC-032, SA-TC-011 | Consignment/type/address snapshot, tracking history and stale event. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-009](../02-requirements/srs.md#dr-009) | Applicable / enabled scope | AC-022, SA-TC-016 | Original item/quantity links and overlapping returns, replacement trace. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-010](../02-requirements/srs.md#dr-010) | Applicable / enabled scope | AC-006, AC-025, AC-028, SA-TC-012 | Exact minor units, half-up/largest remainder, unit residual decision, pending cap. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-011](../02-requirements/srs.md#dr-011) | Applicable / enabled scope | — | Creation/event timestamp and modification history including ordering. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-012](../02-requirements/srs.md#dr-012) | Applicable / enabled scope | AC-029 | Audit actor/action/resource/timestamp and denied tampering. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-013](../02-requirements/srs.md#dr-013) | Applicable / enabled scope | — | Restrict ordinary deletion; archive and governed anonymization preserve facts. | TP-S15; DB integration/migration/review | RDR-G05 | Planned; evidence recorded with actual case |
| [DR-014](../02-requirements/srs.md#dr-014) | Applicable / enabled scope | — | Synthetic-only fixture and demo dataset review. | TP-S17; Fixture and privacy review | RDR-G24 | Planned; evidence recorded with actual case |
| [DR-015](../02-requirements/srs.md#dr-015) | Applicable / enabled scope | — | Delivery recognition, separate collections/settlements, purchase cost and sellable return COGS reversal; preserve underlying facts even if reports disabled. | TP-S15; DB integration/migration/review | RDR-G15 | Planned; evidence recorded with actual case |

### 4.5 External interface requirements

| Requirement | Release applicability | Selected scenario anchors | Verification focus | Primary suite / methods | Related gates | Planning disposition |
| --- | --- | --- | --- | --- | --- | --- |
| [EIR-001](../02-requirements/srs.md#eir-001) | Applicable / enabled scope | SA-TC-004 | Mock/sandbox initiation, independent status query, callback dedupe, refund timeout and evidence; provider specifics SPIKE-004. | TP-S12; Provider/API/DB/security as applicable | RDR-G11 | Planned; evidence recorded with actual case |
| [EIR-002](../02-requirements/srs.md#eir-002) | Applicable / enabled scope | AC-033 | Mock/manual booking, tracking/stale event, handover, separate COD/settlement, unknown booking recovery. | TP-S12; Provider/API/DB/security as applicable | RDR-G13 | Planned; evidence recorded with actual case |
| [EIR-003](../02-requirements/srs.md#eir-003) | Applicable / enabled scope | SA-TC-017 | Recovery/order/shipment/after-sales events, durable notification retry and dedupe; no public send route. | TP-S12; Provider/API/DB/security as applicable | RDR-G12 | Planned; evidence recorded with actual case |
| [EIR-004](../02-requirements/srs.md#eir-004) | Applicable / enabled scope | — | Product public vs order-scoped private media, upload validation, expiry and authorized retrieval. | TP-S12; Provider/API/DB/security as applicable | RDR-G17 | Planned; evidence recorded with actual case |
| [EIR-005](../02-requirements/srs.md#eir-005) | Applicable / enabled scope | AC-033 | Inject external timeout/lost ACK/duplicate event, reconcile before retry, durable operation identity. | TP-S12; Provider/API/DB/security as applicable | RDR-G11, RDR-G12 | Planned; evidence recorded with actual case |
| [EIR-006](../02-requirements/srs.md#eir-006) | Applicable / enabled scope | — | Verify mock/sandbox separation, disabled live mode and credentials; fail closed on unsafe configuration. | TP-S12; Provider/API/DB/security as applicable | RDR-G24 | Planned; evidence recorded with actual case |

### 4.6 Coverage accounting and acceptance

The matrix contains 171 unique requirements: 100 FRs, 50 NFRs, 15 DRs and six EIRs. Functional priorities are 86 Must,
11 Should and three Could. Fourteen FRs remain deferred; all 71 cross-cutting requirements retain their applicability
to enabled scope and mandatory controls. Ninety-one rows have a selected scenario association, including 62 FRs; the
other rows still require sufficient case design.

One case may support several requirements, and a requirement can need several cases. A requirement is accepted only
when all applicable behavior has sufficient current passing evidence and no blocking gate remains. Report planned
association, authored cases, executed outcomes and accepted requirements separately. Do not infer requirement
acceptance from the test pass rate, a mapping, a passing starter suite or document approval.

## 5. Critical Business and Integrity Scenarios

### 5.1 Critical SRS acceptance scenarios

| AC | Scenario | Expected result |
| ------ | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| AC-001 | A draft product has no sellable variant; authorized catalog manager attempts publication. | Reject publication, identify missing requirement and retain draft status. |
| AC-002 | Published Panjabi size M available, size L zero stock; attempt to add L. | Reject unavailable variant without affecting M availability. |
| AC-003 | Only one sellable unit remains; two concurrent customers attempt purchase. | Exactly one succeeds; either may win; available stock remains zero, never negative. |
| AC-004 | A product price changes after being added to cart; customer attempts checkout | Updated price is shown and customer reconfirms before ordering |
| AC-005 | A guest submits valid checkout details | Order is created without requiring registration |
| AC-006 | Merchandise subtotal ৳1,000; Dhaka delivery selected; no discount | Final payable amount is ৳1,070 |
| AC-007 | The same checkout submission is retried | Only one order and one stock reservation exist |
| AC-008 | A valid COD order is verified | Order becomes Confirmed; payment remains Unpaid |
| AC-009 | A valid online payment is independently verified | Payment becomes Paid and eligible order becomes Confirmed |
| AC-010 | A successful payment callback is delivered three times | Only one successful financial transaction is recorded |
| AC-011 | A payment callback amount differs from the order amount | Order is not confirmed; discrepancy is flagged |
| AC-012 | Payment reservation expires and provider confirms no successful payment | Reservation is released exactly once |
| AC-013 | Payment succeeds after stock reservation has been released | System safely reallocates stock or records refund resolution; no overselling |
| AC-014 | An unfulfilled order with 3 reserved units is cancelled | Exactly 3 reserved units are released |
| AC-015 | An order with 2 reserved units is dispatched | Reserved and on-hand quantities each decrease by 2 |
| AC-016 | Staff attempts Pending → Delivered transition | Invalid state transition is rejected |
| AC-017 | Product name and price change after purchase | Historical order values remain unchanged |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded |
| AC-021 | A customer submits a normal return on day 5 after delivery | Request is accepted if all eligibility conditions are satisfied |
| AC-022 | Customer requests 3 returned units after purchasing only 2 | Request is rejected |
| AC-023 | A damaged returned item fails quality inspection | Item does not increase sellable inventory |
| AC-024 | Requested replacement variant has no available stock | Exchange is not confirmed; alternative resolution is offered |
| AC-025 | Refundable balance is ৳1,200; refund request is ৳1,500 | Refund is rejected |
| AC-026 | Refund operation is retried following a timeout | No duplicate monetary refund occurs |
| AC-027 | An expired coupon is submitted | Discount is not applied |
| AC-028 | Coupon reduces merchandise amount below zero | Negative merchandise total is prevented |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved |
| AC-030 | Customer completes the purchase journey using keyboard only | Core purchase workflow remains operable |
| AC-031 | Backup is restored into a clean recovery environment | Required business records are recoverable and integrity checks pass |
| AC-032 | Courier reports delivery failure | Shipment and order reflect the exception without falsely recording a successful delivery |
| AC-033 | Provider times out during shipment creation | Retry or reconciliation does not produce an untracked duplicate shipment |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied |

Apply effective SRS clarifications, not the short scenario alone. AC-001 requires a valid complete variant; a complete
zero-stock product may publish and remain visible, while purchase of its unavailable SKU is blocked. AC-012 requires a
definitive eligible release after reconciliation, not release because a clock expired. AC-013 never reopens a terminal
cancelled order. AC-015 means actual physical handover. AC-027/028 apply to enabled promotions; mandatory
pricing/refund integrity remains applicable without coupons.

### 5.2 System analysis verification anchors

| Scenario ID | Operation | Expected outcome |
| --- | --- | --- |
| SA-TC-001 | Concurrent last-item purchase | One committed order and one reservation |
| SA-TC-002 | Checkout retry with same submission | Same order identifier returned |
| SA-TC-003 | Same submission ID with changed data | Conflicting request rejected |
| SA-TC-004 | Payment succeeds after browser closes | Payment independently recovered |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released |
| SA-TC-007 | COD confirmation exceeds 24 hours | Pending order expires and stock released |
| SA-TC-008 | Cancellation and dispatch attempted concurrently | Consistent single winning transition |
| SA-TC-009 | Packed cancellation without manager authorization | Rejected |
| SA-TC-010 | Receive identical stock operation twice | Single inventory increment |
| SA-TC-011 | Stale courier event arrives after delivery | Delivered state preserved |
| SA-TC-012 | Partial return after coupon discount | Correct original net purchase value refunded |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected |
| SA-TC-016 | Returned item fails inspection | Sellable stock unchanged |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied |

### 5.3 Critical design verification

| Design capability | Scenario | Required evidence |
| --- | --- | --- |
| Atomic reservation | Two parallel orders for last available SKU | Exactly one committed order/reservation; loser rejected; no negative available stock. |
| Multi-item transaction | One unavailable SKU causes full rollback | No order, reservation, ledger or outbox partial commit after rejected line. |
| Idempotency | Concurrent identical checkout submissions | Same canonical submission yields one order; changed payload conflicts. |
| Order state locking | Cancellation and dispatch race | One winning state transition; inventory effects match winner; no handover if cancelled. |
| Refund consistency | Concurrent refund approvals exceed balance | Pending plus completed commitments never exceed collected refundable balance. |
| Payment reconciliation | Gateway succeeds but response is lost | Independent verified provider query recovers outcome; unknown not treated as failure. |
| Durable jobs | Worker terminates after external operation | Restart/reconcile external effect; no duplicate financial, shipment or inventory operation. |
| Audit integrity | Unauthorized attempt to edit history | Mutation rejected; prior audit history unchanged; applicable security event retained. |
| Authorization | Customer accesses another order | Deny cross-owner read/download/mutation; no resource detail leak. |
| Role revocation | Logged-in staff loses permission | Subsequent unauthorized operations denied; ordering race subject to decision gate. |
| Cart merging | Same guest cart merged twice | One conversion, capped quantities, originals preserved on failure; no reservation. |
| Return eligibility | Overlapping item-level requests | Cumulative requested/approved quantities constrained; reject overlap exceeding eligibility. |
| Historical data | Product edited after successful purchase | Order snapshot prices, names, costs and identifiers remain historical. |
| Backup recovery | Restore and compare business invariants | Compatible restore, business invariants and external reconciliation verified; measure RPO/RTO. |

### 5.4 Effective amendment scenarios

| Amendment / anchors | Planned scenario and expected behavior | Related decision gates |
| --- | --- | --- |
| CR-001; AC-009–013; SA-TC-004–006 | 15-minute initiation window; 5-minute unknown reconciliation; 60-minute unresolved escalation; verified failure releases once; unknown retains reservation; late success only recover eligible order with stock; cancelled terminal order never reopens; verified late/excess funds tracked as obligation; no unsafe retries. Test provider lost response and worker restart. | RDR-G04/10/11/12/15 |
| CR-002; SA-TC-007 | Unconfirmed COD expiry at 24 elapsed hours; confirmation race, confirmed survives initial deadline; stock release exactly once and payment facts independent. | RDR-G13 |
| CR-003; AC-014–016; SA-TC-008/009 | Customer prepack cancellation; packed manager exception only with no handover, resolved booking and safe payment; concurrent cancel/dispatch exactly one winning transition; invalid jumps denied. | RDR-G07/13 |
| CR-004; AC-021–026; SA-TC-012/013/016 | Seven elapsed days, overlap quantity, exception review, private evidence; approval does not reserve replacement; successful inspection then eligible same-product equal-value reserve, unavailable alternative/refund; only sellable restock; refund commitment cap and retry. | RDR-G07/14/15/17 |
| CR-005; AC-006/025/028; SA-TC-012/013 | Integer minor units, half-up percentage, largest remainder allocation stable item ID ties, original net purchase value, shipping separate, pending commitments capped; test repeated partial refunds and cost/rounding residual. Do not invent per-unit residual allocation before decision. | RDR-G15 |
| CR-006; SA-TC-014 | Idempotent guest cart merge, sum capped by applicable limits, notify reductions, revalidate price/eligibility, preserve both originals on failure; no reservation; concurrent merge/replay. | RDR-G09/10 |
| CR-007; AC-018–020/034; SA-TC-015/018 | Deny by default, current identity/audience/resource/field/state, separate owner-authorized approval, MFA, stale/replayed approval, no self-escalation, revoke races; 19 pending action decisions remain denied. | RDR-G07/08/09 |
| CR-008; FR-095–097, DR-015 | When reporting enabled, delivery-time gross sales vs collections and settlements, return adjustment not overwrite, cost reversal only sellable stock restored, Asia/Dhaka start inclusive/end exclusive. Mandatory financial facts verified even with reports disabled. | RDR-G15/23 |

For CR-007, the 19 pending action decisions comprise 18 P-bearing action rows and the independent approval action with
no named approver grant. Deny unresolved candidate parts. Existing explicit scoped grants retain their conditions; a D
decomposition still requires validation before independent mapping. A test fixture cannot authorize a new role.

### 5.5 Concurrency, rollback and boundary depth

Use real PostgreSQL with independent connections for last-unit reservation; all-line checkout; same-key same/changed
request; receipt duplication; overlapping returns; concurrent refund commitments; cancel versus handover; cart merge;
and privilege revocation ordering. Force abort after intermediate writes and check full rollback of domain rows, stock
movement, operation result and outbox. Compare both successful and rejected paths for forbidden side effects.

Available quantity equals sellable on-hand minus reserved. Cart actions do not allocate; booking does not consume.
Unknown payment alone does not release. Unconfirmed COD expiry is 24 elapsed hours; confirmed allocation persists.
Inspection precedes sellable restoration and eligible replacement allocation. Refund commitments plus succeeded
refunds cannot exceed verified collected funds. Finance's allowed approval/execution remains as Authorization defines;
do not invent an additional refund approver.

Test immediately before/at/after policy deadlines and independent money/quantity boundaries. Use approved integer BDT
minor units, half-up/largest-remainder allocation and stable ties. Per-unit/cost residual behavior stays blocked until
its exact decision, rather than testing an invented rule. Exercise PostgreSQL BIGINT/TypeScript bigint/API integer
string round-trips above JavaScript's safe integer range and reject lossy numeric conversion.

## 6. API, Persistence and Integration Verification

### 6.1 Contract inventory

| API group | Operation IDs | Operation count | Primary suites |
| --- | --- | --- | --- |
| Authentication and Customer API | API-001–API-018 | 18 | TP-S02/10 |
| Public Catalog API | API-019–API-029 | 11 | TP-S03 |
| Cart and Checkout API | API-030–API-047 | 18 | TP-S04/05/06 |
| Admin Catalog and Inventory API | API-048–API-068 | 21 | TP-S09 |
| Admin Orders and Finance API | API-069–API-087 | 19 | TP-S06/07/08 |
| Admin After-sales and Management API | API-088–API-107 | 20 | TP-S08/10 |
| Marketing, Content and Reporting API | API-108–API-120 | 13 | TP-S11 |
| Integration and Health API | API-121–API-124 | 4 | TP-S01/12/16 |

The API Design defines 124 method/path operations grouped from 108 path entries. This inventory is design scope, not
implemented endpoints. EP-G01–EP-G20 track exact contract and permission questions; resolve applicable mandatory
contracts before acceptance and retain enhancement-only decisions as deferred. Internal notification workflows do not
become public send endpoints. Link exact operations in the eventual test specifications.

### 6.2 API and generated contract checks

For each applicable operation test permitted/denied actor, anonymous/wrong audience, input shape and bounds, unknown
resource, nested ownership, state conflict, idempotent replay/conflict, field projection and observable persistence.
Compare DTO, status, error and representation contracts with the owning API specification. Public product access does
not grant staff write or private record access. Validate lists, counts, evidence downloads and export fields where
enabled.

Create executable OpenAPI/consumer checks only against reviewed actual schemas and clients. Detect contract drift
without treating proposed paths as implemented routes. Preserve correlation and safe error handling; verify request
failures leave no partial business effects. Exact status codes, wire names and canonicalization remain API-owned.

### 6.3 Persistence, state and migration

Use the Database Design's 70 logical tables as a design coverage inventory. Verify applicable keys, foreign keys,
uniqueness/checks, delete/archive constraints, protected fields, purchase snapshots, timestamps and monetary facts.
Exercise eight independent lifecycle dimensions and their cross-state guards. Logical table counts do not establish
physical models or migrations.

Apply migrations to empty and representative populated isolated databases. Review compatibility, failure handling,
restore and schema-specific recovery. Test lock order/deadlock handling only against the accepted transaction design.
Do not infer that reverting an application image reverses a schema change or an external payment/refund effect.

### 6.4 Idempotency and external uncertainty

| Idempotency scope | Required scenario / persistent outcome |
| --- | --- |
| Checkout principal/key | Concurrent same submission returns same order; changed canonical payload conflicts; one reservation set |
| Inventory receipt operation | Duplicate receipt does not increment twice; operation/ledger consistent |
| Payment attempt merchant reference | Retry/query tracks one attempt identity; distinct verified successes preserve excess obligation |
| Provider event/transaction | Replay or concurrent callbacks produce one verified financial/event effect; stale or tampered data rejected/reconciled |
| Shipment operation | Unknown booking reconciled before retry; no untracked duplicate shipment |
| Refund operation | Timeout/replay reconciled before retry; commitments capped; no duplicate money movement |
| Guest cart conversion | Repeated conversion not duplicated; failure preserves originals; caps and notification |
| Notification event/recipient/template | Retries recover delivery without duplicate committed send intent; no rollback of order for notification failure |

Use atomic operation claims and business persistence, stable external references and independent verification. Test
lost acknowledgement, distinct excess funds, forged/mismatched events, stale delivery updates and worker interruption
after an external effect but before acknowledgement. Recover leases and reconcile before unsafe retry. Do not claim
exactly-once external transport or a successful sandbox merely because deterministic mock behavior passes.

Provider modes stay isolated. Record supported initiation/query/refund behavior and limitations during SPIKE-004. When
access is blocked, retain the approved simulated mock path with owner review and an honest sandbox disposition. No
live merchant credentials, real payment, real notification delivery or live courier booking is required.

## 7. Security, Authorization and Privacy Verification

### 7.1 Security control coverage

| Control | Approved objective | Required evidence | Planning disposition |
| --- | --- | --- | --- |
| [SEC-001](../04-architecture/security-design.md#sec-001) | HTTPS, HSTS and secure cookie configuration | TLS/headers/cookie inspection and direct port/forwarding negative checks; SPIKE-008 | Planned verification |
| [SEC-002](../04-architecture/security-design.md#sec-002) | Argon2id password storage | Hash/verify/recovery tests; no password leakage; SPIKE-006 | Planned verification |
| [SEC-003](../04-architecture/security-design.md#sec-003) | Staff MFA and hashed recovery codes | Enrollment, challenge, replay/recovery, revocation and reset tests; SPIKE-006 | Planned verification |
| [SEC-004](../04-architecture/security-design.md#sec-004) | Server-side RBAC and ownership enforcement | AC-018–020/034, SA-TC-015/018; negative route/resource/action tests | Planned verification |
| [SEC-005](../04-architecture/security-design.md#sec-005) | CSRF protection on cookie-authenticated mutations | Missing/mismatched token, foreign origin, legitimate mutation, callback verification | Planned verification |
| [SEC-006](../04-architecture/security-design.md#sec-006) | Parameterized database queries | Code review and hostile-input regression against PostgreSQL | Planned verification |
| [SEC-007](../04-architecture/security-design.md#sec-007) | DTO validation and explicit allowed fields | Invalid inputs, privilege/status fields, settings key swapping; no mutation | Planned verification |
| [SEC-008](../04-architecture/security-design.md#sec-008) | Output escaping and safe rich-text rendering | Stored/reflected markup safe rendering, unsafe link rejection | Planned verification |
| [SEC-009](../04-architecture/security-design.md#sec-009) | Content Security Policy and security headers | Header inspection and normal storefront/checkout/admin compatibility | Planned verification |
| [SEC-010](../04-architecture/security-design.md#sec-010) | Rate limiting and abuse detection | Burst and sustained limits, generic response, legitimate recovery, timeout/load tests | Planned verification |
| [SEC-011](../04-architecture/security-design.md#sec-011) | Provider event authentication and verification | Forged, duplicate, mismatch, lost response, unknown/late event tests; SPIKE-004 | Planned verification |
| [SEC-012](../04-architecture/security-design.md#sec-012) | Secret management and credential rotation | Secret scan, missing/unsafe configuration startup failure, rotation drill | Planned verification |
| [SEC-013](../04-architecture/security-design.md#sec-013) | Safe media validation and private storage | File validation, cross-order URL access, signed expiry, orphan cleanup; SPIKE-007 | Planned verification |
| [SEC-014](../04-architecture/security-design.md#sec-014) | Sensitive-data redaction in logs | Inspect success/error/log/trace payloads using synthetic sensitive sentinels | Planned verification |
| [SEC-015](../04-architecture/security-design.md#sec-015) | Dependency and container security scanning | CI reports and triage evidence, reproducible build provenance | Planned verification |
| [SEC-016](../04-architecture/security-design.md#sec-016) | Append-only application audit history | AC-029/020, unauthorized edit/delete negative tests, evidence completeness | Planned verification |
| [SEC-017](../04-architecture/security-design.md#sec-017) | Encrypted backups and least-privilege database roles | Role privilege tests, restore and reconcile evidence; RPO ≤24h, RTO ≤4h measured | Planned verification |
| [SEC-018](../04-architecture/security-design.md#sec-018) | Demo/live environment isolation | Unsafe config startup denial, fixture inspection, reviewer scope and reset isolation | Planned verification |

### 7.2 Authorization rules and negative cases

| Rule | Required rule | Planned expected behavior |
| --- | --- | --- |
| AUTH-001 | Staff permissions shall be denied by default. | Absent explicit grant denies. |
| AUTH-002 | Customers shall access only their own protected resources. | Cross-customer resources denied including nested IDs. |
| AUTH-003 | Guest credentials shall be limited to the authorized order. | Verified exact order only; guessed order or cart credential insufficient. |
| AUTH-004 | Deactivated accounts shall lose protected access. | Deactivated user cannot perform subsequent protected operations. |
| AUTH-005 | Role revocation shall affect subsequent protected operations. | Revoked role cannot authorize subsequent request; concurrent ordering remains open. |
| AUTH-006 | Administrative role management shall not permit unrestricted self-escalation. | Self-escalation and invalid/replayed approval denied. |
| AUTH-007 | Privileged staff shall satisfy applicable MFA requirements. | Privileged action denied without required MFA assurance. |
| AUTH-008 | Staff shall not bypass business invariants through administrative privileges. | Authorized role still cannot bypass state, stock or money guard. |
| AUTH-009 | Sensitive role changes and financial operations shall be auditable. | Sensitive role and financial action retains authorized audit record. |
| AUTH-010 | System Administration shall not automatically grant business or finance permissions. | ADM without separate business/finance authority denied. |

### 7.3 Threat, resource and privilege boundaries

Security Design defines 24 threat scenarios over six STRIDE categories. Authorization defines 67 action keys, 10 AUTH
rules and 19 pending action decisions. Derive positive and negative coverage from each applicable current grant,
resource/field scope, business state, MFA condition and service execution context. Restricted read does not become
unrestricted detail/list/export access. A worker identity or callback cannot bypass a missing staff grant.

Test missing/expired/revoked sessions, wrong audience, customer A/B resources, guest cart versus exact-order proof,
nested identifiers, scope-filtered lists/counts, signed evidence URLs, settings key swapping, direct API access
despite hidden UI, inactive staff, MFA/recovery replay, self-approval and stale/replayed approval. Test concurrent
revocation ordering against the accepted design; subsequent unauthorized requests must deny. Deny candidate parts
until explicit scoped decisions; unresolved success behavior is Blocked.

Use safe isolated authorization fixtures. Record authority and credentials for a sandbox or intrusive test before
execution. Scan reports alone do not establish access enforcement; demonstrate the protected boundary and the absence
of forbidden effects.

### 7.4 Privacy, uploads, abuse and evidence handling

Test credential hashing, session/token expiry and single-use behavior, cookie/HTTPS/CSRF protections, parameterized
queries, validation/overposting, safe escaping/rich text, rate limits and provider event verification. Use accepted
configuration; exact thresholds or mechanisms are resolved before their acceptance, not fabricated by a test.

Verify public product media and private order evidence stay separate. Enforce the selected 5 MB per-image limit where
applicable, signature/type/size validation, order-bound finalize/retrieval, expiry, orphan cleanup and cross-customer
denial. Attachment count/formats and exact private access remain the relevant design decisions.

Use synthetic secrets/password/token sentinels to test logs, error payloads, traces, client bundles and screenshots.
Preserve governed financial/audit facts through deletion/anonymization and restore. Demo labels and no-live config are
required; noindex does not replace authorization. Review dependencies/container findings with reproducible build
context. No unresolved known critical/high exploitable security finding may remain at release.

## 8. Performance, Reliability and Measurement

### 8.1 Required thresholds and workload

| Requirement | Required target |
| --- | --- |
| NFR-001 | Storefront loading performance — LCP ≤ 2.5 seconds on key pages under defined mobile test conditions |
| NFR-002 | Catalog read operation latency — p95 ≤ 500 ms under baseline load |
| NFR-003 | Internal checkout processing latency — p95 ≤ 1 second, excluding external provider delays |
| NFR-004 | Concurrent usage — Support 100 concurrent simulated users |
| NFR-005 | Request reliability under baseline load — Unexpected server error rate below 1% |

| Parameter | Approved workload baseline |
| --- | --- |
| Products | 2,000 |
| Product variants | 10,000 |
| Historical orders | 20,000 |
| Synthetic customers | 5,000 |
| Concurrent virtual users | 100 |
| Sustained test duration | 15 minutes after warm-up |
| Workload | 70% catalog reads, 20% carts, 10% checkout/order operations |

These are acceptance targets and synthetic workload parameters, not observed capacity. The historical dataset is a
starting fixture; new carts/orders created during a run are recorded separately. Sufficient stock, distinct users and
stable fixture/index conditions are required. A shorter smoke test cannot stand in for sustained baseline load.

### 8.2 Load protocol and error accounting

Before execution, record the commit, runtime/database versions, schema/indexes, host resources, network location,
provider mode, data seed/counts and measurement configuration. Select exact endpoint transactions, warm-up, pacing and
operation-mix accounting under TP-D05; keep 100 concurrent simulated users, 15 sustained minutes after warm-up and the
70/20/10 catalog/cart/checkout-order mix. No arrival rate or throughput guarantee is inferred from virtual users.

Preserve measured warm-up and steady-state windows separately. Record achieved mix/throughput, catalog p95, internal
checkout p95, timeouts, errors, queue/DB/CPU/memory observations and sanitized raw results. Instrument the internal
checkout boundary independently from provider spans and end-to-end latency. Excluding provider delay must not hide
slow internal processing.

Define the measured request population and unexpected-error classification before the run, including transport
failures/timeouts where applicable. Record numerator and denominator; expected business validation/stock conflicts are
reported separately and cannot be silently removed after seeing results. Require unexpected error rate below 1% for
the accepted population. TP-D05 closes the concrete sampling/accounting design; blocked definitions prevent a passing
performance claim. Optimize/retest with the same profile, or disclose approved profile changes.

### 8.3 Mobile page loading protocol

Measure LCP in a browser separately from k6 API latency. Cover representative homepage, listing/search and product
pages using the enabled core storefront routes. Before acceptance select and record actual mobile device/browser,
CPU/network conditions, viewport, cache state, data/images/fonts, repetitions and aggregation under TP-D04. Capture
cold/warm evidence separately and compare the required ≤2.5-second target within the declared profile.

Do not replace the metric with a desktop score or select only a favorable sample. Preserve raw samples and disclose
limitations, failed resources and instrumentation changes. The plan defines the measurement obligation; the concrete
host/device profile must be closed before measurement, and results remain in the test report.

### 8.4 Reliability and monthly availability

Inject worker restart, database abort and provider outages in isolated tests. Verify recoverable jobs and
reconciliation, no silent corruption and no duplicate stock, shipment or monetary effects. Review health, alerts and
operational evidence with the reliability/restore suites.

NFR-022 targets 99.5% monthly availability excluding documented planned maintenance. Configure monitoring before
release; retain the actual observation window, downtime and predeclared exclusions. A 15-minute load test, deployment
smoke or architecture selection cannot demonstrate monthly availability. Initial release review records monitoring
readiness and the pending observation; later operational evidence reports the actual measured period. Do not claim an
achieved SLA or waive other applicable release checks.

## 9. UI, Accessibility, Usability and Compatibility

### 9.1 Usability task coverage

| Test ID | Participant | Task |
| --- | --- | --- |
| UX-TC-001 | Customer | Find a Panjabi in a specified size and price range |
| UX-TC-002 | Customer | Choose a suitable variant using the size guide |
| UX-TC-003 | Customer | Place a COD order without creating an account |
| UX-TC-004 | Customer | Identify delivery charge and final payable total before submission |
| UX-TC-005 | Customer | Recover safely from a failed or unresolved payment |
| UX-TC-006 | Guest customer | Verify access and track the correct order |
| UX-TC-007 | Customer | Request an eligible size exchange |
| UX-TC-008 | Catalog Manager | Create a valid product and publish it |
| UX-TC-009 | Inventory Manager | Receive SKU stock and verify the recorded balance |
| UX-TC-010 | Order Operator | Confirm an eligible COD order and record actual dispatch |
| UX-TC-011 | Customer Support | Review a return request within authorized scope |
| UX-TC-012 | Finance Operator | Identify the eligible amount of a partial refund |
| UX-TC-013 | System Administrator | Complete an authorized staff-role assignment with required independent approval |
| UX-TC-014 | Keyboard user | Complete the core purchasing flow using a keyboard |

UX-TC-001–UX-TC-014 define planned formative tasks. Use the exact role/resource/state guards even in prototypes or
test accounts; a role label does not supply an unresolved grant.

### 9.2 Evaluation targets

| Metric | Initial target |
| --- | --- |
| Core purchase task success | At least 90% in evaluated attempts |
| Checkout completion | No mandatory account creation blocker |
| Critical usability issues | Zero unresolved before release |
| Payment status comprehension | Participants correctly distinguish paid and pending |
| Admin workflow accuracy | No critical incorrect state transitions |
| Keyboard accessibility | All core workflows operable |
| Responsive usability | No unintended horizontal page overflow |
| Checkout price transparency | All payable charges displayed before submission |

Before a study, record usable prototype/build, participant roles, consent/notes handling, task script, sample size,
device, success definition and denominator. Collect completion/time, errors, assistance and paid/pending/unresolved
comprehension. The ≥90% target applies to evaluated attempts; report assisted and unassisted outcomes and exclusions.
A small formative sample is not a population estimate or real-client validation. Critical usability issues block
affected acceptance until resolved; no study result is supplied by this plan.

### 9.3 View, component and responsive coverage

UI/UX Specification defines 56 logical views: 22 customer, 26 staff and eight supporting views. Design System owns
component/token contracts. Inventory enabled views and DS-C components with normal, loading, empty, validation,
success, error, recovery and permission-denied states. Optional views remain deferred; mandatory queues and policies
remain enabled. No visual frame or native design artifact is accepted by a written specification alone.

Use widths 320, 360, 390, 640, 768, 1024, 1280, 1440 and 1920 px. Cover representative templates at all nine widths,
affected components at their breakpoints and core tasks at small/large layouts. Check long Bengali/Latin labels,
tables, zoom/reflow at the applicable evaluation levels, focus visibility and no unintended page overflow. Compare
actual components with accepted token roles and states; respect documented contrast restrictions. Recalculate rendered
combinations, including focus/hover/disabled/forced-color behavior, instead of changing the selected palette during
test planning.

### 9.4 Accessibility, locale, browsers and SEO

Evaluate the storefront WCAG 2.2 AA target using automated checks and manual keyboard, focus order/visibility,
semantic names/roles/states, labels/errors, announcements, contrast, reflow, reduced motion and
authentication/checkout. Verify core staff keyboard workflows, dialogs, confirmation and focus return. Automated
checks alone do not establish conformance. Record success criteria evaluated, manual/assistive scope, defects and
limitations.

At release record the latest two stable major versions of supported Chrome, Firefox, Edge and Safari, devices and
assistive technology. Select that matrix under TP-D10 rather than assigning future versions now. Chromium-only
evidence does not establish all-browser acceptance. Verify Bengali Unicode round-trips/fallback fonts, BDT display and
exact money, Asia/Dhaka instants/period boundaries and Bangladesh address/serviceability.

Inspect published metadata/canonical URLs, sitemap, hidden drafts and private indexing controls. Test protected access
independently from robots/noindex. Use actual route/frame/browser evidence; prototype review cannot prove deployed
access control or SEO behavior.

## 10. Recovery and Deployment Verification

### 10.1 Backup and recovery targets

| Attribute | Design target |
| --- | --- |
| Database backup frequency | Daily |
| Backup retention | 7 daily + 4 weekly copies |
| Backup storage | Encrypted, off-host |
| Object storage recovery | Versioning or recoverable copies |
| RPO | ≤ 24 hours |
| RTO | ≤ 4 hours |
| Restore verification | Before release and periodic rehearsal |

### 10.2 Isolated restore drill

1. Record the authorized isolated recovery environment, compatible build/schema/media, backup access and known
   synthetic checkpoints. Verify encrypted off-host copies, timestamps and media recoverability.
2. Declare the simulated failure/interruption start and the last recoverable data point. Control test writes and
   external stubs; ensure the drill cannot affect developer/demo data or real providers.
3. Restore the database, compatible application/configuration and recoverable media. Record checksums, tool versions,
   steps, failures and recovery access. Test the intended schema compatibility and safe migration procedure.
4. Compare counts/identifiers, purchase snapshots, balances/reservations/movements, order/payment/refund/settlement
   facts, audit, inbox/outbox and jobs against the checkpoint and invariants.
5. Reconcile independently known external outcomes before restarting effects. A database restore does not undo an
   external refund or booking; detect previous operation identities and preserve obligations.
6. Run scoped identity, storefront, synthetic transaction and worker/health smoke checks before declaring safe service
   restored. Capture actual completion, remaining gaps and owner disposition.
7. Measure RPO as the recoverable data-loss interval relative to failure and RTO from declared interruption to
   verified safe restoration, including reconciliation/smoke. Compare ≤24 hours / ≤4 hours; retain timestamps and
   measured values.

Close TP-D12's exact clock, tooling and runbook before execution. Daily backups, seven daily/four weekly retention and
object recovery remain design obligations subject to their stated feasibility gates; a configured schedule or a copied
backup file does not prove a successful restore.

### 10.3 Release smoke and failure recovery

Verify the pinned artifact/configuration, controlled migration, API/web/worker health, safe logs/monitoring, scoped
identity, published catalog and representative synthetic transaction paths. Confirm live payments/courier are disabled
and notification sinks/reviewer accounts remain restricted. Check deployment, backup and operational notes against the
actual environment.

On a failed required smoke/recovery gate, stop release and preserve evidence. Use reviewed compatible application
rollback or forward correction with schema/external reconciliation; do not blindly revert financial facts or assume
automatic schema rollback. Run the affected checks again and record the actual new outcome.

## 11. Execution, Defects and Reporting

### 11.1 Execution cadence and change selection

| Point | Required activity | Evidence / selection rule |
| --- | --- | --- |
| Before affected work | Check applicable DoR, contracts/grants/design, spike decisions and concrete case intent | SRS/RTM/BL references, accepted oracle and test data; blocked dependency remains visible |
| Local change / PR | Run static/unit and affected DB/API/provider/security/UI regression | Actual commit/configuration/command/result; review skipped/flaky/blocked scope |
| Iteration / milestone | Verify the delivered increment and unresolved issues | Applicable integration/E2E and gate evidence; MS-002 remains a private COD slice |
| Release candidate / MS-009 | Execute mandatory acceptance and required regression/security/UX/performance/restore | Current build-specific evidence, defects and scope disposition; no silent waivers |
| Post-release / MS-010 | Smoke/monitor actual demo and assemble truthful portfolio evidence | Record observation period, limitations and actual results; release-critical docs already available |
| After relevant change/fix | Invalidate stale affected acceptance and rerun meaningful regression | Link original failure, correction and actual retest; reuse unrelated evidence only within its valid build/environment scope |

Engineering Standards owns 10 DoR criteria, 15 DoD criteria and QG-001–QG-008. Continuous testing occurs throughout
Phase 08; Phase 09 consolidates system/regression/release verification. Plan quality work within Development Plan's
existing effort; suite counts and spike references are not extra staffing or additional hours.

### 11.2 Evidence record

| Field | Required content |
| --- | --- |
| Identity | Actual test ID, suite, requirement(s), source scenario, UC/INV/SEC where relevant, backlog/PR |
| Reproducibility | Commit/build, environment, dependency/database/browser versions, sanitized config, seed/fixture, command, date/time, runner |
| Expectation | Given/When/Then or arrange/act/assert, expected persistent and external effects |
| Observation | Actual result, measured values, redacted logs/screenshots/reports, artifact path, duration |
| Disposition | Pass / Fail / Blocked / Not run / N/A with justification; deferred scope separately; defect ID and severity; retest link |
| Approval | Scope owner review and release decision only after actual evidence; do not invent independent staff or signature |

Record results as Pass, Fail, Blocked, Not run or N/A with justification. Deferred identifies scope independently from
outcome. Planning states are not observed results. Evidence must identify the actual command/procedure, build,
environment, expected and observed behavior, relevant artifacts and any limitation. Redact credentials and synthetic
sensitive sentinels; preserve reproducibility without exposing tokens or private evidence URLs.

### 11.3 Defect severity and workflow

| Severity | Definition | Example | Resolution policy |
| --- | --- | --- | --- |
| Critical — SEV-1 | Core integrity or security failure | Duplicate refund, unauthorized access | Immediate priority; release blocked |
| High — SEV-2 | Major workflow cannot complete | Checkout fails for valid purchases | Resolve before affected release |
| Medium — SEV-3 | Feature works with substantial issue | Filter inconsistency | Prioritize by impact |
| Low — SEV-4 | Minor visual or non-critical issue | Misaligned icon | Schedule in backlog |

Track a defect once in the actual issue system with case/requirement/BL references, commit/environment, reproduction,
expected/actual effects, severity, priority and redacted evidence. Severity is impact; priority is scheduling. Triage,
fix, review, retest and close only with observed evidence and regression; reopen when the issue recurs.

A failed mandatory requirement cannot be waived by lowering defect severity. Review medium/low residuals with exact
impact, owner rationale and follow-up only when mandatory gates still pass. Critical integrity/security and applicable
high exploitable findings block release. A flaky/quarantined mandatory test remains unresolved until its behavior and
coverage are accepted; retries do not convert an unexplained failure into clean evidence.

### 11.4 Metrics and report assembly

| Measure | Reporting rule |
| --- | --- |
| Planned association | 171 requirement rows; separate from authored/executed coverage |
| Applicable requirement acceptance | Accepted applicable requirements / declared applicable requirements; report pending, blocked, deferred and justified N/A separately |
| Test outcomes | Pass/fail/blocked/not-run/N/A counts by suite and build; preserve skips and retries |
| Mandatory functional acceptance | 86 Must FRs, unless formally changed; cannot be inferred from 91 Must work items |
| Code coverage | Actual identified domain module paths, statement numerator/denominator and branch/rule gaps |
| Defects | Severity, affected requirements, unresolved impact, retest and release disposition |
| Measured quality | Actual profile/window and raw performance, accessibility/usability and recovery results |
| Execution limitations | Unimplemented suite, inaccessible sandbox, missing browser/participant, invalid fixture or incomplete observation; no fabricated percentage |

Assemble Test Report from actual runs and reviewed scope. Include build/environment and execution dates, planned
versus executed work, case and requirement outcomes, defects, measured targets, blocked/deferred/not-run scope,
residual risk and owner release recommendation. Link CI/issue artifacts and RTM rather than maintaining duplicate live
counts here. No execution summary or pass percentage is populated in this first planning version.

## 12. Milestone and Release Acceptance

### 12.1 Engineering gates

| Gate ID | Quality gate | Required evidence |
| --- | --- | --- |
| QG-001 | Requirements readiness | Approved specification and acceptance criteria |
| QG-002 | Design readiness | Necessary UI and technical design |
| QG-003 | Implementation quality | Reviewed code and passing static checks |
| QG-004 | Functional correctness | Passing acceptance tests |
| QG-005 | Data integrity | Database constraint and concurrency tests |
| QG-006 | Security | Access control and vulnerability verification |
| QG-007 | User experience | Responsive and accessibility verification |
| QG-008 | Release readiness | Deployment, recovery and smoke-test evidence |

### 12.2 Milestone verification handoff

| Milestone | Outcome | Exit criteria | Evidence required |
| --- | --- | --- | --- |
| [MS-001](../06-planning/development-plan.md#ms-001) | Foundation and first design components | Development services run, CI passes, initial design tokens ready | Reproducible clean setup + spike evidence |
| [MS-002](../06-planning/development-plan.md#ms-002) | Thin end-to-end COD purchase demonstration | One complete demo COD purchase creates a valid order and reservation | Synthetic end-to-end test and private review; no public admin |
| [MS-003](../06-planning/development-plan.md#ms-003) | Complete identity, catalog and inventory foundations | Required authentication, catalog and stock workflows pass integration tests | Session, revocation, SKU and stock tests |
| [MS-004](../06-planning/development-plan.md#ms-004) | Complete mandatory shopping experience | Responsive storefront, discovery, product details and carts work | Responsive and cart/merge tests; no reservation at cart |
| [MS-005](../06-planning/development-plan.md#ms-005) | Commerce core and verified payment workflows | Checkout, online payment simulation, idempotency and reconciliation verified | Verified mock and recovery/concurrency tests |
| [MS-006](../06-planning/development-plan.md#ms-006) | Fulfillment, tracking and settlement | Fulfillment lifecycle and COD settlement operate consistently | State, movement and reconciliation evidence |
| [MS-007](../06-planning/development-plan.md#ms-007) | Returns, exchanges and refunds | Return, inspection, exchange and refund workflows verified | Inspection, replacement allocation, refund-cap and race tests |
| [MS-008](../06-planning/development-plan.md#ms-008) | Remaining mandatory administration | Remaining mandatory management, settings and audit requirements implemented | Scoped role/state tests and complete requirement review |
| [MS-009](../06-planning/development-plan.md#ms-009) | Quality gates and MVP deployment | Applicable release gates pass and public demo is operational | Staging, acceptance, owner release approval, post-release checks |
| [MS-010](../06-planning/development-plan.md#ms-010) | Documentation and portfolio presentation | Documentation, case study and portfolio evidence published | Published truthful evidence, known limits and reproduction |

The Development Plan owns timing/effort and full milestone acceptance; relevant child verification begins earlier.
MS-002 is a private thin COD slice, not public MVP acceptance. MS-009 requires release-critical setup/API/operations
instructions and actual quality gates. MS-010 completes case study/demonstration/retrospective from delivered
evidence. No current milestone completion is assigned here.

### 12.3 Entry, suspension and resumption

Enter a suite when applicable contracts/grants, fixtures, environment and expected outcomes are ready. Do not block
unrelated safe preparation on a later feature's decision. Suspend affected testing/progression when environment is
unsafe, fixture integrity is lost, a prerequisite contract is unresolved or a critical integrity/security failure
makes results unreliable. Record cause, impacted cases and retained evidence.

Resume after the blocking condition is resolved, the environment/data is verified and affected regression is rerun.
Unrun mandatory work remains visible. Before integration use applicable DoD/QG; before public release use the full
applicable release gate. No automatic acceptance follows from elapsed time, a commit, document sign-off or a passing
partial command.

### 12.4 MVP release criteria

| Release criterion | Required outcome |
| --- | --- |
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

The 13 criteria apply together with all applicable NFR/DR/EIR obligations. Local development → CI → staging → release
candidate → portfolio demo → post-release verification is the planned pipeline. Owner release acceptance requires
actual artifacts and evidence; publication is not performed by this document. Monthly availability retains its
observation caveat, and an approved deterministic mock path retains honest sandbox limitations. Commercial launch is a
separate deferred decision outside the demo release.

### 12.5 Technical spike evidence

| ID | Experiment | Success condition |
| --- | --- | --- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement |
| SPIKE-007 | Object storage | Validated public/private media workflow |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks |

Development Plan owns the eight timeboxes and their 50 included hours. Reconcile actual spike evidence before
assigning state; expired timeboxes are not passed experiments. Compatibility/concurrency/rollback are early dependent
work gates; provider, worker, identity, media and deployment experiments apply before the affected capability or
release is accepted. This plan does not add their hours again.

## 13. Open Decisions and Verification Readiness

### 13.1 Parameter and harness decisions

| ID | Decision | Related risk gate | Accountable area | Latest safe point | Closure evidence |
| --- | --- | --- | --- | --- | --- |
| TP-D01 | Declared and specialized test tooling, commands and CI evidence | RDR-G02/03 | Engineering / QA | Before relying on each applicable runner/automation | Reconciled existing scripts/pins, actual execution, safe artifacts and required missing suite setup |
| TP-D02 | Database lifecycle and concurrency harness | RDR-G03/04/05 | Database / QA | I01-008/009 | Isolation, synchronization, clock and cleanup verified on real PG |
| TP-D03 | Coverage module list/measurement | RDR-G03 | Engineering / QA | before applicable business slice | Module paths, statements denominator, branch/rule obligations |
| TP-D04 | LCP browser/mobile/network profile | RDR-G21 | UI / Performance | before performance acceptance | Selected routes, device/network, cold/warm, repetitions and aggregation |
| TP-D05 | k6 workload and infrastructure | RDR-G21 | QA / Operations | before performance acceptance | Exact baseline, operation mix, warm-up, arrival model, error/latency denominator, environment |
| TP-D06 | Security test configuration and authority | RDR-G07/08/09/17/18 | Security / QA | before protected feature | Explicit permission decisions, no candidate grants; safe isolated tests and approved thresholds |
| TP-D07 | Provider and worker fault harness | RDR-G11/12/13 | Integration / Worker | before payment/fulfillment | Mock fixtures, allowed sandbox evidence, durable recovery proof |
| TP-D08 | Financial residual and return oracles | RDR-G14/15 | Finance / After-sales | before affected calculation | Approved residual/eligibility rules and boundary cases |
| TP-D09 | OpenAPI and client contract validation | RDR-G19 | API / Engineering | before consumer integration | Executable schemas verified, exact operation/DTO/status and gaps resolved |
| TP-D10 | UI/accessibility/browser matrix | RDR-G20/21 | UI / Accessibility | before affected UI / release | Actual versions, AT, widths and manual/automated checks |
| TP-D11 | Usability study protocol | RDR-G20/21 | UI / UX | before participant study | Task script, sample/consent, evidence and target denominator |
| TP-D12 | Restore and release evidence protocol | RDR-G22/24 | Operations / QA | before public release | Backup access, measurement clock, safe drill, external reconciliation and smoke |
| TP-D13 | Live case IDs, defect triage and tracking | RDR-G03 | Engineering / QA | during feature development | Actual test specifications, CI/issue links, no duplicate status tracking |

TP-D01–TP-D13 are local verification refinements, not extra product requirements or new grants. Record concrete
outcomes and evidence in the linked Risk and Decision Register issue/domain authority; avoid a parallel live decision
tracker. The approved plan remains usable for preparation while an affected measurement/success case stays blocked
until its prerequisite closes. RDR-G23 enhancements and the commercial branch of G24 retain their deferred scope.

### 13.2 Verification readiness review

| ID | Readiness concern | Required disposition | Owning authority / gate |
| --- | --- | --- | --- |
| TP-A01 | Critical acceptance anchors do not exhaust requirement coverage | Keep all 171 verification rows and refine complete applicable clauses into cases; maintain RTM links. | Traceability Matrix |
| TP-A02 | Last-unit purchase needs a deterministic real-database race oracle | Use the two-buyer AC-003 case; either winner is valid, exactly one commits and stock never becomes negative. | SRS |
| TP-A03 | AC-027/028 conditional | Run only if promotion enabled; mandatory pricing constraints remain | SRS |
| TP-A04 | 14 deferred FRs | Keep disabled in v1.0; verify safe absence, no scope drift | RDR-G23 |
| TP-A05 | Declared runner/CI does not cover every selected verification method | Retain existing scripts/pins; configure and prove domain/DB/browser/security/coverage commands before relying on them. | RDR-G02/03 |
| TP-A06 | Document-level planning cannot establish observed test acceptance | Reconcile actual build-specific run evidence; record outcomes only with observed artifacts. | Traceability Matrix |
| TP-A07 | Unspecified fixture lifecycle | Real PG isolation, seed, worker lifecycle decision | RDR-G03/04 |
| TP-A08 | Database schema logical only | Validate migration and constraint decisions; no SQLite substitute | RDR-G05 |
| TP-A09 | Concurrency test synchronization unresolved | Independent sessions, barriers, assert persisted postconditions | RDR-G04 |
| TP-A10 | Quote/idempotency exactness open | No invented hash/TTL/version contract; replay/conflict tests | RDR-G10 |
| TP-A11 | Payment unknown/late/excess not generic failure | CR-001 timing, preserve obligation and reservation safeguards | RDR-G11/12 |
| TP-A12 | Sandbox access and capabilities unverified | Mock fallback; no sandbox pass claim | SPIKE-004 |
| TP-A13 | Durable job recovery contract open | Lost ACK, stale lease, dedupe and reconciliation cases | RDR-G12 |
| TP-A14 | COD collection and booking contract gaps | Separate collection/settlement, no dispatch without proof | RDR-G13 |
| TP-A15 | Return and replacement exception actor open | Inspection, eligible allocation, private evidence; deny candidate | RDR-G14 |
| TP-A16 | Money residual decisions open | Verify agreed half-up/largest remainder; block unresolved unit residual | RDR-G15 |
| TP-A17 | Pending action decisions cannot be enabled through tests | Deny 18 P-bearing actions and the unassigned independent approval action until explicit scoped decisions; preserve existing grants. | RDR-G07 |
| TP-A18 | MFA bootstrap/recovery/approval open | Challenge, replay, self approval, no unsafe public admin | RDR-G08 |
| TP-A19 | Guest proof/CSRF/revocation ordering open | Current scope and race tests; do not choose exact mechanism | RDR-G09 |
| TP-A20 | Logical API contracts need executable verification | Resolve applicable EP-G01–EP-G20 and DTO/status/schema decisions across the 124-operation inventory; retain deferred scope. | RDR-G19 |
| TP-A21 | Media validation and licenses pending | Private retrieval, validated type/size, provenance | RDR-G17 |
| TP-A22 | Privacy/retention implementation unresolved | Synthetic fixtures, redaction, legal hold/anonymization review | RDR-G18 |
| TP-A23 | Performance environment unspecified | Record hardware, runtime, DB, provider and network profile | RDR-G21 |
| TP-A24 | Workload arrival rate/warm-up undefined | Preserve 100 VU, 15m, 70/20/10; agree execution parameters | RDR-G21 |
| TP-A25 | Latency exclusion/denominator unspecified | Instrument internal checkout and document unexpected error denominator | RDR-G21 |
| TP-A26 | LCP mobile profile undefined | Separate browser measurement; select route/device/network/samples | RDR-G21 |
| TP-A27 | Coverage scope not yet concrete code paths | 80% statement coverage in identified business-logic modules only | NFR-037 / RDR-G03 |
| TP-A28 | Monthly availability unmeasured | Uptime instrumentation before release; observe actual period | NFR-022 / RDR-G22 |
| TP-A29 | Native UI/Figma pending | View/DS scope, actual high-fidelity artifacts before applicable UI | RDR-G20 |
| TP-A30 | Browser versions depend on release | Record latest two stable major versions at release | NFR-033 |
| TP-A31 | Automated axe not full conformance | Manual WCAG/keyboard/AT and report limits | RDR-G21 |
| TP-A32 | Usability participant sample unknown | Agree formative recruitment and metrics; no representative claim | UI/UX Specification |
| TP-A33 | Recovery target not measured | Clean restore, external reconciliation, measured RPO/RTO | RDR-G22 |
| TP-A34 | Demo and commercial scopes distinct | Live disabled and synthetic only; separate launch review | RDR-G24 |
| TP-A35 | Quality gates need actual acceptance evidence | Apply DoR/DoD, eight QG and 13 release criteria with observed evidence and owner release disposition. | ENG/Development Plan |
| TP-A36 | Early COD milestone not MVP | Scope-limited demo acceptance; v1.0 all applicable gates | Development Plan |
| TP-A37 | Solo responsibility hats do not create independent review or application authority | Record honest self-review; preserve independently authorized privileged approval as a separate unresolved control. | RDR / Development Plan |
| TP-A38 | Artifact duplication risk | Reference RTM/SRS/ENG and executable tests; test-report owns evidence | Maintenance model |

TP-A01–TP-A38 identify planning/readiness concerns, not confirmed application defects. Project Owner owns the
follow-up and assigns actual issue links at refinement. Specification-level reconciliation does not close executable,
visual, provider or operational evidence. Keep each concern linked to its latest safe point and actual domain owner.

## 14. Maintenance and Later Quality Deliverables

### 14.1 Change and evidence maintenance

When a requirement, business rule, permission, API/schema, component or environment changes, assess affected case
expectations, suites, fixtures, RTM and evidence. Update the owning specification through CR/ADR/Authorization or the
relevant engineering review before dependent work. Rerun affected checks; retain valid unrelated evidence with its
actual date/build/environment scope. Keep stable requirement/scenario/TP IDs and record explicit supersession for a
real later change.

This approved first-version Test Plan completes the 21 foundational document groups in the preparation register. It
does not close I01-001 implementation acceptance, unverified machine/stack gates, feature work or release readiness.
Review applicable prerequisites before each slice and actual results before a release decision.

### 14.2 Test Specifications and Test Report preparation gates

Test Specifications will be authored incrementally during Phase 08–09 when the affected feature contracts,
permissions, fixture values and harness are reviewable. Each case needs a real stable ID, purpose/trace links,
priority, preconditions/actor/state, concrete input, steps or executable reference, expected
response/persistence/external effects, cleanup and relevant negative/boundary/recovery coverage. This plan's intent
tables and TP-S labels do not replace those finished cases.

Test Report will be prepared from actual executed evidence for an identified build and environment. It requires
timestamps, tested/untested scope, observed outcomes, raw artifacts, defect/retest dispositions, measured metrics,
limitations, requirement acceptance, residual risks and owner recommendation. Until those inputs exist, keep both
later documents pending in the documentation register; do not publish an empty approved shell, fabricated run or
completion claim. Their applicable content expectations are defined here so implementation can supply the needed
inputs.

## References

| Document | Responsibility |
| --- | --- |
| [Project Charter](../01-product/project-charter.md) | Portfolio purpose, scope and constraints |
| [Business Requirements](../01-product/business-requirements.md) | Operating assumptions and business needs |
| [Business Rules](../01-product/business-rules.md) | Policy, money, stock and timing authority |
| [SRS](../02-requirements/srs.md) | 171 requirements, priorities, targets and effective acceptance |
| [Traceability Matrix](../02-requirements/traceability-matrix.md) | Full requirement/design/work/case/evidence relationships |
| [System Analysis](../03-system-analysis/system-analysis.md) | Responsibilities, invariants and exceptions |
| [Use Cases](../03-system-analysis/use-cases.md) | Actor interactions and failure paths |
| [Workflows](../03-system-analysis/workflows.md) | Lifecycles, race and transition guards |
| [Authorization](../03-system-analysis/authorization.md) | Current action grants, ownership and pending decisions |
| [Software Design](../04-architecture/software-design.md) | Architecture, transactions and reliability |
| [Database Design](../04-architecture/database-design.md) | 70 logical tables, data integrity and migration decisions |
| [API Design](../04-architecture/api-design.md) | 124 operations and 20 contract decision gates |
| [Security Design](../04-architecture/security-design.md) | 24 threats, 18 controls and assurance gates |
| [Engineering Standards](../04-architecture/engineering-standards.md) | DoR/DoD, test practice, severity and quality gates |
| [Architecture Decision Records](../04-architecture/adr/README.md) | Accepted selections and technical validation |
| [UI/UX Specification](../05-design/ui-ux-specification.md) | 56 views, 14 usability tasks and evaluation targets |
| [Design System](../05-design/design-system.md) | Tokens, components and accessibility restrictions |
| [Development Plan](../06-planning/development-plan.md) | Milestones, capacity, effort and spike allocation |
| [Product Backlog](../06-planning/product-backlog.md) | 101 items, acceptance and expected evidence |
| [Risk and Decision Register](../06-planning/risk-and-decisions.md) | Owners, unresolved choices and evidence closure |

The [documentation register](../README.md) distinguishes approved preparation from later evidence-dependent
deliverables. Use current repository scripts and executable artifacts for actual command details; this plan adds no
application configuration or execution results.
