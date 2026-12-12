# SHAAJ — Requirements Traceability Matrix

| Register information | Value |
| --- | --- |
| Document ID | SHAAJ-RTM-001 |
| Requirement baseline | SRS 1.0 — 171 requirements |
| Version | 1.0 |
| Status | Approved |
| Owner | Project Owner / Solo Developer |
| Last reconciled | 12 December 2026 — document associations and IDs |

The register connects each requirement to business context, analysis, design, work and planned verification. The SRS
owns normative wording and priority. This edition retains baseline associations and pending-evidence dispositions.
Actual build verification must be recorded from test reports and immutable run artifacts.

## Table of Contents

- [1. Mapping Conventions](#1-mapping-conventions)
  - [1.1 Document responsibilities](#11-document-responsibilities)
  - [1.2 Inventory and relationship types](#12-inventory-and-relationship-types)
  - [1.3 Mapping and evidence record](#13-mapping-and-evidence-record)
- [2. Requirement Matrices](#2-requirement-matrices)
  - [2.1 Functional requirements](#21-functional-requirements)
  - [2.2 Non-functional requirements](#22-non-functional-requirements)
  - [2.3 Data requirements](#23-data-requirements)
  - [2.4 External interface requirements](#24-external-interface-requirements)
- [3. Critical Traceability Chains](#3-critical-traceability-chains)
  - [3.1 Amendment targets and binding guard handoff](#31-amendment-targets-and-binding-guard-handoff)
  - [3.2 Critical chains (P relevance, not transitive proof)](#32-critical-chains-p-relevance-not-transitive-proof)
- [4. Coverage and Evidence](#4-coverage-and-evidence)
  - [4.1 Business context and deferred needs](#41-business-context-and-deferred-needs)
  - [4.2 Planned verification and baseline evidence](#42-planned-verification-and-baseline-evidence)
  - [4.3 Missing and unverified associations](#43-missing-and-unverified-associations)
- [5. Maintenance](#5-maintenance)
  - [5.1 Update and reconciliation procedure](#51-update-and-reconciliation-procedure)
  - [5.2 Change and review history](#52-change-and-review-history)
  - [5.3 Validation boundary](#53-validation-boundary)
- [References](#references)
- [Appendix — Relationship Glossary](#appendix--relationship-glossary)

## 1. Mapping Conventions

### 1.1 Document responsibilities

Look up a requirement ID to find its business objective, design references, backlog work and planned verification. The
SRS owns the requirement text and priority. Execution evidence belongs in the linked test records.

| Alias | Authoritative document (relative link) | Trace use |
| --- | --- | --- |
| DS | [Design System](../05-design/design-system.md) | token/component and accessibility handoff |
| UXD | [UI/UX Specification](../05-design/ui-ux-specification.md) | 56 view records, 14 UX scenarios |
| BRP | [01-product/business-rules.md](../01-product/business-rules.md) | BR, INV, amendment guard |
| BRD | [01-product/business-requirements.md](../01-product/business-requirements.md) | BREQ and BO links |
| CH | [01-product/project-charter.md](../01-product/project-charter.md) | BO and scope |
| DBD | [Database Design](../04-architecture/database-design.md) | 70 dictionary headings and DR enforcement |
| SEC | [Security Design](../04-architecture/security-design.md) | SEC controls and security verification |
| ENG | [Engineering Standards](../04-architecture/engineering-standards.md) | engineering and verification gates |
| SDD | [Software Design](../04-architecture/software-design.md) | module, driver and architecture links |
| API | [API Design](../04-architecture/api-design.md) | Planned operation and contract-gap references |
| PBL | [Product Backlog](../06-planning/product-backlog.md) | 101 work items and proposed acceptance associations |
| PMP | [Development Plan](../06-planning/development-plan.md) | release, iteration, quality and estimate authority |
| RDR | [Risk and Decision Register](../06-planning/risk-and-decisions.md) | open decisions, 24 proposed gate groups |
| SRS | [02-requirements/srs.md](srs.md) | 171 effective requirement IDs and 34 AC |
| UCS | [Use Cases](../03-system-analysis/use-cases.md) | 32 UC and scenario index |
| AUT | [Authorization](../03-system-analysis/authorization.md) | access conditions, candidate denial |
| SAD | [System Analysis](../03-system-analysis/system-analysis.md) | analysis context and exceptions |
| WFS | [Workflows](../03-system-analysis/workflows.md) | lifecycle and recovery guards |
| ADR | [Architecture Decision Records](../04-architecture/adr/README.md) | 26 architecture decisions; design choices, not runtime evidence |

### 1.2 Inventory and relationship types

| Register | Count | Disposition |
| --- | --- | --- |
| FR | 100 | 86 M / 11 S / 3 C; SRS release authority |
| NFR | 50 | Applicable to enabled scope; do not turn targets into achieved results |
| DR | 15 | Applicable persistence and data integrity; DR-015 underlying facts M even when reports disabled |
| EIR | 6 | Applicable adapter boundaries; simulation/sandbox only |
| BO | 8 | Project objectives |
| BREQ | 22 | 20 mapped to software scope; 021/022 deferred, no invented requirements |
| BR | 45 | Business rules and their requirement associations |
| INV | 30 | Planned associations with business invariants |
| UC | 32 | Use-case associations; FR-055 is cross-cutting |
| AC / SA-TC / UX-TC | 34 / 18 / 14 | Planned verification scenarios |
| API operations | 124 | Planned method-and-path operations |
| UI logical views | 56 | 22 C / 26 A / 8 X; view != route |
| Backlog epics / items | 20 / 101 | 91 M / 7 S / 3 C; no item-level effort invented |
| CR | 8 | 25 FR + 2 DR targets; FR-094 separate supporting clause |
| API gaps / residual gates | 20 / 24 | Open or enhancement-gated, no auto closure |

#### 1.2.1 Interpretation and release applicability

**O** agreed planning association; **R** recorded in an approved downstream document (including elaborated
relationships); **P** proposed association or verification focus; **X** shared/cross-cutting applicability; **N/A**
reasoned non-applicability to this dimension; **GAP** missing contract, design or evidence; **D** deferred.
`—` means no recorded link in that category, not evidence of non-applicability or a permission.
CR-context links are amendment context, not automatically binding to each row. BO links are derived through BREQ; they
inherit the weakest relevant provenance. P links are not transitive proof.

M FR = v1.0 mandatory; S FR = v1.1 planned; C FR = v1.2 planned, subject to formal release scope. NFR/DR/EIR apply to
enabled capabilities and mandatory supporting controls; DR-015 facts and FR-094 policy management are mandatory
independently of deferred reports/CMS. `Initial specification` identifies requirements included in document version 1.0.
Software release labels identify delivery scope. Early COD slice is not MVP.

Each requirement has one upstream record, one design/delivery record and one verification record; join by stable ID.
Read the effective SRS clause and module notes, not only the verification focus. Recorded views and API operations do
not authorize actions. All execution-evidence entries are **NE (not executed / evidence pending)**; no runtime pass,
coverage percentage, implementation status or release acceptance is asserted. For S/C rows NE additionally means
deferred until enabled; it is not a v1.0 test failure.

### 1.3 Mapping and evidence record

Each requirement is represented in three joined views keyed by stable requirement ID. Upstream rows identify business,
rule and analysis context. Design/delivery rows identify candidate or recorded implementation responsibilities.
Verification rows identify scenario references and verification intent.

| Field | Meaning |
| --- | --- |
| Requirement | Link to the current effective clause and its priority |
| Business and analysis | Objective, BREQ, rule, invariant, use case and workflow associations |
| Design and delivery | Module, API, database, UI, ADR and backlog references |
| Association basis | Agreed, specified, proposed, cross-cutting or explicitly inapplicable |
| Verification intent | Planned scenario and observable result |
| Execution status | Pending until an actual applicable run is recorded |
| Evidence reference | Test Report or immutable run, identifying build, environment and date |

NE marks a requirement awaiting accepted execution evidence. When execution evidence exists, reconcile it against the
relevant clause and release scope before updating the register. Proposed mapping is distinct from an
accepted implementation or permission.

## 2. Requirement Matrices

### 2.1 Functional requirements

#### Functional upstream and analysis

| Requirement | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| <a id="fr-001"></a>[FR-001](srs.md#fr-001) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-001; refined context: —; P WFS: WF-01 |
| <a id="fr-002"></a>[FR-002](srs.md#fr-002) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-002; refined context: —; P WFS: WF-01 |
| <a id="fr-003"></a>[FR-003](srs.md#fr-003) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-001; refined context: —; P WFS: WF-01 |
| <a id="fr-004"></a>[FR-004](srs.md#fr-004) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-002; refined context: —; P WFS: WF-01 |
| <a id="fr-005"></a>[FR-005](srs.md#fr-005) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-003; refined context: —; P WFS: WF-01 |
| <a id="fr-006"></a>[FR-006](srs.md#fr-006) | S / v1.1; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-018, BR-045 | CR: —; P: — | R: UC-003; refined context: —; P WFS: WF-01 |
| <a id="fr-007"></a>[FR-007](srs.md#fr-007) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: BR-016, BR-017; CR: —; P: — | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-01 |
| <a id="fr-008"></a>[FR-008](srs.md#fr-008) | M / v1.0; Initial specification | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-002; refined context: —; P WFS: WF-01 |
| <a id="fr-009"></a>[FR-009](srs.md#fr-009) | M / v1.0; Initial specification | O: BREQ-001; P: —; BO: BO-001 | O: —; CR: —; P: BR-003, BR-004 | CR: —; P: — | R: UC-004; refined context: —; P WFS: WF-02 |
| <a id="fr-010"></a>[FR-010](srs.md#fr-010) | M / v1.0; Initial specification | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: BR-003, BR-004; CR: —; P: — | CR: —; P: — | R: UC-004; refined context: —; P WFS: WF-02 |
| <a id="fr-011"></a>[FR-011](srs.md#fr-011) | M / v1.0; Initial specification | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004, BR-007 | CR: —; P: — | R: UC-004; refined context: —; P WFS: WF-02 |
| <a id="fr-012"></a>[FR-012](srs.md#fr-012) | M / v1.0; Initial specification | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004 | CR: —; P: — | R: UC-004; refined context: UC-004; P WFS: WF-02 |
| <a id="fr-013"></a>[FR-013](srs.md#fr-013) | M / v1.0; Initial specification | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004, BR-009 | CR: —; P: — | R: UC-004; refined context: UC-004; P WFS: WF-02 |
| <a id="fr-014"></a>[FR-014](srs.md#fr-014) | M / v1.0; Initial specification | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004 | CR: —; P: — | R: UC-004; refined context: UC-004; P WFS: WF-02 |
| <a id="fr-015"></a>[FR-015](srs.md#fr-015) | M / v1.0; Initial specification | O: BREQ-001, BREQ-002; P: —; BO: BO-001, BO-003 | O: BR-003, BR-004; CR: —; P: — | CR: —; P: — | R: UC-005; refined context: —; P WFS: WF-02 |
| <a id="fr-016"></a>[FR-016](srs.md#fr-016) | C / v1.2; Initial specification | O: BREQ-019; P: —; BO: BO-006, BO-008 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-013; refined context: UC-013; P WFS: WF-09 |
| <a id="fr-017"></a>[FR-017](srs.md#fr-017) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: BR-010, BR-011; CR: —; P: — | CR: —; P: INV-011 | R: UC-006; refined context: —; P WFS: WF-03 |
| <a id="fr-018"></a>[FR-018](srs.md#fr-018) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: BR-010; CR: —; P: — | CR: —; P: INV-011 | R: UC-006; refined context: —; P WFS: WF-03 |
| <a id="fr-019"></a>[FR-019](srs.md#fr-019) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-010, BR-011 | CR: —; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| <a id="fr-020"></a>[FR-020](srs.md#fr-020) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-005, BR-024 | CR: —; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| <a id="fr-021"></a>[FR-021](srs.md#fr-021) | M / v1.0; CR-006 | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: BR-010, BR-011; P: — | CR: INV-001, INV-002, INV-003, INV-004; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| <a id="fr-022"></a>[FR-022](srs.md#fr-022) | M / v1.0; CR-006 | O: BREQ-004; P: —; BO: BO-001 | O: BR-010; CR: BR-010, BR-011; P: — | CR: INV-001, INV-002, INV-003, INV-004; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| <a id="fr-023"></a>[FR-023](srs.md#fr-023) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: BR-016, BR-017; CR: —; P: — | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-04 |
| <a id="fr-024"></a>[FR-024](srs.md#fr-024) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: BR-018; CR: —; P: — | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-04 |
| <a id="fr-025"></a>[FR-025](srs.md#fr-025) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-018, BR-024 | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-04 |
| <a id="fr-026"></a>[FR-026](srs.md#fr-026) | S / v1.1; CR-005 | O: BREQ-004, BREQ-016; P: —; BO: BO-001, BO-006 | O: BR-034, BR-035; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-012, INV-020 | R: UC-007; refined context: UC-029; P WFS: WF-04 |
| <a id="fr-027"></a>[FR-027](srs.md#fr-027) | M / v1.0; CR-005 | O: BREQ-004; P: —; BO: BO-001 | O: BR-034, BR-035; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-012, INV-020 | R: UC-007; refined context: —; P WFS: WF-04 |
| <a id="fr-028"></a>[FR-028](srs.md#fr-028) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: BR-010, BR-011, BR-012, BR-013; CR: —; P: — | CR: —; P: INV-001, INV-002, INV-005, INV-006, INV-010, INV-011, INV-030 | R: UC-007; refined context: UC-007; P WFS: WF-04 |
| <a id="fr-029"></a>[FR-029](srs.md#fr-029) | M / v1.0; Initial specification | O: BREQ-004, BREQ-014; P: —; BO: BO-001, BO-004, BO-007 | O: BR-016, BR-017, BR-019, BR-020; CR: —; P: — | CR: —; P: INV-009, INV-010, INV-012, INV-016 | R: UC-007; refined context: UC-007, UC-020, UC-032; P WFS: WF-04 |
| <a id="fr-030"></a>[FR-030](srs.md#fr-030) | M / v1.0; Initial specification | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-017 | CR: —; P: INV-030 | R: UC-007; refined context: UC-007; P WFS: WF-04 |
| <a id="fr-031"></a>[FR-031](srs.md#fr-031) | M / v1.0; Initial specification | O: BREQ-005; P: —; BO: BO-002 | O: BR-027; CR: —; P: — | CR: —; P: — | R: UC-009; refined context: —; P WFS: WF-06 |
| <a id="fr-032"></a>[FR-032](srs.md#fr-032) | M / v1.0; Initial specification | O: BREQ-005; P: —; BO: BO-002 | O: —; CR: —; P: BR-025, BR-026 | CR: —; P: — | R: UC-008; refined context: —; P WFS: WF-05 |
| <a id="fr-033"></a>[FR-033](srs.md#fr-033) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-029; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-017 | R: UC-008, UC-024; refined context: —; P WFS: WF-05 |
| <a id="fr-034"></a>[FR-034](srs.md#fr-034) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-025, BR-026; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-013 | R: UC-008, UC-024; refined context: UC-008; P WFS: WF-05 |
| <a id="fr-035"></a>[FR-035](srs.md#fr-035) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-025, BR-026, BR-044; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-017, INV-018 | R: UC-008, UC-024; refined context: UC-008, UC-024, UC-027; P WFS: WF-05 |
| <a id="fr-036"></a>[FR-036](srs.md#fr-036) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: —; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: — | R: UC-008; refined context: —; P WFS: WF-05 |
| <a id="fr-037"></a>[FR-037](srs.md#fr-037) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-012, BR-013; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-006 | R: UC-008; refined context: UC-008; P WFS: WF-05 |
| <a id="fr-038"></a>[FR-038](srs.md#fr-038) | M / v1.0; Initial specification | O: BREQ-009; P: —; BO: BO-004, BO-007 | O: —; CR: —; P: BR-029, BR-044 | CR: —; P: INV-017, INV-021, INV-022 | R: UC-024; refined context: —; P WFS: WF-16 |
| <a id="fr-039"></a>[FR-039](srs.md#fr-039) | M / v1.0; CR-005 | O: BREQ-009; P: —; BO: BO-004, BO-007 | O: BR-028, BR-030, BR-044; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-017, INV-019, INV-020, INV-021, INV-025 | R: UC-027; refined context: UC-024, UC-027; P WFS: WF-19 |
| <a id="fr-040"></a>[FR-040](srs.md#fr-040) | M / v1.0; Initial specification | O: BREQ-007, BREQ-010; P: —; BO: BO-003, BO-004, BO-005 | O: —; CR: —; P: BR-045 | CR: —; P: INV-026 | R: UC-010; refined context: UC-010; P WFS: WF-07 |
| <a id="fr-041"></a>[FR-041](srs.md#fr-041) | M / v1.0; Initial specification | O: BREQ-007, BREQ-010; P: —; BO: BO-003, BO-004, BO-005 | O: —; CR: —; P: BR-045 | CR: —; P: INV-027 | R: UC-010; refined context: UC-010; P WFS: WF-07 |
| <a id="fr-042"></a>[FR-042](srs.md#fr-042) | M / v1.0; Initial specification | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: —; CR: —; P: BR-023, BR-045 | CR: —; P: — | R: UC-021; refined context: —; P WFS: WF-13 |
| <a id="fr-043"></a>[FR-043](srs.md#fr-043) | M / v1.0; CR-002 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-027; CR: BR-012, BR-013, BR-027; P: — | CR: INV-005, INV-006; P: INV-006 | R: UC-009, UC-021; refined context: UC-011, UC-021, UC-022; P WFS: WF-06 |
| <a id="fr-044"></a>[FR-044](srs.md#fr-044) | M / v1.0; CR-001 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-029; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-013, INV-014 | R: UC-021; refined context: UC-011, UC-021, UC-022; P WFS: WF-05 |
| <a id="fr-045"></a>[FR-045](srs.md#fr-045) | M / v1.0; CR-003 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-021, BR-029; CR: BR-013, BR-021, BR-022, BR-023; P: — | CR: INV-014, INV-015; P: INV-013, INV-014, INV-015 | R: UC-022; refined context: UC-011, UC-021, UC-022; P WFS: WF-08 / WF-13 |
| <a id="fr-046"></a>[FR-046](srs.md#fr-046) | M / v1.0; CR-003 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-022, BR-023; CR: BR-013, BR-021, BR-022, BR-023; P: — | CR: INV-014, INV-015; P: INV-006, INV-014 | R: UC-011; refined context: UC-011, UC-021, UC-022; P WFS: WF-08 / WF-13 |
| <a id="fr-047"></a>[FR-047](srs.md#fr-047) | M / v1.0; Initial specification | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: —; CR: —; P: BR-019, BR-020 | CR: —; P: — | R: UC-010; refined context: —; P WFS: WF-07 |
| <a id="fr-048"></a>[FR-048](srs.md#fr-048) | M / v1.0; Initial specification | O: BREQ-007, BREQ-014; P: —; BO: BO-004, BO-005, BO-007 | O: BR-021, BR-043; CR: —; P: — | CR: —; P: INV-029 | R: UC-022; refined context: UC-007, UC-020, UC-032; P WFS: WF-13 / WF-21 |
| <a id="fr-049"></a>[FR-049](srs.md#fr-049) | M / v1.0; Initial specification | O: BREQ-008; P: —; BO: BO-002 | O: —; CR: —; P: BR-018 | CR: —; P: — | R: UC-023; refined context: —; P WFS: WF-14 / WF-10 |
| <a id="fr-050"></a>[FR-050](srs.md#fr-050) | M / v1.0; Initial specification | O: BREQ-008; P: —; BO: BO-002 | O: —; CR: —; P: BR-021 | CR: —; P: INV-015 | R: UC-023; refined context: UC-023; P WFS: WF-14 |
| <a id="fr-051"></a>[FR-051](srs.md#fr-051) | M / v1.0; Initial specification | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-021 | CR: —; P: — | R: UC-023; refined context: UC-023; P WFS: WF-14 |
| <a id="fr-052"></a>[FR-052](srs.md#fr-052) | M / v1.0; Initial specification | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-021, BR-029 | CR: —; P: — | R: UC-023; refined context: UC-023; P WFS: WF-14 |
| <a id="fr-053"></a>[FR-053](srs.md#fr-053) | M / v1.0; Initial specification | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-010; refined context: UC-010, UC-023; P WFS: WF-14 |
| <a id="fr-054"></a>[FR-054](srs.md#fr-054) | M / v1.0; Initial specification | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-021, BR-029 | CR: —; P: INV-022 | R: UC-023; refined context: UC-023; P WFS: WF-15 |
| <a id="fr-055"></a>[FR-055](srs.md#fr-055) | M / v1.0; Initial specification | O: BREQ-010, BREQ-019; P: —; BO: BO-003, BO-006, BO-008 | O: —; CR: —; P: BR-045 | CR: —; P: — | X: UCS cross-cutting: UC-001/002, UC-007–012, UC-021–027 (relevant events only; not direct one-to-one); P WFS: WF-21. Refined BREQ group UC-013 is context only, not wishlist behavior. |
| <a id="fr-056"></a>[FR-056](srs.md#fr-056) | M / v1.0; Initial specification | O: BREQ-011; P: —; BO: BO-003 | O: BR-036, BR-037; CR: —; P: — | CR: —; P: INV-023, INV-026 | R: UC-012; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| <a id="fr-057"></a>[FR-057](srs.md#fr-057) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-036, BR-037; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-023 | R: UC-012; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| <a id="fr-058"></a>[FR-058](srs.md#fr-058) | M / v1.0; Initial specification | O: BREQ-011; P: —; BO: BO-003 | O: —; CR: —; P: BR-036, BR-037, BR-045 | CR: —; P: — | R: UC-012; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| <a id="fr-059"></a>[FR-059](srs.md#fr-059) | M / v1.0; Initial specification | O: BREQ-011; P: —; BO: BO-003 | O: BR-039, BR-040; CR: —; P: — | CR: —; P: — | R: UC-025; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| <a id="fr-060"></a>[FR-060](srs.md#fr-060) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-014, BR-015, BR-039, BR-040; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-008 | R: UC-026; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-18 |
| <a id="fr-061"></a>[FR-061](srs.md#fr-061) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-014, BR-015; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-008 | R: UC-026; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-18 |
| <a id="fr-062"></a>[FR-062](srs.md#fr-062) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-038; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-024 | R: UC-026; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-18 |
| <a id="fr-063"></a>[FR-063](srs.md#fr-063) | M / v1.0; CR-004 | O: BREQ-009, BREQ-011; P: —; BO: BO-003, BO-004, BO-007 | O: BR-030, BR-039, BR-040; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-019, INV-025 | R: UC-027; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-19 |
| <a id="fr-064"></a>[FR-064](srs.md#fr-064) | M / v1.0; Initial specification | O: BREQ-011; P: —; BO: BO-003 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-012, UC-025; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 / WF-21 |
| <a id="fr-065"></a>[FR-065](srs.md#fr-065) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| <a id="fr-066"></a>[FR-066](srs.md#fr-066) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: —; CR: —; P: BR-003, BR-004 | CR: —; P: — | R: UC-018; refined context: —; P WFS: WF-11 |
| <a id="fr-067"></a>[FR-067](srs.md#fr-067) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: BR-007; CR: —; P: — | CR: —; P: — | R: UC-018; refined context: —; P WFS: WF-11 |
| <a id="fr-068"></a>[FR-068](srs.md#fr-068) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: —; CR: —; P: BR-009 | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| <a id="fr-069"></a>[FR-069](srs.md#fr-069) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| <a id="fr-070"></a>[FR-070](srs.md#fr-070) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: BR-005; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| <a id="fr-071"></a>[FR-071](srs.md#fr-071) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: —; CR: —; P: BR-003 | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| <a id="fr-072"></a>[FR-072](srs.md#fr-072) | M / v1.0; Initial specification | O: BREQ-002; P: —; BO: BO-003 | O: BR-003, BR-004, BR-005; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: UC-017; P WFS: WF-11 |
| <a id="fr-073"></a>[FR-073](srs.md#fr-073) | M / v1.0; Initial specification | O: BREQ-014; P: —; BO: BO-004, BO-007 | O: BR-006, BR-019, BR-020; CR: —; P: — | CR: —; P: INV-016 | R: UC-017; refined context: —; P WFS: WF-11 |
| <a id="fr-074"></a>[FR-074](srs.md#fr-074) | M / v1.0; Initial specification | O: BREQ-006; P: —; BO: BO-005 | O: BR-008, BR-009; CR: —; P: — | CR: —; P: INV-001, INV-002, INV-003, INV-004, INV-005 | R: UC-019; refined context: —; P WFS: WF-12 / WF-04 |
| <a id="fr-075"></a>[FR-075](srs.md#fr-075) | M / v1.0; Initial specification | O: BREQ-006; P: —; BO: BO-005 | O: —; CR: —; P: BR-014, BR-015 | CR: —; P: INV-007, INV-030 | R: UC-019; refined context: —; P WFS: WF-12 / WF-04 |
| <a id="fr-076"></a>[FR-076](srs.md#fr-076) | M / v1.0; Initial specification | O: BREQ-006; P: —; BO: BO-005 | O: BR-014, BR-015; CR: —; P: — | CR: —; P: INV-007, INV-030 | R: UC-020; refined context: —; P WFS: WF-12 / WF-04 |
| <a id="fr-077"></a>[FR-077](srs.md#fr-077) | M / v1.0; Initial specification | O: BREQ-006; P: —; BO: BO-005 | O: BR-008, BR-009; CR: —; P: — | CR: —; P: INV-001, INV-002, INV-003, INV-004 | R: UC-020; refined context: UC-019, UC-020, UC-023; P WFS: WF-12 / WF-04 |
| <a id="fr-078"></a>[FR-078](srs.md#fr-078) | M / v1.0; CR-002 | O: BREQ-006; P: —; BO: BO-005 | O: BR-012, BR-013; CR: BR-012, BR-013, BR-027; P: — | CR: INV-005, INV-006; P: INV-003, INV-005, INV-006, INV-030 | R: UC-011; refined context: UC-019, UC-020, UC-023; P WFS: WF-06 / WF-08 |
| <a id="fr-079"></a>[FR-079](srs.md#fr-079) | M / v1.0; Initial specification | O: BREQ-006; P: —; BO: BO-005 | O: —; CR: —; P: BR-012, BR-013 | CR: —; P: INV-003, INV-005, INV-006, INV-007, INV-015, INV-024, INV-030 | R: UC-023; refined context: UC-019, UC-020, UC-023; P WFS: WF-14 |
| <a id="fr-080"></a>[FR-080](srs.md#fr-080) | M / v1.0; Initial specification | O: BREQ-006, BREQ-014; P: —; BO: BO-004, BO-005, BO-007 | O: BR-014, BR-015, BR-043; CR: —; P: — | CR: —; P: INV-007, INV-029 | R: UC-019, UC-020; refined context: UC-007, UC-019, UC-020, UC-023, UC-032; P WFS: WF-12 |
| <a id="fr-081"></a>[FR-081](srs.md#fr-081) | S / v1.1; Initial specification | O: BREQ-006; P: —; BO: BO-005 | O: —; CR: —; P: BR-008, BR-009 | CR: —; P: — | R: UC-020; refined context: —; P WFS: WF-12 |
| <a id="fr-082"></a>[FR-082](srs.md#fr-082) | M / v1.0; Initial specification | O: BREQ-012; P: —; BO: BO-004 | O: BR-041, BR-042; CR: —; P: — | CR: —; P: INV-028 | R: UC-016; refined context: —; P WFS: WF-10 |
| <a id="fr-083"></a>[FR-083](srs.md#fr-083) | M / v1.0; Initial specification | O: BREQ-012; P: —; BO: BO-004 | O: —; CR: —; P: BR-041, BR-042 | CR: —; P: — | R: UC-031; refined context: UC-031; P WFS: WF-10 |
| <a id="fr-084"></a>[FR-084](srs.md#fr-084) | M / v1.0; CR-007 | O: BREQ-012; P: —; BO: BO-004 | O: BR-041, BR-042; CR: BR-041, BR-042, BR-043, BR-044, BR-045; P: — | CR: INV-026, INV-027, INV-028, INV-029; P: INV-028 | R: UC-031; refined context: UC-031; P WFS: WF-10 |
| <a id="fr-085"></a>[FR-085](srs.md#fr-085) | M / v1.0; CR-007 | O: BREQ-012, BREQ-013; P: —; BO: BO-004 | O: BR-022, BR-023, BR-041, BR-042; CR: BR-041, BR-042, BR-043, BR-044, BR-045; P: — | CR: INV-026, INV-027, INV-028, INV-029; P: INV-026, INV-027, INV-028 | R: UC-016, UC-031; refined context: UC-016, UC-031; P WFS: WF-10 |
| <a id="fr-086"></a>[FR-086](srs.md#fr-086) | M / v1.0; Initial specification | O: BREQ-012, BREQ-013; P: —; BO: BO-004 | O: BR-045; CR: —; P: — | CR: —; P: — | R: UC-028; refined context: —; P WFS: WF-10 |
| <a id="fr-087"></a>[FR-087](srs.md#fr-087) | S / v1.1; Initial specification | O: BREQ-012; P: —; BO: BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-028; refined context: —; P WFS: WF-10 |
| <a id="fr-088"></a>[FR-088](srs.md#fr-088) | M / v1.0; Initial specification | O: BREQ-012, BREQ-014; P: —; BO: BO-004, BO-007 | O: BR-043; CR: —; P: — | CR: —; P: INV-029 | R: UC-032; refined context: UC-007, UC-020, UC-032; P WFS: WF-10 |
| <a id="fr-089"></a>[FR-089](srs.md#fr-089) | M / v1.0; Initial specification | O: BREQ-012, BREQ-015; P: —; BO: BO-003, BO-004 | O: —; CR: —; P: BR-023, BR-041 | CR: —; P: — | R: UC-031; refined context: UC-015, UC-031; P WFS: WF-10 |
| <a id="fr-090"></a>[FR-090](srs.md#fr-090) | S / v1.1; Initial specification | O: BREQ-016; P: —; BO: BO-006 | O: BR-031, BR-032, BR-033; CR: —; P: — | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| <a id="fr-091"></a>[FR-091](srs.md#fr-091) | S / v1.1; Initial specification | O: BREQ-016; P: —; BO: BO-006 | O: BR-031, BR-032, BR-033, BR-034, BR-035; CR: —; P: — | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| <a id="fr-092"></a>[FR-092](srs.md#fr-092) | S / v1.1; Initial specification | O: BREQ-016; P: —; BO: BO-006 | O: —; CR: —; P: BR-031, BR-032 | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| <a id="fr-093"></a>[FR-093](srs.md#fr-093) | S / v1.1; Initial specification | O: BREQ-018; P: —; BO: BO-004, BO-006 | O: —; CR: —; P: BR-003, BR-004 | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| <a id="fr-094"></a>[FR-094](srs.md#fr-094) | M / v1.0; Phase 05 supporting clause | O: BREQ-015, BREQ-018; P: —; BO: BO-003, BO-004, BO-006 | O: —; CR: —; P: BR-023 | CR: —; P: — | R: UC-015, UC-029; refined context: UC-015, UC-029, UC-031; P WFS: WF-20 |
| <a id="fr-095"></a>[FR-095](srs.md#fr-095) | S / v1.1; CR-008 | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: INV-022 | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| <a id="fr-096"></a>[FR-096](srs.md#fr-096) | S / v1.1; CR-008 | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: — | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| <a id="fr-097"></a>[FR-097](srs.md#fr-097) | S / v1.1; CR-008 | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: INV-021, INV-022 | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| <a id="fr-098"></a>[FR-098](srs.md#fr-098) | C / v1.2; Initial specification | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: —; P: BR-042, BR-045 | CR: —; P: — | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| <a id="fr-099"></a>[FR-099](srs.md#fr-099) | M / v1.0; Initial specification | O: BREQ-012; P: —; BO: BO-004 | O: —; CR: —; P: BR-043, BR-045 | CR: —; P: INV-029 | R: UC-032; refined context: —; P WFS: WF-10 / WF-21 |
| <a id="fr-100"></a>[FR-100](srs.md#fr-100) | C / v1.2; Initial specification | O: BREQ-020; P: —; BO: BO-006 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-014; refined context: UC-014; P WFS: WF-09 |

#### Functional design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| [FR-001](srs.md#fr-001) | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope); R SEC: SEC-002 | R: API-001; gap: — | auth_tokens, customers, sessions, users | UI-C-011 | BL-011; RDR-G09 |
| [FR-002](srs.md#fr-002) | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-004, API-005, API-006; gap: — | auth_tokens, customers, sessions, users | UI-C-010 | BL-012; RDR-G09 |
| [FR-003](srs.md#fr-003) | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-002, API-003; gap: — | auth_tokens, customers, sessions, users | UI-C-011, UI-X-001 | BL-011; RDR-G09 |
| [FR-004](srs.md#fr-004) | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-007, API-008; gap: — | auth_tokens, customers, sessions, users | UI-C-012 | BL-013; RDR-G09 |
| [FR-005](srs.md#fr-005) | R: Customers; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-013, API-014; gap: — | customers, users | UI-C-013 | BL-014; RDR-G09 |
| [FR-006](srs.md#fr-006) | R: Customers; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-015, API-016, API-017, API-018; gap: — | customer_addresses | UI-C-014 | BL-092; RDR-G09 |
| [FR-007](srs.md#fr-007) | R: —; P: SDD ; consult domain ownership, SDD Checkout / Identity; guest checkout and proof boundary; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-037; gap: — | carts, guest_order_grants, order_addresses, orders | UI-C-007, UI-C-011 | BL-042; RDR-G09 |
| [FR-008](srs.md#fr-008) | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-006, API-008, API-009; gap: — | sessions, users | UI-C-010, UI-C-013, UI-X-006 | BL-013; RDR-G09 |
| [FR-009](srs.md#fr-009) | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-027; gap: — | collections, product_media, products | UI-C-001, UI-C-020 | BL-031; RDR-G06, RDR-G20 |
| [FR-010](srs.md#fr-010) | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-019, API-022, API-023; gap: — | categories, products, variants | UI-C-002 | BL-032; RDR-G06, RDR-G20 |
| [FR-011](srs.md#fr-011) | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-024, API-025; gap: — | collections, product_collections, products | UI-C-003 | BL-032; RDR-G06, RDR-G20 |
| [FR-012](srs.md#fr-012) | R: Catalog; P: —; P ADR: ADR-021 | R: API-026; gap: — | attribute_values, products, stock_balances, variant_attribute_values, variants | UI-C-004 | BL-033; RDR-G06, RDR-G20 |
| [FR-013](srs.md#fr-013) | R: Catalog; P: —; P ADR: ADR-021 | R: API-019, API-023, API-025, API-026; gap: — | attribute_values, products, stock_balances, variant_attribute_values, variants | UI-C-002, UI-C-003, UI-C-004 | BL-034; RDR-G06, RDR-G20 |
| [FR-014](srs.md#fr-014) | R: Catalog; P: —; P ADR: ADR-021 | R: API-019, API-023, API-025, API-026; gap: — | attribute_values, products, stock_balances, variant_attribute_values, variants | UI-C-002, UI-C-003, UI-C-004 | BL-034; RDR-G06, RDR-G20 |
| [FR-015](srs.md#fr-015) | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-020, API-021; gap: — | product_media, products, size_guides, stock_balances, variants | UI-C-005 | BL-035, BL-036; RDR-G06, RDR-G20 |
| [FR-016](srs.md#fr-016) | R: —; P: SDD ; Customers / Cart (wishlist candidate); P ADR: ADR-003, ADR-010 | R: —; gap: EP-G14; D (enhancement only) | wishlist_items | UI-C-019 | BL-099; RDR-G23 |
| [FR-017](srs.md#fr-017) | R: Cart; P: —; P ADR: ADR-019 | R: API-031; gap: — | cart_items, carts, variants | UI-C-005, UI-C-006 | BL-037, BL-038; RDR-G04, RDR-G10 |
| [FR-018](srs.md#fr-018) | R: Cart; P: —; P ADR: ADR-019 | R: API-032, API-033; gap: — | cart_items, carts, variants | UI-C-006 | BL-037, BL-038; RDR-G04, RDR-G10 |
| [FR-019](srs.md#fr-019) | R: Cart; P: —; P ADR: ADR-019 | R: API-032, API-033, API-034; gap: — | cart_items, carts, variants | UI-C-006 | BL-037; RDR-G04, RDR-G10 |
| [FR-020](srs.md#fr-020) | R: Cart; P: —; P ADR: ADR-019 | R: API-030, API-031, API-032, API-033, API-034; gap: — | cart_items, carts, variants | UI-C-006 | BL-037, BL-038; RDR-G04, RDR-G10 |
| [FR-021](srs.md#fr-021) | R: Cart; P: —; P ADR: ADR-019 | R: API-004, API-030, API-035; gap: — | cart_items, cart_merges, carts, stock_balances, variants | UI-C-006, UI-C-010 | BL-037, BL-039; RDR-G04, RDR-G10 |
| [FR-022](srs.md#fr-022) | R: Cart; P: —; P ADR: ADR-019 | R: API-004, API-035; gap: — | cart_items, cart_merges, carts, stock_balances, variants | UI-C-006, UI-C-010 | BL-038, BL-039; RDR-G04, RDR-G10 |
| [FR-023](srs.md#fr-023) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036, API-037; gap: — | carts, order_addresses, orders | UI-C-007 | BL-042; RDR-G04, RDR-G10 |
| [FR-024](srs.md#fr-024) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036, API-037; gap: — | carts, order_addresses, orders | UI-C-007 | BL-040, BL-042; RDR-G04, RDR-G10 |
| [FR-025](srs.md#fr-025) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-029, API-036, API-037; gap: — | delivery_zone_areas, delivery_zones | UI-C-007 | BL-040; RDR-G04, RDR-G10 |
| [FR-026](srs.md#fr-026) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036; gap: — | coupon_usages, coupons, order_items | UI-C-007 | BL-095; RDR-G04, RDR-G10 |
| [FR-027](srs.md#fr-027) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036, API-037; gap: — | order_addresses, order_items, orders | UI-C-007 | BL-041; RDR-G04, RDR-G10 |
| [FR-028](srs.md#fr-028) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-037; gap: — | order_items, orders, reservations, stock_balances, stock_movements | UI-C-007 | BL-028, BL-043; RDR-G04, RDR-G10 |
| [FR-029](srs.md#fr-029) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-037; gap: — | order_addresses, order_items, orders | UI-C-007, UI-C-009 | BL-043, BL-052; RDR-G04, RDR-G10 |
| [FR-030](srs.md#fr-030) | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019; R SEC: SEC-007 | R: API-037; gap: — | idempotency_records, orders, reservations | UI-C-007, UI-C-009 | BL-044; RDR-G04, RDR-G10 |
| [FR-031](srs.md#fr-031) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-037; gap: — | orders, payment_attempts, payments | UI-C-007 | BL-045; RDR-G11, RDR-G12 |
| [FR-032](srs.md#fr-032) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-037, API-041; gap: EP-G09 | orders, payment_attempts, payments | UI-C-007, UI-C-008 | BL-046, BL-048; RDR-G11, RDR-G12 |
| [FR-033](srs.md#fr-033) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-037, API-041, API-042, API-079, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008 | BL-047, BL-049; RDR-G11, RDR-G12 |
| [FR-034](srs.md#fr-034) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019; R SEC: SEC-011 | R: API-041, API-042, API-080, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-047, BL-049; RDR-G11, RDR-G12 |
| [FR-035](srs.md#fr-035) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-041, API-080, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-049, BL-080; RDR-G11, RDR-G12 |
| [FR-036](srs.md#fr-036) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-041; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-049, BL-050; RDR-G11, RDR-G12 |
| [FR-037](srs.md#fr-037) | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-041, API-042, API-080, API-083, API-084, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-050; RDR-G11, RDR-G12 |
| [FR-038](srs.md#fr-038) | R: Finance; P: —; P ADR: ADR-007, ADR-009, ADR-019 | R: API-079, API-080, API-081, API-082, API-083, API-084, API-122; gap: EP-G02 | financial_transactions, reconciliation_cases, settlement_allocations, settlements | UI-A-015, UI-X-005 | BL-062; RDR-G13, RDR-G15 |
| [FR-039](srs.md#fr-039) | R: Finance; P: —; P ADR: ADR-007, ADR-009, ADR-019 | R: API-040, API-074, API-085, API-086, API-087; gap: EP-G13 | financial_transactions, order_items, refund_obligations, refunds | UI-A-014, UI-X-005 | BL-071, BL-072, BL-073; RDR-G13, RDR-G15 |
| [FR-040](srs.md#fr-040) | R: Orders; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope); R SEC: SEC-004 | R: API-038, API-039; gap: — | order_addresses, order_items, orders | UI-C-015, UI-C-016 | BL-053; RDR-G09, RDR-G13 |
| [FR-041](srs.md#fr-041) | R: Orders; P: —; P ADR: ADR-011, ADR-012; AUT ; SEC (applicable scope) | R: API-043, API-044, API-045; gap: EP-G09 | auth_tokens, guest_order_grants, orders | UI-C-017 | BL-054; RDR-G09, RDR-G13 |
| [FR-042](srs.md#fr-042) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-069, API-070; gap: — | order_status_history, orders | UI-A-010 | BL-055; RDR-G09, RDR-G13 |
| [FR-043](srs.md#fr-043) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-071; gap: — | background_jobs, order_status_history, orders, payments, reservations | UI-A-011 | BL-045, BL-051; RDR-G09, RDR-G13 |
| [FR-044](srs.md#fr-044) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-042, API-080, API-084, API-121; gap: EP-G20 | background_jobs, order_status_history, orders, payments, reservations | UI-A-011, UI-A-013, UI-C-008, UI-X-005 | BL-047, BL-049, BL-050; RDR-G09, RDR-G13 |
| [FR-045](srs.md#fr-045) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-072, API-073, API-075, API-077; gap: EP-G11 | order_status_history, orders, refund_obligations, reservations, shipments, stock_balances | UI-A-011 | BL-056, BL-057, BL-059, BL-061; RDR-G09, RDR-G13 |
| [FR-046](srs.md#fr-046) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-040, API-074, API-075; gap: EP-G09 | order_status_history, orders, refund_obligations, reservations, shipments, stock_balances | UI-A-011, UI-C-016 | BL-056; RDR-G09, RDR-G13 |
| [FR-047](srs.md#fr-047) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-038, API-039, API-045; gap: EP-G10 | order_addresses, order_items, orders, payments | UI-A-011, UI-C-009 | BL-052; RDR-G09, RDR-G13 |
| [FR-048](srs.md#fr-048) | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-070; gap: — | order_status_history | UI-A-011 | BL-056, BL-057, BL-059, BL-061; RDR-G09, RDR-G13 |
| [FR-049](srs.md#fr-049) | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-029, API-103, API-104; gap: EP-G06 | business_settings, delivery_zone_areas, delivery_zones | UI-A-012, UI-A-025 | BL-040, BL-076; RDR-G13, RDR-G16 |
| [FR-050](srs.md#fr-050) | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-076; gap: — | shipment_addresses, shipment_items, shipments | UI-A-012 | BL-058; RDR-G13, RDR-G16 |
| [FR-051](srs.md#fr-051) | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-076; gap: — | shipment_addresses, shipment_items, shipments | UI-A-012 | BL-058; RDR-G13, RDR-G16 |
| [FR-052](srs.md#fr-052) | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-078, API-122; gap: — | integration_inbox, shipments, tracking_events | UI-A-012 | BL-060; RDR-G13, RDR-G16 |
| [FR-053](srs.md#fr-053) | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-039, API-045; gap: EP-G10 | integration_inbox, shipments, tracking_events | UI-A-012, UI-C-016 | BL-054, BL-060; RDR-G13, RDR-G16 |
| [FR-054](srs.md#fr-054) | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-078, API-122; gap: EP-G11 | integration_inbox, shipments, tracking_events | UI-A-012, UI-X-005 | BL-060, BL-061; RDR-G13, RDR-G16 |
| [FR-055](srs.md#fr-055) | R: Notifications; P: —; P ADR: ADR-017, ADR-018, ADR-019 | N/A public route; GAP EP-G17 internal durable notification contract | background_jobs, notifications, outbox_events | UI-C-009 | BL-063; RDR-G12 |
| [FR-056](srs.md#fr-056) | R: After-sales; P: —; P ADR: ADR-012, ADR-020 | R: API-046; gap: EP-G09 | order_items, return_evidence, return_items, return_requests | UI-C-016, UI-C-018 | BL-064; RDR-G14, RDR-G15 |
| [FR-057](srs.md#fr-057) | R: After-sales; P: —; P ADR: ADR-012, ADR-020 | R: API-046, API-090; gap: EP-G12 | order_items, return_evidence, return_items, return_requests | UI-C-018 | BL-064; RDR-G14, RDR-G15 |
| [FR-058](srs.md#fr-058) | R: After-sales, Media; P: —; P ADR: ADR-012, ADR-020 | R: API-046; gap: EP-G03 | order_items, return_evidence, return_items, return_requests | UI-C-018 | BL-064, BL-065; RDR-G14, RDR-G15 |
| [FR-059](srs.md#fr-059) | R: After-sales; P: —; P ADR: ADR-012, ADR-020 | R: API-088, API-089, API-090, API-091; gap: — | order_items, return_evidence, return_items, return_requests | UI-A-016 | BL-066; RDR-G14, RDR-G15 |
| [FR-060](srs.md#fr-060) | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-092, API-093; gap: EP-G12 | inventory_dispositions, return_inspections, return_items, stock_balances, stock_movements | UI-A-016 | BL-067; RDR-G14, RDR-G15 |
| [FR-061](srs.md#fr-061) | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-093; gap: — | inventory_dispositions, return_inspections, return_items, stock_balances, stock_movements | UI-A-016 | BL-068; RDR-G14, RDR-G15 |
| [FR-062](srs.md#fr-062) | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-094, API-095; gap: EP-G12 | exchanges, reservations, return_items, shipments, variants | UI-A-016 | BL-069, BL-070; RDR-G14, RDR-G15 |
| [FR-063](srs.md#fr-063) | R: After-sales, Finance; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-085, API-086, API-087; gap: EP-G13 | financial_transactions, refund_obligations, refunds, return_items | UI-A-014, UI-A-016, UI-X-005 | BL-071, BL-072, BL-073; RDR-G14, RDR-G15 |
| [FR-064](srs.md#fr-064) | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-047, API-088, API-089; gap: EP-G12 | notifications, outbox_events, return_requests | UI-A-016, UI-C-016, UI-C-018 | BL-063, BL-066, BL-070; RDR-G14, RDR-G15 |
| [FR-065](srs.md#fr-065) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-048, API-049, API-050, API-051; gap: — | products | UI-A-003, UI-A-004 | BL-020; RDR-G06, RDR-G07, RDR-G17 |
| [FR-066](srs.md#fr-066) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-058, API-059, API-060; gap: — | categories | UI-A-005 | BL-018; RDR-G06, RDR-G07, RDR-G17 |
| [FR-067](srs.md#fr-067) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-061, API-062, API-063; gap: — | collections, product_collections | UI-A-006 | BL-019; RDR-G06, RDR-G07, RDR-G17 |
| [FR-068](srs.md#fr-068) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-055, API-056, API-057; gap: EP-G05 | attribute_values, attributes, variant_attribute_values, variants | UI-A-007 | BL-021; RDR-G06, RDR-G07, RDR-G17 |
| [FR-069](srs.md#fr-069) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-055, API-056, API-057; gap: — | attribute_values, attributes, variant_attribute_values, variants | UI-A-007 | BL-021; RDR-G06, RDR-G07, RDR-G17 |
| [FR-070](srs.md#fr-070) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-050, API-051, API-055, API-056, API-057; gap: EP-G05 | variants | UI-A-004, UI-A-007 | BL-023; RDR-G06, RDR-G07, RDR-G17 |
| [FR-071](srs.md#fr-071) | R: Catalog, Media; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-050, API-051, API-068; gap: EP-G04 | media_assets, product_media, size_guides | UI-A-004 | BL-022, BL-023; RDR-G06, RDR-G07, RDR-G17 |
| [FR-072](srs.md#fr-072) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-052; gap: — | order_items, product_media, products, variants | UI-A-004 | BL-024; RDR-G06, RDR-G07, RDR-G17 |
| [FR-073](srs.md#fr-073) | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-053, API-054; gap: — | order_items, product_media, products, variants | UI-A-003, UI-A-004 | BL-024; RDR-G06, RDR-G07, RDR-G17 |
| [FR-074](srs.md#fr-074) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-021, API-064; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-025, BL-026, BL-028; RDR-G04, RDR-G05 |
| [FR-075](srs.md#fr-075) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-066; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-025; RDR-G04, RDR-G05 |
| [FR-076](srs.md#fr-076) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-067; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-027; RDR-G04, RDR-G05 |
| [FR-077](srs.md#fr-077) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-037, API-067; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-027, BL-028; RDR-G04, RDR-G05 |
| [FR-078](srs.md#fr-078) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-040, API-074, API-075; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-029, BL-050, BL-051; RDR-G04, RDR-G05 |
| [FR-079](srs.md#fr-079) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-077, API-095; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-029, BL-059; RDR-G04, RDR-G05 |
| [FR-080](srs.md#fr-080) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-065, API-066, API-067; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-009 | BL-025, BL-026, BL-027, BL-029, BL-068; RDR-G04, RDR-G05 |
| [FR-081](srs.md#fr-081) | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-064, API-118; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-009 | BL-093; RDR-G04, RDR-G05 |
| [FR-082](srs.md#fr-082) | R: Identity; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT ; SEC (applicable scope); R SEC: SEC-003 | R: API-005, API-006, API-010, API-011, API-012; gap: EP-G08 | mfa_credentials, mfa_recovery_codes, sessions, staff_profiles, users | UI-A-001, UI-X-002 | BL-015; RDR-G07, RDR-G08, RDR-G09 |
| [FR-083](srs.md#fr-083) | R: Governance; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT ; SEC (applicable scope) | R: API-098, API-099, API-100; gap: — | audit_logs, permissions, privileged_approvals, role_permissions, roles, sessions, staff_profiles, user_roles, users | UI-A-023 | BL-017; RDR-G07, RDR-G08, RDR-G09 |
| [FR-084](srs.md#fr-084) | R: Access Control, Governance; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT ; SEC (applicable scope) | R: API-101, API-102, API-106, API-107; gap: EP-G07 | audit_logs, permissions, privileged_approvals, role_permissions, roles, sessions, staff_profiles, user_roles, users | UI-A-023, UI-A-024, UI-X-004 | BL-017; RDR-G07, RDR-G08, RDR-G09 |
| [FR-085](srs.md#fr-085) | R: Access Control, Governance; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT ; SEC (applicable scope) | R: API-005, API-006, API-010, API-011, API-012, API-101, API-102, API-106, API-107; gap: EP-G07, EP-G08 | audit_logs, permissions, privileged_approvals, role_permissions, roles, sessions, staff_profiles, user_roles, users | UI-A-001, UI-A-002, UI-A-023, UI-A-024, UI-X-002, UI-X-003, UI-X-004, UI-X-006 | BL-016, BL-074; RDR-G07, RDR-G08, RDR-G09 |
| [FR-086](srs.md#fr-086) | R: Customers, Governance; P: —; P ADR: ADR-012; AUT ; SEC (applicable scope) | R: API-096, API-097; gap: — | customers, orders, users | UI-A-017, UI-A-018 | BL-075; RDR-G07, RDR-G18 |
| [FR-087](srs.md#fr-087) | R: Customers, Governance; P: —; P ADR: ADR-012; AUT ; SEC (applicable scope) | R: —; gap: EP-G15; D (enhancement only) | customer_notes | UI-A-018 | BL-094; RDR-G07, RDR-G18 |
| [FR-088](srs.md#fr-088) | R: Governance; P: —; P ADR: ADR-012; AUT ; SEC (applicable scope); R SEC: SEC-016 | R: API-105; gap: — | audit_logs | UI-A-026 | BL-078; RDR-G07, RDR-G18 |
| [FR-089](srs.md#fr-089) | R: Governance; P: —; P ADR: ADR-012; AUT ; SEC (applicable scope) | R: API-103, API-104; gap: — | business_settings | UI-A-025 | BL-076; RDR-G07, RDR-G18 |
| [FR-090](srs.md#fr-090) | R: Promotions; P: —; P ADR: ADR-007, ADR-012 | R: API-108, API-109, API-110; gap: — | coupon_usages, coupons | UI-A-019 | BL-095; RDR-G23 |
| [FR-091](srs.md#fr-091) | R: Promotions; P: —; P ADR: ADR-007, ADR-012 | R: API-108, API-109, API-110; gap: — | coupon_usages, coupons | UI-A-019 | BL-095; RDR-G23 |
| [FR-092](srs.md#fr-092) | R: Promotions; P: —; P ADR: ADR-007, ADR-012 | R: API-111, API-112, API-113; gap: — | campaigns, collections | UI-A-006, UI-A-020 | BL-096; RDR-G23 |
| [FR-093](srs.md#fr-093) | R: Content; P: —; P ADR: ADR-007, ADR-012 | R: API-114, API-115, API-116; gap: EP-G19 | banners, products | UI-A-021 | BL-097; RDR-G23 |
| [FR-094](srs.md#fr-094) | R: Content; P: —; P ADR: ADR-007, ADR-012; mandatory policy management independent of optional CMS; R SEC: SEC-008 | R: API-028; gap: EP-G01 | content_pages | UI-A-021, UI-C-001, UI-C-020, UI-C-021, UI-C-022 | BL-077; RDR-G16 |
| [FR-095](srs.md#fr-095) | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-117, API-118; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-002, UI-A-022 | BL-098; RDR-G15, RDR-G23 |
| [FR-096](srs.md#fr-096) | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-117, API-118, API-119; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-002, UI-A-022 | BL-098; RDR-G15, RDR-G23 |
| [FR-097](srs.md#fr-097) | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-117, API-119; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-002, UI-A-022 | BL-098; RDR-G15, RDR-G23 |
| [FR-098](srs.md#fr-098) | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-120; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-022 | BL-100; RDR-G15, RDR-G23 |
| [FR-099](srs.md#fr-099) | R: Governance; P: —; P ADR: ADR-012; AUT ; SEC (applicable scope) | R: API-105; gap: — | audit_logs | UI-A-026 | BL-078; RDR-G07, RDR-G18 |
| [FR-100](srs.md#fr-100) | R: —; P: SDD ; Catalog / customer review moderation (candidate); P ADR: ADR-012 | R: —; gap: EP-G16; D (enhancement only) | order_items, product_reviews | UI-C-005 | BL-101; RDR-G23 |

#### Functional verification associations

Scenario references identify planned acceptance relationships, including AC-003 final-unit concurrency. Absence of an
anchor does not waive testing. P intents supplement the entire effective SRS clause and linked item acceptance,
including negative/boundary tests. NE is the initial evidence state.

| Requirement | Scenario references (planned association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| [FR-001](srs.md#fr-001) | — | Unique email; duplicate/invalid registration rejected; account remains unverified until proof. | NE; test/run ID pending |
| [FR-002](srs.md#fr-002) | — | Valid login/logout and wrong credential; rotate/revoke session; verify audience and rate limits. | NE; test/run ID pending |
| [FR-003](srs.md#fr-003) | — | Valid, expired, replayed and wrong-account email proof; no unverified activation. | NE; test/run ID pending |
| [FR-004](srs.md#fr-004) | — | Generic recovery response; single-use expiring token; reset revokes applicable sessions. | NE; test/run ID pending |
| [FR-005](srs.md#fr-005) | — | Read/edit own profile; reject foreign account and disallowed fields. | NE; test/run ID pending |
| [FR-006](srs.md#fr-006) | — | Add/update/delete own saved addresses; foreign address denied; checkout works without saved address feature. | NE; D until enabled |
| [FR-007](srs.md#fr-007) | AC-005, UX-TC-003 | Guest order with required contact and terms; no account forced; post-placement access requires order-specific proof. | NE; test/run ID pending |
| [FR-008](srs.md#fr-008) | — | Change password with current credential; old sessions invalidated; reject invalid or stale authorization. | NE; test/run ID pending |
| [FR-009](srs.md#fr-009) | — | Public homepage navigation, featured published content and fallback when optional CMS disabled. | NE; test/run ID pending |
| [FR-010](srs.md#fr-010) | — | Category listing exposes only published eligible products; unknown category/empty state. | NE; test/run ID pending |
| [FR-011](srs.md#fr-011) | — | Collection membership including multi-collection product; unpublished products hidden. | NE; test/run ID pending |
| [FR-012](srs.md#fr-012) | UX-TC-001 | Name/keyword search, empty results, pagination and no draft exposure. | NE; test/run ID pending |
| [FR-013](srs.md#fr-013) | UX-TC-001 | Combined size/color/availability applies to same eligible SKU; price and category boundaries. | NE; test/run ID pending |
| [FR-014](srs.md#fr-014) | UX-TC-001 | Ascending/descending price and newest arrival; stable pagination and tie handling subject to API decision. | NE; test/run ID pending |
| [FR-015](srs.md#fr-015) | AC-002, UX-TC-002 | Published details and variant stock; zero-stock product visible but purchase disabled; no draft direct URL. | NE; test/run ID pending |
| [FR-016](srs.md#fr-016) | — | Authenticated own wishlist add/remove; duplicate harmless and feature disabled at v1.0. | NE; D until enabled |
| [FR-017](srs.md#fr-017) | AC-002 | Add eligible variant and quantity; reject invalid/unavailable SKU; no inventory reservation. | NE; test/run ID pending |
| [FR-018](srs.md#fr-018) | — | Update quantity within stock; zero/invalid/excess handling per API; no inventory reservation. | NE; test/run ID pending |
| [FR-019](srs.md#fr-019) | — | Remove item and clear cart; ownership and replay; no stock effect. | NE; test/run ID pending |
| [FR-020](srs.md#fr-020) | AC-004 | Recompute merchandise subtotal from current server prices; no stale or client-authoritative total. | NE; test/run ID pending |
| [FR-021](srs.md#fr-021) | SA-TC-014 | Reload/persist carts; atomic idempotent login merge; forced failure preserves both originals. | NE; test/run ID pending |
| [FR-022](srs.md#fr-022) | AC-002, AC-004, SA-TC-014 | Sum same SKU, cap at stock, remove unpublished/unavailable, apply current prices and notify; revalidate checkout separately; no reserve. | NE; test/run ID pending |
| [FR-023](srs.md#fr-023) | AC-005, UX-TC-003 | Guest/account checkout valid paths; unauthenticated guest cannot read unrelated order; no optional address dependency. | NE; test/run ID pending |
| [FR-024](srs.md#fr-024) | AC-005 | Required fields including email/mobile/terms; invalid district/area/contact rejected; optional instructions preserved. | NE; test/run ID pending |
| [FR-025](srs.md#fr-025) | AC-006, UX-TC-004 | Serviceable zone charge from configured area; Dhaka/outside default; reject unsupported area; calendar/zone decisions open. | NE; test/run ID pending |
| [FR-026](srs.md#fr-026) | AC-027, AC-028, SA-TC-012 | Enabled coupon eligibility and exact minor-unit half-up/largest-remainder allocation with stable tie; disabled no application. | NE; D until enabled |
| [FR-027](srs.md#fr-027) | AC-004, AC-006, AC-028, UX-TC-004 | Itemized authoritative payable and snapshot reconciliation; price change requires reconfirmation; promotions disabled still works. | NE; test/run ID pending |
| [FR-028](srs.md#fr-028) | AC-003, AC-004, AC-007, SA-TC-001 | Real PostgreSQL final-stock race and all-lines rollback; exactly one winner at stock one; no negative stock. | NE; test/run ID pending |
| [FR-029](srs.md#fr-029) | AC-017 | Unique order number, immutable names/SKU/attributes/prices/discounts/address and cost after edits. | NE; test/run ID pending |
| [FR-030](srs.md#fr-030) | AC-007, SA-TC-002, SA-TC-003 | Same submission/key/payload yields one order and reservation; changed payload conflict; retry after uncertain response. | NE; test/run ID pending |
| [FR-031](srs.md#fr-031) | AC-008, UX-TC-003 | Valid simulated COD placement and confirmation; payment unpaid until verified collection; no live transaction. | NE; test/run ID pending |
| [FR-032](srs.md#fr-032) | AC-009 | Mock/sandbox online attempt, independent verification and unknown recovery; live mode disabled. | NE; test/run ID pending |
| [FR-033](srs.md#fr-033) | AC-010, SA-TC-005 | Distinct attempt and order/amount/currency refs; genuine late/excess payment retained separately from duplicate. | NE; test/run ID pending |
| [FR-034](srs.md#fr-034) | AC-009, AC-011, SA-TC-004, UX-TC-005 | Verify provider identity, order, amount/currency; forged redirect and mismatch cannot confirm. | NE; test/run ID pending |
| [FR-035](srs.md#fr-035) | AC-010, SA-TC-005 | Duplicate event one transaction; distinct genuine excess recorded and escalated; concurrent replay safe. | NE; test/run ID pending |
| [FR-036](srs.md#fr-036) | UX-TC-005 | Definitive failed retry within remaining original 15 min only; unknown/expired blocked pending reconciliation/recovery. | NE; test/run ID pending |
| [FR-037](srs.md#fr-037) | AC-012, AC-013, SA-TC-004, SA-TC-006, UX-TC-005 | 15 min initiation cutoff, 5 min reconciliation, 60 min escalation; timeout alone no release; definitive eligible release once. | NE; test/run ID pending |
| [FR-038](srs.md#fr-038) | — | Authorized verified COD collection and courier settlement independently reconciled; duplicate/mismatch and unresolved scope gates. | NE; test/run ID pending |
| [FR-039](srs.md#fr-039) | AC-013, AC-020, AC-025, AC-026, SA-TC-005, SA-TC-012, SA-TC-013, UX-TC-012 | Full/partial refund original net units, pending cap and shipping policy; concurrent cap, unknown retry no duplicate; residual rule open. | NE; test/run ID pending |
| [FR-040](srs.md#fr-040) | AC-018 | Authenticated own order list/detail and immutable history; foreign order and sensitive projection denied. | NE; test/run ID pending |
| [FR-041](srs.md#fr-041) | AC-019, UX-TC-006 | Verified guest order-specific proof; guessed order/email, expired/replayed token and foreign resource denied. | NE; test/run ID pending |
| [FR-042](srs.md#fr-042) | — | Authorized order list, search and filter with scoped projection; reject unauthorized access; no optional analytics substitution. | NE; test/run ID pending |
| [FR-043](srs.md#fr-043) | AC-008, SA-TC-007, UX-TC-010 | COD confirmed only after verification; payment unpaid; pending 24 h expiry vs confirmation race. | NE; test/run ID pending |
| [FR-044](srs.md#fr-044) | AC-009, AC-011, AC-013, SA-TC-005 | Verified late success preserve allocation or recover only if eligible and stock; terminal cancelled never reopen; refund obligation otherwise. | NE; test/run ID pending |
| [FR-045](srs.md#fr-045) | AC-015, AC-016, SA-TC-008, SA-TC-009, UX-TC-010 | Allowed state transitions and immutable history; reject Pending to Delivered and cross-domain inferred state. | NE; test/run ID pending |
| [FR-046](srs.md#fr-046) | AC-014, SA-TC-008, SA-TC-009 | Pre-pack eligible cancellation; manager-only packed exception, resolved booking and safe payment, no handover; cancel/dispatch race. | NE; test/run ID pending |
| [FR-047](srs.md#fr-047) | — | Generate receipt with immutable purchased items and itemized financial summary; authorized retrieval and no tax-invoice compliance claim. | NE; test/run ID pending |
| [FR-048](srs.md#fr-048) | — | Preserve timestamp, actor and reason for order status changes; reject history tampering and verify rollback with transition. | NE; test/run ID pending |
| [FR-049](srs.md#fr-049) | AC-006 | Authorized delivery area and charge edit; invalid area/rate rejected; quoted snapshot unchanged. | NE; test/run ID pending |
| [FR-050](srs.md#fr-050) | AC-033, UX-TC-010 | Packed eligible shipment booking; unknown response lookup; no second active original outbound; no stock consumption at booking. | NE; test/run ID pending |
| [FR-051](srs.md#fr-051) | AC-033 | Record courier/consignment/tracking identity and preserve history; duplicate refs and malformed evidence rejected. | NE; test/run ID pending |
| [FR-052](srs.md#fr-052) | AC-032, SA-TC-011 | Verified authorized/manual status event; stale event cannot regress delivery; event replay safe. | NE; test/run ID pending |
| [FR-053](srs.md#fr-053) | UX-TC-006 | Own/verified guest tracking; no leaked third-party/private metadata; unknown state accurately shown. | NE; test/run ID pending |
| [FR-054](srs.md#fr-054) | AC-032, SA-TC-011 | Failed delivery, reattempt or RTO receipt evidence and inspection; no repeated consumption or false delivered state. | NE; test/run ID pending |
| [FR-055](srs.md#fr-055) | SA-TC-017 | Significant order/shipment event creates durable notification; dedupe, failure retry; committed order not rolled back. | NE; test/run ID pending |
| [FR-056](srs.md#fr-056) | AC-021, UX-TC-007 | Eligible owned delivered item request; reject unrelated order/item and ineligible quantity. | NE; test/run ID pending |
| [FR-057](srs.md#fr-057) | AC-021, AC-022, UX-TC-007 | Seven elapsed-day boundary, overlapping active requests and released rejection/cancellation; exception routed to authorized review. | NE; test/run ID pending |
| [FR-058](srs.md#fr-058) | — | Reason, quantity and private supporting evidence; type/size/ownership validation and authorized retrieval. | NE; test/run ID pending |
| [FR-059](srs.md#fr-059) | UX-TC-011 | Scoped approve/reject with reason and valid state; no early replacement allocation or unapproved reviewer authority. | NE; test/run ID pending |
| [FR-060](srs.md#fr-060) | AC-023, SA-TC-016 | Record physical receipt and inspection; rejected reason, disputes handled by authorized review; allocate only after success. | NE; test/run ID pending |
| [FR-061](srs.md#fr-061) | AC-023, SA-TC-016 | Only inspected sellable restock increases availability; non-sellable/uninspected excluded; replay and refund independence. | NE; test/run ID pending |
| [FR-062](srs.md#fr-062) | AC-024, UX-TC-007 | Same-product equal-value replacement reserve after successful inspection; retain until handover/cancel; unavailable alternative/refund. | NE; test/run ID pending |
| [FR-063](srs.md#fr-063) | AC-025, AC-026, SA-TC-012, SA-TC-013, UX-TC-012 | Refund obligation ties original order/items/transaction; failed/unknown obligation retained; controlled retry and cap. | NE; test/run ID pending |
| [FR-064](srs.md#fr-064) | SA-TC-017 | Authorized customer progress and significant decisions notification; no internal evidence leakage. | NE; test/run ID pending |
| [FR-065](srs.md#fr-065) | AC-001, UX-TC-008 | Create/edit valid product under approved grant; invalid fields and unauthorized writes rejected. | NE; test/run ID pending |
| [FR-066](srs.md#fr-066) | — | Hierarchical category parent integrity and cycle protection; candidate write grant remains denied until approved. | NE; test/run ID pending |
| [FR-067](srs.md#fr-067) | — | Multi-collection membership and removal; category independent; candidate grant gate. | NE; test/run ID pending |
| [FR-068](srs.md#fr-068) | — | Size/color and supported attributes with unique eligible variant combination; invalid attributes rejected. | NE; test/run ID pending |
| [FR-069](srs.md#fr-069) | AC-001 | Unique SKU and valid product relation; duplicate rejected; stable SKU references. | NE; test/run ID pending |
| [FR-070](srs.md#fr-070) | — | Positive valid price and variant price behavior; server authority and existing purchase snapshot preserved. | NE; test/run ID pending |
| [FR-071](srs.md#fr-071) | — | Authorized product-only media upload/reorder/remove and size guide; invalid file and private-evidence cross-scope denied. | NE; test/run ID pending |
| [FR-072](srs.md#fr-072) | AC-001, UX-TC-008 | Incomplete draft cannot publish; complete zero-stock may publish but not purchased; cache/public projection correct. | NE; test/run ID pending |
| [FR-073](srs.md#fr-073) | AC-017 | Unpublish/archive without deleting historical purchase snapshots; no public exposure; scoped action gate. | NE; test/run ID pending |
| [FR-074](srs.md#fr-074) | UX-TC-009 | On-hand/reserved/available invariant per SKU; excluded inspection/damaged stock; public projection separate. | NE; test/run ID pending |
| [FR-075](srs.md#fr-075) | SA-TC-010, UX-TC-009 | Identified receiving operation and weighted cost movement; duplicate receipt/rollback/concurrent update safe. | NE; test/run ID pending |
| [FR-076](srs.md#fr-076) | AC-029 | Adjustment quantity/reason and audit; reject below active allocation; atomic movement. | NE; test/run ID pending |
| [FR-077](srs.md#fr-077) | AC-003, SA-TC-001 | Real PG concurrent reserve/adjust tests; stock never negative; exactly one success on last unit. | NE; test/run ID pending |
| [FR-078](srs.md#fr-078) | AC-012, AC-013, AC-014, SA-TC-006, SA-TC-007 | Release reserved only once after eligible cancellation/reconciled expiry; pending COD 24h, confirmed retained; unknown holds. | NE; test/run ID pending |
| [FR-079](srs.md#fr-079) | AC-015, SA-TC-008, UX-TC-010 | Physical handover decreases both on-hand and reserved once; booking/replay does not consume. | NE; test/run ID pending |
| [FR-080](srs.md#fr-080) | AC-029, SA-TC-010 | Every committed balance change has auditable movement; rollback and restricted history fields. | NE; test/run ID pending |
| [FR-081](srs.md#fr-081) | — | Configurable low-stock threshold boundaries; optional alert/report remains disabled in v1.0. | NE; D until enabled |
| [FR-082](srs.md#fr-082) | — | Staff-only authentication, required MFA, separate session audience, deactivation/revoke and secure recovery gate. | NE; test/run ID pending |
| [FR-083](srs.md#fr-083) | AC-034 | Authorized staff lifecycle; subsequent protected operation denied after deactivation; no self escalation. | NE; test/run ID pending |
| [FR-084](srs.md#fr-084) | SA-TC-015, SA-TC-018, UX-TC-013 | Predefined roles and scoped grant/revoke; separate owner-authorized approval, no self-benefit, stale/replayed approval denied. | NE; test/run ID pending |
| [FR-085](srs.md#fr-085) | AC-018, AC-019, AC-020, AC-034, SA-TC-009, SA-TC-015, SA-TC-018, UX-TC-013 | Every protected command checks current account/session/grant/ownership/state; MFA and audit; wrong audience, foreign resource and candidate grant denied. | NE; test/run ID pending |
| [FR-086](srs.md#fr-086) | — | Scoped legitimate customer search/view; approved projection only; unresolved candidate access denied. | NE; test/run ID pending |
| [FR-087](srs.md#fr-087) | — | Scoped support note creation, protected visibility and disabled-feature denial; no public note access. | NE; D until enabled |
| [FR-088](srs.md#fr-088) | AC-029 | Audit critical admin/finance changes with actor/resource/time; no ordinary modification/deletion; restricted read. | NE; test/run ID pending |
| [FR-089](srs.md#fr-089) | — | Supported business vs security settings separation, validated values and audit; no admin implied business grant. | NE; test/run ID pending |
| [FR-090](srs.md#fr-090) | — | Authorized coupon lifecycle and disabled feature; invalid dates/rates/limits rejected. | NE; D until enabled |
| [FR-091](srs.md#fr-091) | AC-027, AC-028 | One coupon per order, dates/eligibility/usage limits and concurrent cap; invalid coupon rejected; exact discount. | NE; D until enabled |
| [FR-092](srs.md#fr-092) | — | Authorized campaigns/featured collections if enabled; schedule/public projection and optional management disabled otherwise. | NE; D until enabled |
| [FR-093](srs.md#fr-093) | — | Authorized homepage banner and featured product management when enabled; published content safe; mandatory policies independent. | NE; D until enabled |
| [FR-094](srs.md#fr-094) | — | Public required policies and authorized mandatory policy management independently of optional CMS; version and publish gate. | NE; test/run ID pending |
| [FR-095](srs.md#fr-095) | — | Sales/order/inventory summaries, placed/confirmed/delivered event timestamps, gross merchandise sales on verified delivery, active-SKU thresholds; underlying facts retained. | NE; D until enabled |
| [FR-096](srs.md#fr-096) | — | Filter date range and business status using Asia/Dhaka start-inclusive/end-exclusive event boundaries; verify matching facts. | NE; D until enabled |
| [FR-097](srs.md#fr-097) | — | Revenue/COGS/returns/collection/settlement distinction; purchase-time cost and sellable-return-only reversal; Asia/Dhaka boundaries. | NE; D until enabled |
| [FR-098](srs.md#fr-098) | — | Authorized scoped CSV export only if enabled; allowed fields, date bounds and no private leak; candidate grant denied. | NE; D until enabled |
| [FR-099](srs.md#fr-099) | — | Authorized audit history and permitted filters/projection; security, financial and operational audit scopes separated. | NE; test/run ID pending |
| [FR-100](srs.md#fr-100) | — | Verified-purchase review submission and distinct moderation when enabled; nonbuyer/foreign review denied; no implicit grant. | NE; D until enabled |

### 2.2 Non-functional requirements

#### Non-functional upstream and analysis

| Requirement | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| <a id="nfr-001"></a>[NFR-001](srs.md#nfr-001) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-002"></a>[NFR-002](srs.md#nfr-002) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-003"></a>[NFR-003](srs.md#nfr-003) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-004"></a>[NFR-004](srs.md#nfr-004) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-005"></a>[NFR-005](srs.md#nfr-005) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-006"></a>[NFR-006](srs.md#nfr-006) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-007"></a>[NFR-007](srs.md#nfr-007) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-008"></a>[NFR-008](srs.md#nfr-008) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: INV-026, INV-027, INV-028 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-009"></a>[NFR-009](srs.md#nfr-009) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-010"></a>[NFR-010](srs.md#nfr-010) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-011"></a>[NFR-011](srs.md#nfr-011) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-012"></a>[NFR-012](srs.md#nfr-012) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-013"></a>[NFR-013](srs.md#nfr-013) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-014"></a>[NFR-014](srs.md#nfr-014) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-015"></a>[NFR-015](srs.md#nfr-015) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-016"></a>[NFR-016](srs.md#nfr-016) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-017"></a>[NFR-017](srs.md#nfr-017) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-004, BREQ-006, BREQ-009; BO: BO-001, BO-004, BO-005, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-030 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-018"></a>[NFR-018](srs.md#nfr-018) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-004, BREQ-006, BREQ-009; BO: BO-001, BO-004, BO-005, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-018, INV-030 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-019"></a>[NFR-019](srs.md#nfr-019) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-005, BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-020"></a>[NFR-020](srs.md#nfr-020) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-005, BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-021"></a>[NFR-021](srs.md#nfr-021) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-016 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-022"></a>[NFR-022](srs.md#nfr-022) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-004; BO: BO-001 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-023"></a>[NFR-023](srs.md#nfr-023) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-024"></a>[NFR-024](srs.md#nfr-024) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-025"></a>[NFR-025](srs.md#nfr-025) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-026"></a>[NFR-026](srs.md#nfr-026) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-027"></a>[NFR-027](srs.md#nfr-027) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-028"></a>[NFR-028](srs.md#nfr-028) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-029"></a>[NFR-029](srs.md#nfr-029) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-004, BREQ-009; BO: BO-001, BO-004, BO-007 | O: BR-024; CR: —; P: — | CR: —; P: INV-020 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-030"></a>[NFR-030](srs.md#nfr-030) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-009, BREQ-014, BREQ-017; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-031"></a>[NFR-031](srs.md#nfr-031) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-002, BREQ-004, BREQ-008; BO: BO-001, BO-002, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-032"></a>[NFR-032](srs.md#nfr-032) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-002, BREQ-004, BREQ-008; BO: BO-001, BO-002, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-033"></a>[NFR-033](srs.md#nfr-033) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-034"></a>[NFR-034](srs.md#nfr-034) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-035"></a>[NFR-035](srs.md#nfr-035) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-036"></a>[NFR-036](srs.md#nfr-036) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-037"></a>[NFR-037](srs.md#nfr-037) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-038"></a>[NFR-038](srs.md#nfr-038) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-039"></a>[NFR-039](srs.md#nfr-039) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-040"></a>[NFR-040](srs.md#nfr-040) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-012, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-041"></a>[NFR-041](srs.md#nfr-041) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-012, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-042"></a>[NFR-042](srs.md#nfr-042) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-043"></a>[NFR-043](srs.md#nfr-043) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-044"></a>[NFR-044](srs.md#nfr-044) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-045"></a>[NFR-045](srs.md#nfr-045) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-046"></a>[NFR-046](srs.md#nfr-046) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-013, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-047"></a>[NFR-047](srs.md#nfr-047) | Applicable / enabled scope; Initial specification | O: BREQ-013; P: —; BO: BO-004 | O: BR-045; CR: —; P: — | CR: —; P: INV-026 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-048"></a>[NFR-048](srs.md#nfr-048) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-013, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-049"></a>[NFR-049](srs.md#nfr-049) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-013; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="nfr-050"></a>[NFR-050](srs.md#nfr-050) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-001, BREQ-003, BREQ-013; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |

#### Non-functional design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| [NFR-001](srs.md#nfr-001) | R: —; P: SDD ; UXD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-031, BL-032, BL-035, BL-086; RDR-G21 |
| [NFR-002](srs.md#nfr-002) | R: —; P: SDD ; API ; DBD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-032, BL-033, BL-034, BL-086; RDR-G21 |
| [NFR-003](srs.md#nfr-003) | R: —; P: SDD ; API ; DBD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-041, BL-086; RDR-G21 |
| [NFR-004](srs.md#nfr-004) | R: —; P: SDD ; ENG | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-033, BL-086; RDR-G21 |
| [NFR-005](srs.md#nfr-005) | R: —; P: SDD ; ENG | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-033, BL-086; RDR-G21 |
| [NFR-006](srs.md#nfr-006) | R: —; P: SEC ; SDD ; R SEC: SEC-001 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-083, BL-089; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-007](srs.md#nfr-007) | R: —; P: SEC ; DBD ; R SEC: SEC-002 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-011, BL-012, BL-013, BL-015, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-008](srs.md#nfr-008) | R: —; P: AUT ; SEC ; API | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-012, BL-014, BL-015, BL-016, BL-017, BL-018, BL-019, BL-020, BL-021, BL-022, BL-024, BL-026, BL-037, BL-045, BL-052, BL-053, BL-054, BL-055, BL-056, BL-057, BL-058, BL-061, BL-062, BL-064, BL-065, BL-066, BL-067, BL-072, BL-074, BL-075, BL-076, BL-077, BL-078, BL-083, BL-092, BL-094, BL-095, BL-096, BL-097, BL-098, BL-099, BL-100, BL-101; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-009](srs.md#nfr-009) | R: —; P: SEC ; API ; ENG ; R SEC: SEC-005, SEC-006, SEC-007, SEC-008, SEC-009 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-007, BL-011, BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-038, BL-041, BL-065, BL-076, BL-083, BL-101; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-010](srs.md#nfr-010) | R: —; P: SEC ; API ; R SEC: SEC-010 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-011, BL-012, BL-013, BL-015, BL-054, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-011](srs.md#nfr-011) | R: —; P: SEC ; DBD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-012, BL-013, BL-015, BL-016, BL-017, BL-054, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-012](srs.md#nfr-012) | R: —; P: SEC ; ENG ; R SEC: SEC-012 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-008, BL-083, BL-089; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-013](srs.md#nfr-013) | R: —; P: SEC ; ENG ; R SEC: SEC-014 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-008, BL-011, BL-012, BL-013, BL-015, BL-078, BL-083, BL-087; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-014](srs.md#nfr-014) | R: —; P: SEC ; API ; R SEC: SEC-011 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-047, BL-049, BL-060, BL-080, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-015](srs.md#nfr-015) | R: —; P: SEC ; ENG ; R SEC: SEC-015 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-016](srs.md#nfr-016) | R: —; P: SEC ; AUT ; R SEC: SEC-003 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-015, BL-016, BL-017, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| [NFR-017](srs.md#nfr-017) | R: —; P: DBD ; SDD ; WFS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-004, BL-025, BL-026, BL-027, BL-028, BL-029, BL-037, BL-038, BL-039, BL-043, BL-045, BL-047, BL-050, BL-051, BL-056, BL-057, BL-059, BL-061, BL-062, BL-064, BL-067, BL-068, BL-069, BL-070, BL-071, BL-072, BL-073, BL-079, BL-085, BL-095; RDR-G04, RDR-G11, RDR-G12 |
| [NFR-018](srs.md#nfr-018) | R: Jobs; P: API ; DBD ; WFS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-025, BL-027, BL-028, BL-029, BL-039, BL-043, BL-044, BL-045, BL-049, BL-050, BL-051, BL-056, BL-059, BL-062, BL-063, BL-068, BL-069, BL-070, BL-071, BL-072, BL-073, BL-079, BL-080, BL-085, BL-095; RDR-G04, RDR-G11, RDR-G12 |
| [NFR-019](srs.md#nfr-019) | R: Jobs; P: SDD ; WFS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-039, BL-046, BL-047, BL-048, BL-049, BL-050, BL-058, BL-060, BL-061, BL-063, BL-070, BL-073, BL-079, BL-080, BL-085; RDR-G04, RDR-G11, RDR-G12 |
| [NFR-020](srs.md#nfr-020) | R: Jobs; P: WFS ; SDD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-046, BL-047, BL-048, BL-049, BL-050, BL-051, BL-058, BL-060, BL-061, BL-062, BL-063, BL-073, BL-079, BL-080, BL-085; RDR-G04, RDR-G11, RDR-G12 |
| [NFR-021](srs.md#nfr-021) | R: —; P: DBD ; BRP | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-020, BL-023, BL-024, BL-043, BL-052, BL-056; RDR-G04, RDR-G11, RDR-G12 |
| [NFR-022](srs.md#nfr-022) | R: —; P: SDD ; SEC | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-087, BL-089; RDR-G22 |
| [NFR-023](srs.md#nfr-023) | R: —; P: UXD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-030, BL-031, BL-032, BL-034, BL-035, BL-036, BL-037, BL-042, BL-074, BL-077, BL-084, BL-096, BL-097; RDR-G20, RDR-G21 |
| [NFR-024](srs.md#nfr-024) | R: —; P: UXD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-030, BL-031, BL-035, BL-036, BL-042, BL-077, BL-084, BL-097; RDR-G20, RDR-G21 |
| [NFR-025](srs.md#nfr-025) | R: —; P: UXD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-030, BL-036, BL-074, BL-084; RDR-G20, RDR-G21 |
| [NFR-026](srs.md#nfr-026) | R: —; P: UXD ; DS ; API | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-007, BL-009, BL-010, BL-014, BL-038, BL-040, BL-042, BL-084, BL-092; RDR-G20, RDR-G21 |
| [NFR-027](srs.md#nfr-027) | R: —; P: UXD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-007 | BL-007, BL-009, BL-010, BL-030, BL-034, BL-036, BL-074, BL-084, BL-093; RDR-G20, RDR-G21 |
| [NFR-028](srs.md#nfr-028) | R: —; P: UXD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-066, BL-072, BL-076, BL-084; RDR-G20, RDR-G21 |
| [NFR-029](srs.md#nfr-029) | R: —; P: BRP ; DBD ; DS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-023, BL-037, BL-038, BL-040, BL-041, BL-052, BL-076, BL-084, BL-095, BL-098; RDR-G20, RDR-G21 |
| [NFR-030](srs.md#nfr-030) | R: —; P: SDD ; DBD ; UXD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-084, BL-098; RDR-G20, RDR-G21 |
| [NFR-031](srs.md#nfr-031) | R: —; P: DS ; UXD ; DBD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-014, BL-030, BL-033, BL-084; RDR-G20, RDR-G21 |
| [NFR-032](srs.md#nfr-032) | R: —; P: BRP ; API ; UXD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-014, BL-040, BL-042, BL-076, BL-084, BL-092; RDR-G20, RDR-G21 |
| [NFR-033](srs.md#nfr-033) | R: —; P: ENG ; UXD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-010, BL-030, BL-084; RDR-G20, RDR-G21 |
| [NFR-034](srs.md#nfr-034) | R: —; P: SDD ; ENG | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-001, BL-002, BL-003, BL-004, BL-006, BL-007, BL-085, BL-090; RDR-G02, RDR-G03 |
| [NFR-035](srs.md#nfr-035) | R: —; P: ENG ; BRP | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-085; RDR-G02, RDR-G03 |
| [NFR-036](srs.md#nfr-036) | R: —; P: ENG ; PMP | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-085; RDR-G02, RDR-G03 |
| [NFR-037](srs.md#nfr-037) | R: —; P: ENG ; SRS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-085; RDR-G02, RDR-G03 |
| [NFR-038](srs.md#nfr-038) | R: —; P: ENG ; PMP | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-089, BL-090; RDR-G02, RDR-G03 |
| [NFR-039](srs.md#nfr-039) | R: —; P: ENG ; PMP | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-001, BL-002, BL-003, BL-004, BL-005, BL-006, BL-008, BL-090, BL-091; RDR-G02, RDR-G03 |
| [NFR-040](srs.md#nfr-040) | R: —; P: SEC ; ENG | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-078, BL-087; RDR-G18, RDR-G22 |
| [NFR-041](srs.md#nfr-041) | R: —; P: SDD ; API ; SEC | R: API-123, API-124; gap: — | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-087; RDR-G18, RDR-G22 |
| [NFR-042](srs.md#nfr-042) | R: —; P: SDD ; SEC ; DBD ; R SEC: SEC-017 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| [NFR-043](srs.md#nfr-043) | R: —; P: SDD ; SEC | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| [NFR-044](srs.md#nfr-044) | R: —; P: SDD ; SEC | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| [NFR-045](srs.md#nfr-045) | R: —; P: DBD ; SEC ; ENG | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| [NFR-046](srs.md#nfr-046) | R: —; P: SEC ; BRP ; R SEC: SEC-018 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-081, BL-089, BL-091; RDR-G18, RDR-G24 |
| [NFR-047](srs.md#nfr-047) | R: —; P: AUT ; SEC ; R SEC: SEC-013 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-014, BL-016, BL-042, BL-052, BL-053, BL-054, BL-055, BL-063, BL-064, BL-065, BL-066, BL-074, BL-075, BL-078, BL-081, BL-083, BL-092, BL-094, BL-098, BL-099, BL-100, BL-101; RDR-G18, RDR-G24 |
| [NFR-048](srs.md#nfr-048) | R: —; P: BRP ; DBD ; SEC | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | P: UI-X-008 privacy request handling; unresolved actor, action and route; deny writes until approved | BL-081; RDR-G18, RDR-G24 |
| [NFR-049](srs.md#nfr-049) | R: —; P: SDD ; UXD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-031, BL-032, BL-035, BL-077, BL-082; RDR-G20, RDR-G21 |
| [NFR-050](srs.md#nfr-050) | R: —; P: SDD ; SEC ; UXD | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-082; RDR-G20, RDR-G21 |

#### Non-functional verification associations

Scenario references identify planned acceptance relationships, including AC-003 final-unit concurrency. Absence of an
anchor does not waive testing. P intents supplement the entire effective SRS clause and linked item acceptance,
including negative/boundary tests. NE is the initial evidence state.

| Requirement | Scenario references (planned association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| [NFR-001](srs.md#nfr-001) | — | Measure LCP on agreed mobile profile, cold/warm catalog and representative key pages; <=2.5 s. | NE; test/run ID pending |
| [NFR-002](srs.md#nfr-002) | — | Measure catalog p95 <=500 ms at SRS workload; include filter queries and cache conditions. | NE; test/run ID pending |
| [NFR-003](srs.md#nfr-003) | — | Measure internal checkout p95 <=1 s excluding provider time, instrument internal latency separately. | NE; test/run ID pending |
| [NFR-004](srs.md#nfr-004) | — | Sustain 100 simulated users for 15 min after warm-up with prescribed dataset and 70/20/10 mix. | NE; test/run ID pending |
| [NFR-005](srs.md#nfr-005) | — | Measure unexpected server error rate <1% using explicit request denominator and workload. | NE; test/run ID pending |
| [NFR-006](srs.md#nfr-006) | — | Inspect deployed TLS and redirect/transport configuration; verify protected endpoints HTTPS. | NE; test/run ID pending |
| [NFR-007](srs.md#nfr-007) | — | Inspect stored hashes and salt, verify adaptive algorithm configuration and reject plaintext. | NE; test/run ID pending |
| [NFR-008](srs.md#nfr-008) | AC-018, AC-019, AC-020, SA-TC-015, SA-TC-018 | Test anonymous/wrong audience, foreign resources, revoked roles and denied candidate grants. | NE; test/run ID pending |
| [NFR-009](srs.md#nfr-009) | — | Test invalid DTO, injection, XSS/CSRF, overposting and malformed file inputs. | NE; test/run ID pending |
| [NFR-010](srs.md#nfr-010) | AC-019 | Exercise account recovery/login/guest abuse limits and non-enumerating responses. | NE; test/run ID pending |
| [NFR-011](srs.md#nfr-011) | AC-034, SA-TC-018 | Verify expiry, logout, password change, deactivation and revocation with prior session. | NE; test/run ID pending |
| [NFR-012](srs.md#nfr-012) | — | Inspect repo, build output, environment and client bundles for secret exposure. | NE; test/run ID pending |
| [NFR-013](srs.md#nfr-013) | — | Inject sentinel tokens/passwords/provider credentials and verify redaction in logs/errors. | NE; test/run ID pending |
| [NFR-014](srs.md#nfr-014) | — | Reject forged/mismatched callbacks; independently verify distinct payment and courier evidence. | NE; test/run ID pending |
| [NFR-015](srs.md#nfr-015) | — | Review findings and release gate: no unresolved known critical/high exploitable issue. | NE; test/run ID pending |
| [NFR-016](srs.md#nfr-016) | SA-TC-015 | Exercise privileged MFA, recovery/bootstrap, separate approval and bypass attempts. | NE; test/run ID pending |
| [NFR-017](srs.md#nfr-017) | AC-003, SA-TC-001, SA-TC-008, SA-TC-013 | Real PostgreSQL atomic placement rollback, stock race and coupled records consistency. | NE; test/run ID pending |
| [NFR-018](srs.md#nfr-018) | AC-007, AC-010, AC-026, SA-TC-002, SA-TC-003, SA-TC-010, SA-TC-013, SA-TC-014 | Replay same/different payload, concurrent receipt/refund/event, assert one accountable effect. | NE; test/run ID pending |
| [NFR-019](srs.md#nfr-019) | AC-033, SA-TC-006, SA-TC-017 | Inject provider timeout/partial failure; preserve facts, no unsafe retry/release. | NE; test/run ID pending |
| [NFR-020](srs.md#nfr-020) | AC-033, SA-TC-004, SA-TC-006, SA-TC-017 | Find unresolved attempts/jobs/refunds, escalate and reconcile with durable references. | NE; test/run ID pending |
| [NFR-021](srs.md#nfr-021) | AC-017 | Edit/archive catalog after purchase; historical purchase snapshot unchanged. | NE; test/run ID pending |
| [NFR-022](srs.md#nfr-022) | — | Measure monthly uptime excluding documented planned maintenance; target 99.5%, no claim from short run. | NE; test/run ID pending |
| [NFR-023](srs.md#nfr-023) | — | Check 320–1920 px and approved viewport matrix for overflow and accessible task layout. | NE; test/run ID pending |
| [NFR-024](srs.md#nfr-024) | AC-030 | Automated and manual WCAG 2.2 AA storefront review; document scope and findings. | NE; test/run ID pending |
| [NFR-025](srs.md#nfr-025) | AC-030, UX-TC-014 | Keyboard-only purchase and core admin task, focus management and escape behavior. | NE; test/run ID pending |
| [NFR-026](srs.md#nfr-026) | — | Invalid inputs show field-specific messages without disclosing protected data. | NE; test/run ID pending |
| [NFR-027](srs.md#nfr-027) | — | Inspect loading/empty/error/success in core flows; verify unknown payment not failure. | NE; test/run ID pending |
| [NFR-028](srs.md#nfr-028) | — | Explicit confirmation on destructive and financial admin actions, server guards retained. | NE; test/run ID pending |
| [NFR-029](srs.md#nfr-029) | AC-006 | Test BDT symbol, integer minor-unit amounts, rounding and display reconciliation. | NE; test/run ID pending |
| [NFR-030](srs.md#nfr-030) | — | Check Asia/Dhaka boundary, stored instants and start-inclusive/end-exclusive report periods. | NE; test/run ID pending |
| [NFR-031](srs.md#nfr-031) | — | Round-trip Bengali Unicode through forms, storage, search/display and fallback fonts. | NE; test/run ID pending |
| [NFR-032](srs.md#nfr-032) | — | Validate Bangladesh contact/address, area serviceability and errors. | NE; test/run ID pending |
| [NFR-033](srs.md#nfr-033) | — | Record latest two stable major versions of supported four browsers at release; core workflow tests. | NE; test/run ID pending |
| [NFR-034](srs.md#nfr-034) | — | Review module boundaries and conventions; build/lint/typecheck after pinned tool validation. | NE; test/run ID pending |
| [NFR-035](srs.md#nfr-035) | — | Trace each critical invariant to automated positive, negative, race and rollback tests. | NE; test/run ID pending |
| [NFR-036](srs.md#nfr-036) | — | Run critical E2E suites before release; retain environment and results. | NE; test/run ID pending |
| [NFR-037](srs.md#nfr-037) | — | Identify business-logic modules; measure >=80% statements plus branch/rule coverage. | NE; test/run ID pending |
| [NFR-038](srs.md#nfr-038) | — | Demonstrate automated build/test/controlled release and failure stop. | NE; test/run ID pending |
| [NFR-039](srs.md#nfr-039) | — | Clean clone setup with documented commands and pinned versions, no private secrets. | NE; test/run ID pending |
| [NFR-040](srs.md#nfr-040) | — | Inspect structured logs for timestamp/request or operation ID and safe redaction. | NE; test/run ID pending |
| [NFR-041](srs.md#nfr-041) | — | Verify health/monitoring and authorized error visibility without sensitive disclosure. | NE; test/run ID pending |
| [NFR-042](srs.md#nfr-042) | AC-031 | Inspect daily encrypted off-host backups and media coverage; backup job failure visible. | NE; test/run ID pending |
| [NFR-043](srs.md#nfr-043) | AC-031 | Measure actual data-loss window on clean restore, <=24 h target. | NE; test/run ID pending |
| [NFR-044](srs.md#nfr-044) | AC-031 | Time end-to-end restore and reconciliation, <=4 h target. | NE; test/run ID pending |
| [NFR-045](srs.md#nfr-045) | AC-031 | Restore to clean environment, check business invariants and external outcome reconciliation. | NE; test/run ID pending |
| [NFR-046](srs.md#nfr-046) | — | Verify synthetic fixtures, demo labels and no real customer/provider records. | NE; test/run ID pending |
| [NFR-047](srs.md#nfr-047) | AC-018 | Test scoped customer projections, foreign IDs, role restrictions and log exposure. | NE; test/run ID pending |
| [NFR-048](srs.md#nfr-048) | — | Review approved retention/deletion/anonymization policy and financial record preservation. | NE; test/run ID pending |
| [NFR-049](srs.md#nfr-049) | — | Inspect public published page title, description, canonical and unpublished suppression. | NE; test/run ID pending |
| [NFR-050](srs.md#nfr-050) | — | Check public sitemap, private noindex and authentication independently. | NE; test/run ID pending |

### 2.3 Data requirements

#### Data upstream and analysis

| Requirement | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| <a id="dr-001"></a>[DR-001](srs.md#dr-001) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-002, BREQ-014; BO: BO-003, BO-004, BO-007 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: INV-009 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-002"></a>[DR-002](srs.md#dr-002) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-002, BREQ-014; BO: BO-003, BO-004, BO-007 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-003"></a>[DR-003](srs.md#dr-003) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-002; BO: BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-004"></a>[DR-004](srs.md#dr-004) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-006, BREQ-014; BO: BO-004, BO-005, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-005"></a>[DR-005](srs.md#dr-005) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-004, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-012, INV-016 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-006"></a>[DR-006](srs.md#dr-006) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-009, BREQ-014; BO: BO-004, BO-007 | O: BR-024, BR-044; CR: —; P: — | CR: —; P: INV-017 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-007"></a>[DR-007](srs.md#dr-007) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-009, BREQ-014; BO: BO-004, BO-007 | O: BR-044; CR: —; P: — | CR: —; P: INV-019, INV-025 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-008"></a>[DR-008](srs.md#dr-008) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-008, BREQ-014; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-009"></a>[DR-009](srs.md#dr-009) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-011, BREQ-014; BO: BO-003, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-023 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-010"></a>[DR-010](srs.md#dr-010) | Applicable / enabled scope; CR-005 | O: —; P: BREQ-004, BREQ-009; BO: BO-001, BO-004, BO-007 | O: —; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-012, INV-020 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-011"></a>[DR-011](srs.md#dr-011) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-012"></a>[DR-012](srs.md#dr-012) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-029 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-013"></a>[DR-013](srs.md#dr-013) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: BR-044; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-014"></a>[DR-014](srs.md#dr-014) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-013; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="dr-015"></a>[DR-015](srs.md#dr-015) | Applicable / enabled scope; CR-008 | O: —; P: BREQ-009, BREQ-014, BREQ-017; BO: BO-004, BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: INV-021, INV-022 | X — applicable domain workflows or quality checks; no standalone UC required |

#### Data design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| [DR-001](srs.md#dr-001) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, orders, products, users, variants | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-004, BL-011, BL-012, BL-014, BL-015, BL-017, BL-020, BL-021, BL-043, BL-044, BL-075, BL-092, BL-099; RDR-G05 |
| [DR-002](srs.md#dr-002) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | products, variants | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-021; RDR-G05 |
| [DR-003](srs.md#dr-003) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | attributes, categories, media_assets, product_media, products, variants | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-024, BL-032, BL-033, BL-035, BL-096, BL-097; RDR-G05 |
| [DR-004](srs.md#dr-004) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | reservations, stock_balances, stock_movements | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-025, BL-026, BL-027, BL-028, BL-029, BL-039, BL-051, BL-059, BL-068, BL-069, BL-070, BL-093; RDR-G05 |
| [DR-005](srs.md#dr-005) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | order_addresses, order_items, orders | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-043, BL-052, BL-053, BL-055, BL-101; RDR-G05 |
| [DR-006](srs.md#dr-006) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, payment_attempts, payments | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-045, BL-046, BL-047, BL-049, BL-050, BL-062, BL-080; RDR-G05 |
| [DR-007](srs.md#dr-007) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | audit_logs, financial_transactions, refund_obligations, refunds | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-071, BL-072, BL-073; RDR-G05 |
| [DR-008](srs.md#dr-008) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | shipment_addresses, shipments, tracking_events | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-058, BL-059, BL-060, BL-061, BL-070; RDR-G05 |
| [DR-009](srs.md#dr-009) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | exchanges, order_items, return_items, return_requests | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-064, BL-065, BL-066, BL-067, BL-068, BL-069, BL-070, BL-071; RDR-G05 |
| [DR-010](srs.md#dr-010) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, order_items, orders, refunds, stock_movements | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-023, BL-025, BL-038, BL-040, BL-041, BL-043, BL-047, BL-062, BL-069, BL-071, BL-073, BL-095, BL-098; RDR-G05 |
| [DR-011](srs.md#dr-011) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | audit_logs, order_status_history, tracking_events | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-004, BL-025, BL-026, BL-029, BL-045, BL-051, BL-055, BL-056, BL-057, BL-059, BL-060, BL-061, BL-063, BL-077, BL-078, BL-079, BL-080, BL-087; RDR-G05 |
| [DR-012](srs.md#dr-012) | R: —; R: DBD enforcement; P: named dictionaries and applicable ; R SEC: SEC-014, SEC-016 | X: applicable shared contract/adapter; no single operation asserted | audit_logs, staff_profiles | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-016, BL-017, BL-027, BL-056, BL-057, BL-062, BL-066, BL-067, BL-072, BL-076, BL-077, BL-078, BL-094, BL-096, BL-097, BL-101; RDR-G05 |
| [DR-013](srs.md#dr-013) | R: —; R: DBD enforcement; P: named dictionaries and applicable ; R SEC: SEC-017 | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, order_items, orders, refunds, stock_movements | P: UI-X-008 privacy request handling; unresolved actor, action and route; deny writes until approved | BL-024, BL-078, BL-081, BL-088; RDR-G05 |
| [DR-014](srs.md#dr-014) | R: —; R: DBD enforcement; P: named dictionaries and applicable ; R SEC: SEC-018 | X: applicable shared contract/adapter; no single operation asserted | fixture policy (no unique table) | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-081, BL-088, BL-091; RDR-G24 |
| [DR-015](srs.md#dr-015) | R: —; R: DBD enforcement; P: named dictionaries and applicable | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, order_items, orders, refunds, settlement_allocations, settlements, stock_movements | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-025, BL-043, BL-060, BL-062, BL-068, BL-071, BL-073, BL-095, BL-098, BL-100; RDR-G15 |

#### Data verification associations

Scenario references identify planned acceptance relationships, including AC-003 final-unit concurrency. Absence of an
anchor does not waive testing. P intents supplement the entire effective SRS clause and linked item acceptance,
including negative/boundary tests. NE is the initial evidence state.

| Requirement | Scenario references (planned association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| [DR-001](srs.md#dr-001) | — | Uniqueness and referential integrity across identity, product, order and financial keys. | NE; test/run ID pending |
| [DR-002](srs.md#dr-002) | — | Reject duplicate SKU and missing product relation. | NE; test/run ID pending |
| [DR-003](srs.md#dr-003) | — | Publication completeness, attribute/media association and safe archival. | NE; test/run ID pending |
| [DR-004](srs.md#dr-004) | AC-029, SA-TC-010 | Reconcile active reservations and movement ledger to balances; concurrent receipt and rollback. | NE; test/run ID pending |
| [DR-005](srs.md#dr-005) | AC-017 | Mutate catalog/address after order; verify immutable purchase snapshot and cost. | NE; test/run ID pending |
| [DR-006](srs.md#dr-006) | AC-010, AC-011, SA-TC-005 | Verified amount/currency/order/reference and distinct transaction retention. | NE; test/run ID pending |
| [DR-007](srs.md#dr-007) | AC-025 | Refund obligation FK, approval evidence, pending cap and reconciliation. | NE; test/run ID pending |
| [DR-008](srs.md#dr-008) | AC-032, SA-TC-011 | Consignment/type/address snapshot, tracking history and stale event. | NE; test/run ID pending |
| [DR-009](srs.md#dr-009) | AC-022, SA-TC-016 | Original item/quantity links and overlapping returns, replacement trace. | NE; test/run ID pending |
| [DR-010](srs.md#dr-010) | AC-006, AC-025, AC-028, SA-TC-012 | Exact minor units, half-up/largest remainder, unit residual decision, pending cap. | NE; test/run ID pending |
| [DR-011](srs.md#dr-011) | — | Creation/event timestamp and modification history including ordering. | NE; test/run ID pending |
| [DR-012](srs.md#dr-012) | AC-029 | Audit actor/action/resource/timestamp and denied tampering. | NE; test/run ID pending |
| [DR-013](srs.md#dr-013) | — | Restrict ordinary deletion; archive and governed anonymization preserve facts. | NE; test/run ID pending |
| [DR-014](srs.md#dr-014) | — | Synthetic-only fixture and demo dataset review. | NE; test/run ID pending |
| [DR-015](srs.md#dr-015) | — | Delivery recognition, separate collections/settlements, purchase cost and sellable return COGS reversal; preserve underlying facts even if reports disabled. | NE; test/run ID pending |

### 2.4 External interface requirements

#### External Interface upstream and analysis

| Requirement | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| <a id="eir-001"></a>[EIR-001](srs.md#eir-001) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-005, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-018 | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="eir-002"></a>[EIR-002](srs.md#eir-002) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="eir-003"></a>[EIR-003](srs.md#eir-003) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-010, BREQ-019; BO: BO-003, BO-006, BO-008 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="eir-004"></a>[EIR-004](srs.md#eir-004) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-002, BREQ-011, BREQ-013; BO: BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="eir-005"></a>[EIR-005](srs.md#eir-005) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-005, BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| <a id="eir-006"></a>[EIR-006](srs.md#eir-006) | Applicable / enabled scope; Initial specification | O: —; P: BREQ-013, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |

#### External Interface design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| [EIR-001](srs.md#eir-001) | R: —; P: SDD ; API ; WFS ; R SEC: SEC-009, SEC-011 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-046, BL-048, BL-073; RDR-G11 |
| [EIR-002](srs.md#eir-002) | R: —; P: SDD ; API ; WFS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-058, BL-060, BL-062; RDR-G13 |
| [EIR-003](srs.md#eir-003) | R: —; P: SDD ; WFS ; SEC | N/A public send route; GAP EP-G17 internal adapter | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-011, BL-013, BL-063; RDR-G12 |
| [EIR-004](srs.md#eir-004) | R: —; P: SDD ; SEC ; API ; R SEC: SEC-013 | R: —; gap: EP-G03; GAP private evidence upload/retrieval; product media scope separate | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-065; RDR-G17 |
| [EIR-005](srs.md#eir-005) | R: —; P: SDD ; API ; WFS | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-046, BL-048, BL-050, BL-058, BL-062, BL-063, BL-065, BL-073, BL-079, BL-080; RDR-G11, RDR-G12 |
| [EIR-006](srs.md#eir-006) | R: —; P: SEC ; PMP ; ENG ; R SEC: SEC-018 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-008, BL-046, BL-048, BL-083, BL-089; RDR-G24 |

#### External Interface verification associations

Scenario references identify planned acceptance relationships, including AC-003 final-unit concurrency. Absence of an
anchor does not waive testing. P intents supplement the entire effective SRS clause and linked item acceptance,
including negative/boundary tests. NE is the initial evidence state.

| Requirement | Scenario references (planned association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| [EIR-001](srs.md#eir-001) | SA-TC-004 | Mock/sandbox initiation, independent status query, callback dedupe, refund timeout and evidence; provider specifics SPIKE-004. | NE; test/run ID pending |
| [EIR-002](srs.md#eir-002) | AC-033 | Mock/manual booking, tracking/stale event, handover, separate COD/settlement, unknown booking recovery. | NE; test/run ID pending |
| [EIR-003](srs.md#eir-003) | SA-TC-017 | Recovery/order/shipment/after-sales events, durable notification retry and dedupe; no public send route. | NE; test/run ID pending |
| [EIR-004](srs.md#eir-004) | — | Product public vs order-scoped private media, upload validation, expiry and authorized retrieval. | NE; test/run ID pending |
| [EIR-005](srs.md#eir-005) | AC-033 | Inject external timeout/lost ACK/duplicate event, reconcile before retry, durable operation identity. | NE; test/run ID pending |
| [EIR-006](srs.md#eir-006) | — | Verify mock/sandbox separation, disabled live mode and credentials; fail closed on unsafe configuration. | NE; test/run ID pending |

## 3. Critical Traceability Chains

### 3.1 Amendment targets and binding guard handoff

| Amendment | Effective targets (SRS) | Guard summary (BRP governs) | Related gate |
| --- | --- | --- | --- |
| CR-001 | FR-033, FR-034, FR-035, FR-036, FR-037, FR-044 | Original 15/5/60 payment recovery and distinct late/excess transactions; no unsafe retry/release. | RDR-G11/G12 |
| CR-002 | FR-043, FR-078 | Unconfirmed COD 24h expiry only; confirmed orders retain allocation. | RDR-G13 |
| CR-003 | FR-045, FR-046 | Packed cancellation manager exception only, no handover, safe booking/payment. | RDR-G13 |
| CR-004 | FR-057, FR-060, FR-061, FR-062, FR-063 | Inspect first; reserve eligible replacement after inspection; sellable-only restock. | RDR-G14 |
| CR-005 | FR-026, FR-027, FR-039, DR-010 | Exact BDT, half-up/largest remainder, original net unit and committed pending refund cap; residual still open. | RDR-G15 |
| CR-006 | FR-021, FR-022 | Idempotent cart merge sum/cap/notify, preserve originals on failure; no reserve. | RDR-G10 |
| CR-007 | FR-084, FR-085 | Deny-default scoped current authority, MFA, independent approval, no self escalation. | RDR-G07/G08/G09 |
| CR-008 | FR-095, FR-096, FR-097, DR-015 | Delivery recognition, separate collection/settlement, later adjustments and eligible sellable COGS reversal; facts mandatory. | RDR-G15 |

FR-094 mandatory policy display and authorized management is a separate approved supporting clause, not CR-009. See
SRS FR-094, API EP-G01, WFS WF-20, UI-A-021 and BL-077. The 19 unapproved candidate permission actions are indexed in
AUT and RDR; all remain denied. Existing explicit E/R grants retain scope; D decompositions remain subject to
validation. The RTM neither changes role seeds nor grants approval authority.

### 3.2 Critical chains (P relevance, not transitive proof)

Every chain below is an analytical navigation path using stable references; verify exact control and scope against
cited authorities before coding. Each chain identifies relevant rules, operations and verification intent.

| Chain | End-to-end design evidence (planned) | Decision / verification gate |
| --- | --- | --- |
| Overselling | BO-005 → BREQ-006 → BR-008 → FR-077 / FR-028 → UC-007/020 → Inventory + Checkout → stock_balances/reservations → API checkout order operation → cart/checkout views → backlog items → AC-003 / SA-TC-001 | RDR-G04/G10; real PG race + rollback; exactly one order/reservation; never negative stock |
| Duplicate checkout | BREQ-004 → FR-030 → UC-007 → idempotency_records → API → SA-TC-002/003 | Same key/payload returns same order; changed payload conflict, no second effect |
| Unknown and late payment | BREQ-005/009 → BR-025/026/029 → CR-001 → FR-033–037/044 → UC-008/024 → payment_attempts/financial_transactions → EP-G20 → AC-009–013 / SA-TC-004–006 | 15/5/60 rule, distinct genuine excess retained, no terminal reopen, unknown hold; SPIKE-004 |
| COD expiry | BREQ-007/006 → CR-002 → FR-043/078 → UC-021/011 → order/reservation/worker → SA-TC-007 | 24 elapsed hours pending only; confirmation vs expiry race |
| Packed cancellation | BREQ-007 → CR-003 → FR-045/046 → UC-011/022/023 → WFS → SA-TC-008/009 | Manager only, resolved booking and no handover; candidate grant not implied |
| Returns and replacement | BREQ-011 → BR-036–040 → CR-004 → FR-057/060–063 → UC-012/026/027 → return_items/inspections/exchanges → EP-G12/13 → AC-021–026 | Inspection before allocation; same product/equal value; cap and sellable return checks |
| Refund cap | BREQ-009 → BR-028/030/044 → FR-039/063 + DR-010 → UC-027 → refund_obligations/refunds → AC-025/026 + SA-TC-013 | Committed pending cap and original net unit; deterministic rounding residual open; concurrent real PG |
| Cart merge | BREQ-004 → CR-006 → FR-021/022 → UC-006 → cart_merges → SA-TC-014 | Idempotent, no reserve, preserve originals on failure; quote/version contract pending |
| Authorization | BREQ-013 → BR-041–045 → CR-007 → FR-084/085 + NFR-008/016 → AUT → SEC → privileged_approvals → EP-G07/08 → SA-TC-015/018 | No self-escalation, MFA and current scoped authority; 19 candidate permissions remain denied |
| Recognition and financial facts | BREQ-009/014/017 → CR-008 → DR-015 / FR-095–097 → UC-030 → order_items, transactions, settlements → BL-098 when enabled | Underlying facts mandatory; reports S; delivery recognition vs collections/settlement, later adjustments and COGS reversal only sellable returns |
| Mandatory policy management | BREQ-015/018 → FR-094 effective supporting clause → UC-015/029 → content_pages → EP-G01 → UI-A-021 → BL-077 | Mandatory policy management independent of optional FR-093; exact publish decomposition unresolved |

## 4. Coverage and Evidence

### 4.1 Business context and deferred needs

The business-requirement index records agreed objective links and requirement associations. BREQ-021 and BREQ-022
remain deferred without invented software scope. The business-requirement index below is derived from the requirement
records; proposed upstream relevance is explicitly distinct from original source mappings.

| BREQ | BO (original) | Requirement IDs | Proposed supporting IDs | Disposition |
| --- | --- | --- | --- | --- |
| BREQ-001 | BO-001 | FR-009, FR-010, FR-011, FR-012, FR-013, FR-014, FR-015 | NFR-001, NFR-002, NFR-003, NFR-004, NFR-005, NFR-022, NFR-033, NFR-034, NFR-035, NFR-036, NFR-037, NFR-038, NFR-039, NFR-049, NFR-050 | Mapped; verify per requirement and release |
| BREQ-002 | BO-003 | FR-015, FR-065, FR-066, FR-067, FR-068, FR-069, FR-070, FR-071, FR-072 | DR-001, DR-002, DR-003, EIR-004, NFR-031, NFR-032 | Mapped; verify per requirement and release |
| BREQ-003 | BO-003 | FR-010, FR-011, FR-012, FR-013, FR-014 | NFR-001, NFR-002, NFR-003, NFR-004, NFR-005, NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-033, NFR-049, NFR-050 | Mapped; verify per requirement and release |
| BREQ-004 | BO-001 | FR-017, FR-018, FR-019, FR-020, FR-021, FR-022, FR-023, FR-024, FR-025, FR-026, FR-027, FR-028, FR-029, FR-030 | DR-005, DR-010, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, NFR-001, NFR-002, NFR-003, NFR-004, NFR-005, NFR-017, NFR-018, NFR-022, NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-029, NFR-031, NFR-032 | Mapped; verify per requirement and release |
| BREQ-005 | BO-002 | FR-031, FR-032, FR-033, FR-034, FR-035, FR-036, FR-037 | EIR-001, EIR-005, NFR-019, NFR-020 | Mapped; verify per requirement and release |
| BREQ-006 | BO-005 | FR-074, FR-075, FR-076, FR-077, FR-078, FR-079, FR-080, FR-081 | DR-004, NFR-017, NFR-018 | Mapped; verify per requirement and release |
| BREQ-007 | BO-004, BO-005 | FR-040, FR-041, FR-042, FR-043, FR-044, FR-045, FR-046, FR-047, FR-048 | — | Mapped; verify per requirement and release |
| BREQ-008 | BO-002 | FR-049, FR-050, FR-051, FR-052, FR-053, FR-054 | DR-008, EIR-002, EIR-005, NFR-019, NFR-020, NFR-031, NFR-032 | Mapped; verify per requirement and release |
| BREQ-009 | BO-004, BO-007 | FR-033, FR-034, FR-035, FR-036, FR-037, FR-038, FR-039, FR-063 | DR-006, DR-007, DR-010, DR-015, EIR-001, EIR-002, EIR-005, NFR-017, NFR-018, NFR-019, NFR-020, NFR-029, NFR-030 | Mapped; verify per requirement and release |
| BREQ-010 | BO-003 | FR-040, FR-041, FR-051, FR-052, FR-053, FR-054, FR-055 | EIR-003 | Mapped; verify per requirement and release |
| BREQ-011 | BO-003 | FR-056, FR-057, FR-058, FR-059, FR-060, FR-061, FR-062, FR-063, FR-064 | DR-009, EIR-004 | Mapped; verify per requirement and release |
| BREQ-012 | BO-004 | FR-082, FR-083, FR-084, FR-085, FR-086, FR-087, FR-088, FR-089, FR-099 | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-034, NFR-035, NFR-036, NFR-037, NFR-038, NFR-039, NFR-040, NFR-041 | Mapped; verify per requirement and release |
| BREQ-013 | BO-004 | FR-085, FR-086, NFR-006, NFR-007, NFR-008, NFR-009, NFR-010, NFR-011, NFR-012, NFR-013, NFR-014, NFR-015, NFR-016, NFR-047 | DR-014, EIR-004, EIR-006, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, NFR-046, NFR-048, NFR-049, NFR-050 | Mapped; verify per requirement and release |
| BREQ-014 | BO-004, BO-007 | FR-029, FR-048, FR-073, FR-080, FR-088 | DR-001, DR-002, DR-004, DR-005, DR-006, DR-007, DR-008, DR-009, DR-011, DR-012, DR-013, DR-015, EIR-006, NFR-021, NFR-030, NFR-034, NFR-035, NFR-036, NFR-037, NFR-038, NFR-039, NFR-040, NFR-041, NFR-042, NFR-043, NFR-044, NFR-045, NFR-046, NFR-048 | Mapped; verify per requirement and release |
| BREQ-015 | BO-003 | FR-089, FR-094 | — | Mapped; verify per requirement and release |
| BREQ-016 | BO-006 | FR-026, FR-090, FR-091, FR-092 | — | Mapped; verify per requirement and release |
| BREQ-017 | BO-007 | FR-095, FR-096, FR-097, FR-098 | DR-015, NFR-030 | Mapped; verify per requirement and release |
| BREQ-018 | BO-004, BO-006 | FR-093, FR-094 | — | Mapped; verify per requirement and release |
| BREQ-019 | BO-006, BO-008 | FR-016, FR-055 | EIR-003 | Mapped; verify per requirement and release |
| BREQ-020 | BO-006 | FR-100 | — | Mapped; verify per requirement and release |
| BREQ-021 | BO-006, BO-008 | — | — | Deferred — no software requirement or work invented |
| BREQ-022 | BO-008 | — | — | Deferred — no software requirement or work invented |

### 4.2 Planned verification and baseline evidence

All 171 requirements have a planned verification focus and backlog association. Scenario links identify applicable
acceptance conditions. Detailed test cases and build-specific evidence are prepared during implementation and testing.
An association alone does not establish that the full requirement has passed verification.

#### 4.2.1 Test Plan handoff

| Coverage area | Required evidence planning focus (P) | Authority |
| --- | --- | --- |
| Business logic | Unit and branch/rule cases for invariants, calculations and state transitions; >=80% statement coverage for identified business-logic modules, not a claim of achievement. | SRS Sections 5 and 7.2; BRP; ENG; ADR |
| Persistence and race | Real PostgreSQL transaction/concurrency tests, all-lines rollback, idempotency, constraints, migration and restore. | DBD ; SA-TC; SPIKE-002/003 |
| API and external contracts | Per-method request/reply validation and denied actions; mock and sandbox adapter, replay, unknown outcome reconciliation, no live mode. | API ; EIR; SPIKE-004/005/006/007 |
| End-to-end and usability | Customer and admin critical journeys, state recovery, viewport and keyboard tests, required vs disabled feature behavior. | UCS; UXD; DS; AC and UX-TC |
| Security | Wrong audience/ownership/state, revoke/MFA/bootstrap, candidate denial, CSRF, upload, redaction and vulnerability review. | AUT; SEC; NFR-006–016; SPIKE-006 |
| Performance and accessibility | SRS workload and thresholds, environment and instrumentation; manual plus automated accessibility review; no conformance claim. | SRS ; UXD; DS; ENG |
| Operations | Daily encrypted backups, clean restore, RPO/RTO measurement, reconciliation, monitoring, synthetic demo data and release controls. | PMP; SEC; ENG; SPIKE-008 |
| Deferred capability | Review S/C test criteria only for approved enabled release; verify mandatory paths remain operable with enhancements disabled. | SRS ; PBL; PMP |

The existing Test Plan assigns planned applicable test levels, environments, fixtures, suite selection, expected
outcomes, pass/fail gates and evidence responsibility; execution and case elaboration occur during implementation.
Detailed test specifications will allocate actual test IDs; use actual issue/PR/commit/run references only once they
exist. Record result (pass/fail/blocked/not applicable), observed evidence, version, environment and date; never use a
planned association as evidence. A failure or unresolved mandatory gate blocks the affected release, not
necessarily repository initialization.

### 4.3 Missing and unverified associations

| Dimension | Disposition | Authority / gate |
| --- | --- | --- |
| Business-requirement association | FR-001–008 missing direct original association; P BREQ-004/013; do not promote to O. BREQ-021/022 deferred. | SRS and BRD; RDR |
| Rule and invariant associations | Grouped source tables partial; P/CR-context references are not exhaustive; shared rules reviewed in relevant domain. | BRP; SRS and BRD |
| UC and module | FR-055 cross-cutting; FR-007/016/100 have no explicit SDD module association; P ownership navigation. | UCS ; SDD |
| Public API | 96 FR linked to original operation records. FR-055 internal EP-G17, FR-016/087/100 deferred EP-G14/15/16; remaining 20-gap register governs completeness. | API ; RDR-G19/G23 |
| UI and database | 55 logical views have recorded requirement ID associations; UI-X-008 is a proposed privacy/retention link to NFR-048 and DR-013 (UXD supporting view, no operative permission). View or table link is not wire route, schema or enforcement evidence. DR-014 fixture exception. | UXD; DBD |
| Verification | All requirements have P intent; missing original scenario anchor is a test-design task, not N/A. | [Test Plan](../07-quality/test-plan.md); RDR-G21 |
| Unresolved decisions | The 24 residual groups retain their stated open/deferred scope and evidence disposition; 22 directly represented in row gates, RDR-G01 (kickoff capacity/budget) and RDR-G19 (OpenAPI and client drift) are global gates; other gates apply by affected work. 19 candidate action decisions remain pending; 18 action rows have P cells and the independent approver action has no named role grant. | RDR; AUT |

Use the requirement ID to join the three Section 2 views. A proposed relation is reviewed against the applicable
clause before implementation. Pending scope and contract decisions are resolved in their owning document and tracked
in the Risk and Decision Register. Its evidence links determine when a gate is closed.

Update the forward mappings when a requirement, policy, design or work item changes.

## 5. Maintenance

### 5.1 Update and reconciliation procedure

1. Identify a changed effective clause, policy, design contract or verification result by stable ID.
2. Inspect its upstream, design/delivery and verification rows and review the scope of each association.
3. Update affected links and their provenance alongside the changed authoritative document.
4. Reconcile release priorities, deferred items, pending grants and decision gates.
5. Update reverse indexes from the forward mappings and check orphaned or missing references.
6. Attach actual evidence through a Test Report or run artifact with build, environment and execution date.
7. Record owner decisions for changed scope or resolved acceptance gates.

### 5.2 Change and review history

| Version | Date | Description | Review status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial requirement mapping register | Approved |

### 5.3 Validation boundary

The document review checks 171 effective requirement IDs, priorities, three-view mapping completeness and navigation.
Requirement associations remain traceable by stable ID. These checks establish document consistency; semantic
completeness and actual implementation acceptance require review of each affected clause and its evidence.

## References

- [SRS](srs.md) — effective requirement and acceptance baseline.
- [Project Charter](../01-product/project-charter.md) — project objectives.
- [Business Requirements](../01-product/business-requirements.md) — business requirement register.
- [Business Rules](../01-product/business-rules.md) — effective policies and invariants.

## Appendix — Relationship Glossary

| Term | Interpretation |
| --- | --- |
| Agreed association | Relationship agreed in project planning |
| Recorded association | Relationship stated in an available downstream specification |
| Proposed association | Suggested relation requiring review before reliance |
| Cross-cutting relation | Behavior supporting several features or workflows |
| Pending evidence | Applicable verification lacks an accepted build-specific result |
| Deferred | Feature applies to a later approved release |

The current SRS links identify effective clauses. Planned downstream documents will provide their
implementation and verification details.
