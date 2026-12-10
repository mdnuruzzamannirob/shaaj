# SHAAJ — Risk and Decision Register

| Field | Value |
| --- | --- |
| Document ID | SHAAJ-RDR-001 |
| Version | 1.0 |
| Repository path | `docs/06-planning/risk-and-decisions.md` |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Document owner | Project owner / solo developer |
| Language | English |
| Baseline | Original Phases 01–07; approved Documents 01–18; approved Document 19 blueprint |
| Change authority | Project owner; domain-specific CR, ADR and explicit authorization decisions |

## Contents

- [SHAAJ — Risk and Decision Register](#shaaj--risk-and-decision-register)
  - [Contents](#contents)
  - [00. Document control](#00-document-control)
  - [01. Scope and authority](#01-scope-and-authority)
    - [Source inventory and coverage](#source-inventory-and-coverage)
  - [02. Lifecycle, scoring and ownership](#02-lifecycle-scoring-and-ownership)
    - [Initial risk and decision review rules](#initial-risk-and-decision-review-rules)
  - [03. Assumptions and constraints reconciliation](#03-assumptions-and-constraints-reconciliation)
  - [04. Active project risks — original PR baseline and response plans](#04-active-project-risks--original-pr-baseline-and-response-plans)
  - [05. Domain exposure index — historical and domain risks](#05-domain-exposure-index--historical-and-domain-risks)
  - [06. Original approved decision index and rationale handoff](#06-original-approved-decision-index-and-rationale-handoff)
    - [BD — 25 original decisions](#bd--25-original-decisions)
    - [RD — 20 original decisions](#rd--20-original-decisions)
    - [SAD — 25 original decisions](#sad--25-original-decisions)
    - [ADR — 26 original decisions](#adr--26-original-decisions)
    - [UXD — 25 original decisions](#uxd--25-original-decisions)
    - [PD — 20 original decisions](#pd--20-original-decisions)
  - [07. Open issues — original OI-001–015 and current reconciliation](#07-open-issues--original-oi-001015-and-current-reconciliation)
    - [Effective amendments (not open policy changes)](#effective-amendments-not-open-policy-changes)
  - [08. Consolidated residual decision gates and domain audit handoff](#08-consolidated-residual-decision-gates-and-domain-audit-handoff)
    - [Domain ownership and audit index (approved document snapshots)](#domain-ownership-and-audit-index-approved-document-snapshots)
    - [Unapproved candidate permissions — exact action inventory](#unapproved-candidate-permissions--exact-action-inventory)
    - [Gate execution and closure](#gate-execution-and-closure)
  - [09. Technical spikes and readiness gates](#09-technical-spikes-and-readiness-gates)
  - [10. Risk review and response triggers](#10-risk-review-and-response-triggers)
  - [11. Change and decision workflow](#11-change-and-decision-workflow)
    - [Reusable records (empty templates)](#reusable-records-empty-templates)
  - [12. Audit register](#12-audit-register)
  - [13. Approval and maintenance](#13-approval-and-maintenance)
    - [Baseline validation](#baseline-validation)
    - [Maintenance and sign-off](#maintenance-and-sign-off)

<a id="section-00-document-control"></a>

## 00. Document control

Use this register before starting work that depends on an unresolved decision. It records the risk, the responsible
owner and the evidence needed to proceed. The portfolio environment uses synthetic data, simulated payments and mock or
manual courier operations.

| Revision | Change | Review status |
| --- | --- | --- |
| 1.0 | Consolidate all five source risk inventories, six decision registers and residual decision gates | Approved |

<a id="section-01-scope-and-authority"></a>

## 01. Scope and authority

Document 19 consolidates the risk inventory, decision index, assumptions, unresolved issues and release/implementation
gates into one maintainable governance register. It is a planning specification, not a report of observed defects,
completed mitigations or verified feasibility. All original risk and decision identifiers must survive; the active risk
register starts with the fifteen Phase 07 PR entries. Earlier RK, BRS, technical and design risks remain independently
traceable exposures even where mapped to a common PR. Do not make a new numeric score from qualitative labels. Technical
and UX risk rows have no source identifiers; proposed TR-01–12 and UXR-01–10 are local reference aliases only, not
retroactive source IDs. Do not sum overlapping risks or average unrelated probabilities.

Phase approvals establish a simulated portfolio baseline. They do not approve exact unresolved permissions, provider
contracts, new scope or spending, nor certify tests. The original transcript ends with proposed Phase 08 kickoff; later
approvals of Documents 01–18 are owner statements in this conversation. Stale review headers inside previously prepared
documents are historical. Use the SRS v1.1 and CR-001–008 for effective scope; BRP for business rules, AUT for operative
grants, ADR for architecture rationale, DBD/API/SEC for detailed contracts, UXD/DS for visual decisions, ENG for
engineering gates, PMP for capacity and release schedule, PBL for backlog. Resolve discrepancies explicitly; no implicit
permission or business-policy changes. This audit does not browse external sources or validate actual
legal/provider/tool capabilities.

Keep one Markdown file with original baseline records and a lightweight decision log. For live execution, use linked
GitHub Issues/Projects once created; no second status board, duplicated test results or separately maintained ADR
rationale. A single active risk can have multiple linked domain issues; a distinct residual risk may warrant a new ID
after review. Keep source audit snapshots stable, transfer only unresolved work to live issues, and link rather than
copying hundreds of findings. Retain approved decisions and historical revisions even when superseded. Document approval
is not acceptance of any candidate mitigation or grant.

### Source inventory and coverage

| Source | Physical lines (original export) | Extracted records | Authority / target section |
| --- | --- | --- | --- |
| Phase 01 §§1.11–1.14 | 528–605 | 12 AS, 8 CN, 10 RK and 8 mitigation themes | Charter; §§03,05 |
| Phase 02 §§2.29–2.30 | 2011–2062 | 12 BRS, 25 BD | BRD/BRP; §§05,06 |
| Phase 03 §§3.45–3.46 | 3604–3656 | 20 RD, 15 OI | SRS; §§06,07 |
| Phase 03 §3.48 | 3677–3740 | Change procedure and template | SRS/ENG; §11 |
| Phase 04 §§4.51–4.52,4.58 | 5378–5432; 5602–5634 | Retention, OI status, 25 SAD | SRS/WFS/AUT; §§06–08 |
| Phase 05 §§5.52–5.55 | 8012–8149 | 26 ADR, 12 technical risks, 8 spikes, updated OI | ADR/SDD; §§05–09 |
| Phase 06 §§6.53–6.54 | 10429–10474 | 25 UXD, 10 design risks | UXD/DS; §§05–06 |
| Phase 07 §7.6 | 10847–10865 | 10 planning assumptions | PMP; §03 |
| Phase 07 §§7.45–7.47 | 12151–12203 | 15 PR, scoring and 8 triggers | PMP; §§04,10 |
| Phase 07 §§7.55,7.58 | 12432–12458;12566–12578 | 20 PD, planning limitations | PMP; §§03,06 |
| Approved documents 01–18 | Repository paths listed in §08 | Residual findings, candidate decisions and controls | Domain authorities; §§07–09 |

<a id="section-02-lifecycle-scoring-and-ownership"></a>

## 02. Lifecycle, scoring and ownership

Use two independent fields: **decision disposition** (Approved baseline / Proposed / Open / Deferred / Rejected /
Superseded) and **verification state** (Not evidenced / Planned / In progress / Passed with evidence / Failed / Not
applicable with rationale). Risk lifecycle: Open → Mitigating → Monitoring → Closed with evidence, or Accepted with
documented residual exposure and explicit owner approval. These workflow labels are proposed register conventions; not
source state-machine enums. A selected technology can be Approved baseline and Not evidenced. A resolved policy OI may
still have open implementation work. A deferred enhancement is not rejected, a mock path is not proof of sandbox
integration, and an approved demo decision does not authorize commercial launch. Avoid marking any runtime verification
passed absent evidence.

All responsibility ultimately belongs to the solo project owner. Named hats (Product/Business, Architecture,
Identity/Security, Catalog/Inventory, Orders/Finance, UI/UX, QA, Operations) are responsibility areas rather than
staffing assignments or business application roles. External provider support is a dependency, not an assigned team
member. The owner may make project decisions, but that does not create an operative privileged application role. Where a
source requires independent in-application approval, preserve that control even for a solo development project; no fake
second approver or self-escalation.

Register fields: stable ID; original statement/source; classification; affected scope/IDs; current disposition;
accountable owner hat; response or question; latest safe decision gate; verification criteria/evidence link; residual
exposure; decision outcome/date (unset until recorded); linked issue/CR/ADR; last reviewed (unset). Prioritize by source
score for PR; critical integrity/security blockers override score-based scheduling. Candidate sub-issues use source
domain IDs as keys; new cross-domain gate IDs are local proposed grouping labels, not new approved requirements.

### Initial risk and decision review rules

- Scored baseline: preserve original Phase 07 P and I (1–5 each), score = P × I, Low 1–5 / Medium 6–14 / High 15–25.
  Current and residual scores are not yet assessed. Qualitative exposures retain their original labels; no numeric
  conversion is authorized.
- Review priority: high scored risks and critical integrity/security blockers first, then the gates required for the
  next planned slice. A blocked dependency overrides the score order; a later-slice gate is not a blanket kickoff
  blocker.
- Record only material changes, with evidence and an owner disposition. Initial response assignments identify
  responsibility hats, not additional staff or authorization grants. All open risks remain unaccepted unless the owner
  records an explicit acceptance decision.
- Initial live issue references, last-reviewed dates, residual scores, decision outcome dates and evidence links are
  unset. The baseline tables below are the only initial register; use the linked issue and evidence history for
  subsequent work rather than adding a parallel status table.

<a id="section-03-assumptions-and-constraints-reconciliation"></a>

## 03. Assumptions and constraints reconciliation

The following entries retain original assumption and constraint wording and reconcile each with the approved portfolio
baseline. Adopted choices are distinct from unverified parameters and persisting commercial limitations. Review the
indicated trigger before changing the assumption; actual stakeholder confirmation is not established.

| ID | Original assumption | Disposition | Evidence | Review owner / trigger | Source line |
| --- | --- | --- | --- | --- | --- |
| AS-001 | SHAAJ will operate as a single-brand B2C retailer. | Adopted portfolio scope | BD-001/002; BRD | Owner / scope change | 531 |
| AS-002 | The primary market will be Bangladesh. | Adopted demo market | BD-004; BRD | Owner / market change | 532 |
| AS-003 | Products will have size and color variations where applicable. | Adopted product model | BD-010; SRS/DBD | Catalog / SKU design | 533 |
| AS-004 | Transactions will primarily use BDT. | Adopted currency | BD-020; CR-005 | Finance / money design | 534 |
| AS-005 | Customers will primarily access the platform through mobile and desktop browsers. | Adopted web channels | BD-025; UXD | UI / browser testing | 535 |
| AS-006 | Third-party payment services may be required. | Mock/sandbox selected; live deferred | ADR-014/015; OI-002 | Integration / SPIKE-004 | 536 |
| AS-007 | Third-party courier services may handle deliveries. | Mock/manual selected; live deferred | ADR-016; OI-003 | Fulfillment / courier slice | 537 |
| AS-008 | Authorized staff will manage business operations. | Adopted concept; grants incomplete | AUT; OI-004 | Security / affected action | 538 |
| AS-009 | The initial release will be web-based. | Adopted web release | BD-025; ADR-003 | Architecture / scope change | 539 |
| AS-010 | Demonstration data will be synthetic. | Mandatory demo boundary | BD-021; EIR-006 | Security / every seed and release | 540 |
| AS-011 | External integrations may use sandbox or mock services. | Adopted demo integration boundary | BD-022; RD-020 | Integration / public release | 541 |
| AS-012 | The project will initially be developed by a solo developer. | Solo baseline; capacity unverified | PD-001/004; PMP | Owner / iteration review | 542 |

| ID | Original constraint | Disposition | Links | Response | Source line |
| --- | --- | --- | --- | --- | --- |
| CN-001 | Solo development resources | Persists | PR-001/005 | Keep WIP limits; confirm capacity | 548 |
| CN-002 | No confirmed business requirements | Persists as elicitation limitation | RK-001; BRD/SRS | No real-client validation claims | 549 |
| CN-003 | No access to actual business operational data | Persists | BD-021; PR-015 | Synthetic fixtures only | 550 |
| CN-004 | Unconfirmed development and infrastructure budget | Unverified | OI-010; PR-009 | Confirm spending cap before paid resources | 551 |
| CN-005 | Dependency on third-party API availability | Persists | OI-002/003; PR-006 | Mock path and provider spike | 552 |
| CN-006 | Limited access to live merchant integrations | Persists | EIR-006; ADR-015 | No live merchant integration | 553 |
| CN-007 | Development schedule yet to be established | Partially addressed by relative plan | PD-004/012/013 | Reforecast with actual availability and velocity | 554 |
| CN-008 | Portfolio project must not expose real customer data | Mandatory safety constraint | EIR-006; SEC-018 | No real customer data in demo | 555 |

| Parameter | Original proposed baseline | Disposition | Review condition | Source line |
| --- | --- | --- | --- | --- |
| Productive project time | 25 hours/week | Unverified actual availability | Confirm before committing dates; review each iteration | 10851 |
| Iteration duration | 2 weeks | Approved cadence | Revisit only via planning decision | 10852 |
| Capacity per iteration | 50 hours | Derived 25 × 2; not measured | Reforecast with actual hours | 10853 |
| Concurrent active development tasks | Maximum 1 | Approved WIP limit | Check blocked work and avoid multi-tasking | 10854 |
| Concurrent items awaiting review | Maximum 2 | Approved review limit | Check workflow at iteration review | 10855 |
| Development team size | 1 | Solo assumption | No staffing change presumed | 10856 |
| Contingency reserve | 20% of most-likely effort | Approved estimate reserve | Track consumption; review >20% overrun | 10857 |
| Initial release type | Public portfolio demonstration | Approved portfolio boundary | Gate public release with evidence | 10858 |
| Real transactions | Disabled | Mandatory demo restriction | Fail closed for live config | 10859 |
| Schedule start | Relative to Phase 07 approval | Relative plan only | No calendar start date inferred | 10860 |

Additional unverified planning facts: actual skills/learning needs, machine capacity, budget, desired completion date,
velocity and paid-host sizing are unconfirmed (§7.58). The 1,275-hour base, 255-hour reserve, 1,530-hour forecast and
62-week rounded duration remain estimates at assumed 25h/week. No new estimate or date is assigned. Business feasibility
is preliminary, operational feasibility is for simulated data, economic feasibility is conditional on budget, and legal
feasibility is not established. Market/competitor research is secondary; actual customer testing, merchant agreements
and supplier data were absent (§2.32, §6.57). Use these as limitations, not promises. Review at I01 and before spending,
public release or any commercial change.

<a id="section-04-active-project-risks-original-pr-baseline-and-response-plans"></a>

## 04. Active project risks — original PR baseline and response plans

Original §7.45: P and I each 1–5; score P × I; Low 1–5, Medium 6–14, High 15–25. Preserve the exact source scores;
current and residual scores are unset until owner reassessment. Scores are ordinal planning judgments, not measured
probabilities. No low scores are added to make a heatmap look balanced. Proposed risk plans below supplement original
mitigation and do not report execution.

| ID | Original risk | P | I | Score | Band | Original mitigation | Accountable hat | Related controls | Proposed operational response | Evidence / exit or escalation | Initial status | Line |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PR-001 | Scope too large for solo development | 5 | 5 | 25 | High | Incremental releases, controlled backlog | Owner / Product | RK-003/010; PD-008/009; MS-002 | Limit work to next mandatory vertical slice; defer enhancements; review scope each iteration | Accepted early COD slice plus MVP gate evidence; no feature-count proxy | Open; not evidenced | 12163 |
| PR-002 | Effort underestimated | 4 | 4 | 16 | High | Contingency and velocity-based replanning | Owner / Planning | PD-011/012; OI-010 | Compare actual hours to estimates; preserve baseline and track contingency separately | Two missed iterations or >20% overrun triggers documented reforecast | Open; not evidenced | 12164 |
| PR-003 | Learning curve of selected stack | 4 | 4 | 16 | High | Focused spikes and small implementation tasks | Owner / Architecture | SPIKE-001–008; PD-016 | Timebox learning and spike; break unfamiliar work into small proof tasks | Reproducible build and spike evidence; unresolved incompatibility blocks affected work | Open; not evidenced | 12165 |
| PR-004 | Inventory or financial consistency failure | 3 | 5 | 15 | High | Transactional safeguards and automated tests | Owner / Inventory & Finance | CR-001–005/008; SPIKE-002/003; DBD | Real PostgreSQL transaction/concurrency tests, safe refund and settlement reconciliation | No overselling, duplicate refund, invalid release, or inconsistent stock/financial state in applicable tests | Open; not evidenced | 12166 |
| PR-005 | Developer burnout or inconsistent availability | 4 | 4 | 16 | High | Sustainable work capacity and limited WIP | Owner / Planning | PD-004/005; CN-001 | Confirm sustainable capacity, reduce WIP and replan instead of compressing quality | Review actual availability and cycle time; revised plan when capacity missed | Open; not evidenced | 12167 |
| PR-006 | Payment sandbox integration blocked | 3 | 4 | 12 | Medium | Deterministic mock provider and reconciliation design | Owner / Integrations | OI-002; ADR-015; SPIKE-004 | Keep deterministic mock; validate supported sandbox calls and unknown outcomes; record unsupported behavior | Recorded adapter contract and evidence; no live payment or blind retry | Open; not evidenced | 12168 |
| PR-007 | Security vulnerabilities | 3 | 5 | 15 | High | Security controls and release gates | Owner / Security | AUT/SEC; SPIKE-006; EIR-006 | Deny candidates; negative authorization tests; MFA, secrets and vulnerability gates | Applicable security checks and no known exploitable high/critical findings before public release | Open; not evidenced | 12169 |
| PR-008 | High-fidelity design consumes excessive time | 4 | 3 | 12 | Medium | Reusable components and progressive design | Owner / UI | PD-017; UXD/DS | Prioritize mandatory journey prototypes and reusable components before each slice | Ready screen/component evidence for affected mandatory work; defer nonessential polish | Open; not evidenced | 12170 |
| PR-009 | Infrastructure fails performance targets | 3 | 4 | 12 | Medium | Benchmark, optimize and resize | Owner / Operations | OI-009/010; SPIKE-008; NFR targets | Record workload/environment; benchmark and resize only within approved budget | Measured latency/load and availability evidence or documented blocker; no assumed SLA | Open; not evidenced | 12171 |
| PR-010 | Documentation becomes outdated | 4 | 3 | 12 | Medium | Documentation included in DoD | Owner / Engineering | ENG DoD; PD-019 | Keep authoritative docs linked to PRs; update changed contracts only | Traceability, changed docs and tests reviewed with each applicable PR | Open; not evidenced | 12172 |
| PR-011 | Unlicensed product imagery or brand assets | 3 | 4 | 12 | Medium | Synthetic or appropriately licensed assets | Owner / UI & Content | BD-021; DS; SEC | Use synthetic or licensed images/fonts/assets; record provenance and allowed use | Asset inventory and permission/license evidence before publication | Open; not evidenced | 12173 |
| PR-012 | Loss of source code or development data | 2 | 5 | 10 | Medium | Git remote and independent backups | Owner / Operations | ADR-026; NFR-042–045 | Git remote and independent encrypted backups; exercise restore and reconcile external facts | Successful rehearsal against 24h RPO / 4h RTO targets; recovery evidence | Open; not evidenced | 12174 |
| PR-013 | Dependency vulnerabilities or incompatibility | 3 | 4 | 12 | Medium | Pin versions, scan and test updates | Owner / Engineering | SPIKE-001; ENG-C01/08 | Pin tested dependencies, scan, review updates and test migration/rollback | Reproducible lockfile builds and applicable scan/triage evidence | Open; not evidenced | 12175 |
| PR-014 | Scope creep through optional features | 4 | 4 | 16 | High | Change control and priority discipline | Owner / Product | PD-010/019; BRD/SRS | Reject implicit MVP expansion; impact-assess changes before backlog additions | Approved CR for scope changes; 86 mandatory FR gate remains intact | Open; not evidenced | 12176 |
| PR-015 | Commercial readiness overstated | 3 | 4 | 12 | Medium | Demo labels and transparent portfolio claims | Owner / Product & Operations | BD-021/022; OI-012; EIR-006 | Synthetic demo labels, no real transactions; publish limitations and verified results only | Release copy and configuration reviewed; separate commercial approval required | Open; not evidenced | 12177 |

These fifteen rows constitute the single active scored register. Record an approved residual assessment after evidence
and review, not by copying the initial score as a new measured value. Risk closure requires the relevant acceptance
evidence and owner disposition; an issue resolved at design level is not automatically a closed project risk. On a
material change, keep old score/history and update risk response. For each mapped legacy exposure, verify the
domain-specific evidence even if the parent PR is monitored as one item.

<a id="section-05-domain-exposure-index-historical-and-domain-risks"></a>

## 05. Domain exposure index — historical and domain risks

Each row retains its original risk statement, qualitative rating where present, original mitigation, source line and
proposed active-register relationship. Aliases do not imply equivalence: a PR is a roll-up, not a replacement for a
domain guard. A separate risk may be opened later if residual exposure cannot be managed under the linked PR. Do not
assign numeric P/I to original high/medium labels. Source phase 01 mitigation themes reproduced below; where no exact
one-to-one mitigation exists, do not invent source text.

| Original ID | Original risk | Probability (qualitative) | Impact (qualitative) | Proposed PR link | Distinct gate / evidence | Line |
| --- | --- | --- | --- | --- | --- | --- |
| RK-001 | Unclear business requirements | High | High | PR-001/014 | BRD/SRS baseline; validate changed requirements via CR | 573 |
| RK-002 | Scope creep | High | High | PR-014 | Scope change review; defer optional features | 574 |
| RK-003 | Overengineering | High | High | PR-001/003 | ADR justification; no unnecessary services | 575 |
| RK-004 | Development delays | Medium | High | PR-002/005 | Review actual capacity and milestones | 576 |
| RK-005 | Payment integration limitations | High | Medium | PR-006 | SPIKE-004; mock and reconciliation | 577 |
| RK-006 | Courier integration limitations | Medium | Medium | PR-006/015 | Mock/manual shipment; live courier deferred | 578 |
| RK-007 | Security vulnerabilities | Medium | High | PR-007 | SEC/AUT and negative tests | 579 |
| RK-008 | Inventory inconsistencies | Medium | High | PR-004 | SPIKE-002/003 and inventory tests | 580 |
| RK-009 | Infrastructure cost | Medium | Medium | PR-009 | Confirm actual budget before spend | 581 |
| RK-010 | Incomplete project delivery | Medium | High | PR-001/002/005 | MVP acceptance and small delivered slices | 582 |

Original Phase 01 mitigation themes (source lines 592–601):

- Unclear requirements Document assumptions and establish an SRS
- Scope creep Scope baseline and change management
- Overengineering Justify every architectural decision
- Development delays Incremental development and milestones
- Integration limitations Sandbox services and mock adapters
- Security vulnerabilities Secure development and security testing
- Inventory inconsistency Transaction management and concurrency testing
- Incomplete delivery Prioritize MVP before advanced features

| Original ID | Original business risk | Impact | Original mitigation | Proposed PR link | Distinct response / evidence | Line |
| --- | --- | --- | --- | --- | --- | --- |
| BRS-001 | COD order refusal | High | Order verification | PR-004/015 | CR-002; COD confirmation and expiry race tests | 2015 |
| BRS-002 | Inventory overselling | High | Stock reservation | PR-004 | Atomic stock reservation; SPIKE-002 | 2016 |
| BRS-003 | Size-related returns | High | Accurate size guides | PR-008/015 | Size guidance and return eligibility UX checks | 2017 |
| BRS-004 | Fraudulent transactions | High | Payment verification | PR-007/004 | Verify provider facts; no client-marked paid | 2018 |
| BRS-005 | Courier delays | Medium | Tracking and escalation | PR-015/006 | Shipment tracking and exception escalation; mock only | 2019 |
| BRS-006 | Incorrect product dispatch | High | SKU-based fulfillment | PR-004 | SKU/pack/handover trace and guard | 2020 |
| BRS-007 | Duplicate refunds | High | Financial validation | PR-004 | Refund obligation cap and idempotency tests | 2021 |
| BRS-008 | Unauthorized staff actions | High | Access control and audit | PR-007 | Scoped AUT, MFA, audit and revocation tests | 2022 |
| BRS-009 | Excessive promotion discounts | Medium | Discount validation | PR-004/014 | Coupon eligibility and cap; enhancement scope preserved | 2023 |
| BRS-010 | Seasonal inventory shortages | Medium | Inventory monitoring | PR-001/004 | Inventory visibility and synthetic stock monitoring | 2024 |
| BRS-011 | Customer trust issues | High | Transparency and support | PR-015/008 | Clear fees/policies and support; usability evidence | 2025 |
| BRS-012 | Payment settlement discrepancy | High | Reconciliation | PR-004/006 | Collection vs settlement reconciliation and mismatch cases | 2026 |

| Local alias (proposed) | Original technical risk | Severity | Original mitigation | Proposed PR link | Distinct response / evidence | Line |
| --- | --- | --- | --- | --- | --- | --- |
| TR-01 | Overly ambitious MVP for a solo developer | High | Vertical-slice implementation and controlled milestones | PR-001 | PD-008/009; milestone review | 8099 |
| TR-02 | ORM cannot express required constraints | Medium | Version-controlled SQL migrations | PR-003/013 | DBD; SQL constraint migration and real PG test | 8100 |
| TR-03 | Inventory or refund race conditions | High | Conditional updates, locks and concurrency tests | PR-004 | SPIKE-002/003; refund cap races | 8101 |
| TR-04 | Payment sandbox capabilities differ from design | High | Mock adapter and integration spike | PR-006 | SPIKE-004; verified supported calls | 8102 |
| TR-05 | Single-host outage | High | Off-host backups and tested recovery | PR-009/012 | SPIKE-008 and restore rehearsal; no HA promise | 8103 |
| TR-06 | Unknown provider outcome blocks inventory | Medium | Reconciliation queue and manual escalation | PR-004/006 | CR-001; 15/5/60 rule and unresolved hold tests | 8104 |
| TR-07 | Stale catalog caches | Medium | Revalidation and authoritative checkout | PR-004/009 | Publication invalidation and authoritative checkout | 8105 |
| TR-08 | Privileged account compromise | High | MFA, restricted permissions and audit | PR-007 | SPIKE-006; AUT denial and independent approval | 8106 |
| TR-09 | Durable worker duplicates external effects | High | Idempotency, leases and reconciliation | PR-004/006 | SPIKE-005; lease/fencing and safe external recovery | 8107 |
| TR-10 | Public demo data corruption | Medium | Restricted access, synthetic resettable datasets | PR-007/012 | Synthetic reset controls and scoped reviewer access | 8108 |
| TR-11 | Infrastructure fails performance targets | Medium | Benchmark, optimize and resize | PR-009 | Document 21 load profile and measurements | 8109 |
| TR-12 | Framework version incompatibility | Medium | Compatibility spike and pinned dependencies | PR-003/013 | SPIKE-001; tested lockfile | 8110 |

| Local alias (proposed) | Original design risk | Original mitigation | Proposed PR link | Distinct response / evidence | Line |
| --- | --- | --- | --- | --- | --- |
| UXR-01 | Attractive UI but poor purchasing usability | Customer task-based testing | PR-008 | Mandatory customer journey task tests | 10463 |
| UXR-02 | Generic fashion template appearance | Distinct editorial identity and original photography | PR-008/011 | Editorial direction and licensed/synthetic imagery | 10464 |
| UXR-03 | Excessive customization of every component | Shared design tokens and component reuse | PR-008/010 | DS tokens and reuse; avoid unnecessary variants | 10465 |
| UXR-04 | Complex mobile checkout | Minimal fields and section-based layout | PR-008 | Mobile checkout and error recovery tests | 10466 |
| UXR-05 | Incorrect interpretation of financial states | Separate domain-specific status displays | PR-004/008 | Independent payment/order/settlement projections | 10467 |
| UXR-06 | Too many administrative actions | Contextual and permission-based action hierarchy | PR-007/008 | Permission + state UI and server tests | 10468 |
| UXR-07 | Slow image-heavy storefront | Responsive images and performance budgets | PR-009 | Responsive assets and measured LCP | 10469 |
| UXR-08 | Accessibility regressions | Component and workflow-level testing | PR-007/008 | Keyboard, AT, contrast and workflow accessibility tests | 10470 |
| UXR-09 | Copyright issues with product imagery | Original or appropriately licensed assets | PR-011 | License/provenance before publication | 10471 |
| UXR-10 | Excessive design effort before implementation | Prioritize mandatory screens and core workflows | PR-008/002 | Progressive design; review affected slice DoR | 10472 |

<a id="section-06-original-approved-decision-index-and-rationale-handoff"></a>

## 06. Original approved decision index and rationale handoff

All 141 statements below are original decision-register entries, not newly formulated decisions. Original headings said
“Proposed”; subsequent phase approvals establish the selected portfolio baseline. Preserve exact wording even when a
later effective constraint qualifies it. Decision disposition is baseline-approved, but implementation evidence remains
pending; decisions about real-world capability, capacity or accessibility are targets/assumptions. Do not duplicate full
BRD/SRS/ADR/UXD narratives or revise source decisions here. Link canonical section/ID and residual gate. Each row
retains its original ID and statement, governing authority, qualification and verification hook. Decision changes
require explicit impact review and linked CR/ADR as appropriate.

### BD — 25 original decisions

| Original ID | Original decision statement | Canonical authority | Qualification / residual gate (analysis) | Line |
| --- | --- | --- | --- | --- |
| BD-001 | Single-brand B2C retail | BRD / BRP · BD-001 | Single-brand; no vendor marketplace | 2036 |
| BD-002 | Direct-to-consumer business model | BRD / BRP · BD-002 | D2C portfolio, not merchant validation | 2037 |
| BD-003 | Online-first sales channel | BRD / BRP · BD-003 | Online-first, no POS commitment | 2038 |
| BD-004 | Bangladesh-only initial market | BRD / BRP · BD-004 | Bangladesh only; no commercial compliance claim | 2039 |
| BD-005 | Affordable to mid-range fashion | BRD / BRP · BD-005 | Positioning assumption; no validated demand | 2040 |
| BD-006 | Men's and Women's apparel | BRD / BRP · BD-006 | Men/Women only | 2041 |
| BD-007 | Contemporary and ethnic fusion | BRD / BRP · BD-007 | Design positioning; secondary research | 2042 |
| BD-008 | Inventory-led retail | BRD / BRP · BD-008 | Inventory-led; no dropship | 2043 |
| BD-009 | Single warehouse | BRD / BRP · BD-009 | Single warehouse; no multi-location expansion | 2044 |
| BD-010 | SKU-level inventory management | BRD / BRP · BD-010 | SKU variation, atomic stock | 2045 |
| BD-011 | Guest and registered checkout | BRD / BRP · BD-011 | Guest and account paths; proof gate | 2046 |
| BD-012 | Cash on Delivery and digital payment | BRD / BRP · BD-012 | COD and mock/sandbox only | 2047 |
| BD-013 | Third-party courier fulfillment | BRD / BRP · BD-013 | Mock/manual third-party courier model | 2048 |
| BD-014 | Area-based delivery charges | BRD / BRP · BD-014 | Configurable area charges; zone/calendar detail open | 2049 |
| BD-015 | Stock reservation at order placement | BRD / BRP · BD-015 | Atomic placement; quote/cart not reserved | 2050 |
| BD-016 | Independent order and payment statuses | BRD / BRP · BD-016 | Independent lifecycle guards | 2051 |
| BD-017 | Structured return, refund and exchange | BRD / BRP · BD-017 | Return inspection/refund cap; CR-003–005 | 2052 |
| BD-018 | Role-based staff responsibilities | BRD / BRP · BD-018 | Scoped AUT; candidate grants denied | 2053 |
| BD-019 | Configurable promotions and policies | BRD / BRP · BD-019 | Mandatory policy distinct from optional marketing | 2054 |
| BD-020 | BDT as operating currency | BRD / BRP · BD-020 | BDT minor units; CR-005 | 2055 |
| BD-021 | Synthetic business and customer data | BRD / BRP · BD-021 | Synthetic only | 2056 |
| BD-022 | Sandbox or mock external integrations | BRD / BRP · BD-022 | Mock/sandbox only | 2057 |
| BD-023 | No multi-vendor functionality | BRD / BRP · BD-023 | Excluded scope | 2058 |
| BD-024 | No physical POS in initial release | BRD / BRP · BD-024 | Excluded scope | 2059 |
| BD-025 | No native mobile app in initial release | BRD / BRP · BD-025 | Excluded scope | 2060 |

### RD — 20 original decisions

| Original ID | Original decision statement | Canonical authority | Qualification / residual gate (analysis) | Line |
| --- | --- | --- | --- | --- |
| RD-001 | Email and password-based customer registration | SRS v1.1 · RD-001 | Identity design; secure sessions | 3610 |
| RD-002 | Email verification for registered accounts | SRS v1.1 · RD-002 | Token validation and evidence pending | 3611 |
| RD-003 | Email and mobile number required during guest checkout | SRS v1.1 · RD-003 | Guest required contact fields | 3612 |
| RD-004 | Secure guest order-access credentials | SRS v1.1 · RD-004 | Order-bound verified guest access; bootstrap open | 3613 |
| RD-005 | One primary outbound shipment per order | SRS v1.1 · RD-005 | One primary shipment; exchange flow separate | 3614 |
| RD-006 | Full and partial item returns supported | SRS v1.1 · RD-006 | Item quantities and refund cap | 3615 |
| RD-007 | Equal-value, same-product variant exchanges in MVP | SRS v1.1 · RD-007 | Same product/equal value after inspection | 3616 |
| RD-008 | One coupon per order | SRS v1.1 · RD-008 | One coupon; optional promotion scope unchanged | 3617 |
| RD-009 | Order-time price, address and cost snapshots | SRS v1.1 · RD-009 | Immutable purchase snapshots | 3618 |
| RD-010 | Separate order, payment, shipment and after-sales states | SRS v1.1 · RD-010 | Eight logical state domains reconciled in WFS | 3619 |
| RD-011 | Auditable stock movement history | SRS v1.1 · RD-011 | Stock ledger and concurrency tests | 3620 |
| RD-012 | English UI with Bengali Unicode support | SRS v1.1 · RD-012 | English UI; Bengali Unicode test | 3621 |
| RD-013 | Asia/Dhaka business timezone | SRS v1.1 · RD-013 | Asia/Dhaka boundaries | 3622 |
| RD-014 | 100 concurrent simulated users as baseline load target | SRS v1.1 · RD-014 | Load target, not measured | 3623 |
| RD-015 | 99.5% targeted monthly availability | SRS v1.1 · RD-015 | Availability target, not SLA | 3624 |
| RD-016 | 80% statement coverage target for identified business-logic modules | SRS v1.1 · RD-016 | Coverage target for identified modules | 3625 |
| RD-017 | Daily backup with 24-hour RPO and 4-hour RTO | SRS v1.1 · RD-017 | RPO/RTO targets; restore rehearsal | 3626 |
| RD-018 | WCAG 2.2 AA storefront accessibility target | SRS v1.1 · RD-018 | Storefront accessibility target, not verified | 3627 |
| RD-019 | Multi-factor authentication for publicly deployed privileged staff access | SRS v1.1 · RD-019 | Privileged public deployment MFA; bootstrap/recovery open | 3628 |
| RD-020 | Sandbox or mock external integrations in portfolio environment | SRS v1.1 · RD-020 | No real external transactions | 3629 |

### SAD — 25 original decisions

| Original ID | Original decision statement | Canonical authority | Qualification / residual gate (analysis) | Line |
| --- | --- | --- | --- | --- |
| SAD-001 | Use separate logical order, payment, shipment and return lifecycles. | SAD / UCS / WFS / AUT · SAD-001 | Eight domains in WFS; no enum collapse | 5606 |
| SAD-002 | Track individual payment attempts independently. | SAD / UCS / WFS / AUT · SAD-002 | Payment attempt not order state | 5607 |
| SAD-003 | Preserve verified excess and late payments as financial exceptions. | SAD / UCS / WFS / AUT · SAD-003 | Preserve late/excess verified facts | 5608 |
| SAD-004 | Create initial inventory reservation during atomic order placement. | SAD / UCS / WFS / AUT · SAD-004 | Atomic stock reserve checkout | 5609 |
| SAD-005 | Online payment initiation deadline is 15 minutes. | SAD / UCS / WFS / AUT · SAD-005 | CR-001 15 minute initiation; unknown hold | 5610 |
| SAD-006 | Unknown payment outcomes require reconciliation before unsafe release or retry. | SAD / UCS / WFS / AUT · SAD-006 | 5 minute reconciliation; no unsafe retry | 5611 |
| SAD-007 | Escalate unresolved payment exceptions after 60 minutes. | SAD / UCS / WFS / AUT · SAD-007 | 60 minute escalation, not automatic release | 5612 |
| SAD-008 | COD verification expires after 24 hours if unconfirmed. | SAD / UCS / WFS / AUT · SAD-008 | 24h unconfirmed COD expiry | 5613 |
| SAD-009 | Confirmed orders retain valid allocations until fulfillment or cancellation. | SAD / UCS / WFS / AUT · SAD-009 | Confirmed stock retained | 5614 |
| SAD-010 | Inventory is consumed at physical courier handover. | SAD / UCS / WFS / AUT · SAD-010 | Physical handover consumes stock | 5615 |
| SAD-011 | Manager-authorized packed cancellation is an exceptional transition. | SAD / UCS / WFS / AUT · SAD-011 | Manager packed exception; no handover | 5616 |
| SAD-012 | Returned merchandise requires inspection before restocking. | SAD / UCS / WFS / AUT · SAD-012 | Inspect before sellable restock | 5617 |
| SAD-013 | Reserve replacement stock after successful return inspection. | SAD / UCS / WFS / AUT · SAD-013 | After successful inspection only | 5618 |
| SAD-014 | Exchange requires an eligible equal-value variant of the same product. | SAD / UCS / WFS / AUT · SAD-014 | Eligible equal value same product | 5619 |
| SAD-015 | Refund limits include committed pending refund amounts. | SAD / UCS / WFS / AUT · SAD-015 | Include committed pending refunds | 5620 |
| SAD-016 | Allocate order-level discounts proportionally and deterministically. | SAD / UCS / WFS / AUT · SAD-016 | Largest remainder stable ID; CR-005 | 5621 |
| SAD-017 | Use original net purchase values for partial merchandise refunds. | SAD / UCS / WFS / AUT · SAD-017 | Net purchase values; unit residual open | 5622 |
| SAD-018 | Preserve order-time price, cost and address snapshots. | SAD / UCS / WFS / AUT · SAD-018 | Historical snapshots immutable | 5623 |
| SAD-019 | Cart merging must be idempotent and revalidate availability. | SAD / UCS / WFS / AUT · SAD-019 | Idempotent merge; no reservation | 5624 |
| SAD-020 | Guest order access is resource-specific and verified. | SAD / UCS / WFS / AUT · SAD-020 | Exact order verified; proof gate open | 5625 |
| SAD-021 | Staff authorization is deny-by-default and resource-scoped. | SAD / UCS / WFS / AUT · SAD-021 | Deny default; scoped read/action | 5626 |
| SAD-022 | Privileged role management cannot permit unrestricted self-escalation. | SAD / UCS / WFS / AUT · SAD-022 | Independent approval; approver identity unresolved | 5627 |
| SAD-023 | Business reporting distinguishes sales, collection and settlement events. | SAD / UCS / WFS / AUT · SAD-023 | Delivery sales vs collections/settlement; CR-008 | 5628 |
| SAD-024 | Notification failure cannot invalidate a committed purchase. | SAD / UCS / WFS / AUT · SAD-024 | Durable notification after commit | 5629 |
| SAD-025 | Critical operations require accountable event and audit history. | SAD / UCS / WFS / AUT · SAD-025 | Accountable event/audit; privacy scope | 5630 |

### ADR — 26 original decisions

| Original ID | Original decision statement | Canonical authority | Qualification / residual gate (analysis) | Line |
| --- | --- | --- | --- | --- |
| ADR-001 | Modular Monolith architecture | ADR README / SDD · ADR-001 | Modular monolith; module boundaries | 8018 |
| ADR-002 | TypeScript across frontend and backend | ADR README / SDD · ADR-002 | TypeScript selected; versions pending | 8019 |
| ADR-003 | Next.js App Router frontend | ADR README / SDD · ADR-003 | App Router selected; route composition open | 8020 |
| ADR-004 | NestJS backend | ADR README / SDD · ADR-004 | Nest selected; wiring validation | 8021 |
| ADR-005 | PostgreSQL relational database | ADR README / SDD · ADR-005 | PostgreSQL selected; real concurrency proof | 8022 |
| ADR-006 | Prisma ORM with explicit SQL where required | ADR README / SDD · ADR-006 | Prisma plus explicit SQL; migrations pending | 8023 |
| ADR-007 | Integer minor-unit monetary representation | ADR README / SDD · ADR-007 | Integer minor units; residual rules open | 8024 |
| ADR-008 | Atomic conditional stock reservation | ADR README / SDD · ADR-008 | Atomic conditional reserve; SPIKE-002 | 8025 |
| ADR-009 | Explicit order and financial row locking | ADR README / SDD · ADR-009 | Lock hierarchy and tests pending | 8026 |
| ADR-010 | REST API and OpenAPI documentation | ADR README / SDD · ADR-010 | Logical contracts; executable OpenAPI pending | 8027 |
| ADR-011 | Server-side opaque sessions | ADR README / SDD · ADR-011 | Opaque sessions; CSRF and revocation open | 8028 |
| ADR-012 | RBAC with resource-scoped authorization | ADR README / SDD · ADR-012 | AUT explicit grants only | 8029 |
| ADR-013 | Staff TOTP-based MFA | ADR README / SDD · ADR-013 | TOTP; enrollment/recovery open | 8030 |
| ADR-014 | Provider adapter architecture | ADR README / SDD · ADR-014 | Adapter contracts verified per provider | 8031 |
| ADR-015 | Mock payment and SSLCOMMERZ sandbox | ADR README / SDD · ADR-015 | Mock path; sandbox SPIKE-004 | 8032 |
| ADR-016 | Mock/manual courier integration | ADR README / SDD · ADR-016 | Live courier deferred | 8033 |
| ADR-017 | Transactional Outbox | ADR README / SDD · ADR-017 | Transactional outbox; ownership/dedupe open | 8034 |
| ADR-018 | PostgreSQL-backed durable background jobs | ADR README / SDD · ADR-018 | Durable PG jobs; lease/recovery open | 8035 |
| ADR-019 | Idempotent business operation processing | ADR README / SDD · ADR-019 | Scope/hash/TTL/retry contracts open | 8036 |
| ADR-020 | S3-compatible media storage | ADR README / SDD · ADR-020 | S3 storage; private evidence validation | 8037 |
| ADR-021 | PostgreSQL-based product search | ADR README / SDD · ADR-021 | PG search; multilingual testing | 8038 |
| ADR-022 | Docker Compose initial deployment | ADR README / SDD · ADR-022 | Initial compose; deployment rehearsal | 8039 |
| ADR-023 | pnpm workspace monorepo | ADR README / SDD · ADR-023 | Workspace compatibility spike | 8040 |
| ADR-024 | GitHub Actions CI/CD | ADR README / SDD · ADR-024 | CI commands/rulesets unverified | 8041 |
| ADR-025 | Moving weighted-average inventory cost | ADR README / SDD · ADR-025 | Weighted-average residual/cost reversal open | 8042 |
| ADR-026 | Off-host encrypted backups | ADR README / SDD · ADR-026 | Encrypted off-host backup; recovery evidence | 8043 |

### UXD — 25 original decisions

| Original ID | Original decision statement | Canonical authority | Qualification / residual gate (analysis) | Line |
| --- | --- | --- | --- | --- |
| UXD-001 | Modern editorial fashion visual direction | UXD / DS · UXD-001 | Editorial direction; not tested | 10433 |
| UXD-002 | Signature Burgundy primary brand color | UXD / DS · UXD-002 | Source palette; token mappings open | 10434 |
| UXD-003 | Warm-neutral surfaces and ink typography | UXD / DS · UXD-003 | Semantic colors and contrast verification | 10435 |
| UXD-004 | Source Serif 4, Inter and Noto Sans Bengali typography | UXD / DS · UXD-004 | Font license/loading/fallback check | 10436 |
| UXD-005 | Shared storefront and administration design foundations | UXD / DS · UXD-005 | Shared tokens; contextual components | 10437 |
| UXD-006 | Primitive, semantic and component token architecture | UXD / DS · UXD-006 | Token aliases not finalized | 10438 |
| UXD-007 | Light theme for initial release | UXD / DS · UXD-007 | Light theme only | 10439 |
| UXD-008 | Mobile-first storefront design | UXD / DS · UXD-008 | Responsive mobile-first verification | 10440 |
| UXD-009 | Product-first homepage without auto-playing carousel | UXD / DS · UXD-009 | No auto-playing carousel | 10441 |
| UXD-010 | Visible size and color selection | UXD / DS · UXD-010 | Size/color availability states | 10442 |
| UXD-011 | URL-persistent product filtering | UXD / DS · UXD-011 | URL persistence behavior | 10443 |
| UXD-012 | Guest checkout as a prominent path | UXD / DS · UXD-012 | Guest path; not guest-order access grant | 10444 |
| UXD-013 | Section-based single-page checkout | UXD / DS · UXD-013 | Section-based checkout, recovery tested | 10445 |
| UXD-014 | Transparent area-based delivery charges | UXD / DS · UXD-014 | Area-based charges; delivery rules | 10446 |
| UXD-015 | Separate payment success, failure and unresolved states | UXD / DS · UXD-015 | Success/failure/unresolved separate | 10447 |
| UXD-016 | Customer-friendly order tracking timeline | UXD / DS · UXD-016 | Verified order tracking | 10448 |
| UXD-017 | Item-level return and exchange interface | UXD / DS · UXD-017 | Item-level eligible returns/exchanges | 10449 |
| UXD-018 | Task-oriented administrative navigation | UXD / DS · UXD-018 | Task-based admin navigation | 10450 |
| UXD-019 | Reusable administrative data tables | UXD / DS · UXD-019 | Accessible table variants | 10451 |
| UXD-020 | State-dependent and permission-dependent actions | UXD / DS · UXD-020 | Server-enforced permission/state guards | 10452 |
| UXD-021 | Explicit confirmation for financially significant operations | UXD / DS · UXD-021 | Explicit financial action confirmation | 10453 |
| UXD-022 | WCAG 2.2 AA storefront accessibility target | UXD / DS · UXD-022 | WCAG target, no conformance claim | 10454 |
| UXD-023 | 44 px preferred mobile touch targets | UXD / DS · UXD-023 | Preferred touch size, not universal compliance proof | 10455 |
| UXD-024 | Restrained motion with reduced-motion support | UXD / DS · UXD-024 | Reduced-motion and keyboard testing | 10456 |
| UXD-025 | Comprehensive feedback and exception states | UXD / DS · UXD-025 | Loading/error/empty/recovery coverage | 10457 |

### PD — 20 original decisions

| Original ID | Original decision statement | Canonical authority | Qualification / residual gate (analysis) | Line |
| --- | --- | --- | --- | --- |
| PD-001 | Agile-inspired iterative development | PMP / ENG / PBL · PD-001 | Iterative delivery | 12436 |
| PD-002 | Two-week planning iterations | PMP / ENG / PBL · PD-002 | Two-week cadence | 12437 |
| PD-003 | Kanban-based task tracking | PMP / ENG / PBL · PD-003 | Kanban board not yet created | 12438 |
| PD-004 | 25 productive hours/week planning capacity | PMP / ENG / PBL · PD-004 | 25h/week unverified capacity | 12439 |
| PD-005 | Maximum one active implementation task | PMP / ENG / PBL · PD-005 | One active task; review cap 2 | 12440 |
| PD-006 | GitHub Issues and Projects for execution management | PMP / ENG / PBL · PD-006 | GitHub tools planned, not created | 12441 |
| PD-007 | Short-lived feature branches and pull requests | PMP / ENG / PBL · PD-007 | Branch/PR rulesets pending | 12442 |
| PD-008 | Early end-to-end vertical slice | PMP / ENG / PBL · PD-008 | Early COD slice not full MVP | 12443 |
| PD-009 | Requirements-based MVP release gates | PMP / ENG / PBL · PD-009 | All applicable mandatory scope and quality gates | 12444 |
| PD-010 | Should/Could features deferred to enhancement releases | PMP / ENG / PBL · PD-010 | Should/Could later | 12445 |
| PD-011 | Three-point effort estimation | PMP / ENG / PBL · PD-011 | Estimates not measured | 12446 |
| PD-012 | 20% contingency reserve | PMP / ENG / PBL · PD-012 | Reserve 20% tracked separately | 12447 |
| PD-013 | Rolling-wave iteration planning | PMP / ENG / PBL · PD-013 | Progressive planning beyond first four iterations | 12448 |
| PD-014 | Continuous testing throughout implementation | PMP / ENG / PBL · PD-014 | Continuous test evidence pending | 12449 |
| PD-015 | Explicit Definition of Ready and Definition of Done | PMP / ENG / PBL · PD-015 | DoR/DoD not proof of ready items | 12450 |
| PD-016 | Timeboxed architecture validation spikes | PMP / ENG / PBL · PD-016 | Eight planned spikes | 12451 |
| PD-017 | Progressive high-fidelity UI design completion | PMP / ENG / PBL · PD-017 | Progressive high fidelity; Figma outstanding | 12452 |
| PD-018 | Local-first infrastructure cost strategy | PMP / ENG / PBL · PD-018 | Local first; no approved spend | 12453 |
| PD-019 | Formal change control after baseline approval | PMP / ENG / PBL · PD-019 | Owner CR required | 12454 |
| PD-020 | Evidence-based portfolio presentation | PMP / ENG / PBL · PD-020 | Evidence before portfolio claims | 12455 |

<a id="section-07-open-issues-original-oi-001-015-and-current-reconciliation"></a>

## 07. Open issues — original OI-001–015 and current reconciliation

Keep three independent observations: original planned resolution phase (§3.46), historical phase outcome (§4.52 /
§5.55), and current documentary disposition. The approved SRS v1.1 §12.1 remains the primary OI baseline. Later docs
clarify remaining implementation gates. Policy resolution does not close tests. The following reconciliation retains the
original history and approved SRS dispositions. Owner hats and residual actions are proposed operational planning
conventions.

| ID | Original question | Original resolution phase | Phase 04 status | Phase 05 outcome (if listed) | Approved SRS current disposition | Owner hat | Next gate | Evidence / residual action | Line |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OI-001 | Specific technology stack | Phase 05 | Deferred to Phase 05 | Selected; compatibility verification pending | Selected, validation pending | Architecture | SPIKE-001 / I01-004 | Compatible tested runtime, packages, pin and clean build | 3639 |
| OI-002 | Payment provider and supported API operations | Phase 05 | Deferred to Phase 05 | Mock and SSLCOMMERZ sandbox selected; API access/testing pending | Selected, access/testing pending | Integrations | SPIKE-004 / payment slice | Credentials/access and supported initiate/validate/refund behavior; fallback mock, no live | 3640 |
| OI-003 | Courier provider | Phase 05 | Deferred to Phase 05 | Mock/manual selected; live provider deferred | Resolved for demo; commercial deferred | Fulfillment | Courier slice / separate commercial gate | Mock/manual tracking and handover; live provider decision deferred | 3641 |
| OI-004 | Detailed role-action permission matrix | Phase 04 | Proposed resolution ready | Not listed | Logical decision approved; verification pending | Security | SPIKE-006 / before each protected operation | 19 candidate grants deny; D decomposition/approver/fields resolved explicitly; negative tests | 3642 |
| OI-005 | Payment reservation reconciliation timeout and manual escalation rules | Phase 04 | Proposed resolution ready | Not listed | Resolved in baseline | Payments | Payment expiry slice; SPIKE-004/005 | CR-001 policy 15/5/60; verified terminal outcomes, late/excess recovery and race tests | 3643 |
| OI-006 | COD confirmation deadline and abandoned-order expiration | Phase 04 | Proposed resolution ready | Not listed | Resolved in baseline | Orders | COD slice; SPIKE-005 | CR-002 24h unconfirmed expiry; confirm-vs-expire atomic tests | 3644 |
| OI-007 | Detailed exchange, inspection rejection and fulfillment exception states | Phase 04 | Proposed resolution ready | Not listed | Resolved at business behavior level | Orders / After-sales | Fulfillment & after-sales slices | CR-003/004 packed cancellation and inspection/reservation guards; state/evidence tests | 3645 |
| OI-008 | Data retention periods and anonymization process | Phase 04–05 | Partially resolved | Technical design proposed; commercial/legal retention unresolved | Partially resolved | Security / Operations | Before retention jobs and public demo; commercial gate separately | Retention defaults; anonymization, holds, backup/restore procedure and legal review outstanding | 3646 |
| OI-009 | Performance test infrastructure and exact load model | Phase 07–09 | Deferred to Phase 07–09 | Deferred to Phase 07–09 | Partially specified | QA / Operations | Doc 21; MS-009 | Exact workload/host/device conditions, metrics and benchmark evidence | 3647 |
| OI-010 | Hosting budget and development timeline | Phase 07 | Deferred to Phase 07 | Deferred to Phase 07 | Planning assumptions approved | Owner / Planning | Before bootstrap spend / commitments; iteration review | Confirm hardware, capacity, budget, target date, velocity; no assumed approval to buy | 3648 |
| OI-011 | Final visual brand identity | Phase 06 | Deferred to Phase 06 | Next phase | Design specification selected | UI/UX | Before affected UI DoR | Brand foundations approved; progressive high-fidelity, token mapping and user/a11y checks | 3649 |
| OI-012 | Live commercial taxation and regulatory compliance | Before real commercial launch | Required before real launch | Required before real commercial launch | Commercial launch prerequisite | Owner / Product | Before any commercial launch | Qualified legal/tax/privacy review and actual provider agreements; out of demo scope | 3650 |
| OI-013 | Coupon allocation, refund proration and rounding details | Phase 04 | Proposed resolution ready | Not listed | Core decision approved; residual details open | Finance / DBD | Before checkout/partial refund arithmetic | CR-005 minor units, largest remainder and cap fixed; per-unit residual, shipping and exceptional proration decisions | 3651 |
| OI-014 | Guest cart merging after customer login | Phase 04 | Proposed resolution ready | Not listed | Resolved in baseline | Shopping | Cart/login merge slice | CR-006 idempotent merge, cap, notify, retain originals on failure; no hold | 3652 |
| OI-015 | Exact KPI reporting cutoffs and cost recognition rules | Phase 04 | Proposed resolution ready | Not listed | Recognition rules approved | Finance / Reporting | Before recognized facts and reporting slice | CR-008 delivery, collection/settlement, cost and period policy fixed; KPI denominator and loss treatment details/test | 3653 |

### Effective amendments (not open policy changes)

CR-001–008 are approved analysis amendments; preserve their original identifiers and effective content from SRS §1/§11
and BRP, WFS. Use decision links, not new CR numbers. This register does not reopen approved policy merely because
implementation evidence is missing.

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

<a id="section-08-consolidated-residual-decision-gates-and-domain-audit-handoff"></a>

## 08. Consolidated residual decision gates and domain audit handoff

The following proposed groups provide one actionable gate per related set of unresolved issues, not substitute IDs for
original findings. A gate applies only before the affected work unless specifically a kickoff/release gate. Each group
must retain links to source domain finding IDs and authoritative text. Each group specifies the decision question,
owner, evidence and disposition without changing scope or operative status. For hundreds of previously documented
findings, maintain a domain index with stable ranges and exact paths; do not duplicate every resolved finding. Verify
all relevant rows in the referenced authority when opening or closing a gate.

| Proposed group ID | Decision question | Source links | Accountable hat | Latest safe gate | Required outcome / evidence | Disposition |
| --- | --- | --- | --- | --- | --- | --- |
| RDR-G01 | Kickoff capacity, budget and machine | OI-010; PR-002/005/009; PMP §03/16 | Owner / Planning | I01 before bootstrap; before spending or date commitment | Actual availability/hardware, budget limit; documented reforecast from measured velocity | Open / planned evidence |
| RDR-G02 | Runtime compatibility and dependency pinning | OI-001; SPIKE-001; ENG-C01; SDD F-01 | Architecture / Engineering | I01-004 | Record tested runtime and pinned lockfile; build all selected stack pieces | Open / planned evidence |
| RDR-G03 | Repository workflow, CI and conventions | ENG-C02–05/08/13; PD-006/007/014/015 | Engineering | I01-002/007; before merge/public release | Actual checks, ruleset capability, lint/TS commands, fixture isolation, scan and artifact retention | Open / planned evidence |
| RDR-G04 | Shared transaction boundary, lock hierarchy | SPIKE-002/003; SDD F-02–06; CR-001–005 | Architecture / DBD | I01-008/009 and checkout/finance slice | One transaction coordinator, real PG rollback and race tests; no double implementation | Open / planned evidence |
| RDR-G05 | Schema and migration exactness | DBD §19.4; ENG-C07 | DBD / Engineering | Before affected migration | Confirmed schema types/constraints/indexes/deletion rules; reproducible migration and restore proof | Open / planned evidence |
| RDR-G06 | Catalog publication, SKU and search | DBD §19.4; SDD F-24/25; EP-G04/05 | Catalog / DBD / API | Catalog slice | Variant filter same eligible SKU, category cycle guard, publication and cache invalidation tests | Open / planned evidence |
| RDR-G07 | Explicit action grants and field scopes | AUT §06/14; F-21; OI-004; CR-007 | Owner / Security | Before affected protected action | Approve/reject/defer each candidate role/resource/field/state scope; keep deny until approved | Open / planned evidence |
| RDR-G08 | Privileged bootstrap, approval, MFA | AUT A08-15–17; SEC; EP-G07/08; SPIKE-006 | Owner / Security | Before privileged accounts or role writes | Independent approver identity, bound approval and one-time application; secure bootstrap/recovery; no self-escalation | Open / planned evidence |
| RDR-G09 | Guest proof, cookies, CSRF and revocation | AUT A08-21/30; SDD F-07/22; EP-G09; SPIKE-006 | Identity / Security | Before protected guest/order and staff flows | Order-specific proof, current authorization, audience isolation and concurrent revoke tests | Open / planned evidence |
| RDR-G10 | Quote, version and idempotency | SDD F-08/09; API §12; CR-005/006 | Shopping / API / DBD | Before checkout and cart merge | Authoritative prices/stock, stale quote handling, atomic claim, canonical hash/replay and retention decision | Open / planned evidence |
| RDR-G11 | Payment provider contract and unknown outcome | OI-002/005; EP-G20; SDD F-10/11; SPIKE-004 | Payments / Finance | Before sandbox acceptance | Verified callback payload/ACK/query support; 15/5/60 rule; mock fallback documented; no live config | Open / planned evidence |
| RDR-G12 | Outbox, leases and notification recovery | SDD F-14–16; EP-G17; SPIKE-005; ENG-C10 | Architecture / Worker | Before expiry/notification external effects | Durable dedupe identity, lease fencing, retry/dead-letter evidence; no exact-once claim | Open / planned evidence |
| RDR-G13 | COD, booking, dispatch and RTO | OI-003/006/007; EP-G02/11; CR-002/003 | Orders / Fulfillment | Before COD/fulfillment slices | Verified collection facts; booking unresolved handled; cancel-vs-handover and RTO proof | Open / planned evidence |
| RDR-G14 | Return, inspection and replacement | OI-007; EP-G03/12; CR-004 | After-sales / Inventory | Before returns/exchange slice | Private evidence scope, inspection/restock eligibility and exception actor; no early reserve | Open / planned evidence |
| RDR-G15 | Refund, money and cost residuals | OI-013/015; EP-G13; F-13/17/18; CR-005/008 | Finance / DBD | Before affected checkout/refund/reporting calculation | Define per-unit rounding, shipping, cost residual/return losses, refund retry and cap tests | Open / planned evidence |
| RDR-G16 | Delivery rules and policy management | EP-G01/06; F-20; BRP/SRS | Product / API | Before policy and shipping slice | Mandatory policy independent of optional CMS; scoped publish/zone updates and area/calendar bounds | Open / planned evidence |
| RDR-G17 | Media security and asset provenance | EP-G03/04; SPIKE-007; SEC; PR-011 | UI / Security / Storage | Before asset upload and public content | Public/private separation, upload limits/type, signed authorization, cleanup and licenses | Open / planned evidence |
| RDR-G18 | Secrets, logging, audit and privacy | SEC §16; OI-008; DBD; ENG-C08/13 | Security / Operations | Before sensitive logs/jobs and public demo | Least privilege DB roles, redaction sentinel checks, custody/rotation, retention holds, scoped audit; no real PII | Open / planned evidence |
| RDR-G19 | OpenAPI and client contract drift | API §14; ENG-C06; EP-G01–20 | API / Engineering | Before affected client integration | Resolve DTO/status/errors and API gaps; validate generated client contract; no implicit grants | Open / planned evidence |
| RDR-G20 | UI design and token implementation | OI-011; UXD §15; DS §12; PR-008 | UI / UX | Before affected UI DoR | High-fidelity required journey, responsive tokens, focus/disabled contrast, font/asset checks, prototype evidence | Open / planned evidence |
| RDR-G21 | Performance and accessibility evidence | OI-009; ENG-C11; UXD/DS; SRS NFR | QA / Operations | Doc 21 / affected slice / MS-009 | Define workload/environment; measure actual thresholds and WCAG workflow tests | Open / planned evidence |
| RDR-G22 | Deployment, recovery and monitoring | SPIKE-008; ADR-022/026; PR-009/012; SEC | Operations / QA | Before public release | Compose health, migration safety, off-host restore, recovery reconciliation and alert/runbook evidence | Open / planned evidence |
| RDR-G23 | Enhancement scope and optional endpoints | EP-G14–16/18/19; PD-010; PR-014 | Product | Before enhancement implementation | Keep Should/Could deferred; scoped permissions and acceptance criteria reviewed | Open / planned evidence |
| RDR-G24 | Commercial launch and public evidence | OI-012; EIR-006; PR-015; PD-020 | Owner / Product | Demo release and separate commercial gate | Demo label and synthetic data verified; no live transactions or legal/commercial claims; separate launch review | Open / planned evidence |

### Domain ownership and audit index (approved document snapshots)

The linked domain document remains the source of detailed finding, severity, conditions and disposition. Review its
exact finding before creating a live issue. The initial gate grouping is a proposed prioritization aid, not exhaustive
row-by-row migration of every finding. Keep the complete source registers intact.

- [`01-product/project-charter.md`](../01-product/project-charter.md): 6. Assumptions, Constraints and Dependencies
  (document line 276); 6.1 Project assumptions (document line 278); 6.2 Project constraints (document line 297); 8.
  High-Level Risk Assessment (document line 334); 9.3 High-level schedule and resource assumptions (document line 369).
  Review source-specific disposition and evidence; link the live issue rather than copying the register.

- [`01-product/business-requirements.md`](../01-product/business-requirements.md): 15.2 Business decision and risk
  registers (document line 782); 16. Assumptions & Limitations (document line 809). Review source-specific disposition
  and evidence; link the live issue rather than copying the register.

- [`01-product/business-rules.md`](../01-product/business-rules.md): 5.5 Order confirmation decision model (document
  line 362); 16.3 Related approved decision references (document line 752); 16.4 Gap register and implementation
  prerequisites (document line 769). Review source-specific disposition and evidence; link the live issue rather than
  copying the register.

- [`02-requirements/srs.md`](../02-requirements/srs.md): 12. Open Issues and Dependencies (document line 847); 12.2
  Reconciliation and residual gap register (document line 870). Review source-specific disposition and evidence; link
  the live issue rather than copying the register.

- [`03-system-analysis/system-analysis.md`](../03-system-analysis/system-analysis.md): 13. Reconciliation and
  Outstanding Decisions (document line 615); 13.2 Decision links and residual work (document line 659). Review
  source-specific disposition and evidence; link the live issue rather than copying the register.

- [`03-system-analysis/use-cases.md`](../03-system-analysis/use-cases.md): 9. Open Decisions, Dependencies and Handoffs
  (document line 2202). Review source-specific disposition and evidence; link the live issue rather than copying the
  register.

- [`03-system-analysis/workflows.md`](../03-system-analysis/workflows.md): 15. Combined State Scenarios and Decision
  Tables (document line 847); 15.1 Competing decisions and verification focus (document line 868); 17. Outstanding
  Decisions, Maintenance and Approval (document line 935). Review source-specific disposition and evidence; link the
  live issue rather than copying the register.

- [`03-system-analysis/authorization.md`](../03-system-analysis/authorization.md): 14. Gap and Decision Register
  (document line 499); Candidate grant disposition (document line 538). Review source-specific disposition and evidence;
  link the live issue rather than copying the register.

- [`04-architecture/software-design.md`](../04-architecture/software-design.md): 16. Outstanding Decisions & Change
  Governance (document line 1040); Source risk and open-issue references (document line 1081). Review source-specific
  disposition and evidence; link the live issue rather than copying the register.

- [`04-architecture/database-design.md`](../04-architecture/database-design.md): 19.4 Outstanding gap register (document
  line 2383); Appendix B — Physical Design Decision Checklist (document line 2470). Review source-specific disposition
  and evidence; link the live issue rather than copying the register.

- [`04-architecture/api-design.md`](../04-architecture/api-design.md): 13. Endpoint Gap and Reconciliation Register
  (document line 2304); Consolidated audit findings and resolution gates (document line 2331); 14. OpenAPI, Client and
  Version Management (document line 2382). Review source-specific disposition and evidence; link the live issue rather
  than copying the register.

- [`04-architecture/security-design.md`](../04-architecture/security-design.md): 16. Open Decisions & Residual Risks
  (document line 759); Resolution ownership and stage (document line 802). Review source-specific disposition and
  evidence; link the live issue rather than copying the register.

- [`04-architecture/adr/README.md`](../04-architecture/adr/README.md): per-ADR rationale and validation sections; 09.5
  Requirements-to-design traceability (original §5.56) (document line 1425); 09.6 Technical risk snapshot (original
  §5.53) (document line 1444); 09.7 Audit findings and disposition (document line 1463); 09.8 Outstanding dependency
  ownership (document line 1498). Review the linked ADR before changing an architectural decision.

- [`04-architecture/engineering-standards.md`](../04-architecture/engineering-standards.md): 14. Change Control, Open
  Decisions & Maintenance (document line 486); 14.1 Initial candidate resolution gates (document line 490); 14.2 Audit
  handoff snapshot (document line 510). Review source-specific disposition and evidence; link the live issue rather than
  copying the register.

- [`05-design/ui-ux-specification.md`](../05-design/ui-ux-specification.md): 15. Traceability and open issues (document
  line 1347); Audit findings and resolution gates (document line 1419); Residual decision gates (document line 1467).
  Review source-specific disposition and evidence; link the live issue rather than copying the register.

- [`05-design/design-system.md`](../05-design/design-system.md): 12. Audit & Open Decisions (document line 673);
  Candidate decisions to carry forward (document line 714). Review source-specific disposition and evidence; link the
  live issue rather than copying the register.

- [`06-planning/development-plan.md`](development-plan.md): 03. Planning Assumptions and Constraints (document line
  111); Risk and change governance (document line 628); Open planning and technical decisions (document line 770).
  Review source-specific disposition and evidence; link the live issue rather than copying the register.

- [`06-planning/product-backlog.md`](product-backlog.md): 12. Traceability and Open Decisions (document line 1053); API
  contract and permission gap handoff (document line 1308); Backlog gap and audit register (document line 1379). Review
  source-specific disposition and evidence; link the live issue rather than copying the register.

### Unapproved candidate permissions — exact action inventory

Source: approved AUT §14, candidate grant disposition. This excerpt is a review checklist, not a seed. Preserve original
candidate roles, conditions, release and distinction between existing E/R/D and unapproved P parts. Every row remains
non-operative for its candidate part. This fixed baseline excerpt is retained for reconciliation; AUT remains the live
authority, and any changed candidate disposition requires an individually recorded decision there. No new read privilege
through endpoint access, workflow ownership, UI visibility, fixture or worker identity.

| Action | Candidate context (original AUT) | Release | Conditions (original AUT) | Disposition (unchanged) |
| --- | --- | --- | --- | --- |
| `category.write` | MGR CAT (candidate) | M | FR-066, UC-018; catalog responsibility supports candidate, explicit action grant missing | Pending explicit owner decision; deny candidate action |
| `collection.write` | MGR CAT (candidate) | M | FR-067, UC-018; marketing campaign assignment is not unrestricted collection editing | Pending explicit owner decision; deny candidate action |
| `product.media.manage` | MGR CAT (candidate) | M | FR-071; product-only upload/attach, no arbitrary private asset read | Pending explicit owner decision; deny candidate action |
| `inventory.movement.read` | INV MGR (candidate); other authorized readers limited | M | FR-080; clarify movement fields and actor visibility | Pending explicit owner decision; deny candidate action |
| `shipment.book` | MGR ORD (candidate) | M | FR-050–051, UC-023; explicit dispatch grant does not fully define booking authority | Pending explicit owner decision; deny candidate action |
| `shipment.event.manual` | MGR ORD (candidate) | M | FR-052/054; verified evidence, no stale regression; no financial authority | Pending explicit owner decision; deny candidate action |
| `shipment.reattempt_rto` | MGR ORD (candidate) | M | FR-054; verified reattempt or receipt, no second consumption | Pending explicit owner decision; deny candidate action |
| `payment.transaction.read` | FIN (candidate detailed records); OWN MGR summaries only | M | FR-033–038, UC-024; source reconciliation supports necessary access, field scope unresolved | Pending explicit owner decision; deny candidate action |
| `payment.exception.resolve` | FIN (candidate) | M | FR-037/038, CR-001; specify resolution types and guards; not arbitrary order confirm | Pending explicit owner decision; deny candidate action |
| `customer.search` | SUP; FIN restricted (candidate) | M | FR-086; scoped search and projections; no arbitrary enumeration | Pending explicit owner decision; deny candidate action |
| `return.exception_review` | SUP and/or MGR (candidate) | M | BRP return exceptions; exact policy exception authority not settled | Pending explicit owner decision; deny candidate action |
| `return.receive` | INV MGR (candidate) | M | FR-060; source inspection grant does not explicitly assign receipt; coordinate SUP case visibility | Pending explicit owner decision; deny candidate action |
| `return.read_inspection` | INV MGR; SUP relevant summary (candidate) | M | FR-060/064; field and evidence scope | Pending explicit owner decision; deny candidate action |
| `exchange.allocate_confirm` | INV MGR (candidate) | M | FR-062; after successful inspection, same product/equal value; no early hold | Pending explicit owner decision; deny candidate action |
| `exchange.dispatch` | ORD MGR (candidate) | M | FR-062/079, UC-026; valid allocation, handover only; role not explicitly granted for replacement | Pending explicit owner decision; deny candidate action |
| `refund.read` | FIN; SUP/OWN/MGR limited summary (candidate) | M | FR-039/063; Phase 03 broad read vs Phase 04 summary; exact record fields unresolved | Pending explicit owner decision; deny candidate action |
| `report.export` | OWN MGR FIN (candidate scoped) | C | FR-098 C; no implied export from read; explicit field allowlist required | Pending explicit owner decision; deny candidate action |
| `staff.read` | ADM (implied lifecycle); OWN oversight only (candidate) | M | FR-083; Phase 03 OWN broad staff read not confirmed granularly | Pending explicit owner decision; deny candidate action |
| `role.assignment.approval.decide` | separate owner-authorized approver (identity unresolved) | M | FR-084, Phase 05 privileged_approvals; requester ≠ approver; no self-benefit escalation | Pending explicit owner decision; deny candidate action |

Retain AUT decomposition validation separately: a candidate denial does not revoke an existing explicit grant; a
decomposed action must be justified from source authority before independent mapping or seed creation. Do not infer new
approver roles, privileged approval APIs or broad financial read scopes. Record each explicit
approval/rejection/deferral with role set, target/resource/fields, state guards, scope, date, linked tests and versioned
AUT/API/seed changes. No approval date is recorded for any unresolved candidate action.

### Gate execution and closure

At refinement, select the relevant RDR-G group and open or link one issue for the concrete unresolved question. Record
the authoritative domain IDs, decision owner, affected backlog items, latest safe point and expected evidence. An issue
may have multiple linked gates; do not create separate copies of the same question for each document. Review existing
E/R/D permissions independently of the 19 P candidate parts; unresolved candidate action remains denied. Record explicit
scoped authorization decisions in AUT before adding seeds or exposing a protected action. A gate is satisfied only when
its decision and required evidence are recorded; it is not satisfied by this document's approval.

Kickoff decisions focus on G01–G04 and the applicable initial schema tasks; identity/catalog/checkout and later
fulfillment or after-sales gates are evaluated before their dependent work. G21–G22 provide release evidence, not a
promise that a selected architecture will meet its targets. G24 commercial-launch conditions are outside the demo
release. If a required decision cannot be made or verified, keep affected work blocked or seek an approved
scope/contract change. Do not bypass a mandatory acceptance requirement.

<a id="section-09-technical-spikes-and-readiness-gates"></a>

## 09. Technical spikes and readiness gates

Original source §5.54 experiment and success condition retained. Planned timeboxes come from approved PMP/Phase 07, not
new budget. First three proof tasks are kickoff-critical; the rest must be done before affected
implementation/acceptance. A failed spike is evidence of a blocker, not grounds to pretend a target passed. Close only
with reproducible experiment, environment, result, limitations, decision and link.

| ID | Original experiment | Original success condition | Hours (Phase 07) | Gate | Group | Evidence note | Status | Line |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together | 5 | I01-004 / kickoff | RDR-G02 | Pin versions only after reproducible build | Planned; no evidence | 8118 |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test | 6 | I01-008 / kickoff | RDR-G04 | Real PG parallel transactions; no overselling | Planned; no evidence | 8119 |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together | 5 | I01-009 / kickoff | RDR-G04 | Shared transaction rollback, no orphan effects | Planned; no evidence | 8120 |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work | 8 | Payment integration slice | RDR-G11 | Sandbox access/capabilities; deterministic mock fallback | Planned; no evidence | 8121 |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation | 8 | Worker/expiry slice | RDR-G12 | Crash/restart and no unsafe duplicate effects | Planned; no evidence | 8122 |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement | 8 | Protected identity slice | RDR-G07–09 | MFA, scoped grants, revocation and negative tests | Planned; no evidence | 8123 |
| SPIKE-007 | Object storage | Validated public/private media workflow | 5 | Media slice | RDR-G17 | Public/private authorization, upload and cleanup | Planned; no evidence | 8124 |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks | 5 | Deployment slice | RDR-G22 | Containers health, migration and recovery | Planned; no evidence | 8125 |

Preserve the 50-hour aggregate spike effort as included in base estimate, not extra contingency. Initial readiness:
Document 19 approval is one documentation gate, not Phase 08 readiness by itself; Documents 20 RTM and 21 Test Plan
still pending. I01-001 consolidate documents remains part of plan until required docs approved. Verify local dev
machine, Git repo/workspace, reproducible stack, DB/container environment, env/secrets, CI and first three spikes before
declaring foundation accepted. Do not block all repository initialization on later return/refund/design decisions. DoR
requires the relevant requirements, contracts, dependencies and acceptance criteria before affected task; DoD and QG
require actual evidence. Exact branch rules, tooling and provider access remain open. No code or live board has been
created as part of this register.

<a id="section-10-risk-review-and-response-triggers"></a>

## 10. Risk review and response triggers

Original §7.47 response table, preserved verbatim; proposed evidence and ownership supplements. Use existing iteration
review and PR workflow rather than a parallel weekly reporting system.

| Original trigger | Required response | Accountable hat | Proposed evidence | Line |
| --- | --- | --- | --- | --- |
| Two iterations consistently miss estimated capacity | Recalculate development velocity and milestones | Owner / Planning | Actual vs planned hours over two iterations; record revised forecast | 12193 |
| Effort exceeds baseline by more than 20% | Review scope, estimates and remaining contingency | Owner / Planning | Review baseline variance and reserve consumption; owner CR if scope changes | 12194 |
| Payment provider behavior cannot be verified | Continue mock path; document sandbox limitation | Integrations | Record unsupported/unknown sandbox behavior and mock evidence | 12195 |
| Inventory or refund concurrency test fails | Pause affected feature progression and resolve | Inventory / Finance | Fail affected test gate; reproduce and fix before progression | 12196 |
| Critical security defect identified | Block release | Security | Block release; triage and retest, no bypass via schedule pressure | 12197 |
| High-fidelity design effort delays implementation | Prioritize mandatory journey designs | UI / Planning | Review affected mandatory journey designs and defer nonessential polish | 12198 |
| Hosting costs exceed approved budget | Review sizing, provider or deployment duration | Owner / Operations | Compare actual cost against owner-approved cap; cap not supplied | 12199 |
| New feature requested during MVP | Submit change request | Owner / Product | Change request and impact assessment before scope/backlog change | 12200 |

Proposed review cadence: at iteration planning/review, before affected work enters Ready, after failed spike or material
defect, before spending, and at release gate. Use actual-vs-estimated hours, cycle time, WIP, blocked items,
requirements/acceptance coverage and defect severity from the board and CI. Record only material score/disposition
changes in this document; link issue/PR evidence. Review all high risks at milestone exit; no automatic score reduction
after mitigation plan approval. Never equate risks with observed incidents. If a critical security/integrity failure is
discovered, stop affected progression/release per source; record containment, evidence and retest. Commercial
constraints require a separate decision even if demo risks are accepted.

<a id="section-11-change-and-decision-workflow"></a>

## 11. Change and decision workflow

Preserve source §3.48 sequence: submit CR; document business justification; identify affected requirements; analyze
scope/cost/schedule/risk; owner approves/rejects/defers; update SRS/traceability/backlog; implement and verify.
Engineering changes that do not alter contract may be reviewed in PR/config; architecture changes use ADR; scope/rule
changes require CR; candidate permissions require explicit AUT resolution. Where one decision affects multiple
authorities, link one record and update only affected docs/tests. CR-001–008 are historical approved amendments, not
reusable IDs. Do not assign the next CR/ADR number until a real decision is created. Preserve history, superseding link
and reason; no retroactive edits to original wording.

Proposed lightweight entry (empty template): Decision/issue ID; linked original ID(s); question and reason; options
including no change/defer; recommended option (candidate); impact on SRS/BRP/AUT, API/DBD/UX, backlog, estimates,
security/data, verification; owner; decision approve/reject/defer; rationale/date; effective release; affected docs/PR;
evidence; follow-up gate. Never populate outcome/date from template. For risk review: ID; previous and revised P/I (if
scored); trigger/evidence; response; remaining risk; owner disposition/date; link. For acceptance of a residual risk,
record rationale, impact, scope, expiration/review and explicit owner sign-off; cannot waive mandatory
security/integrity or release requirements without approved baseline change and applicable release safety. Preserve
commercial prohibition in demo.

### Reusable records (empty templates)

Use these field sets in the linked issue or pull request; record only the accepted outcome and stable link in this
register when necessary. Do not allocate an ID until the record actually exists.

| Record | Required fields |
| --- | --- |
| Risk review | Risk ID; trigger/evidence; previous P/I and revised P/I if applicable; response; remaining exposure; owner disposition; review date; issue/evidence link |
| Decision / issue | Original IDs; question; context; options including defer/no change; recommendation; impact; accountable owner; approved/rejected/deferred disposition; rationale; decision date; effective release; affected authorities; evidence; next gate |
| Change request | Request ID and date; requester; title; description; business justification; affected requirements/modules/rules; scope, effort, schedule, cost, security, data integrity, testing and documentation impact; proposed priority; decision; owner; decision date; target release; SRS version |
| Risk acceptance | Risk ID; residual exposure; rationale; affected scope; limitations; expiry or review trigger; approving owner and date; evidence; remaining mandatory gates |

All fields remain empty until used. This register does not grant authority to override mandatory business, safety,
security or release controls. Any scope change follows the approved change procedure; acceptance of a planning risk
alone does not authorize live transactions.

<a id="section-12-audit-register"></a>

## 12. Audit register

This audit identifies document-level gaps and implementation risk; not verified defects. Proposed RDR-A IDs are local
audit identifiers. The following baseline audit snapshot retains all 40 findings and their disposition plans. These are
document-level findings and proposed governance responses; underlying implementation and acceptance evidence remain
pending. Audit resolution at specification level never implies runtime verification.

| Audit ID | Impact (proposed) | Finding | Evidence | Response / disposition plan | Target |
| --- | --- | --- | --- | --- | --- |
| RDR-A01 | High | Five source risk inventories overlap; two have no original IDs | §1.14/2.29/5.53/6.54/7.46 | Preserve 59 entries; use 15 PR active rows, local aliases and cross-links | §§04–05 |
| RDR-A02 | High | Qualitative risk labels differ from numeric scores | §1.14/5.53/7.45 | No invented conversion; preserve numeric PR scores and risk bands | §04 |
| RDR-A03 | Medium | Risk owners and current/residual scores not explicitly supplied | §7.46 | Owner hats proposed; residual scores unset until reassessment | §02/04 |
| RDR-A04 | High | Approval can be confused with mitigation execution | §5.54/7.58 | Separate decision and evidence states; no verified closures | §02 |
| RDR-A05 | High | Early assumptions now adopted but real-client validation absent | §1.11/2.32 | Track adopted scope separately from external validation | §03 |
| RDR-A06 | High | Capacity, hardware, skill, budget and deadline unconfirmed | §7.6/7.58; PMP | Confirm kickoff facts and spending cap; keep relative estimate | RDR-G01 |
| RDR-A07 | Medium | Estimate reserve and spikes may be double counted | PMP; §7.15/7.19 | 50h included in 1,275h; 255h reserve separate | §09 |
| RDR-A08 | High | Historical decision tables labelled proposed | §2.30/3.45/4.58/5.52/6.53/7.55 | Preserve wording, index 141 approved portfolio choices with qualifications | §06 |
| RDR-A09 | High | Source OI status changes across phases | §3.46/4.52/5.55; SRS §12 | Keep all 15 original IDs and phased status history; distinguish residual gates | §07 |
| RDR-A10 | High | Approved policy amendments could be reopened or silently overwritten | SRS CR-001–008 | Index effective amendments separately; no policy change without CR | §07 |
| RDR-A11 | Critical | Candidate permissions may be implicitly activated through sign-off | AUT §14; CR-007 | 19 candidate parts remain denied, require explicit owner decision and scoped tests | RDR-G07 |
| RDR-A12 | Critical | Privileged approval independent actor and recovery unspecified | AUT/SEC; EP-G07/08 | No self-escalation; resolve bootstrap, approver and recovery before privileged access | RDR-G08 |
| RDR-A13 | Critical | Guest access and concurrent revocation not finalized | AUT/SEC; EP-G09 | Require order proof, current scoped auth, CSRF and revocation tests | RDR-G09 |
| RDR-A14 | High | Compatibility targets not pinned or tested | OI-001; SPIKE-001 | Record actual tested versions and reproducible build before final pins | RDR-G02 |
| RDR-A15 | High | ORM/schema/locking designs not executable | DBD; SPIKE-002/003 | Migrations and transaction proof before affected operations | RDR-G04/05 |
| RDR-A16 | High | Catalog publication/search/cache correctness unverified | SDD F-24/25; DBD | Test eligible variants, authoritative checkout and cache visibility | RDR-G06 |
| RDR-A17 | Critical | Payment unknown outcome and quote/idempotency details incomplete | CR-001; API §12; SPIKE-004 | No unsafe retry or release; exact adapter and atomic claim evidence | RDR-G10/11 |
| RDR-A18 | Critical | Durable job external side-effect duplication risk | ADR-017/018; SPIKE-005 | Recover leases, dedupe and reconcile; no exactly-once claim | RDR-G12 |
| RDR-A19 | High | COD and courier events lack operational verification | CR-002/003; mock/manual | Confirm/expire, cancel/handover and collection evidence tests | RDR-G13 |
| RDR-A20 | High | Return evidence and exchange exception authorities unresolved | CR-004; AUT/SEC/API | Explicit scope, successful inspection before allocation and eligible restock | RDR-G14 |
| RDR-A21 | Critical | Refund and weighted-average cost residual rules incomplete | CR-005/008; DBD/API | Decide residual arithmetic and obligation/attempt semantics; test caps | RDR-G15 |
| RDR-A22 | High | Mandatory policy management could be omitted with CMS | FR-094; EP-G01 | Maintain mandatory policy contract and scope; CMS later | RDR-G16 |
| RDR-A23 | High | Delivery zone/calendar bounds unresolved | EP-G06; BRP | Define applicable area/calendar and validation before affected slice | RDR-G16 |
| RDR-A24 | High | Private media/asset license evidence missing | SPIKE-007; SEC; PR-011 | Validate storage flow, upload bounds, provenance and authorized reads | RDR-G17 |
| RDR-A25 | High | Retention/anonymization and legal obligations incomplete | OI-008; §4.51 | Preserve demo retention, legal holds and transaction facts; separate legal review | RDR-G18 |
| RDR-A26 | High | Secrets, audit and logging operational controls not verified | SEC §16 | Redaction, custody, DB grants and scoped audit evidence | RDR-G18 |
| RDR-A27 | High | Logical API contracts not executable | API §14; 20 EP-G | Resolve endpoint gaps and DTO/client generation; no assumed OpenAPI completeness | RDR-G19 |
| RDR-A28 | Medium | Exact CI/Git rules/config absent | ENG-C01–13 | Lean candidate config, verified checks and rulesets; do not invent commands | RDR-G03 |
| RDR-A29 | High | High fidelity and accessibility verification missing | §6.57; UXD/DS | Progressive mandatory screens, browser/AT validation and token decisions | RDR-G20/21 |
| RDR-A30 | High | Performance model and hosting sizing unvalidated | OI-009; PR-009 | Doc 21 exact workload and actual measurements before public release | RDR-G21 |
| RDR-A31 | High | Recovery and infrastructure not tested | ADR-026; SPIKE-008 | Rehearse restore, recovery and monitoring; no availability claim | RDR-G22 |
| RDR-A32 | High | Optional scope can creep into MVP | PD-010/019; PBL | Keep Should/Could deferred; owner CR for scope change | RDR-G23 |
| RDR-A33 | Critical | Demo readiness may be overstated as commercial readiness | OI-012; PR-015; EIR-006 | Synthetic demo and truthful limitations; separate qualified review for launch | RDR-G24 |
| RDR-A34 | Medium | Multiple risk/decision trackers risk divergence | PMP §14; PBL §12; ADR | One Markdown baseline plus live issue links, not duplicate active logs | §§00/11 |
| RDR-A35 | High | No verified execution evidence yet | §7.58; approved Docs 01–18 | Do not mark spikes/tests/implementation as passed; evidence gate per slice | §09/13 |
| RDR-A36 | Medium | Risk triggers lack explicit evidence fields | §7.47 | Preserve 8 original triggers and add proposed owner/evidence notes | §10 |
| RDR-A37 | Medium | Future changes may reuse historic identifiers | §3.48; CR-001–008 | Keep original ID history and explicit supersession; new IDs only for actual changes | §11 |
| RDR-A38 | High | Audit severity labels not interchangeable with PR risk bands | Domain registers; §7.45 | Retain source severity; proposed gate impact separate from probability score | §02/08 |
| RDR-A39 | High | A source-resolved documentation issue may still lack runtime proof | SRS §12; DBD/API/SEC audit | Mark policy/design resolution separately from executable verification | §02/07 |
| RDR-A40 | Medium | Live tracking setup not yet performed | PD-006; PMP §16 | Use project board after bootstrap; no fabricated links, issue numbers or dates | §11/13 |

<a id="section-13-approval-and-maintenance"></a>

## 13. Approval and maintenance

### Baseline validation

The original physical line anchors in `SHAAJ.md` identify the preserved source records. Source statements, score values,
risk mitigations where present, original issue questions/phases and spike success criteria were checked against the
original export. The 19 candidate grant rows were checked against the approved AUT candidate table and the 15 OI
statuses against approved SRS v1.1. This validation checks document content, not actual mitigation or technical
feasibility.

| Inventory | Verified coverage | Status |
| --- | --- | --- |
| Source risk entries | 59 = 10 RK + 12 BRS + 12 technical + 10 design + 15 PR | Original entries retained; 15 active scored risks |
| PR score distribution | 7 High, 8 Medium, 0 Low | Original scores recalculated; no new assessment |
| Original decisions | 141 = 25 BD + 20 RD + 25 SAD + 26 ADR + 25 UXD + 20 PD | Original IDs and statements retained |
| Assumptions / constraints / planning assumptions | 12 / 8 / 10 | Original entries retained |
| Open issues / approved amendments | 15 / 8 | Original issues and historical dispositions retained; approved policy summarized |
| Candidate grants | 19 | Exact AUT candidate rows retained; candidate parts denied |
| Technical spikes | 8; 50 hours | Planned, not verified; effort included in base estimate |
| Risk response triggers | 8 | Original triggers and responses retained |
| Residual gate groups / audit findings | 24 / 40 | Proposed groupings and audit dispositions retained |
| Approved document handoff | 18 | Repository-relative links checked |

### Maintenance and sign-off

- This file is the single consolidated risk/decision baseline. Source risk and decision snapshots remain traceable even
  when superseded. Keep authoritative requirements, permissions, designs, ADR rationale and test results in their
  existing owners' documents or evidence systems. Do not replicate live backlog or CI status here.
- During each iteration review, link material risk changes, new decisions or accepted residual exposures. Review high
  risks at milestone exit. Record history and effective release when an owner decides a change; retain previous
  statements and scores. Update only affected authoritative artifacts and linked execution work.
- Before Document 19 approval, review the source coverage, proposed alias and gate conventions, open candidate
  permissions and planning limitations. Approval establishes the register baseline only. It is not authorization of any
  pending grant, commercial launch, infrastructure spend, new policy or runtime result.
- Documents 20 (Requirements Traceability Matrix) and 21 (Test Plan) remain pending. Phase 08 readiness requires
  applicable documentation and kickoff checks; subsequent implementation gates remain due at the relevant slice or
  release.

| Approval item | State |
| --- | --- |
| Original phases and Documents 01–18 | Approved in conversation |
| Document 19 blueprint | Approved in conversation |
| SHAAJ-RDR-001 v1.0 final document | Approved |
| Actual risk reassessment / implementation / provider and commercial verification | Pending; not evidenced |
| Live GitHub issue or project setup | Not performed |

**End of SHAAJ-RDR-001 v1.0.**
