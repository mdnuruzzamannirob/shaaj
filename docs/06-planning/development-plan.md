# SHAAJ — Development Plan

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-PMP-001 |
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

Approval establishes this delivery plan. Estimates remain assumptions; pending permissions, implementation choices and
verification retain their stated status. Document approval does not establish accepted implementation or authorize
spending, publication or commercial operation.

## Table of Contents

- [1. Plan Basis and Delivery Objective](#1-plan-basis-and-delivery-objective)
  - [1.1 Purpose, scope and planning authority](#11-purpose-scope-and-planning-authority)
  - [1.2 Planning inventory and success boundaries](#12-planning-inventory-and-success-boundaries)
  - [1.3 Current foundation and remaining acceptance](#13-current-foundation-and-remaining-acceptance)
- [2. Delivery Model and Responsibilities](#2-delivery-model-and-responsibilities)
  - [2.1 Iterative delivery and solo responsibilities](#21-iterative-delivery-and-solo-responsibilities)
  - [2.2 Capacity, WIP and execution assumptions](#22-capacity-wip-and-execution-assumptions)
  - [2.3 Backlog workflow and evidence](#23-backlog-workflow-and-evidence)
- [3. Release Scope and Work Breakdown](#3-release-scope-and-work-breakdown)
  - [3.1 Release roadmap](#31-release-roadmap)
  - [3.2 Scope exclusions](#32-scope-exclusions)
  - [3.3 Early internal COD slice](#33-early-internal-cod-slice)
  - [3.4 Work breakdown structure](#34-work-breakdown-structure)
- [4. Dependencies and Technical Validation](#4-dependencies-and-technical-validation)
  - [4.1 Workstream dependencies](#41-workstream-dependencies)
  - [4.2 Technical spikes](#42-technical-spikes)
  - [4.3 Acceptance gates by capability](#43-acceptance-gates-by-capability)
- [5. Effort, Reserve and Capacity Forecast](#5-effort-reserve-and-capacity-forecast)
  - [5.1 Estimation basis and work packages](#51-estimation-basis-and-work-packages)
  - [5.2 Contingency and forecast arithmetic](#52-contingency-and-forecast-arithmetic)
  - [5.3 Capacity scenarios and reforecasting](#53-capacity-scenarios-and-reforecasting)
  - [5.4 Enhancement effort outside MVP](#54-enhancement-effort-outside-mvp)
- [6. Milestones and Relative Schedule](#6-milestones-and-relative-schedule)
  - [6.1 Milestone index](#61-milestone-index)
  - [6.2 Milestone acceptance records](#62-milestone-acceptance-records)
  - [6.3 Schedule interpretation](#63-schedule-interpretation)
- [7. Iteration Planning](#7-iteration-planning)
  - [7.1 Cycle capacity and work selection](#71-cycle-capacity-and-work-selection)
  - [7.2 Initial iterations and current evidence](#72-initial-iterations-and-current-evidence)
  - [7.3 Rolling-wave focus windows](#73-rolling-wave-focus-windows)
- [8. Resources and Budget](#8-resources-and-budget)
  - [8.1 Local-first tools and machine requirements](#81-local-first-tools-and-machine-requirements)
  - [8.2 Illustrative operating-cost allowance](#82-illustrative-operating-cost-allowance)
- [9. Verification and Release Acceptance](#9-verification-and-release-acceptance)
  - [9.1 Continuous quality gates](#91-continuous-quality-gates)
  - [9.2 Release pipeline and required outcomes](#92-release-pipeline-and-required-outcomes)
  - [9.3 Portfolio evidence](#93-portfolio-evidence)
- [10. Tracking, Review and Change Control](#10-tracking-review-and-change-control)
  - [10.1 Metrics and review cadence](#101-metrics-and-review-cadence)
  - [10.2 Replanning and scope control](#102-replanning-and-scope-control)
- [11. Readiness and Open Planning Decisions](#11-readiness-and-open-planning-decisions)
  - [11.1 Entry and acceptance review](#111-entry-and-acceptance-review)
  - [11.2 Planning review and follow-up](#112-planning-review-and-follow-up)
- [References](#references)

## 1. Plan Basis and Delivery Objective

### 1.1 Purpose, scope and planning authority

Deliver SHAAJ through accepted working increments, an evidence-backed portfolio MVP and truthful portfolio
presentation. The project models a Bangladesh-only, single-brand apparel retailer using synthetic data and
mock/sandbox payments with mock/manual courier operations. The early COD slice is an internal integration target; it
does not establish the complete MVP or commercial readiness.

This plan owns capacity assumptions, effort, milestone outcomes and relative sequencing. Product Backlog owns stable
EP/BL records and child-work refinement. Risk and Decision Register owns risks, decisions and residual gates. SRS and
Business Rules own behavior, Authorization owns grants, Engineering Standards owns DoR/DoD and engineering
verification, and Traceability Matrix owns requirement relationships. Live execution state belongs in linked issues
and evidence records, not parallel manually synchronized copies.

### 1.2 Planning inventory and success boundaries

| Planning inventory | Quantity / state | Meaning |
| --- | --- | --- |
| Functional requirements | 100: 86 M, 11 S, 3 C | All 86 mandatory FRs for v1.0 unless formally amended |
| SRS requirements | 171: 100 FR, 50 NFR, 15 DR, 6 EIR | Applicable non-functional, data and interface obligations also gate release |
| Business rules / logical views | 45 / 56 | Rules and logical interfaces are not implemented feature counts |
| Epics / backlog | 20 / 101 | 91 M, 7 S, 3 C project items; not one-to-one FRs |
| WBS / work-package estimates | 9 / 11 | Different decompositions of one project effort |
| Milestones / spikes | 10 / 8 | Technical experiments and distributed reserve are included in plan |
| Project risks / planning decisions | 15 / 20 | Retain the PR/PD registers in [Risk and Decision Register](risk-and-decisions.md) |

The 91 Must backlog items include enabling, design, testing, release and portfolio work. They are not 91 functional
requirements. All 86 mandatory FRs and applicable NFR/DR/EIR gates remain required for v1.0 unless formally changed. A
document association or elapsed effort is not accepted functionality.

### 1.3 Current foundation and remaining acceptance

Repository inspection on 12 December 2026 establishes the following static foundation. It does not establish passing
runtime checks, measured quality or whole-item acceptance. Preserve completed work and reconcile retained execution
evidence before selecting remaining tasks; do not recreate the repository or applications merely because the initial
iteration lists their setup.

| Observed artifact | What exists | Acceptance still required |
| --- | --- | --- |
| Repository/workspace | Git repository, pnpm workspace, root Turborepo configuration and application packages | Clean reproduction, package-boundary review and relevant accepted evidence |
| Application scaffold | Next.js web and NestJS API with starter/configuration test files | Complete feature-specific contracts, domain behavior and applicable checks |
| Persistence | PostgreSQL datasource/client generation configuration; domain schema is not implemented | Reviewed models/migrations, integrity, rollback and real database concurrency evidence |
| Local services | Compose database service is declared | Verified service startup/data lifecycle; complete target API/worker/proxy topology when needed |
| Checks and CI | Root build/lint/test scripts and a CI workflow declaring those checks | Actual run evidence, required type/integration/security/release gates and failure propagation |
| Documentation/design | Approved first-version product, analysis, architecture and design specifications | Package/index acceptance and later executable/visual evidence under [Test Plan](../07-quality/test-plan.md) |

The execution start date, completed baseline hours and current board status are not assigned by this plan. The
relative schedule must be reconciled with actual accepted work and sustainable capacity. Native high-fidelity assets,
full application functionality, provider verification and release evidence retain their separate gates.

## 2. Delivery Model and Responsibilities

### 2.1 Iterative delivery and solo responsibilities

Selected methodology: Hybrid Agile, specifically iterative and incremental delivery combined with Kanban and two-week
planning cycles. This is not formal Scrum: there is one developer, no separate Scrum Master, team or independent
Product Owner organization. Each iteration should produce a reviewable increment or a verified technical outcome.
Refine design, implement, test and update documentation together; do not wait until Phase 09 to test.

| Methodology | Suitability for SHAAJ |
| ----------------------- | ---------------------------------------------------------------------- |
| Waterfall | Structured documentation, but late feedback and integration risks |
| Scrum | Useful practices, but full team ceremonies are excessive for solo work |
| Kanban | Excellent for continuous work and progress visibility |
| Iterative & Incremental | Supports gradual development and validation |
| Hybrid Agile | Combines approved design baselines with adaptable execution |

| Role | Responsibility |
| ------------------ | ------------------------------------------- |
| Project Owner | Scope, priority and project approval |
| Project Manager | Schedule, cost, risk and progress |
| Business Analyst | Business requirements and rule validation |
| System Analyst | Domain and workflow modeling |
| Solution Architect | Technical architecture and decisions |
| UI/UX Designer | Design system and user experience |
| Frontend Developer | Storefront and administration interface |
| Backend Developer | Business logic, APIs and integrations |
| Database Engineer | Schema, migrations and data integrity |
| QA Engineer | Verification, testing and defect management |
| DevOps Engineer | CI/CD, hosting and operational recovery |
| Technical Writer | Documentation and portfolio presentation |

The twelve responsibility areas are responsibilities of one person, not staffing allocations. Do not plan multiple
full-capacity parallel workstreams. The owner switches roles as needed: analyst/design responsibility clarifies
acceptance, developer implements, QA verifies, and owner accepts evidence. Self-review cannot be represented as
independent review; use automated checks, structured PR review, real integration tests and external feedback where
feasible. Limit active implementation to one item and awaiting review to two. If blocked, record the dependency and
reconsider the next ready item; exact blocked-item WIP treatment remains a proposed board convention for kickoff.
Review readiness each session, effort/risks weekly, and increment plus retrospective every two weeks.

### 2.2 Capacity, WIP and execution assumptions

| Parameter | Planning baseline |
| ----------------------------------- | ------------------------------ |
| Productive project time | 25 hours/week |
| Iteration duration | 2 weeks |
| Capacity per iteration | 50 hours |
| Concurrent active development tasks | Maximum 1 |
| Concurrent items awaiting review | Maximum 2 |
| Development team size | 1 |
| Contingency reserve | 20% of most-likely effort |
| Initial release type | Public portfolio demonstration |
| Real transactions | Disabled |
| Schedule start | Relative execution origin; actual date to be recorded |

The 25 productive hours/week assumption includes design, implementation, testing, debugging, documentation and review.
It is not confirmed personal availability or measured velocity. Two-week cycles provide 50 assumed hours; there is one
developer, one active implementation item and at most two awaiting review. Responsibilities do not create parallel
full-capacity teams. Keep blocked work visible and record its concrete dependency, owner and next action; select
another dependency-ready task only within the WIP policy.

Confirm sustainable capacity and the actual start before date commitments. Reforecast from observed work; retain
accepted estimates separately from actual time. Budget, hardware adequacy, learning effort and completion date remain
unconfirmed parameters. Demo live transactions stay disabled throughout the plan.

### 2.3 Backlog workflow and evidence

| State | Execution meaning |
| --- | --- |
| Backlog | Identified, not yet ready or selected |
| Ready | Definition of Ready met; prerequisites managed |
| In Progress | Current implementation or technical experiment; maximum one active item |
| Review / Testing (`Review`) | Work awaiting review or verification; maximum two |
| Done | Applicable DoD and acceptance evidence satisfied, integrated to main |
| Blocked | Dependency, decision or failure prevents progression; explicit blocker, owner and next action |

Use initiative → epic → feature/story → child task → test/evidence as the refinement hierarchy. Each selected issue
identifies its EP/BL parent, applicable requirements and BR/INV/UC, acceptance, dependency slice, estimate, iteration,
milestone and expected evidence. Configure live issue/board fields when needed; a local Markdown record is not proof
that a GitHub Project exists. Main integration and applicable DoD close work; a commit, review of this plan or time
spent does not.

For dependency semantics and shared child-work allocation, see Product Backlog. Engineering Standards owns exact
review practices and executable command conventions. Resolve inconsistent contracts/grants with their owning
specification before dependent work rather than widening scope in a planning record.

## 3. Release Scope and Work Breakdown

### 3.1 Release roadmap

| Release | Name | Scope |
| ------- | -------------------- | -------------------------------------------------------------- |
| v0.1 | Foundation | Repository, infrastructure, authentication foundation |
| v0.2 | Catalog & Inventory | Products, variants, inventory operations |
| v0.3 | Shopping Experience | Storefront, search, cart |
| v0.4 | Commerce Core | Checkout, COD, online payment simulation |
| v0.5 | Fulfillment | Order processing, shipment, tracking, settlement |
| v0.6 | After-sales | Returns, inspection, exchanges and refunds |
| v0.9 | Release Candidate | All mandatory functionality, security and quality verification |
| v1.0 | Portfolio MVP | Approved mandatory requirements and release evidence |
| v1.1 | Business Enhancement | Should Have functionality |
| v1.2 | Optional Enhancement | Could Have functionality |

The version labels describe intended product increments. They are not document editions, published tags or date
commitments. Public v1.0 requires all applicable mandatory scope and quality evidence; v1.1/v1.2 remain enhancement
scope.

### 3.2 Scope exclusions

| ID | Excluded capability |
| --- | --- |
| OSR-001 | Native Android and iOS applications |
| OSR-002 | Multi-vendor marketplace |
| OSR-003 | International shipping and multi-currency |
| OSR-004 | Multi-warehouse inventory |
| OSR-005 | Physical outlet POS integration |
| OSR-006 | Manufacturing and supplier ERP |
| OSR-007 | AI recommendation engine |
| OSR-008 | Loyalty points and rewards |
| OSR-009 | Installment and partial payments |
| OSR-010 | Real-time customer support chat |
| OSR-011 | Advanced marketing automation |
| OSR-012 | Full bilingual UI |
| OSR-013 | Split shipment fulfillment |
| OSR-014 | Advanced accounting and taxation automation |
| OSR-015 | Social authentication |

The fifteen exclusions differ from the fourteen deferred Should/Could functional requirements. Mandatory collections,
policy content, delivery configuration, notifications, operational records and audit do not disappear when optional
CMS/reporting is deferred.

### 3.3 Early internal COD slice

1. Authorized catalog staff creates a product and variant.
2. Inventory Manager receives sellable stock.
3. Customer discovers the published product.
4. Customer selects a variant and adds it to cart (no stock reservation).
5. Customer places a guest COD order.
6. Atomic order creation reserves inventory consistently.
7. Authorized Order Operator confirms the order.

Use constrained synthetic data and a private development environment. A minimal staff authentication slice must not be
exposed as public privileged access. Enforce applicable ownership, role and state guards; unresolved candidate
permissions remain denied. Verify stock and order invariants, replay and rollback; no unsafe state changes to make a
demo work. This milestone does not satisfy the full identity, online payment, fulfillment, after-sales, security or
operational scope. Do not label it v1.0. Publish only evidence supported by completed tests and applicable exposure
gates.

### 3.4 Work breakdown structure

| WBS | Name | Child deliverables | Required exit evidence | Milestone association |
| --- | --- | --- | --- | --- |
| 1.0 | Project Governance | Approved baseline consolidation; Backlog and change management | Approved docs + plan/index; change and acceptance history | MS-001; ongoing |
| 2.0 | Engineering Foundation | Monorepo and development environment; CI/CD foundation; Technical spikes | Reproducible web/API/DB; verified feasibility | MS-001; later feature gates |
| 3.0 | Product Design | Design tokens and component library; High-fidelity screens; Responsive and accessibility specifications | Progressive designs and implemented reusable primitives; browser evidence | MS-001–008; MS-009 verification |
| 4.0 | Core Business Platform | Identity and access control; Catalog and inventory; Storefront and cart | Secure access, catalog/stock and persistent shopping | MS-002–004 |
| 5.0 | Commerce Operations | Checkout and payment; Orders and fulfillment; Returns, exchanges and refunds | Order and finance state machines plus recovery tests | MS-002; MS-005–007 |
| 6.0 | Business Administration | Customer and staff management; Settings, policies and audit; Marketing and reports — enhancement scope | Mandatory admin paths; separately deferred S/C scope | MS-003, MS-008; enhancements post-v1.0 |
| 7.0 | Quality Engineering | Automated tests and security validation; Performance and accessibility testing; Recovery verification | Continuous acceptance evidence and final system suite | All milestones; MS-009 |
| 8.0 | Release Engineering | Staging and deployment; Monitoring and backups; Release verification | Controlled deployment and recovery evidence | MS-001 CI; MS-009 |
| 9.0 | Documentation & Portfolio | Technical documentation; Case study and demonstration; Project retrospective | Reproduction instructions and honest portfolio artifacts | All milestones; MS-010 |

The nine WBS packages contain 26 child deliverables. WBS, epics/items, effort packages, milestones and child-task
examples are overlapping views of one delivery effort. Do not add their hours together. Design, quality, documentation
and security progress with each affected increment.

## 4. Dependencies and Technical Validation

### 4.1 Workstream dependencies

| Workstream | Required predecessors |
| ---------------------- | ------------------------------------------------------ |
| Engineering foundation | Approved planning baseline |
| Identity and access | Database and API foundation |
| Catalog administration | Identity foundation, database |
| Inventory | Catalog variants and transactional persistence |
| Storefront | Public catalog and design components |
| Cart | Catalog and availability |
| Checkout | Cart, delivery settings, inventory reservation |
| Online payment | Order creation and provider adapter foundation |
| Order fulfillment | Order confirmation and inventory allocation |
| Returns | Delivered order and eligibility records |
| Refunds | Verified financial records and refund obligations |
| Reporting | Reliable transactional source records |
| Final release | All applicable mandatory capabilities and verification |

```mermaid
flowchart TD
  A[Engineering foundation] --> B[Identity and catalog foundations]
  B --> C[Variant inventory]
  C --> D[Cart and checkout]
  D --> E[Atomic order placement]
  E --> F[Payment verification or COD confirmation]
  F --> G[Order fulfillment and delivery]
  G --> H[Returns, exchanges and refunds]
  H --> I[System validation]
  I --> J[Portfolio MVP release]
```

This is a logical dependency chain, not a computed critical-path schedule with task durations, float or resource
leveling. Product Backlog defines the slices that let early work use a reviewed subset of a later parent item without
claiming the parent complete.

### 4.2 Technical spikes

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
| **Total** | Eight experiments | **50h** | Evidence recorded per experiment |

| Spike | Planned placement | Gate | Required evidence | Unresolved condition |
| --- | --- | --- | --- | --- |
| SPIKE-001 | I01-004 | Before committing final runtime/toolchain configuration | Pinned dependency build, install, startup, recorded versions | Retain declared pins; complete-stack compatibility and configuration acceptance remain open |
| SPIKE-002 | I01-008 | Before implementing reservation and checkout | Real PostgreSQL last-item race, stock invariants and failure outcome | DBD/WFS; no in-memory-only substitute |
| SPIKE-003 | I01-009 | Before cross-module atomic order/financial writes | Injected failure proves rollback of every affected record | SDD/DBD; transaction context not verified |
| SPIKE-004 | Before payment integration (MS-005) | Before claiming sandbox support | Provider capability, verification and mismatch/unknown handling; documented access limitation | Mock satisfies simulation if sandbox unavailable; do not claim tested sandbox |
| SPIKE-005 | Before durable jobs needed by affected slice | Before COD expiry, notification/payment recovery and worker-dependent release | Restart, duplicate delivery, lease/retry/recovery evidence | Exact job lease/retry design remains open |
| SPIKE-006 | Before full identity and any public privileged exposure | Before relying on sessions, MFA or grants | Audience separation, revocation, scope denial, MFA demonstration | SEC/AUT; no candidate grant activated |
| SPIKE-007 | Before affected public/private media work | Before product/evidence upload capability considered complete | Public/private access, size/type validation, signed URL policy | DBD/API/SEC; private evidence access unresolved |
| SPIKE-008 | I02, deployment feasibility | Before deployment/recovery reliance | Container startup, migration and health check evidence | Production sizing/host selection still unverified |

SPIKE-001–003 consume 16 hours within I01; SPIKE-008 consumes five hours within I02; the other four total 29 hours
within affected feature work. All 50 hours are already included in the base estimate. Selected versions/configuration
exist in the scaffold; acceptance of the complete selected stack requires recorded compatibility evidence.

A spike records question, actual environment/configuration, procedure, expected and observed result, limitation and
owner disposition. A timebox ending is not a pass. Failed/inconclusive evidence blocks dependent claims while other
safe work can continue. A documented sandbox-access limitation can retain the approved mock simulation path; it cannot
establish verified sandbox capability.

### 4.3 Acceptance gates by capability

| Dependent capability | Required evidence before affected work is accepted |
| --- | --- |
| Framework foundation | SPIKE-001 pinned build, actual runtime compatibility |
| Design and UI | Necessary high-fidelity journey, reusable tokens/components and responsive/accessibility design |
| Atomic reservation / order creation | SPIKE-002 real DB concurrency, SPIKE-003 rollback; DBD and WFS invariants |
| Expiry, notifications, recovery | SPIKE-005 durable worker failure, deduplication and restart evidence |
| Privileged access and guest operations | AUT/SEC exact grants, ownership/state guards; SPIKE-006 evidence, no unapproved grant |
| Payment verification | Deterministic mock and applicable sandbox evidence; timeout, unknown and replay paths |
| Media and inspection evidence | SPIKE-007, access policy, private file handling and API/SEC contract |
| Returns / exchanges | Eligible delivered order; inspection and reservation state rules |
| Refund and financial reconciliation | Verified financial records, committed obligations, refund limit and idempotency |
| Public demo | All applicable gates, SPIKE-008, recovery evidence, synthetic data and monitoring |

Risk and Decision Register RDR-G01–024 tracks decision/evidence closure. A gate applies to its affected slice;
optional enhancement and commercial-only gates do not become blanket MVP prerequisites. Current approval, scope and
resource conditions are rechecked at the actual write boundary.

## 5. Effort, Reserve and Capacity Forecast

### 5.1 Estimation basis and work packages

| Work package | Optimistic | Most likely | Pessimistic |
| -------------------------------------- | ---------- | ----------- | ----------- |
| Engineering foundation & governance | 65h | 90h | 125h |
| High-fidelity design & design system | 75h | 110h | 160h |
| Identity, sessions & RBAC | 75h | 105h | 145h |
| Catalog & inventory | 115h | 155h | 220h |
| Storefront & shopping cart | 80h | 115h | 160h |
| Checkout, payment & order placement | 115h | 160h | 230h |
| Fulfillment, tracking & settlement | 90h | 125h | 185h |
| After-sales, exchanges & refunds | 85h | 120h | 180h |
| Mandatory administration & governance | 65h | 90h | 130h |
| System QA, hardening & deployment | 110h | 155h | 230h |
| Documentation & portfolio presentation | 35h | 50h | 75h |
| **Total** | **910h** | **1,275h** | **1,840h** |

These three-point values are planning estimates, not measured velocity, statistical confidence bounds or a PERT
forecast. Most-likely effort is the base. Feature-level testing, learning/debugging, documentation and the eight spike
timeboxes are included; system-level QA is also an explicit package. Refine near-term child work without charging the
same effort twice.

### 5.2 Contingency and forecast arithmetic

Base = 1,275 hours. Reserve = 1,275 × 20% = 255 hours. Total planned effort = 1,530 hours. At 25 productive
hours/week, base effort is 51 weeks; planned effort is 61.2 exact weeks, rounded up to 62 whole weeks or 31 two-week
cycles. Approximate months use exact weeks divided by 4.345, yielding approximately 14.1 months.

The reserve covers uncertainty such as learning, integration and approved rework. It is not discretionary feature
capacity or a guaranteed maximum: the 1,840-hour pessimistic base exceeds the 1,530-hour central plan. The following
sensitivity applies the same reserve percentage to each estimate; it does not replace the selected base.

| Scenario | Base h | 20% reserve h | Planned h | Weeks at 25h (exact) | Ceiling weeks |
| --- | --- | --- | --- | --- | --- |
| Optimistic | 910 | 182 | 1092 | 43.68 | 44 |
| Most likely | 1275 | 255 | 1530 | 61.2 | 62 |
| Pessimistic | 1840 | 368 | 2208 | 88.32 | 89 |

### 5.3 Capacity scenarios and reforecasting

| Hours/week | Planned weeks exact | Whole weeks (ceiling) | Months approx. (unrounded weeks / 4.345) | Two-week cycles (ceiling) |
| --- | --- | --- | --- | --- |
| 10 | 153.0 | 153 | 35.2 | 77 |
| 15 | 102.0 | 102 | 23.5 | 51 |
| 20 | 76.5 | 77 | 17.6 | 39 |
| 25 | 61.2 | 62 | 14.1 | 31 |
| 30 | 51.0 | 51 | 11.7 | 26 |
| 35 | 43.71 | 44 | 10.1 | 22 |
| 40 | 38.25 | 39 | 8.8 | 20 |

At each weekly review, retain original estimate, accepted estimate credit, actual spent hours, bottom-up remaining
effort and reserve consumption as separate measures. Estimate credit requires accepted outcomes; actual hours are not
earned scope. Forecast future time from current remaining work, the unconsumed reserve relevant to future uncertainty
and observed sustainable hours. Do not count included rework/reserve twice.

Two missed iterations or effort more than 20% above baseline triggers review of capacity, remaining effort and
contingency. Requirements changes use change control; missed estimates do not silently cut mandatory scope. No
calendar completion date is assigned until the execution origin and capacity are confirmed.

### 5.4 Enhancement effort outside MVP

| Enhancement work | Estimated effort |
| --------------------------------- | ---------------- |
| Saved addresses and support notes | 20–30h |
| Low-stock notifications | 10–20h |
| Coupons and campaigns | 40–65h |
| Dynamic homepage CMS | 20–35h |
| Reports and financial dashboards | 50–85h |
| Wishlist, CSV export and reviews | 40–65h |
| **Total** | **180–300h** |

The 180–300 hours are preliminary enhancement estimates outside the 1,530-hour MVP plan. Refine before v1.1/v1.2;
optional work does not consume the reserve without an approved scope/plan change.

## 6. Milestones and Relative Schedule

### 6.1 Milestone index

| Milestone | Deliverable | Base effort | Cumulative base effort | Target week before reserve |
| --- | --- | --- | --- | --- |
| [MS-001](#ms-001) | Foundation and first design components | 100h | 100h | 4 |
| [MS-002](#ms-002) | Thin end-to-end COD purchase demonstration | 225h | 325h | 13 |
| [MS-003](#ms-003) | Complete identity, catalog and inventory foundations | 180h | 505h | 21 |
| [MS-004](#ms-004) | Complete mandatory shopping experience | 105h | 610h | 25 |
| [MS-005](#ms-005) | Commerce core and verified payment workflows | 125h | 735h | 30 |
| [MS-006](#ms-006) | Fulfillment, tracking and settlement | 125h | 860h | 35 |
| [MS-007](#ms-007) | Returns, exchanges and refunds | 120h | 980h | 40 |
| [MS-008](#ms-008) | Remaining mandatory administration | 90h | 1070h | 43 |
| [MS-009](#ms-009) | Quality gates and MVP deployment | 155h | 1225h | 49 |
| [MS-010](#ms-010) | Documentation and portfolio presentation | 50h | 1275h | 51 |

Ten milestones total 1,275 base hours. The 255-hour reserve is distributed across uncertainty and may move any
milestone; it is not an extra fixed final block. Targets are relative to actual execution origin and do not imply a
current milestone status.

### 6.2 Milestone acceptance records

#### MS-001

| Milestone record | Plan |
| --- | --- |
| Outcome | Foundation and first design components |
| Base effort / cumulative | 100h / 100h |
| Exact baseline week span | 0–4 |
| Indicative release association | v0.1 foundation |
| Prerequisite / gate | I01/I02; SPIKE-001–003 |
| Exit criteria | Development services run, CI passes, initial design tokens ready |
| Evidence required | Reproducible clean setup + spike evidence |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-002

| Milestone record | Plan |
| --- | --- |
| Outcome | Thin end-to-end COD purchase demonstration |
| Base effort / cumulative | 225h / 325h |
| Exact baseline week span | 4–13 |
| Indicative release association | Internal COD demo (not a published release) |
| Prerequisite / gate | MS-001; narrow product/stock/cart paths |
| Exit criteria | One complete demo COD purchase creates a valid order and reservation |
| Evidence required | Synthetic end-to-end test and private review; no public admin |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-003

| Milestone record | Plan |
| --- | --- |
| Outcome | Complete identity, catalog and inventory foundations |
| Base effort / cumulative | 180h / 505h |
| Exact baseline week span | 13–20.2 |
| Indicative release association | v0.2 candidate scope |
| Prerequisite / gate | MS-002; SPIKE-006/007 before affected work |
| Exit criteria | Required authentication, catalog and stock workflows pass integration tests |
| Evidence required | Session, revocation, SKU and stock tests |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-004

| Milestone record | Plan |
| --- | --- |
| Outcome | Complete mandatory shopping experience |
| Base effort / cumulative | 105h / 610h |
| Exact baseline week span | 20.2–24.4 |
| Indicative release association | v0.3 candidate scope |
| Prerequisite / gate | MS-003 |
| Exit criteria | Responsive storefront, discovery, product details and carts work |
| Evidence required | Responsive and cart/merge tests; no reservation at cart |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-005

| Milestone record | Plan |
| --- | --- |
| Outcome | Commerce core and verified payment workflows |
| Base effort / cumulative | 125h / 735h |
| Exact baseline week span | 24.4–29.4 |
| Indicative release association | v0.4 candidate scope |
| Prerequisite / gate | MS-004; SPIKE-004/005 and finance guards |
| Exit criteria | Checkout, online payment simulation, idempotency and reconciliation verified |
| Evidence required | Verified mock and recovery/concurrency tests |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-006

| Milestone record | Plan |
| --- | --- |
| Outcome | Fulfillment, tracking and settlement |
| Base effort / cumulative | 125h / 860h |
| Exact baseline week span | 29.4–34.4 |
| Indicative release association | v0.5 candidate scope |
| Prerequisite / gate | MS-005 |
| Exit criteria | Fulfillment lifecycle and COD settlement operate consistently |
| Evidence required | State, movement and reconciliation evidence |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-007

| Milestone record | Plan |
| --- | --- |
| Outcome | Returns, exchanges and refunds |
| Base effort / cumulative | 120h / 980h |
| Exact baseline week span | 34.4–39.2 |
| Indicative release association | v0.6 candidate scope |
| Prerequisite / gate | MS-006; eligibility and financial records |
| Exit criteria | Return, inspection, exchange and refund workflows verified |
| Evidence required | Inspection, replacement allocation, refund-cap and race tests |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-008

| Milestone record | Plan |
| --- | --- |
| Outcome | Remaining mandatory administration |
| Base effort / cumulative | 90h / 1070h |
| Exact baseline week span | 39.2–42.8 |
| Indicative release association | Toward v0.9 |
| Prerequisite / gate | Earlier identity/admin and operations |
| Exit criteria | Remaining mandatory management, settings and audit requirements implemented |
| Evidence required | Scoped role/state tests and complete requirement review |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-009

| Milestone record | Plan |
| --- | --- |
| Outcome | Quality gates and MVP deployment |
| Base effort / cumulative | 155h / 1225h |
| Exact baseline week span | 42.8–49 |
| Indicative release association | v0.9 → v1.0 candidate |
| Prerequisite / gate | MS-001–008; deployment, recovery and quality evidence |
| Exit criteria | Applicable release gates pass and public demo is operational |
| Evidence required | Staging, acceptance, owner release approval, post-release checks |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

#### MS-010

| Milestone record | Plan |
| --- | --- |
| Outcome | Documentation and portfolio presentation |
| Base effort / cumulative | 50h / 1275h |
| Exact baseline week span | 49–51 |
| Indicative release association | Portfolio evidence completion |
| Prerequisite / gate | MS-009; documentation already present for release |
| Exit criteria | Documentation, case study and portfolio evidence published |
| Evidence required | Published truthful evidence, known limits and reproduction |
| Acceptance state | Not established by this plan; record actual review, artifact and outcome in execution records |

### 6.3 Schedule interpretation

The internal COD slice reaches approximately week 13 before reserve. MS-003–008 complete the remaining mandatory
business platform; MS-009 requires the actual release gates, setup/API/operations documentation and verified public
demo; MS-010 completes portfolio case study, demonstration and retrospective. Release-critical documentation cannot
wait until MS-010. Smaller verified increments may be demonstrated with their actual limits.

Later milestones may finish mid-iteration. Overlapping relative planning windows describe rolling-wave focus, not
parallel teams or duplicated capacity. The schedule does not prove feasibility: unresolved contracts, grants and spike
outcomes can require resequencing and a documented reforecast.

## 7. Iteration Planning

### 7.1 Cycle capacity and work selection

A two-week cycle has 50 assumed productive hours. The illustrative mix is implementation 28h, testing/debugging 12h,
design/analysis 5h, documentation 3h and review/planning 2h. Actual mixes differ in foundation and system QA work.
Select the next dependency-ready mandatory slice, refine the relevant contracts and acceptance, estimate child work,
verify the increment and review actuals/risks. Quality and documentation are part of each applicable task.

#### I01 — Engineering kickoff

| Task ID | Task | Effort |
| --------- | ------------------------------------------------------ | ------- |
| I01-001 | Reconcile initial SRS, approved planning decisions and document index | 6h |
| I01-002 | Initialize Git repository and pnpm workspace | 4h |
| I01-003 | Bootstrap Next.js and NestJS applications | 4h |
| I01-004 | Runtime and framework compatibility spike | 5h |
| I01-005 | PostgreSQL, Prisma and Docker Compose foundation | 7h |
| I01-006 | Environment validation and secret handling | 3h |
| I01-007 | CI, lint, type check and test foundation | 5h |
| I01-008 | Atomic reservation concurrency spike | 6h |
| I01-009 | Shared transaction rollback spike | 5h |
| I01-010 | README, review and next iteration planning | 5h |
| **Total** | Ten tasks | **50h** |

#### I02 — Application and design foundations

| Task | Effort |
| ----------------------------------------------------- | ------- |
| Shared API response and error contracts | 5h |
| Initial identity and catalog schema design | 7h |
| Docker deployment feasibility spike | 5h |
| Initial application layouts and navigation | 7h |
| High-fidelity storefront direction and key screens | 10h |
| Design token implementation | 5h |
| Shared buttons, inputs, dialogs and status components | 7h |
| Responsive checks, documentation and review | 4h |
| **Total** | **50h** |

#### I03 — First catalog and inventory slice

| Task | Effort |
| ------------------------------------------------ | ------- |
| Minimal private development staff authentication | 8h |
| Product, category and variant schema | 7h |
| Product creation and publication vertical slice | 10h |
| Initial product editor UI | 8h |
| Stock balance and receiving workflow | 10h |
| Integration tests and review | 7h |
| **Total** | **50h** |

#### I04 — First shopping slice

| Task | Effort |
| ------------------------------------------- | ------- |
| Public catalog API | 7h |
| Homepage and product listing vertical slice | 10h |
| Product details and variant selector | 10h |
| Guest cart persistence | 8h |
| Cart UI and validation | 8h |
| Integration and responsive tests | 7h |
| **Total** | **50h** |

### 7.2 Initial iterations and current evidence

| Task | Entry dependency / scope | Required completion evidence |
| --- | --- | --- |
| I01-001 | SRS 1.0, current approved documentation package/index; [Test Plan](../07-quality/test-plan.md) is approved; execution acceptance remains separate | Confirm SRS 1.0, current document index, incorporated CR-001–008 decisions and accessible specifications; record actual effort without automatic 6h credit |
| I01-002 | Verify local OS/tools/hardware first | Git initialized, workspace definition and tracked baseline; no secrets committed |
| I01-003 | Workspace; preliminary compatible toolchain | Running minimal Next/Nest shells; no claim final dependency compatibility until SPIKE-001 |
| I01-004 | Preliminary framework setup | SPIKE-001 working build and pinned versions; loop back/revise bootstrap if incompatible |
| I01-005 | Compatible environment; DB/container access | PostgreSQL/Prisma/Docker local foundation, migration smoke and clean start |
| I01-006 | Local services/config contracts | Validated environment schema and secret-safe examples; separate local/test/demo config |
| I01-007 | Reproducible pnpm workspace; [Turborepo decision](../04-architecture/adr/README.md#adr-023) | Verify root build, lint and test tasks, failure propagation and build cache behavior before using those commands in CI |
| I01-008 | Real local PostgreSQL and test fixture | SPIKE-002 last-item concurrency result and invariant checks |
| I01-009 | Shared transaction design + DB | SPIKE-003 cross-module full rollback with injected failure |
| I01-010 | All evidence available, blockers identified | README reproduction, review of commits/checks, next ready iteration plan |

The four iteration tables contain 30 tasks totaling 200 hours, already within the base. I01–I02 cover MS-001 (100h);
I03–I04 contribute the first 100h of MS-002, leaving 125h of its base scope. I02–I04 tasks have no assigned task IDs
here. Reconcile existing scaffold and actual evidence before selecting remaining setup tasks; no automatic estimate
credit is granted.

### 7.3 Rolling-wave focus windows

| Indicative iteration window | Focus |
| ------------------- | ---------------------------------------------------- |
| 01–02 | Engineering and design foundation |
| 03–07 | Early vertical slice and COD order |
| 07–11 | Full identity, catalog and inventory requirements |
| 11–13 | Complete shopping experience |
| 13–15 | Payments, checkout hardening and commerce operations |
| 16–18 | Fulfillment and settlement |
| 18–20 | After-sales and refunds |
| 20–22 | Remaining administration and governance |
| 22–25 | System QA, security, performance and deployment |
| 25–26 | Documentation and portfolio presentation |
| Distributed reserve | Up to approximately five additional iterations |

The listed windows are indicative focus bands, not frozen child-task assignments. Reserve is approximately 5.1
cycle-equivalents, spread where uncertainty occurs. Refine I05 onward when prerequisites and learning make estimates
credible. A later parent item may supply an earlier reviewed slice; see Product Backlog dependency rules.

## 8. Resources and Budget

### 8.1 Local-first tools and machine requirements

| Category | Required resource |
| --------------------- | ------------------------------------ |
| IDE | VS Code or preferred editor |
| Runtime | Node.js 24 LTS |
| Package manager | pnpm |
| Source control | Git |
| Repository | GitHub |
| Project management | GitHub Projects |
| UI/UX design | Figma |
| Frontend | Next.js, React, Tailwind CSS |
| Backend | NestJS |
| Database | PostgreSQL and Prisma |
| Containerization | Docker and Docker Compose |
| API documentation | OpenAPI / Swagger |
| API testing | Bruno, Postman or equivalent |
| Database inspection | Prisma Studio, DBeaver or equivalent |
| Automated testing | Vitest, Supertest, Playwright |
| Performance testing | k6 |
| Accessibility testing | axe-core |
| Local email | Mailpit |
| Diagramming | Mermaid |
| Documentation | Markdown |
| CI/CD | GitHub Actions |

| Resource | Minimum practical | Preferred |
| --------- | ----------------------- | ----------------------------- |
| Processor | Modern 4-core CPU | 6–8 cores or more |
| RAM | 8 GB | 16–32 GB |
| Storage | 40 GB free SSD space | 100 GB+ free SSD space |
| OS | Windows, Linux or macOS | Docker-compatible environment |

These machine figures are planning guidance, not measured specifications of the developer’s computer. Check actual
resources and service feasibility before relying on them. Use selected stack and existing tooling first, local
mocks/mail capture and isolated PostgreSQL tests; delay persistent paid hosting until needed. Selected package
declarations do not establish clean reproduction or target performance.

### 8.2 Illustrative operating-cost allowance

| Budget category | Illustrative monthly USD allowance |
| --- | --- |
| Application host allowance | $48 |
| Object-storage allowance | $5 |
| Off-host encrypted backups | $5–12 |
| Transactional email | $0–10 |
| CI/CD allowance; usage/plan limits require verification | $0 |
| Domain — annual cost amortized monthly | $1–2 |
| **Total estimated** | **$59–77/month** |

These are retained planning allowances, not current vendor quotes, a selected hosting provider or approved
expenditure. The $59–77 range includes $1–2 monthly domain amortization. Check actual sizing, usage limits, region,
reliability and current quotes before spending; record the owner-approved cap and paid duration separately.

A separate cash-flow example assumes recurring services of $61/month excluding domain for six paid months: $61 × 6 =
$366, plus an annual domain payment of $15 gives $381. Do not add amortized domain again. Taxes, exchange-rate
charges, extra usage/bandwidth, temporary staging, hardware, internet and labor are excluded. Paid hosting duration is
not automatically the full development duration. Budget, provider, domain and actual payment period remain OI-010
decisions.

## 9. Verification and Release Acceptance

### 9.1 Continuous quality gates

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

Engineering Standards owns the ten DoR checks, fifteen DoD checks, QG-001–008 and defect severity. Apply relevant
readiness and acceptance to each slice; Phase 09 consolidates system verification rather than starting testing. Real
PostgreSQL is required for concurrency/constraints. Candidate grants and unresolved state/financial guards cannot be
bypassed for a demonstration.

### 9.2 Release pipeline and required outcomes

| Stage | Purpose / expected evidence |
| --- | --- |
| Local Development | Mock integrations and developer verification |
| Continuous Integration | Automated build, tests and static analysis |
| Staging Environment | Production-like integration and acceptance verification |
| Release Candidate | All applicable mandatory requirements reviewed |
| Portfolio Demo | Public storefront and restricted administration access |
| Post-release Verification | Monitoring, smoke tests and recovery readiness |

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

Monthly availability and accessibility/performance targets require actual recorded conditions and sufficient evidence;
no design or declaration proves them. All applicable NFR/DR/EIR and release gates remain required. Where the approved
simulation can use a deterministic mock, document sandbox limitations without claiming integration success. Public
release requires owner acceptance of actual artifacts, restore/smoke evidence and safe configuration.

### 9.3 Portfolio evidence

| Deliverable | Content |
| -------------------------- | --------------------------------------------------------- |
| Public repository | Organized and reproducible source code |
| Live demo | Working synthetic e-commerce experience |
| README | Overview, screenshots, stack and quick start |
| Architecture documentation | HLD, LLD, ADRs and design trade-offs |
| Database documentation | ERD, schema and constraints |
| API documentation | OpenAPI contracts and example operations |
| Technical case study | Problem, analysis, decisions and outcomes |
| UI/UX case study | Research, design system and usability decisions |
| Test evidence | Functional, concurrency, security and performance results |
| Demonstration video | Customer and administrative workflows |
| Project retrospective | Challenges, limitations and future improvements |

Provide attributable implemented behavior, reproducible tests and known limitations. Use synthetic or licensed assets.
Setup, architecture/API and verified operations instructions precede the public demo; portfolio case study and
retrospective use actual delivery evidence.

## 10. Tracking, Review and Change Control

### 10.1 Metrics and review cadence

| Metric | Purpose |
| --------------------------- | ---------------------------------- |
| Estimated vs actual hours | Improve effort estimation |
| Completed backlog items | Track accepted deliverables |
| Cycle time | Time from starting work to Done |
| Work in progress | Prevent multitasking overload |
| Blocked items | Identify unresolved dependencies |
| Requirement coverage | Measure implemented approved scope |
| Acceptance test coverage | Measure verified business behavior |
| Open defect severity | Assess release risk |
| Build and test success rate | Engineering health |
| Remaining effort | Forecast completion |
| Contingency consumed | Monitor schedule risk |
| Infrastructure spending | Budget control |

| Frequency | Activity | Purpose |
| ------------------------ | ------------------------------------- | -------------------------- |
| Each development session | Review next ready task | Maintain focus |
| Daily when working | Update progress and blockers | Track execution |
| Weekly | Review effort, risks and dependencies | Adjust near-term plans |
| Every two weeks | Review increment and retrospective | Improve process |
| Each milestone | Acceptance and quality review | Validate deliverable |
| Each release | Release notes and evidence | Document published outcome |

Effort-weighted accepted progress uses accepted non-duplicated baseline hours / 1,275 × 100%. Mandatory functional
acceptance uses accepted mandatory FRs / 86 × 100%. Record actual hours, revised remaining effort and reserve
consumption separately. Item count and time spent are not weighted acceptance. Do not compute an efficiency number
when scope is incomparable or actual effort is zero. If scope/denominator changes, retain the initial comparison and
explicitly approved revision.

Use one concise weekly execution view: period/iteration/milestone, accepted work, WIP/blockers, estimated/actual/
accepted/remaining effort, quality evidence, risks, decisions and next work with issue/PR links. Status labels On
Track / At Risk / Blocked require actual evidence. No current actuals are inferred by this document.

### 10.2 Replanning and scope control

Risk and Decision Register owns PR-001–015, PD-001–020 and the eight response triggers. Review the next Ready task
each session; capacity, blockers and effort weekly; increment/retrospective every two weeks; acceptance at milestone
and release boundaries. Two missed capacity iterations, more than 20% effort variance, failed integrity/security
checks, unverifiable provider behavior or cost above the approved cap trigger the corresponding review.

Scope/requirements/priority changes need a recorded request and owner decision with affected requirements, rules,
design, backlog, tests, effort, cost, risk and schedule. Routine task refinement or resequencing does not silently
change scope. Architecture changes use ADRs; action grants use explicit Authorization decisions. Update only affected
authorities and execution links; do not create another live risk or progress tracker.

## 11. Readiness and Open Planning Decisions

### 11.1 Entry and acceptance review

| Open topic | Required resolution | Latest safe point | Authority |
| --- | --- | --- | --- |
| Actual weekly capacity and target date | Confirm sustainable productive hours and optional deadline; preserve prior estimate | Before date commitments; weekly review | Owner / Plan |
| Actual budget and hardware | Verify resources and approved spending cap; choose hosting later | Machine before bootstrap, paid infra before purchase | Owner / I01 / MS-009 |
| Work package to milestone allocation | Decompose near-term tasks, avoid double counting, reconcile with estimate | Each iteration planning | [Product Backlog](product-backlog.md) / board |
| Exact dependency versions and CI commands | SPIKE-001 and ENG candidate config validation | Before finalizing bootstrap | ENG / ADR |
| Transaction, job, API and schema contracts | Verify spikes, exact DTOs, constraints and migration behavior | Before affected capability | DBD / API / SDD / ADR |
| Permission, MFA and guest access | Resolve exact candidate scope through AUT/SEC; deny until approved | Before affected endpoint or public exposure | AUT / SEC |
| Media and payment providers | Verify relevant mock/sandbox/storage capabilities; no live credentials | Before integration acceptance | SPIKE-004/007 |
| High-fidelity screens and token mapping | Progressive design, responsive/a11y checks | Affected UI DoR | UXD / DS |
| Board mechanics and task sizes | Configure fields, statuses, blocked WIP semantics and exact issue templates | Kickoff, near-term refinement | ENG / [Product Backlog](product-backlog.md) |
| Performance test model, monitoring and release evidence | Define test conditions and thresholds, run system QA/restore | [Test Plan](../07-quality/test-plan.md) / MS-009 | SRS / ENG / Test Plan |
| Commercial readiness | Separate legal and live integration decisions; excluded from portfolio release | Before any commercial launch | Owner / formal CR |

Before selecting work, identify applicable specification, design, contract, grant, technical and machine
prerequisites. Reconcile the current documentation index and [Test Plan](../07-quality/test-plan.md); verify retained
implementation evidence separately. Initial framework/concurrency/rollback spikes are work to execute or reconcile,
not already proven entry facts. Later provider, media and after-sales gates do not block unrelated safe preparation.

### 11.2 Planning review and follow-up

| ID | Impact | Planning concern | Required disposition | Responsible area |
| --- | --- | --- | --- | --- |
| DP-A01 | High | Document approval and execution acceptance are different | Use the initial Approved document baseline; retain independent implementation and release evidence. | Doc control |
| DP-A02 | High | 25h/week is assumed; actual availability, expertise and deadline unknown. | Review before assigning dates; recalculate sustainable forecast; no fabricated commitment. | Owner / I01 |
| DP-A03 | High | Three-point estimates not based on measured velocity. | Retain 910/1275/1840, track actual and re-estimate after reviews. | Plan / board |
| DP-A04 | High | 1,530h is below pessimistic 1,840h. | Reserve is not guarantee; no new scope charged to it. | Plan / [Risk and Decision Register](risk-and-decisions.md) |
| DP-A05 | Medium | 62 whole weeks vs 61.2 exact weeks and approximate months. | Show exact formula, ceiling and month convention; preserve display values. | Plan |
| DP-A06 | High | Package and milestone sums describe same 1,275h; no detailed crosswalk. | Do not add them or invent splits; assign work at rolling-wave planning. | Plan / [Product Backlog](product-backlog.md) |
| DP-A07 | High | 30h inventory decomposition and 50h spikes are embedded effort. | Tag as included; no extra hours added. | [Product Backlog](product-backlog.md) |
| DP-A08 | High | First four iteration estimates total 200h and overlap milestone hours. | 100h MS-001 + 100h early MS-002; no double count. | Plan |
| DP-A09 | Medium | Overlapping iteration windows could suggest concurrent work. | Explain partial boundaries and solo capacity; later task details not frozen. | Plan |
| DP-A10 | Medium | Gantt and critical chain lack float/task-level dependencies. | Use relative cumulative schedule; no claim formal CPM. | Plan |
| DP-A11 | High | Internal COD target could be mistaken for MVP/public release. | Private synthetic thin slice at week 13 before reserve; preserve all mandatory gates. | MS-002 |
| DP-A12 | High | Minimal staff auth is not public-ready MFA/RBAC. | Restrict to private development; complete SPIKE-006 and permission controls before exposure. | MS-002/003/SEC |
| DP-A13 | High | Marketing/reporting epics mix mandatory and deferred capabilities. | Mandatory policies/operational records remain M; defer advanced CMS/reporting by SRS. | [Product Backlog](product-backlog.md) |
| DP-A14 | High | 91 Must backlog items are not 86 Must FRs. | Map backlog to 171 requirements in Product Backlog and Traceability Matrix; never use count equality as coverage. | Product Backlog and Traceability Matrix |
| DP-A15 | Medium | Initial SRS/document preparation does not close I01-001 | Verify SRS 1.0, the package/index and [Test Plan](../07-quality/test-plan.md); reconcile actual effort and acceptance. | I01-001 |
| DP-A16 | High | Logical schema and API are approved but executable migrations/OpenAPI absent. | Resolve exact contracts and constraints at relevant DoR; no runtime claim. | I02 / feature |
| DP-A17 | High | High-fidelity designs not created by specification approval. | Progressive visual design before affected views; accessibility validation pending. | I02 / MS-009 |
| DP-A18 | High | Runtime compatibility, concurrency, rollback unproven. | SPIKE-001–003 early blockers; capture failures and ADR review. | I01 |
| DP-A19 | High | Worker retry, dedup and recovery need proof before dependent jobs. | SPIKE-005 before COD expiry/payment recovery/notification reliance. | MS-002/005 as applicable |
| DP-A20 | High | Sandbox access not proven; scope simulation may still pass via mock. | Verify capability/limits; record truthful fallback, no live activity. | SPIKE-004 |
| DP-A21 | High | S3 evidence upload and private access contracts incomplete. | SPIKE-007 and scoped media contracts before affected upload. | MS-003/007 |
| DP-A22 | High | Candidate grants and MFA recovery decisions unresolved. | No new permission from plan or board; resolve through AUT/SEC before affected actions. | SPIKE-006 |
| DP-A23 | Medium | Machine feasibility and staged bootstrap require evidence | Reconcile existing scaffold first; verify environment and complete-toolchain compatibility without duplicating setup. | I01 |
| DP-A24 | Medium | Hardware recommendations not actual device specifications. | Collect OS, memory, disk, Docker feasibility at kickoff. | I01 |
| DP-A25 | Medium | Budget allowances are not verified current prices | Check actual quotes, sizing and owner spending cap before paid infrastructure. | MS-009 / owner |
| DP-A26 | Medium | Monthly amortized domain vs annual cash example differ. | Separate $61×6+$15=$381 cash case from monthly range. | Plan |
| DP-A27 | Medium | Declared repository/CI is not full workflow acceptance | Reconcile existing manifests/workflows and verify commands, failure gates, branch rules and actual board setup. | I01 / [Product Backlog](product-backlog.md) |
| DP-A28 | High | Quality gate evidence required; no executed tests by planning. | Continuous testing, DoR/DoD and phase 09 consolidated verification; link ENG/Test Plan. | All milestones |
| DP-A29 | Medium | Issue count and elapsed time do not measure accepted scope. | Use defined accepted-effort and mandatory-FR measures; keep actual time and reserve consumption separate. | Plan / board |
| DP-A30 | High | Response triggers require replanning; no actuals yet. | Two missed iterations or >20% effort trigger review, not automatic scope cut. | [Risk and Decision Register](risk-and-decisions.md) / owner |
| DP-A31 | High | 99.5% availability cannot be proven before operating period. | Configure monitoring, measure later; distinguish target vs achieved. | MS-009/post-release |
| DP-A32 | High | MS-010 documentation could conflict with release docs required MS-009. | Required setup/API/ops docs before public release; portfolio enhancements after. | MS-009/010 |
| DP-A33 | Medium | Planning artifacts need distinct ownership | Use plan, backlog, risk/decisions, RTM and Test Plan responsibilities; avoid duplicate live trackers. | Doc control |
| DP-A34 | High | Enhancement effort is separate 180–300h and preliminary. | Do not include in 1,530h MVP or pull into iteration without CR. | v1.1/v1.2 |
| DP-A35 | High | Public demo could be mistaken for commercial readiness. | Synthetic data, no real payment or live courier; legal/provider verification outside portfolio. | Release gate |
| DP-A36 | Medium | Planning decisions are approved baseline assumptions, not implementation evidence. | Preserve all 20 PD; register future changes and open decisions separately. | [Risk and Decision Register](risk-and-decisions.md) |

DP-A01–DP-A36 identify planning constraints and follow-up, not observed software defects. Project Owner is
accountable; each named gate applies before its affected commitment or capability. Record material reforecast/decision
outcomes with evidence in the Risk and Decision Register and execution records.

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
| [Product Backlog](product-backlog.md) | Epics, items, acceptance and dependency refinement |
| [Risk and Decision Register](risk-and-decisions.md) | Risks, decisions, open issues and evidence gates |

[Test Plan](../07-quality/test-plan.md) is the approved Phase 07 verification strategy. Test Specifications, Test
Report, Deployment Guide, Operations Guide, Release Checklist, Developer Guide, Admin User Guide, Case Study and
Retrospective require the relevant later design, implementation or observed evidence. Refer to the
[documentation register](../README.md) for preparation status.
