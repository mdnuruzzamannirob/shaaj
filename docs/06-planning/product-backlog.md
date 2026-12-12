# SHAAJ — Product Backlog

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-PBL-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 07 — Project Planning |
| Prepared | 12 December 2026 |
| Planning basis | SRS 1.0 and approved product, analysis, architecture and design specifications |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes this work and acceptance baseline. Estimates remain assumptions; pending permissions,
implementation choices and verification retain their stated status. Document approval does not establish accepted
implementation or authorize spending, publication or commercial operation.

## Table of Contents

- [1. Backlog Purpose and Governance](#1-backlog-purpose-and-governance)
  - [1.1 Scope and release classification](#11-scope-and-release-classification)
  - [1.2 Authority, ownership and maintenance](#12-authority-ownership-and-maintenance)
  - [1.3 Item interpretation and evidence rules](#13-item-interpretation-and-evidence-rules)
- [2. Epic Register](#2-epic-register)
  - [2.1 Epic scope and work ownership](#21-epic-scope-and-work-ownership)
- [3. Detailed Work Items](#3-detailed-work-items)
  - [3.1 Foundation and identity](#31-foundation-and-identity)
  - [3.2 Catalog, inventory and storefront](#32-catalog-inventory-and-storefront)
  - [3.3 Checkout, payment and orders](#33-checkout-payment-and-orders)
  - [3.4 Fulfillment, after-sales and finance](#34-fulfillment-after-sales-and-finance)
  - [3.5 Administration, quality and delivery](#35-administration-quality-and-delivery)
  - [3.6 Deferred enhancements](#36-deferred-enhancements)
- [4. Dependency and Release Reconciliation](#4-dependency-and-release-reconciliation)
  - [4.1 Early slices and later acceptance](#41-early-slices-and-later-acceptance)
  - [4.2 Milestone handoffs](#42-milestone-handoffs)
  - [4.3 Mandatory and optional scope](#43-mandatory-and-optional-scope)
  - [4.4 Workstream handoffs](#44-workstream-handoffs)
- [5. Refinement and Estimation](#5-refinement-and-estimation)
  - [5.1 Child-work refinement](#51-child-work-refinement)
  - [5.2 Inventory task decomposition example](#52-inventory-task-decomposition-example)
  - [5.3 Iteration and spike allocations](#53-iteration-and-spike-allocations)
- [6. Execution and Quality Gates](#6-execution-and-quality-gates)
  - [6.1 Work record fields](#61-work-record-fields)
  - [6.2 Verification and release control](#62-verification-and-release-control)
  - [6.3 Kickoff reconciliation](#63-kickoff-reconciliation)
- [7. Requirement and Verification Associations](#7-requirement-and-verification-associations)
  - [7.1 Reverse requirement index](#71-reverse-requirement-index)
  - [7.2 SRS acceptance anchors](#72-srs-acceptance-anchors)
  - [7.3 System analysis verification anchors](#73-system-analysis-verification-anchors)
  - [7.4 Effective amendment associations](#74-effective-amendment-associations)
  - [7.5 API decision gate handoff](#75-api-decision-gate-handoff)
  - [7.6 Unresolved implementation gates](#76-unresolved-implementation-gates)
- [8. Readiness Review and Maintenance](#8-readiness-review-and-maintenance)
  - [8.1 Readiness and follow-up register](#81-readiness-and-follow-up-register)
  - [8.2 Maintenance and acceptance handoff](#82-maintenance-and-acceptance-handoff)
- [References](#references)

## 1. Backlog Purpose and Governance

### 1.1 Scope and release classification

| Work classification | Backlog count | Effective SRS FR count | Release disposition |
| --- | ---: | ---: | --- |
| Must | 91 | 86 | Mandatory MVP work plus project closeout; applicable gates at MS-009/MS-010 |
| Should | 7 | 11 | Deferred v1.1 enhancements |
| Could | 3 | 3 | Deferred v1.2 enhancements |
| Total | 101 | 100 | 20 epics, 101 work items; not one-to-one FR mapping |

The 101 work items cover design, engineering, verification, operations and portfolio delivery. Their Must/Should/Could
classification differs from the 100 functional requirements. BL-091 is mandatory project closeout after the MS-009
demo release; it does not postpone release-critical documentation. All 50 NFRs, 15 DRs and six EIRs retain
applicability to the enabled scope. Mandatory operational queues, policy management and DR-015 financial facts remain
in v1.0 even when reporting, marketing and CMS enhancements are deferred.

SHAAJ models a fictional Bangladesh-only, single-brand apparel retailer. Use synthetic data, mock or supported sandbox
payment, and mock/manual courier operations. No live transactions or loyalty/POS scope is introduced.

### 1.2 Authority, ownership and maintenance

Project Owner / Solo Developer owns prioritization and refinement. SRS and Business Rules own behavior; Authorization
owns effective grants; architecture/design specifications own their contracts; Development Plan owns capacity,
milestones and effort; Risk and Decision Register owns residual gates. The Traceability Matrix owns the complete
requirement chain. A backlog association never approves a permission, changes a rule or settles a wire contract.

Use stable EP/BL IDs in issues, PRs and evidence. Retain the initial work baseline here; maintain actual status,
remaining estimates, assignments, time and evidence in linked execution records once configured. A live project board,
issue numbers and completed work are not inferred from this document. Apply formal change control to scope/priority
changes and update the affected authority before dependent delivery. Rolling-wave sequencing can change without
silently changing mandatory scope.

### 1.3 Item interpretation and evidence rules

Each item has a stable ID/title, priority/release, primary epic, full-acceptance milestone, requirement/scenario
associations, acceptance and expected evidence. Dependencies identify relevant slices, not necessarily completion of
an entire parent item. Sections 4–6 reconcile early work with later full acceptance. A blank live status or estimate
is intentionally not assigned here; refine child work before a commitment. Do not distribute total effort equally
across items or infer velocity from item counts.

Requirement associations indicate relevance, not complete coverage or a test result. Given/When/Then scenarios add
examples where useful; every item still uses its specific acceptance and applicable DoR/DoD. Evidence targets are
prospective. Record actual environment, procedure, expected/observed outcome and linked artifacts. Pending candidate
actions remain denied; existing scoped grants retain their conditions. This document does not assign a separate
privileged approver or introduce a finance maker/checker rule.

## 2. Epic Register

### 2.1 Epic scope and work ownership

| Epic | Title | Primary scope | Primary work items | Must / Should / Could |
| --- | --- | --- | --- | --- |
| EP-001 | Project Foundation | Repository, Docker, CI, database setup | [BL-001](#bl-001), [BL-002](#bl-002), [BL-003](#bl-003), [BL-004](#bl-004), [BL-005](#bl-005), [BL-006](#bl-006), [BL-007](#bl-007), [BL-008](#bl-008) | 8/0/0 |
| EP-002 | Design System | Design tokens, components and outstanding high-fidelity screens | [BL-009](#bl-009), [BL-010](#bl-010) | 2/0/0 |
| EP-003 | Identity & Access | Customer authentication, staff access, MFA, RBAC | [BL-011](#bl-011), [BL-012](#bl-012), [BL-013](#bl-013), [BL-014](#bl-014), [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017), [BL-092](#bl-092) | 7/1/0 |
| EP-004 | Product Catalog | Products, categories, collections, variants, media | [BL-018](#bl-018), [BL-019](#bl-019), [BL-020](#bl-020), [BL-021](#bl-021), [BL-022](#bl-022), [BL-023](#bl-023), [BL-024](#bl-024) | 7/0/0 |
| EP-005 | Inventory Management | Stock receiving, reservation, adjustments, movements | [BL-025](#bl-025), [BL-026](#bl-026), [BL-027](#bl-027), [BL-028](#bl-028), [BL-029](#bl-029), [BL-093](#bl-093) | 5/1/0 |
| EP-006 | Storefront | Homepage, listing, search, filters, product details | [BL-030](#bl-030), [BL-031](#bl-031), [BL-032](#bl-032), [BL-033](#bl-033), [BL-034](#bl-034), [BL-035](#bl-035), [BL-036](#bl-036), [BL-101](#bl-101) | 7/0/1 |
| EP-007 | Shopping Cart | Guest cart, account cart, validation, merging | [BL-037](#bl-037), [BL-038](#bl-038), [BL-039](#bl-039), [BL-099](#bl-099) | 3/0/1 |
| EP-008 | Checkout | Address, delivery charges, quote, atomic order placement | [BL-040](#bl-040), [BL-041](#bl-041), [BL-042](#bl-042), [BL-043](#bl-043), [BL-044](#bl-044) | 5/0/0 |
| EP-009 | Payment Management | COD, online payment, verification, reconciliation | [BL-045](#bl-045), [BL-046](#bl-046), [BL-047](#bl-047), [BL-048](#bl-048), [BL-049](#bl-049), [BL-050](#bl-050), [BL-051](#bl-051) | 7/0/0 |
| EP-010 | Order Management | Confirmation, cancellation, lifecycle and history | [BL-052](#bl-052), [BL-053](#bl-053), [BL-054](#bl-054), [BL-055](#bl-055), [BL-056](#bl-056), [BL-057](#bl-057) | 6/0/0 |
| EP-011 | Fulfillment | Courier booking, dispatch, delivery and tracking | [BL-058](#bl-058), [BL-059](#bl-059), [BL-060](#bl-060), [BL-061](#bl-061) | 4/0/0 |
| EP-012 | After-sales | Return requests, inspection and exchange | [BL-064](#bl-064), [BL-065](#bl-065), [BL-066](#bl-066), [BL-067](#bl-067), [BL-068](#bl-068), [BL-069](#bl-069), [BL-070](#bl-070) | 7/0/0 |
| EP-013 | Finance | Refunds, collections and settlements | [BL-062](#bl-062), [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073) | 4/0/0 |
| EP-014 | Administration | Staff, customers, permissions and settings | [BL-074](#bl-074), [BL-075](#bl-075), [BL-076](#bl-076), [BL-094](#bl-094) | 3/1/0 |
| EP-015 | Content & Marketing | Policies, banners, campaigns and coupons | [BL-077](#bl-077), [BL-095](#bl-095), [BL-096](#bl-096), [BL-097](#bl-097) | 1/3/0 |
| EP-016 | Reports & Analytics | Dashboard metrics and reporting | [BL-098](#bl-098), [BL-100](#bl-100) | 0/1/1 |
| EP-017 | Reliability & Security | Jobs, audit, observability, security controls | [BL-063](#bl-063), [BL-078](#bl-078), [BL-079](#bl-079), [BL-080](#bl-080), [BL-081](#bl-081), [BL-082](#bl-082), [BL-087](#bl-087) | 7/0/0 |
| EP-018 | Quality Assurance | Functional, integration, E2E, performance and accessibility tests | [BL-083](#bl-083), [BL-084](#bl-084), [BL-085](#bl-085), [BL-086](#bl-086) | 4/0/0 |
| EP-019 | Deployment | Staging, demo environment and recovery | [BL-088](#bl-088), [BL-089](#bl-089) | 2/0/0 |
| EP-020 | Documentation & Portfolio | Developer documentation and professional case study | [BL-090](#bl-090), [BL-091](#bl-091) | 2/0/0 |

Each of the 101 items has exactly one primary epic. Cross-epic dependencies retain one child-work estimate and one
evidence record; they do not create a second item or effort charge.

## 3. Detailed Work Items

### 3.1 Foundation and identity

The following records define planned acceptance and evidence; execution status is maintained with the actual work.

#### BL-001

| Item field | Definition |
| --- | --- |
| Title | Reconcile the SRS and approved documentation baseline |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-034, NFR-039. |

**Dependencies and decisions:** No additional item-specific prerequisite assigned. Apply the shared readiness, scope
and evidence gates.

**Acceptance criteria:** Verify SRS 1.0, effective CR-001–008, approved foundational documents and the documentation
register; record remaining readiness items without claiming executable contracts complete.

**Acceptance example:** Given the approved pre-development specifications, when the owner reviews the consolidated
index, then each required document and outstanding gate is identifiable; incomplete readiness remains open.

**Evidence required for acceptance:** Review the approved SRS, CR register and document index against the readiness
checklist; record missing documents or links as open, not Done.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-002

| Item field | Definition |
| --- | --- |
| Title | Initialize Git repository and pnpm monorepo |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-034, NFR-039. |

**Dependencies and decisions:** Prerequisites: [BL-001](#bl-001).

**Acceptance criteria:** Clean clone yields documented pnpm workspace and repository boundaries; no secret or
generated private data committed.

**Acceptance example:** Given a verified development machine, when a clean clone installs the pinned workspace, then
the documented package boundaries resolve without private credentials.

**Evidence required for acceptance:** Fresh-clone workspace install, package resolution, tracked file review and
secret exclusion; confirm local machine readiness first.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-003

| Item field | Definition |
| --- | --- |
| Title | Configure Next.js and NestJS applications |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-034, NFR-039. |

**Dependencies and decisions:** Prerequisites: [BL-002](#bl-002), SPIKE-001.

**Acceptance criteria:** Pinned compatible Next/Nest apps build and start independently; module boundaries and shared
configuration documented.

**Evidence required for acceptance:** Independent web/API startup and build logs with pinned runtime and dependency
compatibility results; record SPIKE-001 failures.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-004

| Item field | Definition |
| --- | --- |
| Title | Configure PostgreSQL and Prisma migrations |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-017, NFR-034, NFR-039, DR-001, DR-011. |

**Dependencies and decisions:** Prerequisites: [BL-002](#bl-002), SPIKE-001.

**Acceptance criteria:** Clean PostgreSQL migration and Prisma access work; transaction/constraint design tested
incrementally, no claim of complete executable schema.

**Evidence required for acceptance:** Empty PostgreSQL database migration, schema constraint and transaction rollback
checks; document unresolved SQL/Prisma mappings.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-005

| Item field | Definition |
| --- | --- |
| Title | Configure Docker Compose and local services |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-039. |

**Dependencies and decisions:** Prerequisites: [BL-002](#bl-002), [BL-003](#bl-003), [BL-004](#bl-004).

**Acceptance criteria:** Documented local Compose startup, healthy database and required test services; no production
credentials.

**Evidence required for acceptance:** Compose startup from documented configuration, service health, teardown/restart
and persistent data checks using synthetic fixtures.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-006

| Item field | Definition |
| --- | --- |
| Title | Establish lint, type checking, tests and CI |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-034, NFR-035, NFR-036, NFR-037, NFR-038, NFR-039. |

**Dependencies and decisions:** Prerequisites: [BL-002](#bl-002), [BL-003](#bl-003).

**Acceptance criteria:** Lint/type/test/build checks run and fail on broken sample; coverage target enforced for
identified logic at applicable release gate.

**Acceptance example:** Given a deliberately failing validation check, when CI runs, then the failure is visible and
the applicable merge gate cannot be treated as satisfied.

**Evidence required for acceptance:** CI run records for both valid and intentionally failing lint/type/test/build
changes; verify proposed commands before configuring branch gates.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-007

| Item field | Definition |
| --- | --- |
| Title | Implement shared API contracts and error format |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-009, NFR-026, NFR-027, NFR-034. |

**Dependencies and decisions:** Prerequisites: [BL-003](#bl-003).

**Acceptance criteria:** Consistent server validation, structured problem responses, correlation IDs and
generated-client strategy; exact DTOs remain feature-gated.

**Evidence required for acceptance:** Contract tests for valid response, invalid input, forbidden access and
correlated structured error; compare generated client with accepted schema once available.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-008

| Item field | Definition |
| --- | --- |
| Title | Configure environment validation and secret handling |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-001 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-012, NFR-013, NFR-039, EIR-006. |

**Dependencies and decisions:** Prerequisites: [BL-003](#bl-003).

**Acceptance criteria:** Missing/invalid environment fails safely; demo configuration cannot enable live transactions;
logs and repository contain no secrets.

**Evidence required for acceptance:** Startup with missing/invalid required configuration and attempt to enable real
integrations; inspect redacted logs and tracked files for secrets.

**Foundation reconciliation:** Retain existing scaffold/configuration and check the remaining acceptance evidence; the
setup task does not require recreating accepted work.

#### BL-009

| Item field | Definition |
| --- | --- |
| Title | Implement design tokens and UI primitives |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-002 |
| Full-acceptance milestone | MS-001 |
| Requirement / scenario associations | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-031. Acceptance criteria: AC-030. |

**Dependencies and decisions:** Prerequisites: [BL-003](#bl-003).

**Acceptance criteria:** Tokens and core reusable controls implement approved design states, keyboard/focus and
contrast verification; candidate mappings explicitly resolved before use.

**Evidence required for acceptance:** Component state samples, keyboard/focus and contrast review for implemented
tokens; track unresolved mappings in DS, not a second token register.

#### BL-010

| Item field | Definition |
| --- | --- |
| Title | Complete MVP high-fidelity screen designs |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-002 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-033. Acceptance criteria: AC-030. |

**Dependencies and decisions:** Prerequisites: [BL-009](#bl-009).

**Acceptance criteria:** Progressively complete high-fidelity designs for all applicable mandatory journeys before
their UI DoR; deferred views not required for MVP; review responsive and recovery states.

**Evidence required for acceptance:** Versioned screen review linked to UXD view IDs, mobile/desktop layout and
failure/recovery states; record remaining applicable designs before their UI tasks.

#### BL-011

| Item field | Definition |
| --- | --- |
| Title | Customer registration and email verification |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-001, FR-003, NFR-007, NFR-009, NFR-010, NFR-013, DR-001, EIR-003. Use cases: UC-001. |

**Dependencies and decisions:** Prerequisites: [BL-004](#bl-004), [BL-007](#bl-007), [BL-008](#bl-008),
[BL-079](#bl-079).

**Acceptance criteria:** Unique email and secure password registration; single-use verification proves ownership,
invalid/replayed proof fails; notification outage preserves accurate state.

**Evidence required for acceptance:** Registration integration tests for duplicate identity, expired/replayed
verification proof and simulated email failure; only valid proof marks ownership verified.

#### BL-012

| Item field | Definition |
| --- | --- |
| Title | Login, logout and secure session management |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-002, NFR-007, NFR-008, NFR-010, NFR-011, NFR-013, DR-001. Use cases: UC-002. |

**Dependencies and decisions:** CR-006. Prerequisites: [BL-004](#bl-004), [BL-007](#bl-007), [BL-008](#bl-008),
SPIKE-006.

**Acceptance criteria:** Customer sign-in/logout, secure expiry and revocation work; staff audience not granted;
coordinate BL-039, preserve both carts on failed merge and expose accurate recoverable outcome. Exact login/merge
sequencing remains open.

**Evidence required for acceptance:** Customer login/logout, session expiry and revocation tests; wrong-audience
access rejected; coordinate successful and failed guest-cart merge with BL-039.

#### BL-013

| Item field | Definition |
| --- | --- |
| Title | Password recovery and password change |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-004, FR-008, NFR-007, NFR-010, NFR-011, NFR-013, EIR-003. Use cases: UC-002. |

**Dependencies and decisions:** Prerequisites: [BL-011](#bl-011), [BL-012](#bl-012).

**Acceptance criteria:** Single-use recovery and authorized password change invalidate applicable sessions; expired or
repeated proof denied; generic response and no secret leakage.

**Evidence required for acceptance:** Recovery request enumeration check, expiry/replay negative tests, successful
password change and invalidated applicable sessions.

#### BL-014

| Item field | Definition |
| --- | --- |
| Title | Customer profile management |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-005, NFR-008, NFR-026, NFR-031, NFR-032, NFR-047, DR-001. Use cases: UC-003. |

**Dependencies and decisions:** Prerequisites: [BL-012](#bl-012).

**Acceptance criteria:** Own profile read/update validates inputs; other-account access denied; order-time addresses
remain immutable; saved addresses optional.

**Evidence required for acceptance:** Own-profile update and invalid field tests; direct access to another account
denied; existing order snapshot unchanged.

#### BL-015

| Item field | Definition |
| --- | --- |
| Title | Staff authentication and MFA |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-082, NFR-007, NFR-008, NFR-010, NFR-011, NFR-013, NFR-016, DR-001. Use cases: UC-016. Acceptance criteria: AC-034. |

**Dependencies and decisions:** CR-007. SA-TC-018. API gaps: EP-G08. Prerequisites: [BL-004](#bl-004),
[BL-007](#bl-007), [BL-008](#bl-008), SPIKE-006.

**Acceptance criteria:** Private staff auth slice distinct from publicly deployed privileged MFA, enrollment/recovery
and revocation; no full privilege before applicable MFA and approved bootstrap.

**Acceptance example:** Given staff authentication without required MFA proof, when a privileged public action is
requested, then access is denied; private development access must not bypass public deployment requirements.

**Evidence required for acceptance:** SPIKE-006 and staff session/MFA evidence, invalid factor and revoked session
checks; verify private-only exposure until bootstrap/recovery gates resolved.

#### BL-016

| Item field | Definition |
| --- | --- |
| Title | RBAC and resource-level authorization |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-085, NFR-008, NFR-011, NFR-016, NFR-047, DR-012. Use cases: UC-016, UC-031. Acceptance criteria: AC-018, AC-019, AC-020, AC-034. |

**Dependencies and decisions:** CR-007. SA-TC-018. Prerequisites: [BL-015](#bl-015), SPIKE-006.

**Acceptance criteria:** Deny by default at server, verify audience/session/current role/ownership/state for protected
commands; deny candidate grants and test scoped reads and revocation.

**Acceptance example:** Given a valid session lacking the required approved action or resource scope, when a direct
API call is attempted, then it is denied before protected effects; unresolved candidate grants remain denied.

**Evidence required for acceptance:** Run authorization matrix negative tests across role, resource, audience and
lifecycle; exercise permission revocation race and denied candidate actions.

#### BL-017

| Item field | Definition |
| --- | --- |
| Title | Staff lifecycle and privileged role approval |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-003 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-083, FR-084, NFR-008, NFR-011, NFR-016, DR-001, DR-012. Use cases: UC-031. Acceptance criteria: AC-034. |

**Dependencies and decisions:** CR-007. SA-TC-015, SA-TC-018. API gaps: EP-G07. Prerequisites: [BL-015](#bl-015),
[BL-016](#bl-016).

**Acceptance criteria:** Authorized lifecycle, grant/revoke and separate approval under the approved authorization
design; no self-escalation; exact approver/decomposition unresolved, no bypass.

**Acceptance example:** Given a requester attempting to approve their own privilege increase, when the approval
command is submitted, then the change is rejected and recorded; do not implement an approver role until authorized.

**Evidence required for acceptance:** Grant/revoke/deactivate tests with approved authority only, reject
self-escalation and missing separate approval; audit actor and decision evidence.

### 3.2 Catalog, inventory and storefront

The following records define planned acceptance and evidence; execution status is maintained with the actual work.

#### BL-018

| Item field | Definition |
| --- | --- |
| Title | Category hierarchy management |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-066, NFR-008, NFR-009, DR-003. Use cases: UC-018. |

**Dependencies and decisions:** Prerequisites: [BL-004](#bl-004), [BL-016](#bl-016).

**Acceptance criteria:** Valid category hierarchy persists; cycles/invalid parent rejected; public projection shows
published eligible products only; candidate write authority resolved.

**Evidence required for acceptance:** Hierarchy create/update and cycle rejection; query public view for
unpublished/archived content; block unresolved write permission until approved.

#### BL-019

| Item field | Definition |
| --- | --- |
| Title | Collection management |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-067, NFR-008, NFR-009, DR-003. Use cases: UC-018. |

**Dependencies and decisions:** Prerequisites: [BL-004](#bl-004), [BL-016](#bl-016), [BL-020](#bl-020).

**Acceptance criteria:** Manage multiple collection memberships with stable references; only eligible published
products exposed; exact grant and contract resolved.

**Evidence required for acceptance:** Collection membership across multiple products and a product across multiple
collections; public result restricted to published eligible products; scoped writes.

#### BL-020

| Item field | Definition |
| --- | --- |
| Title | Product draft and editor |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-065, NFR-008, NFR-009, NFR-021, DR-001, DR-003. Use cases: UC-017. Acceptance criteria: AC-001, AC-017. |

**Dependencies and decisions:** Prerequisites: [BL-004](#bl-004), [BL-016](#bl-016), [BL-018](#bl-018).

**Acceptance criteria:** Authorized draft creation/edit persists valid data without exposing draft; immutable order
snapshots unaffected.

**Evidence required for acceptance:** Create incomplete draft, validate editor changes and persistence; draft remains
private; prevent unapproved media/category actions through broad editor permission.

#### BL-021

| Item field | Definition |
| --- | --- |
| Title | Attributes, variants and unique SKUs |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-068, FR-069, NFR-008, NFR-009, DR-001, DR-002, DR-003. Use cases: UC-017. Acceptance criteria: AC-001. |

**Dependencies and decisions:** API gaps: EP-G05. Prerequisites: [BL-020](#bl-020).

**Acceptance criteria:** Supported attributes and unique SKU/variant combination; invalid duplicate rejected by
persistence; variant write decomposition resolved.

**Evidence required for acceptance:** Attempt duplicate SKU and invalid combination; verify independent variant
availability and approved attribute values/uniqueness constraints.

#### BL-022

| Item field | Definition |
| --- | --- |
| Title | Product media upload and processing |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-071, NFR-008, NFR-009, NFR-019, NFR-020, DR-003, EIR-004, EIR-005. Use cases: UC-017. |

**Dependencies and decisions:** API gaps: EP-G04. Prerequisites: [BL-020](#bl-020), SPIKE-007.

**Acceptance criteria:** Validate image size/type, finalize safe public media and attach/reorder/remove; reject
unauthorized or invalid uploads; no private evidence exposure.

**Evidence required for acceptance:** SPIKE-007 evidence plus type/size/invalid-content and unauthorized upload
checks; publish only eligible processed media, no private evidence leakage.

#### BL-023

| Item field | Definition |
| --- | --- |
| Title | Product pricing and size guides |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-070, FR-071, NFR-009, NFR-021, NFR-029, DR-003, DR-010. Use cases: UC-017. Acceptance criteria: AC-017. |

**Dependencies and decisions:** API gaps: EP-G04, EP-G05. Prerequisites: [BL-020](#bl-020), [BL-021](#bl-021).

**Acceptance criteria:** Valid product/variant prices use exact BDT; size guide available; price changes do not mutate
historical snapshots; exact field and permission boundaries resolved.

**Evidence required for acceptance:** Reject invalid prices and size-guide data; compare exact BDT rendering, valid
variants and authorized update; immutable order snapshots after edits.

#### BL-024

| Item field | Definition |
| --- | --- |
| Title | Product publication and archive lifecycle |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-004 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-072, FR-073, NFR-008, NFR-021, DR-003, DR-013. Use cases: UC-017. Acceptance criteria: AC-001, AC-017. |

**Dependencies and decisions:** Prerequisites: [BL-020](#bl-020), [BL-021](#bl-021), [BL-022](#bl-022),
[BL-023](#bl-023).

**Acceptance criteria:** Reject incomplete draft publication, allow valid zero-stock publication; unpublish/archive
hides public data and preserves history; resolve decomposed authority.

**Evidence required for acceptance:** Attempt invalid publication, then eligible publication and archive; verify
public catalog, historical order data and audit history, without assumed unpublish grant.

#### BL-025

| Item field | Definition |
| --- | --- |
| Title | Stock receiving and cost calculation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-005 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-074, FR-075, FR-080, NFR-017, NFR-018, DR-004, DR-010, DR-011, DR-015. Use cases: UC-019, UC-020. |

**Dependencies and decisions:** CR-008. SA-TC-010. Prerequisites: [BL-021](#bl-021), [BL-016](#bl-016), SPIKE-002,
SPIKE-003.

**Acceptance criteria:** Receipt commits sellable balances, movement and cost accounting once; invalid/duplicate
receipt fails or replays safely; cost snapshots retained.

**Acceptance example:** Given one receipt operation submitted twice, when the receiving transaction completes, then
balance, movement and cost reflect one receipt only.

**Evidence required for acceptance:** Repeat receiving operation and concurrently receive stock; reconcile quantity,
movement and weighted cost against original inputs and exact rounding policy.

#### BL-026

| Item field | Definition |
| --- | --- |
| Title | Stock balance and movement history |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-005 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-074, FR-080, NFR-008, NFR-017, DR-004, DR-011. Use cases: UC-019, UC-020. |

**Dependencies and decisions:** Prerequisites: [BL-025](#bl-025).

**Acceptance criteria:** SKU on-hand/reserved/available reconcile; scoped movement history reflects immutable
operations; restricted reads honored.

**Evidence required for acceptance:** Reconcile on-hand/reserved/available with movements and scoped reads; deny
unapproved history access and verify stable historical entries.

#### BL-027

| Item field | Definition |
| --- | --- |
| Title | Stock adjustment and inventory invariants |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-005 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-076, FR-077, FR-080, NFR-017, NFR-018, DR-004, DR-012. Use cases: UC-019, UC-020. Acceptance criteria: AC-029. |

**Dependencies and decisions:** Prerequisites: [BL-025](#bl-025), [BL-026](#bl-026).

**Acceptance criteria:** Adjustment with reason and actor records movement; negative available or reducing below
reserved denied under concurrency.

**Evidence required for acceptance:** Reject adjustment below reserved quantity or unauthorized/missing reason;
inspect before/after balance and append-only movement/audit evidence.

#### BL-028

| Item field | Definition |
| --- | --- |
| Title | Atomic inventory reservation service |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-005 |
| Full-acceptance milestone | MS-003 |
| Requirement / scenario associations | FR-028, FR-074, FR-077, NFR-017, NFR-018, DR-004. Use cases: UC-007, UC-019, UC-020. Acceptance criteria: AC-003. |

**Dependencies and decisions:** SA-TC-001. Prerequisites: [BL-021](#bl-021), [BL-025](#bl-025), SPIKE-002, SPIKE-003.

**Acceptance criteria:** Real PostgreSQL concurrent last-unit test has one winner; multi-SKU failure rolls back all
balances and reservations; AC-003, SA-TC-001, applicable INV-001–008/030.

**Acceptance example:** Given one available SKU unit and two concurrent legitimate reservation requests, when both
execute, then at most one succeeds and the balance never becomes negative. Given a multi-SKU request with one
insufficient SKU, when placement fails, then no partial allocation or order persists.

**Evidence required for acceptance:** Real PostgreSQL last-unit race, multi-SKU failure and rollback, idempotent
retry; compare balances and movements, as expanded below.

#### BL-029

| Item field | Definition |
| --- | --- |
| Title | Reservation release and consumption |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-005 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-078, FR-079, FR-080, NFR-017, NFR-018, DR-004, DR-011. Use cases: UC-011, UC-019, UC-020, UC-023. Acceptance criteria: AC-012, AC-014, AC-015. |

**Dependencies and decisions:** CR-002. Prerequisites: [BL-028](#bl-028).

**Acceptance criteria:** Release active eligible reservation exactly once; physical handover alone consumes reserved
and on-hand; stale/duplicate terminal action no second movement. Implement release portion for COD/checkout before
later dispatch.

**Acceptance example:** Given a reserved order with no handover, when eligible cancellation releases it, then only
reserved quantity decreases. Given actual valid handover, then on-hand and reserved decrease together once.

**Evidence required for acceptance:** Duplicate release and handover events, invalid transition and
cancellation/handover race; verify exact quantity deltas and no double consumption.

#### BL-030

| Item field | Definition |
| --- | --- |
| Title | Responsive storefront shell |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | NFR-023, NFR-024, NFR-025, NFR-027, NFR-031, NFR-033. Acceptance criteria: AC-030. |

**Dependencies and decisions:** Prerequisites: [BL-009](#bl-009).

**Acceptance criteria:** Responsive public shell navigation and states work at approved widths and keyboard; private
routes protected separately.

**Evidence required for acceptance:** Responsive navigation, keyboard focus, mobile menu and safe private navigation;
compare against UXD shell and supported viewport checks.

#### BL-031

| Item field | Definition |
| --- | --- |
| Title | Homepage and featured products |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-009, NFR-001, NFR-023, NFR-024, NFR-049. Use cases: UC-004. |

**Dependencies and decisions:** Prerequisites: [BL-024](#bl-024), [BL-030](#bl-030).

**Acceptance criteria:** Public homepage and featured published products function without optional dynamic
merchandising; empty/error states accurate.

**Evidence required for acceptance:** Homepage with published eligible featured content and empty/failure state; test
without optional campaigns or dynamic merchandising.

#### BL-032

| Item field | Definition |
| --- | --- |
| Title | Category and collection listings |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-010, FR-011, NFR-001, NFR-002, NFR-023, NFR-049, DR-003. Use cases: UC-004. |

**Dependencies and decisions:** Prerequisites: [BL-018](#bl-018), [BL-019](#bl-019), [BL-024](#bl-024),
[BL-030](#bl-030).

**Acceptance criteria:** Category and collection listings display eligible published products, clear empty states and
canonical navigation.

**Evidence required for acceptance:** Category/collection navigation, pagination and empty listing; direct
draft/archived query excluded and selected filters retained.

#### BL-033

| Item field | Definition |
| --- | --- |
| Title | Product search and pagination |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-012, NFR-002, NFR-004, NFR-005, NFR-031, DR-003. Use cases: UC-004. |

**Dependencies and decisions:** Prerequisites: [BL-024](#bl-024), [BL-032](#bl-032).

**Acceptance criteria:** Keyword search and bounded pagination avoid draft exposure; test relevant Bengali Unicode
text and deterministic pagination.

**Evidence required for acceptance:** Search for matching/nonmatching Unicode text, invalid/bounded pagination and
deterministic sort; review published projection and query performance.

#### BL-034

| Item field | Definition |
| --- | --- |
| Title | Combined variant filtering and sorting |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-013, FR-014, NFR-002, NFR-023, NFR-027. Use cases: UC-004. |

**Dependencies and decisions:** Prerequisites: [BL-021](#bl-021), [BL-026](#bl-026), [BL-032](#bl-032),
[BL-033](#bl-033).

**Acceptance criteria:** Combined size/color/availability constraints match the same eligible variant; sort
price/newest, persist URL filters and handle invalid/empty cases.

**Acceptance example:** Given one variant in the requested size and a different variant in the requested color, when
both filters are applied, then the product does not qualify unless a single eligible variant satisfies both.

**Evidence required for acceptance:** Cross-variant counterexample where size and color exist on different SKUs;
ensure no false combined match; verify URL/filter persistence and sort.

#### BL-035

| Item field | Definition |
| --- | --- |
| Title | Product details and image gallery |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-015, NFR-001, NFR-023, NFR-024, NFR-049, DR-003. Use cases: UC-005. |

**Dependencies and decisions:** Prerequisites: [BL-022](#bl-022), [BL-023](#bl-023), [BL-024](#bl-024),
[BL-030](#bl-030).

**Acceptance criteria:** Published detail shows descriptions, images, fabric, price, size guide and variants;
unpublished URL denied; zero-stock item labeled unavailable.

**Evidence required for acceptance:** Published product detail, gallery, size guide and missing/unpublished product
behavior; keyboard and accessible image controls.

#### BL-036

| Item field | Definition |
| --- | --- |
| Title | Size and color selection |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-006 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-015, NFR-023, NFR-024, NFR-025, NFR-027. Use cases: UC-005. Acceptance criteria: AC-002. |

**Dependencies and decisions:** Prerequisites: [BL-021](#bl-021), [BL-026](#bl-026), [BL-035](#bl-035).

**Acceptance criteria:** Selectable valid size/color combinations update price/availability; unavailable selection
cannot be purchased; keyboard controls usable.

**Evidence required for acceptance:** Available, unavailable and incomplete variant choices; add only selected
eligible SKU and verify current price/stock feedback.

#### BL-037

| Item field | Definition |
| --- | --- |
| Title | Guest and registered shopping carts |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-007 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-017, FR-018, FR-019, FR-020, FR-021, NFR-008, NFR-017, NFR-023, NFR-029. Use cases: UC-006. Acceptance criteria: AC-002. |

**Dependencies and decisions:** CR-006. Prerequisites: [BL-036](#bl-036).

**Acceptance criteria:** Own guest/account cart persists, adds/updates/removes/clears SKU and computes current
subtotal; no stock reservation; guest slice before account integration.

**Evidence required for acceptance:** Guest and registered cart persistence and isolation, with empty/invalid states;
verify no on-hand or reservation changes.

#### BL-038

| Item field | Definition |
| --- | --- |
| Title | Cart quantity and price validation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-007 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-017, FR-018, FR-020, FR-022, NFR-009, NFR-017, NFR-026, NFR-029, DR-010. Use cases: UC-006. Acceptance criteria: AC-002, AC-004. |

**Dependencies and decisions:** CR-006. Prerequisites: [BL-037](#bl-037), [BL-026](#bl-026).

**Acceptance criteria:** Reject invalid quantities; current price and availability revalidated and changes surfaced;
no stock reservation or purchase guarantee.

**Evidence required for acceptance:** Changed price, unavailable SKU and excess quantity; confirm server recalculation
and actionable reconfirmation, not stale trusted totals.

#### BL-039

| Item field | Definition |
| --- | --- |
| Title | Idempotent guest cart merging |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-007 |
| Full-acceptance milestone | MS-004 |
| Requirement / scenario associations | FR-021, FR-022, NFR-017, NFR-018, NFR-019, DR-004. Use cases: UC-006. |

**Dependencies and decisions:** CR-006. SA-TC-014. Prerequisites: [BL-012](#bl-012), [BL-037](#bl-037),
[BL-038](#bl-038).

**Acceptance criteria:** CR-006 merge preserves eligible items, caps combined quantity, updates prices/notifies,
removes unavailable items; repeat no double-add; failure preserves both carts.

**Acceptance example:** Given overlapping guest/account SKU quantities, when the same merge operation is repeated,
then the merge effect occurs once with validated quantities and price. Given a failed atomic merge, then both original
carts remain recoverable.

**Evidence required for acceptance:** Merge with repeated and concurrent conversion requests, caps and changed prices;
inject failure and verify both originals recoverable, no reserve.

### 3.3 Checkout, payment and orders

The following records define planned acceptance and evidence; execution status is maintained with the actual work.

#### BL-040

| Item field | Definition |
| --- | --- |
| Title | Delivery zone and address validation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-008 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-024, FR-025, FR-049, NFR-026, NFR-029, NFR-032, DR-010. Use cases: UC-007, UC-023. Acceptance criteria: AC-006. |

**Dependencies and decisions:** API gaps: EP-G06. Prerequisites: [BL-007](#bl-007).

**Acceptance criteria:** Validate required contact/address and serviceable area against configured charges; use
approved Dhaka/outside defaults without inventing full zone dataset; initial setting slice from BL-076.

**Evidence required for acceptance:** Serviceable and unsupported area cases, required address fields, correct
configured BDT delivery amount and unauthorized settings mutation.

#### BL-041

| Item field | Definition |
| --- | --- |
| Title | Authoritative checkout quote |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-008 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-027, NFR-003, NFR-009, NFR-029, DR-010. Use cases: UC-007. Acceptance criteria: AC-004, AC-006. |

**Dependencies and decisions:** CR-005. Prerequisites: [BL-038](#bl-038), [BL-040](#bl-040).

**Acceptance criteria:** Server-authoritative itemized quote reconciles exact BDT, revalidates cart version and
shipping; promotions disabled in MVP; quote is not reservation.

**Acceptance example:** Given a stale cart version or changed price, when the quote is requested or used, then the
authoritative server rejects or requires reconfirmation rather than trusting stale totals. Quote alone creates no
reservation.

**Evidence required for acceptance:** Quote with current cart/version/area and method, stale version and tampered
totals; verify exact server totals and no inventory reservation.

#### BL-042

| Item field | Definition |
| --- | --- |
| Title | Guest and registered checkout |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-008 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-007, FR-023, FR-024, NFR-023, NFR-024, NFR-026, NFR-032, NFR-047. Use cases: UC-007. Acceptance criteria: AC-005, AC-030. |

**Dependencies and decisions:** API gaps: EP-G09. Prerequisites: [BL-037](#bl-037), [BL-040](#bl-040),
[BL-041](#bl-041).

**Acceptance criteria:** Guest and registered checkout collect required contact, address, payment and accepted terms;
one-off delivery address works without optional saved addresses; stale price requires reconfirmation.

**Evidence required for acceptance:** Guest and signed-in checkout with missing terms/contact/address and stale quote;
verify one-off address path and no unauthorized post-checkout access.

#### BL-043

| Item field | Definition |
| --- | --- |
| Title | Atomic order creation and snapshots |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-008 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-028, FR-029, NFR-017, NFR-018, NFR-021, DR-001, DR-005, DR-010, DR-015. Use cases: UC-007. Acceptance criteria: AC-003, AC-007, AC-017. |

**Dependencies and decisions:** CR-005, CR-008. SA-TC-001. Prerequisites: [BL-028](#bl-028), [BL-041](#bl-041),
[BL-042](#bl-042), SPIKE-003.

**Acceptance criteria:** Commit order, immutable purchase/cost/address snapshots, unique number, allocation and
applicable operation record atomically; inject rollback; no order on insufficient stock.

**Acceptance example:** Given insufficient stock or an injected transaction failure, when order placement is
attempted, then no partial order, snapshot, allocation or conversion remains committed.

**Evidence required for acceptance:** Last-stock concurrent order placement and injected failure after partial work;
compare immutable purchase snapshots, allocation, cart conversion and transaction outcome.

#### BL-044

| Item field | Definition |
| --- | --- |
| Title | Checkout idempotency |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-008 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-030, NFR-018, DR-001. Use cases: UC-007. Acceptance criteria: AC-007. |

**Dependencies and decisions:** SA-TC-002, SA-TC-003. Prerequisites: [BL-043](#bl-043).

**Acceptance criteria:** Same key and canonical intent returns existing order once; conflicting reuse rejected; atomic
idempotency and reservation, test concurrent retry.

**Acceptance example:** Given a successful checkout operation, when the same principal and key replay the same
canonical intent, then the existing result is returned. A different intent using that key conflicts without another
order.

**Evidence required for acceptance:** Replay same scoped idempotency key, parallel identical request and changed
canonical payload; verify one order and conflict without extra stock use.

#### BL-045

| Item field | Definition |
| --- | --- |
| Title | COD order verification workflow |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-031, FR-043, NFR-008, NFR-017, NFR-018, DR-006, DR-011. Use cases: UC-009, UC-021. Acceptance criteria: AC-008. |

**Dependencies and decisions:** CR-002. Prerequisites: [BL-043](#bl-043), [BL-044](#bl-044), [BL-016](#bl-016).

**Acceptance criteria:** Eligible pending COD with verified contact and active allocation confirms; payment remains
unpaid; rejection cancels/releases eligible stock; expiry and cancellation races handled with BL-051/056.

**Acceptance example:** Given an eligible pending COD order with verified contact/order and active reservation, when
an authorized staff member confirms before expiry, then order confirmation retains allocation and payment remains
unpaid.

**Evidence required for acceptance:** Eligible pending COD confirmation and rejection with recorded verification,
unconfirmed expiry race; payment remains unpaid until verified collection.

#### BL-046

| Item field | Definition |
| --- | --- |
| Title | Mock online payment provider |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-032, NFR-019, NFR-020, DR-006, EIR-001, EIR-005, EIR-006. Use cases: UC-008. Acceptance criteria: AC-009. |

**Dependencies and decisions:** CR-001. API gaps: EP-G20. Prerequisites: [BL-043](#bl-043), [BL-044](#bl-044),
[BL-008](#bl-008).

**Acceptance criteria:** Deterministic mock initiates/independently verifies result and models success, failure and
unknown; no live transactions; do not equate mock success with sandbox proof.

**Evidence required for acceptance:** Mock success/failure/unknown scenarios and independent verification; ensure
live-mode configuration denied and label simulation evidence.

#### BL-047

| Item field | Definition |
| --- | --- |
| Title | Payment attempts and verified transactions |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-033, FR-034, FR-044, NFR-014, NFR-017, NFR-019, NFR-020, DR-006, DR-010. Use cases: UC-008, UC-021, UC-024. Acceptance criteria: AC-009, AC-011. |

**Dependencies and decisions:** CR-001. SA-TC-004, SA-TC-005. API gaps: EP-G20. Prerequisites: [BL-046](#bl-046).

**Acceptance criteria:** Distinct attempts and verified transactions bound to order/amount/currency/reference;
redirects not proof; confirm only valid eligible allocation; retain genuine late/excess funds.

**Acceptance example:** Given a browser success return without verified provider evidence, when it reaches the
application, then it does not mark payment paid or confirm the order. Verified genuine late funds remain durably
recorded.

**Evidence required for acceptance:** Verified transaction/reference/amount/currency match, redirect spoof,
expired/late and excess verified funds; inspect durable exception record and no invalid confirmation.

#### BL-048

| Item field | Definition |
| --- | --- |
| Title | SSLCOMMERZ sandbox integration spike |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-032, NFR-019, NFR-020, EIR-001, EIR-005, EIR-006. Use cases: UC-008. |

**Dependencies and decisions:** API gaps: EP-G20. Prerequisites: [BL-046](#bl-046).

**Acceptance criteria:** Timeboxed sandbox capability/limitations, verification and refund/recovery evidence; if
unavailable document failure and keep supported mock, no false claim of sandbox integration.

**Evidence required for acceptance:** SPIKE-004 timebox record, sandbox capabilities and limitations with redacted
reproducible results; failure or access unavailable remains open, not a passed experiment. Record actual success,
failure or access limitation. An explicitly reviewed mock fallback can support FR-032 within approved scope; it does
not make a blocked sandbox experiment pass.

#### BL-049

| Item field | Definition |
| --- | --- |
| Title | Duplicate and mismatched payment handling |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-033, FR-034, FR-035, FR-036, FR-044, NFR-014, NFR-018, NFR-019, NFR-020, DR-006. Use cases: UC-008, UC-021, UC-024. Acceptance criteria: AC-010, AC-011, AC-013. |

**Dependencies and decisions:** CR-001. SA-TC-004, SA-TC-005. API gaps: EP-G20. Prerequisites: [BL-047](#bl-047),
[BL-080](#bl-080).

**Acceptance criteria:** Duplicate event yields one effect, distinct excess retained, mismatch blocks confirmation;
unknown outcome reconciled before retry; late recovery only if eligible and safe allocation.

**Acceptance example:** Given a duplicate provider event, when it is processed again, then the business effect is not
repeated. Given a distinct verified excess transaction, then preserve it and route it to the approved
reconciliation/refund process.

**Evidence required for acceptance:** Duplicate event and distinct excess payment, mismatch and unknown retry; verify
one event effect, preserved genuine funds and safe reconciliation.

#### BL-050

| Item field | Definition |
| --- | --- |
| Title | Payment deadline and reconciliation jobs |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-036, FR-037, FR-044, FR-078, NFR-017, NFR-018, NFR-019, NFR-020, DR-006, EIR-005. Use cases: UC-008, UC-011, UC-021. Acceptance criteria: AC-012, AC-013. |

**Dependencies and decisions:** CR-001. SA-TC-004, SA-TC-006. API gaps: EP-G20. Prerequisites: [BL-047](#bl-047),
[BL-049](#bl-049), [BL-079](#bl-079), SPIKE-005.

**Acceptance criteria:** Enforce the 15-minute payment initiation deadline from order creation; unresolved reconcile
every 5 minutes and escalate after 60; unknown alone never releases; reconcile before retry and do not create a new
attempt after the original deadline until eligible recovery has been established; terminal cancelled never reopens.

**Acceptance example:** Given an unknown payment outcome after the initiation deadline, when reconciliation runs, then
no unsafe new attempt or release occurs; continue the approved reconciliation and escalation schedule, never reopen a
cancelled terminal order.

**Evidence required for acceptance:** Controlled clock test at initiation deadline and 5/60-minute
reconciliation/escalation boundaries; confirm no premature release or reopening of cancelled order.

#### BL-051

| Item field | Definition |
| --- | --- |
| Title | COD verification expiration |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-009 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-043, FR-078, NFR-017, NFR-018, NFR-020, DR-004, DR-011. Use cases: UC-009, UC-011, UC-021. Acceptance criteria: AC-014. |

**Dependencies and decisions:** CR-002. SA-TC-007. Prerequisites: [BL-045](#bl-045), [BL-029](#bl-029),
[BL-079](#bl-079), SPIKE-005.

**Acceptance criteria:** Unconfirmed COD expires at 24 elapsed hours, releases once; confirmed order retains
allocation; simultaneous confirm/expiry only valid outcome.

**Acceptance example:** Given an unconfirmed COD order at 24 elapsed hours, when the expiry job commits, then
cancellation and eligible release occur once. Given a confirmed order, then the expiry job retains its allocation.

**Evidence required for acceptance:** Controlled 24-hour expiry plus confirmation/expiry race, duplicate worker
execution; compare active reservation, cancelled status and confirmed retention.

#### BL-052

| Item field | Definition |
| --- | --- |
| Title | Order result and receipt |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-010 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-029, FR-047, NFR-008, NFR-021, NFR-029, NFR-047, DR-005. Use cases: UC-007, UC-010. Acceptance criteria: AC-017, AC-019. |

**Dependencies and decisions:** API gaps: EP-G10. Prerequisites: [BL-043](#bl-043), [BL-044](#bl-044),
[BL-054](#bl-054).

**Acceptance criteria:** Own verified order result/receipt reflects actual status and immutable purchased financial
summary; pending/unknown not paid; no public lookup or statutory invoice claim.

**Evidence required for acceptance:** Receipt/result for authorized customer or verified guest, unpaid/unknown/paid
states, immutable purchase data and denied public/other-order access.

#### BL-053

| Item field | Definition |
| --- | --- |
| Title | Customer order history |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-010 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-040, NFR-008, NFR-047, DR-005. Use cases: UC-010. Acceptance criteria: AC-018. |

**Dependencies and decisions:** Prerequisites: [BL-012](#bl-012), [BL-043](#bl-043).

**Acceptance criteria:** Customer history and detail restricted to own orders, correct independent statuses and
snapshots; deny other-account access.

**Evidence required for acceptance:** Own history and detail with independent payment/shipment states; direct URL and
API other-account denial; historical snapshot retained after product edits.

#### BL-054

| Item field | Definition |
| --- | --- |
| Title | Secure guest order tracking |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-010 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-041, FR-053, NFR-008, NFR-010, NFR-011, NFR-047. Use cases: UC-010. Acceptance criteria: AC-019. |

**Dependencies and decisions:** API gaps: EP-G09, EP-G10. Prerequisites: [BL-043](#bl-043), [BL-007](#bl-007),
SPIKE-006.

**Acceptance criteria:** Generic verification request, matching email and single-use order-bound proof, scoped session
and expiry; initial post-checkout proof unresolved and must be resolved before protected follow-up.

**Acceptance example:** Given a guest token or scoped session for another order, when protected order data is
requested, then access is denied. Given expired or used proof, then no new verified session is created.

**Evidence required for acceptance:** Generic verification response, wrong email, token replay/expiry, wrong order and
scoped session expiry; protected initial order result awaits resolved proof binding.

#### BL-055

| Item field | Definition |
| --- | --- |
| Title | Administrative order listing and details |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-010 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-042, NFR-008, NFR-047, DR-005, DR-011. Use cases: UC-021. |

**Dependencies and decisions:** Prerequisites: [BL-016](#bl-016), [BL-043](#bl-043).

**Acceptance criteria:** Authorized staff list/filter/detail restricted by role and field scope; no optional analytics
required for operational queue.

**Evidence required for acceptance:** Staff lists and filters for permitted roles, restricted fields, denied direct
order detail and empty states; no optional report dependency.

#### BL-056

| Item field | Definition |
| --- | --- |
| Title | Order state transitions and cancellation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-010 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-045, FR-046, FR-048, NFR-008, NFR-017, NFR-018, NFR-021, DR-011, DR-012. Use cases: UC-011, UC-022. Acceptance criteria: AC-014, AC-016. |

**Dependencies and decisions:** CR-001, CR-003. SA-TC-008, SA-TC-009. API gaps: EP-G11. Prerequisites:
[BL-045](#bl-045), [BL-029](#bl-029), [BL-055](#bl-055).

**Acceptance criteria:** Only valid transitions; normal pre-pack cancellation and manager-only packed exception
without handover/resolved booking/safe payment; preserve history and exact-once release, never reopen cancelled.

**Acceptance example:** Given a packed order, when cancellation is attempted by an unauthorized actor or after
handover, then reject it. An authorized manager exception requires resolved booking, no handover and safe payment
disposition.

**Evidence required for acceptance:** Invalid transitions, pre-pack cancellation and manager-only packed exception
tests including handover race and uncertain payment; audit and reservation/refund obligations.

### 3.4 Fulfillment, after-sales and finance

The following records define planned acceptance and evidence; execution status is maintained with the actual work.

#### BL-057

| Item field | Definition |
| --- | --- |
| Title | Order processing and packing |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-010 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-045, FR-048, NFR-008, NFR-017, DR-011, DR-012. Use cases: UC-022. Acceptance criteria: AC-016. |

**Dependencies and decisions:** CR-003. Prerequisites: [BL-056](#bl-056).

**Acceptance criteria:** Authorized confirmed orders process/pack under guards; packing not dispatch, no stock
consumption; reject invalid states and audit changes.

**Evidence required for acceptance:** Confirmed-to-processing-to-packed path, unauthorized/invalid state rejection;
verify stock unchanged before actual handover and audit entry.

#### BL-058

| Item field | Definition |
| --- | --- |
| Title | Mock and manual shipment booking |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-011 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-050, FR-051, NFR-008, NFR-019, NFR-020, DR-008, EIR-002, EIR-005. Use cases: UC-023. Acceptance criteria: AC-033. |

**Dependencies and decisions:** CR-003. Prerequisites: [BL-057](#bl-057).

**Acceptance criteria:** Eligible packed order booked through mock/manual adapter with durable operation ref; timeout
reconciled before retry, no untracked duplicate, no real dispatch.

**Evidence required for acceptance:** Mock/manual booking, duplicate operation and timeout/reconciliation; record
durable reference and verify no shipment or stock consumption merely from booking.

#### BL-059

| Item field | Definition |
| --- | --- |
| Title | Physical handover and inventory consumption |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-011 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-045, FR-048, FR-079, NFR-017, NFR-018, DR-004, DR-008, DR-011. Use cases: UC-022, UC-023. Acceptance criteria: AC-015. |

**Dependencies and decisions:** CR-003. SA-TC-008. Prerequisites: [BL-057](#bl-057), [BL-058](#bl-058),
[BL-029](#bl-029).

**Acceptance criteria:** Physical handover evidence drives Shipped and consumes on-hand/reserved once in same
transaction; booking alone does not; reject duplicate or invalid handover.

**Acceptance example:** Given a booked shipment not yet physically handed over, when booking status updates, then
inventory is not consumed. Verified handover consumes allocation exactly once.

**Evidence required for acceptance:** Recorded physical handover versus booking, retry and cancellation race; verify
once-only on-hand/reserved decrease and shipment/order history.

#### BL-060

| Item field | Definition |
| --- | --- |
| Title | Shipment tracking and delivery updates |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-011 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-052, FR-053, FR-054, NFR-014, NFR-019, NFR-020, DR-008, DR-011, DR-015, EIR-002. Use cases: UC-010, UC-023. Acceptance criteria: AC-016, AC-032. |

**Dependencies and decisions:** CR-008. SA-TC-011. API gaps: EP-G10. Prerequisites: [BL-059](#bl-059),
[BL-080](#bl-080).

**Acceptance criteria:** Authorized manual/verified simulated events update ordered history and own tracking; delivery
records recognition timestamp and notifies via worker; no inferred success from failure.

**Evidence required for acceptance:** Ordered and duplicate/out-of-order event replay, delivered recognition timestamp
and private tracking; verify delivery is not inferred from failed events or COD collection.

#### BL-061

| Item field | Definition |
| --- | --- |
| Title | Delivery failure, reattempt and RTO |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-011 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-045, FR-048, FR-054, NFR-008, NFR-017, NFR-019, NFR-020, DR-008, DR-011. Use cases: UC-022, UC-023. Acceptance criteria: AC-032. |

**Dependencies and decisions:** API gaps: EP-G11. Prerequisites: [BL-060](#bl-060).

**Acceptance criteria:** Delivery failure recorded without success; controlled reattempt/RTO and receipt/closure
guards; stock restoration only by approved sellable disposition; exact command authority unresolved.

**Evidence required for acceptance:** Delivery failure, authorized reattempt/RTO and guarded receipt/closure; verify
no premature sellable restock or fabricated delivery; unresolved grants block actions.

#### BL-062

| Item field | Definition |
| --- | --- |
| Title | COD collection and settlement reconciliation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-013 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-038, NFR-008, NFR-017, NFR-018, NFR-020, DR-006, DR-010, DR-012, DR-015, EIR-002, EIR-005. Use cases: UC-024. |

**Dependencies and decisions:** CR-008. API gaps: EP-G02. Prerequisites: [BL-045](#bl-045), [BL-060](#bl-060),
[BL-016](#bl-016).

**Acceptance criteria:** Record verified COD collection separately from courier settlement; reconcile amounts,
references, mismatches and evidence; no automatic paid-from-delivered assumption; collection grant/contract pending.

**Acceptance example:** Given delivered COD without verified collection, when order and settlement records are
displayed, then delivery does not imply paid; collection and settlement remain independent.

**Evidence required for acceptance:** Compare verified COD collection with settlement reference and amount, mismatch
and duplicate collection/settlement; delivery alone does not imply paid.

#### BL-063

| Item field | Definition |
| --- | --- |
| Title | Transactional notification workflows |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-006 |
| Requirement / scenario associations | FR-055, FR-064, NFR-018, NFR-019, NFR-020, NFR-047, DR-011, EIR-003, EIR-005. Use cases: UC-010, UC-012, UC-025. |

**Dependencies and decisions:** SA-TC-017. API gaps: EP-G17. Prerequisites: [BL-079](#bl-079), SPIKE-005.

**Acceptance criteria:** Durable transactional notifications for account/order/shipment/after-sales events, dedupe by
event/recipient/template and retry safely; delivery failure never rolls back business fact.

**Evidence required for acceptance:** Business transaction and outbox commit, duplicate notification event, provider
failure/restart; verify one logical notification and unchanged committed business fact.

#### BL-064

| Item field | Definition |
| --- | --- |
| Title | Return eligibility and item-level requests |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-056, FR-057, FR-058, NFR-008, NFR-017, NFR-047, DR-009. Use cases: UC-012. Acceptance criteria: AC-021, AC-022. |

**Dependencies and decisions:** CR-004. API gaps: EP-G12. Prerequisites: [BL-060](#bl-060), [BL-054](#bl-054).

**Acceptance criteria:** Own eligible item request with reason/qty, seven elapsed days and applicable exceptions;
unresolved quantities count toward eligibility, concurrent over-request denied.

**Acceptance example:** Given requested quantity exceeds the still-eligible purchased quantity after existing
requests, when submission is attempted, then reject it without overcommitting quantity; enforce the approved
elapsed-day eligibility and exception rules.

**Evidence required for acceptance:** Boundary at seven elapsed days, other-order request, overlapping pending
quantity and concurrent over-request; apply only approved exception route.

#### BL-065

| Item field | Definition |
| --- | --- |
| Title | Return evidence upload |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-058, NFR-008, NFR-009, NFR-047, DR-009, EIR-004, EIR-005. Use cases: UC-012. |

**Dependencies and decisions:** API gaps: EP-G03. Prerequisites: [BL-054](#bl-054), [BL-064](#bl-064), SPIKE-007.

**Acceptance criteria:** Private evidence upload and authorized retrieval scoped to order/request; reject invalid
file/other customer access; finalize attachment safely, no public product upload bypass.

**Evidence required for acceptance:** Invalid media/type/size, order-bound evidence finalize, other-user retrieval
denied and private object inaccessible publicly; SPIKE-007 evidence.

#### BL-066

| Item field | Definition |
| --- | --- |
| Title | Return review and approval |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-059, FR-064, NFR-008, NFR-028, NFR-047, DR-009, DR-012. Use cases: UC-012, UC-025. Acceptance criteria: AC-021, AC-022. |

**Dependencies and decisions:** CR-004. API gaps: EP-G12. Prerequisites: [BL-064](#bl-064), [BL-065](#bl-065),
[BL-016](#bl-016).

**Acceptance criteria:** Authorized review/approve/reject with reason, notify accurate status; conditional exchange
approval does not reserve stock; unresolved exception/reject authority resolved.

**Evidence required for acceptance:** Authorized review with recorded reason, rejected/exception review scope and
conditional exchange approval; confirm no allocation before successful inspection.

#### BL-067

| Item field | Definition |
| --- | --- |
| Title | Return receipt and merchandise inspection |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-060, NFR-008, NFR-017, DR-009, DR-012. Use cases: UC-026. Acceptance criteria: AC-023. |

**Dependencies and decisions:** CR-004. SA-TC-016. API gaps: EP-G12. Prerequisites: [BL-066](#bl-066).

**Acceptance criteria:** Record receipt and inspection result/reason, separate rejected/disputed resolution; no final
replacement before successful inspection; authority gaps gate affected actions.

**Evidence required for acceptance:** Return receipt and inspection outcomes including disputed/non-sellable case;
verify audit and no premature allocation; unresolved authority remains denied.

#### BL-068

| Item field | Definition |
| --- | --- |
| Title | Sellable restocking and non-sellable disposition |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-061, FR-080, NFR-017, NFR-018, DR-004, DR-009, DR-015. Use cases: UC-019, UC-020, UC-026. Acceptance criteria: AC-023. |

**Dependencies and decisions:** CR-004, CR-008. SA-TC-016. Prerequisites: [BL-067](#bl-067), [BL-026](#bl-026).

**Acceptance criteria:** Only inspected sellable merchandise restores available stock once; non-sellable disposition
separate from refund; eligible COGS reversal only with restoration.

**Evidence required for acceptance:** Repeat sellable restock and non-sellable disposition; reconcile stock/movement
and original-cost reversal only when sellable restoration occurs.

#### BL-069

| Item field | Definition |
| --- | --- |
| Title | Replacement variant allocation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-062, NFR-017, NFR-018, DR-004, DR-009, DR-010. Use cases: UC-026. Acceptance criteria: AC-024. |

**Dependencies and decisions:** CR-004. API gaps: EP-G12. Prerequisites: [BL-067](#bl-067), [BL-028](#bl-028).

**Acceptance criteria:** Successful inspection precedes same-product equal-value replacement reservation; no available
stock means eligible alternative/refund, not confirmation; retain allocation until guarded dispatch/cancel.

**Acceptance example:** Given return review approval but no successful inspection, when replacement allocation is
attempted, then no reservation occurs. After successful inspection, allocate only eligible equal-value same-product
stock or follow the approved alternative/refund path.

**Evidence required for acceptance:** Eligible same-product equal-value replacement after successful inspection, no
stock and concurrent allocation race; verify no pre-inspection allocation or unsupported alternative.

#### BL-070

| Item field | Definition |
| --- | --- |
| Title | Exchange fulfillment |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-012 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-062, FR-064, NFR-017, NFR-018, NFR-019, DR-004, DR-008, DR-009. Use cases: UC-012, UC-025, UC-026. Acceptance criteria: AC-015, AC-024. |

**Dependencies and decisions:** CR-004. API gaps: EP-G12. Prerequisites: [BL-069](#bl-069), [BL-058](#bl-058),
[BL-059](#bl-059).

**Acceptance criteria:** Separate replacement shipment/hand-over consumes allocation exactly once; customer progress
correct; no new order revenue; resolve dispatch scope.

**Evidence required for acceptance:** Separate exchange shipment and handover replay, cancellation/recovery and
customer status; compare replacement allocation and no duplicate order revenue.

#### BL-071

| Item field | Definition |
| --- | --- |
| Title | Refund obligations and amount allocation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-013 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-039, FR-063, NFR-017, NFR-018, DR-007, DR-009, DR-010, DR-015. Use cases: UC-027. Acceptance criteria: AC-025. |

**Dependencies and decisions:** CR-001, CR-005, CR-008. SA-TC-012. API gaps: EP-G13. Prerequisites: [BL-047](#bl-047),
[BL-062](#bl-062), [BL-066](#bl-066).

**Acceptance criteria:** Create auditable item-linked obligations where applicable, and separate verified late/excess
payment obligations using original net purchase values, exact BDT and cap against verified funds less
succeeded/committed; per-unit residual policy unresolved; safe obligations also support earlier payment/cancel
exceptions.

**Evidence required for acceptance:** Original purchase amount and discount allocation with previous
successful/pending refunds, late/excess verified money and shipping separation; unresolved residual rules block
affected amounts.

#### BL-072

| Item field | Definition |
| --- | --- |
| Title | Concurrency-safe refund approval |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-013 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-039, FR-063, NFR-008, NFR-017, NFR-018, NFR-028, DR-007, DR-012. Use cases: UC-027. Acceptance criteria: AC-020, AC-025. |

**Dependencies and decisions:** CR-005. SA-TC-013. API gaps: EP-G13. Prerequisites: [BL-071](#bl-071),
[BL-016](#bl-016).

**Acceptance criteria:** Authorized finance approval uses locked balance/committed pending cap; concurrent approvals
cannot exceed available; denied catalog action audited.

**Acceptance example:** Given two authorized refund approvals whose combined value exceeds the remaining verified
refundable balance, when both execute concurrently, then committed and succeeded refunds remain within the cap.

**Evidence required for acceptance:** Two simultaneous refund approvals above remaining cap, unauthorized role and
audit evidence; only permitted total committed, with no duplicate obligation.

#### BL-073

| Item field | Definition |
| --- | --- |
| Title | Refund execution and reconciliation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-013 |
| Full-acceptance milestone | MS-007 |
| Requirement / scenario associations | FR-039, FR-063, NFR-017, NFR-018, NFR-019, NFR-020, DR-007, DR-010, DR-015, EIR-001, EIR-005. Use cases: UC-027. Acceptance criteria: AC-026. |

**Dependencies and decisions:** CR-001, CR-005, CR-008. API gaps: EP-G13. Prerequisites: [BL-072](#bl-072),
[BL-079](#bl-079).

**Acceptance criteria:** Execute/reconcile with stable operation reference; timeout remains unresolved and no blind
retry; failure retains obligation, verified success updates financial facts once.

**Acceptance example:** Given a refund attempt with unknown provider result, when recovery runs, then reconcile the
stable operation reference before any safe retry; do not discard the obligation.

**Evidence required for acceptance:** Verified refund success, timeout/unknown, failure and duplicate provider
confirmation; compare obligation, committed amount and financial history; no blind retry.

### 3.5 Administration, quality and delivery

The following records define planned acceptance and evidence; execution status is maintained with the actual work.

#### BL-074

| Item field | Definition |
| --- | --- |
| Title | Role-scoped administration shell |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-014 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | FR-085, NFR-008, NFR-023, NFR-025, NFR-027, NFR-047. Use cases: UC-016, UC-031. Acceptance criteria: AC-020, AC-030. |

**Dependencies and decisions:** CR-007. Prerequisites: [BL-009](#bl-009), [BL-015](#bl-015), [BL-016](#bl-016).

**Acceptance criteria:** Role-scoped navigation, queues and safe direct URL behavior; server authority mandatory, no
unrestricted dashboard or optional analytics dependency.

**Evidence required for acceptance:** Role-specific navigation/queues and direct route/API access, denied roles and
partial failure; no need for optional analytics.

#### BL-075

| Item field | Definition |
| --- | --- |
| Title | Authorized customer management |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-014 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | FR-086, NFR-008, NFR-047, DR-001. Use cases: UC-028. |

**Dependencies and decisions:** Prerequisites: [BL-016](#bl-016), [BL-074](#bl-074).

**Acceptance criteria:** Authorized scoped customer search/read with least disclosure; support notes deferred; no
unrestricted finance customer search.

**Evidence required for acceptance:** Authorized scoped search/read and denied broad access; inspect least-disclosure
projection, no implicit finance search or support-note scope.

#### BL-076

| Item field | Definition |
| --- | --- |
| Title | Business settings and delivery configuration |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-014 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | FR-049, FR-089, NFR-008, NFR-009, NFR-028, NFR-029, NFR-032, DR-012. Use cases: UC-023, UC-031. |

**Dependencies and decisions:** API gaps: EP-G06. Prerequisites: [BL-016](#bl-016), [BL-074](#bl-074).

**Acceptance criteria:** Separate business/security settings authority and validated delivery zone/charge updates; no
arbitrary key writes; minimal delivery config needed earlier for quote.

**Evidence required for acceptance:** Business/security settings role separation, invalid delivery charge and
forbidden arbitrary key; verify quote uses authorized effective configuration.

#### BL-077

| Item field | Definition |
| --- | --- |
| Title | Public policies and policy management |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-015 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | FR-094, NFR-008, NFR-023, NFR-024, NFR-049, DR-011, DR-012. Use cases: UC-015, UC-029. |

**Dependencies and decisions:** API gaps: EP-G01. Prerequisites: [BL-016](#bl-016), [BL-074](#bl-074).

**Acceptance criteria:** Publish mandatory delivery/return/privacy/contact/terms pages and authorized policy version
management independent of optional CMS; preserve terms acceptance reference; publish decomposition pending.

**Evidence required for acceptance:** All mandatory public policy pages, authorized version update/publish when
approved, prior accepted terms preserved, independent of optional CMS.

#### BL-078

| Item field | Definition |
| --- | --- |
| Title | Operational audit trail and authorized search |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | FR-088, FR-099, NFR-008, NFR-013, NFR-040, NFR-047, DR-011, DR-012, DR-013. Use cases: UC-032. Acceptance criteria: AC-020, AC-029, AC-034. |

**Dependencies and decisions:** CR-007. Prerequisites: [BL-016](#bl-016), [BL-074](#bl-074).

**Acceptance criteria:** Critical administrative/financial actions preserve actor/resource/time/reason and scoped
searchable history; no edit/delete or sensitive logging; audit writing accompanies earlier features.

**Evidence required for acceptance:** Mutating command and denied critical action audit, restricted search and
attempted modify/delete; compare actor/resource/reason/time and sensitive-field redaction.

#### BL-079

| Item field | Definition |
| --- | --- |
| Title | Transactional outbox and durable background jobs |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | NFR-017, NFR-018, NFR-019, NFR-020, DR-011, EIR-005. |

**Dependencies and decisions:** SA-TC-017. API gaps: EP-G17. Prerequisites: [BL-004](#bl-004), [BL-007](#bl-007),
SPIKE-005.

**Acceptance criteria:** Transactional outbox/DB jobs survive worker restart, retry and dedupe; atomic state/event
commit, uncertain external outcome reconciled; lease/retry settings validated, not invented.

**Acceptance example:** Given committed state plus outbox event and an interrupted worker, when it restarts, then
recover durable work and deduplicate effects without repeating an uncertain external action.

**Evidence required for acceptance:** Process termination after transactional commit and during worker execution;
restart/retry/lease and dedupe evidence, state reconciliation before external retry.

#### BL-080

| Item field | Definition |
| --- | --- |
| Title | Integration inbox and event deduplication |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-005 |
| Requirement / scenario associations | FR-035, NFR-014, NFR-018, NFR-019, NFR-020, DR-006, DR-011, EIR-005. Use cases: UC-008, UC-024. |

**Dependencies and decisions:** CR-001. SA-TC-005, SA-TC-011. Prerequisites: [BL-004](#bl-004), [BL-007](#bl-007).

**Acceptance criteria:** Verified integration inbox deduplicates provider+event/transaction identity; distinct
legitimate payment retained, invalid event cannot mutate state.

**Evidence required for acceptance:** Valid duplicate and invalid/unverified inbox events, distinct real simulated
transaction references and out-of-order processing; verify effects and exception history.

#### BL-081

| Item field | Definition |
| --- | --- |
| Title | Data retention and demo privacy controls |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | NFR-046, NFR-047, NFR-048, DR-013, DR-014. |

**Dependencies and decisions:** Prerequisites: [BL-008](#bl-008), [BL-016](#bl-016).

**Acceptance criteria:** Synthetic fixtures only; documented retention/deletion/anonymization preserving transactional
history; no unapproved statutory policy or personal records.

**Evidence required for acceptance:** Inspect seed/demo fixtures for synthetic data only,
retention/deletion/anonymization workflow and preserved financial/audit facts; document unresolved retention
decisions.

#### BL-082

| Item field | Definition |
| --- | --- |
| Title | SEO metadata, sitemap and private-page protection |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-008 |
| Requirement / scenario associations | NFR-049, NFR-050. |

**Dependencies and decisions:** Prerequisites: [BL-030](#bl-030), [BL-032](#bl-032), [BL-035](#bl-035),
[BL-074](#bl-074).

**Acceptance criteria:** Public canonical metadata and sitemap contain published catalog only; private pages noindex
and authenticated; noindex not security boundary.

**Evidence required for acceptance:** Sitemap and canonical metadata contain only published routes; verify private
pages enforce authentication in addition to noindex; check missing/unpublished routes.

#### BL-083

| Item field | Definition |
| --- | --- |
| Title | Security verification and threat mitigation |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-018 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-006, NFR-007, NFR-008, NFR-009, NFR-010, NFR-011, NFR-012, NFR-013, NFR-014, NFR-015, NFR-016, NFR-047, EIR-006. Acceptance criteria: AC-018, AC-019, AC-020, AC-034. |

**Dependencies and decisions:** CR-007. Prerequisites: [BL-016](#bl-016), [BL-017](#bl-017), [BL-054](#bl-054),
[BL-065](#bl-065), [BL-078](#bl-078).

**Acceptance criteria:** Verify SEC controls, threat cases, authorization negative paths, scans and no unresolved
critical/high exploitable finding; HTTPS, MFA and live-mode isolation before public exposure.

**Evidence required for acceptance:** SEC control/threat evidence, authorization regression, dependency and
vulnerability scans, no known unresolved critical/high exploitable finding at public release.

#### BL-084

| Item field | Definition |
| --- | --- |
| Title | Responsive and accessibility verification |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-018 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-029, NFR-030, NFR-031, NFR-032, NFR-033. Acceptance criteria: AC-030. |

**Dependencies and decisions:** Prerequisites: [BL-009](#bl-009), [BL-030](#bl-030), [BL-074](#bl-074).

**Acceptance criteria:** Verify 320–1920 px, keyboard/focus, screen reader, field errors/loading/empty/error,
BDT/Dhaka/Bengali and release-time supported browser matrix; do not claim WCAG conformance untested.

**Evidence required for acceptance:** Viewport/browser matrix and keyboard/focus/screen reader/error/empty checks;
record accessibility violations and retest, not an unverified conformance claim.

#### BL-085

| Item field | Definition |
| --- | --- |
| Title | Unit, integration and E2E test suites |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-018 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-017, NFR-018, NFR-019, NFR-020, NFR-034, NFR-035, NFR-036, NFR-037. Acceptance criteria: AC-001, AC-003, AC-007, AC-015, AC-020, AC-025, AC-026. |

**Dependencies and decisions:** Prerequisites: [BL-006](#bl-006).

**Acceptance criteria:** Run rule/branch, real DB/API integration and E2E suites throughout increments; identified
business logic at least 80% statement coverage plus critical scenario tests; final regression not first testing.

**Evidence required for acceptance:** CI unit, PostgreSQL integration, API and Playwright E2E outputs for applicable
critical rules and workflows; measure identified business logic coverage and investigate failures.

#### BL-086

| Item field | Definition |
| --- | --- |
| Title | Load and performance testing |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-018 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-001, NFR-002, NFR-003, NFR-004, NFR-005. |

**Dependencies and decisions:** Prerequisites: [BL-085](#bl-085).

**Acceptance criteria:** Defined synthetic load profile and mobile test conditions; LCP ≤2.5s, catalog p95 ≤500ms,
internal checkout p95 ≤1s excluding provider, 100 concurrent and unexpected error rate <1% under the defined workload;
measured evidence required.

**Evidence required for acceptance:** Document synthetic workload, environment, provider exclusions and measurement
settings; retain p95, LCP, concurrency and unexpected-error reports against SRS.

#### BL-087

| Item field | Definition |
| --- | --- |
| Title | Logging, monitoring and health checks |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-017 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-013, NFR-022, NFR-040, NFR-041, DR-011. |

**Dependencies and decisions:** Prerequisites: [BL-007](#bl-007), [BL-008](#bl-008).

**Acceptance criteria:** Structured redacted correlation logs, safe health/monitoring and authorized error views;
configure uptime tracking for 99.5% monthly target, not a measured result.

**Evidence required for acceptance:** Exercise correlation/redaction, safe health checks and authorized error
visibility; collect uptime measurement plan and real evidence when available.

#### BL-088

| Item field | Definition |
| --- | --- |
| Title | Backup and restoration exercise |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-019 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-042, NFR-043, NFR-044, NFR-045, DR-013, DR-014. Acceptance criteria: AC-031. |

**Dependencies and decisions:** Prerequisites: [BL-004](#bl-004), [BL-005](#bl-005), [BL-087](#bl-087).

**Acceptance criteria:** Daily encrypted off-host backups and media recovery; restore clean environment with
integrity/reconciliation, measure RPO ≤24h/RTO ≤4h; exact storage/retention feasibility pending.

**Acceptance example:** Given an encrypted off-host backup, when restoration is exercised in isolation, then
demonstrate integrity and measure actual recovery against RPO/RTO targets; missing evidence is not a pass.

**Evidence required for acceptance:** Restore encrypted off-host DB/media backup in isolated environment, reconcile
history/stock/financial data and measure RPO/RTO against targets.

#### BL-089

| Item field | Definition |
| --- | --- |
| Title | Staging and portfolio deployment |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-019 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-006, NFR-012, NFR-022, NFR-038, NFR-046, EIR-006. |

**Dependencies and decisions:** Prerequisites: [BL-083](#bl-083), [BL-084](#bl-084), [BL-085](#bl-085),
[BL-086](#bl-086), [BL-087](#bl-087), [BL-088](#bl-088), SPIKE-008.

**Acceptance criteria:** Controlled staging/demo deployment with all applicable mandatory gates and
smoke/rollback/recovery; synthetic data and no real transactions; hosting/budget open.

**Evidence required for acceptance:** Staging/demo health, smoke, migration/rollback/recovery evidence and release
checklist; verify synthetic data, no live payments/courier and required gates.

#### BL-090

| Item field | Definition |
| --- | --- |
| Title | Release documentation and evidence |
| Priority / release | Must / v1.0 mandatory project delivery |
| Primary epic | EP-020 |
| Full-acceptance milestone | MS-009 |
| Requirement / scenario associations | NFR-034, NFR-038, NFR-039. |

**Dependencies and decisions:** Prerequisites: [BL-006](#bl-006).

**Acceptance criteria:** Versioned setup, architecture/API/operations notes, release checklist, traceability and
reproducible test evidence complete before affected release; maintain incrementally.

**Evidence required for acceptance:** Reproduce setup from clean environment using versioned docs; verify links,
release checklist, operations/recovery notes and trace/evidence references.

#### BL-091

| Item field | Definition |
| --- | --- |
| Title | Portfolio case study and demonstration |
| Priority / release | Must / project closeout after v1.0 demo (MS-010) |
| Primary epic | EP-020 |
| Full-acceptance milestone | MS-010 |
| Requirement / scenario associations | NFR-039, NFR-046, DR-014. |

**Dependencies and decisions:** Prerequisites: [BL-090](#bl-090), [BL-089](#bl-089).

**Acceptance criteria:** Publish truthful case study/demo and verified milestones with reproducible evidence,
limitations and retrospective; no implication of live business operations.

**Evidence required for acceptance:** Review portfolio claims against actual PR/demo/test/milestone evidence; label
limitations and simulation, retain retrospective and reproducibility.

### 3.6 Deferred enhancements

The following records define planned acceptance and evidence; execution status is maintained with the actual work.

#### BL-092

| Item field | Definition |
| --- | --- |
| Title | Saved customer addresses |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-003 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-006, NFR-008, NFR-026, NFR-032, NFR-047, DR-001. Use cases: UC-003. |
| Functional scope | FR-006 |

**Dependencies and decisions:** Prerequisites: [BL-014](#bl-014).

**Acceptance criteria:** Own saved address CRUD validates format/ownership; existing order snapshots unchanged;
one-off checkout independent.

**Evidence required for acceptance:** Saved-address ownership and validation tests, existing order snapshot unchanged;
disable feature and verify one-off checkout still works.

#### BL-093

| Item field | Definition |
| --- | --- |
| Title | Low-stock alerts |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-005 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-081, NFR-027, DR-004. Use cases: UC-020. |
| Functional scope | FR-081 |

**Dependencies and decisions:** Prerequisites: [BL-026](#bl-026).

**Acceptance criteria:** Configurable threshold identifies low-stock SKU correctly; optional alert behavior and scope
verified without changing mandatory balances.

**Evidence required for acceptance:** Threshold boundary and stock balance unaffected, scoped read and optional alert
behavior; verify mandatory inventory works with feature disabled.

#### BL-094

| Item field | Definition |
| --- | --- |
| Title | Customer support notes |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-014 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-087, NFR-008, NFR-047, DR-012. Use cases: UC-028. |
| Functional scope | FR-087 |

**Dependencies and decisions:** API gaps: EP-G15. Prerequisites: [BL-075](#bl-075).

**Acceptance criteria:** Scoped support note recording/read authorized and audited, no public leak; not required for
mandatory return reasons.

**Evidence required for acceptance:** Authorized scoped notes and unauthorized access tests, audit and no public leak;
mandatory review reasons work without notes.

#### BL-095

| Item field | Definition |
| --- | --- |
| Title | Coupons and eligibility rules |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-015 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-026, FR-090, FR-091, NFR-008, NFR-017, NFR-018, NFR-029, DR-010, DR-015. Use cases: UC-007, UC-029. Acceptance criteria: AC-027, AC-028. |
| Functional scope | FR-026, FR-090, FR-091 |

**Dependencies and decisions:** CR-005. SA-TC-012. Prerequisites: [BL-041](#bl-041), [BL-043](#bl-043),
[BL-016](#bl-016).

**Acceptance criteria:** Authorized coupon lifecycle and one eligible coupon/order, validate usage/date, exact
half-up/largest remainder; no negative merchandise and preserve purchase allocation.

**Acceptance example:** Given eligible coupon discount allocated across items, when order totals and later refundable
amounts are computed, then preserve the approved exact minor-unit and largest-remainder allocation and original
purchase values.

**Evidence required for acceptance:** Eligible/ineligible, expired/usage limit and concurrent coupon redemption;
reconcile exact allocation and preserved snapshots; disable coupons and verify zero-discount quote.

#### BL-096

| Item field | Definition |
| --- | --- |
| Title | Promotional campaigns |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-015 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-092, NFR-008, NFR-023, DR-003, DR-012. Use cases: UC-029. |
| Functional scope | FR-092 |

**Dependencies and decisions:** Prerequisites: [BL-019](#bl-019), [BL-016](#bl-016).

**Acceptance criteria:** Authorized campaigns/featured collections with validity; published eligible catalog only and
distinct from mandatory collection management.

**Evidence required for acceptance:** Campaign validity, publication and eligible collections; scoped administration
and disabled-feature storefront unaffected.

#### BL-097

| Item field | Definition |
| --- | --- |
| Title | Dynamic homepage merchandising |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-015 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-093, NFR-008, NFR-023, NFR-024, DR-003, DR-012. Use cases: UC-029. |
| Functional scope | FR-093 |

**Dependencies and decisions:** API gaps: EP-G19. Prerequisites: [BL-031](#bl-031), [BL-016](#bl-016).

**Acceptance criteria:** Authorized dynamic banners/featured products; accessible imagery/links and only eligible
publication; mandatory homepage remains functional disabled.

**Evidence required for acceptance:** Banner content validity, accessible links/imagery, authorization and safe
eligible projection; base homepage works with feature disabled.

#### BL-098

| Item field | Definition |
| --- | --- |
| Title | Sales, inventory and financial dashboards |
| Priority / release | Should / v1.1 — deferred enhancement |
| Primary epic | EP-016 |
| Full-acceptance milestone | v1.1 (deferred) |
| Requirement / scenario associations | FR-095, FR-096, FR-097, NFR-008, NFR-029, NFR-030, NFR-047, DR-010, DR-015. Use cases: UC-030. |
| Functional scope | FR-095–FR-097 |

**Dependencies and decisions:** CR-008. API gaps: EP-G18. Prerequisites: [BL-043](#bl-043), [BL-060](#bl-060),
[BL-062](#bl-062), [BL-068](#bl-068), [BL-073](#bl-073).

**Acceptance criteria:** CR-008 event-based gross merchandise sales on delivery; net discounts/return adjustments,
collection/settlement separate, original cost/eligible reversal; Dhaka start inclusive/end exclusive and role-scoped
reports.

**Acceptance example:** Given delivery in one reporting interval and return in a later interval, when reports are
generated, then recognize original delivery and later adjustment separately, not rewrite the earlier period.

**Evidence required for acceptance:** Reconcile delivered recognition, return adjustments, original COGS and
collection/settlement against source records; test Dhaka interval boundary and scoped reports.

#### BL-099

| Item field | Definition |
| --- | --- |
| Title | Wishlist |
| Priority / release | Could / v1.2 — deferred enhancement |
| Primary epic | EP-007 |
| Full-acceptance milestone | v1.2 (deferred) |
| Requirement / scenario associations | FR-016, NFR-008, NFR-047, DR-001. Use cases: UC-013. |
| Functional scope | FR-016 |

**Dependencies and decisions:** API gaps: EP-G14. Prerequisites: [BL-012](#bl-012), [BL-035](#bl-035).

**Acceptance criteria:** Authenticated own wishlist add/remove without reservation; no unpublished product exposure,
exact endpoint deferred.

**Evidence required for acceptance:** Own authenticated add/remove and forbidden other-account access; unpublished
items hidden and reservation unchanged; unresolved route not implemented by assumption.

#### BL-100

| Item field | Definition |
| --- | --- |
| Title | CSV report export |
| Priority / release | Could / v1.2 — deferred enhancement |
| Primary epic | EP-016 |
| Full-acceptance milestone | v1.2 (deferred) |
| Requirement / scenario associations | FR-098, NFR-008, NFR-047, DR-015. Use cases: UC-030. |
| Functional scope | FR-098 |

**Dependencies and decisions:** API gaps: EP-G18. Prerequisites: [BL-098](#bl-098).

**Acceptance criteria:** Authorized scoped CSV export respects report filters and privacy; candidate export grants and
sanitization resolved; depends on enabled reporting.

**Evidence required for acceptance:** Filter/export totals match authorized report; deny candidate permission until
approved, verify CSV formula-injection handling and privacy before feature enablement.

#### BL-101

| Item field | Definition |
| --- | --- |
| Title | Verified product reviews |
| Priority / release | Could / v1.2 — deferred enhancement |
| Primary epic | EP-006 |
| Full-acceptance milestone | v1.2 (deferred) |
| Requirement / scenario associations | FR-100, NFR-008, NFR-009, NFR-047, DR-005, DR-012. Use cases: UC-014. |
| Functional scope | FR-100 |

**Dependencies and decisions:** API gaps: EP-G16. Prerequisites: [BL-053](#bl-053), [BL-060](#bl-060),
[BL-016](#bl-016).

**Acceptance criteria:** Verified purchase review submission and separately authorized moderation; public projection
safe, no fabricated reviews, endpoint/grant decisions resolved.

**Evidence required for acceptance:** Verified eligible purchase and non-purchaser rejection, authorized moderation
and public projection; disabled-feature flow unaffected, candidate route/grants unresolved.

## 4. Dependency and Release Reconciliation

### 4.1 Early slices and later acceptance

| Early requirement | Later item / acceptance | Proposed sequencing rule |
| --- | --- | --- |
| Minimal private auth and RBAC | [BL-015](#bl-015)–017, [BL-074](#bl-074) | I03 private staff path only; authorize every command from first use, full role lifecycle and privileged MFA before public exposure; no bypass. |
| Initial catalog draft/variant/publication/receipt | [BL-018](#bl-018)–028 | I03 narrow slices can precede complete media/collections/editor; valid minimum product publication required; finalize all mandatory fields before full [BL-024](#bl-024) acceptance. |
| Public homepage/list/detail/variant, guest cart | [BL-030](#bl-030)–039 | I04 narrow guest slice; account cart/merge follows identity; no reservation at cart. |
| Delivery rules, accepted terms | [BL-040](#bl-040), [BL-076](#bl-076)–077 | Implement initial serviceable zone/charge and versioned mandatory policy/terms before checkout; later complete admin UI does not block safe narrow setup. |
| Guest order proof | [BL-042](#bl-042)–044, [BL-052](#bl-052)/054 | Create authoritative order and safe verified proof together as needed; unresolved post-checkout proof design gates access, not relaxed order authorization. Receipt can use verified access only. |
| Quote/order placement UI | [BL-041](#bl-041)–044 | Agree quote/request contracts first; checkout UI/form can develop alongside domain commands; integrated acceptance requires atomic placement and idempotency. |
| Reservation release and consume | [BL-029](#bl-029)/051/056/059 | Release path necessary for COD expiry/cancel early; consumption only on handover later. [BL-028](#bl-028) reservation before checkout; no terminal release on unknown provider outcome. |
| COD demo | [BL-045](#bl-045)/051/056 | Thin demonstration is private, not full MVP. If expiry or other guard not complete, do not expose as a live-capable workflow; document limited test scope, complete rules before feature acceptance. |
| Jobs/inbox/notifications | [BL-079](#bl-079)/080/063 | Establish durable minimal job/verification infrastructure before identity delivery and expiry/payment dependent work; extend events gradually. No direct public notification-send endpoint. |
| Audit & logging | [BL-078](#bl-078)/087 | Critical mutations and auth denials log appropriately from first implementation; complete scoped search/monitoring later. |
| Payment/refund obligations | [BL-047](#bl-047)/49/50/56, [BL-071](#bl-071)–073 | Durable financial exceptions and safe cancellation obligations during commerce; full refund workflow later. [BL-071](#bl-071) related payment/COD source depending on transaction type, not both required for every refund. No unresolved financial handling in release. |
| Private evidence | [BL-064](#bl-064)/065 | Request/evidence intent and safe attachment contract designed jointly; no public storage. Complete submission acceptance only when evidence path applicable. |
| Financial fact persistence | [BL-025](#bl-025)/043/060/062/068/071/073 | DR-015 cost snapshots, recognition events, collection/settlement and eligible COGS reversal captured now; dashboards only [BL-098](#bl-098) S. |
| UI, quality, documentation | [BL-009](#bl-009)/010/083–086/090 | Progressive high-fidelity design before affected DoR, verification with each increment, release-wide review later; do not postpone all testing/docs. |
| Deployment | [BL-005](#bl-005)/089, SPIKE-008 | Local Compose and deployment feasibility early, final staged demo only after all mandatory applicable gates. |

A reviewed prerequisite slice can enable early dependent work while the parent item remains partly complete. Share its
issue/evidence and charge effort once. Early reservation release does not imply dispatch consumption is accepted;
early durable event handling does not imply all workers or notification channels are complete. MS-002 is a private COD
integration slice, not v1.0. The public release still needs all applicable mandatory acceptance.

### 4.2 Milestone handoffs

Milestone effort and target weeks belong to Development Plan. The item-level acceptance associations do not allocate
hours to individual BLs; do not recompute workload totals by number of linked items. MS-001 (100h) covers first two
cycles and foundation; MS-002 (225h) is thin internal demo around week 13, drawing partial BLs from MS-003–005 and
core settings/policy/guard work. MS-003 complete identity/catalog/inventory; MS-004 complete shopping; MS-005
commerce; MS-006 fulfillment; MS-007 after-sales; MS-008 remaining admin; MS-009 QA/release; MS-010 portfolio
evidence. No invented MS-011. Internal v0.1–0.6 and v0.9 are labels, not mandatory published deadlines; v1.0 needs all
86 M FR and applicable NFR/DR/EIR, not 91 feature-only FR. S deferred v1.1, C deferred v1.2; CSV export depends on
optional reporting. A failed or unavailable sandbox experiment must be documented, not passed; approved mock mode
remains a possible simulation path. No live payments/courier or real customer records.

### 4.3 Mandatory and optional scope

The 91 Must items include delivery, design, security, tests, documents and portfolio presentation. The seven Should
and three Could items remain deferred. Do not make BL-092 (saved addresses) a checkout prerequisite; BL-093 low-stock
threshold S separate from stock invariant; BL-094 support notes S separate from required review reasons; BL-095 coupon
conditional separate from exact money and zero-discount quote; BL-096/097 optional merchandising separate from public
collections/homepage; BL-098 reporting UI S separate from mandatory audit/operational queues and DR-015; BL-100
optional export depends on enabled reports; BL-099 and BL-101 require own-session/verified purchase and approved
permissions. No new scope additions without approved change request.

### 4.4 Workstream handoffs

Use the 13 workstream dependency rows and sequencing constraints in
[Development Plan](development-plan.md#41-workstream-dependencies). Resolve slice/interface blockers and record the
actual issue link, owner and next action at refinement. The workstream plan remains authoritative; no computed
task-level critical path or start/finish dates are asserted. Maintain the BL dependency graph only as a planning aid.
In particular, design identity/guest verification and order placement jointly; bring minimal settings, policy, audit,
job and integration infrastructure forward as needed instead of blocking every thin slice on completion of the whole
later milestone.

## 5. Refinement and Estimation

### 5.1 Child-work refinement

Refine an accepted goal into small executable tasks with one observable outcome, applicable requirements/rules,
input/output and failure behavior, dependencies, owner, estimate and evidence. Identify the smallest dependency-ready
slice. Check current authorization and resolve exact API/schema decisions before affected implementation. Apply
Engineering Standards Definition of Ready and Definition of Done.

The Development Plan owns the 1,275-hour base, 255-hour reserve and 1,530-hour forecast. Eight technical spikes total
50 hours; first four iterations total 200 hours across 30 planned tasks; all are included in the base. Per-BL
estimates remain unassigned until refinement. Optional enhancement effort is additional scope. Shared tasks are linked
once and are not charged again under another epic, milestone or requirement.

### 5.2 Inventory task decomposition example

| Task | Development task | Estimated effort |
| --- | --- | --- |
| TASK-INV-001 | Finalize stock balance and reservation schema | 3h |
| TASK-INV-002 | Create database constraints and indexes | 2h |
| TASK-INV-003 | Implement atomic conditional stock update | 4h |
| TASK-INV-004 | Implement multi-SKU transaction orchestration | 5h |
| TASK-INV-005 | Integrate stock movement records | 3h |
| TASK-INV-006 | Implement stock-related domain errors | 2h |
| TASK-INV-007 | Write concurrent reservation integration tests | 5h |
| TASK-INV-008 | Verify rollback and idempotency behavior | 4h |
| TASK-INV-009 | Document contracts and implementation decisions | 2h |

These nine representative TASK-INV records total 30 hours within inventory work. They illustrate child-task refinement
and do not assign 30 hours to every related item.

### 5.3 Iteration and spike allocations

[Development Plan](development-plan.md#7-iteration-planning) owns the first four iteration task lists, capacity and
rolling-wave windows. Its [technical spike register](development-plan.md#42-technical-spikes) owns eight
experiments/timeboxes. Keep their acceptance evidence linked to affected BL items. I01 has ten task IDs; other initial
iteration tasks have descriptive names without fabricated IDs. Refine later cycles from actual outcomes.

## 6. Execution and Quality Gates

### 6.1 Work record fields

- Title `[BL-ID] Title` (child task retains parent reference; TASK-INV and I01 IDs where assigned).
- Objective / scope / explicit out of scope; type, primary EP, relevant FR/NFR/DR/EIR; use case and exact BR/INV
  references confirmed from authoritative docs; affected CR, AC and item acceptance scenarios.
- Dependencies: blocking issue or slice/interface, actual gate/evidence, unresolved decision and resolution owner;
  relevant API/DB/UX/permission references. Technical approach candidate until evidence and approval where required.
- Given/When/Then positive path plus meaningful negative, permission, state, idempotency/race or failure/recovery
  tests as applicable; DoR and DoD from ENG. Test IDs added by test planning/implementation, kept separate from
  requirement acceptance IDs.
- Estimate in hours only when refined, actual effort tracked once, iteration/milestone as assigned, release priority,
  status, PR and test evidence, N/A rationale. Parent closes only after all applicable child outcomes and acceptance.
  No duplicate work hours for shared tasks; cross-link instead.

### 6.2 Verification and release control

ENG owns 10 DoR, 15 DoD, 8 QG and severity criteria. For high-risk operations verify real database concurrency, server
authorization, rollback, deduplication, immutable financial/history and external uncertainty; for UI include
accessible keyboard/focus, loading/empty/error/recovery, responsive states and applicable UX verification. For spikes
record pass/fail/blocked, environment, reproducible output and decision disposition, not just elapsed timebox. For
docs verify facts, identifiers, content and index; for operations prove backup/restore/health and smoke; for release
require all applicable mandatory requirements and evidence. Use each item’s specific acceptance, meaningful failure
cases and selected Given/When/Then examples; complete the remaining executable scenarios at issue refinement. The
Traceability Matrix provides the full chain; actual test execution requires its own evidence. Formal CR to change
scope/priority/requirements; task decomposition and proposed sequencing can adapt without silently changing baseline.
Use approved PD-001–020 and PMP; no scope deletion.

### 6.3 Kickoff reconciliation

Use the
[Engineering Standards work-item template](../04-architecture/engineering-standards.md#71-review-work-item-and-evidence-templates).
The first development slice must have verified machine/tool prerequisites, approved foundational baseline and index,
selected and estimated work, named blocking decisions, objective acceptance checks, and a reviewable output. Reconcile
actual issue/board setup and configure status fields and WIP rules as needed. Every implementation issue is gated by
the applicable 10 DoR criteria before selection, 15 DoD criteria before closure and 8 QG checks at applicable
phase/release boundaries. A template status is not an actual work state; document approval does not establish accepted
implementation.

Reconcile current repository artifacts and retained acceptance evidence before choosing remaining work. A declared CI
workflow is not evidence of a passing run. Domain migrations, feature implementation, runtime security, browser
behavior and operational recovery require their actual verification.

## 7. Requirement and Verification Associations

### 7.1 Reverse requirement index

The following 171 rows reconcile item associations: 100 FRs, 50 NFRs, 15 DRs and six EIRs. FR priority is the SRS
priority; other rows apply to enabled scope. Use the Traceability Matrix and owning requirement for full behavior,
method and evidence. An item list in this index does not establish requirement satisfaction.

| Requirement ID | SRS priority (FR only) | Associated work items |
| --- | --- | --- |
| FR-001 | M | [BL-011](#bl-011) |
| FR-002 | M | [BL-012](#bl-012) |
| FR-003 | M | [BL-011](#bl-011) |
| FR-004 | M | [BL-013](#bl-013) |
| FR-005 | M | [BL-014](#bl-014) |
| FR-006 | S | [BL-092](#bl-092) |
| FR-007 | M | [BL-042](#bl-042) |
| FR-008 | M | [BL-013](#bl-013) |
| FR-009 | M | [BL-031](#bl-031) |
| FR-010 | M | [BL-032](#bl-032) |
| FR-011 | M | [BL-032](#bl-032) |
| FR-012 | M | [BL-033](#bl-033) |
| FR-013 | M | [BL-034](#bl-034) |
| FR-014 | M | [BL-034](#bl-034) |
| FR-015 | M | [BL-035](#bl-035), [BL-036](#bl-036) |
| FR-016 | C | [BL-099](#bl-099) |
| FR-017 | M | [BL-037](#bl-037), [BL-038](#bl-038) |
| FR-018 | M | [BL-037](#bl-037), [BL-038](#bl-038) |
| FR-019 | M | [BL-037](#bl-037) |
| FR-020 | M | [BL-037](#bl-037), [BL-038](#bl-038) |
| FR-021 | M | [BL-037](#bl-037), [BL-039](#bl-039) |
| FR-022 | M | [BL-038](#bl-038), [BL-039](#bl-039) |
| FR-023 | M | [BL-042](#bl-042) |
| FR-024 | M | [BL-040](#bl-040), [BL-042](#bl-042) |
| FR-025 | M | [BL-040](#bl-040) |
| FR-026 | S | [BL-095](#bl-095) |
| FR-027 | M | [BL-041](#bl-041) |
| FR-028 | M | [BL-028](#bl-028), [BL-043](#bl-043) |
| FR-029 | M | [BL-043](#bl-043), [BL-052](#bl-052) |
| FR-030 | M | [BL-044](#bl-044) |
| FR-031 | M | [BL-045](#bl-045) |
| FR-032 | M | [BL-046](#bl-046), [BL-048](#bl-048) |
| FR-033 | M | [BL-047](#bl-047), [BL-049](#bl-049) |
| FR-034 | M | [BL-047](#bl-047), [BL-049](#bl-049) |
| FR-035 | M | [BL-049](#bl-049), [BL-080](#bl-080) |
| FR-036 | M | [BL-049](#bl-049), [BL-050](#bl-050) |
| FR-037 | M | [BL-050](#bl-050) |
| FR-038 | M | [BL-062](#bl-062) |
| FR-039 | M | [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073) |
| FR-040 | M | [BL-053](#bl-053) |
| FR-041 | M | [BL-054](#bl-054) |
| FR-042 | M | [BL-055](#bl-055) |
| FR-043 | M | [BL-045](#bl-045), [BL-051](#bl-051) |
| FR-044 | M | [BL-047](#bl-047), [BL-049](#bl-049), [BL-050](#bl-050) |
| FR-045 | M | [BL-056](#bl-056), [BL-057](#bl-057), [BL-059](#bl-059), [BL-061](#bl-061) |
| FR-046 | M | [BL-056](#bl-056) |
| FR-047 | M | [BL-052](#bl-052) |
| FR-048 | M | [BL-056](#bl-056), [BL-057](#bl-057), [BL-059](#bl-059), [BL-061](#bl-061) |
| FR-049 | M | [BL-040](#bl-040), [BL-076](#bl-076) |
| FR-050 | M | [BL-058](#bl-058) |
| FR-051 | M | [BL-058](#bl-058) |
| FR-052 | M | [BL-060](#bl-060) |
| FR-053 | M | [BL-054](#bl-054), [BL-060](#bl-060) |
| FR-054 | M | [BL-060](#bl-060), [BL-061](#bl-061) |
| FR-055 | M | [BL-063](#bl-063) |
| FR-056 | M | [BL-064](#bl-064) |
| FR-057 | M | [BL-064](#bl-064) |
| FR-058 | M | [BL-064](#bl-064), [BL-065](#bl-065) |
| FR-059 | M | [BL-066](#bl-066) |
| FR-060 | M | [BL-067](#bl-067) |
| FR-061 | M | [BL-068](#bl-068) |
| FR-062 | M | [BL-069](#bl-069), [BL-070](#bl-070) |
| FR-063 | M | [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073) |
| FR-064 | M | [BL-063](#bl-063), [BL-066](#bl-066), [BL-070](#bl-070) |
| FR-065 | M | [BL-020](#bl-020) |
| FR-066 | M | [BL-018](#bl-018) |
| FR-067 | M | [BL-019](#bl-019) |
| FR-068 | M | [BL-021](#bl-021) |
| FR-069 | M | [BL-021](#bl-021) |
| FR-070 | M | [BL-023](#bl-023) |
| FR-071 | M | [BL-022](#bl-022), [BL-023](#bl-023) |
| FR-072 | M | [BL-024](#bl-024) |
| FR-073 | M | [BL-024](#bl-024) |
| FR-074 | M | [BL-025](#bl-025), [BL-026](#bl-026), [BL-028](#bl-028) |
| FR-075 | M | [BL-025](#bl-025) |
| FR-076 | M | [BL-027](#bl-027) |
| FR-077 | M | [BL-027](#bl-027), [BL-028](#bl-028) |
| FR-078 | M | [BL-029](#bl-029), [BL-050](#bl-050), [BL-051](#bl-051) |
| FR-079 | M | [BL-029](#bl-029), [BL-059](#bl-059) |
| FR-080 | M | [BL-025](#bl-025), [BL-026](#bl-026), [BL-027](#bl-027), [BL-029](#bl-029), [BL-068](#bl-068) |
| FR-081 | S | [BL-093](#bl-093) |
| FR-082 | M | [BL-015](#bl-015) |
| FR-083 | M | [BL-017](#bl-017) |
| FR-084 | M | [BL-017](#bl-017) |
| FR-085 | M | [BL-016](#bl-016), [BL-074](#bl-074) |
| FR-086 | M | [BL-075](#bl-075) |
| FR-087 | S | [BL-094](#bl-094) |
| FR-088 | M | [BL-078](#bl-078) |
| FR-089 | M | [BL-076](#bl-076) |
| FR-090 | S | [BL-095](#bl-095) |
| FR-091 | S | [BL-095](#bl-095) |
| FR-092 | S | [BL-096](#bl-096) |
| FR-093 | S | [BL-097](#bl-097) |
| FR-094 | M | [BL-077](#bl-077) |
| FR-095 | S | [BL-098](#bl-098) |
| FR-096 | S | [BL-098](#bl-098) |
| FR-097 | S | [BL-098](#bl-098) |
| FR-098 | C | [BL-100](#bl-100) |
| FR-099 | M | [BL-078](#bl-078) |
| FR-100 | C | [BL-101](#bl-101) |
| NFR-001 | Applicable scope | [BL-031](#bl-031), [BL-032](#bl-032), [BL-035](#bl-035), [BL-086](#bl-086) |
| NFR-002 | Applicable scope | [BL-032](#bl-032), [BL-033](#bl-033), [BL-034](#bl-034), [BL-086](#bl-086) |
| NFR-003 | Applicable scope | [BL-041](#bl-041), [BL-086](#bl-086) |
| NFR-004 | Applicable scope | [BL-033](#bl-033), [BL-086](#bl-086) |
| NFR-005 | Applicable scope | [BL-033](#bl-033), [BL-086](#bl-086) |
| NFR-006 | Applicable scope | [BL-083](#bl-083), [BL-089](#bl-089) |
| NFR-007 | Applicable scope | [BL-011](#bl-011), [BL-012](#bl-012), [BL-013](#bl-013), [BL-015](#bl-015), [BL-083](#bl-083) |
| NFR-008 | Applicable scope | [BL-012](#bl-012), [BL-014](#bl-014), [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017), [BL-018](#bl-018), [BL-019](#bl-019), [BL-020](#bl-020), [BL-021](#bl-021), [BL-022](#bl-022), [BL-024](#bl-024), [BL-026](#bl-026), [BL-037](#bl-037), [BL-045](#bl-045), [BL-052](#bl-052), [BL-053](#bl-053), [BL-054](#bl-054), [BL-055](#bl-055), [BL-056](#bl-056), [BL-057](#bl-057), [BL-058](#bl-058), [BL-061](#bl-061), [BL-062](#bl-062), [BL-064](#bl-064), [BL-065](#bl-065), [BL-066](#bl-066), [BL-067](#bl-067), [BL-072](#bl-072), [BL-074](#bl-074), [BL-075](#bl-075), [BL-076](#bl-076), [BL-077](#bl-077), [BL-078](#bl-078), [BL-083](#bl-083), [BL-092](#bl-092), [BL-094](#bl-094), [BL-095](#bl-095), [BL-096](#bl-096), [BL-097](#bl-097), [BL-098](#bl-098), [BL-099](#bl-099), [BL-100](#bl-100), [BL-101](#bl-101) |
| NFR-009 | Applicable scope | [BL-007](#bl-007), [BL-011](#bl-011), [BL-018](#bl-018), [BL-019](#bl-019), [BL-020](#bl-020), [BL-021](#bl-021), [BL-022](#bl-022), [BL-023](#bl-023), [BL-038](#bl-038), [BL-041](#bl-041), [BL-065](#bl-065), [BL-076](#bl-076), [BL-083](#bl-083), [BL-101](#bl-101) |
| NFR-010 | Applicable scope | [BL-011](#bl-011), [BL-012](#bl-012), [BL-013](#bl-013), [BL-015](#bl-015), [BL-054](#bl-054), [BL-083](#bl-083) |
| NFR-011 | Applicable scope | [BL-012](#bl-012), [BL-013](#bl-013), [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017), [BL-054](#bl-054), [BL-083](#bl-083) |
| NFR-012 | Applicable scope | [BL-008](#bl-008), [BL-083](#bl-083), [BL-089](#bl-089) |
| NFR-013 | Applicable scope | [BL-008](#bl-008), [BL-011](#bl-011), [BL-012](#bl-012), [BL-013](#bl-013), [BL-015](#bl-015), [BL-078](#bl-078), [BL-083](#bl-083), [BL-087](#bl-087) |
| NFR-014 | Applicable scope | [BL-047](#bl-047), [BL-049](#bl-049), [BL-060](#bl-060), [BL-080](#bl-080), [BL-083](#bl-083) |
| NFR-015 | Applicable scope | [BL-083](#bl-083) |
| NFR-016 | Applicable scope | [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017), [BL-083](#bl-083) |
| NFR-017 | Applicable scope | [BL-004](#bl-004), [BL-025](#bl-025), [BL-026](#bl-026), [BL-027](#bl-027), [BL-028](#bl-028), [BL-029](#bl-029), [BL-037](#bl-037), [BL-038](#bl-038), [BL-039](#bl-039), [BL-043](#bl-043), [BL-045](#bl-045), [BL-047](#bl-047), [BL-050](#bl-050), [BL-051](#bl-051), [BL-056](#bl-056), [BL-057](#bl-057), [BL-059](#bl-059), [BL-061](#bl-061), [BL-062](#bl-062), [BL-064](#bl-064), [BL-067](#bl-067), [BL-068](#bl-068), [BL-069](#bl-069), [BL-070](#bl-070), [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073), [BL-079](#bl-079), [BL-085](#bl-085), [BL-095](#bl-095) |
| NFR-018 | Applicable scope | [BL-025](#bl-025), [BL-027](#bl-027), [BL-028](#bl-028), [BL-029](#bl-029), [BL-039](#bl-039), [BL-043](#bl-043), [BL-044](#bl-044), [BL-045](#bl-045), [BL-049](#bl-049), [BL-050](#bl-050), [BL-051](#bl-051), [BL-056](#bl-056), [BL-059](#bl-059), [BL-062](#bl-062), [BL-063](#bl-063), [BL-068](#bl-068), [BL-069](#bl-069), [BL-070](#bl-070), [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073), [BL-079](#bl-079), [BL-080](#bl-080), [BL-085](#bl-085), [BL-095](#bl-095) |
| NFR-019 | Applicable scope | [BL-022](#bl-022), [BL-039](#bl-039), [BL-046](#bl-046), [BL-047](#bl-047), [BL-048](#bl-048), [BL-049](#bl-049), [BL-050](#bl-050), [BL-058](#bl-058), [BL-060](#bl-060), [BL-061](#bl-061), [BL-063](#bl-063), [BL-070](#bl-070), [BL-073](#bl-073), [BL-079](#bl-079), [BL-080](#bl-080), [BL-085](#bl-085) |
| NFR-020 | Applicable scope | [BL-022](#bl-022), [BL-046](#bl-046), [BL-047](#bl-047), [BL-048](#bl-048), [BL-049](#bl-049), [BL-050](#bl-050), [BL-051](#bl-051), [BL-058](#bl-058), [BL-060](#bl-060), [BL-061](#bl-061), [BL-062](#bl-062), [BL-063](#bl-063), [BL-073](#bl-073), [BL-079](#bl-079), [BL-080](#bl-080), [BL-085](#bl-085) |
| NFR-021 | Applicable scope | [BL-020](#bl-020), [BL-023](#bl-023), [BL-024](#bl-024), [BL-043](#bl-043), [BL-052](#bl-052), [BL-056](#bl-056) |
| NFR-022 | Applicable scope | [BL-087](#bl-087), [BL-089](#bl-089) |
| NFR-023 | Applicable scope | [BL-009](#bl-009), [BL-010](#bl-010), [BL-030](#bl-030), [BL-031](#bl-031), [BL-032](#bl-032), [BL-034](#bl-034), [BL-035](#bl-035), [BL-036](#bl-036), [BL-037](#bl-037), [BL-042](#bl-042), [BL-074](#bl-074), [BL-077](#bl-077), [BL-084](#bl-084), [BL-096](#bl-096), [BL-097](#bl-097) |
| NFR-024 | Applicable scope | [BL-009](#bl-009), [BL-010](#bl-010), [BL-030](#bl-030), [BL-031](#bl-031), [BL-035](#bl-035), [BL-036](#bl-036), [BL-042](#bl-042), [BL-077](#bl-077), [BL-084](#bl-084), [BL-097](#bl-097) |
| NFR-025 | Applicable scope | [BL-009](#bl-009), [BL-010](#bl-010), [BL-030](#bl-030), [BL-036](#bl-036), [BL-074](#bl-074), [BL-084](#bl-084) |
| NFR-026 | Applicable scope | [BL-007](#bl-007), [BL-009](#bl-009), [BL-010](#bl-010), [BL-014](#bl-014), [BL-038](#bl-038), [BL-040](#bl-040), [BL-042](#bl-042), [BL-084](#bl-084), [BL-092](#bl-092) |
| NFR-027 | Applicable scope | [BL-007](#bl-007), [BL-009](#bl-009), [BL-010](#bl-010), [BL-030](#bl-030), [BL-034](#bl-034), [BL-036](#bl-036), [BL-074](#bl-074), [BL-084](#bl-084), [BL-093](#bl-093) |
| NFR-028 | Applicable scope | [BL-009](#bl-009), [BL-010](#bl-010), [BL-066](#bl-066), [BL-072](#bl-072), [BL-076](#bl-076), [BL-084](#bl-084) |
| NFR-029 | Applicable scope | [BL-023](#bl-023), [BL-037](#bl-037), [BL-038](#bl-038), [BL-040](#bl-040), [BL-041](#bl-041), [BL-052](#bl-052), [BL-076](#bl-076), [BL-084](#bl-084), [BL-095](#bl-095), [BL-098](#bl-098) |
| NFR-030 | Applicable scope | [BL-084](#bl-084), [BL-098](#bl-098) |
| NFR-031 | Applicable scope | [BL-009](#bl-009), [BL-014](#bl-014), [BL-030](#bl-030), [BL-033](#bl-033), [BL-084](#bl-084) |
| NFR-032 | Applicable scope | [BL-014](#bl-014), [BL-040](#bl-040), [BL-042](#bl-042), [BL-076](#bl-076), [BL-084](#bl-084), [BL-092](#bl-092) |
| NFR-033 | Applicable scope | [BL-010](#bl-010), [BL-030](#bl-030), [BL-084](#bl-084) |
| NFR-034 | Applicable scope | [BL-001](#bl-001), [BL-002](#bl-002), [BL-003](#bl-003), [BL-004](#bl-004), [BL-006](#bl-006), [BL-007](#bl-007), [BL-085](#bl-085), [BL-090](#bl-090) |
| NFR-035 | Applicable scope | [BL-006](#bl-006), [BL-085](#bl-085) |
| NFR-036 | Applicable scope | [BL-006](#bl-006), [BL-085](#bl-085) |
| NFR-037 | Applicable scope | [BL-006](#bl-006), [BL-085](#bl-085) |
| NFR-038 | Applicable scope | [BL-006](#bl-006), [BL-089](#bl-089), [BL-090](#bl-090) |
| NFR-039 | Applicable scope | [BL-001](#bl-001), [BL-002](#bl-002), [BL-003](#bl-003), [BL-004](#bl-004), [BL-005](#bl-005), [BL-006](#bl-006), [BL-008](#bl-008), [BL-090](#bl-090), [BL-091](#bl-091) |
| NFR-040 | Applicable scope | [BL-078](#bl-078), [BL-087](#bl-087) |
| NFR-041 | Applicable scope | [BL-087](#bl-087) |
| NFR-042 | Applicable scope | [BL-088](#bl-088) |
| NFR-043 | Applicable scope | [BL-088](#bl-088) |
| NFR-044 | Applicable scope | [BL-088](#bl-088) |
| NFR-045 | Applicable scope | [BL-088](#bl-088) |
| NFR-046 | Applicable scope | [BL-081](#bl-081), [BL-089](#bl-089), [BL-091](#bl-091) |
| NFR-047 | Applicable scope | [BL-014](#bl-014), [BL-016](#bl-016), [BL-042](#bl-042), [BL-052](#bl-052), [BL-053](#bl-053), [BL-054](#bl-054), [BL-055](#bl-055), [BL-063](#bl-063), [BL-064](#bl-064), [BL-065](#bl-065), [BL-066](#bl-066), [BL-074](#bl-074), [BL-075](#bl-075), [BL-078](#bl-078), [BL-081](#bl-081), [BL-083](#bl-083), [BL-092](#bl-092), [BL-094](#bl-094), [BL-098](#bl-098), [BL-099](#bl-099), [BL-100](#bl-100), [BL-101](#bl-101) |
| NFR-048 | Applicable scope | [BL-081](#bl-081) |
| NFR-049 | Applicable scope | [BL-031](#bl-031), [BL-032](#bl-032), [BL-035](#bl-035), [BL-077](#bl-077), [BL-082](#bl-082) |
| NFR-050 | Applicable scope | [BL-082](#bl-082) |
| DR-001 | Applicable scope | [BL-004](#bl-004), [BL-011](#bl-011), [BL-012](#bl-012), [BL-014](#bl-014), [BL-015](#bl-015), [BL-017](#bl-017), [BL-020](#bl-020), [BL-021](#bl-021), [BL-043](#bl-043), [BL-044](#bl-044), [BL-075](#bl-075), [BL-092](#bl-092), [BL-099](#bl-099) |
| DR-002 | Applicable scope | [BL-021](#bl-021) |
| DR-003 | Applicable scope | [BL-018](#bl-018), [BL-019](#bl-019), [BL-020](#bl-020), [BL-021](#bl-021), [BL-022](#bl-022), [BL-023](#bl-023), [BL-024](#bl-024), [BL-032](#bl-032), [BL-033](#bl-033), [BL-035](#bl-035), [BL-096](#bl-096), [BL-097](#bl-097) |
| DR-004 | Applicable scope | [BL-025](#bl-025), [BL-026](#bl-026), [BL-027](#bl-027), [BL-028](#bl-028), [BL-029](#bl-029), [BL-039](#bl-039), [BL-051](#bl-051), [BL-059](#bl-059), [BL-068](#bl-068), [BL-069](#bl-069), [BL-070](#bl-070), [BL-093](#bl-093) |
| DR-005 | Applicable scope | [BL-043](#bl-043), [BL-052](#bl-052), [BL-053](#bl-053), [BL-055](#bl-055), [BL-101](#bl-101) |
| DR-006 | Applicable scope | [BL-045](#bl-045), [BL-046](#bl-046), [BL-047](#bl-047), [BL-049](#bl-049), [BL-050](#bl-050), [BL-062](#bl-062), [BL-080](#bl-080) |
| DR-007 | Applicable scope | [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073) |
| DR-008 | Applicable scope | [BL-058](#bl-058), [BL-059](#bl-059), [BL-060](#bl-060), [BL-061](#bl-061), [BL-070](#bl-070) |
| DR-009 | Applicable scope | [BL-064](#bl-064), [BL-065](#bl-065), [BL-066](#bl-066), [BL-067](#bl-067), [BL-068](#bl-068), [BL-069](#bl-069), [BL-070](#bl-070), [BL-071](#bl-071) |
| DR-010 | Applicable scope | [BL-023](#bl-023), [BL-025](#bl-025), [BL-038](#bl-038), [BL-040](#bl-040), [BL-041](#bl-041), [BL-043](#bl-043), [BL-047](#bl-047), [BL-062](#bl-062), [BL-069](#bl-069), [BL-071](#bl-071), [BL-073](#bl-073), [BL-095](#bl-095), [BL-098](#bl-098) |
| DR-011 | Applicable scope | [BL-004](#bl-004), [BL-025](#bl-025), [BL-026](#bl-026), [BL-029](#bl-029), [BL-045](#bl-045), [BL-051](#bl-051), [BL-055](#bl-055), [BL-056](#bl-056), [BL-057](#bl-057), [BL-059](#bl-059), [BL-060](#bl-060), [BL-061](#bl-061), [BL-063](#bl-063), [BL-077](#bl-077), [BL-078](#bl-078), [BL-079](#bl-079), [BL-080](#bl-080), [BL-087](#bl-087) |
| DR-012 | Applicable scope | [BL-016](#bl-016), [BL-017](#bl-017), [BL-027](#bl-027), [BL-056](#bl-056), [BL-057](#bl-057), [BL-062](#bl-062), [BL-066](#bl-066), [BL-067](#bl-067), [BL-072](#bl-072), [BL-076](#bl-076), [BL-077](#bl-077), [BL-078](#bl-078), [BL-094](#bl-094), [BL-096](#bl-096), [BL-097](#bl-097), [BL-101](#bl-101) |
| DR-013 | Applicable scope | [BL-024](#bl-024), [BL-078](#bl-078), [BL-081](#bl-081), [BL-088](#bl-088) |
| DR-014 | Applicable scope | [BL-081](#bl-081), [BL-088](#bl-088), [BL-091](#bl-091) |
| DR-015 | Applicable scope | [BL-025](#bl-025), [BL-043](#bl-043), [BL-060](#bl-060), [BL-062](#bl-062), [BL-068](#bl-068), [BL-071](#bl-071), [BL-073](#bl-073), [BL-095](#bl-095), [BL-098](#bl-098), [BL-100](#bl-100) |
| EIR-001 | Applicable scope | [BL-046](#bl-046), [BL-048](#bl-048), [BL-073](#bl-073) |
| EIR-002 | Applicable scope | [BL-058](#bl-058), [BL-060](#bl-060), [BL-062](#bl-062) |
| EIR-003 | Applicable scope | [BL-011](#bl-011), [BL-013](#bl-013), [BL-063](#bl-063) |
| EIR-004 | Applicable scope | [BL-022](#bl-022), [BL-065](#bl-065) |
| EIR-005 | Applicable scope | [BL-022](#bl-022), [BL-046](#bl-046), [BL-048](#bl-048), [BL-050](#bl-050), [BL-058](#bl-058), [BL-062](#bl-062), [BL-063](#bl-063), [BL-065](#bl-065), [BL-073](#bl-073), [BL-079](#bl-079), [BL-080](#bl-080) |
| EIR-006 | Applicable scope | [BL-008](#bl-008), [BL-046](#bl-046), [BL-048](#bl-048), [BL-083](#bl-083), [BL-089](#bl-089) |

### 7.2 SRS acceptance anchors

| Acceptance anchor | Associated work items |
| --- | --- |
| AC-001 | [BL-020](#bl-020), [BL-021](#bl-021), [BL-024](#bl-024), [BL-085](#bl-085) |
| AC-002 | [BL-036](#bl-036), [BL-037](#bl-037), [BL-038](#bl-038) |
| AC-003 | [BL-028](#bl-028), [BL-043](#bl-043), [BL-085](#bl-085) |
| AC-004 | [BL-038](#bl-038), [BL-041](#bl-041) |
| AC-005 | [BL-042](#bl-042) |
| AC-006 | [BL-040](#bl-040), [BL-041](#bl-041) |
| AC-007 | [BL-043](#bl-043), [BL-044](#bl-044), [BL-085](#bl-085) |
| AC-008 | [BL-045](#bl-045) |
| AC-009 | [BL-046](#bl-046), [BL-047](#bl-047) |
| AC-010 | [BL-049](#bl-049) |
| AC-011 | [BL-047](#bl-047), [BL-049](#bl-049) |
| AC-012 | [BL-029](#bl-029), [BL-050](#bl-050) |
| AC-013 | [BL-049](#bl-049), [BL-050](#bl-050) |
| AC-014 | [BL-029](#bl-029), [BL-051](#bl-051), [BL-056](#bl-056) |
| AC-015 | [BL-029](#bl-029), [BL-059](#bl-059), [BL-070](#bl-070), [BL-085](#bl-085) |
| AC-016 | [BL-056](#bl-056), [BL-057](#bl-057), [BL-060](#bl-060) |
| AC-017 | [BL-020](#bl-020), [BL-023](#bl-023), [BL-024](#bl-024), [BL-043](#bl-043), [BL-052](#bl-052) |
| AC-018 | [BL-016](#bl-016), [BL-053](#bl-053), [BL-083](#bl-083) |
| AC-019 | [BL-016](#bl-016), [BL-052](#bl-052), [BL-054](#bl-054), [BL-083](#bl-083) |
| AC-020 | [BL-016](#bl-016), [BL-072](#bl-072), [BL-074](#bl-074), [BL-078](#bl-078), [BL-083](#bl-083), [BL-085](#bl-085) |
| AC-021 | [BL-064](#bl-064), [BL-066](#bl-066) |
| AC-022 | [BL-064](#bl-064), [BL-066](#bl-066) |
| AC-023 | [BL-067](#bl-067), [BL-068](#bl-068) |
| AC-024 | [BL-069](#bl-069), [BL-070](#bl-070) |
| AC-025 | [BL-071](#bl-071), [BL-072](#bl-072), [BL-085](#bl-085) |
| AC-026 | [BL-073](#bl-073), [BL-085](#bl-085) |
| AC-027 | [BL-095](#bl-095) |
| AC-028 | [BL-095](#bl-095) |
| AC-029 | [BL-027](#bl-027), [BL-078](#bl-078) |
| AC-030 | [BL-009](#bl-009), [BL-010](#bl-010), [BL-030](#bl-030), [BL-042](#bl-042), [BL-074](#bl-074), [BL-084](#bl-084) |
| AC-031 | [BL-088](#bl-088) |
| AC-032 | [BL-060](#bl-060), [BL-061](#bl-061) |
| AC-033 | [BL-058](#bl-058) |
| AC-034 | [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017), [BL-078](#bl-078), [BL-083](#bl-083) |

### 7.3 System analysis verification anchors

| ID | Affected work items |
| --- | --- |
| SA-TC-001 | [BL-028](#bl-028), [BL-043](#bl-043) |
| SA-TC-002 | [BL-044](#bl-044) |
| SA-TC-003 | [BL-044](#bl-044) |
| SA-TC-004 | [BL-047](#bl-047), [BL-049](#bl-049), [BL-050](#bl-050) |
| SA-TC-005 | [BL-047](#bl-047), [BL-049](#bl-049), [BL-080](#bl-080) |
| SA-TC-006 | [BL-050](#bl-050) |
| SA-TC-007 | [BL-051](#bl-051) |
| SA-TC-008 | [BL-056](#bl-056), [BL-059](#bl-059) |
| SA-TC-009 | [BL-056](#bl-056) |
| SA-TC-010 | [BL-025](#bl-025) |
| SA-TC-011 | [BL-060](#bl-060), [BL-080](#bl-080) |
| SA-TC-012 | [BL-071](#bl-071), [BL-095](#bl-095) |
| SA-TC-013 | [BL-072](#bl-072) |
| SA-TC-014 | [BL-039](#bl-039) |
| SA-TC-015 | [BL-017](#bl-017) |
| SA-TC-016 | [BL-067](#bl-067), [BL-068](#bl-068) |
| SA-TC-017 | [BL-063](#bl-063), [BL-079](#bl-079) |
| SA-TC-018 | [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017) |

### 7.4 Effective amendment associations

| ID | Affected work items |
| --- | --- |
| CR-001 | [BL-046](#bl-046), [BL-047](#bl-047), [BL-049](#bl-049), [BL-050](#bl-050), [BL-056](#bl-056), [BL-071](#bl-071), [BL-073](#bl-073), [BL-080](#bl-080) |
| CR-002 | [BL-045](#bl-045), [BL-051](#bl-051), [BL-029](#bl-029) |
| CR-003 | [BL-056](#bl-056), [BL-057](#bl-057), [BL-058](#bl-058), [BL-059](#bl-059) |
| CR-004 | [BL-064](#bl-064), [BL-066](#bl-066), [BL-067](#bl-067), [BL-068](#bl-068), [BL-069](#bl-069), [BL-070](#bl-070) |
| CR-005 | [BL-041](#bl-041), [BL-043](#bl-043), [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073), [BL-095](#bl-095) |
| CR-006 | [BL-012](#bl-012), [BL-037](#bl-037), [BL-038](#bl-038), [BL-039](#bl-039) |
| CR-007 | [BL-015](#bl-015), [BL-016](#bl-016), [BL-017](#bl-017), [BL-074](#bl-074), [BL-078](#bl-078), [BL-083](#bl-083) |
| CR-008 | [BL-025](#bl-025), [BL-043](#bl-043), [BL-060](#bl-060), [BL-062](#bl-062), [BL-068](#bl-068), [BL-071](#bl-071), [BL-073](#bl-073), [BL-098](#bl-098) |

### 7.5 API decision gate handoff

| API decision gate | Affected work items |
| --- | --- |
| EP-G01 | [BL-077](#bl-077) |
| EP-G02 | [BL-062](#bl-062) |
| EP-G03 | [BL-065](#bl-065) |
| EP-G04 | [BL-022](#bl-022), [BL-023](#bl-023) |
| EP-G05 | [BL-021](#bl-021), [BL-023](#bl-023) |
| EP-G06 | [BL-040](#bl-040), [BL-076](#bl-076) |
| EP-G07 | [BL-017](#bl-017) |
| EP-G08 | [BL-015](#bl-015) |
| EP-G09 | [BL-042](#bl-042), [BL-054](#bl-054) |
| EP-G10 | [BL-052](#bl-052), [BL-054](#bl-054), [BL-060](#bl-060) |
| EP-G11 | [BL-056](#bl-056), [BL-061](#bl-061) |
| EP-G12 | [BL-064](#bl-064), [BL-066](#bl-066), [BL-067](#bl-067), [BL-069](#bl-069), [BL-070](#bl-070) |
| EP-G13 | [BL-071](#bl-071), [BL-072](#bl-072), [BL-073](#bl-073) |
| EP-G14 | [BL-099](#bl-099) |
| EP-G15 | [BL-094](#bl-094) |
| EP-G16 | [BL-101](#bl-101) |
| EP-G17 | [BL-063](#bl-063), [BL-079](#bl-079) |
| EP-G18 | [BL-098](#bl-098), [BL-100](#bl-100) |
| EP-G19 | [BL-097](#bl-097) |
| EP-G20 | [BL-046](#bl-046), [BL-047](#bl-047), [BL-048](#bl-048), [BL-049](#bl-049), [BL-050](#bl-050) |

### 7.6 Unresolved implementation gates

| Gate area | Affected BL examples | Authority and disposition |
| --- | --- | --- |
| Runtime, DB and CI compatibility | [BL-002](#bl-002)–008, [BL-028](#bl-028), [BL-043](#bl-043) | ENG/ADR and SPIKE-001–003; pin actual versions, test rollback/concurrency before affected work. |
| Identity, role approvals, permission revocation, CSRF, guest proof | [BL-011](#bl-011)–017, [BL-042](#bl-042), [BL-052](#bl-052)/054, [BL-083](#bl-083) | AUT/SEC/API and SPIKE-006; all 19 pending action decisions remain unapproved, no role seed or API grant assumed. |
| Exact endpoint DTOs, constraints and operation semantics | [BL-007](#bl-007), [BL-018](#bl-018)–029, [BL-040](#bl-040)–080 | API/DBD/SDD; 20 EP-G associations above are handoffs, not approved paths or resolution. |
| Payment, external uncertainty and financial allocation | [BL-041](#bl-041)–051, [BL-056](#bl-056), [BL-062](#bl-062), [BL-071](#bl-071)–073, [BL-095](#bl-095)/098 | CR-001/005/008, BRP/WFS/API/DBD, SPIKE-004/005; precise residual rules and provider capabilities remain open. |
| Private evidence and media authorization | [BL-022](#bl-022), [BL-064](#bl-064)–065 | SEC/API/DBD and SPIKE-007; resolve storage policy, finalization and access. |
| Jobs, retry and durable recovery | [BL-050](#bl-050)–051, [BL-063](#bl-063), [BL-079](#bl-079)–080 | SDD/API/SEC and SPIKE-005; test actual retry/lease/restart behavior. |
| Outstanding Figma designs, tokens and accessibility evidence | [BL-009](#bl-009)–010, [BL-030](#bl-030)–042, [BL-074](#bl-074), [BL-084](#bl-084) | UXD/DS; logical design is not implemented UI or accessibility proof. |
| Privacy, retention, monitoring, deployment and budget | [BL-081](#bl-081)–089 | SEC/ENG/PMP and SPIKE-008; actual environment and measured recovery/quality required. |
| Capacity, issue-level estimates, board setup | [BL-001](#bl-001)–006, all refined items | PMP/ENG; confirm actual availability, tools, WIP interpretation and estimates at kickoff. |

## 8. Readiness Review and Maintenance

### 8.1 Readiness and follow-up register

| ID | Impact | Readiness concern | Affected work / authority | Required treatment |
| --- | --- | --- | --- | --- |
| PBL-A01 | H | Primary epic ownership must remain unambiguous | All BL / | Keep the assigned primary epic for every item and cross-link shared work without duplicate estimates. |
| PBL-A02 | H | Functional coverage must survive item refinement | BL-001–091 / SRS | Reconcile all 100 FR associations and preserve priorities; mapping is not verification. |
| PBL-A03 | H | Nonfunctional, data and external obligations cross item boundaries | SRS | Retain all 71 NFR/DR/EIR associations and applicable RTM verification methods. |
| PBL-A04 | M | 91 Must items confused with 86 M FR | Cross-cutting planning and traceability | Preserve distinct counts, include enabling and evidence work. |
| PBL-A05 | H | Item-level acceptance requires executable refinement | / SRS | Retain all 101 acceptance/evidence records and apply the 34 AC, 18 SA-TC and eight CR anchors. |
| PBL-A06 | H | Dependency slices can be mistaken for whole-item acceptance | / PMP | Use the slice and milestone handoffs; resolve dependent decisions without claiming a computed critical path. |
| PBL-A07 | M | Per-item estimates require child-work refinement | Cross-cutting planning and traceability | No equal allocation or invented hours; rolling-wave estimates once refined. |
| PBL-A08 | M | Milestone assignment describes full acceptance rather than all work timing | Cross-cutting planning and traceability | Use the assigned acceptance milestone; earlier child work retains its own evidence and one effort charge. |
| PBL-A09 | H | Document baseline review differs from kickoff acceptance | BL-001/I01-001 | SRS/document approvals exist, verify remaining documents, index and DoD; no automatic Done. |
| PBL-A10 | H | Declared dependency versions and CI configuration still require compatibility/run evidence | BL-002–008 / ENG / SPIKE-001 | Retain existing pins and workflow; record clean reproduction, applicable checks and migration evidence. |
| PBL-A11 | H | Logical database/API not executable | BL-004/007 / DBD/API | Incremental migrations/DTO/OpenAPI validation; do not claim completed code. |
| PBL-A12 | H | High-fidelity designs still incomplete | BL-009/010 / UXD/DS | Progressively complete applicable UI DoR; final token mapping validation; Native design assets require separate delivery evidence. |
| PBL-A13 | H | Staff minimal private slice vs full MFA | BL-015/016 / SPIKE-006 | No public privileged exposure or full-session bypass; exact bootstrap/recovery open. |
| PBL-A14 | H | Privileged role approval authority unresolved | BL-017 / API EP-G07 / AUT | Separate approver, target/role binding and no self-escalation; deny unresolved grant. |
| PBL-A15 | H | Catalog write/media permission gaps | BL-018–024 / EP-G04/05 | Resolve exact command decomposition/candidate grants before affected work. |
| PBL-A16 | H | Race-safe stock and order transaction unproven | BL-025–029/043 / SPIKE-002/003 | Real PostgreSQL race, rollback, constraints and operation identity evidence. |
| PBL-A17 | H | Reservation release and consumption span milestones | BL-029/051/056/059 | Early release guards; dispatch at physical handover only; do not duplicate movement. |
| PBL-A18 | H | Account cart merge semantics could drift | BL-037–039 / CR-006 | No reserve; cap/revalidate, preserve carts on failure, idempotent repeat. |
| PBL-A19 | H | Delivery configuration required before full admin | BL-040/076 / EP-G06 | Initial serviceable zones and charge contract; exact dataset/calendar open. |
| PBL-A20 | H | Policy publication mandatory and terms binding | BL-042/077 / FR-094 EP-G01 | Early published terms/version and later full management; optional CMS independent. |
| PBL-A21 | H | Checkout price/discount and snapshot integrity | BL-041/043/095 / CR-005 | M quote without promo, exact BDT and cost snapshot; per-unit residual open. |
| PBL-A22 | H | Duplicate checkout and guest proof gap | BL-043/044/054 / EP-G09 | Atomic key/operation and safe order-scoped proof; no guessed order ID access. |
| PBL-A23 | H | Mock/sandbox and unknown payment outcomes | BL-046–050 / CR-001 EP-G20 | Independent verification; preserve distinct excess; reconcile unknown; mock ≠ sandbox. |
| PBL-A24 | H | Unconfirmed COD expiry and confirmation race | BL-045/051 / CR-002 | 24 elapsed hours only unconfirmed, exact-once eligible release; no confirmed expiry. |
| PBL-A25 | H | Packed cancellation exception and shipment race | BL-056–059 / CR-003 | Manager-only guard, no physical handover, resolved booking and safe financial handling. |
| PBL-A26 | H | Delivery failure/RTO authority and state gap | BL-060/061 / EP-G11 | No inferred delivery or premature restock; resolve reattempt/RTO closure and scope. |
| PBL-A27 | H | COD collection separate from settlement | BL-062 / EP-G02 | Explicit verified collection, settlement reconciliation, resolve collection permission. |
| PBL-A28 | H | Notification infrastructure not direct route | BL-063/079 / EP-G17 | Durable internal event delivery; dedupe, safe failure; no public send endpoint. |
| PBL-A29 | H | Return evidence private access incomplete | BL-064/065 / EP-G03 | Order-scoped upload/finalize/retrieval; SPIKE-007; candidate route not grant. |
| PBL-A30 | H | Return exception/inspection/exchange sequencing | BL-066–070 / CR-004 EP-G12 | Conditional approve, inspect first, sellable restock, eligible equal-value same-product allocation; no premature reserve. |
| PBL-A31 | H | Refund cap, pending commitments and recovery | BL-071–073 / CR-005 EP-G13 | Exact original purchase values, concurrency guard, no blind retry; obligation persists. |
| PBL-A32 | H | Operations shell vs deferred analytics | BL-074/098 / FR-095–097 | Role-scoped operational queues M; reporting S. |
| PBL-A33 | H | Customer support scope and notes | BL-075/094 / EP-G15 | Least disclosure and scoped search; optional notes separate; no assumed finance search. |
| PBL-A34 | H | Audit writes needed before later audit UI | BL-078 / FR-088/099 | Record critical actor/resource/history from first mutation; no edit/delete. |
| PBL-A35 | H | Job lease/retry/restart design unvalidated | BL-079/080 / SPIKE-005 | Durable outbox/inbox dedupe, state reconciliation before external retry. |
| PBL-A36 | H | Demo privacy and retention unresolved | BL-081/082 / SEC | Synthetic only; documented deletion/anonymization preserving transactions; noindex not auth. |
| PBL-A37 | H | Mandatory DR-015 facts despite deferred reports | BL-025/043/060/062/068/071/073/098 / CR-008 | Capture cost, recognition, collection/settlement and adjustments now; no retroactive fabricated facts. |
| PBL-A38 | H | Cross-cutting tests not final-phase-only | BL-083–086 / ENG | Per-slice tests and release regression; no unsupported coverage/conformance claims. |
| PBL-A39 | H | Performance, browser and availability evidence absent | BL-084/086/087 / SRS | Define workload/device/measurement, release-time browser matrix, uptime period; targets not results. |
| PBL-A40 | H | Backup/restore and hosting not verified | BL-088/089 / SPIKE-008 | Measured recovery, actual host sizing/budget, staging and smoke; no real transactions. |
| PBL-A41 | M | Release documentation must precede release | BL-090/091 / PMP MS-009–010 | Keep operational/reproduction evidence release-ready; portfolio enhancement later. |
| PBL-A42 | H | Optional items could be accidentally pulled into MVP | BL-092–101 / PD-010 | Preserve seven S/three C; dependencies do not promote optional scope. |
| PBL-A43 | M | Live issue status and board configuration are not established by the work register | Cross-cutting planning and traceability | Reconcile actual tracking before kickoff; do not infer Ready, Done or issue numbers. |
| PBL-A44 | M | Duplicate planning data would raise maintenance cost | PMP / future board / RTM | Stable baseline here, live execution in board, full trace in RTM, tests in Test Plan. |
| PBL-A45 | H | Capacity and estimate assumptions not measured | PMP | Confirm actual availability/hardware/budget, reforecast after observed velocity; no deadline. |
| PBL-A46 | H | Early COD demo mistaken for MVP | MS-002 / private COD slice | Thin private slice around week 13 before reserve; 86 M FR and applicable gates for v1.0. |
| PBL-A47 | H | Traceability associations cannot establish passed implementation | Traceability Matrix and [Test Plan](../07-quality/test-plan.md) | Retain pending evidence and unresolved decisions; use current RTM and the [Test Plan](../07-quality/test-plan.md). |

PBL-A01–PBL-A47 are planning review concerns, not confirmed software defects. H indicates material readiness/integrity
risk; M indicates planning/maintenance risk. These labels are separate from numeric project risk scores. The Project
Owner assigns linked work and the latest safe gate during refinement; document preparation does not close runtime
questions. New missing scope requires formal change review, not an invented BL-102.

### 8.2 Maintenance and acceptance handoff

At each relevant change, review the owning specification, item acceptance, dependencies, primary epic, milestone,
requirement reverse index and RTM. Record actual decisions and verification in linked execution records; retain stable
IDs and explicit supersession where a real change is approved. Review scope and blocked gates each iteration. Before
release, reconcile every mandatory requirement and required release artifact; produce case-study results from actual
delivery evidence. Do not record enhancement deferral as a mandatory capability failure or mark a blocked mandatory
capability complete because its document is approved.

## References

| Document | Responsibility |
| --- | --- |
| [Project Charter](../01-product/project-charter.md) | Scope, objectives and constraints |
| [Business Requirements](../01-product/business-requirements.md) | Operating model, assumptions and business decisions |
| [Business Rules](../01-product/business-rules.md) | Policy, timing, money and invariant authority |
| [SRS](../02-requirements/srs.md) | 171 initial requirements, priorities and acceptance criteria |
| [Traceability Matrix](../02-requirements/traceability-matrix.md) | Business/design/delivery/verification relationships |
| [System Analysis](../03-system-analysis/system-analysis.md) | Actors and logical responsibilities |
| [Use Cases](../03-system-analysis/use-cases.md) | Interactions and exception paths |
| [Workflows](../03-system-analysis/workflows.md) | Independent business lifecycles and transition guards |
| [Authorization](../03-system-analysis/authorization.md) | Current grants, candidate denials and resource scopes |
| [Software Design](../04-architecture/software-design.md) | Architecture, module collaboration and design risks |
| [Database Design](../04-architecture/database-design.md) | Persistence and transaction decisions |
| [API Design](../04-architecture/api-design.md) | Operation contracts and EP-G01–020 decisions |
| [Security Design](../04-architecture/security-design.md) | Threats, controls and assurance gates |
| [Architecture Decision Records](../04-architecture/adr/README.md) | Accepted technical selection and revisit criteria |
| [Engineering Standards](../04-architecture/engineering-standards.md) | DoR, DoD, quality gates, review and evidence |
| [UI/UX Specification](../05-design/ui-ux-specification.md) | 56 logical views, journeys and usability tasks |
| [Design System](../05-design/design-system.md) | Tokens and component contracts |
| [Development Plan](development-plan.md) | Capacity, effort, milestones and relative schedule |
| [Risk and Decision Register](risk-and-decisions.md) | Risks, decisions, open issues and evidence gates |

[Test Plan](../07-quality/test-plan.md) is the approved Phase 07 verification strategy. Test Specifications, Test
Report, Deployment Guide, Operations Guide, Release Checklist, Developer Guide, Admin User Guide, Case Study and
Retrospective require the relevant later design, implementation or observed evidence. Refer to the
[documentation register](../README.md) for preparation status.
