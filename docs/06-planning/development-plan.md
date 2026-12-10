# SHAAJ — Development Plan

| Field | Value |
| --- | --- |
| Document ID | SHAAJ-PMP-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner / solo developer (Nirob) |
| Historical planning date | 9 December 2026 |
| Project type | Self-initiated software engineering portfolio project |
| Source baseline | Original Phases 01–07; Documents 01–16 approved; Document 17 blueprint approved |
| Repository path | `docs/06-planning/development-plan.md` |
| Development approach | Iterative and incremental, Kanban, two-week planning cycles |
| Tracking platform | GitHub Issues & Projects (planned; not initialized by this document) |

## Contents

- [SHAAJ — Development Plan](#shaaj--development-plan)
  - [Contents](#contents)
  - [00. Document Control](#00-document-control)
    - [Purpose and authority](#purpose-and-authority)
    - [Authoritative document map](#authoritative-document-map)
    - [Lean maintenance model](#lean-maintenance-model)
  - [01. Project Execution Overview](#01-project-execution-overview)
  - [02. Development Methodology and Responsibilities](#02-development-methodology-and-responsibilities)
  - [03. Planning Assumptions and Constraints](#03-planning-assumptions-and-constraints)
  - [04. Scope and Release Strategy](#04-scope-and-release-strategy)
    - [Scope boundaries](#scope-boundaries)
    - [Early internal vertical slice (MS-002)](#early-internal-vertical-slice-ms-002)
    - [Scope control](#scope-control)
  - [05. Work Breakdown Structure](#05-work-breakdown-structure)
  - [06. Backlog and Execution Management](#06-backlog-and-execution-management)
    - [Representative decomposition: BL-028](#representative-decomposition-bl-028)
  - [07. Technical Spike Plan](#07-technical-spike-plan)
  - [08. Effort and Capacity Planning](#08-effort-and-capacity-planning)
    - [Three-point estimation](#three-point-estimation)
    - [Contingency and timeline](#contingency-and-timeline)
    - [Capacity comparison](#capacity-comparison)
    - [Forecast and reserve management (proposed procedure)](#forecast-and-reserve-management-proposed-procedure)
    - [Deferred enhancement effort](#deferred-enhancement-effort)
  - [09. Milestones and Relative Schedule](#09-milestones-and-relative-schedule)
    - [Milestone exit conditions (original)](#milestone-exit-conditions-original)
    - [Cumulative effort and delivery gates (derived/proposed)](#cumulative-effort-and-delivery-gates-derivedproposed)
  - [10. Iteration Planning and Rolling-Wave Roadmap](#10-iteration-planning-and-rolling-wave-roadmap)
    - [I01 — Engineering kickoff](#i01--engineering-kickoff)
    - [I02 — Application and design foundations](#i02--application-and-design-foundations)
    - [I03 — First catalog and inventory slice](#i03--first-catalog-and-inventory-slice)
    - [I04 — First shopping slice](#i04--first-shopping-slice)
    - [I01 evidence and prerequisites (derived/proposed, not accepted work)](#i01-evidence-and-prerequisites-derivedproposed-not-accepted-work)
    - [Remaining roadmap (original relative iteration windows)](#remaining-roadmap-original-relative-iteration-windows)
  - [11. Dependencies and Critical Path](#11-dependencies-and-critical-path)
    - [Dependency gates (source-supported elaboration)](#dependency-gates-source-supported-elaboration)
  - [12. Resource and Budget Planning](#12-resource-and-budget-planning)
    - [Development resources](#development-resources)
    - [Historical hosting reference](#historical-hosting-reference)
  - [13. Quality Management and Engineering Workflow](#13-quality-management-and-engineering-workflow)
  - [14. Governance, Risk, Tracking and Review](#14-governance-risk-tracking-and-review)
    - [Risk and change governance](#risk-and-change-governance)
    - [Tracking and metrics](#tracking-and-metrics)
    - [Review cadence](#review-cadence)
  - [15. Release and Portfolio Acceptance](#15-release-and-portfolio-acceptance)
    - [Release pipeline (source)](#release-pipeline-source)
    - [Portfolio deliverables](#portfolio-deliverables)
  - [16. Development Readiness, Approval and Maintenance](#16-development-readiness-approval-and-maintenance)
    - [Readiness gates and current disposition](#readiness-gates-and-current-disposition)
    - [Open planning and technical decisions](#open-planning-and-technical-decisions)
  - [Appendix A — Source Reconciliation and Audit](#appendix-a--source-reconciliation-and-audit)
    - [A.1 Source coverage](#a1-source-coverage)
    - [A.2 Audit findings and follow-up disposition](#a2-audit-findings-and-follow-up-disposition)
    - [A.3 Original register handoffs](#a3-original-register-handoffs)
    - [A.4 Verification summary](#a4-verification-summary)

<a id="section-00-document-control"></a>

## 00. Document Control

### Purpose and authority

The delivery plan sequences work for one developer, from the first internal COD purchase through the portfolio release.
It retains the Phase 07 estimates and milestones. Compare actual effort with those estimates at each iteration review.

**Baseline** identifies retained source-approved scope, planning practices or design selections. An approved estimate is
still an estimate. **Derived** identifies arithmetic or interpretation supported by the baseline. **Proposed**
identifies an operational refinement that requires confirmation where it affects an existing decision or gate. **Open**
identifies an unresolved assumption, decision or verification requirement. Document approval does not grant application
permissions, establish technical feasibility, approve expenditure, publish a version or certify any implementation as
done.

### Authoritative document map

The source register is `SHAAJ.md` (original conversation transcript; physical line references in Appendix A). Maintain
business rules and requirements in their existing owners; avoid copying their normative content into issues or multiple
planning files. The following links are relative to this plan. The 16 preceding documents have been explicitly approved
in the documentation workflow; earlier review headers inside those files have not been silently changed.

| Document | Authority | Location |
| --- | --- | --- |
| 01 | Product charter | [01-product/project-charter.md](../01-product/project-charter.md) |
| 02 | Business requirements | [01-product/business-requirements.md](../01-product/business-requirements.md) |
| 03 | Business rules | [01-product/business-rules.md](../01-product/business-rules.md) |
| 04 | SRS v1.1; scope and acceptance authority | [02-requirements/srs.md](../02-requirements/srs.md) |
| 05 | System analysis | [03-system-analysis/system-analysis.md](../03-system-analysis/system-analysis.md) |
| 06 | Use cases | [03-system-analysis/use-cases.md](../03-system-analysis/use-cases.md) |
| 07 | Workflows and state machines | [03-system-analysis/workflows.md](../03-system-analysis/workflows.md) |
| 08 | Authorization; sole grant authority | [03-system-analysis/authorization.md](../03-system-analysis/authorization.md) |
| 09 | Software design | [04-architecture/software-design.md](../04-architecture/software-design.md) |
| 10 | Database design | [04-architecture/database-design.md](../04-architecture/database-design.md) |
| 11 | API design | [04-architecture/api-design.md](../04-architecture/api-design.md) |
| 12 | Security design | [04-architecture/security-design.md](../04-architecture/security-design.md) |
| 13 | Architecture decisions | [04-architecture/adr/README.md](../04-architecture/adr/README.md) |
| 14 | Engineering standards; DoR/DoD, workflow, tests and CI | [04-architecture/engineering-standards.md](../04-architecture/engineering-standards.md) |
| 15 | UI/UX specification | [05-design/ui-ux-specification.md](../05-design/ui-ux-specification.md) |
| 16 | Design system | [05-design/design-system.md](../05-design/design-system.md) |

### Lean maintenance model

| Owner | Responsibility | Disposition |
| --- | --- | --- |
| Development Plan (17) | Relative schedule, estimates, milestone gates and planning policy | This document; revise only on approved plan change |
| `docs/06-planning/product-backlog.md` (18) | EP/BL register, acceptance references, dependency and near-term issue breakdown | Pending; original source §§7.11–7.14 governs handoff |
| `docs/06-planning/risk-and-decisions.md` (19) | PR/PD register, open decisions, risk response and change history | Pending; §§7.45–7.47, 7.55 |
| `docs/02-requirements/traceability-matrix.md` (20) | End-to-end requirement/design/implementation/test references | Pending |
| `docs/07-quality/test-plan.md` (21) | Verification strategy, environments, execution and evidence requirements | Pending |
| ENG / repository configuration | Normative engineering practices and verified executable commands | ENG approved; configuration pending |
| GitHub Issues/Projects | Live task state, estimates/actuals, assigned iteration, blockers and links to evidence | Planned; not a live board |
| Root `README.md` | Navigation, quick start and repository index | Verify/create at kickoff |
| Future operational and portfolio guides | Actual deployment, recovery, release and portfolio evidence | Implement and maintain when relevant |

If a planning interpretation conflicts with SRS/BRP, AUT or a design specification, record the conflict and resolve it
with the authoritative owner before affected work. Do not change the requirement or grant a permission in this plan.
Only affected artifacts need changes; track decisions and links rather than duplicating ongoing issue status. Version
history: v1.0 consolidates original PMP after blueprint approval; no re-estimation or implementation verification was
performed.

<a id="section-01-project-execution-overview"></a>

## 01. Project Execution Overview

SHAAJ is a single-brand, inventory-led, Bangladesh-only fashion e-commerce portfolio platform. It covers a customer
storefront and an administrative system for catalog, inventory, orders, payment, fulfillment, returns, refunds and
governance. It uses synthetic data, BDT and simulated payment/courier operations. It is not a commercial launch plan.
The intended engineering demonstration is concurrency-safe inventory, recoverable payment workflows and auditable
business operations.

Success is a sequence of accepted working increments followed by a verified portfolio MVP and truthful portfolio
evidence. The early thin COD purchase is an internal integration target, not a full release. Development progress is
accepted requirement and effort evidence, not documentation approval or elapsed time.

| Baseline item | Quantity / state | Interpretation |
| --- | --- | --- |
| Functional requirements | 100: 86 M, 11 S, 3 C | All 86 mandatory FRs for v1.0 unless formally amended |
| SRS requirements | 171: 100 FR, 50 NFR, 15 DR, 6 EIR | Applicable non-functional, data and interface obligations also gate release |
| Business rules / logical views | 45 / 56 | Rules and logical interfaces are not implemented feature counts |
| Epics / backlog | 20 / 101 | 91 M, 7 S, 3 C project items; not one-to-one FRs |
| WBS / work-package estimates | 9 / 11 | Different decompositions of one project effort |
| Milestones / spikes | 10 / 8 | Technical experiments and distributed reserve are included in plan |
| Project risks / planning decisions | 15 / 20 | Retain original PR/PD registers in Doc 19 |
| Prior specifications | 16 approved | Logical baseline, not executable implementation |

Planning summary: 1,275h base, 255h distributed contingency, 1,530h planned, 25h/week assumed, 62 whole weeks
(approximately 14 months). Target internal COD demo around week 13 before contingency. No fixed calendar deadline or
actual progress measurement is asserted. The first four iterations are detailed; later decomposition is rolling-wave.
Source: §§7.2–7.3, 7.56–7.58.

<a id="section-02-development-methodology-and-responsibilities"></a>

## 02. Development Methodology and Responsibilities

Selected methodology: Hybrid Agile, specifically iterative and incremental delivery combined with Kanban and two-week
planning cycles. This is not formal Scrum: there is one developer, no separate Scrum Master, team or independent Product
Owner organization. Each iteration should produce a reviewable increment or a verified technical outcome. Refine design,
implement, test and update documentation together; do not wait until Phase 09 to test.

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

The twelve roles are responsibilities of one person, not staffing allocations. Do not plan multiple full-capacity
parallel workstreams. The owner switches roles as needed: analyst/design responsibility clarifies acceptance, developer
implements, QA verifies, and owner accepts evidence. Self-review cannot be represented as independent review; use
automated checks, structured PR review, real integration tests and external feedback where feasible. Limit active
implementation to one item and awaiting review to two. If blocked, record the dependency and reconsider the next ready
item; exact blocked-item WIP treatment remains a proposed board convention for kickoff. Review readiness each session,
effort/risks weekly, and increment plus retrospective every two weeks. The detailed review cadence is in §14; ENG
governs branch, test and review practices.

<a id="section-03-planning-assumptions-and-constraints"></a>

## 03. Planning Assumptions and Constraints

| Parameter | Proposed baseline |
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
| Schedule start | Relative to Phase 07 approval |

These are the original planning assumptions, not confirmed personal availability or a commitment to a deadline.
Productive effort includes design, coding, testing, debugging, documentation and review. The relative schedule starts at
actual execution after baseline approval and kickoff prerequisites; the original reference is Phase 07 approval, not a
calendar start imposed by the document. Confirm available time, technical experience, actual hardware, spending cap and
any target completion date. Reforecast as actual experience becomes available, retaining the historic baseline and
recording the reason. One person performs all roles; avoid counting simultaneous work as additional capacity. Live
payments, live courier dispatch and commercial readiness are outside the portfolio release. No timesheets or hardware
details have been inferred.

<a id="section-04-scope-and-release-strategy"></a>

## 04. Scope and Release Strategy

The [SRS](../02-requirements/srs.md) §3 is authoritative: v1.0 must satisfy 86 mandatory FRs plus applicable NFR, DR,
EIR and quality gates unless formally amended. The 11 Should and 3 Could FRs remain deferred, not deleted. Required
policy management, collections, delivery settings, operational notifications, transaction records and audit remain
mandatory even when advanced CMS, campaigns, coupons and analytics are deferred. The ten proposed version labels are not
published software versions.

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

### Scope boundaries

The fifteen OSR exclusions are distinct from the fourteen deferred S/C FRs. They remain outside the current portfolio baseline:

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

### Early internal vertical slice (MS-002)

1. Authorized administrator creates a product and variant.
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

### Scope control

Do not insert new discretionary features directly into the current iteration. Record a change request, affected
requirements/rules/design/tests, effort and risks; obtain owner approval, rejection or deferral. Removing or deferring
an approved mandatory capability is also a documented change. Update the affected records and schedule only after
approval. Use §14 for review and forecast consequences. Release associations in §09 are proposed, not an approved new
version sequence.

<a id="section-05-work-breakdown-structure"></a>

## 05. Work Breakdown Structure

The WBS defines deliverables, not an independent budget. Its nine original level-one packages and 26 child deliverables
are retained below. Evidence and milestone associations are source-supported elaborations, not newly allocated hours.

| WBS | Original name | Source child deliverables | Exit evidence (derived) | Proposed milestone link |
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

The WBS, epics/backlog, 11 effort packages and milestone estimates are different decompositions of the same delivery
effort. Do not sum across them. Exact allocation of work-package hours to milestones and child tasks remains open for
rolling-wave refinement. Product design progresses ahead of affected UI work; quality and documentation are continuous
deliverables, not work deferred until the final milestone. Marketing/report enhancement scope never replaces mandatory
settings, policy, records and audit.

<a id="section-06-backlog-and-execution-management"></a>

## 06. Backlog and Execution Management

Source hierarchy: initiative → epic → feature → user story → development task → test case. The original 20 epics
(EP-001–020) and 101 backlog items (BL-001–101) are the handoff to Document 18, which will preserve exact titles,
priorities and associations. This plan does not duplicate the complete register. Document 20 will own full traceability
against the 171 SRS requirements, with applicability and deferred work recorded.

| Source range | Count | Priority | Planning handoff |
| --- | --- | --- | --- |
| BL-001–091 | 91 | Must | Project work includes documentation and spikes, not 91 mandatory FRs |
| BL-092–098 | 7 | Should | 11 Should FRs grouped in seven source items |
| BL-099–101 | 3 | Could | Three optional FRs |

The original 91 mandatory project items include foundation, spikes, verification and documentation. They must not be
equated with 86 mandatory FRs. Prioritize dependency-ready mandatory slices; defer S/C scope. A short-term issue should
identify backlog and requirement IDs, relevant BR/INV/UC references, acceptance evidence, estimate, dependency,
iteration, milestone, type/module, actual effort and status. The
[Engineering Standards](../04-architecture/engineering-standards.md) §§09, 12 and Appendix A govern issue and PR
practices. Configure the board at kickoff, not in this Markdown file.

| State | Operational meaning (source-supported elaboration) |
| --- | --- |
| Backlog | Identified, not yet ready or selected |
| Ready | Definition of Ready met; prerequisites managed |
| In Progress | Current implementation or technical experiment; maximum one active item |
| Review / Testing (`Review`) | Work awaiting review or verification; maximum two |
| Done | Applicable DoD and acceptance evidence satisfied, integrated to main |
| Blocked | Dependency, decision or failure prevents progression; explicit blocker, owner and next action |

Proposed mechanics: use issue links instead of repeated status tables; count active work consistently, keep blocked work
visible, and settle treatment of blocked items in WIP at kickoff. A commit, elapsed estimate or document approval is not
sufficient evidence of Done. Initial source board is illustrative only.

### Representative decomposition: BL-028

The original atomic inventory reservation example demonstrates task granularity. The nine task estimates total 30h,
included within the base inventory effort (not a separate allowance).

| Task ID | Development task | Estimated effort |
| ------------ | ----------------------------------------------- | ---------------- |
| TASK-INV-001 | Finalize stock balance and reservation schema | 3h |
| TASK-INV-002 | Create database constraints and indexes | 2h |
| TASK-INV-003 | Implement atomic conditional stock update | 4h |
| TASK-INV-004 | Implement multi-SKU transaction orchestration | 5h |
| TASK-INV-005 | Integrate stock movement records | 3h |
| TASK-INV-006 | Implement stock-related domain errors | 2h |
| TASK-INV-007 | Write concurrent reservation integration tests | 5h |
| TASK-INV-008 | Verify rollback and idempotency behavior | 4h |
| TASK-INV-009 | Document contracts and implementation decisions | 2h |
| **Total** | | **30h** |

This decomposition is a reference; validate against the actual DB constraints, concurrent reservation spike,
authorization and transaction contracts before execution. Refine near-term tasks only; retain original high-level
backlog IDs and defer detailed later iterations until dependencies and estimates are better understood.

<a id="section-07-technical-spike-plan"></a>

## 07. Technical Spike Plan

Eight timeboxed experiments validate the selected architecture. Every experiment records the question, pinned
environment, commands, reproducible observation, tests, pass/fail/blocked conclusion and affected ADR or decision.
Expiry of the timebox is not a pass. An unsuccessful spike blocks only dependent capabilities and prompts a recorded
decision or replan.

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

| Spike | Source / proposed placement | Gate | Evidence elaboration (derived) | Unresolved condition |
| --- | --- | --- | --- | --- |
| SPIKE-001 | I01-004 | Before committing final runtime/toolchain configuration | Pinned dependency build, install, startup, recorded versions | ADR stack selections; exact versions remain open |
| SPIKE-002 | I01-008 | Before implementing reservation and checkout | Real PostgreSQL last-item race, stock invariants and failure outcome | DBD/WFS; no in-memory-only substitute |
| SPIKE-003 | I01-009 | Before cross-module atomic order/financial writes | Injected failure proves rollback of every affected record | SDD/DBD; transaction context not verified |
| SPIKE-004 | Before payment integration (MS-005) | Before claiming sandbox support | Provider capability, verification and mismatch/unknown handling; documented access limitation | Mock satisfies simulation if sandbox unavailable; do not claim tested sandbox |
| SPIKE-005 | Before durable jobs needed by affected slice | Before COD expiry, notification/payment recovery and worker-dependent release | Restart, duplicate delivery, lease/retry/recovery evidence | Exact job lease/retry design remains open |
| SPIKE-006 | Before full identity and any public privileged exposure | Before relying on sessions, MFA or grants | Audience separation, revocation, scope denial, MFA demonstration | SEC/AUT; no candidate grant activated |
| SPIKE-007 | Before affected public/private media work | Before product/evidence upload capability considered complete | Public/private access, size/type validation, signed URL policy | DBD/API/SEC; private evidence access unresolved |
| SPIKE-008 | I02, deployment feasibility | Before deployment/recovery reliance | Container startup, migration and health check evidence | Production sizing/host selection still unverified |

SPIKE-001–003 total 16h inside I01. SPIKE-008 is 5h within I02. Remaining four total 29h in affected feature work. The
entire 50h is already included in 1,275h. Placement beyond the first two iterations is proposed and dependency-driven.
No spike has been executed by this document. Keep exact runtime versions, transaction behavior, job recovery,
session/revocation, media and provider decisions open until relevant evidence exists. Do not substitute mocked DB
concurrency for the real PostgreSQL proof, or claim sandbox capability based solely on an adapter definition.

<a id="section-08-effort-and-capacity-planning"></a>

## 08. Effort and Capacity Planning

### Three-point estimation

Optimistic assumes work is easier than expected; most likely assumes normal development and debugging; pessimistic
allows significant rework, learning and integration difficulty. These are experience-based planning estimates, not
measured velocity, statistical bounds or a PERT forecast. Refine bottom-up as tasks become ready. Most-likely effort is
the base budget. Feature-level testing, debugging, documentation and spikes are already included.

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

### Contingency and timeline

- Original base effort = 1,275h; contingency = 1,275 × 20% = 255h; total planned = 1,530h.
- At assumed 25h/week: base = 51 weeks; total = 61.2 weeks → 62 whole weeks; at 50h per two-week cycle, 30.6 → 31
  cycles. Approximate months = 61.2 / 4.345 ≈ 14.1 (source approximately 14 months).
- Reserve is distributed for estimation errors, learning, debugging, integration and approved architecture rework. It is
  not an optional-feature budget or a separate milestone. Pessimistic base 1,840h exceeds 1,530h: the reserve is not a
  guaranteed upper bound.

The following derived comparison applies the same 20% reserve to each estimate for illustration only, not a revised budget.

| Scenario | Base h | 20% reserve h | Planned h | Weeks at 25h (exact) | Ceiling weeks |
| --- | --- | --- | --- | --- | --- |
| Optimistic | 910 | 182 | 1092 | 43.68 | 44 |
| Most likely | 1275 | 255 | 1530 | 61.2 | 62 |
| Pessimistic | 1840 | 368 | 2208 | 88.32 | 89 |

### Capacity comparison

Original source display (rounded):

| Weekly availability | Estimated duration |
| ------------------- | ----------------------- |
| 10 hours | 153 weeks / 35 months |
| 15 hours | 102 weeks / 23.5 months |
| 20 hours | 77 weeks / 17.6 months |
| 25 hours | 62 weeks / 14.1 months |
| 30 hours | 51 weeks / 11.7 months |
| 35 hours | 44 weeks / 10.1 months |
| 40 hours | 39 weeks / 8.8 months |

Derived formula check: planned weeks = 1,530 / weekly productive hours; whole weeks = ceiling of exact weeks;
approximate months use the unrounded weeks divided by 4.345; iteration count = ceiling of weeks / 2.

| Hours/week | Planned weeks exact | Whole weeks (ceiling) | Months approx. (unrounded weeks / 4.345) | Two-week cycles (ceiling) |
| --- | --- | --- | --- | --- |
| 10 | 153.0 | 153 | 35.2 | 77 |
| 15 | 102.0 | 102 | 23.5 | 51 |
| 20 | 76.5 | 77 | 17.6 | 39 |
| 25 | 61.2 | 62 | 14.1 | 31 |
| 30 | 51.0 | 51 | 11.7 | 26 |
| 35 | 43.71 | 44 | 10.1 | 22 |
| 40 | 38.25 | 39 | 8.8 | 20 |

### Forecast and reserve management (proposed procedure)

At weekly review, record accepted baseline effort, actual hours spent, current bottom-up remaining estimate and approved
contingency consumption separately. Baseline remaining = 1,275h minus accepted original base estimates. Do not equate
actual hours with completed scope. Update projected completion using remaining estimated effort, unconsumed reserve
applicable to future uncertainty and observed sustainable productive hours; avoid counting already included rework or
reserve twice. Report forecast and original baseline side by side. Re-estimate when two iterations miss capacity or
effort exceeds baseline by more than 20%; document any change to scope or budget. Do not invent a completion date from
the current calendar. No velocity is established yet.

### Deferred enhancement effort

These source estimates are outside the 1,530h MVP plan. They are preliminary and must be re-estimated before v1.1/v1.2.

| Enhancement work | Estimated effort |
| --------------------------------- | ---------------- |
| Saved addresses and support notes | 20–30h |
| Low-stock notifications | 10–20h |
| Coupons and campaigns | 40–65h |
| Dynamic homepage CMS | 20–35h |
| Reports and financial dashboards | 50–85h |
| Wishlist, CSV export and reviews | 40–65h |
| **Total** | **180–300h** |

Do not pull deferred work into v1.0 without formal scope change. Do not add the inventory decomposition, spike
timeboxes, iteration estimates, milestone estimates or WBS again to 1,275h; they are included views.

<a id="section-09-milestones-and-relative-schedule"></a>

## 09. Milestones and Relative Schedule

Milestone targets are relative to actual execution start, at assumed 25 productive hours/week, before distributed
contingency. Original milestone labels, hours and target weeks:

| Milestone | Deliverable | Base effort | Target week\* |
| --------- | ---------------------------------------------------- | ----------- | ------------- |
| MS-001 | Foundation and first design components | 100h | 4 |
| MS-002 | Thin end-to-end COD purchase demonstration | 225h | 13 |
| MS-003 | Complete identity, catalog and inventory foundations | 180h | 21 |
| MS-004 | Complete mandatory shopping experience | 105h | 25 |
| MS-005 | Commerce core and verified payment workflows | 125h | 30 |
| MS-006 | Fulfillment, tracking and settlement | 125h | 35 |
| MS-007 | Returns, exchanges and refunds | 120h | 40 |
| MS-008 | Remaining mandatory administration | 90h | 43 |
| MS-009 | Quality gates and MVP deployment | 155h | 49 |
| MS-010 | Documentation and portfolio presentation | 50h | 51 |
| Reserve | Distributed contingency | 255h | Up to 62 |

### Milestone exit conditions (original)

| Milestone | Exit criteria |
| --------- | ---------------------------------------------------------------------------- |
| MS-001 | Development services run, CI passes, initial design tokens ready |
| MS-002 | One complete demo COD purchase creates a valid order and reservation |
| MS-003 | Required authentication, catalog and stock workflows pass integration tests |
| MS-004 | Responsive storefront, discovery, product details and carts work |
| MS-005 | Checkout, online payment simulation, idempotency and reconciliation verified |
| MS-006 | Fulfillment lifecycle and COD settlement operate consistently |
| MS-007 | Return, inspection, exchange and refund workflows verified |
| MS-008 | Remaining mandatory management, settings and audit requirements implemented |
| MS-009 | Applicable release gates pass and public demo is operational |
| MS-010 | Documentation, case study and portfolio evidence published |

### Cumulative effort and delivery gates (derived/proposed)

The exact week span and cumulative hours are arithmetic from the original most-likely milestone estimates. Release
association, predecessor and evidence emphasis are proposed reconciliations of the approved baseline. They do not imply
independent teams or fixed version tags.

| Milestone | Base h | Cumulative h | Exact relative week span | Source target week | Proposed release association | Scope emphasis | Predecessor / gate | Evidence emphasis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MS-001 | 100 | 100 | 0–4 | 4 | v0.1 foundation | Running services, CI, early spikes and initial design tokens | I01/I02; SPIKE-001–003 | Reproducible clean setup + spike evidence |
| MS-002 | 225 | 325 | 4–13 | 13 | Internal COD demo (not a published release) | Product/variant, stock receipt, discovery/cart, guest order, reservation, authorized confirmation | MS-001; narrow product/stock/cart paths | Synthetic end-to-end test and private review; no public admin |
| MS-003 | 180 | 505 | 13–20.2 | 21 | v0.2 candidate scope | Complete mandatory identity/catalog/inventory | MS-002; SPIKE-006/007 before affected work | Session, revocation, SKU and stock tests |
| MS-004 | 105 | 610 | 20.2–24.4 | 25 | v0.3 candidate scope | Remaining mandatory shopping and account-cart merge | MS-003 | Responsive and cart/merge tests; no reservation at cart |
| MS-005 | 125 | 735 | 24.4–29.4 | 30 | v0.4 candidate scope | Checkout, payment attempts, reconciliation, COD expiry | MS-004; SPIKE-004/005 and finance guards | Verified mock and recovery/concurrency tests |
| MS-006 | 125 | 860 | 29.4–34.4 | 35 | v0.5 candidate scope | Dispatch/handover, tracking, delivery exceptions, collection/settlement | MS-005 | State, movement and reconciliation evidence |
| MS-007 | 120 | 980 | 34.4–39.2 | 40 | v0.6 candidate scope | Return, inspection, exchange and refunds | MS-006; eligibility and financial records | Inspection, replacement allocation, refund-cap and race tests |
| MS-008 | 90 | 1070 | 39.2–42.8 | 43 | Toward v0.9 | Remaining mandatory admin, settings, policy, audit | Earlier identity/admin and operations | Scoped role/state tests and complete requirement review |
| MS-009 | 155 | 1225 | 42.8–49 | 49 | v0.9 → v1.0 candidate | All applicable mandatory scope and release gates | MS-001–008; deployment, recovery and quality evidence | Staging, acceptance, owner release approval, post-release checks |
| MS-010 | 50 | 1275 | 49–51 | 51 | Portfolio evidence completion | Technical docs, case study, demo and retrospective | MS-009; documentation already present for release | Published truthful evidence, known limits and reproduction |

All ten milestones total 1,275h. Reserve is 255h and may move any milestone; the overall forecast is 62 weeks. The
original Gantt visual is represented by the relative spans above rather than a fabricated calendar chart. Week 13 is an
internal COD target before reserve, not MVP. Exit requires accepted evidence and applicable gates, not spent hours.
MS-009 includes mandatory setup, architecture, API and operational documentation before release; MS-010 extends the
portfolio presentation, case study and retrospective rather than postponing release-critical docs. Demonstrate smaller
verified engineering achievements along the way without overstating their scope or publication readiness.

<a id="section-10-iteration-planning-and-rolling-wave-roadmap"></a>

## 10. Iteration Planning and Rolling-Wave Roadmap

At 25h/week, two weeks provide an assumed 50 productive hours. Source routine allocation: implementation 28h,
testing/debugging 12h, design/analysis 5h, documentation 3h, review/planning 2h. This is illustrative; foundation and
system QA have different mixes. Each iteration selects dependency-ready work against the DoR, decomposes manageable
issues, verifies acceptance and reviews actuals, risks and blockers. Use only one active implementation item.

### I01 — Engineering kickoff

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

### I02 — Application and design foundations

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

### I03 — First catalog and inventory slice

| Task | Effort |
| ------------------------------------------------ | ------- |
| Minimal private development staff authentication | 8h |
| Product, category and variant schema | 7h |
| Product creation and publication vertical slice | 10h |
| Initial product editor UI | 8h |
| Stock balance and receiving workflow | 10h |
| Integration tests and review | 7h |
| **Total** | **50h** |

### I04 — First shopping slice

| Task | Effort |
| ------------------------------------------- | ------- |
| Public catalog API | 7h |
| Homepage and product listing vertical slice | 10h |
| Product details and variant selector | 10h |
| Guest cart persistence | 8h |
| Cart UI and validation | 8h |
| Integration and responsive tests | 7h |
| **Total** | **50h** |

These four source tables total 200h (30 task rows, four × 50h), part of the base effort. I02–I04 have no source task
IDs; do not fabricate them. I01–02 cover the 100h MS-001, I03–04 the first 100h of MS-002. Remaining MS-002 base effort
is 125h (derived); future detailed I05–07 assignments remain open.

### I01 evidence and prerequisites (derived/proposed, not accepted work)

| Original task | Entry dependency / scope | Proposed completion evidence |
| --- | --- | --- |
| I01-001 | Approved prior documents; remaining Doc 17–21 and index | Confirm consolidated SRS v1.1, current doc index, approved change history and accessible repo docs; record actual effort without automatic 6h credit |
| I01-002 | Verify local OS/tools/hardware first | Git initialized, workspace definition and tracked baseline; no secrets committed |
| I01-003 | Workspace; preliminary compatible toolchain | Running minimal Next/Nest shells; no claim final dependency compatibility until SPIKE-001 |
| I01-004 | Preliminary framework setup | SPIKE-001 working build and pinned versions; loop back/revise bootstrap if incompatible |
| I01-005 | Compatible environment; DB/container access | PostgreSQL/Prisma/Docker local foundation, migration smoke and clean start |
| I01-006 | Local services/config contracts | Validated environment schema and secret-safe examples; separate local/test/demo config |
| I01-007 | Reproducible pnpm workspace; [Turborepo decision](../04-architecture/adr/README.md#adr-023) | Verify root build, lint and test tasks, failure propagation and build cache behavior before using those commands in CI |
| I01-008 | Real local PostgreSQL and test fixture | SPIKE-002 last-item concurrency result and invariant checks |
| I01-009 | Shared transaction design + DB | SPIKE-003 cross-module full rollback with injected failure |
| I01-010 | All evidence available, blockers identified | README reproduction, review of commits/checks, next ready iteration plan |

I01 ordering is a plan, not a rigid dependency graph: verify the local environment before initialization; preliminary
bootstrap may support SPIKE-001 but finalize versions after evidence. I01-001 retains 6h estimate although SRS v1.1 is
approved: the exported documentation package includes the index and approval history. Record actual effort, local
workspace verification and owner acceptance separately. Do not automatically credit all 6h. I02 includes SPIKE-008 and
design foundation; executable schema/API and outstanding design work still require implementation. I03 must remain
private with constrained staff auth; before affected authentication or media capabilities, validate relevant
SPIKE-006/007 or restrict fixtures and document a later mandatory verification gate. I04 carts never reserve inventory.
Carry failures or unresolved gates into the next planning review without weakening requirements.

### Remaining roadmap (original relative iteration windows)

| Iteration window\* | Focus |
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

The source windows overlap where milestones finish mid-iteration; they do not assume concurrent teams. MS-002 reaches
week 13 within I07. Distributed reserve corresponds to approximately five additional cycles (5.1 cycle-equivalents)
rather than a fixed scheduled block. After each review, choose the next small vertical slice, reconcile scope and
estimate with the relevant milestone, and update live issues. No later task assignments, exact dates or completed
iteration status are asserted.

<a id="section-11-dependencies-and-critical-path"></a>

## 11. Dependencies and Critical Path

The original dependency matrix identifies required predecessors. It is a logical dependency chain, not a computed
critical-path-method schedule with task-level durations, float or resource levelling.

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

### Dependency gates (source-supported elaboration)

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

A blocked dependency prevents affected capability progression, not necessarily unrelated private preparation. Prioritize
the next dependency-ready work item; reforecast if the sequence shifts. Logical dependency and solo capacity constrain
progress. The Mermaid diagram is textual, not rendering-validated; no computed CPM or parallel staffing claim.

<a id="section-12-resource-and-budget-planning"></a>

## 12. Resource and Budget Planning

### Development resources

Use the selected architecture stack and recommended tools below. Exact pinned dependencies and commands remain subject
to SPIKE-001 and ENG. No additional mandatory framework is selected by this plan.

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

Hardware figures are recommendations, not verified specifications for the developer's machine. At kickoff record OS,
CPU, RAM, free storage, Git and runtime/container feasibility before repo initialization. Use local development,
PostgreSQL, mock integrations and test mail first. Temporary staging when needed; persistent paid infrastructure closer
to public release. Choose hosting based on measured workload, region/latency from Bangladesh, reliability, security and
approved cost. No purchase or provider selection is authorized.

### Historical hosting reference

The source's December 2026 reference sizing was a 4 vCPU / 8 GiB VPS and object storage (DigitalOcean reference
figures), plus planning allowances. These prices are retained as historical source estimates, not independently verified
current offers.

| Resource | Estimated monthly cost |
| ---------------------------------------- | ---------------------- |
| VPS — 4 vCPU / 8 GiB | $48 |
| Object storage | $5 |
| Off-host encrypted backups | $5–12 |
| Transactional email | $0–10 |
| CI/CD — standard public repository usage | $0 |
| Domain — annual cost amortized monthly | $1–2 |
| **Total estimated** | **$59–77/month** |

Range check: minimum $48 + $5 + $5 + $0 + $0 + $1 = $59; maximum $48 + $5 + $12 + $10 + $0 + $2 = $77 per paid month
including amortized domain. Source interactive example: recurring services $61/month for six months = $366, plus annual
domain cash purchase $15 = $381. This example excludes domain from recurring services, whereas the monthly range
includes amortized domain; do not count domain twice. The source does not expose every interactive input. Do not infer
them. Taxes, exchange-rate charges, extra bandwidth/usage, temporary staging, hardware, internet and labor are excluded.
Public standard CI runner reference is not a blanket assurance of zero costs. Actual budget cap, provider, domain, paid
duration and machine remain unknown; verify quotes and approve spend before provisioning. Do not multiply paid hosting
by the full development duration.

<a id="section-13-quality-management-and-engineering-workflow"></a>

## 13. Quality Management and Engineering Workflow

Use [ENG](../04-architecture/engineering-standards.md) §§09–13 for source-aligned Git workflow, test evidence, CI/CD,
ten Definition of Ready checks, fifteen Definition of Done checks, eight quality gates (QG-001–008), four severity
levels (SEV-1–4), and technical spike standards. These criteria are not maintained as separate normative duplicates
here. A ready task has scope/acceptance, BR/INV, dependencies, necessary UI/API/data/security decisions, estimated
manageable work. A done increment has applicable acceptance and integration evidence, enforced state and authorization
rules, reviewed code, verified tests and updated docs/traceability on main. Justify any not-applicable criterion. The
planned Test Plan will define environments and detailed verification; no test has been run through this document.

Source milestone-level verification responsibility:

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

Quality gates apply throughout Phase 08, not only Phase 09. QG-001/002 gate requirements and design readiness;
QG-003/004 reviewed code, static checks and acceptance; QG-005 real data integrity and concurrency; QG-006 security;
QG-007 responsive/accessibility; QG-008 deployment, recovery and smoke evidence. Critical defects immediately block
release; high defects must resolve before the affected release, with no unresolved known critical/high exploitable
finding at v1.0. Use ENG severity definitions and evidence rules. Trunk-based work: short-lived branch from main, small
commits, PR with acceptance and applicable test evidence, static checks/review, merge when safe, staging when required,
approved release tag. Exact commands, configurations and branch protections remain open until verified. No long-lived
environment branch introduced. Test after every increment; Phase 09 is consolidated system verification.

<a id="section-14-governance-risk-tracking-and-review"></a>

## 14. Governance, Risk, Tracking and Review

### Risk and change governance

Source PR-001–015 and PD-001–020 transfer unchanged to Document 19. The probability and impact scale is 1–5; score = P ×
I; high 15–25, medium 6–14, low 1–5. These are proposed source assessments, not measured probabilities. Document 19 is
the register owner; do not duplicate dynamic risk state here. Source risks include solo scope/underestimation, learning
and availability, stock/financial correctness, security, sandbox, design, performance, documentation drift, asset
licensing, code/data loss, dependencies, optional scope creep and overstated commercial readiness. Mitigate with small
slices, WIP and capacity discipline, timeboxed spikes, tests, secure controls, backups, licensed/synthetic assets,
truthful limitations and controlled scope.

Use the following original response triggers.

| Trigger | Required response |
| --------------------------------------------------- | ------------------------------------------------- |
| Two iterations consistently miss estimated capacity | Recalculate development velocity and milestones |
| Effort exceeds baseline by more than 20% | Review scope, estimates and remaining contingency |
| Payment provider behavior cannot be verified | Continue mock path; document sandbox limitation |
| Inventory or refund concurrency test fails | Pause affected feature progression and resolve |
| Critical security defect identified | Block release |
| High-fidelity design effort delays implementation | Prioritize mandatory journey designs |
| Hosting costs exceed approved budget | Review sizing, provider or deployment duration |
| New feature requested during MVP | Submit change request |

The owner records changes and decisions, impact on requirements, rules, designs, backlog, test and schedule, and
approval/rejection/deferral. Preserve original baseline estimates; link changes to affected issues and docs. Contingency
consumption is recorded separately. Missed estimates trigger review, not automatic scope cuts. Changes to AUT candidate
grants require explicit authorization baseline resolution; no grant is conferred by planning.

### Tracking and metrics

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

Proposed measurement method: effort-weighted accepted progress = accepted original baseline hours / 1,275 × 100%;
mandatory FR completion = accepted mandatory FR count / 86 × 100%; remaining original effort = 1,275 minus accepted
baseline estimate. Report actual hours, re-estimated remaining effort and reserve consumption separately. Issue count is
not weighted progress; elapsed hours are not acceptance. Source efficiency display has no explicit formula; proposed
earned baseline estimate / actual spent for comparable accepted work where actual > 0, otherwise N/A. Do not use it to
imply productivity or quality. If the denominator changes via approved CR, keep original baseline and revised
comparison. Source tracker initial values are illustrative, not a current dashboard; approvals of specifications do not
count as accepted implementation.

### Review cadence

| Frequency | Activity | Purpose |
| ------------------------ | ------------------------------------- | -------------------------- |
| Each development session | Review next ready task | Maintain focus |
| Daily when working | Update progress and blockers | Track execution |
| Weekly | Review effort, risks and dependencies | Adjust near-term plans |
| Every two weeks | Review increment and retrospective | Improve process |
| Each milestone | Acceptance and quality review | Validate deliverable |
| Each release | Release notes and evidence | Document published outcome |

Use one board snapshot or concise weekly report, not multiple maintained status files. Original report structure:
period/current iteration/milestone/status (On Track / At Risk / Blocked); completed accepted work, WIP,
planned/actual/accepted/remaining hours; quality/test/defect and verified requirement status; risks and blockers;
decisions/changes; next week's plan; supporting PRs, screenshots, test reports and docs. Review blockers and evidence
before choosing next ready work. Owner reviews milestone acceptance against §09, not just expenditure. No current
actuals or issue status claimed.

<a id="section-15-release-and-portfolio-acceptance"></a>

## 15. Release and Portfolio Acceptance

### Release pipeline (source)

| Stage | Purpose / expected evidence |
| --- | --- |
| Local Development | Mock integrations and developer verification |
| Continuous Integration | Automated build, tests and static analysis |
| Staging Environment | Production-like integration and acceptance verification |
| Release Candidate | All applicable mandatory requirements reviewed |
| Portfolio Demo | Public storefront and restricted administration access |
| Post-release Verification | Monitoring, smoke tests and recovery readiness |

Release is an owner acceptance decision with evidence, not a milestone date alone. ENG owns engineering release
practices; future deployment and operations guides hold actual executable procedures; Test Plan owns verification scope.
Source v1.0 acceptance conditions:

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

All applicable NFR, DR and EIR also gate acceptance; verify measured performance under recorded test conditions and
applicable accessibility with automated/manual checks. Monthly 99.5% availability is a target; configure uptime
monitoring before release, then collect adequate operational evidence. Do not claim measured availability or
accessibility conformance without evidence. If SSLCOMMERZ sandbox is unavailable, deterministic mock simulation can
fulfill FR-032; disclose that sandbox support was not tested. Real payment and courier dispatch remain disabled,
synthetic data only. No commercial readiness claim. Require successful restore exercise, smoke tests, rollback/recovery
readiness, security review, documentation and owner signoff before publication. No deployment URL or release artifact
exists by virtue of this plan.

### Portfolio deliverables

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

Keep reproducible setup, architecture, DB, API and operating docs available for MS-009 release; MS-010 completes/refines
case studies, demonstration, evidence and retrospective. Demonstrate concurrency-safe inventory, recoverable payment
workflows and auditable operations with actual test/implementation evidence and explicit limitations. Use properly
licensed or synthetic assets. Intermediate achievements may be shared when verified, without presenting the private COD
slice as production-ready or full MVP.

<a id="section-16-development-readiness-approval-and-maintenance"></a>

## 16. Development Readiness, Approval and Maintenance

The following source Phase 08 kickoff sequence starts actual engineering after baseline approval and readiness review.
Private preparation is distinct from proven architecture, feature-level readiness and public release. No project
environment, code, repository, board or paid infrastructure is established by this document.

| Step | Original task |
| --- | --- |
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

### Readiness gates and current disposition

The blueprint's gate checklist is updated only for documented approvals and creation of this plan. All implementation
evidence remains pending.

| Gate | Required condition | Evidence owner / location | Current disposition |
| --- | --- | --- | --- |
| Documentation baseline | Verify the 21 foundational documents against the root index | Project Owner | Approved. See the [approval register](../../README.md#section-approved-documentation-baseline). |
| Capacity | Review 25h/week assumption, reserve and local availability; reforecast if needed | Owner; Development Plan / board | Actual availability unknown |
| Local machine | Check OS, resources, Git, Node/pnpm, Docker and PostgreSQL setup path | I01-002 prerequisite, ENG | Not verified |
| Repository and workspace | Decide repo path/visibility, initialize and protect secrets | I01-002–007 | Not created by this task |
| Runtime feasibility | SPIKE-001 and actual pinned lockfile | I01-004 | Pending |
| Transaction feasibility | SPIKE-002/003 real DB evidence | I01-008/009 | Pending |
| Foundation acceptance | Services/CI/config/README clean reproduction and initial components | MS-001 after I01–02 | Pending |
| UI and contract readiness | Required high-fidelity screens, executable schema/migrations, generated API/DTO contracts | Relevant DoR; UXD/DS/DBD/API | Logical specs only; unresolved decisions retained |
| Security | Exact feature-specific authorization, MFA/recovery, guest proof and revocation controls | SEC/AUT/ADR; SPIKE-006 | Candidate grants unapproved; verification pending |
| Provider/job/media readiness | SPIKE-004/005/007 and feature-level recovery evidence | Related slice | Pending |
| Deployment and release | SPIKE-008, staging, mandatory acceptance, recovery and monitoring | MS-009; ENG/Test Plan | Pending |
| Commercial deployment | Legal/commercial provider/retention/tax readiness | Outside portfolio scope | Not approved or verified |

Before starting Phase 08, complete the agreed foundational documentation package, obtain owner acceptance and verify the
index and local prerequisites. Local machine verification precedes repository initialization. The first three spikes are
I01 feasibility gates, not already-completed entry conditions. The exact versions, configuration, schema and wire
contracts become executable through implementation. Determine repo path/visibility and permissions during kickoff.
Confirm actual capacity and budget before commitments; retain original assumptions until reforecasted. Feature-specific
provider, design and permission decisions can be resolved at the relevant gate without blocking unrelated private
preparation. Public exposure requires full applicable security and release evidence. Commercial deployment is outside
the portfolio scope.

### Open planning and technical decisions

The following topics remain open. The final plan and blueprint approvals authorize documentation, not implementation decisions.

| Open topic | Required resolution | Latest safe point | Authority |
| --- | --- | --- | --- |
| Actual weekly capacity and target date | Confirm sustainable productive hours and optional deadline; preserve prior estimate | Before date commitments; weekly review | Owner / Plan |
| Actual budget and hardware | Verify resources and approved spending cap; choose hosting later | Machine before bootstrap, paid infra before purchase | Owner / I01 / MS-009 |
| Work package to milestone allocation | Decompose near-term tasks, avoid double counting, reconcile with estimate | Each iteration planning | Doc 18 / board |
| Exact dependency versions and CI commands | SPIKE-001 and ENG candidate config validation | Before finalizing bootstrap | ENG / ADR |
| Transaction, job, API and schema contracts | Verify spikes, exact DTOs, constraints and migration behavior | Before affected capability | DBD / API / SDD / ADR |
| Permission, MFA and guest access | Resolve exact candidate scope through AUT/SEC; deny until approved | Before affected endpoint or public exposure | AUT / SEC |
| Media and payment providers | Verify relevant mock/sandbox/storage capabilities; no live credentials | Before integration acceptance | SPIKE-004/007 |
| High-fidelity screens and token mapping | Progressive design, responsive/a11y checks | Affected UI DoR | UXD / DS |
| Board mechanics and task sizes | Configure fields, statuses, blocked WIP semantics and exact issue templates | Kickoff, near-term refinement | ENG / Doc 18 |
| Performance test model, monitoring and release evidence | Define test conditions and thresholds, run system QA/restore | Doc 21 / MS-009 | SRS / ENG / Test Plan |
| Commercial readiness | Separate legal and live integration decisions; excluded from portfolio release | Before any commercial launch | Owner / formal CR |

No new deadline, spending approval, staffing commitment, scope deletion, runtime selection, permission grant or
acceptance result is introduced. The original estimates are preserved, not remeasured. Use the Product Backlog for
iteration scope and the Risk and Decision Register for unresolved dependencies.

<a id="section-appendix-a-source-reconciliation-and-audit"></a>

## Appendix A — Source Reconciliation and Audit

### A.1 Source coverage

All 58 original Phase 07 numbered sections and the Phase 08 kickoff are accounted for below. Physical line references
refer to original `SHAAJ.md`; references to future documents are handoffs, not claims of creation. Historical
interactive widgets and diagrams are represented by their source values, tables or logical relationships rather than
recreated as live controls.

| Source sections | Physical lines | Extracted material | Final section / owner |
| --- | --- | --- | --- |
| §7.1–7.3 | 10747–10803 | Document control, prior baseline and planning roadmap | 00, 01 |
| §7.4–7.6 | 10804–10865 | Methodology, solo responsibilities and assumptions | 02, 03 |
| §7.7–7.9 | 10866–10942 | Scope, release sequence and change policy | 04 |
| §7.10 | 10943–11022 | WBS and deliverable decomposition | 05 |
| §7.11–7.14 | 11023–11237 | Backlog hierarchy, 20 epics, 101 items, inventory example | 05, 06; Doc 18 |
| §7.15 | 11238–11259 | Eight spikes and evidence | 07 |
| §7.16–7.21 | 11260–11482 | Three-point estimates, reserve, capacity and enhancements | 08 |
| §7.22–7.24 | 11483–11559 | Milestones, Gantt and exit criteria | 09 |
| §7.25–7.30 | 11560–11675 | Iteration allocation and first four iterations; rolling wave | 10 |
| §7.31–7.32 | 11676–11721 | Technical dependencies and logical critical chain | 11 |
| §7.33–7.35 | 11722–11838 | Resources, hardware and hosting reference budget | 12 |
| §7.36–7.40 | 11839–11955 | DoR/DoD, QG, severity, verification by milestone | 13; ENG |
| §7.41–7.44 | 11956–12150 | Git workflow, review and issue conventions | 02, 06, 13; ENG |
| §7.45–7.47 | 12151–12203 | Risk scoring, 15 risks, eight triggers | 14; Doc 19 |
| §7.48–7.50 | 12204–12323 | Tracking metrics and review cadence | 14 |
| §7.51–7.53 | 12324–12395 | Release pipeline, acceptance and portfolio evidence | 15 |
| §7.54–7.55 | 12396–12458 | Documentation governance and 20 planning decisions | 00, 14; Doc 19 |
| §7.56–7.58 | 12459–12578 | Planning summary, baseline and limitations | 01, 16 |
| Phase 08 kickoff | 12688–12711 | 12-step kickoff and verification sequence | 16 |

### A.2 Audit findings and follow-up disposition

The 36 DP-A findings are audit-specific identifiers, not new PR, PD or FR IDs. Their follow-ups identify the intended
disposition; owner/feature gates remain open until real evidence or approval. Retain the original findings as audit
history rather than a second live risk register.

| ID | Impact | Source | Finding | Required drafting disposition / proposed follow-up | Owner |
| --- | --- | --- | --- | --- | --- |
| DP-A01 | High | §7.58 / later approval | Original transcript says Phase 07 ready, not formally baselined; user later confirmed approval. | Use explicit owner approval as authority; preserve transcript state as historical. | Doc control |
| DP-A02 | High | §7.6, §7.58 | 25h/week is assumed; actual availability, expertise and deadline unknown. | Review before assigning dates; recalculate sustainable forecast; no fabricated commitment. | Owner / I01 |
| DP-A03 | High | §7.17–20 | Three-point estimates not based on measured velocity. | Retain 910/1275/1840, track actual and re-estimate after reviews. | Plan / board |
| DP-A04 | High | §7.18 | 1,530h is below pessimistic 1,840h. | Reserve is not guarantee; no new scope charged to it. | Plan / Doc 19 |
| DP-A05 | Medium | §7.19–20 | 62 whole weeks vs 61.2 exact weeks and approximate months. | Show exact formula, ceiling and month convention; preserve display values. | Plan |
| DP-A06 | High | §7.17, §7.22 | Package and milestone sums describe same 1,275h; no detailed crosswalk. | Do not add them or invent splits; assign work at rolling-wave planning. | Plan / Doc 18 |
| DP-A07 | High | §7.14–15 | 30h inventory decomposition and 50h spikes are embedded effort. | Tag as included; no extra hours added. | Doc 18 |
| DP-A08 | High | §7.26–29 | First four iteration estimates total 200h and overlap milestone hours. | 100h MS-001 + 100h early MS-002; no double count. | Plan |
| DP-A09 | Medium | §7.30 | Overlapping iteration windows could suggest concurrent work. | Explain partial boundaries and solo capacity; later task details not frozen. | Plan |
| DP-A10 | Medium | §7.23, §7.32 | Gantt and critical chain lack float/task-level dependencies. | Use relative cumulative schedule; no claim formal CPM. | Plan |
| DP-A11 | High | §7.8, §7.22 | Internal COD target could be mistaken for MVP/public release. | Private synthetic thin slice at week 13 before reserve; preserve all mandatory gates. | MS-002 |
| DP-A12 | High | §7.22, §7.28 / SEC | Minimal staff auth is not public-ready MFA/RBAC. | Restrict to private development; complete SPIKE-006 and permission controls before exposure. | MS-002/003/SEC |
| DP-A13 | High | §7.12–13 / SRS | Marketing/reporting epics mix mandatory and deferred capabilities. | Mandatory policies/operational records remain M; defer advanced CMS/reporting by SRS. | Doc 18 |
| DP-A14 | High | §7.13 / SRS | 91 Must backlog items are not 86 Must FRs. | Map backlog to 171 requirements in Docs 18/20; never use count equality as coverage. | Doc 18/20 |
| DP-A15 | Medium | §7.2 / current docs | Original SRS consolidation outstanding; now approved v1.1 exists. | The export includes SRS v1.1 and the document index. Local verification and owner acceptance of closeout remain open. | I01-001 |
| DP-A16 | High | §7.58 / DBD, API | Logical schema and API are approved but executable migrations/OpenAPI absent. | Resolve exact contracts and constraints at relevant DoR; no runtime claim. | I02 / feature |
| DP-A17 | High | §7.58 / UXD, DS | High-fidelity designs not created by specification approval. | Progressive visual design before affected views; accessibility validation pending. | I02 / MS-009 |
| DP-A18 | High | §7.15 | Runtime compatibility, concurrency, rollback unproven. | SPIKE-001–003 early blockers; capture failures and ADR review. | I01 |
| DP-A19 | High | §7.15 / WFS | Worker retry, dedup and recovery need proof before dependent jobs. | SPIKE-005 before COD expiry/payment recovery/notification reliance. | MS-002/005 as applicable |
| DP-A20 | High | §7.15, §7.52 | Sandbox access not proven; scope simulation may still pass via mock. | Verify capability/limits; record truthful fallback, no live activity. | SPIKE-004 |
| DP-A21 | High | §7.15 / SEC/API | S3 evidence upload and private access contracts incomplete. | SPIKE-007 and scoped media contracts before affected upload. | MS-003/007 |
| DP-A22 | High | §7.15 / AUT | Candidate grants and MFA recovery decisions unresolved. | No new permission from plan or board; resolve through AUT/SEC before affected actions. | SPIKE-006 |
| DP-A23 | Medium | §7.26 / kickoff | Local environment check absent as distinct I01 estimate; bootstrap before compatibility spike. | Verify machine before init; preliminary bootstrap supports spike, final pin after proof; do not add arbitrary hours. | I01 |
| DP-A24 | Medium | §7.33 | Hardware recommendations not actual device specifications. | Collect OS, memory, disk, Docker feasibility at kickoff. | I01 |
| DP-A25 | Medium | §7.34–35 | Hosting provider/prices/reference allowances unverified now; actual budget unknown. | Preserve historical $59–77; check quotes/cap before deployment. | MS-009 / owner |
| DP-A26 | Medium | §7.35 | Monthly amortized domain vs annual cash example differ. | Separate $61×6+$15=$381 cash case from monthly range. | Plan |
| DP-A27 | Medium | §7.41–44 | GitHub Projects illustrative board; exact configs and CI not created. | Reference ENG; configure during kickoff; maintain live state only in board. | I01 / Doc 18 |
| DP-A28 | High | §7.36–40 | Quality gate evidence required; no executed tests by planning. | Continuous testing, DoR/DoD and phase 09 consolidated verification; link ENG/Test Plan. | All milestones |
| DP-A29 | Medium | §7.48–49 | Issue count and elapsed time not accepted scope; efficiency formula absent. | Use accepted baseline effort and FR acceptance; proposed metric formula clearly labeled. | Plan / board |
| DP-A30 | High | §7.47 | Response triggers require replanning; no actuals yet. | Two missed iterations or >20% effort trigger review, not automatic scope cut. | Doc 19 / owner |
| DP-A31 | High | §7.52 / SRS | 99.5% availability cannot be proven before operating period. | Configure monitoring, measure later; distinguish target vs achieved. | MS-009/post-release |
| DP-A32 | High | §7.24, §7.52–53 | MS-010 documentation could conflict with release docs required MS-009. | Required setup/API/ops docs before public release; portfolio enhancements after. | MS-009/010 |
| DP-A33 | Medium | §7.54 | Original many planning files conflict with approved lean structure. | Consolidate plan, backlog, risk/decisions, RTM and test plan; ENG references. | Doc control |
| DP-A34 | High | §7.21 | Enhancement effort is separate 180–300h and preliminary. | Do not include in 1,530h MVP or pull into iteration without CR. | v1.1/v1.2 |
| DP-A35 | High | §7.52, §7.58 | Public demo could be mistaken for commercial readiness. | Synthetic data, no real payment or live courier; legal/provider verification outside portfolio. | Release gate |
| DP-A36 | Medium | §7.55–58 | Original planning decisions are approved baseline assumptions, not implementation evidence. | Preserve all 20 PD; register future changes and open decisions separately. | Doc 19 |

### A.3 Original register handoffs

Source §§7.12–7.13: EP-001–020 and BL-001–101 belong to Document 18; source §§7.45–7.47 and §7.55: PR-001–015 and
PD-001–020 belong to Document 19. Preserve exact titles, source statements, IDs, risk P/I/score and mitigation without
changing them merely through consolidation. The approved blueprint carries the full extracted register for drafting
those documents. This plan retains source references, counts, schedule-critical triggers and disposition, not redundant
full registers. Document 20 reconciles all 171 SRS requirements with backlog/design/evidence; Document 21 owns test
planning. No new or changed mandatory grant, requirement or original PD statement is made here.

### A.4 Verification summary

The following are content and arithmetic checks, not software test results.

| Check | Result |
| --- | --- |
| Phase 07 sections | 58/58 accounted for |
| WBS | 9/9 packages; 26/26 child deliverables |
| Original epic and backlog source handoff | 20/20 EP; 101/101 BL (91 M, 7 S, 3 C); full registers owned by Doc 18 |
| Release labels | 10/10 |
| Estimate packages | 11/11; 910 / 1,275 / 1,840h verified |
| Contingency and forecast | 255h; 1,530h; 61.2 → 62 weeks; 31 cycles |
| Milestones and exits | 10/10; 1,275h, cumulative weeks verified |
| Detailed iteration plans | 4/4; 30/30 tasks; 200h included |
| Rolling-wave windows | 10 plus distributed reserve |
| Spikes | 8/8; 50h included |
| Inventory task example | 9/9; 30h included |
| Technical dependencies | 13/13 |
| Capacity scenarios / enhancements | 7/7 / 6/6; enhancements 180–300h separate |
| Resource / hardware inventory | 21/21 / 4/4 |
| Risk and decision source handoff | 15/15 PR; 20/20 PD; all P×I scores verified; full registers owned by Doc 19 |
| Risk triggers / metrics / cadence | 8/8 / 12/12 / 6/6 |
| Quality gates / release criteria | 8/8 (ENG authority) / 13/13 |
| Portfolio deliverables / kickoff | 11/11 / 12/12 |
| Audit findings | 36/36 |
| Executable system validation | Not performed; no runtime or live project status certified |

---
