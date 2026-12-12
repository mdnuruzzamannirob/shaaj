# SHAAJ — Risk and Decision Register

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-RDR-001 |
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

Approval establishes this risk, decision and gate baseline. Estimates remain assumptions; pending permissions,
implementation choices and verification retain their stated status. Document approval does not establish accepted
implementation or authorize spending, publication or commercial operation.

## Table of Contents

- [1. Purpose, Scope and Authority](#1-purpose-scope-and-authority)
  - [1.1 Register responsibilities](#11-register-responsibilities)
  - [1.2 Inventory and interpretation](#12-inventory-and-interpretation)
- [2. Risk and Decision Management](#2-risk-and-decision-management)
  - [2.1 Lifecycle and verification](#21-lifecycle-and-verification)
  - [2.2 Scoring and prioritization](#22-scoring-and-prioritization)
  - [2.3 Ownership and escalation](#23-ownership-and-escalation)
- [3. Assumptions and Constraints](#3-assumptions-and-constraints)
  - [3.1 Product assumptions](#31-product-assumptions)
  - [3.2 Constraints](#32-constraints)
  - [3.3 Planning parameters and feasibility limits](#33-planning-parameters-and-feasibility-limits)
- [4. Scored Project Risk Register](#4-scored-project-risk-register)
  - [4.1 Initial risk assessment](#41-initial-risk-assessment)
  - [4.2 Response and closure records](#42-response-and-closure-records)
- [5. Domain Exposure Register](#5-domain-exposure-register)
  - [5.1 Scope and qualitative assessment](#51-scope-and-qualitative-assessment)
  - [5.2 Project definition exposures — RK](#52-project-definition-exposures--rk)
  - [5.3 Business exposures — BRS](#53-business-exposures--brs)
  - [5.4 Technical exposures — TR](#54-technical-exposures--tr)
  - [5.5 Design exposures — UXR](#55-design-exposures--uxr)
  - [5.6 Shared mitigation themes](#56-shared-mitigation-themes)
- [6. Selected Decision Index](#6-selected-decision-index)
  - [6.1 Decision interpretation](#61-decision-interpretation)
  - [6.2 BD decisions — 25 entries](#62-bd-decisions--25-entries)
  - [6.3 RD decisions — 20 entries](#63-rd-decisions--20-entries)
  - [6.4 SAD decisions — 25 entries](#64-sad-decisions--25-entries)
  - [6.5 ADR decisions — 26 entries](#65-adr-decisions--26-entries)
  - [6.6 UXD decisions — 25 entries](#66-uxd-decisions--25-entries)
  - [6.7 PD decisions — 20 entries](#67-pd-decisions--20-entries)
- [7. Open Issues and Effective Requirement Decisions](#7-open-issues-and-effective-requirement-decisions)
  - [7.1 Open-issue register](#71-open-issue-register)
  - [7.2 Effective requirements amendments](#72-effective-requirements-amendments)
- [8. Cross-Domain Decision and Evidence Gates](#8-cross-domain-decision-and-evidence-gates)
  - [8.1 Gate register](#81-gate-register)
  - [8.2 Domain ownership and finding handoff](#82-domain-ownership-and-finding-handoff)
  - [8.3 Pending action decisions](#83-pending-action-decisions)
  - [8.4 Gate execution and closure](#84-gate-execution-and-closure)
- [9. Technical Validation and Readiness](#9-technical-validation-and-readiness)
  - [9.1 Experiment and gate associations](#91-experiment-and-gate-associations)
  - [9.2 Foundation and release interpretation](#92-foundation-and-release-interpretation)
- [10. Review Triggers and Response](#10-review-triggers-and-response)
  - [10.1 Material response triggers](#101-material-response-triggers)
  - [10.2 Review cadence and escalation records](#102-review-cadence-and-escalation-records)
- [11. Change, Decision and Acceptance Workflow](#11-change-decision-and-acceptance-workflow)
  - [11.1 Decision routing and control](#111-decision-routing-and-control)
  - [11.2 Reusable record field sets](#112-reusable-record-field-sets)
- [12. Governance Review and Maintenance](#12-governance-review-and-maintenance)
  - [12.1 Governance review register](#121-governance-review-register)
  - [12.2 Ongoing maintenance](#122-ongoing-maintenance)
- [References](#references)

## 1. Purpose, Scope and Authority

### 1.1 Register responsibilities

Use this register to identify the risk, decision owner, latest safe gate and evidence required before dependent work
proceeds. It consolidates project risks, related domain exposures, assumptions, selected decisions and unresolved
questions. It is a governance specification; it does not report observed software defects, completed mitigations,
accepted integrations or measured feasibility.

SRS and Business Rules own behavior; Authorization owns operative grants; architecture/design documents own their
contracts and rationale. Development Plan owns effort/capacity and milestones, Product Backlog owns work acceptance,
and Traceability Matrix owns requirement relationships. Resolve material inconsistencies in the affected authority; a
planning approval does not create a permission or override a business invariant. Project Owner / Solo Developer is
accountable for review, linked follow-up and explicit disposition.

### 1.2 Inventory and interpretation

| Inventory | Count | Interpretation |
| --- | --- | --- |
| Scored project risks | 15 PR entries | Initial planning P/I; seven High, eight Medium, no Low |
| Related domain exposures | 44 entries | 10 RK, 12 BRS, 12 TR and 10 UXR; overlapping exposures, not new independent numeric scores |
| Selected decision index | 141 entries | 25 BD, 20 RD, 25 SAD, 26 ADR, 25 UXD and 20 PD |
| Product assumptions / constraints | 12 AS / 8 CN | Adopted portfolio boundaries and unverified external facts remain distinct |
| Planning assumptions | 10 parameters | Capacity and start are not empirical commitments |
| Open-issue register | 15 OI entries | Current requirement disposition and residual action |
| Effective requirements amendments | 8 CR entries | Binding initial SRS 1.0 guardrails |
| Cross-domain gate groups | 24 RDR-G entries | Related questions; each applies at its own affected slice |
| Pending action decisions | 19 entries | 18 actions with P cells plus an independent approval action without a named approver grant |
| Technical experiments | 8 SPIKE entries | 50 hours included in the Development Plan base |
| Governance review concerns | 40 RDR-A entries | Document/planning follow-up, distinct from defects and risk scores |

The 15 + 44 = 59 risk/exposure entries overlap. Do not add them as independent active risks or average their ratings.
TR-01–12 and UXR-01–10 are local reference labels in this register. Domain exposures retain their qualitative labels;
there is no invented conversion to numeric P/I. Detailed technical rationale belongs in the ADR and domain owner, with
links here. Maintain live issue state/evidence in the actual execution record instead of a second manual board.

## 2. Risk and Decision Management

### 2.1 Lifecycle and verification

Keep decision disposition separate from verification. Decision states are Approved baseline, Proposed, Open, Deferred,
Rejected or Superseded. Verification states are Not evidenced, Planned, In progress, Passed with evidence, Failed or
Not applicable with rationale. These are register workflow labels, not application-state enums. A selected
architecture can be approved while its behavior is unverified.

Risk lifecycle: Open → Mitigating → Monitoring → Closed with evidence, or Accepted with an explicit residual-risk
record. A mitigation plan alone does not move a risk to Closed or reduce its score. A resolved policy can still have
open implementation evidence. A deferred enhancement is not rejected; a mock path does not prove sandbox capability.
Initial execution links, actual review dates, residual scores and outcome dates remain unassigned until recorded.
Document reconciliation on 12 December 2026 is not an empirical risk reassessment.

### 2.2 Scoring and prioritization

| Measure | Convention |
| --- | --- |
| Probability P | Ordinal planning judgment, 1–5 |
| Impact I | Ordinal planning judgment, 1–5 |
| Initial score | P × I |
| Low | 1–5 |
| Medium | 6–14 |
| High | 15–25 |
| Current and residual scores | Unassessed until evidence-based owner review |

Prioritize high risks, integrity/security blockers and the gates needed for the next slice. An imminent dependency can
take precedence over score order. Qualitative severity, readiness-review impact and numeric PR bands are different
measures. Retain previous assessments with the reason/evidence for a real change; do not silently rewrite the initial
score or claim a mathematical risk probability.

### 2.3 Ownership and escalation

Responsibility hats identify areas of solo work: Product/Business, Planning, Architecture, Identity/Security,
Catalog/Inventory, Orders/Finance, UI/UX, QA and Operations. They do not imply separate teams or operative application
roles. External support is a dependency, not an assigned staff member. The project owner can make project decisions;
that does not assign an in-application privileged approver or allow self-escalation.

Each active follow-up needs the stable IDs, affected scope, concrete question/response, owner, latest safe point,
expected evidence and issue link. Review when selecting work, each iteration, at milestone exit, after material
failure and before spending/public release. Stop affected progression for a failed integrity gate and block release
for applicable critical security findings. If the safe gate is missed, block the affected work or obtain an explicit
approved scope/contract change. Do not bypass the guard to preserve a schedule.

## 3. Assumptions and Constraints

### 3.1 Product assumptions

| ID | Assumption | Disposition | Related decisions / authority | Owner / review trigger |
| --- | --- | --- | --- | --- |
| AS-001 | SHAAJ will operate as a single-brand B2C retailer. | Adopted portfolio scope | BD-001/002; BRD | Owner / scope change |
| AS-002 | The primary market will be Bangladesh. | Adopted demo market | BD-004; BRD | Owner / market change |
| AS-003 | Products will have size and color variations where applicable. | Adopted product model | BD-010; SRS/DBD | Catalog / SKU design |
| AS-004 | Transactions will primarily use BDT. | Adopted currency | BD-020; CR-005 | Finance / money design |
| AS-005 | Customers will primarily access the platform through mobile and desktop browsers. | Adopted web channels | BD-025; UXD | UI / browser testing |
| AS-006 | Third-party payment services may be required. | Mock/sandbox selected; live deferred | ADR-014/015; OI-002 | Integration / SPIKE-004 |
| AS-007 | Third-party courier services may handle deliveries. | Mock/manual selected; live deferred | ADR-016; OI-003 | Fulfillment / courier slice |
| AS-008 | Authorized staff will manage business operations. | Adopted concept; grants incomplete | AUT; OI-004 | Security / affected action |
| AS-009 | The initial release will be web-based. | Adopted web release | BD-025; ADR-003 | Architecture / scope change |
| AS-010 | Demonstration data will be synthetic. | Mandatory demo boundary | BD-021; EIR-006 | Security / every seed and release |
| AS-011 | External integrations may use sandbox or mock services. | Adopted demo integration boundary | BD-022; RD-020 | Integration / public release |
| AS-012 | The project will initially be developed by a solo developer. | Solo baseline; capacity unverified | PD-001/004; PMP | Owner / iteration review |

### 3.2 Constraints

| ID | Constraint | Disposition | Related controls | Required response |
| --- | --- | --- | --- | --- |
| CN-001 | Solo development resources | Persists | PR-001/005 | Keep WIP limits; confirm capacity |
| CN-002 | No confirmed business requirements | Persists as elicitation limitation | RK-001; BRD/SRS | No real-client validation claims |
| CN-003 | No access to actual business operational data | Persists | BD-021; PR-015 | Synthetic fixtures only |
| CN-004 | Unconfirmed development and infrastructure budget | Unverified | OI-010; PR-009 | Confirm spending cap before paid resources |
| CN-005 | Dependency on third-party API availability | Persists | OI-002/003; PR-006 | Mock path and provider spike |
| CN-006 | Limited access to live merchant integrations | Persists | EIR-006; ADR-015 | No live merchant integration |
| CN-007 | Development schedule yet to be established | Partially addressed by relative plan | PD-004/012/013 | Reforecast with actual availability and velocity |
| CN-008 | Portfolio project must not expose real customer data | Mandatory safety constraint | EIR-006; SEC-018 | No real customer data in demo |

### 3.3 Planning parameters and feasibility limits

| Parameter | Planning baseline | Disposition | Review condition |
| --- | --- | --- | --- |
| Productive project time | 25 hours/week | Unverified actual availability | Confirm before committing dates; review each iteration |
| Iteration duration | 2 weeks | Approved cadence | Revisit only via planning decision |
| Capacity per iteration | 50 hours | Derived 25 × 2; not measured | Reforecast with actual hours |
| Concurrent active development tasks | Maximum 1 | Approved WIP limit | Check blocked work and avoid multi-tasking |
| Concurrent items awaiting review | Maximum 2 | Approved review limit | Check workflow at iteration review |
| Development team size | 1 | Solo assumption | No staffing change presumed |
| Contingency reserve | 20% of most-likely effort | Approved estimate reserve | Track consumption; review >20% overrun |
| Initial release type | Public portfolio demonstration | Approved portfolio boundary | Gate public release with evidence |
| Real transactions | Disabled | Mandatory demo restriction | Fail closed for live config |
| Schedule start | Relative execution origin; actual date to be recorded | Relative plan; reconcile accepted work | No calendar start inferred from document approval |

Actual availability, learning needs, device capacity, budget cap, completion preference, provider access and host
sizing remain unconfirmed. The 1,275-hour base and 255-hour reserve produce a 1,530-hour forecast at assumed 25
hours/week; this is approximately 62 whole weeks, not a committed date. The Development Plan separates illustrative
financial allowances from actual provider quotes and spending approval.

Portfolio scope is adopted; real-client validation, actual customer testing, merchant/supplier agreements and
commercial legal feasibility are not established. Synthetic operations do not validate those external facts. Revisit
assumptions at their stated trigger; a scope change requires impact assessment and the relevant formal decision.

## 4. Scored Project Risk Register

### 4.1 Initial risk assessment

| Risk | Risk statement | P | I | Score | Band | Accountable area | Initial state |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [PR-001](#pr-001) | Scope too large for solo development | 5 | 5 | 25 | High | Owner / Product | Open; not evidenced |
| [PR-002](#pr-002) | Effort underestimated | 4 | 4 | 16 | High | Owner / Planning | Open; not evidenced |
| [PR-003](#pr-003) | Learning curve of selected stack | 4 | 4 | 16 | High | Owner / Architecture | Open; not evidenced |
| [PR-004](#pr-004) | Inventory or financial consistency failure | 3 | 5 | 15 | High | Owner / Inventory & Finance | Open; not evidenced |
| [PR-005](#pr-005) | Developer burnout or inconsistent availability | 4 | 4 | 16 | High | Owner / Planning | Open; not evidenced |
| [PR-006](#pr-006) | Payment sandbox integration blocked | 3 | 4 | 12 | Medium | Owner / Integrations | Open; not evidenced |
| [PR-007](#pr-007) | Security vulnerabilities | 3 | 5 | 15 | High | Owner / Security | Open; not evidenced |
| [PR-008](#pr-008) | High-fidelity design consumes excessive time | 4 | 3 | 12 | Medium | Owner / UI | Open; not evidenced |
| [PR-009](#pr-009) | Infrastructure fails performance targets | 3 | 4 | 12 | Medium | Owner / Operations | Open; not evidenced |
| [PR-010](#pr-010) | Documentation becomes outdated | 4 | 3 | 12 | Medium | Owner / Engineering | Open; not evidenced |
| [PR-011](#pr-011) | Unlicensed product imagery or brand assets | 3 | 4 | 12 | Medium | Owner / UI & Content | Open; not evidenced |
| [PR-012](#pr-012) | Loss of source code or development data | 2 | 5 | 10 | Medium | Owner / Operations | Open; not evidenced |
| [PR-013](#pr-013) | Dependency vulnerabilities or incompatibility | 3 | 4 | 12 | Medium | Owner / Engineering | Open; not evidenced |
| [PR-014](#pr-014) | Scope creep through optional features | 4 | 4 | 16 | High | Owner / Product | Open; not evidenced |
| [PR-015](#pr-015) | Commercial readiness overstated | 3 | 4 | 12 | Medium | Owner / Product & Operations | Open; not evidenced |

All 15 risk responses below are planned. Current/residual P/I and operational closure are not assigned. Use the linked
gate and evidence for actual owner review.

### 4.2 Response and closure records

Each record supplements the initial assessment; its plan is not a completed mitigation.

#### PR-001

| Risk record | Definition |
| --- | --- |
| Risk | Scope too large for solo development |
| Initial assessment | P 5 × I 5 = 25 — High |
| Accountable responsibility | Owner / Product |
| Mitigation strategy | Incremental releases, controlled backlog |
| Related controls | RK-003/010; PD-008/009; MS-002 |
| Operational response | Limit work to next mandatory vertical slice; defer enhancements; review scope each iteration |
| Closure or escalation evidence | Accepted early COD slice plus MVP gate evidence; no feature-count proxy |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-002

| Risk record | Definition |
| --- | --- |
| Risk | Effort underestimated |
| Initial assessment | P 4 × I 4 = 16 — High |
| Accountable responsibility | Owner / Planning |
| Mitigation strategy | Contingency and velocity-based replanning |
| Related controls | PD-011/012; OI-010 |
| Operational response | Compare actual hours to estimates; preserve baseline and track contingency separately |
| Closure or escalation evidence | Two missed iterations or >20% overrun triggers documented reforecast |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-003

| Risk record | Definition |
| --- | --- |
| Risk | Learning curve of selected stack |
| Initial assessment | P 4 × I 4 = 16 — High |
| Accountable responsibility | Owner / Architecture |
| Mitigation strategy | Focused spikes and small implementation tasks |
| Related controls | SPIKE-001–008; PD-016 |
| Operational response | Timebox learning and spike; break unfamiliar work into small proof tasks |
| Closure or escalation evidence | Reproducible build and spike evidence; unresolved incompatibility blocks affected work |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-004

| Risk record | Definition |
| --- | --- |
| Risk | Inventory or financial consistency failure |
| Initial assessment | P 3 × I 5 = 15 — High |
| Accountable responsibility | Owner / Inventory & Finance |
| Mitigation strategy | Transactional safeguards and automated tests |
| Related controls | CR-001–005/008; SPIKE-002/003; DBD |
| Operational response | Real PostgreSQL transaction/concurrency tests, safe refund and settlement reconciliation |
| Closure or escalation evidence | No overselling, duplicate refund, invalid release, or inconsistent stock/financial state in applicable tests |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-005

| Risk record | Definition |
| --- | --- |
| Risk | Developer burnout or inconsistent availability |
| Initial assessment | P 4 × I 4 = 16 — High |
| Accountable responsibility | Owner / Planning |
| Mitigation strategy | Sustainable work capacity and limited WIP |
| Related controls | PD-004/005; CN-001 |
| Operational response | Confirm sustainable capacity, reduce WIP and replan instead of compressing quality |
| Closure or escalation evidence | Review actual availability and cycle time; revised plan when capacity missed |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-006

| Risk record | Definition |
| --- | --- |
| Risk | Payment sandbox integration blocked |
| Initial assessment | P 3 × I 4 = 12 — Medium |
| Accountable responsibility | Owner / Integrations |
| Mitigation strategy | Deterministic mock provider and reconciliation design |
| Related controls | OI-002; ADR-015; SPIKE-004 |
| Operational response | Keep deterministic mock; validate supported sandbox calls and unknown outcomes; record unsupported behavior |
| Closure or escalation evidence | Recorded adapter contract and evidence; no live payment or blind retry |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-007

| Risk record | Definition |
| --- | --- |
| Risk | Security vulnerabilities |
| Initial assessment | P 3 × I 5 = 15 — High |
| Accountable responsibility | Owner / Security |
| Mitigation strategy | Security controls and release gates |
| Related controls | AUT/SEC; SPIKE-006; EIR-006 |
| Operational response | Deny candidates; negative authorization tests; MFA, secrets and vulnerability gates |
| Closure or escalation evidence | Applicable security checks and no known exploitable high/critical findings before public release |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-008

| Risk record | Definition |
| --- | --- |
| Risk | High-fidelity design consumes excessive time |
| Initial assessment | P 4 × I 3 = 12 — Medium |
| Accountable responsibility | Owner / UI |
| Mitigation strategy | Reusable components and progressive design |
| Related controls | PD-017; UXD/DS |
| Operational response | Prioritize mandatory journey prototypes and reusable components before each slice |
| Closure or escalation evidence | Ready screen/component evidence for affected mandatory work; defer nonessential polish |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-009

| Risk record | Definition |
| --- | --- |
| Risk | Infrastructure fails performance targets |
| Initial assessment | P 3 × I 4 = 12 — Medium |
| Accountable responsibility | Owner / Operations |
| Mitigation strategy | Benchmark, optimize and resize |
| Related controls | OI-009/010; SPIKE-008; NFR targets |
| Operational response | Record workload/environment; benchmark and resize only within approved budget |
| Closure or escalation evidence | Measured latency/load and availability evidence or documented blocker; no assumed SLA |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-010

| Risk record | Definition |
| --- | --- |
| Risk | Documentation becomes outdated |
| Initial assessment | P 4 × I 3 = 12 — Medium |
| Accountable responsibility | Owner / Engineering |
| Mitigation strategy | Documentation included in DoD |
| Related controls | ENG DoD; PD-019 |
| Operational response | Keep authoritative docs linked to PRs; update changed contracts only |
| Closure or escalation evidence | Traceability, changed docs and tests reviewed with each applicable PR |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-011

| Risk record | Definition |
| --- | --- |
| Risk | Unlicensed product imagery or brand assets |
| Initial assessment | P 3 × I 4 = 12 — Medium |
| Accountable responsibility | Owner / UI & Content |
| Mitigation strategy | Synthetic or appropriately licensed assets |
| Related controls | BD-021; DS; SEC |
| Operational response | Use synthetic or licensed images/fonts/assets; record provenance and allowed use |
| Closure or escalation evidence | Asset inventory and permission/license evidence before publication |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-012

| Risk record | Definition |
| --- | --- |
| Risk | Loss of source code or development data |
| Initial assessment | P 2 × I 5 = 10 — Medium |
| Accountable responsibility | Owner / Operations |
| Mitigation strategy | Git remote and independent backups |
| Related controls | ADR-026; NFR-042–045 |
| Operational response | Git remote and independent encrypted backups; exercise restore and reconcile external facts |
| Closure or escalation evidence | Successful rehearsal against 24h RPO / 4h RTO targets; recovery evidence |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-013

| Risk record | Definition |
| --- | --- |
| Risk | Dependency vulnerabilities or incompatibility |
| Initial assessment | P 3 × I 4 = 12 — Medium |
| Accountable responsibility | Owner / Engineering |
| Mitigation strategy | Pin versions, scan and test updates |
| Related controls | SPIKE-001; ENG-C01/08 |
| Operational response | Pin tested dependencies, scan, review updates and test migration/rollback |
| Closure or escalation evidence | Reproducible lockfile builds and applicable scan/triage evidence |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-014

| Risk record | Definition |
| --- | --- |
| Risk | Scope creep through optional features |
| Initial assessment | P 4 × I 4 = 16 — High |
| Accountable responsibility | Owner / Product |
| Mitigation strategy | Change control and priority discipline |
| Related controls | PD-010/019; BRD/SRS |
| Operational response | Reject implicit MVP expansion; impact-assess changes before backlog additions |
| Closure or escalation evidence | Approved CR for scope changes; 86 mandatory FR gate remains intact |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

#### PR-015

| Risk record | Definition |
| --- | --- |
| Risk | Commercial readiness overstated |
| Initial assessment | P 3 × I 4 = 12 — Medium |
| Accountable responsibility | Owner / Product & Operations |
| Mitigation strategy | Demo labels and transparent portfolio claims |
| Related controls | BD-021/022; OI-012; EIR-006 |
| Operational response | Synthetic demo labels, no real transactions; publish limitations and verified results only |
| Closure or escalation evidence | Release copy and configuration reviewed; separate commercial approval required |
| State | Open; not evidenced |
| Current / residual score | Unassessed; record only after evidence and owner review |

## 5. Domain Exposure Register

### 5.1 Scope and qualitative assessment

The following 44 entries retain domain-specific exposure, qualitative rating where assigned, response and related
project risks. A shared PR does not remove a domain guard. Review distinct evidence even when several exposures are
managed under one scored risk. Open a new stable risk only when an actual distinct residual exposure requires it.
Local TR/UXR references identify rows here; they do not create new requirements.

### 5.2 Project definition exposures — RK

| ID | Risk | Probability (qualitative) | Impact (qualitative) | Related project risks | Distinct gate / evidence |
| --- | --- | --- | --- | --- | --- |
| RK-001 | Unclear business requirements | High | High | PR-001/014 | BRD/SRS baseline; validate changed requirements via CR |
| RK-002 | Scope creep | High | High | PR-014 | Scope change review; defer optional features |
| RK-003 | Overengineering | High | High | PR-001/003 | ADR justification; no unnecessary services |
| RK-004 | Development delays | Medium | High | PR-002/005 | Review actual capacity and milestones |
| RK-005 | Payment integration limitations | High | Medium | PR-006 | SPIKE-004; mock and reconciliation |
| RK-006 | Courier integration limitations | Medium | Medium | PR-006/015 | Mock/manual shipment; live courier deferred |
| RK-007 | Security vulnerabilities | Medium | High | PR-007 | SEC/AUT and negative tests |
| RK-008 | Inventory inconsistencies | Medium | High | PR-004 | SPIKE-002/003 and inventory tests |
| RK-009 | Infrastructure cost | Medium | Medium | PR-009 | Confirm actual budget before spend |
| RK-010 | Incomplete project delivery | Medium | High | PR-001/002/005 | MVP acceptance and small delivered slices |

### 5.3 Business exposures — BRS

| ID | Business risk | Impact | Mitigation | Related project risks | Distinct response / evidence |
| --- | --- | --- | --- | --- | --- |
| BRS-001 | COD order refusal | High | Order verification | PR-004/015 | CR-002; COD confirmation and expiry race tests |
| BRS-002 | Inventory overselling | High | Stock reservation | PR-004 | Atomic stock reservation; SPIKE-002 |
| BRS-003 | Size-related returns | High | Accurate size guides | PR-008/015 | Size guidance and return eligibility UX checks |
| BRS-004 | Fraudulent transactions | High | Payment verification | PR-007/004 | Verify provider facts; no client-marked paid |
| BRS-005 | Courier delays | Medium | Tracking and escalation | PR-015/006 | Shipment tracking and exception escalation; mock only |
| BRS-006 | Incorrect product dispatch | High | SKU-based fulfillment | PR-004 | SKU/pack/handover trace and guard |
| BRS-007 | Duplicate refunds | High | Financial validation | PR-004 | Refund obligation cap and idempotency tests |
| BRS-008 | Unauthorized staff actions | High | Access control and audit | PR-007 | Scoped AUT, MFA, audit and revocation tests |
| BRS-009 | Excessive promotion discounts | Medium | Discount validation | PR-004/014 | Coupon eligibility and cap; enhancement scope preserved |
| BRS-010 | Seasonal inventory shortages | Medium | Inventory monitoring | PR-001/004 | Inventory visibility and synthetic stock monitoring |
| BRS-011 | Customer trust issues | High | Transparency and support | PR-015/008 | Clear fees/policies and support; usability evidence |
| BRS-012 | Payment settlement discrepancy | High | Reconciliation | PR-004/006 | Collection vs settlement reconciliation and mismatch cases |

### 5.4 Technical exposures — TR

| Local reference | Technical risk | Severity | Mitigation | Related project risks | Distinct response / evidence |
| --- | --- | --- | --- | --- | --- |
| TR-01 | Overly ambitious MVP for a solo developer | High | Vertical-slice implementation and controlled milestones | PR-001 | PD-008/009; milestone review |
| TR-02 | ORM cannot express required constraints | Medium | Version-controlled SQL migrations | PR-003/013 | DBD; SQL constraint migration and real PG test |
| TR-03 | Inventory or refund race conditions | High | Conditional updates, locks and concurrency tests | PR-004 | SPIKE-002/003; refund cap races |
| TR-04 | Payment sandbox capabilities differ from design | High | Mock adapter and integration spike | PR-006 | SPIKE-004; verified supported calls |
| TR-05 | Single-host outage | High | Off-host backups and tested recovery | PR-009/012 | SPIKE-008 and restore rehearsal; no HA promise |
| TR-06 | Unknown provider outcome blocks inventory | Medium | Reconciliation queue and manual escalation | PR-004/006 | CR-001; 15/5/60 rule and unresolved hold tests |
| TR-07 | Stale catalog caches | Medium | Revalidation and authoritative checkout | PR-004/009 | Publication invalidation and authoritative checkout |
| TR-08 | Privileged account compromise | High | MFA, restricted permissions and audit | PR-007 | SPIKE-006; AUT denial and independent approval |
| TR-09 | Durable worker duplicates external effects | High | Idempotency, leases and reconciliation | PR-004/006 | SPIKE-005; lease/fencing and safe external recovery |
| TR-10 | Public demo data corruption | Medium | Restricted access, synthetic resettable datasets | PR-007/012 | Synthetic reset controls and scoped reviewer access |
| TR-11 | Infrastructure fails performance targets | Medium | Benchmark, optimize and resize | PR-009 | [Test Plan](../07-quality/test-plan.md) load profile and measurements |
| TR-12 | Framework version incompatibility | Medium | Compatibility spike and pinned dependencies | PR-003/013 | SPIKE-001; tested lockfile |

### 5.5 Design exposures — UXR

| Local reference | Design risk | Mitigation | Related project risks | Distinct response / evidence |
| --- | --- | --- | --- | --- |
| UXR-01 | Attractive UI but poor purchasing usability | Customer task-based testing | PR-008 | Mandatory customer journey task tests |
| UXR-02 | Generic fashion template appearance | Distinct editorial identity and original photography | PR-008/011 | Editorial direction and licensed/synthetic imagery |
| UXR-03 | Excessive customization of every component | Shared design tokens and component reuse | PR-008/010 | DS tokens and reuse; avoid unnecessary variants |
| UXR-04 | Complex mobile checkout | Minimal fields and section-based layout | PR-008 | Mobile checkout and error recovery tests |
| UXR-05 | Incorrect interpretation of financial states | Separate domain-specific status displays | PR-004/008 | Independent payment/order/settlement projections |
| UXR-06 | Too many administrative actions | Contextual and permission-based action hierarchy | PR-007/008 | Permission + state UI and server tests |
| UXR-07 | Slow image-heavy storefront | Responsive images and performance budgets | PR-009 | Responsive assets and measured LCP |
| UXR-08 | Accessibility regressions | Component and workflow-level testing | PR-007/008 | Keyboard, AT, contrast and workflow accessibility tests |
| UXR-09 | Copyright issues with product imagery | Original or appropriately licensed assets | PR-011 | License/provenance before publication |
| UXR-10 | Excessive design effort before implementation | Prioritize mandatory screens and core workflows | PR-008/002 | Progressive design; review affected slice DoR |

### 5.6 Shared mitigation themes

- **Unclear requirements:** document assumptions and establish the SRS.
- **Scope creep:** maintain the scope baseline and formal change management.
- **Overengineering:** justify each architectural decision.
- **Development delays:** deliver incrementally with accepted milestones.
- **Integration limitations:** use supported sandbox services and mock adapters.
- **Security vulnerabilities:** apply secure development and security testing.
- **Inventory inconsistency:** verify transaction management and concurrency.
- **Incomplete delivery:** prioritize the MVP before advanced features.

These themes guide response selection; they do not replace the specific mitigation, evidence or domain authority.

## 6. Selected Decision Index

### 6.1 Decision interpretation

The following 141 selected decisions establish the initial portfolio/design/planning direction. Their approval does
not settle qualifications or prove implementation. BD/RD/ADR/UXD details remain owned by the linked specification; SAD
entries index the logical-analysis decisions here with their behavioral authorities. PD entries index the planning
choices implemented by Development Plan, this register and Product Backlog. Preserve stable IDs when recording a real
revisit or supersession; do not copy full ADR rationale into a second maintained log.

### 6.2 BD decisions — 25 entries

| ID | Selected decision | Owning authority | Qualification / evidence gate |
| --- | --- | --- | --- |
| BD-001 | Single-brand B2C retail | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Single-brand; no vendor marketplace |
| BD-002 | Direct-to-consumer business model | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | D2C portfolio, not merchant validation |
| BD-003 | Online-first sales channel | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Online-first, no POS commitment |
| BD-004 | Bangladesh-only initial market | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Bangladesh only; no commercial compliance claim |
| BD-005 | Affordable to mid-range fashion | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Positioning assumption; no validated demand |
| BD-006 | Men's and Women's apparel | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Men/Women only |
| BD-007 | Contemporary and ethnic fusion | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Design positioning; secondary research |
| BD-008 | Inventory-led retail | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Inventory-led; no dropship |
| BD-009 | Single warehouse | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Single warehouse; no multi-location expansion |
| BD-010 | SKU-level inventory management | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | SKU variation, atomic stock |
| BD-011 | Guest and registered checkout | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Guest and account paths; proof gate |
| BD-012 | Cash on Delivery and digital payment | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | COD and mock/sandbox only |
| BD-013 | Third-party courier fulfillment | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Mock/manual third-party courier model |
| BD-014 | Area-based delivery charges | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Configurable area charges; zone/calendar detail open |
| BD-015 | Stock reservation at order placement | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Atomic placement; quote/cart not reserved |
| BD-016 | Independent order and payment statuses | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Independent lifecycle guards |
| BD-017 | Structured return, refund and exchange | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Return inspection/refund cap; CR-003–005 |
| BD-018 | Role-based staff responsibilities | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Scoped AUT; candidate grants denied |
| BD-019 | Configurable promotions and policies | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Mandatory policy distinct from optional marketing |
| BD-020 | BDT as operating currency | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | BDT minor units; CR-005 |
| BD-021 | Synthetic business and customer data | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Synthetic only |
| BD-022 | Sandbox or mock external integrations | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Mock/sandbox only |
| BD-023 | No multi-vendor functionality | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Excluded scope |
| BD-024 | No physical POS in initial release | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Excluded scope |
| BD-025 | No native mobile app in initial release | [Business Requirements](../01-product/business-requirements.md); [Business Rules](../01-product/business-rules.md) | Excluded scope |

### 6.3 RD decisions — 20 entries

| ID | Selected decision | Owning authority | Qualification / evidence gate |
| --- | --- | --- | --- |
| RD-001 | Email and password-based customer registration | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Identity design; secure sessions |
| RD-002 | Email verification for registered accounts | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Token validation and evidence pending |
| RD-003 | Email and mobile number required during guest checkout | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Guest required contact fields |
| RD-004 | Secure guest order-access credentials | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Order-bound verified guest access; bootstrap open |
| RD-005 | One primary outbound shipment per order | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | One primary shipment; exchange flow separate |
| RD-006 | Full and partial item returns supported | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Item quantities and refund cap |
| RD-007 | Equal-value, same-product variant exchanges in MVP | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Same product/equal value after inspection |
| RD-008 | One coupon per order | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | One coupon; optional promotion scope unchanged |
| RD-009 | Order-time price, address and cost snapshots | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Immutable purchase snapshots |
| RD-010 | Separate order, payment, shipment and after-sales states | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Eight logical state domains reconciled in WFS |
| RD-011 | Auditable stock movement history | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Stock ledger and concurrency tests |
| RD-012 | English UI with Bengali Unicode support | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | English UI; Bengali Unicode test |
| RD-013 | Asia/Dhaka business timezone | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Asia/Dhaka boundaries |
| RD-014 | 100 concurrent simulated users as baseline load target | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Load target, not measured |
| RD-015 | 99.5% targeted monthly availability | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Availability target, not SLA |
| RD-016 | 80% statement coverage target for identified business-logic modules | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Coverage target for identified modules |
| RD-017 | Daily backup with 24-hour RPO and 4-hour RTO | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | RPO/RTO targets; restore rehearsal |
| RD-018 | WCAG 2.2 AA storefront accessibility target | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Storefront accessibility target, not verified |
| RD-019 | Multi-factor authentication for publicly deployed privileged staff access | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | Privileged public deployment MFA; bootstrap/recovery open |
| RD-020 | Sandbox or mock external integrations in portfolio environment | [SRS](../02-requirements/srs.md); [Authorization](../03-system-analysis/authorization.md) | No real external transactions |

### 6.4 SAD decisions — 25 entries

| ID | Selected decision | Owning authority | Qualification / evidence gate |
| --- | --- | --- | --- |
| SAD-001 | Use separate logical order, payment, shipment and return lifecycles. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Eight domains in WFS; no enum collapse |
| SAD-002 | Track individual payment attempts independently. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Payment attempt not order state |
| SAD-003 | Preserve verified excess and late payments as financial exceptions. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Preserve late/excess verified facts |
| SAD-004 | Create initial inventory reservation during atomic order placement. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Atomic stock reserve checkout |
| SAD-005 | Online payment initiation deadline is 15 minutes. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | CR-001 15 minute initiation; unknown hold |
| SAD-006 | Unknown payment outcomes require reconciliation before unsafe release or retry. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | 5 minute reconciliation; no unsafe retry |
| SAD-007 | Escalate unresolved payment exceptions after 60 minutes. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | 60 minute escalation, not automatic release |
| SAD-008 | COD verification expires after 24 hours if unconfirmed. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | 24h unconfirmed COD expiry |
| SAD-009 | Confirmed orders retain valid allocations until fulfillment or cancellation. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Confirmed stock retained |
| SAD-010 | Inventory is consumed at physical courier handover. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Physical handover consumes stock |
| SAD-011 | Manager-authorized packed cancellation is an exceptional transition. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Manager packed exception; no handover |
| SAD-012 | Returned merchandise requires inspection before restocking. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Inspect before sellable restock |
| SAD-013 | Reserve replacement stock after successful return inspection. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | After successful inspection only |
| SAD-014 | Exchange requires an eligible equal-value variant of the same product. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Eligible equal value same product |
| SAD-015 | Refund limits include committed pending refund amounts. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Include committed pending refunds |
| SAD-016 | Allocate order-level discounts proportionally and deterministically. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Largest remainder stable ID; CR-005 |
| SAD-017 | Use original net purchase values for partial merchandise refunds. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Net purchase values; unit residual open |
| SAD-018 | Preserve order-time price, cost and address snapshots. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Historical snapshots immutable |
| SAD-019 | Cart merging must be idempotent and revalidate availability. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Idempotent merge; no reservation |
| SAD-020 | Guest order access is resource-specific and verified. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Exact order verified; proof gate open |
| SAD-021 | Staff authorization is deny-by-default and resource-scoped. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Deny default; scoped read/action |
| SAD-022 | Privileged role management cannot permit unrestricted self-escalation. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Independent approval; approver identity unresolved |
| SAD-023 | Business reporting distinguishes sales, collection and settlement events. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Delivery sales vs collections/settlement; CR-008 |
| SAD-024 | Notification failure cannot invalidate a committed purchase. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Durable notification after commit |
| SAD-025 | Critical operations require accountable event and audit history. | [System Analysis](../03-system-analysis/system-analysis.md); [Workflows](../03-system-analysis/workflows.md) | Accountable event/audit; privacy scope |

### 6.5 ADR decisions — 26 entries

| ID | Selected decision | Owning authority | Qualification / evidence gate |
| --- | --- | --- | --- |
| ADR-001 | Modular Monolith architecture | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Modular monolith; module boundaries |
| ADR-002 | TypeScript across frontend and backend | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | TypeScript selected; exact repository pins require reproducible full-stack compatibility evidence |
| ADR-003 | Next.js App Router frontend | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | App Router selected; route composition open |
| ADR-004 | NestJS backend | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Nest selected; wiring validation |
| ADR-005 | PostgreSQL relational database | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | PostgreSQL selected; real concurrency proof |
| ADR-006 | Prisma ORM with explicit SQL where required | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Prisma plus explicit SQL; migrations pending |
| ADR-007 | Integer minor-unit monetary representation | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Integer minor units; residual rules open |
| ADR-008 | Atomic conditional stock reservation | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Atomic conditional reserve; SPIKE-002 |
| ADR-009 | Explicit order and financial row locking | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Lock hierarchy and tests pending |
| ADR-010 | REST API and OpenAPI documentation | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Logical contracts; executable OpenAPI pending |
| ADR-011 | Server-side opaque sessions | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Opaque sessions; CSRF and revocation open |
| ADR-012 | RBAC with resource-scoped authorization | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | AUT explicit grants only |
| ADR-013 | Staff TOTP-based MFA | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | TOTP; enrollment/recovery open |
| ADR-014 | Provider adapter architecture | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Adapter contracts verified per provider |
| ADR-015 | Mock payment and SSLCOMMERZ sandbox | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Mock path; sandbox SPIKE-004 |
| ADR-016 | Mock/manual courier integration | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Live courier deferred |
| ADR-017 | Transactional Outbox | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Transactional outbox; ownership/dedupe open |
| ADR-018 | PostgreSQL-backed durable background jobs | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Durable PG jobs; lease/recovery open |
| ADR-019 | Idempotent business operation processing | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Scope/hash/TTL/retry contracts open |
| ADR-020 | S3-compatible media storage | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | S3 storage; private evidence validation |
| ADR-021 | PostgreSQL-based product search | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | PG search; multilingual testing |
| ADR-022 | Docker Compose initial deployment | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Initial compose; deployment rehearsal |
| ADR-023 | pnpm workspace monorepo | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Workspace compatibility spike |
| ADR-024 | GitHub Actions CI/CD | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | CI commands/rulesets unverified |
| ADR-025 | Moving weighted-average inventory cost | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Weighted-average residual/cost reversal open |
| ADR-026 | Off-host encrypted backups | [Architecture Decision Records](../04-architecture/adr/README.md); [Software Design](../04-architecture/software-design.md) | Encrypted off-host backup; recovery evidence |

### 6.6 UXD decisions — 25 entries

| ID | Selected decision | Owning authority | Qualification / evidence gate |
| --- | --- | --- | --- |
| UXD-001 | Modern editorial fashion visual direction | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Editorial direction; not tested |
| UXD-002 | Signature Burgundy primary brand color | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Burgundy palette selected; documented accessible pairings and restricted uses require implementation verification |
| UXD-003 | Warm-neutral surfaces and ink typography | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Semantic colors and contrast verification |
| UXD-004 | Source Serif 4, Inter and Noto Sans Bengali typography | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Font license/loading/fallback check |
| UXD-005 | Shared storefront and administration design foundations | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Shared tokens; contextual components |
| UXD-006 | Primitive, semantic and component token architecture | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Three token layers selected; complete mapping and browser/component validation remain pending |
| UXD-007 | Light theme for initial release | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Light theme only |
| UXD-008 | Mobile-first storefront design | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Responsive mobile-first verification |
| UXD-009 | Product-first homepage without auto-playing carousel | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | No auto-playing carousel |
| UXD-010 | Visible size and color selection | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Size/color availability states |
| UXD-011 | URL-persistent product filtering | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | URL persistence behavior |
| UXD-012 | Guest checkout as a prominent path | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Guest path; not guest-order access grant |
| UXD-013 | Section-based single-page checkout | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Section-based checkout, recovery tested |
| UXD-014 | Transparent area-based delivery charges | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Area-based charges; delivery rules |
| UXD-015 | Separate payment success, failure and unresolved states | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Success/failure/unresolved separate |
| UXD-016 | Customer-friendly order tracking timeline | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Verified order tracking |
| UXD-017 | Item-level return and exchange interface | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Item-level eligible returns/exchanges |
| UXD-018 | Task-oriented administrative navigation | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Task-based admin navigation |
| UXD-019 | Reusable administrative data tables | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Accessible table variants |
| UXD-020 | State-dependent and permission-dependent actions | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Server-enforced permission/state guards |
| UXD-021 | Explicit confirmation for financially significant operations | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Explicit financial action confirmation |
| UXD-022 | WCAG 2.2 AA storefront accessibility target | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | WCAG target, no conformance claim |
| UXD-023 | 44 px preferred mobile touch targets | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Preferred touch size, not universal compliance proof |
| UXD-024 | Restrained motion with reduced-motion support | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Reduced-motion and keyboard testing |
| UXD-025 | Comprehensive feedback and exception states | [UI/UX Specification](../05-design/ui-ux-specification.md); [Design System](../05-design/design-system.md) | Loading/error/empty/recovery coverage |

### 6.7 PD decisions — 20 entries

| ID | Selected decision | Owning authority | Qualification / evidence gate |
| --- | --- | --- | --- |
| PD-001 | Agile-inspired iterative development | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Iterative delivery |
| PD-002 | Two-week planning iterations | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Two-week cadence |
| PD-003 | Kanban-based task tracking | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Board configuration/live execution state not established by documentation |
| PD-004 | 25 productive hours/week planning capacity | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | 25h/week unverified capacity |
| PD-005 | Maximum one active implementation task | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | One active task; review cap 2 |
| PD-006 | GitHub Issues and Projects for execution management | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Execution tools selected; actual setup and use require reconciliation |
| PD-007 | Short-lived feature branches and pull requests | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Branch/PR rulesets pending |
| PD-008 | Early end-to-end vertical slice | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Early COD slice not full MVP |
| PD-009 | Requirements-based MVP release gates | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | All applicable mandatory scope and quality gates |
| PD-010 | Should/Could features deferred to enhancement releases | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Should/Could later |
| PD-011 | Three-point effort estimation | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Estimates not measured |
| PD-012 | 20% contingency reserve | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Reserve 20% tracked separately |
| PD-013 | Rolling-wave iteration planning | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Progressive planning beyond first four iterations |
| PD-014 | Continuous testing throughout implementation | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Continuous test evidence pending |
| PD-015 | Explicit Definition of Ready and Definition of Done | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | DoR/DoD not proof of ready items |
| PD-016 | Timeboxed architecture validation spikes | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Eight planned spikes |
| PD-017 | Progressive high-fidelity UI design completion | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Progressive high fidelity; Figma outstanding |
| PD-018 | Local-first infrastructure cost strategy | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Local first; no approved spend |
| PD-019 | Formal change control after baseline approval | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Owner CR required |
| PD-020 | Evidence-based portfolio presentation | [Development Plan](development-plan.md); [Product Backlog](product-backlog.md) | Evidence before portfolio claims |

## 7. Open Issues and Effective Requirement Decisions

### 7.1 Open-issue register

The 15 stable OI entries retain the current SRS disposition. A resolved policy or selected approach can still require
exact contracts and runtime evidence. Current disposition is shown directly; implementation is not accepted by
documenting the decision.

| ID | Question | Current SRS disposition | Accountable area | Next safe gate | Residual action / evidence |
| --- | --- | --- | --- | --- | --- |
| OI-001 | Specific technology stack | Selected, validation pending | Architecture | SPIKE-001 / I01-004 | Compatible tested runtime, packages, pin and clean build |
| OI-002 | Payment provider and supported API operations | Selected, access/testing pending | Integrations | SPIKE-004 / payment slice | Credentials/access and supported initiate/validate/refund behavior; fallback mock, no live |
| OI-003 | Courier provider | Resolved for demo; commercial deferred | Fulfillment | Courier slice / separate commercial gate | Mock/manual tracking and handover; live provider decision deferred |
| OI-004 | Detailed role-action permission matrix | Logical decision approved; verification pending | Security | SPIKE-006 / before each protected operation | 19 pending action decisions deny; D decomposition/approver/fields resolved explicitly; negative tests |
| OI-005 | Payment reservation reconciliation timeout and manual escalation rules | Resolved in baseline | Payments | Payment expiry slice; SPIKE-004/005 | CR-001 policy 15/5/60; verified terminal outcomes, late/excess recovery and race tests |
| OI-006 | COD confirmation deadline and abandoned-order expiration | Resolved in baseline | Orders | COD slice; SPIKE-005 | CR-002 24h unconfirmed expiry; confirm-vs-expire atomic tests |
| OI-007 | Detailed exchange, inspection rejection and fulfillment exception states | Resolved at business behavior level | Orders / After-sales | Fulfillment & after-sales slices | CR-003/004 packed cancellation and inspection/reservation guards; state/evidence tests |
| OI-008 | Data retention periods and anonymization process | Partially resolved | Security / Operations | Before retention jobs and public demo; commercial gate separately | Retention defaults; anonymization, holds, backup/restore procedure and legal review outstanding |
| OI-009 | Performance test infrastructure and exact load model | Partially specified | QA / Operations | [Test Plan](../07-quality/test-plan.md); MS-009 | Exact workload/host/device conditions, metrics and benchmark evidence |
| OI-010 | Hosting budget and development timeline | Planning assumptions approved | Owner / Planning | Before bootstrap spend / commitments; iteration review | Confirm hardware, capacity, budget, target date, velocity; no assumed approval to buy |
| OI-011 | Final visual brand identity | Design specification selected | UI/UX | Before affected UI DoR | Brand foundations approved; progressive high-fidelity, token mapping and user/a11y checks |
| OI-012 | Live commercial taxation and regulatory compliance | Commercial launch prerequisite | Owner / Product | Before any commercial launch | Qualified legal/tax/privacy review and actual provider agreements; out of demo scope |
| OI-013 | Coupon allocation, refund proration and rounding details | Core decision approved; residual details open | Finance / DBD | Before checkout/partial refund arithmetic | CR-005 minor units, largest remainder and cap fixed; per-unit residual, shipping and exceptional proration decisions |
| OI-014 | Guest cart merging after customer login | Resolved in baseline | Shopping | Cart/login merge slice | CR-006 idempotent merge, cap, notify, retain originals on failure; no hold |
| OI-015 | Exact KPI reporting cutoffs and cost recognition rules | Recognition rules approved | Finance / Reporting | Before recognized facts and reporting slice | CR-008 delivery, collection/settlement, cost and period policy fixed; KPI denominator and loss treatment details/test |

### 7.2 Effective requirements amendments

| Amendment | Effective guard to preserve | Residual evidence / gate |
| --- | --- | --- |
| CR-001 | 15-minute initiation cutoff; 5-minute unknown reconciliation; 60-minute escalation; preserve late/excess; no unsafe release/retry or reopening terminal cancellation | Provider adapter and recovery tests |
| CR-002 | Expire unconfirmed COD after 24h; confirmed holds persist | Race and scheduler proof |
| CR-003 | Packed cancellation exceptional manager authority; no handover; resolve booking and payment safely | Concurrent handover and cancellation tests |
| CR-004 | Reserve eligible replacement only after successful inspection; same product/equal value; sellable restock only | Exception and replacement dispatch tests |
| CR-005 | Integer BDT minor units; round half up; largest remainder stable item tie; original net refund and committed pending cap | Per-unit residual and shipping decisions, concurrent refund tests |
| CR-006 | Idempotent cart merge, sum/cap/revalidate/notify; preserve originals on failure; no reservation | Retry and guest principal binding tests |
| CR-007 | Deny by default, resource/state scope, MFA and separate privileged approval, no self escalation | AUT/SEC decisions, negative tests |
| CR-008 | Delivery-recognized gross sales, independent collections and settlements, later adjustments, purchase-time cost reversal only for sellable restore; Asia/Dhaka period | Financial test fixtures and KPI details |

CR-001–008 are incorporated into the initial approved SRS 1.0. Their identifiers are not available for reuse. Apply
the effective rule together with the requirement: 15-minute online initiation/5-minute reconciliation/60-minute
escalation, 24-hour unconfirmed COD expiry, guarded packed cancellation, inspected returns/equal-value exchange,
verified refund caps including committed pending amounts, idempotent cart merge, scoped authorization and separate
privileged approval, and delivery-recognized financial facts. Exact residual calculations/contracts require their
gate; they do not reopen these rules implicitly.

## 8. Cross-Domain Decision and Evidence Gates

### 8.1 Gate register

| Gate | Decision question | Related controls | Accountable area | Latest safe gate | Required outcome / evidence | Disposition |
| --- | --- | --- | --- | --- | --- | --- |
| RDR-G01 | Kickoff capacity, budget and machine | OI-010; PR-002/005/009; PMP | Owner / Planning | Before committing execution dates or paid resources; recheck current foundation | Actual availability/hardware, budget cap, accepted work and execution origin; reforecast from observed work | Open / planned evidence |
| RDR-G02 | Runtime compatibility and dependency pinning | OI-001; SPIKE-001; ENG-C01; SDD F-01 | Architecture / Engineering | I01-004 | Retain declared runtime/package pins and lockfile; record clean compatible install/build/start of the selected stack | Open / planned evidence |
| RDR-G03 | Repository workflow, CI and conventions | ENG-C02–05/08/13; PD-006/007/014/015 | Engineering | I01-002/007; before merge/public release | Reconcile declared CI/scripts; verify actual run/failure gates, ruleset capability, scans, fixture isolation and retention | Open / planned evidence |
| RDR-G04 | Shared transaction boundary, lock hierarchy | SPIKE-002/003; SDD F-02–06; CR-001–005 | Architecture / DBD | I01-008/009 and checkout/finance slice | One transaction coordinator, real PG rollback and race tests; no double implementation | Open / planned evidence |
| RDR-G05 | Schema and migration exactness | DBD ; ENG-C07 | DBD / Engineering | Before affected migration | Confirmed schema types/constraints/indexes/deletion rules; reproducible migration and restore proof | Open / planned evidence |
| RDR-G06 | Catalog publication, SKU and search | DBD ; SDD F-24/25; EP-G04/05 | Catalog / DBD / API | Catalog slice | Variant filter same eligible SKU, category cycle guard, publication and cache invalidation tests | Open / planned evidence |
| RDR-G07 | Explicit action grants and field scopes | AUT; F-21; OI-004; CR-007 | Owner / Security | Before affected protected action | Approve/reject/defer each candidate role/resource/field/state scope; keep deny until approved | Open / planned evidence |
| RDR-G08 | Privileged bootstrap, approval, MFA | AUT A08-15–17; SEC; EP-G07/08; SPIKE-006 | Owner / Security | Before privileged accounts or role writes | Independent approver identity, bound approval and one-time application; secure bootstrap/recovery; no self-escalation | Open / planned evidence |
| RDR-G09 | Guest proof, cookies, CSRF and revocation | AUT A08-21/30; SDD F-07/22; EP-G09; SPIKE-006 | Identity / Security | Before protected guest/order and staff flows | Order-specific proof, current authorization, audience isolation and concurrent revoke tests | Open / planned evidence |
| RDR-G10 | Quote, version and idempotency | SDD F-08/09; API; CR-005/006 | Shopping / API / DBD | Before checkout and cart merge | Authoritative prices/stock, stale quote handling, atomic claim, canonical hash/replay and retention decision | Open / planned evidence |
| RDR-G11 | Payment provider contract and unknown outcome | OI-002/005; EP-G20; SDD F-10/11; SPIKE-004 | Payments / Finance | Before payment slice reliance and any sandbox acceptance | Verified callback payload/ACK/query support; 15/5/60 rule; mock fallback documented; no live config | Open / planned evidence |
| RDR-G12 | Outbox, leases and notification recovery | SDD F-14–16; EP-G17; SPIKE-005; ENG-C10 | Architecture / Worker | Before expiry/notification external effects | Durable dedupe identity, lease fencing, retry/dead-letter evidence; no exact-once claim | Open / planned evidence |
| RDR-G13 | COD, booking, dispatch and RTO | OI-003/006/007; EP-G02/11; CR-002/003 | Orders / Fulfillment | Before COD/fulfillment slices | Verified collection facts; booking unresolved handled; cancel-vs-handover and RTO proof | Open / planned evidence |
| RDR-G14 | Return, inspection and replacement | OI-007; EP-G03/12; CR-004 | After-sales / Inventory | Before returns/exchange slice | Private evidence scope, inspection/restock eligibility and exception actor; no early reserve | Open / planned evidence |
| RDR-G15 | Refund, money and cost residuals | OI-013/015; EP-G13; F-13/17/18; CR-005/008 | Finance / DBD | Before affected checkout/refund/reporting calculation | Define per-unit rounding, shipping, cost residual/return losses, refund retry and cap tests | Open / planned evidence |
| RDR-G16 | Delivery rules and policy management | EP-G01/06; F-20; BRP/SRS | Product / API | Before policy and shipping slice | Mandatory policy independent of optional CMS; scoped publish/zone updates and area/calendar bounds | Open / planned evidence |
| RDR-G17 | Media security and asset provenance | EP-G03/04; SPIKE-007; SEC; PR-011 | UI / Security / Storage | Before asset upload and public content | Public/private separation, upload limits/type, signed authorization, cleanup and licenses | Open / planned evidence |
| RDR-G18 | Secrets, logging, audit and privacy | SEC; OI-008; DBD; ENG-C08/13 | Security / Operations | Before sensitive logs/jobs and public demo | Least privilege DB roles, redaction sentinel checks, custody/rotation, retention holds, scoped audit; no real PII | Open / planned evidence |
| RDR-G19 | OpenAPI and client contract drift | API; ENG-C06; EP-G01–20 | API / Engineering | Before affected client integration | Resolve DTO/status/errors and API gaps; validate generated client contract; no implicit grants | Open / planned evidence |
| RDR-G20 | UI design and token implementation | OI-011; UXD; DS ; PR-008 | UI / UX | Before affected UI DoR | High-fidelity required journey, responsive tokens, focus/disabled contrast, font/asset checks, prototype evidence | Open / planned evidence |
| RDR-G21 | Performance and accessibility evidence | OI-009; ENG-C11; UXD/DS; SRS NFR | QA / Operations | [Test Plan](../07-quality/test-plan.md) / affected slice / MS-009 | Define workload/environment; measure actual thresholds and WCAG workflow tests | Open / planned evidence |
| RDR-G22 | Deployment, recovery and monitoring | SPIKE-008; ADR-022/026; PR-009/012; SEC | Operations / QA | Before public release | Compose health, migration safety, off-host restore, recovery reconciliation and alert/runbook evidence | Open / planned evidence |
| RDR-G23 | Enhancement scope and optional endpoints | EP-G14–16/18/19; PD-010; PR-014 | Product | Before enhancement implementation | Keep Should/Could deferred; scoped permissions and acceptance criteria reviewed | Scope guard active; enhancement capability deferred to v1.1/v1.2 |
| RDR-G24 | Commercial launch and public evidence | OI-012; EIR-006; PR-015; PD-020 | Owner / Product | Demo release and separate commercial gate | Demo label and synthetic data verified; no live transactions or legal/commercial claims; separate launch review | Demo evidence open; commercial branch deferred outside portfolio scope |

RDR-G01–024 group related domain questions; they do not replace detailed finding IDs or add scope. A gate applies to
its affected slice. G23 enforces deferral and requires decisions when enhancements are selected; it is not a demand to
implement them for v1.0. G24 requires truthful demo evidence and disabled live transactions; commercial launch review
is a separate deferred branch. A gate closes only when its required decision and evidence are recorded.

### 8.2 Domain ownership and finding handoff

| Concern | Current owning document | Review responsibility |
| --- | --- | --- |
| Product scope and assumptions | [project-charter.md](../01-product/project-charter.md) | Charter assumptions, constraints, risks and resource boundaries |
| Business choices and exposures | [business-requirements.md](../01-product/business-requirements.md) | BD and BRS registers; external validation limitations |
| Business policy | [business-rules.md](../01-product/business-rules.md) | Effective rules, exception authority and residual business decisions |
| Requirements / OI / CR | [srs.md](../02-requirements/srs.md#8-open-requirements-and-change-control) | Current obligations, residual issues and formal scope changes |
| Logical collaboration | [system-analysis.md](../03-system-analysis/system-analysis.md) | Responsibilities, invariants and residual analysis questions |
| Use cases and lifecycles | [workflows.md](../03-system-analysis/workflows.md) | State transitions, race scenarios and handoff guards |
| Action grants and privileged access | [authorization.md](../03-system-analysis/authorization.md#6-pending-grants-and-decisions) | Candidate actions, A08 findings and explicit decision requirements |
| Software architecture | [software-design.md](../04-architecture/software-design.md#73-risks-and-open-design-decisions) | F-01–034 and technical refinement gates |
| Persistence | [database-design.md](../04-architecture/database-design.md#73-data-obligations-and-pending-decisions) | Data obligations, integrity and exact physical decisions |
| API operations | [api-design.md](../04-architecture/api-design.md#53-pending-operations-and-design-decisions) | EP-G01–020; contract and resource scope decisions |
| Security | [security-design.md](../04-architecture/security-design.md#63-residual-risks-ownership-and-review-triggers) | Residual threats, control ownership and assurance evidence |
| Engineering workflow | [engineering-standards.md](../04-architecture/engineering-standards.md#73-open-conventions-and-maintenance) | ENG-C01–013; actual tool/ruleset/evidence choices |
| Technical selection rationale | [README.md](../04-architecture/adr/README.md) | ADR-001–026; per-record validation and revisit triggers |
| UI behavior and design choices | [ui-ux-specification.md](../05-design/ui-ux-specification.md#84-open-decisions-risks-and-review-triggers) | UXD, view/journey design, accessibility and usability gates |
| Component and token contracts | [design-system.md](../05-design/design-system.md#92-open-design-and-verification-decisions) | Token mappings, restricted pairings and component verification |
| Capacity and commitment | [development-plan.md](development-plan.md#11-readiness-and-open-planning-decisions) | DP-A01–036; forecast and slice prerequisites |
| Work acceptance and mapping | [product-backlog.md](product-backlog.md#8-readiness-review-and-maintenance) | PBL-A01–047; refinement and reverse associations |
| Verification planning | [traceability-matrix.md](../02-requirements/traceability-matrix.md) | Requirement chain and pending verification; [Test Plan](../07-quality/test-plan.md) owns verification strategy; execution evidence remains pending |

Review the exact current domain finding before linking a live issue. Keep one concrete question/evidence record shared
across its affected gates. The linked domain register owns its detailed decisions and evidence.

### 8.3 Pending action decisions

| Action | Candidate roles | Release | Conditions / rationale | Disposition |
| --- | --- | --- | --- | --- |
| `category.write` | MGR CAT (candidate) | M | FR-066, UC-018; catalog responsibility supports candidate, explicit action grant missing | Pending explicit owner decision; deny candidate action |
| `collection.write` | MGR CAT (candidate) | M | FR-067, UC-018; marketing campaign assignment is not unrestricted collection editing | Pending explicit owner decision; deny candidate action |
| `product.media.manage` | MGR CAT (candidate) | M | FR-071; product-only upload/attach, no arbitrary private asset read | Pending explicit owner decision; deny candidate action |
| `inventory.movement.read` | INV MGR (candidate); other authorized readers limited | M | FR-080; clarify movement fields and actor visibility | Pending explicit owner decision; deny candidate action |
| `shipment.book` | MGR ORD (candidate) | M | FR-050–051, UC-023; explicit dispatch grant does not fully define booking authority | Pending explicit owner decision; deny candidate action |
| `shipment.event.manual` | MGR ORD (candidate) | M | FR-052/054; verified evidence, no stale regression; no financial authority | Pending explicit owner decision; deny candidate action |
| `shipment.reattempt_rto` | MGR ORD (candidate) | M | FR-054; verified reattempt or receipt, no second consumption | Pending explicit owner decision; deny candidate action |
| `payment.transaction.read` | FIN (candidate detailed records); OWN MGR summaries only | M | FR-033–038, UC-024; financial reconciliation supports necessary access, field scope unresolved | Pending explicit owner decision; deny candidate action |
| `payment.exception.resolve` | FIN (candidate) | M | FR-037/038, CR-001; specify resolution types and guards; not arbitrary order confirm | Pending explicit owner decision; deny candidate action |
| `customer.search` | SUP; FIN restricted (candidate) | M | FR-086; scoped search and projections; no arbitrary enumeration | Pending explicit owner decision; deny candidate action |
| `return.exception_review` | SUP and/or MGR (candidate) | M | BRP return exceptions; exact policy exception authority not settled | Pending explicit owner decision; deny candidate action |
| `return.receive` | INV MGR (candidate) | M | FR-060; inspection grant does not explicitly assign receipt; coordinate SUP case visibility | Pending explicit owner decision; deny candidate action |
| `return.read_inspection` | INV MGR; SUP relevant summary (candidate) | M | FR-060/064; field and evidence scope | Pending explicit owner decision; deny candidate action |
| `exchange.allocate_confirm` | INV MGR (candidate) | M | FR-062; after successful inspection, same product/equal value; no early hold | Pending explicit owner decision; deny candidate action |
| `exchange.dispatch` | ORD MGR (candidate) | M | FR-062/079, UC-026; valid allocation, handover only; role not explicitly granted for replacement | Pending explicit owner decision; deny candidate action |
| `refund.read` | FIN; SUP/OWN/MGR limited summary (candidate) | M | FR-039/063; Phase 03 broad read vs Phase 04 summary; exact record fields unresolved | Pending explicit owner decision; deny candidate action |
| `report.export` | OWN MGR FIN (candidate scoped) | C | FR-098 C; no implied export from read; explicit field allowlist required | Pending explicit owner decision; deny candidate action |
| `staff.read` | ADM (implied lifecycle); OWN oversight only (candidate) | M | FR-083; Phase 03 OWN broad staff read not confirmed granularly | Pending explicit owner decision; deny candidate action |
| `role.assignment.approval.decide` | separate owner-authorized approver (identity unresolved) | M | FR-084, Phase 05 privileged_approvals; requester ≠ approver; no self-benefit escalation | Pending explicit owner decision; deny candidate action |

These 19 decisions comprise 18 actions with pending P cells and `role.assignment.approval.decide`, for which a
separate approver identity/grant remains unresolved. This checklist mirrors Authorization; its operative grant matrix
remains authoritative. Existing E/R grants keep their narrow conditions; D decomposition requires separate validation
before independent mapping. Denying a candidate part does not revoke an already explicit grant.

Before enabling a candidate action, record approve/reject/defer, exact roles, resource/field/state scope, release,
independent-approval conditions where applicable, owner/date and decision reference in Authorization. Reconcile API,
permission seeds, UI and scoped positive/negative tests. No endpoint, worker, view, fixture, backlog item or document
approval can grant missing authority. Keep candidates denied until their explicit scoped decision is recorded.

### 8.4 Gate execution and closure

At refinement, link the concrete unresolved question to its domain IDs, BL items and relevant gate. Record owner,
latest safe point, expected outcome, dependencies and evidence. Resolve kickoff/capacity and current foundation first;
bring identity/catalog/checkout and later fulfillment/aftersales decisions forward only for their affected slices.

Close a decision with its accepted rationale and updated authorities; close the evidence gate only with its observed
result and limitations. Failed or inconclusive evidence leaves the affected claim blocked. Keep remaining mandatory
scope visible. A mock fallback can support the approved simulated payment scope with explicit review; it does not
prove sandbox integration. Do not treat an optional or commercial-only gate as an unrelated kickoff blocker.

## 9. Technical Validation and Readiness

### 9.1 Experiment and gate associations

| ID | Experiment | Required success condition | Included hours | Execution gate | Related gate group | Evidence focus | Verification disposition |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together | 5 | I01-004 / kickoff | RDR-G02 | Existing pins require clean reproducible compatibility evidence | Planned verification; execution evidence to reconcile |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test | 6 | I01-008 / kickoff | RDR-G04 | Real PG parallel transactions; no overselling | Planned verification; execution evidence to reconcile |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together | 5 | I01-009 / kickoff | RDR-G04 | Shared transaction rollback, no orphan effects | Planned verification; execution evidence to reconcile |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work | 8 | Payment integration slice | RDR-G11 | Sandbox access/capabilities; deterministic mock fallback | Planned verification; execution evidence to reconcile |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation | 8 | Worker/expiry slice | RDR-G12 | Crash/restart and no unsafe duplicate effects | Planned verification; execution evidence to reconcile |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement | 8 | Protected identity slice | RDR-G07–09 | MFA, scoped grants, revocation and negative tests | Planned verification; execution evidence to reconcile |
| SPIKE-007 | Object storage | Validated public/private media workflow | 5 | Media slice | RDR-G17 | Public/private authorization, upload and cleanup | Planned verification; execution evidence to reconcile |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks | 5 | Deployment slice | RDR-G22 | Containers health, migration and recovery | Planned verification; execution evidence to reconcile |

Development Plan owns the eight timeboxes and their 50-hour total within the base. Preserve actual results even when
the timebox expires without a pass. A provider access limitation is an outcome to review, not a passed integration.
For each experiment record configuration, procedure, expected/observed behavior, artifacts, limitation and owner
response. Reconcile any retained implementation evidence before assigning live state.

### 9.2 Foundation and release interpretation

The repository already contains workspace/apps, selected pins, a database Compose service and declared CI checks. They
require relevant reproduction and acceptance evidence. Domain Prisma models are not implemented in the inspected
schema. The current approved documentation package includes the planning documents and RTM;
[Test Plan](../07-quality/test-plan.md) is approved; execution acceptance remains separate. I01-001 package/index
acceptance and the initial compatibility/concurrency/rollback experiments remain distinct gates.

No application tests, provider calls, infrastructure startup, browser conformance, live board setup or mitigation
execution is established by this register. Verify each required slice and public release gate with actual evidence;
availability, RPO/RTO, performance and accessibility figures remain targets until measured within a stated scope.

## 10. Review Triggers and Response

### 10.1 Material response triggers

| Trigger | Required response | Accountable hat | Required evidence |
| --- | --- | --- | --- |
| Two iterations consistently miss estimated capacity | Recalculate development velocity and milestones | Owner / Planning | Actual vs planned hours over two iterations; record revised forecast |
| Effort exceeds baseline by more than 20% | Review scope, estimates and remaining contingency | Owner / Planning | Review baseline variance and reserve consumption; owner CR if scope changes |
| Payment provider behavior cannot be verified | Continue mock path; document sandbox limitation | Integrations | Record unsupported/unknown sandbox behavior and mock evidence |
| Inventory or refund concurrency test fails | Pause affected feature progression and resolve | Inventory / Finance | Fail affected test gate; reproduce and fix before progression |
| Critical security defect identified | Block release | Security | Block release; triage and retest, no bypass via schedule pressure |
| High-fidelity design effort delays implementation | Prioritize mandatory journey designs | UI / Planning | Review affected mandatory journey designs and defer nonessential polish |
| Hosting costs exceed approved budget | Review sizing, provider or deployment duration | Owner / Operations | Compare actual cost against owner-approved cap; cap not supplied |
| New feature requested during MVP | Submit change request | Owner / Product | Change request and impact assessment before scope/backlog change |

### 10.2 Review cadence and escalation records

Review at iteration planning/review, before dependent work becomes Ready, at milestone exit, after failed spikes or
material defects, before spending and before release. Use actual versus estimated effort, cycle time, WIP, blocked
age, requirement acceptance and defect severity from execution records. Reforecast after two missed-capacity cycles or
more than 20% effort overrun; scope changes require explicit review. Review all high risks at milestone exit.

For a critical security/integrity finding, contain the affected path, retain reproducible evidence, resolve and retest
before progression/release. Record material assessment/disposition changes with the prior state, trigger, owner/date,
linked evidence, remaining exposure and next review. Risk response approval does not itself reduce an initial score.
Commercial operation requires its separate decision even if a portfolio planning risk is accepted.

## 11. Change, Decision and Acceptance Workflow

### 11.1 Decision routing and control

Submit the question/change with business justification, affected requirements/rules and options including no change or
deferral. Assess scope, effort, schedule, cost, security, data integrity, contracts, tests and documentation. The
Project Owner approves, rejects or defers with rationale, effective release and next action. Update the affected
SRS/Business Rules/Authorization/ADR/design, traceability and backlog before implementation and verification.

Use CR for scope/business-rule changes, ADR for architecture decisions, explicit Authorization decisions for candidate
grants, and reviewed PR/config records for engineering changes that preserve contracts. One cross-domain decision can
link several authorities without duplicate logs. Preserve stable IDs, prior assessments and explicit supersession for
actual later changes; allocate new IDs only when a real record exists. The initial eight CR IDs cannot be reused. A
risk acceptance alone cannot waive a mandatory requirement or enable commercial transactions.

### 11.2 Reusable record field sets

| Record | Required fields |
| --- | --- |
| Risk review | Risk ID; trigger/evidence; previous P/I and revised P/I if applicable; response; remaining exposure; owner disposition; review date; issue/evidence link |
| Decision / issue | IDs; question; context; options including defer/no change; recommendation; impact; accountable owner; approved/rejected/deferred disposition; rationale; decision date; effective release; affected authorities; evidence; next gate |
| Change request | Request ID and date; requester; title; description; business justification; affected requirements/modules/rules; scope, effort, schedule, cost, security, data integrity, testing and documentation impact; proposed priority; decision; owner; decision date; target release; SRS version |
| Risk acceptance | Risk ID; residual exposure; rationale; affected scope; limitations; expiry or review trigger; approving owner and date; evidence; remaining mandatory gates |

These are empty record definitions. Outcome, approval date, evidence links, residual assessment and live identifiers
are supplied only when used. For risk acceptance include the exact residual exposure, rationale, scope, limitations,
expiry/review trigger and explicit owner decision. A privileged in-application approval still needs its independently
authorized actor; project-level sign-off does not supply it.

## 12. Governance Review and Maintenance

### 12.1 Governance review register

| ID | Impact | Governance concern | Required response | Review gate / accountable area |
| --- | --- | --- | --- | --- |
| RDR-A01 | High | Risk/exposure inventories overlap and TR/UXR use local references | Retain 15 scored PR and 44 related exposures with distinct domain evidence; do not sum as independent risks. | Project Owner / relevant domain and affected slice |
| RDR-A02 | High | Qualitative risk labels differ from numeric scores | No invented conversion; preserve numeric PR scores and risk bands | Project Owner / relevant domain and affected slice |
| RDR-A03 | Medium | Responsibility areas are assigned; current/residual scores remain unassessed | Use assigned solo responsibility hats; assess residual scores only after evidence-based owner review | Project Owner / relevant domain and affected slice |
| RDR-A04 | High | Approval can be confused with mitigation execution | Separate decision and evidence states; no verified closures | Project Owner / relevant domain and affected slice |
| RDR-A05 | High | Early assumptions now adopted but real-client validation absent | Track adopted scope separately from external validation | Project Owner / relevant domain and affected slice |
| RDR-A06 | High | Capacity, hardware, skill, budget and deadline unconfirmed | Confirm kickoff facts and spending cap; keep relative estimate | RDR-G01 |
| RDR-A07 | Medium | Estimate reserve and spikes may be double counted | 50h included in 1,275h; 255h reserve separate | Project Owner / relevant domain and affected slice |
| RDR-A08 | High | Approved selected choices retain qualifications and evidence gaps | Index all 141 decisions with current authorities; separate selection approval from verification. | Project Owner / relevant domain and affected slice |
| RDR-A09 | High | A resolved OI policy can retain an implementation obligation | Show current SRS disposition for all 15 OI entries and track residual evidence at the latest safe gate. | Project Owner / relevant domain and affected slice |
| RDR-A10 | High | Approved policy amendments could be reopened or silently overwritten | Index effective amendments separately; no policy change without CR | Project Owner / relevant domain and affected slice |
| RDR-A11 | Critical | Pending action decisions may be implicitly activated through sign-off | Keep 18 P-bearing actions and the unassigned independent approval action denied until explicit scoped decisions. | RDR-G07 |
| RDR-A12 | Critical | Privileged approval independent actor and recovery unspecified | No self-escalation; resolve bootstrap, approver and recovery before privileged access | RDR-G08 |
| RDR-A13 | Critical | Guest access and concurrent revocation not finalized | Require order proof, current scoped auth, CSRF and revocation tests | RDR-G09 |
| RDR-A14 | High | Declared runtime/package pins lack complete compatibility acceptance evidence | Retain repository pins; record clean reproducible build/start/test compatibility and reviewed updates. | RDR-G02 |
| RDR-A15 | High | ORM/schema/locking designs not executable | Migrations and transaction proof before affected operations | RDR-G04/05 |
| RDR-A16 | High | Catalog publication/search/cache correctness unverified | Test eligible variants, authoritative checkout and cache visibility | RDR-G06 |
| RDR-A17 | Critical | Payment unknown outcome and quote/idempotency details incomplete | No unsafe retry or release; exact adapter and atomic claim evidence | RDR-G10/11 |
| RDR-A18 | Critical | Durable job external side-effect duplication risk | Recover leases, dedupe and reconcile; no exactly-once claim | RDR-G12 |
| RDR-A19 | High | COD and courier events lack operational verification | Confirm/expire, cancel/handover and collection evidence tests | RDR-G13 |
| RDR-A20 | High | Return evidence and exchange exception authorities unresolved | Explicit scope, successful inspection before allocation and eligible restock | RDR-G14 |
| RDR-A21 | Critical | Refund and weighted-average cost residual rules incomplete | Decide residual arithmetic and obligation/attempt semantics; test caps | RDR-G15 |
| RDR-A22 | High | Mandatory policy management could be omitted with CMS | Maintain mandatory policy contract and scope; CMS later | RDR-G16 |
| RDR-A23 | High | Delivery zone/calendar bounds unresolved | Define applicable area/calendar and validation before affected slice | RDR-G16 |
| RDR-A24 | High | Private media/asset license evidence missing | Validate storage flow, upload bounds, provenance and authorized reads | RDR-G17 |
| RDR-A25 | High | Retention/anonymization and legal obligations incomplete | Preserve demo retention, legal holds and transaction facts; separate legal review | RDR-G18 |
| RDR-A26 | High | Secrets, audit and logging operational controls not verified | Redaction, custody, DB grants and scoped audit evidence | RDR-G18 |
| RDR-A27 | High | Logical API contracts not executable | Resolve endpoint gaps and DTO/client generation; no assumed OpenAPI completeness | RDR-G19 |
| RDR-A28 | Medium | Declared CI and local conventions require verified execution and ruleset decisions | Reconcile existing workflow/scripts and ENG-C01–013; record checks, failure propagation and actual supported rules. | RDR-G03 |
| RDR-A29 | High | High fidelity and accessibility verification missing | Progressive mandatory screens, browser/AT validation and token decisions | RDR-G20/21 |
| RDR-A30 | High | Performance model and hosting sizing unvalidated | [Test Plan](../07-quality/test-plan.md) exact workload and actual measurements before public release | RDR-G21 |
| RDR-A31 | High | Recovery and infrastructure not tested | Rehearse restore, recovery and monitoring; no availability claim | RDR-G22 |
| RDR-A32 | High | Optional scope can creep into MVP | Keep Should/Could deferred; owner CR for scope change | RDR-G23 |
| RDR-A33 | Critical | Demo readiness may be overstated as commercial readiness | Synthetic demo and truthful limitations; separate qualified review for launch | RDR-G24 |
| RDR-A34 | Medium | Multiple risk/decision trackers risk divergence | One Markdown baseline plus live issue links, not duplicate active logs | Project Owner / relevant domain and affected slice |
| RDR-A35 | High | Document preparation cannot establish execution acceptance | Reconcile retained evidence by slice; never mark an unexecuted spike/test or mitigation as passed. | Project Owner / relevant domain and affected slice |
| RDR-A36 | Medium | Risk triggers require concrete execution evidence | Apply all eight triggers with the assigned owner, evidence and response | Project Owner / relevant domain and affected slice |
| RDR-A37 | Medium | Future changes must not reuse allocated identifiers | Keep stable ID history and explicit supersession; new IDs only for actual changes | Project Owner / relevant domain and affected slice |
| RDR-A38 | High | Audit severity labels not interchangeable with PR risk bands | Keep qualitative/domain review impact separate from numeric P/I scoring | Project Owner / relevant domain and affected slice |
| RDR-A39 | High | Specification resolution does not establish runtime proof | Keep policy/design disposition separate from executable verification and operational evidence. | Project Owner / relevant domain and affected slice |
| RDR-A40 | Medium | Live tracking configuration and status require reconciliation | Record actual board/issue setup if performed; do not fabricate links, issue numbers or dates. | Project Owner / relevant domain and affected slice |

RDR-A01–RDR-A40 record governance and readiness concerns, not verified software defects. Impact labels describe review
triage and are separate from PR scoring. The Project Owner owns follow-up; domain-specific evidence remains in the
linked authority and actual execution record. Document-level reconciliation is distinct from operational closure.

### 12.2 Ongoing maintenance

Review only affected records when a material fact changes. Keep risk, decision and verification states distinct,
retain stable identifiers and exact authority, update linked work/requirements and record the next safe gate. Do not
replicate live board fields or test reports here. Before release, reconcile mandatory gates, synthetic data, disabled
live transactions, asset provenance, measured evidence and truthful limitations. Report actual results only within the
environment, build and time period that produced them.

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
| [Product Backlog](product-backlog.md) | Epics, items, acceptance and dependency refinement |

[Test Plan](../07-quality/test-plan.md) is the approved Phase 07 verification strategy. Test Specifications, Test
Report, Deployment Guide, Operations Guide, Release Checklist, Developer Guide, Admin User Guide, Case Study and
Retrospective require the relevant later design, implementation or observed evidence. Refer to the
[documentation register](../README.md) for preparation status.
