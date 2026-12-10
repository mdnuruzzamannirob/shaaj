# SHAAJ — Requirements Traceability Matrix (RTM)

**Document ID:** SHAAJ-RTM-001
**Version:** 1.0
**Status:** Approved · [approval register](../../README.md#section-approved-documentation-baseline).
**Date:** 2026-12-10
**Owner:** Project owner / solo developer
**Repository:** `docs/02-requirements/traceability-matrix.md`
**Baseline:** SRS v1.1 and 19 approved foundational documents; original SHAAJ.md retained as historical evidence.

## Contents

- [SHAAJ — Requirements Traceability Matrix (RTM)](#shaaj--requirements-traceability-matrix-rtm)
  - [Contents](#contents)
  - [00 Document Control](#00-document-control)
  - [01 Scope and Method](#01-scope-and-method)
    - [1.1 Association inventory](#11-association-inventory)
    - [1.2 Interpretation and release applicability](#12-interpretation-and-release-applicability)
  - [02 Business Objective and Requirement Crosswalk](#02-business-objective-and-requirement-crosswalk)
  - [03 Functional Requirement Matrix](#03-functional-requirement-matrix)
    - [Functional upstream and analysis](#functional-upstream-and-analysis)
    - [Functional design and delivery](#functional-design-and-delivery)
    - [Functional verification associations](#functional-verification-associations)
  - [04 Non-functional Requirement Matrix](#04-non-functional-requirement-matrix)
    - [Non-functional upstream and analysis](#non-functional-upstream-and-analysis)
    - [Non-functional design and delivery](#non-functional-design-and-delivery)
    - [Non-functional verification associations](#non-functional-verification-associations)
  - [05 Data Requirement Matrix](#05-data-requirement-matrix)
    - [Data upstream and analysis](#data-upstream-and-analysis)
    - [Data design and delivery](#data-design-and-delivery)
    - [Data verification associations](#data-verification-associations)
  - [06 External Interface Requirement Matrix](#06-external-interface-requirement-matrix)
    - [External Interface upstream and analysis](#external-interface-upstream-and-analysis)
    - [External Interface design and delivery](#external-interface-design-and-delivery)
    - [External Interface verification associations](#external-interface-verification-associations)
  - [07 Cross-cutting Constraints and Critical Chains](#07-cross-cutting-constraints-and-critical-chains)
    - [7.1 Amendment targets and binding guard handoff](#71-amendment-targets-and-binding-guard-handoff)
    - [7.2 Critical chains (P relevance, not transitive proof)](#72-critical-chains-p-relevance-not-transitive-proof)
  - [08 Verification Coverage and Evidence](#08-verification-coverage-and-evidence)
    - [8.1 Test Plan handoff](#81-test-plan-handoff)
  - [09 Reverse Traceability and Gap Register](#09-reverse-traceability-and-gap-register)
    - [9.1 Derived backlog reverse index](#91-derived-backlog-reverse-index)
    - [9.2 API gap reverse index](#92-api-gap-reverse-index)
    - [9.3 Source scenario reverse index](#93-source-scenario-reverse-index)
    - [9.4 Orphan and gap disposition](#94-orphan-and-gap-disposition)
    - [9.5 Cross-document audit findings](#95-cross-document-audit-findings)
  - [10 Maintenance Change Control and Approval](#10-maintenance-change-control-and-approval)
    - [10.1 Static validation performed](#101-static-validation-performed)
  - [Appendix A Source Traceability](#appendix-a-source-traceability)
    - [BO → BREQ (§2.27)](#bo--breq-227)
    - [BR → software requirement (§3.39)](#br--software-requirement-339)
    - [BREQ → FR and verification (§3.40)](#breq--fr-and-verification-340)
    - [Refined BREQ → FR → UC (§4.57)](#refined-breq--fr--uc-457)
    - [Requirement → architecture (§5.56)](#requirement--architecture-556)
    - [Requirement → UX (§6.52)](#requirement--ux-652)
  - [Appendix B Association Provenance Anchors](#appendix-b-association-provenance-anchors)

<a id="section-00-document-control"></a>

## 00 Document Control

Look up a requirement ID to find its business objective, design references, backlog work and planned verification. The
SRS owns the requirement text and priority. Execution evidence belongs in the linked test records.

| Alias | Authoritative document (relative link) | Trace use |
| --- | --- | --- |
| DS | [05-design/design-system.md](../05-design/design-system.md) | token/component and accessibility handoff |
| UXD | [05-design/ui-ux-specification.md](../05-design/ui-ux-specification.md) | 56 view records, 14 UX scenarios |
| BRP | [01-product/business-rules.md](../01-product/business-rules.md) | BR, INV, amendment guard |
| BRD | [01-product/business-requirements.md](../01-product/business-requirements.md) | BREQ and BO links |
| CH | [01-product/project-charter.md](../01-product/project-charter.md) | BO and scope |
| DBD | [04-architecture/database-design.md](../04-architecture/database-design.md) | 70 dictionary headings and DR enforcement |
| SEC | [04-architecture/security-design.md](../04-architecture/security-design.md) | SEC controls and security verification |
| ENG | [04-architecture/engineering-standards.md](../04-architecture/engineering-standards.md) | engineering and verification gates |
| SDD | [04-architecture/software-design.md](../04-architecture/software-design.md) | module, driver and architecture links |
| API | [04-architecture/api-design.md](../04-architecture/api-design.md) | 124 operation IDs, 108 source rows and 20 gaps |
| PBL | [06-planning/product-backlog.md](../06-planning/product-backlog.md) | 101 work items and proposed acceptance associations |
| PMP | [06-planning/development-plan.md](../06-planning/development-plan.md) | release, iteration, quality and estimate authority |
| RDR | [06-planning/risk-and-decisions.md](../06-planning/risk-and-decisions.md) | open decisions, 24 proposed gate groups |
| SRS | [02-requirements/srs.md](srs.md) | 171 effective requirement IDs and 34 AC |
| UCS | [03-system-analysis/use-cases.md](../03-system-analysis/use-cases.md) | 32 UC and scenario index |
| AUT | [03-system-analysis/authorization.md](../03-system-analysis/authorization.md) | access conditions, candidate denial |
| SAD | [03-system-analysis/system-analysis.md](../03-system-analysis/system-analysis.md) | analysis context and exceptions |
| WFS | [03-system-analysis/workflows.md](../03-system-analysis/workflows.md) | lifecycle and recovery guards |
| ADR | [04-architecture/adr/README.md](../04-architecture/adr/README.md) | 26 architecture decisions; design choices, not runtime evidence |

SRC means the original SHAAJ.md transcript, retained outside the repository documentation tree at extraction time.
Physical line anchors refer to the source snapshot and are historical review aids; stable IDs/section names govern
maintenance. SRS effective clauses and BRP amendments supersede older text. AUT is the sole grant authority; RDR records
open decision dispositions.

<a id="section-01-scope-and-method"></a>

## 01 Scope and Method

| Register | Count | Disposition |
| --- | --- | --- |
| FR | 100 | 86 M / 11 S / 3 C; SRS release authority |
| NFR | 50 | Applicable to enabled scope; do not turn targets into achieved results |
| DR | 15 | Applicable persistence and data integrity; DR-015 underlying facts M even when reports disabled |
| EIR | 6 | Applicable adapter boundaries; simulation/sandbox only |
| BO | 8 | Original objectives |
| BREQ | 22 | 20 mapped to software scope; 021/022 deferred, no invented requirements |
| BR | 45 | Original rule authority, all included in grouped source mapping |
| INV | 30 | Proposed reverse links to original invariant IDs |
| UC | 32 | 99 FR direct source associations, FR-055 cross-cutting |
| AC / SA-TC / UX-TC | 34 / 18 / 14 | Original planned verification anchors; no executed tests |
| API operations / source rows | 124 / 108 | Distinct methods; source row != operation |
| UI logical views | 56 | 22 C / 26 A / 8 X; view != route |
| Backlog epics / items | 20 / 101 | 91 M / 7 S / 3 C; no item-level effort invented |
| CR | 8 | 25 FR + 2 DR targets; FR-094 separate supporting clause |
| API gaps / residual gates | 20 / 24 | Open or enhancement-gated, no auto closure |

### 1.1 Association inventory

These counts describe recorded associations, not verified completeness or runtime results. Explicit IDs and source
shorthand were reconciled, including FR-093/098 view references and FR-055 cross-cutting context. Every proposed
association remains subject to review; many-to-many links are not transitive proof.

| Association | Requirements with association | FR subset | Interpretation |
| --- | --- | --- | --- |
| BREQ-O | 104 | 92 | Original BREQ tables §3.40/4.57 |
| BR-O | 55 | 48 | Original rule mapping only |
| CR | 27 | 25 | Direct amendment target |
| UC | 100 | 100 | UCS FR index including cross-cutting |
| Module | 100 | 97 | Explicit SDD ownership-table association |
| API | 97 | 96 | Operation requirement field; 96 FR, not complete route coverage |
| API gap | 41 | 39 | Explicit EP-G requirement field |
| UI | 112 | 100 | Explicit view-level requirement fields (including manual shorthand resolution) |
| BL | 171 | 100 | PBL proposed trace fields |
| Verify-anchor | 91 | 62 | Focused planned AC/SA/UX association; curated |
| Source design | 15 | 6 | Original architecture subset expanded by requirement ID |
| Source UX | 18 | 12 | Original UX subset |
| DB-P | 115 | 100 | Proposed named table references for FR and DR; DR-014 fixture exception |

### 1.2 Interpretation and release applicability

**O** original explicit association; **R** recorded in an approved downstream document (including elaborated
relationships); **P** proposed association or verification focus; **X** shared/cross-cutting applicability; **N/A**
reasoned non-applicability to this dimension; **GAP** missing contract, design or evidence; **D** deferred. `—` means no
recorded link in that category, not evidence of non-applicability or a permission. CR-context links are amendment
context, not automatically binding to each row. BO links are derived through BREQ; they inherit the weakest relevant
provenance. P links are not transitive proof.

M FR = v1.0 mandatory; S FR = v1.1 planned; C FR = v1.2 planned, subject to formal release scope. NFR/DR/EIR apply to
enabled capabilities and mandatory supporting controls; DR-015 facts and FR-094 policy management are mandatory
independently of deferred reports/CMS. `v1.0 retained` is the original requirement baseline designation, NOT the
delivery release. Early COD slice is not MVP.

Each requirement has one upstream record, one design/delivery record and one verification record; join by stable ID.
Read the effective SRS clause and module notes, not only the verification focus. Recorded views and API operations do
not authorize actions. All evidence is **NE (not executed / evidence pending)**; no runtime pass, coverage percentage,
implementation status or release acceptance is asserted. For S/C rows NE additionally means deferred until enabled; it
is not a v1.0 test failure.

<a id="section-02-business-objective-and-requirement-crosswalk"></a>

## 02 Business Objective and Requirement Crosswalk

Original BO→BREQ and BR→requirement tables are preserved in Appendix A. BREQ-021 and BREQ-022 remain deferred without
invented software scope. The reverse BREQ index below is derived from the requirement records; proposed upstream
relevance is explicitly distinct from original source mappings.

| BREQ | BO (original) | Original requirement IDs | Proposed supporting IDs | Disposition |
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

<a id="section-03-functional-requirement-matrix"></a>

## 03 Functional Requirement Matrix

### Functional upstream and analysis

| Requirement / original and effective anchors | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| FR-001 (L2457; SRS L177) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-001; refined context: —; P WFS: WF-01 |
| FR-002 (L2458; SRS L178) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-002; refined context: —; P WFS: WF-01 |
| FR-003 (L2459; SRS L179) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-001; refined context: —; P WFS: WF-01 |
| FR-004 (L2460; SRS L180) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-002; refined context: —; P WFS: WF-01 |
| FR-005 (L2461; SRS L181) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-003; refined context: —; P WFS: WF-01 |
| FR-006 (L2462; SRS L182) | S / v1.1; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-018, BR-045 | CR: —; P: — | R: UC-003; refined context: —; P WFS: WF-01 |
| FR-007 (L2463; SRS L183) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: BR-016, BR-017; CR: —; P: — | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-01 |
| FR-008 (L2464; SRS L184) | M / v1.0; v1.0 retained | O: —; P: BREQ-004, BREQ-013; BO: BO-001, BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-002; refined context: —; P WFS: WF-01 |
| FR-009 (L2479; SRS L192) | M / v1.0; v1.0 retained | O: BREQ-001; P: —; BO: BO-001 | O: —; CR: —; P: BR-003, BR-004 | CR: —; P: — | R: UC-004; refined context: —; P WFS: WF-02 |
| FR-010 (L2480; SRS L193) | M / v1.0; v1.0 retained | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: BR-003, BR-004; CR: —; P: — | CR: —; P: — | R: UC-004; refined context: —; P WFS: WF-02 |
| FR-011 (L2481; SRS L194) | M / v1.0; v1.0 retained | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004, BR-007 | CR: —; P: — | R: UC-004; refined context: —; P WFS: WF-02 |
| FR-012 (L2482; SRS L195) | M / v1.0; v1.0 retained | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004 | CR: —; P: — | R: UC-004; refined context: UC-004; P WFS: WF-02 |
| FR-013 (L2483; SRS L196) | M / v1.0; v1.0 retained | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004, BR-009 | CR: —; P: — | R: UC-004; refined context: UC-004; P WFS: WF-02 |
| FR-014 (L2484; SRS L197) | M / v1.0; v1.0 retained | O: BREQ-001, BREQ-003; P: —; BO: BO-001, BO-003 | O: —; CR: —; P: BR-004 | CR: —; P: — | R: UC-004; refined context: UC-004; P WFS: WF-02 |
| FR-015 (L2485; SRS L198) | M / v1.0; v1.0 retained | O: BREQ-001, BREQ-002; P: —; BO: BO-001, BO-003 | O: BR-003, BR-004; CR: —; P: — | CR: —; P: — | R: UC-005; refined context: —; P WFS: WF-02 |
| FR-016 (L2486; SRS L199) | C / v1.2; v1.0 retained | O: BREQ-019; P: —; BO: BO-006, BO-008 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-013; refined context: UC-013; P WFS: WF-09 |
| FR-017 (L2506; SRS L207) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: BR-010, BR-011; CR: —; P: — | CR: —; P: INV-011 | R: UC-006; refined context: —; P WFS: WF-03 |
| FR-018 (L2507; SRS L208) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: BR-010; CR: —; P: — | CR: —; P: INV-011 | R: UC-006; refined context: —; P WFS: WF-03 |
| FR-019 (L2508; SRS L209) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-010, BR-011 | CR: —; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| FR-020 (L2509; SRS L210) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-005, BR-024 | CR: —; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| FR-021 (L2510; SRS L211) | M / v1.0; CR-006 | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: BR-010, BR-011; P: — | CR: INV-001, INV-002, INV-003, INV-004; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| FR-022 (L2511; SRS L212) | M / v1.0; CR-006 | O: BREQ-004; P: —; BO: BO-001 | O: BR-010; CR: BR-010, BR-011; P: — | CR: INV-001, INV-002, INV-003, INV-004; P: — | R: UC-006; refined context: —; P WFS: WF-03 |
| FR-023 (L2551; SRS L220) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: BR-016, BR-017; CR: —; P: — | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-04 |
| FR-024 (L2552; SRS L221) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: BR-018; CR: —; P: — | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-04 |
| FR-025 (L2553; SRS L222) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-018, BR-024 | CR: —; P: — | R: UC-007; refined context: —; P WFS: WF-04 |
| FR-026 (L2554; SRS L223) | S / v1.1; CR-005 | O: BREQ-004, BREQ-016; P: —; BO: BO-001, BO-006 | O: BR-034, BR-035; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-012, INV-020 | R: UC-007; refined context: UC-029; P WFS: WF-04 |
| FR-027 (L2555; SRS L224) | M / v1.0; CR-005 | O: BREQ-004; P: —; BO: BO-001 | O: BR-034, BR-035; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-012, INV-020 | R: UC-007; refined context: —; P WFS: WF-04 |
| FR-028 (L2556; SRS L225) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: BR-010, BR-011, BR-012, BR-013; CR: —; P: — | CR: —; P: INV-001, INV-002, INV-005, INV-006, INV-010, INV-011, INV-030 | R: UC-007; refined context: UC-007; P WFS: WF-04 |
| FR-029 (L2557; SRS L226) | M / v1.0; v1.0 retained | O: BREQ-004, BREQ-014; P: —; BO: BO-001, BO-004, BO-007 | O: BR-016, BR-017, BR-019, BR-020; CR: —; P: — | CR: —; P: INV-009, INV-010, INV-012, INV-016 | R: UC-007; refined context: UC-007, UC-020, UC-032; P WFS: WF-04 |
| FR-030 (L2558; SRS L227) | M / v1.0; v1.0 retained | O: BREQ-004; P: —; BO: BO-001 | O: —; CR: —; P: BR-017 | CR: —; P: INV-030 | R: UC-007; refined context: UC-007; P WFS: WF-04 |
| FR-031 (L2634; SRS L252) | M / v1.0; v1.0 retained | O: BREQ-005; P: —; BO: BO-002 | O: BR-027; CR: —; P: — | CR: —; P: — | R: UC-009; refined context: —; P WFS: WF-06 |
| FR-032 (L2635; SRS L253) | M / v1.0; v1.0 retained | O: BREQ-005; P: —; BO: BO-002 | O: —; CR: —; P: BR-025, BR-026 | CR: —; P: — | R: UC-008; refined context: —; P WFS: WF-05 |
| FR-033 (L2636; SRS L254) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-029; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-017 | R: UC-008, UC-024; refined context: —; P WFS: WF-05 |
| FR-034 (L2637; SRS L255) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-025, BR-026; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-013 | R: UC-008, UC-024; refined context: UC-008; P WFS: WF-05 |
| FR-035 (L2638; SRS L256) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-025, BR-026, BR-044; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-017, INV-018 | R: UC-008, UC-024; refined context: UC-008, UC-024, UC-027; P WFS: WF-05 |
| FR-036 (L2639; SRS L257) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: —; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: — | R: UC-008; refined context: —; P WFS: WF-05 |
| FR-037 (L2640; SRS L258) | M / v1.0; CR-001 | O: BREQ-005, BREQ-009; P: —; BO: BO-002, BO-004, BO-007 | O: BR-012, BR-013; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-006 | R: UC-008; refined context: UC-008; P WFS: WF-05 |
| FR-038 (L2641; SRS L259) | M / v1.0; v1.0 retained | O: BREQ-009; P: —; BO: BO-004, BO-007 | O: —; CR: —; P: BR-029, BR-044 | CR: —; P: INV-017, INV-021, INV-022 | R: UC-024; refined context: —; P WFS: WF-16 |
| FR-039 (L2642; SRS L260) | M / v1.0; CR-005 | O: BREQ-009; P: —; BO: BO-004, BO-007 | O: BR-028, BR-030, BR-044; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-017, INV-019, INV-020, INV-021, INV-025 | R: UC-027; refined context: UC-024, UC-027; P WFS: WF-19 |
| FR-040 (L2668; SRS L268) | M / v1.0; v1.0 retained | O: BREQ-007, BREQ-010; P: —; BO: BO-003, BO-004, BO-005 | O: —; CR: —; P: BR-045 | CR: —; P: INV-026 | R: UC-010; refined context: UC-010; P WFS: WF-07 |
| FR-041 (L2669; SRS L269) | M / v1.0; v1.0 retained | O: BREQ-007, BREQ-010; P: —; BO: BO-003, BO-004, BO-005 | O: —; CR: —; P: BR-045 | CR: —; P: INV-027 | R: UC-010; refined context: UC-010; P WFS: WF-07 |
| FR-042 (L2670; SRS L270) | M / v1.0; v1.0 retained | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: —; CR: —; P: BR-023, BR-045 | CR: —; P: — | R: UC-021; refined context: —; P WFS: WF-13 |
| FR-043 (L2671; SRS L271) | M / v1.0; CR-002 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-027; CR: BR-012, BR-013, BR-027; P: — | CR: INV-005, INV-006; P: INV-006 | R: UC-009, UC-021; refined context: UC-011, UC-021, UC-022; P WFS: WF-06 |
| FR-044 (L2672; SRS L272) | M / v1.0; CR-001 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-029; CR: BR-012, BR-013, BR-025, BR-026, BR-029; P: — | CR: INV-005, INV-006, INV-013, INV-017, INV-018; P: INV-013, INV-014 | R: UC-021; refined context: UC-011, UC-021, UC-022; P WFS: WF-05 |
| FR-045 (L2673; SRS L273) | M / v1.0; CR-003 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-021, BR-029; CR: BR-013, BR-021, BR-022, BR-023; P: — | CR: INV-014, INV-015; P: INV-013, INV-014, INV-015 | R: UC-022; refined context: UC-011, UC-021, UC-022; P WFS: WF-08 / WF-13 |
| FR-046 (L2674; SRS L274) | M / v1.0; CR-003 | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: BR-022, BR-023; CR: BR-013, BR-021, BR-022, BR-023; P: — | CR: INV-014, INV-015; P: INV-006, INV-014 | R: UC-011; refined context: UC-011, UC-021, UC-022; P WFS: WF-08 / WF-13 |
| FR-047 (L2675; SRS L275) | M / v1.0; v1.0 retained | O: BREQ-007; P: —; BO: BO-004, BO-005 | O: —; CR: —; P: BR-019, BR-020 | CR: —; P: — | R: UC-010; refined context: —; P WFS: WF-07 |
| FR-048 (L2676; SRS L276) | M / v1.0; v1.0 retained | O: BREQ-007, BREQ-014; P: —; BO: BO-004, BO-005, BO-007 | O: BR-021, BR-043; CR: —; P: — | CR: —; P: INV-029 | R: UC-022; refined context: UC-007, UC-020, UC-032; P WFS: WF-13 / WF-21 |
| FR-049 (L2705; SRS L284) | M / v1.0; v1.0 retained | O: BREQ-008; P: —; BO: BO-002 | O: —; CR: —; P: BR-018 | CR: —; P: — | R: UC-023; refined context: —; P WFS: WF-14 / WF-10 |
| FR-050 (L2706; SRS L285) | M / v1.0; v1.0 retained | O: BREQ-008; P: —; BO: BO-002 | O: —; CR: —; P: BR-021 | CR: —; P: INV-015 | R: UC-023; refined context: UC-023; P WFS: WF-14 |
| FR-051 (L2707; SRS L286) | M / v1.0; v1.0 retained | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-021 | CR: —; P: — | R: UC-023; refined context: UC-023; P WFS: WF-14 |
| FR-052 (L2708; SRS L287) | M / v1.0; v1.0 retained | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-021, BR-029 | CR: —; P: — | R: UC-023; refined context: UC-023; P WFS: WF-14 |
| FR-053 (L2709; SRS L288) | M / v1.0; v1.0 retained | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-010; refined context: UC-010, UC-023; P WFS: WF-14 |
| FR-054 (L2710; SRS L289) | M / v1.0; v1.0 retained | O: BREQ-008, BREQ-010; P: —; BO: BO-002, BO-003 | O: —; CR: —; P: BR-021, BR-029 | CR: —; P: INV-022 | R: UC-023; refined context: UC-023; P WFS: WF-15 |
| FR-055 (L2711; SRS L290) | M / v1.0; v1.0 retained | O: BREQ-010, BREQ-019; P: —; BO: BO-003, BO-006, BO-008 | O: —; CR: —; P: BR-045 | CR: —; P: — | X: UCS §8.1 cross-cutting: UC-001/002, UC-007–012, UC-021–027 (relevant events only; not direct one-to-one); P WFS: WF-21. Refined BREQ group UC-013 is context only, not wishlist behavior. |
| FR-056 (L2730; SRS L298) | M / v1.0; v1.0 retained | O: BREQ-011; P: —; BO: BO-003 | O: BR-036, BR-037; CR: —; P: — | CR: —; P: INV-023, INV-026 | R: UC-012; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| FR-057 (L2731; SRS L299) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-036, BR-037; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-023 | R: UC-012; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| FR-058 (L2732; SRS L300) | M / v1.0; v1.0 retained | O: BREQ-011; P: —; BO: BO-003 | O: —; CR: —; P: BR-036, BR-037, BR-045 | CR: —; P: — | R: UC-012; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| FR-059 (L2733; SRS L301) | M / v1.0; v1.0 retained | O: BREQ-011; P: —; BO: BO-003 | O: BR-039, BR-040; CR: —; P: — | CR: —; P: — | R: UC-025; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 |
| FR-060 (L2734; SRS L302) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-014, BR-015, BR-039, BR-040; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-008 | R: UC-026; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-18 |
| FR-061 (L2735; SRS L303) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-014, BR-015; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-008 | R: UC-026; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-18 |
| FR-062 (L2736; SRS L304) | M / v1.0; CR-004 | O: BREQ-011; P: —; BO: BO-003 | O: BR-038; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-024 | R: UC-026; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-18 |
| FR-063 (L2737; SRS L305) | M / v1.0; CR-004 | O: BREQ-009, BREQ-011; P: —; BO: BO-003, BO-004, BO-007 | O: BR-030, BR-039, BR-040; CR: BR-036, BR-037, BR-038, BR-039, BR-040; P: — | CR: INV-008, INV-023, INV-024, INV-025; P: INV-019, INV-025 | R: UC-027; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-19 |
| FR-064 (L2738; SRS L306) | M / v1.0; v1.0 retained | O: BREQ-011; P: —; BO: BO-003 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-012, UC-025; refined context: UC-012, UC-025, UC-026, UC-027; P WFS: WF-17 / WF-21 |
| FR-065 (L2759; SRS L314) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| FR-066 (L2760; SRS L315) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: —; CR: —; P: BR-003, BR-004 | CR: —; P: — | R: UC-018; refined context: —; P WFS: WF-11 |
| FR-067 (L2761; SRS L316) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: BR-007; CR: —; P: — | CR: —; P: — | R: UC-018; refined context: —; P WFS: WF-11 |
| FR-068 (L2762; SRS L317) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: —; CR: —; P: BR-009 | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| FR-069 (L2763; SRS L318) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| FR-070 (L2764; SRS L319) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: BR-005; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| FR-071 (L2765; SRS L320) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: —; CR: —; P: BR-003 | CR: —; P: — | R: UC-017; refined context: —; P WFS: WF-11 |
| FR-072 (L2766; SRS L321) | M / v1.0; v1.0 retained | O: BREQ-002; P: —; BO: BO-003 | O: BR-003, BR-004, BR-005; CR: —; P: — | CR: —; P: — | R: UC-017; refined context: UC-017; P WFS: WF-11 |
| FR-073 (L2767; SRS L322) | M / v1.0; v1.0 retained | O: BREQ-014; P: —; BO: BO-004, BO-007 | O: BR-006, BR-019, BR-020; CR: —; P: — | CR: —; P: INV-016 | R: UC-017; refined context: —; P WFS: WF-11 |
| FR-074 (L2779; SRS L330) | M / v1.0; v1.0 retained | O: BREQ-006; P: —; BO: BO-005 | O: BR-008, BR-009; CR: —; P: — | CR: —; P: INV-001, INV-002, INV-003, INV-004, INV-005 | R: UC-019; refined context: —; P WFS: WF-12 / WF-04 |
| FR-075 (L2780; SRS L331) | M / v1.0; v1.0 retained | O: BREQ-006; P: —; BO: BO-005 | O: —; CR: —; P: BR-014, BR-015 | CR: —; P: INV-007, INV-030 | R: UC-019; refined context: —; P WFS: WF-12 / WF-04 |
| FR-076 (L2781; SRS L332) | M / v1.0; v1.0 retained | O: BREQ-006; P: —; BO: BO-005 | O: BR-014, BR-015; CR: —; P: — | CR: —; P: INV-007, INV-030 | R: UC-020; refined context: —; P WFS: WF-12 / WF-04 |
| FR-077 (L2782; SRS L333) | M / v1.0; v1.0 retained | O: BREQ-006; P: —; BO: BO-005 | O: BR-008, BR-009; CR: —; P: — | CR: —; P: INV-001, INV-002, INV-003, INV-004 | R: UC-020; refined context: UC-019, UC-020, UC-023; P WFS: WF-12 / WF-04 |
| FR-078 (L2783; SRS L334) | M / v1.0; CR-002 | O: BREQ-006; P: —; BO: BO-005 | O: BR-012, BR-013; CR: BR-012, BR-013, BR-027; P: — | CR: INV-005, INV-006; P: INV-003, INV-005, INV-006, INV-030 | R: UC-011; refined context: UC-019, UC-020, UC-023; P WFS: WF-06 / WF-08 |
| FR-079 (L2784; SRS L335) | M / v1.0; v1.0 retained | O: BREQ-006; P: —; BO: BO-005 | O: —; CR: —; P: BR-012, BR-013 | CR: —; P: INV-003, INV-005, INV-006, INV-007, INV-015, INV-024, INV-030 | R: UC-023; refined context: UC-019, UC-020, UC-023; P WFS: WF-14 |
| FR-080 (L2785; SRS L336) | M / v1.0; v1.0 retained | O: BREQ-006, BREQ-014; P: —; BO: BO-004, BO-005, BO-007 | O: BR-014, BR-015, BR-043; CR: —; P: — | CR: —; P: INV-007, INV-029 | R: UC-019, UC-020; refined context: UC-007, UC-019, UC-020, UC-023, UC-032; P WFS: WF-12 |
| FR-081 (L2786; SRS L337) | S / v1.1; v1.0 retained | O: BREQ-006; P: —; BO: BO-005 | O: —; CR: —; P: BR-008, BR-009 | CR: —; P: — | R: UC-020; refined context: —; P WFS: WF-12 |
| FR-082 (L2864; SRS L345) | M / v1.0; v1.0 retained | O: BREQ-012; P: —; BO: BO-004 | O: BR-041, BR-042; CR: —; P: — | CR: —; P: INV-028 | R: UC-016; refined context: —; P WFS: WF-10 |
| FR-083 (L2865; SRS L346) | M / v1.0; v1.0 retained | O: BREQ-012; P: —; BO: BO-004 | O: —; CR: —; P: BR-041, BR-042 | CR: —; P: — | R: UC-031; refined context: UC-031; P WFS: WF-10 |
| FR-084 (L2866; SRS L347) | M / v1.0; CR-007 | O: BREQ-012; P: —; BO: BO-004 | O: BR-041, BR-042; CR: BR-041, BR-042, BR-043, BR-044, BR-045; P: — | CR: INV-026, INV-027, INV-028, INV-029; P: INV-028 | R: UC-031; refined context: UC-031; P WFS: WF-10 |
| FR-085 (L2867; SRS L348) | M / v1.0; CR-007 | O: BREQ-012, BREQ-013; P: —; BO: BO-004 | O: BR-022, BR-023, BR-041, BR-042; CR: BR-041, BR-042, BR-043, BR-044, BR-045; P: — | CR: INV-026, INV-027, INV-028, INV-029; P: INV-026, INV-027, INV-028 | R: UC-016, UC-031; refined context: UC-016, UC-031; P WFS: WF-10 |
| FR-086 (L2868; SRS L349) | M / v1.0; v1.0 retained | O: BREQ-012, BREQ-013; P: —; BO: BO-004 | O: BR-045; CR: —; P: — | CR: —; P: — | R: UC-028; refined context: —; P WFS: WF-10 |
| FR-087 (L2869; SRS L350) | S / v1.1; v1.0 retained | O: BREQ-012; P: —; BO: BO-004 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-028; refined context: —; P WFS: WF-10 |
| FR-088 (L2870; SRS L351) | M / v1.0; v1.0 retained | O: BREQ-012, BREQ-014; P: —; BO: BO-004, BO-007 | O: BR-043; CR: —; P: — | CR: —; P: INV-029 | R: UC-032; refined context: UC-007, UC-020, UC-032; P WFS: WF-10 |
| FR-089 (L2871; SRS L352) | M / v1.0; v1.0 retained | O: BREQ-012, BREQ-015; P: —; BO: BO-003, BO-004 | O: —; CR: —; P: BR-023, BR-041 | CR: —; P: — | R: UC-031; refined context: UC-015, UC-031; P WFS: WF-10 |
| FR-090 (L2899; SRS L360) | S / v1.1; v1.0 retained | O: BREQ-016; P: —; BO: BO-006 | O: BR-031, BR-032, BR-033; CR: —; P: — | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| FR-091 (L2900; SRS L361) | S / v1.1; v1.0 retained | O: BREQ-016; P: —; BO: BO-006 | O: BR-031, BR-032, BR-033, BR-034, BR-035; CR: —; P: — | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| FR-092 (L2901; SRS L362) | S / v1.1; v1.0 retained | O: BREQ-016; P: —; BO: BO-006 | O: —; CR: —; P: BR-031, BR-032 | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| FR-093 (L2902; SRS L363) | S / v1.1; v1.0 retained | O: BREQ-018; P: —; BO: BO-004, BO-006 | O: —; CR: —; P: BR-003, BR-004 | CR: —; P: — | R: UC-029; refined context: UC-029; P WFS: WF-20 |
| FR-094 (L2903; SRS L364) | M / v1.0; Phase 05 supporting clause | O: BREQ-015, BREQ-018; P: —; BO: BO-003, BO-004, BO-006 | O: —; CR: —; P: BR-023 | CR: —; P: — | R: UC-015, UC-029; refined context: UC-015, UC-029, UC-031; P WFS: WF-20 |
| FR-095 (L2904; SRS L365) | S / v1.1; CR-008 | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: INV-022 | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| FR-096 (L2905; SRS L366) | S / v1.1; CR-008 | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: — | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| FR-097 (L2906; SRS L367) | S / v1.1; CR-008 | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: INV-021, INV-022 | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| FR-098 (L2907; SRS L368) | C / v1.2; v1.0 retained | O: BREQ-017; P: —; BO: BO-007 | O: —; CR: —; P: BR-042, BR-045 | CR: —; P: — | R: UC-030; refined context: UC-030; P WFS: WF-20 |
| FR-099 (L2908; SRS L369) | M / v1.0; v1.0 retained | O: BREQ-012; P: —; BO: BO-004 | O: —; CR: —; P: BR-043, BR-045 | CR: —; P: INV-029 | R: UC-032; refined context: —; P WFS: WF-10 / WF-21 |
| FR-100 (L2909; SRS L370) | C / v1.2; v1.0 retained | O: BREQ-020; P: —; BO: BO-006 | O: —; CR: —; P: BR-045 | CR: —; P: — | R: UC-014; refined context: UC-014; P WFS: WF-09 |

### Functional design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| FR-001 | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope); R SEC: SEC-002 | R: API-001; gap: — | auth_tokens, customers, sessions, users | UI-C-011 | BL-011; RDR-G09 |
| FR-002 | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-004, API-005, API-006; gap: — | auth_tokens, customers, sessions, users | UI-C-010 | BL-012; RDR-G09 |
| FR-003 | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-002, API-003; gap: — | auth_tokens, customers, sessions, users | UI-C-011, UI-X-001 | BL-011; RDR-G09 |
| FR-004 | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-007, API-008; gap: — | auth_tokens, customers, sessions, users | UI-C-012 | BL-013; RDR-G09 |
| FR-005 | R: Customers; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-013, API-014; gap: — | customers, users | UI-C-013 | BL-014; RDR-G09 |
| FR-006 | R: Customers; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-015, API-016, API-017, API-018; gap: — | customer_addresses | UI-C-014 | BL-092; RDR-G09 |
| FR-007 | R: —; P: SDD §05/06; consult domain ownership, SDD §06 Checkout / Identity; guest checkout and proof boundary; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-037; gap: — | carts, guest_order_grants, order_addresses, orders | UI-C-007, UI-C-011 | BL-042; RDR-G09 |
| FR-008 | R: Identity; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-006, API-008, API-009; gap: — | sessions, users | UI-C-010, UI-C-013, UI-X-006 | BL-013; RDR-G09 |
| FR-009 | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-027; gap: — | collections, product_media, products | UI-C-001, UI-C-020 | BL-031; RDR-G06, RDR-G20 |
| FR-010 | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-019, API-022, API-023; gap: — | categories, products, variants | UI-C-002 | BL-032; RDR-G06, RDR-G20 |
| FR-011 | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-024, API-025; gap: — | collections, product_collections, products | UI-C-003 | BL-032; RDR-G06, RDR-G20 |
| FR-012 | R: Catalog; P: —; P ADR: ADR-021 | R: API-026; gap: — | attribute_values, products, stock_balances, variant_attribute_values, variants | UI-C-004 | BL-033; RDR-G06, RDR-G20 |
| FR-013 | R: Catalog; P: —; P ADR: ADR-021 | R: API-019, API-023, API-025, API-026; gap: — | attribute_values, products, stock_balances, variant_attribute_values, variants | UI-C-002, UI-C-003, UI-C-004 | BL-034; RDR-G06, RDR-G20 |
| FR-014 | R: Catalog; P: —; P ADR: ADR-021 | R: API-019, API-023, API-025, API-026; gap: — | attribute_values, products, stock_balances, variant_attribute_values, variants | UI-C-002, UI-C-003, UI-C-004 | BL-034; RDR-G06, RDR-G20 |
| FR-015 | R: Catalog; P: —; P ADR: ADR-003, ADR-010 | R: API-020, API-021; gap: — | product_media, products, size_guides, stock_balances, variants | UI-C-005 | BL-035, BL-036; RDR-G06, RDR-G20 |
| FR-016 | R: —; P: SDD §05; Customers / Cart (wishlist candidate); P ADR: ADR-003, ADR-010 | R: —; gap: EP-G14; D (enhancement only) | wishlist_items | UI-C-019 | BL-099; RDR-G23 |
| FR-017 | R: Cart; P: —; P ADR: ADR-019 | R: API-031; gap: — | cart_items, carts, variants | UI-C-005, UI-C-006 | BL-037, BL-038; RDR-G04, RDR-G10 |
| FR-018 | R: Cart; P: —; P ADR: ADR-019 | R: API-032, API-033; gap: — | cart_items, carts, variants | UI-C-006 | BL-037, BL-038; RDR-G04, RDR-G10 |
| FR-019 | R: Cart; P: —; P ADR: ADR-019 | R: API-032, API-033, API-034; gap: — | cart_items, carts, variants | UI-C-006 | BL-037; RDR-G04, RDR-G10 |
| FR-020 | R: Cart; P: —; P ADR: ADR-019 | R: API-030, API-031, API-032, API-033, API-034; gap: — | cart_items, carts, variants | UI-C-006 | BL-037, BL-038; RDR-G04, RDR-G10 |
| FR-021 | R: Cart; P: —; P ADR: ADR-019 | R: API-004, API-030, API-035; gap: — | cart_items, cart_merges, carts, stock_balances, variants | UI-C-006, UI-C-010 | BL-037, BL-039; RDR-G04, RDR-G10 |
| FR-022 | R: Cart; P: —; P ADR: ADR-019 | R: API-004, API-035; gap: — | cart_items, cart_merges, carts, stock_balances, variants | UI-C-006, UI-C-010 | BL-038, BL-039; RDR-G04, RDR-G10 |
| FR-023 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036, API-037; gap: — | carts, order_addresses, orders | UI-C-007 | BL-042; RDR-G04, RDR-G10 |
| FR-024 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036, API-037; gap: — | carts, order_addresses, orders | UI-C-007 | BL-040, BL-042; RDR-G04, RDR-G10 |
| FR-025 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-029, API-036, API-037; gap: — | delivery_zone_areas, delivery_zones | UI-C-007 | BL-040; RDR-G04, RDR-G10 |
| FR-026 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036; gap: — | coupon_usages, coupons, order_items | UI-C-007 | BL-095; RDR-G04, RDR-G10 |
| FR-027 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-036, API-037; gap: — | order_addresses, order_items, orders | UI-C-007 | BL-041; RDR-G04, RDR-G10 |
| FR-028 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-037; gap: — | order_items, orders, reservations, stock_balances, stock_movements | UI-C-007 | BL-028, BL-043; RDR-G04, RDR-G10 |
| FR-029 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019 | R: API-037; gap: — | order_addresses, order_items, orders | UI-C-007, UI-C-009 | BL-043, BL-052; RDR-G04, RDR-G10 |
| FR-030 | R: Checkout; P: —; P ADR: ADR-007, ADR-008, ADR-009, ADR-019; R SEC: SEC-007 | R: API-037; gap: — | idempotency_records, orders, reservations | UI-C-007, UI-C-009 | BL-044; RDR-G04, RDR-G10 |
| FR-031 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-037; gap: — | orders, payment_attempts, payments | UI-C-007 | BL-045; RDR-G11, RDR-G12 |
| FR-032 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-037, API-041; gap: EP-G09 | orders, payment_attempts, payments | UI-C-007, UI-C-008 | BL-046, BL-048; RDR-G11, RDR-G12 |
| FR-033 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-037, API-041, API-042, API-079, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008 | BL-047, BL-049; RDR-G11, RDR-G12 |
| FR-034 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019; R SEC: SEC-011 | R: API-041, API-042, API-080, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-047, BL-049; RDR-G11, RDR-G12 |
| FR-035 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-041, API-080, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-049, BL-080; RDR-G11, RDR-G12 |
| FR-036 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-041; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-049, BL-050; RDR-G11, RDR-G12 |
| FR-037 | R: Payments; P: —; P ADR: ADR-014, ADR-015, ADR-019 | R: API-041, API-042, API-080, API-083, API-084, API-121; gap: EP-G20 | background_jobs, financial_transactions, integration_inbox, payment_attempts, payments, reconciliation_cases | UI-A-013, UI-C-008, UI-X-005 | BL-050; RDR-G11, RDR-G12 |
| FR-038 | R: Finance; P: —; P ADR: ADR-007, ADR-009, ADR-019 | R: API-079, API-080, API-081, API-082, API-083, API-084, API-122; gap: EP-G02 | financial_transactions, reconciliation_cases, settlement_allocations, settlements | UI-A-015, UI-X-005 | BL-062; RDR-G13, RDR-G15 |
| FR-039 | R: Finance; P: —; P ADR: ADR-007, ADR-009, ADR-019 | R: API-040, API-074, API-085, API-086, API-087; gap: EP-G13 | financial_transactions, order_items, refund_obligations, refunds | UI-A-014, UI-X-005 | BL-071, BL-072, BL-073; RDR-G13, RDR-G15 |
| FR-040 | R: Orders; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope); R SEC: SEC-004 | R: API-038, API-039; gap: — | order_addresses, order_items, orders | UI-C-015, UI-C-016 | BL-053; RDR-G09, RDR-G13 |
| FR-041 | R: Orders; P: —; P ADR: ADR-011, ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-043, API-044, API-045; gap: EP-G09 | auth_tokens, guest_order_grants, orders | UI-C-017 | BL-054; RDR-G09, RDR-G13 |
| FR-042 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-069, API-070; gap: — | order_status_history, orders | UI-A-010 | BL-055; RDR-G09, RDR-G13 |
| FR-043 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-071; gap: — | background_jobs, order_status_history, orders, payments, reservations | UI-A-011 | BL-045, BL-051; RDR-G09, RDR-G13 |
| FR-044 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-042, API-080, API-084, API-121; gap: EP-G20 | background_jobs, order_status_history, orders, payments, reservations | UI-A-011, UI-A-013, UI-C-008, UI-X-005 | BL-047, BL-049, BL-050; RDR-G09, RDR-G13 |
| FR-045 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-072, API-073, API-075, API-077; gap: EP-G11 | order_status_history, orders, refund_obligations, reservations, shipments, stock_balances | UI-A-011 | BL-056, BL-057, BL-059, BL-061; RDR-G09, RDR-G13 |
| FR-046 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-040, API-074, API-075; gap: EP-G09 | order_status_history, orders, refund_obligations, reservations, shipments, stock_balances | UI-A-011, UI-C-016 | BL-056; RDR-G09, RDR-G13 |
| FR-047 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-038, API-039, API-045; gap: EP-G10 | order_addresses, order_items, orders, payments | UI-A-011, UI-C-009 | BL-052; RDR-G09, RDR-G13 |
| FR-048 | R: Orders; P: —; P ADR: ADR-009, ADR-012 | R: API-070; gap: — | order_status_history | UI-A-011 | BL-056, BL-057, BL-059, BL-061; RDR-G09, RDR-G13 |
| FR-049 | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-029, API-103, API-104; gap: EP-G06 | business_settings, delivery_zone_areas, delivery_zones | UI-A-012, UI-A-025 | BL-040, BL-076; RDR-G13, RDR-G16 |
| FR-050 | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-076; gap: — | shipment_addresses, shipment_items, shipments | UI-A-012 | BL-058; RDR-G13, RDR-G16 |
| FR-051 | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-076; gap: — | shipment_addresses, shipment_items, shipments | UI-A-012 | BL-058; RDR-G13, RDR-G16 |
| FR-052 | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-078, API-122; gap: — | integration_inbox, shipments, tracking_events | UI-A-012 | BL-060; RDR-G13, RDR-G16 |
| FR-053 | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-039, API-045; gap: EP-G10 | integration_inbox, shipments, tracking_events | UI-A-012, UI-C-016 | BL-054, BL-060; RDR-G13, RDR-G16 |
| FR-054 | R: Fulfillment; P: —; P ADR: ADR-016, ADR-019 | R: API-078, API-122; gap: EP-G11 | integration_inbox, shipments, tracking_events | UI-A-012, UI-X-005 | BL-060, BL-061; RDR-G13, RDR-G16 |
| FR-055 | R: Notifications; P: —; P ADR: ADR-017, ADR-018, ADR-019 | N/A public route; GAP EP-G17 internal durable notification contract | background_jobs, notifications, outbox_events | UI-C-009 | BL-063; RDR-G12 |
| FR-056 | R: After-sales; P: —; P ADR: ADR-012, ADR-020 | R: API-046; gap: EP-G09 | order_items, return_evidence, return_items, return_requests | UI-C-016, UI-C-018 | BL-064; RDR-G14, RDR-G15 |
| FR-057 | R: After-sales; P: —; P ADR: ADR-012, ADR-020 | R: API-046, API-090; gap: EP-G12 | order_items, return_evidence, return_items, return_requests | UI-C-018 | BL-064; RDR-G14, RDR-G15 |
| FR-058 | R: After-sales, Media; P: —; P ADR: ADR-012, ADR-020 | R: API-046; gap: EP-G03 | order_items, return_evidence, return_items, return_requests | UI-C-018 | BL-064, BL-065; RDR-G14, RDR-G15 |
| FR-059 | R: After-sales; P: —; P ADR: ADR-012, ADR-020 | R: API-088, API-089, API-090, API-091; gap: — | order_items, return_evidence, return_items, return_requests | UI-A-016 | BL-066; RDR-G14, RDR-G15 |
| FR-060 | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-092, API-093; gap: EP-G12 | inventory_dispositions, return_inspections, return_items, stock_balances, stock_movements | UI-A-016 | BL-067; RDR-G14, RDR-G15 |
| FR-061 | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-093; gap: — | inventory_dispositions, return_inspections, return_items, stock_balances, stock_movements | UI-A-016 | BL-068; RDR-G14, RDR-G15 |
| FR-062 | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-094, API-095; gap: EP-G12 | exchanges, reservations, return_items, shipments, variants | UI-A-016 | BL-069, BL-070; RDR-G14, RDR-G15 |
| FR-063 | R: After-sales, Finance; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-085, API-086, API-087; gap: EP-G13 | financial_transactions, refund_obligations, refunds, return_items | UI-A-014, UI-A-016, UI-X-005 | BL-071, BL-072, BL-073; RDR-G14, RDR-G15 |
| FR-064 | R: After-sales; P: —; P ADR: ADR-008, ADR-009, ADR-019 | R: API-047, API-088, API-089; gap: EP-G12 | notifications, outbox_events, return_requests | UI-A-016, UI-C-016, UI-C-018 | BL-063, BL-066, BL-070; RDR-G14, RDR-G15 |
| FR-065 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-048, API-049, API-050, API-051; gap: — | products | UI-A-003, UI-A-004 | BL-020; RDR-G06, RDR-G07, RDR-G17 |
| FR-066 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-058, API-059, API-060; gap: — | categories | UI-A-005 | BL-018; RDR-G06, RDR-G07, RDR-G17 |
| FR-067 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-061, API-062, API-063; gap: — | collections, product_collections | UI-A-006 | BL-019; RDR-G06, RDR-G07, RDR-G17 |
| FR-068 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-055, API-056, API-057; gap: EP-G05 | attribute_values, attributes, variant_attribute_values, variants | UI-A-007 | BL-021; RDR-G06, RDR-G07, RDR-G17 |
| FR-069 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-055, API-056, API-057; gap: — | attribute_values, attributes, variant_attribute_values, variants | UI-A-007 | BL-021; RDR-G06, RDR-G07, RDR-G17 |
| FR-070 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-050, API-051, API-055, API-056, API-057; gap: EP-G05 | variants | UI-A-004, UI-A-007 | BL-023; RDR-G06, RDR-G07, RDR-G17 |
| FR-071 | R: Catalog, Media; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-050, API-051, API-068; gap: EP-G04 | media_assets, product_media, size_guides | UI-A-004 | BL-022, BL-023; RDR-G06, RDR-G07, RDR-G17 |
| FR-072 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-052; gap: — | order_items, product_media, products, variants | UI-A-004 | BL-024; RDR-G06, RDR-G07, RDR-G17 |
| FR-073 | R: Catalog; P: —; P ADR: ADR-005, ADR-006, ADR-012 | R: API-053, API-054; gap: — | order_items, product_media, products, variants | UI-A-003, UI-A-004 | BL-024; RDR-G06, RDR-G07, RDR-G17 |
| FR-074 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-021, API-064; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-025, BL-026, BL-028; RDR-G04, RDR-G05 |
| FR-075 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-066; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-025; RDR-G04, RDR-G05 |
| FR-076 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-067; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-027; RDR-G04, RDR-G05 |
| FR-077 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-037, API-067; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-027, BL-028; RDR-G04, RDR-G05 |
| FR-078 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-040, API-074, API-075; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-029, BL-050, BL-051; RDR-G04, RDR-G05 |
| FR-079 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-077, API-095; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-008 | BL-029, BL-059; RDR-G04, RDR-G05 |
| FR-080 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-065, API-066, API-067; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-009 | BL-025, BL-026, BL-027, BL-029, BL-068; RDR-G04, RDR-G05 |
| FR-081 | R: Inventory; P: —; P ADR: ADR-008, ADR-009, ADR-019, ADR-025 | R: API-064, API-118; gap: — | inventory_dispositions, reservations, stock_balances, stock_movements | UI-A-009 | BL-093; RDR-G04, RDR-G05 |
| FR-082 | R: Identity; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT §§04,06–10; SEC §§04–08,11 (applicable scope); R SEC: SEC-003 | R: API-005, API-006, API-010, API-011, API-012; gap: EP-G08 | mfa_credentials, mfa_recovery_codes, sessions, staff_profiles, users | UI-A-001, UI-X-002 | BL-015; RDR-G07, RDR-G08, RDR-G09 |
| FR-083 | R: Governance; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-098, API-099, API-100; gap: — | audit_logs, permissions, privileged_approvals, role_permissions, roles, sessions, staff_profiles, user_roles, users | UI-A-023 | BL-017; RDR-G07, RDR-G08, RDR-G09 |
| FR-084 | R: Access Control, Governance; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-101, API-102, API-106, API-107; gap: EP-G07 | audit_logs, permissions, privileged_approvals, role_permissions, roles, sessions, staff_profiles, user_roles, users | UI-A-023, UI-A-024, UI-X-004 | BL-017; RDR-G07, RDR-G08, RDR-G09 |
| FR-085 | R: Access Control, Governance; P: —; P ADR: ADR-011, ADR-012, ADR-013; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-005, API-006, API-010, API-011, API-012, API-101, API-102, API-106, API-107; gap: EP-G07, EP-G08 | audit_logs, permissions, privileged_approvals, role_permissions, roles, sessions, staff_profiles, user_roles, users | UI-A-001, UI-A-002, UI-A-023, UI-A-024, UI-X-002, UI-X-003, UI-X-004, UI-X-006 | BL-016, BL-074; RDR-G07, RDR-G08, RDR-G09 |
| FR-086 | R: Customers, Governance; P: —; P ADR: ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-096, API-097; gap: — | customers, orders, users | UI-A-017, UI-A-018 | BL-075; RDR-G07, RDR-G18 |
| FR-087 | R: Customers, Governance; P: —; P ADR: ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: —; gap: EP-G15; D (enhancement only) | customer_notes | UI-A-018 | BL-094; RDR-G07, RDR-G18 |
| FR-088 | R: Governance; P: —; P ADR: ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope); R SEC: SEC-016 | R: API-105; gap: — | audit_logs | UI-A-026 | BL-078; RDR-G07, RDR-G18 |
| FR-089 | R: Governance; P: —; P ADR: ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-103, API-104; gap: — | business_settings | UI-A-025 | BL-076; RDR-G07, RDR-G18 |
| FR-090 | R: Promotions; P: —; P ADR: ADR-007, ADR-012 | R: API-108, API-109, API-110; gap: — | coupon_usages, coupons | UI-A-019 | BL-095; RDR-G23 |
| FR-091 | R: Promotions; P: —; P ADR: ADR-007, ADR-012 | R: API-108, API-109, API-110; gap: — | coupon_usages, coupons | UI-A-019 | BL-095; RDR-G23 |
| FR-092 | R: Promotions; P: —; P ADR: ADR-007, ADR-012 | R: API-111, API-112, API-113; gap: — | campaigns, collections | UI-A-006, UI-A-020 | BL-096; RDR-G23 |
| FR-093 | R: Content; P: —; P ADR: ADR-007, ADR-012 | R: API-114, API-115, API-116; gap: EP-G19 | banners, products | UI-A-021 | BL-097; RDR-G23 |
| FR-094 | R: Content; P: —; P ADR: ADR-007, ADR-012; mandatory policy management independent of optional CMS; R SEC: SEC-008 | R: API-028; gap: EP-G01 | content_pages | UI-A-021, UI-C-001, UI-C-020, UI-C-021, UI-C-022 | BL-077; RDR-G16 |
| FR-095 | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-117, API-118; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-002, UI-A-022 | BL-098; RDR-G15, RDR-G23 |
| FR-096 | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-117, API-118, API-119; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-002, UI-A-022 | BL-098; RDR-G15, RDR-G23 |
| FR-097 | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-117, API-119; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-002, UI-A-022 | BL-098; RDR-G15, RDR-G23 |
| FR-098 | R: Reporting; P: —; P ADR: ADR-007, ADR-025 | R: API-120; gap: EP-G18 | financial_transactions, order_items, orders, refunds, settlements, stock_balances, stock_movements | UI-A-022 | BL-100; RDR-G15, RDR-G23 |
| FR-099 | R: Governance; P: —; P ADR: ADR-012; AUT §§04,06–10; SEC §§04–08,11 (applicable scope) | R: API-105; gap: — | audit_logs | UI-A-026 | BL-078; RDR-G07, RDR-G18 |
| FR-100 | R: —; P: SDD §05; Catalog / customer review moderation (candidate); P ADR: ADR-012 | R: —; gap: EP-G16; D (enhancement only) | order_items, product_reviews | UI-C-005 | BL-101; RDR-G23 |

### Functional verification associations

Scenario anchors are original identifiers with proposed focused relationships; AC-003 is the source-example
reconstruction. Absence of an anchor does not waive testing. P intents supplement the entire effective SRS clause and
linked item acceptance, including negative/boundary tests. NE is the initial evidence state.

| Requirement | Original scenario anchors (P association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| FR-001 | — | Unique email; duplicate/invalid registration rejected; account remains unverified until proof. | NE; test/run ID pending |
| FR-002 | — | Valid login/logout and wrong credential; rotate/revoke session; verify audience and rate limits. | NE; test/run ID pending |
| FR-003 | — | Valid, expired, replayed and wrong-account email proof; no unverified activation. | NE; test/run ID pending |
| FR-004 | — | Generic recovery response; single-use expiring token; reset revokes applicable sessions. | NE; test/run ID pending |
| FR-005 | — | Read/edit own profile; reject foreign account and disallowed fields. | NE; test/run ID pending |
| FR-006 | — | Add/update/delete own saved addresses; foreign address denied; checkout works without saved address feature. | NE; D until enabled |
| FR-007 | AC-005, UX-TC-003 | Guest order with required contact and terms; no account forced; post-placement access requires order-specific proof. | NE; test/run ID pending |
| FR-008 | — | Change password with current credential; old sessions invalidated; reject invalid or stale authorization. | NE; test/run ID pending |
| FR-009 | — | Public homepage navigation, featured published content and fallback when optional CMS disabled. | NE; test/run ID pending |
| FR-010 | — | Category listing exposes only published eligible products; unknown category/empty state. | NE; test/run ID pending |
| FR-011 | — | Collection membership including multi-collection product; unpublished products hidden. | NE; test/run ID pending |
| FR-012 | UX-TC-001 | Name/keyword search, empty results, pagination and no draft exposure. | NE; test/run ID pending |
| FR-013 | UX-TC-001 | Combined size/color/availability applies to same eligible SKU; price and category boundaries. | NE; test/run ID pending |
| FR-014 | UX-TC-001 | Ascending/descending price and newest arrival; stable pagination and tie handling subject to API decision. | NE; test/run ID pending |
| FR-015 | AC-002, UX-TC-002 | Published details and variant stock; zero-stock product visible but purchase disabled; no draft direct URL. | NE; test/run ID pending |
| FR-016 | — | Authenticated own wishlist add/remove; duplicate harmless and feature disabled at v1.0. | NE; D until enabled |
| FR-017 | AC-002 | Add eligible variant and quantity; reject invalid/unavailable SKU; no inventory reservation. | NE; test/run ID pending |
| FR-018 | — | Update quantity within stock; zero/invalid/excess handling per API; no inventory reservation. | NE; test/run ID pending |
| FR-019 | — | Remove item and clear cart; ownership and replay; no stock effect. | NE; test/run ID pending |
| FR-020 | AC-004 | Recompute merchandise subtotal from current server prices; no stale or client-authoritative total. | NE; test/run ID pending |
| FR-021 | SA-TC-014 | Reload/persist carts; atomic idempotent login merge; forced failure preserves both originals. | NE; test/run ID pending |
| FR-022 | AC-002, AC-004, SA-TC-014 | Sum same SKU, cap at stock, remove unpublished/unavailable, apply current prices and notify; revalidate checkout separately; no reserve. | NE; test/run ID pending |
| FR-023 | AC-005, UX-TC-003 | Guest/account checkout valid paths; unauthenticated guest cannot read unrelated order; no optional address dependency. | NE; test/run ID pending |
| FR-024 | AC-005 | Required fields including email/mobile/terms; invalid district/area/contact rejected; optional instructions preserved. | NE; test/run ID pending |
| FR-025 | AC-006, UX-TC-004 | Serviceable zone charge from configured area; Dhaka/outside default; reject unsupported area; calendar/zone decisions open. | NE; test/run ID pending |
| FR-026 | AC-027, AC-028, SA-TC-012 | Enabled coupon eligibility and exact minor-unit half-up/largest-remainder allocation with stable tie; disabled no application. | NE; D until enabled |
| FR-027 | AC-004, AC-006, AC-028, UX-TC-004 | Itemized authoritative payable and snapshot reconciliation; price change requires reconfirmation; promotions disabled still works. | NE; test/run ID pending |
| FR-028 | AC-003, AC-004, AC-007, SA-TC-001 | Real PostgreSQL final-stock race and all-lines rollback; exactly one winner at stock one; no negative stock. | NE; test/run ID pending |
| FR-029 | AC-017 | Unique order number, immutable names/SKU/attributes/prices/discounts/address and cost after edits. | NE; test/run ID pending |
| FR-030 | AC-007, SA-TC-002, SA-TC-003 | Same submission/key/payload yields one order and reservation; changed payload conflict; retry after uncertain response. | NE; test/run ID pending |
| FR-031 | AC-008, UX-TC-003 | Valid simulated COD placement and confirmation; payment unpaid until verified collection; no live transaction. | NE; test/run ID pending |
| FR-032 | AC-009 | Mock/sandbox online attempt, independent verification and unknown recovery; live mode disabled. | NE; test/run ID pending |
| FR-033 | AC-010, SA-TC-005 | Distinct attempt and order/amount/currency refs; genuine late/excess payment retained separately from duplicate. | NE; test/run ID pending |
| FR-034 | AC-009, AC-011, SA-TC-004, UX-TC-005 | Verify provider identity, order, amount/currency; forged redirect and mismatch cannot confirm. | NE; test/run ID pending |
| FR-035 | AC-010, SA-TC-005 | Duplicate event one transaction; distinct genuine excess recorded and escalated; concurrent replay safe. | NE; test/run ID pending |
| FR-036 | UX-TC-005 | Definitive failed retry within remaining original 15 min only; unknown/expired blocked pending reconciliation/recovery. | NE; test/run ID pending |
| FR-037 | AC-012, AC-013, SA-TC-004, SA-TC-006, UX-TC-005 | 15 min initiation cutoff, 5 min reconciliation, 60 min escalation; timeout alone no release; definitive eligible release once. | NE; test/run ID pending |
| FR-038 | — | Authorized verified COD collection and courier settlement independently reconciled; duplicate/mismatch and unresolved scope gates. | NE; test/run ID pending |
| FR-039 | AC-013, AC-020, AC-025, AC-026, SA-TC-005, SA-TC-012, SA-TC-013, UX-TC-012 | Full/partial refund original net units, pending cap and shipping policy; concurrent cap, unknown retry no duplicate; residual rule open. | NE; test/run ID pending |
| FR-040 | AC-018 | Authenticated own order list/detail and immutable history; foreign order and sensitive projection denied. | NE; test/run ID pending |
| FR-041 | AC-019, UX-TC-006 | Verified guest order-specific proof; guessed order/email, expired/replayed token and foreign resource denied. | NE; test/run ID pending |
| FR-042 | — | Authorized order list, search and filter with scoped projection; reject unauthorized access; no optional analytics substitution. | NE; test/run ID pending |
| FR-043 | AC-008, SA-TC-007, UX-TC-010 | COD confirmed only after verification; payment unpaid; pending 24 h expiry vs confirmation race. | NE; test/run ID pending |
| FR-044 | AC-009, AC-011, AC-013, SA-TC-005 | Verified late success preserve allocation or recover only if eligible and stock; terminal cancelled never reopen; refund obligation otherwise. | NE; test/run ID pending |
| FR-045 | AC-015, AC-016, SA-TC-008, SA-TC-009, UX-TC-010 | Allowed state transitions and immutable history; reject Pending to Delivered and cross-domain inferred state. | NE; test/run ID pending |
| FR-046 | AC-014, SA-TC-008, SA-TC-009 | Pre-pack eligible cancellation; manager-only packed exception, resolved booking and safe payment, no handover; cancel/dispatch race. | NE; test/run ID pending |
| FR-047 | — | Generate receipt with immutable purchased items and itemized financial summary; authorized retrieval and no tax-invoice compliance claim. | NE; test/run ID pending |
| FR-048 | — | Preserve timestamp, actor and reason for order status changes; reject history tampering and verify rollback with transition. | NE; test/run ID pending |
| FR-049 | AC-006 | Authorized delivery area and charge edit; invalid area/rate rejected; quoted snapshot unchanged. | NE; test/run ID pending |
| FR-050 | AC-033, UX-TC-010 | Packed eligible shipment booking; unknown response lookup; no second active original outbound; no stock consumption at booking. | NE; test/run ID pending |
| FR-051 | AC-033 | Record courier/consignment/tracking identity and preserve history; duplicate refs and malformed evidence rejected. | NE; test/run ID pending |
| FR-052 | AC-032, SA-TC-011 | Verified authorized/manual status event; stale event cannot regress delivery; event replay safe. | NE; test/run ID pending |
| FR-053 | UX-TC-006 | Own/verified guest tracking; no leaked third-party/private metadata; unknown state accurately shown. | NE; test/run ID pending |
| FR-054 | AC-032, SA-TC-011 | Failed delivery, reattempt or RTO receipt evidence and inspection; no repeated consumption or false delivered state. | NE; test/run ID pending |
| FR-055 | SA-TC-017 | Significant order/shipment event creates durable notification; dedupe, failure retry; committed order not rolled back. | NE; test/run ID pending |
| FR-056 | AC-021, UX-TC-007 | Eligible owned delivered item request; reject unrelated order/item and ineligible quantity. | NE; test/run ID pending |
| FR-057 | AC-021, AC-022, UX-TC-007 | Seven elapsed-day boundary, overlapping active requests and released rejection/cancellation; exception routed to authorized review. | NE; test/run ID pending |
| FR-058 | — | Reason, quantity and private supporting evidence; type/size/ownership validation and authorized retrieval. | NE; test/run ID pending |
| FR-059 | UX-TC-011 | Scoped approve/reject with reason and valid state; no early replacement allocation or unapproved reviewer authority. | NE; test/run ID pending |
| FR-060 | AC-023, SA-TC-016 | Record physical receipt and inspection; rejected reason, disputes handled by authorized review; allocate only after success. | NE; test/run ID pending |
| FR-061 | AC-023, SA-TC-016 | Only inspected sellable restock increases availability; non-sellable/uninspected excluded; replay and refund independence. | NE; test/run ID pending |
| FR-062 | AC-024, UX-TC-007 | Same-product equal-value replacement reserve after successful inspection; retain until handover/cancel; unavailable alternative/refund. | NE; test/run ID pending |
| FR-063 | AC-025, AC-026, SA-TC-012, SA-TC-013, UX-TC-012 | Refund obligation ties original order/items/transaction; failed/unknown obligation retained; controlled retry and cap. | NE; test/run ID pending |
| FR-064 | SA-TC-017 | Authorized customer progress and significant decisions notification; no internal evidence leakage. | NE; test/run ID pending |
| FR-065 | AC-001, UX-TC-008 | Create/edit valid product under approved grant; invalid fields and unauthorized writes rejected. | NE; test/run ID pending |
| FR-066 | — | Hierarchical category parent integrity and cycle protection; candidate write grant remains denied until approved. | NE; test/run ID pending |
| FR-067 | — | Multi-collection membership and removal; category independent; candidate grant gate. | NE; test/run ID pending |
| FR-068 | — | Size/color and supported attributes with unique eligible variant combination; invalid attributes rejected. | NE; test/run ID pending |
| FR-069 | AC-001 | Unique SKU and valid product relation; duplicate rejected; stable SKU references. | NE; test/run ID pending |
| FR-070 | — | Positive valid price and variant price behavior; server authority and existing purchase snapshot preserved. | NE; test/run ID pending |
| FR-071 | — | Authorized product-only media upload/reorder/remove and size guide; invalid file and private-evidence cross-scope denied. | NE; test/run ID pending |
| FR-072 | AC-001, UX-TC-008 | Incomplete draft cannot publish; complete zero-stock may publish but not purchased; cache/public projection correct. | NE; test/run ID pending |
| FR-073 | AC-017 | Unpublish/archive without deleting historical purchase snapshots; no public exposure; scoped action gate. | NE; test/run ID pending |
| FR-074 | UX-TC-009 | On-hand/reserved/available invariant per SKU; excluded inspection/damaged stock; public projection separate. | NE; test/run ID pending |
| FR-075 | SA-TC-010, UX-TC-009 | Identified receiving operation and weighted cost movement; duplicate receipt/rollback/concurrent update safe. | NE; test/run ID pending |
| FR-076 | AC-029 | Adjustment quantity/reason and audit; reject below active allocation; atomic movement. | NE; test/run ID pending |
| FR-077 | AC-003, SA-TC-001 | Real PG concurrent reserve/adjust tests; stock never negative; exactly one success on last unit. | NE; test/run ID pending |
| FR-078 | AC-012, AC-013, AC-014, SA-TC-006, SA-TC-007 | Release reserved only once after eligible cancellation/reconciled expiry; pending COD 24h, confirmed retained; unknown holds. | NE; test/run ID pending |
| FR-079 | AC-015, SA-TC-008, UX-TC-010 | Physical handover decreases both on-hand and reserved once; booking/replay does not consume. | NE; test/run ID pending |
| FR-080 | AC-029, SA-TC-010 | Every committed balance change has auditable movement; rollback and restricted history fields. | NE; test/run ID pending |
| FR-081 | — | Configurable low-stock threshold boundaries; optional alert/report remains disabled in v1.0. | NE; D until enabled |
| FR-082 | — | Staff-only authentication, required MFA, separate session audience, deactivation/revoke and secure recovery gate. | NE; test/run ID pending |
| FR-083 | AC-034 | Authorized staff lifecycle; subsequent protected operation denied after deactivation; no self escalation. | NE; test/run ID pending |
| FR-084 | SA-TC-015, SA-TC-018, UX-TC-013 | Predefined roles and scoped grant/revoke; separate owner-authorized approval, no self-benefit, stale/replayed approval denied. | NE; test/run ID pending |
| FR-085 | AC-018, AC-019, AC-020, AC-034, SA-TC-009, SA-TC-015, SA-TC-018, UX-TC-013 | Every protected command checks current account/session/grant/ownership/state; MFA and audit; wrong audience, foreign resource and candidate grant denied. | NE; test/run ID pending |
| FR-086 | — | Scoped legitimate customer search/view; approved projection only; unresolved candidate access denied. | NE; test/run ID pending |
| FR-087 | — | Scoped support note creation, protected visibility and disabled-feature denial; no public note access. | NE; D until enabled |
| FR-088 | AC-029 | Audit critical admin/finance changes with actor/resource/time; no ordinary modification/deletion; restricted read. | NE; test/run ID pending |
| FR-089 | — | Supported business vs security settings separation, validated values and audit; no admin implied business grant. | NE; test/run ID pending |
| FR-090 | — | Authorized coupon lifecycle and disabled feature; invalid dates/rates/limits rejected. | NE; D until enabled |
| FR-091 | AC-027, AC-028 | One coupon per order, dates/eligibility/usage limits and concurrent cap; invalid coupon rejected; exact discount. | NE; D until enabled |
| FR-092 | — | Authorized campaigns/featured collections if enabled; schedule/public projection and optional management disabled otherwise. | NE; D until enabled |
| FR-093 | — | Authorized homepage banner and featured product management when enabled; published content safe; mandatory policies independent. | NE; D until enabled |
| FR-094 | — | Public required policies and authorized mandatory policy management independently of optional CMS; version and publish gate. | NE; test/run ID pending |
| FR-095 | — | Sales/order/inventory summaries, placed/confirmed/delivered event timestamps, gross merchandise sales on verified delivery, active-SKU thresholds; underlying facts retained. | NE; D until enabled |
| FR-096 | — | Filter date range and business status using Asia/Dhaka start-inclusive/end-exclusive event boundaries; verify matching facts. | NE; D until enabled |
| FR-097 | — | Revenue/COGS/returns/collection/settlement distinction; purchase-time cost and sellable-return-only reversal; Asia/Dhaka boundaries. | NE; D until enabled |
| FR-098 | — | Authorized scoped CSV export only if enabled; allowed fields, date bounds and no private leak; candidate grant denied. | NE; D until enabled |
| FR-099 | — | Authorized audit history and permitted filters/projection; security, financial and operational audit scopes separated. | NE; test/run ID pending |
| FR-100 | — | Verified-purchase review submission and distinct moderation when enabled; nonbuyer/foreign review denied; no implicit grant. | NE; D until enabled |

<a id="section-04-non-functional-requirement-matrix"></a>

## 04 Non-functional Requirement Matrix

### Non-functional upstream and analysis

| Requirement / original and effective anchors | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| NFR-001 (L2946; SRS L381) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-002 (L2947; SRS L382) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-003 (L2948; SRS L383) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-004 (L2949; SRS L384) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-005 (L2950; SRS L385) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-004; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-006 (L2970; SRS L405) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-007 (L2971; SRS L406) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-008 (L2972; SRS L407) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: INV-026, INV-027, INV-028 | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-009 (L2973; SRS L408) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-010 (L2974; SRS L409) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-011 (L2975; SRS L410) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-012 (L2976; SRS L411) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-013 (L2977; SRS L412) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-014 (L2978; SRS L413) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-015 (L2979; SRS L414) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-016 (L2980; SRS L415) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-017 (L3010; SRS L421) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-004, BREQ-006, BREQ-009; BO: BO-001, BO-004, BO-005, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-030 | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-018 (L3011; SRS L422) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-004, BREQ-006, BREQ-009; BO: BO-001, BO-004, BO-005, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-018, INV-030 | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-019 (L3012; SRS L423) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-005, BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-020 (L3013; SRS L424) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-005, BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-021 (L3014; SRS L425) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-016 | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-022 (L3015; SRS L426) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-004; BO: BO-001 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-023 (L3023; SRS L432) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-024 (L3024; SRS L433) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-025 (L3025; SRS L434) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-026 (L3026; SRS L435) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-027 (L3027; SRS L436) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-028 (L3028; SRS L437) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-003, BREQ-004, BREQ-012; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-029 (L3040; SRS L443) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-004, BREQ-009; BO: BO-001, BO-004, BO-007 | O: BR-024; CR: —; P: — | CR: —; P: INV-020 | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-030 (L3041; SRS L444) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-009, BREQ-014, BREQ-017; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-031 (L3042; SRS L445) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-002, BREQ-004, BREQ-008; BO: BO-001, BO-002, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-032 (L3043; SRS L446) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-002, BREQ-004, BREQ-008; BO: BO-001, BO-002, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-033 (L3044; SRS L447) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003; BO: BO-001, BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-034 (L3052; SRS L453) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-035 (L3053; SRS L454) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-036 (L3054; SRS L455) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-037 (L3055; SRS L456) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-038 (L3056; SRS L457) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-039 (L3057; SRS L458) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-012, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-040 (L3065; SRS L464) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-012, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-041 (L3066; SRS L465) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-012, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-042 (L3067; SRS L466) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-043 (L3068; SRS L467) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-044 (L3069; SRS L468) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-045 (L3070; SRS L469) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-046 (L3092; SRS L475) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-013, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-047 (L3093; SRS L476) | Applicable / enabled scope; v1.0 retained | O: BREQ-013; P: —; BO: BO-004 | O: BR-045; CR: —; P: — | CR: —; P: INV-026 | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-048 (L3094; SRS L477) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-013, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-049 (L3095; SRS L478) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-013; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| NFR-050 (L3096; SRS L479) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-001, BREQ-003, BREQ-013; BO: BO-001, BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |

### Non-functional design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| NFR-001 | R: —; P: SDD §04; UXD §09; DS §05 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-031, BL-032, BL-035, BL-086; RDR-G21 |
| NFR-002 | R: —; P: SDD §11; API §02; DBD §14 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-032, BL-033, BL-034, BL-086; RDR-G21 |
| NFR-003 | R: —; P: SDD §06–07; API §12; DBD §15 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-041, BL-086; RDR-G21 |
| NFR-004 | R: —; P: SDD §13; ENG §10 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-033, BL-086; RDR-G21 |
| NFR-005 | R: —; P: SDD §13; ENG §10 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-033, BL-086; RDR-G21 |
| NFR-006 | R: —; P: SEC §12; SDD §12; R SEC: SEC-001 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-083, BL-089; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-007 | R: —; P: SEC §04; DBD §04; R SEC: SEC-002 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-011, BL-012, BL-013, BL-015, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-008 | R: —; P: AUT §04–06; SEC §07; API §03 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-012, BL-014, BL-015, BL-016, BL-017, BL-018, BL-019, BL-020, BL-021, BL-022, BL-024, BL-026, BL-037, BL-045, BL-052, BL-053, BL-054, BL-055, BL-056, BL-057, BL-058, BL-061, BL-062, BL-064, BL-065, BL-066, BL-067, BL-072, BL-074, BL-075, BL-076, BL-077, BL-078, BL-083, BL-092, BL-094, BL-095, BL-096, BL-097, BL-098, BL-099, BL-100, BL-101; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-009 | R: —; P: SEC §08–09; API §02; ENG §06; R SEC: SEC-005, SEC-006, SEC-007, SEC-008, SEC-009 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-007, BL-011, BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-038, BL-041, BL-065, BL-076, BL-083, BL-101; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-010 | R: —; P: SEC §04–05; API §04; R SEC: SEC-010 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-011, BL-012, BL-013, BL-015, BL-054, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-011 | R: —; P: SEC §05–06; DBD §04 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-012, BL-013, BL-015, BL-016, BL-017, BL-054, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-012 | R: —; P: SEC §12; ENG §08; R SEC: SEC-012 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-008, BL-083, BL-089; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-013 | R: —; P: SEC §11; ENG §08; R SEC: SEC-014 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-008, BL-011, BL-012, BL-013, BL-015, BL-078, BL-083, BL-087; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-014 | R: —; P: SEC §10; API §11–12; R SEC: SEC-011 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-047, BL-049, BL-060, BL-080, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-015 | R: —; P: SEC §15; ENG §12; R SEC: SEC-015 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-016 | R: —; P: SEC §06; AUT §08; R SEC: SEC-003 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-006 | BL-015, BL-016, BL-017, BL-083; RDR-G07, RDR-G08, RDR-G09, RDR-G18 |
| NFR-017 | R: —; P: DBD §15; SDD §07; WFS §04 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-004, BL-025, BL-026, BL-027, BL-028, BL-029, BL-037, BL-038, BL-039, BL-043, BL-045, BL-047, BL-050, BL-051, BL-056, BL-057, BL-059, BL-061, BL-062, BL-064, BL-067, BL-068, BL-069, BL-070, BL-071, BL-072, BL-073, BL-079, BL-085, BL-095; RDR-G04, RDR-G11, RDR-G12 |
| NFR-018 | R: Jobs; P: API §12; DBD §15; WFS §14 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-025, BL-027, BL-028, BL-029, BL-039, BL-043, BL-044, BL-045, BL-049, BL-050, BL-051, BL-056, BL-059, BL-062, BL-063, BL-068, BL-069, BL-070, BL-071, BL-072, BL-073, BL-079, BL-080, BL-085, BL-095; RDR-G04, RDR-G11, RDR-G12 |
| NFR-019 | R: Jobs; P: SDD §09–10; WFS §14 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-039, BL-046, BL-047, BL-048, BL-049, BL-050, BL-058, BL-060, BL-061, BL-063, BL-070, BL-073, BL-079, BL-080, BL-085; RDR-G04, RDR-G11, RDR-G12 |
| NFR-020 | R: Jobs; P: WFS §06/12/14; SDD §10 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-046, BL-047, BL-048, BL-049, BL-050, BL-051, BL-058, BL-060, BL-061, BL-062, BL-063, BL-073, BL-079, BL-080, BL-085; RDR-G04, RDR-G11, RDR-G12 |
| NFR-021 | R: —; P: DBD §08/17; BRP §04 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-020, BL-023, BL-024, BL-043, BL-052, BL-056; RDR-G04, RDR-G11, RDR-G12 |
| NFR-022 | R: —; P: SDD §12–13; SEC §13 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-087, BL-089; RDR-G22 |
| NFR-023 | R: —; P: UXD §09; DS §05 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-030, BL-031, BL-032, BL-034, BL-035, BL-036, BL-037, BL-042, BL-074, BL-077, BL-084, BL-096, BL-097; RDR-G20, RDR-G21 |
| NFR-024 | R: —; P: UXD §11; DS §09 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-030, BL-031, BL-035, BL-036, BL-042, BL-077, BL-084, BL-097; RDR-G20, RDR-G21 |
| NFR-025 | R: —; P: UXD §11; DS §09 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-030, BL-036, BL-074, BL-084; RDR-G20, RDR-G21 |
| NFR-026 | R: —; P: UXD §03; DS §07; API §02 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-007, BL-009, BL-010, BL-014, BL-038, BL-040, BL-042, BL-084, BL-092; RDR-G20, RDR-G21 |
| NFR-027 | R: —; P: UXD §03/10; DS §07 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | UI-X-007 | BL-007, BL-009, BL-010, BL-030, BL-034, BL-036, BL-074, BL-084, BL-093; RDR-G20, RDR-G21 |
| NFR-028 | R: —; P: UXD §07; DS §07 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-010, BL-066, BL-072, BL-076, BL-084; RDR-G20, RDR-G21 |
| NFR-029 | R: —; P: BRP §10; DBD §16; DS §03 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-023, BL-037, BL-038, BL-040, BL-041, BL-052, BL-076, BL-084, BL-095, BL-098; RDR-G20, RDR-G21 |
| NFR-030 | R: —; P: SDD §13; DBD §16; UXD §11 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-084, BL-098; RDR-G20, RDR-G21 |
| NFR-031 | R: —; P: DS §03; UXD §11; DBD §14 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-009, BL-014, BL-030, BL-033, BL-084; RDR-G20, RDR-G21 |
| NFR-032 | R: —; P: BRP §06; API §06; UXD §05 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-014, BL-040, BL-042, BL-076, BL-084, BL-092; RDR-G20, RDR-G21 |
| NFR-033 | R: —; P: ENG §10; UXD §09 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-010, BL-030, BL-084; RDR-G20, RDR-G21 |
| NFR-034 | R: —; P: SDD §14; ENG §03–04 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-001, BL-002, BL-003, BL-004, BL-006, BL-007, BL-085, BL-090; RDR-G02, RDR-G03 |
| NFR-035 | R: —; P: ENG §10; BRP §14 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-085; RDR-G02, RDR-G03 |
| NFR-036 | R: —; P: ENG §10/12; PMP §15 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-085; RDR-G02, RDR-G03 |
| NFR-037 | R: —; P: ENG §10; SRS §5.9 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-085; RDR-G02, RDR-G03 |
| NFR-038 | R: —; P: ENG §11; PMP §13 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-006, BL-089, BL-090; RDR-G02, RDR-G03 |
| NFR-039 | R: —; P: ENG §02/09; PMP §16 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-001, BL-002, BL-003, BL-004, BL-005, BL-006, BL-008, BL-090, BL-091; RDR-G02, RDR-G03 |
| NFR-040 | R: —; P: SEC §11/13; ENG §08 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-078, BL-087; RDR-G18, RDR-G22 |
| NFR-041 | R: —; P: SDD §12–13; API §11; SEC §13 | R: API-123, API-124; gap: — | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-087; RDR-G18, RDR-G22 |
| NFR-042 | R: —; P: SDD §12; SEC §13; DBD §18; R SEC: SEC-017 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| NFR-043 | R: —; P: SDD §13; SEC §13 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| NFR-044 | R: —; P: SDD §13; SEC §13 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| NFR-045 | R: —; P: DBD §18; SEC §13; ENG §12 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-088; RDR-G18, RDR-G22 |
| NFR-046 | R: —; P: SEC §11–12; BRP §13; R SEC: SEC-018 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-081, BL-089, BL-091; RDR-G18, RDR-G24 |
| NFR-047 | R: —; P: AUT §10; SEC §07/11; R SEC: SEC-013 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-014, BL-016, BL-042, BL-052, BL-053, BL-054, BL-055, BL-063, BL-064, BL-065, BL-066, BL-074, BL-075, BL-078, BL-081, BL-083, BL-092, BL-094, BL-098, BL-099, BL-100, BL-101; RDR-G18, RDR-G24 |
| NFR-048 | R: —; P: BRP §13; DBD §17; SEC §11 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | P: UI-X-008 privacy request handling; unresolved actor, action and route; deny writes until approved | BL-081; RDR-G18, RDR-G24 |
| NFR-049 | R: —; P: SDD §04; UXD §04 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-031, BL-032, BL-035, BL-077, BL-082; RDR-G20, RDR-G21 |
| NFR-050 | R: —; P: SDD §04; SEC §08; UXD §01 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-082; RDR-G20, RDR-G21 |

### Non-functional verification associations

Scenario anchors are original identifiers with proposed focused relationships; AC-003 is the source-example
reconstruction. Absence of an anchor does not waive testing. P intents supplement the entire effective SRS clause and
linked item acceptance, including negative/boundary tests. NE is the initial evidence state.

| Requirement | Original scenario anchors (P association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| NFR-001 | — | Measure LCP on agreed mobile profile, cold/warm catalog and representative key pages; <=2.5 s. | NE; test/run ID pending |
| NFR-002 | — | Measure catalog p95 <=500 ms at SRS workload; include filter queries and cache conditions. | NE; test/run ID pending |
| NFR-003 | — | Measure internal checkout p95 <=1 s excluding provider time, instrument internal latency separately. | NE; test/run ID pending |
| NFR-004 | — | Sustain 100 simulated users for 15 min after warm-up with prescribed dataset and 70/20/10 mix. | NE; test/run ID pending |
| NFR-005 | — | Measure unexpected server error rate <1% using explicit request denominator and workload. | NE; test/run ID pending |
| NFR-006 | — | Inspect deployed TLS and redirect/transport configuration; verify protected endpoints HTTPS. | NE; test/run ID pending |
| NFR-007 | — | Inspect stored hashes and salt, verify adaptive algorithm configuration and reject plaintext. | NE; test/run ID pending |
| NFR-008 | AC-018, AC-019, AC-020, SA-TC-015, SA-TC-018 | Test anonymous/wrong audience, foreign resources, revoked roles and denied candidate grants. | NE; test/run ID pending |
| NFR-009 | — | Test invalid DTO, injection, XSS/CSRF, overposting and malformed file inputs. | NE; test/run ID pending |
| NFR-010 | AC-019 | Exercise account recovery/login/guest abuse limits and non-enumerating responses. | NE; test/run ID pending |
| NFR-011 | AC-034, SA-TC-018 | Verify expiry, logout, password change, deactivation and revocation with prior session. | NE; test/run ID pending |
| NFR-012 | — | Inspect repo, build output, environment and client bundles for secret exposure. | NE; test/run ID pending |
| NFR-013 | — | Inject sentinel tokens/passwords/provider credentials and verify redaction in logs/errors. | NE; test/run ID pending |
| NFR-014 | — | Reject forged/mismatched callbacks; independently verify distinct payment and courier evidence. | NE; test/run ID pending |
| NFR-015 | — | Review findings and release gate: no unresolved known critical/high exploitable issue. | NE; test/run ID pending |
| NFR-016 | SA-TC-015 | Exercise privileged MFA, recovery/bootstrap, separate approval and bypass attempts. | NE; test/run ID pending |
| NFR-017 | AC-003, SA-TC-001, SA-TC-008, SA-TC-013 | Real PostgreSQL atomic placement rollback, stock race and coupled records consistency. | NE; test/run ID pending |
| NFR-018 | AC-007, AC-010, AC-026, SA-TC-002, SA-TC-003, SA-TC-010, SA-TC-013, SA-TC-014 | Replay same/different payload, concurrent receipt/refund/event, assert one accountable effect. | NE; test/run ID pending |
| NFR-019 | AC-033, SA-TC-006, SA-TC-017 | Inject provider timeout/partial failure; preserve facts, no unsafe retry/release. | NE; test/run ID pending |
| NFR-020 | AC-033, SA-TC-004, SA-TC-006, SA-TC-017 | Find unresolved attempts/jobs/refunds, escalate and reconcile with durable references. | NE; test/run ID pending |
| NFR-021 | AC-017 | Edit/archive catalog after purchase; historical purchase snapshot unchanged. | NE; test/run ID pending |
| NFR-022 | — | Measure monthly uptime excluding documented planned maintenance; target 99.5%, no claim from short run. | NE; test/run ID pending |
| NFR-023 | — | Check 320–1920 px and approved viewport matrix for overflow and accessible task layout. | NE; test/run ID pending |
| NFR-024 | AC-030 | Automated and manual WCAG 2.2 AA storefront review; document scope and findings. | NE; test/run ID pending |
| NFR-025 | AC-030, UX-TC-014 | Keyboard-only purchase and core admin task, focus management and escape behavior. | NE; test/run ID pending |
| NFR-026 | — | Invalid inputs show field-specific messages without disclosing protected data. | NE; test/run ID pending |
| NFR-027 | — | Inspect loading/empty/error/success in core flows; verify unknown payment not failure. | NE; test/run ID pending |
| NFR-028 | — | Explicit confirmation on destructive and financial admin actions, server guards retained. | NE; test/run ID pending |
| NFR-029 | AC-006 | Test BDT symbol, integer minor-unit amounts, rounding and display reconciliation. | NE; test/run ID pending |
| NFR-030 | — | Check Asia/Dhaka boundary, stored instants and start-inclusive/end-exclusive report periods. | NE; test/run ID pending |
| NFR-031 | — | Round-trip Bengali Unicode through forms, storage, search/display and fallback fonts. | NE; test/run ID pending |
| NFR-032 | — | Validate Bangladesh contact/address, area serviceability and errors. | NE; test/run ID pending |
| NFR-033 | — | Record latest two stable major versions of supported four browsers at release; core workflow tests. | NE; test/run ID pending |
| NFR-034 | — | Review module boundaries and conventions; build/lint/typecheck after pinned tool validation. | NE; test/run ID pending |
| NFR-035 | — | Trace each critical invariant to automated positive, negative, race and rollback tests. | NE; test/run ID pending |
| NFR-036 | — | Run critical E2E suites before release; retain environment and results. | NE; test/run ID pending |
| NFR-037 | — | Identify business-logic modules; measure >=80% statements plus branch/rule coverage. | NE; test/run ID pending |
| NFR-038 | — | Demonstrate automated build/test/controlled release and failure stop. | NE; test/run ID pending |
| NFR-039 | — | Clean clone setup with documented commands and pinned versions, no private secrets. | NE; test/run ID pending |
| NFR-040 | — | Inspect structured logs for timestamp/request or operation ID and safe redaction. | NE; test/run ID pending |
| NFR-041 | — | Verify health/monitoring and authorized error visibility without sensitive disclosure. | NE; test/run ID pending |
| NFR-042 | AC-031 | Inspect daily encrypted off-host backups and media coverage; backup job failure visible. | NE; test/run ID pending |
| NFR-043 | AC-031 | Measure actual data-loss window on clean restore, <=24 h target. | NE; test/run ID pending |
| NFR-044 | AC-031 | Time end-to-end restore and reconciliation, <=4 h target. | NE; test/run ID pending |
| NFR-045 | AC-031 | Restore to clean environment, check business invariants and external outcome reconciliation. | NE; test/run ID pending |
| NFR-046 | — | Verify synthetic fixtures, demo labels and no real customer/provider records. | NE; test/run ID pending |
| NFR-047 | AC-018 | Test scoped customer projections, foreign IDs, role restrictions and log exposure. | NE; test/run ID pending |
| NFR-048 | — | Review approved retention/deletion/anonymization policy and financial record preservation. | NE; test/run ID pending |
| NFR-049 | — | Inspect public published page title, description, canonical and unpublished suppression. | NE; test/run ID pending |
| NFR-050 | — | Check public sitemap, private noindex and authentication independently. | NE; test/run ID pending |

<a id="section-05-data-requirement-matrix"></a>

## 05 Data Requirement Matrix

### Data upstream and analysis

| Requirement / original and effective anchors | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| DR-001 (L3234; SRS L522) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-002, BREQ-014; BO: BO-003, BO-004, BO-007 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: INV-009 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-002 (L3235; SRS L523) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-002, BREQ-014; BO: BO-003, BO-004, BO-007 | O: BR-001, BR-002; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-003 (L3236; SRS L524) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-002; BO: BO-003 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-004 (L3237; SRS L525) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-006, BREQ-014; BO: BO-004, BO-005, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-005 (L3238; SRS L526) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-004, BREQ-014; BO: BO-001, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-012, INV-016 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-006 (L3239; SRS L527) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-009, BREQ-014; BO: BO-004, BO-007 | O: BR-024, BR-044; CR: —; P: — | CR: —; P: INV-017 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-007 (L3240; SRS L528) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-009, BREQ-014; BO: BO-004, BO-007 | O: BR-044; CR: —; P: — | CR: —; P: INV-019, INV-025 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-008 (L3241; SRS L529) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-008, BREQ-014; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-009 (L3242; SRS L530) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-011, BREQ-014; BO: BO-003, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-023 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-010 (L3243; SRS L531) | Applicable / enabled scope; CR-005 | O: —; P: BREQ-004, BREQ-009; BO: BO-001, BO-004, BO-007 | O: —; CR: BR-019, BR-028, BR-030, BR-034; P: — | CR: INV-012, INV-019, INV-020, INV-021; P: INV-012, INV-020 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-011 (L3244; SRS L532) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-012 (L3245; SRS L533) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-029 | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-013 (L3246; SRS L534) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-014; BO: BO-004, BO-007 | O: BR-044; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-014 (L3247; SRS L535) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-013; BO: BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| DR-015 (L3248; SRS L536) | Applicable / enabled scope; CR-008 | O: —; P: BREQ-009, BREQ-014, BREQ-017; BO: BO-004, BO-007 | O: —; CR: BR-019, BR-020, BR-029, BR-044; P: — | CR: INV-021, INV-022; P: INV-021, INV-022 | X — applicable domain workflows or quality checks; no standalone UC required |

### Data design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| DR-001 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, orders, products, users, variants | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-004, BL-011, BL-012, BL-014, BL-015, BL-017, BL-020, BL-021, BL-043, BL-044, BL-075, BL-092, BL-099; RDR-G05 |
| DR-002 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | products, variants | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-021; RDR-G05 |
| DR-003 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | attributes, categories, media_assets, product_media, products, variants | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-024, BL-032, BL-033, BL-035, BL-096, BL-097; RDR-G05 |
| DR-004 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | reservations, stock_balances, stock_movements | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-025, BL-026, BL-027, BL-028, BL-029, BL-039, BL-051, BL-059, BL-068, BL-069, BL-070, BL-093; RDR-G05 |
| DR-005 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | order_addresses, order_items, orders | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-043, BL-052, BL-053, BL-055, BL-101; RDR-G05 |
| DR-006 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, payment_attempts, payments | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-045, BL-046, BL-047, BL-049, BL-050, BL-062, BL-080; RDR-G05 |
| DR-007 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | audit_logs, financial_transactions, refund_obligations, refunds | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-071, BL-072, BL-073; RDR-G05 |
| DR-008 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | shipment_addresses, shipments, tracking_events | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-058, BL-059, BL-060, BL-061, BL-070; RDR-G05 |
| DR-009 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | exchanges, order_items, return_items, return_requests | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-064, BL-065, BL-066, BL-067, BL-068, BL-069, BL-070, BL-071; RDR-G05 |
| DR-010 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, order_items, orders, refunds, stock_movements | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-023, BL-025, BL-038, BL-040, BL-041, BL-043, BL-047, BL-062, BL-069, BL-071, BL-073, BL-095, BL-098; RDR-G05 |
| DR-011 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | audit_logs, order_status_history, tracking_events | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-004, BL-025, BL-026, BL-029, BL-045, BL-051, BL-055, BL-056, BL-057, BL-059, BL-060, BL-061, BL-063, BL-077, BL-078, BL-079, BL-080, BL-087; RDR-G05 |
| DR-012 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18; R SEC: SEC-014, SEC-016 | X: applicable shared contract/adapter; no single operation asserted | audit_logs, staff_profiles | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-016, BL-017, BL-027, BL-056, BL-057, BL-062, BL-066, BL-067, BL-072, BL-076, BL-077, BL-078, BL-094, BL-096, BL-097, BL-101; RDR-G05 |
| DR-013 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18; R SEC: SEC-017 | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, order_items, orders, refunds, stock_movements | P: UI-X-008 privacy request handling; unresolved actor, action and route; deny writes until approved | BL-024, BL-078, BL-081, BL-088; RDR-G05 |
| DR-014 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18; R SEC: SEC-018 | X: applicable shared contract/adapter; no single operation asserted | fixture policy (no unique table) | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-081, BL-088, BL-091; RDR-G24 |
| DR-015 | R: —; R: DBD §19.1 enforcement; P: named dictionaries and applicable §§14–18 | X: applicable shared contract/adapter; no single operation asserted | financial_transactions, order_items, orders, refunds, settlement_allocations, settlements, stock_movements | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-025, BL-043, BL-060, BL-062, BL-068, BL-071, BL-073, BL-095, BL-098, BL-100; RDR-G15 |

### Data verification associations

Scenario anchors are original identifiers with proposed focused relationships; AC-003 is the source-example
reconstruction. Absence of an anchor does not waive testing. P intents supplement the entire effective SRS clause and
linked item acceptance, including negative/boundary tests. NE is the initial evidence state.

| Requirement | Original scenario anchors (P association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| DR-001 | — | Uniqueness and referential integrity across identity, product, order and financial keys. | NE; test/run ID pending |
| DR-002 | — | Reject duplicate SKU and missing product relation. | NE; test/run ID pending |
| DR-003 | — | Publication completeness, attribute/media association and safe archival. | NE; test/run ID pending |
| DR-004 | AC-029, SA-TC-010 | Reconcile active reservations and movement ledger to balances; concurrent receipt and rollback. | NE; test/run ID pending |
| DR-005 | AC-017 | Mutate catalog/address after order; verify immutable purchase snapshot and cost. | NE; test/run ID pending |
| DR-006 | AC-010, AC-011, SA-TC-005 | Verified amount/currency/order/reference and distinct transaction retention. | NE; test/run ID pending |
| DR-007 | AC-025 | Refund obligation FK, approval evidence, pending cap and reconciliation. | NE; test/run ID pending |
| DR-008 | AC-032, SA-TC-011 | Consignment/type/address snapshot, tracking history and stale event. | NE; test/run ID pending |
| DR-009 | AC-022, SA-TC-016 | Original item/quantity links and overlapping returns, replacement trace. | NE; test/run ID pending |
| DR-010 | AC-006, AC-025, AC-028, SA-TC-012 | Exact minor units, half-up/largest remainder, unit residual decision, pending cap. | NE; test/run ID pending |
| DR-011 | — | Creation/event timestamp and modification history including ordering. | NE; test/run ID pending |
| DR-012 | AC-029 | Audit actor/action/resource/timestamp and denied tampering. | NE; test/run ID pending |
| DR-013 | — | Restrict ordinary deletion; archive and governed anonymization preserve facts. | NE; test/run ID pending |
| DR-014 | — | Synthetic-only fixture and demo dataset review. | NE; test/run ID pending |
| DR-015 | — | Delivery recognition, separate collections/settlements, purchase cost and sellable return COGS reversal; preserve underlying facts even if reports disabled. | NE; test/run ID pending |

<a id="section-06-external-interface-requirement-matrix"></a>

## 06 External Interface Requirement Matrix

### External Interface upstream and analysis

| Requirement / original and effective anchors | Priority / release; baseline | BREQ O; P; derived BO | BR O; CR-context; P | INV CR-context; P | UC R / WFS navigation P |
| --- | --- | --- | --- | --- | --- |
| EIR-001 (L3186; SRS L495) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-005, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: INV-018 | X — applicable domain workflows or quality checks; no standalone UC required |
| EIR-002 (L3187; SRS L496) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| EIR-003 (L3188; SRS L497) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-010, BREQ-019; BO: BO-003, BO-006, BO-008 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| EIR-004 (L3189; SRS L498) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-002, BREQ-011, BREQ-013; BO: BO-003, BO-004 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| EIR-005 (L3190; SRS L499) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-005, BREQ-008, BREQ-009; BO: BO-002, BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |
| EIR-006 (L3191; SRS L500) | Applicable / enabled scope; v1.0 retained | O: —; P: BREQ-013, BREQ-014; BO: BO-004, BO-007 | O: —; CR: —; P: — | CR: —; P: — | X — applicable domain workflows or quality checks; no standalone UC required |

### External Interface design and delivery

| Requirement | Module / design authority R or P | API R / gap or scope | DB focus P | UI R / applicability | Backlog R; gate P |
| --- | --- | --- | --- | --- | --- |
| EIR-001 | R: —; P: SDD §09; API §11–12; WFS §06/12; R SEC: SEC-009, SEC-011 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-046, BL-048, BL-073; RDR-G11 |
| EIR-002 | R: —; P: SDD §09; API §08/11; WFS §08/13 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-058, BL-060, BL-062; RDR-G13 |
| EIR-003 | R: —; P: SDD §10; WFS §14; SEC §10 | N/A public send route; GAP EP-G17 internal adapter | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-011, BL-013, BL-063; RDR-G12 |
| EIR-004 | R: —; P: SDD §11; SEC §09; API §13; R SEC: SEC-013 | R: —; gap: EP-G03; GAP private evidence upload/retrieval; product media scope separate | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-065; RDR-G17 |
| EIR-005 | R: —; P: SDD §09–10; API §12; WFS §14 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-022, BL-046, BL-048, BL-050, BL-058, BL-062, BL-063, BL-065, BL-073, BL-079, BL-080; RDR-G11, RDR-G12 |
| EIR-006 | R: —; P: SEC §12; PMP §15; ENG §11; R SEC: SEC-018 | X: applicable shared contract/adapter; no single operation asserted | X: shared persistence or infrastructure focus; no unique table asserted | X: applicable view behavior or non-UI quality/data check; no individual view asserted | BL-008, BL-046, BL-048, BL-083, BL-089; RDR-G24 |

### External Interface verification associations

Scenario anchors are original identifiers with proposed focused relationships; AC-003 is the source-example
reconstruction. Absence of an anchor does not waive testing. P intents supplement the entire effective SRS clause and
linked item acceptance, including negative/boundary tests. NE is the initial evidence state.

| Requirement | Original scenario anchors (P association) | Verification focus (P) | Evidence |
| --- | --- | --- | --- |
| EIR-001 | SA-TC-004 | Mock/sandbox initiation, independent status query, callback dedupe, refund timeout and evidence; provider specifics SPIKE-004. | NE; test/run ID pending |
| EIR-002 | AC-033 | Mock/manual booking, tracking/stale event, handover, separate COD/settlement, unknown booking recovery. | NE; test/run ID pending |
| EIR-003 | SA-TC-017 | Recovery/order/shipment/after-sales events, durable notification retry and dedupe; no public send route. | NE; test/run ID pending |
| EIR-004 | — | Product public vs order-scoped private media, upload validation, expiry and authorized retrieval. | NE; test/run ID pending |
| EIR-005 | AC-033 | Inject external timeout/lost ACK/duplicate event, reconcile before retry, durable operation identity. | NE; test/run ID pending |
| EIR-006 | — | Verify mock/sandbox separation, disabled live mode and credentials; fail closed on unsafe configuration. | NE; test/run ID pending |

<a id="section-07-cross-cutting-constraints-and-critical-chains"></a>

## 07 Cross-cutting Constraints and Critical Chains

### 7.1 Amendment targets and binding guard handoff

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

FR-094 mandatory policy display and authorized management is a separate approved supporting clause, not CR-009. See SRS
FR-094, API EP-G01, WFS WF-20, UI-A-021 and BL-077. The 19 unapproved candidate permission actions are indexed in AUT
§14 and RDR §08; all remain denied. Existing explicit E/R grants retain scope; D decompositions remain subject to
validation. The RTM neither changes role seeds nor grants approval authority.

### 7.2 Critical chains (P relevance, not transitive proof)

Every chain below is an analytical navigation path using stable references; verify exact control and scope against cited
authorities before coding. Original examples remain in source §3.40 and §4.57.

| Chain | End-to-end design evidence (planned) | Decision / verification gate |
| --- | --- | --- |
| Overselling | BO-005 → BREQ-006 → BR-008 → FR-077 / FR-028 → UC-007/020 → Inventory + Checkout → stock_balances/reservations → API checkout order operation → cart/checkout views → BL links in §03 → AC-003 / SA-TC-001 | RDR-G04/G10; real PG race + rollback; exactly one order/reservation; never negative stock |
| Duplicate checkout | BREQ-004 → FR-030 → UC-007 → idempotency_records → API §12 → SA-TC-002/003 | Same key/payload returns same order; changed payload conflict, no second effect |
| Unknown and late payment | BREQ-005/009 → BR-025/026/029 → CR-001 → FR-033–037/044 → UC-008/024 → payment_attempts/financial_transactions → EP-G20 → AC-009–013 / SA-TC-004–006 | 15/5/60 rule, distinct genuine excess retained, no terminal reopen, unknown hold; SPIKE-004 |
| COD expiry | BREQ-007/006 → CR-002 → FR-043/078 → UC-021/011 → order/reservation/worker → SA-TC-007 | 24 elapsed hours pending only; confirmation vs expiry race |
| Packed cancellation | BREQ-007 → CR-003 → FR-045/046 → UC-011/022/023 → WFS §09 → SA-TC-008/009 | Manager only, resolved booking and no handover; candidate grant not implied |
| Returns and replacement | BREQ-011 → BR-036–040 → CR-004 → FR-057/060–063 → UC-012/026/027 → return_items/inspections/exchanges → EP-G12/13 → AC-021–026 | Inspection before allocation; same product/equal value; cap and sellable return checks |
| Refund cap | BREQ-009 → BR-028/030/044 → FR-039/063 + DR-010 → UC-027 → refund_obligations/refunds → AC-025/026 + SA-TC-013 | Committed pending cap and original net unit; deterministic rounding residual open; concurrent real PG |
| Cart merge | BREQ-004 → CR-006 → FR-021/022 → UC-006 → cart_merges → SA-TC-014 | Idempotent, no reserve, preserve originals on failure; quote/version contract pending |
| Authorization | BREQ-013 → BR-041–045 → CR-007 → FR-084/085 + NFR-008/016 → AUT → SEC → privileged_approvals → EP-G07/08 → SA-TC-015/018 | No self-escalation, MFA and current scoped authority; 19 candidate permissions remain denied |
| Recognition and financial facts | BREQ-009/014/017 → CR-008 → DR-015 / FR-095–097 → UC-030 → order_items, transactions, settlements → BL-098 when enabled | Underlying facts mandatory; reports S; delivery recognition vs collections/settlement, later adjustments and COGS reversal only sellable returns |
| Mandatory policy management | BREQ-015/018 → FR-094 effective supporting clause → UC-015/029 → content_pages → EP-G01 → UI-A-021 → BL-077 | Mandatory policy management independent of optional FR-093; exact publish decomposition unresolved |

<a id="section-08-verification-coverage-and-evidence"></a>

## 08 Verification Coverage and Evidence

All 171 requirements have a verification focus and backlog association; 91 have curated links to at least one source
scenario (62 FR). This is not test completeness. The 34 AC, 18 SA-TC and 14 UX-TC anchors are accounted for, but actual
test cases and run evidence do not exist in this baseline. See the reverse scenario index in §09. Source architecture
and UX subset links are retained in Appendix A.

### 8.1 Test Plan handoff

| Coverage area | Required evidence planning focus (P) | Authority |
| --- | --- | --- |
| Business logic | Unit and branch/rule cases for invariants, calculations and state transitions; >=80% statement coverage for identified business-logic modules, not a claim of achievement. | SRS §§5,9; BRP; ENG; ADR |
| Persistence and race | Real PostgreSQL transaction/concurrency tests, all-lines rollback, idempotency, constraints, migration and restore. | DBD §§14–19; SA-TC; SPIKE-002/003 |
| API and external contracts | Per-method request/reply validation and denied actions; mock and sandbox adapter, replay, unknown outcome reconciliation, no live mode. | API §§12–15; EIR; SPIKE-004/005/006/007 |
| End-to-end and usability | Customer and admin critical journeys, state recovery, viewport and keyboard tests, required vs disabled feature behavior. | UCS; UXD; DS; AC and UX-TC |
| Security | Wrong audience/ownership/state, revoke/MFA/bootstrap, candidate denial, CSRF, upload, redaction and vulnerability review. | AUT; SEC; NFR-006–016; SPIKE-006 |
| Performance and accessibility | SRS workload and thresholds, environment and instrumentation; manual plus automated accessibility review; no conformance claim. | SRS §5; UXD; DS; ENG |
| Operations | Daily encrypted backups, clean restore, RPO/RTO measurement, reconciliation, monitoring, synthetic demo data and release controls. | PMP; SEC; ENG; SPIKE-008 |
| Deferred capability | Review S/C test criteria only for approved enabled release; verify mandatory paths remain operable with enhancements disabled. | SRS §3; PBL; PMP |

Document 21 must assign applicable test levels, environments, fixtures, suite selection, expected outcomes, pass/fail
gates and evidence responsibility. Detailed test specifications will allocate actual test IDs; use actual
issue/PR/commit/run references only once they exist. Record result (pass/fail/blocked/not applicable), observed
evidence, version, environment and date; never use a planned association as evidence. A failure or unresolved mandatory
gate blocks the affected release, not necessarily repository initialization.

<a id="section-09-reverse-traceability-and-gap-register"></a>

## 09 Reverse Traceability and Gap Register

### 9.1 Derived backlog reverse index

Snapshot derived from §03–06. Maintain the forward mappings, regenerate the reverse index after a change; no separate
live issue status in Markdown.

Read from item-level PBL trace fields, not assigned hours or statuses. Each of the 101 original items is included for
audit; if a work item has no explicit requirement, retain its engineering/portfolio objective and review its linkage
instead of fabricating feature scope.

| Backlog | Associated requirement IDs (R) |
| --- | --- |
| BL-001 | NFR-034, NFR-039 |
| BL-002 | NFR-034, NFR-039 |
| BL-003 | NFR-034, NFR-039 |
| BL-004 | DR-001, DR-011, NFR-017, NFR-034, NFR-039 |
| BL-005 | NFR-039 |
| BL-006 | NFR-034, NFR-035, NFR-036, NFR-037, NFR-038, NFR-039 |
| BL-007 | NFR-009, NFR-026, NFR-027, NFR-034 |
| BL-008 | EIR-006, NFR-012, NFR-013, NFR-039 |
| BL-009 | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-031 |
| BL-010 | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-033 |
| BL-011 | DR-001, EIR-003, FR-001, FR-003, NFR-007, NFR-009, NFR-010, NFR-013 |
| BL-012 | DR-001, FR-002, NFR-007, NFR-008, NFR-010, NFR-011, NFR-013 |
| BL-013 | EIR-003, FR-004, FR-008, NFR-007, NFR-010, NFR-011, NFR-013 |
| BL-014 | DR-001, FR-005, NFR-008, NFR-026, NFR-031, NFR-032, NFR-047 |
| BL-015 | DR-001, FR-082, NFR-007, NFR-008, NFR-010, NFR-011, NFR-013, NFR-016 |
| BL-016 | DR-012, FR-085, NFR-008, NFR-011, NFR-016, NFR-047 |
| BL-017 | DR-001, DR-012, FR-083, FR-084, NFR-008, NFR-011, NFR-016 |
| BL-018 | DR-003, FR-066, NFR-008, NFR-009 |
| BL-019 | DR-003, FR-067, NFR-008, NFR-009 |
| BL-020 | DR-001, DR-003, FR-065, NFR-008, NFR-009, NFR-021 |
| BL-021 | DR-001, DR-002, DR-003, FR-068, FR-069, NFR-008, NFR-009 |
| BL-022 | DR-003, EIR-004, EIR-005, FR-071, NFR-008, NFR-009, NFR-019, NFR-020 |
| BL-023 | DR-003, DR-010, FR-070, FR-071, NFR-009, NFR-021, NFR-029 |
| BL-024 | DR-003, DR-013, FR-072, FR-073, NFR-008, NFR-021 |
| BL-025 | DR-004, DR-010, DR-011, DR-015, FR-074, FR-075, FR-080, NFR-017, NFR-018 |
| BL-026 | DR-004, DR-011, FR-074, FR-080, NFR-008, NFR-017 |
| BL-027 | DR-004, DR-012, FR-076, FR-077, FR-080, NFR-017, NFR-018 |
| BL-028 | DR-004, FR-028, FR-074, FR-077, NFR-017, NFR-018 |
| BL-029 | DR-004, DR-011, FR-078, FR-079, FR-080, NFR-017, NFR-018 |
| BL-030 | NFR-023, NFR-024, NFR-025, NFR-027, NFR-031, NFR-033 |
| BL-031 | FR-009, NFR-001, NFR-023, NFR-024, NFR-049 |
| BL-032 | DR-003, FR-010, FR-011, NFR-001, NFR-002, NFR-023, NFR-049 |
| BL-033 | DR-003, FR-012, NFR-002, NFR-004, NFR-005, NFR-031 |
| BL-034 | FR-013, FR-014, NFR-002, NFR-023, NFR-027 |
| BL-035 | DR-003, FR-015, NFR-001, NFR-023, NFR-024, NFR-049 |
| BL-036 | FR-015, NFR-023, NFR-024, NFR-025, NFR-027 |
| BL-037 | FR-017, FR-018, FR-019, FR-020, FR-021, NFR-008, NFR-017, NFR-023, NFR-029 |
| BL-038 | DR-010, FR-017, FR-018, FR-020, FR-022, NFR-009, NFR-017, NFR-026, NFR-029 |
| BL-039 | DR-004, FR-021, FR-022, NFR-017, NFR-018, NFR-019 |
| BL-040 | DR-010, FR-024, FR-025, FR-049, NFR-026, NFR-029, NFR-032 |
| BL-041 | DR-010, FR-027, NFR-003, NFR-009, NFR-029 |
| BL-042 | FR-007, FR-023, FR-024, NFR-023, NFR-024, NFR-026, NFR-032, NFR-047 |
| BL-043 | DR-001, DR-005, DR-010, DR-015, FR-028, FR-029, NFR-017, NFR-018, NFR-021 |
| BL-044 | DR-001, FR-030, NFR-018 |
| BL-045 | DR-006, DR-011, FR-031, FR-043, NFR-008, NFR-017, NFR-018 |
| BL-046 | DR-006, EIR-001, EIR-005, EIR-006, FR-032, NFR-019, NFR-020 |
| BL-047 | DR-006, DR-010, FR-033, FR-034, FR-044, NFR-014, NFR-017, NFR-019, NFR-020 |
| BL-048 | EIR-001, EIR-005, EIR-006, FR-032, NFR-019, NFR-020 |
| BL-049 | DR-006, FR-033, FR-034, FR-035, FR-036, FR-044, NFR-014, NFR-018, NFR-019, NFR-020 |
| BL-050 | DR-006, EIR-005, FR-036, FR-037, FR-044, FR-078, NFR-017, NFR-018, NFR-019, NFR-020 |
| BL-051 | DR-004, DR-011, FR-043, FR-078, NFR-017, NFR-018, NFR-020 |
| BL-052 | DR-005, FR-029, FR-047, NFR-008, NFR-021, NFR-029, NFR-047 |
| BL-053 | DR-005, FR-040, NFR-008, NFR-047 |
| BL-054 | FR-041, FR-053, NFR-008, NFR-010, NFR-011, NFR-047 |
| BL-055 | DR-005, DR-011, FR-042, NFR-008, NFR-047 |
| BL-056 | DR-011, DR-012, FR-045, FR-046, FR-048, NFR-008, NFR-017, NFR-018, NFR-021 |
| BL-057 | DR-011, DR-012, FR-045, FR-048, NFR-008, NFR-017 |
| BL-058 | DR-008, EIR-002, EIR-005, FR-050, FR-051, NFR-008, NFR-019, NFR-020 |
| BL-059 | DR-004, DR-008, DR-011, FR-045, FR-048, FR-079, NFR-017, NFR-018 |
| BL-060 | DR-008, DR-011, DR-015, EIR-002, FR-052, FR-053, FR-054, NFR-014, NFR-019, NFR-020 |
| BL-061 | DR-008, DR-011, FR-045, FR-048, FR-054, NFR-008, NFR-017, NFR-019, NFR-020 |
| BL-062 | DR-006, DR-010, DR-012, DR-015, EIR-002, EIR-005, FR-038, NFR-008, NFR-017, NFR-018, NFR-020 |
| BL-063 | DR-011, EIR-003, EIR-005, FR-055, FR-064, NFR-018, NFR-019, NFR-020, NFR-047 |
| BL-064 | DR-009, FR-056, FR-057, FR-058, NFR-008, NFR-017, NFR-047 |
| BL-065 | DR-009, EIR-004, EIR-005, FR-058, NFR-008, NFR-009, NFR-047 |
| BL-066 | DR-009, DR-012, FR-059, FR-064, NFR-008, NFR-028, NFR-047 |
| BL-067 | DR-009, DR-012, FR-060, NFR-008, NFR-017 |
| BL-068 | DR-004, DR-009, DR-015, FR-061, FR-080, NFR-017, NFR-018 |
| BL-069 | DR-004, DR-009, DR-010, FR-062, NFR-017, NFR-018 |
| BL-070 | DR-004, DR-008, DR-009, FR-062, FR-064, NFR-017, NFR-018, NFR-019 |
| BL-071 | DR-007, DR-009, DR-010, DR-015, FR-039, FR-063, NFR-017, NFR-018 |
| BL-072 | DR-007, DR-012, FR-039, FR-063, NFR-008, NFR-017, NFR-018, NFR-028 |
| BL-073 | DR-007, DR-010, DR-015, EIR-001, EIR-005, FR-039, FR-063, NFR-017, NFR-018, NFR-019, NFR-020 |
| BL-074 | FR-085, NFR-008, NFR-023, NFR-025, NFR-027, NFR-047 |
| BL-075 | DR-001, FR-086, NFR-008, NFR-047 |
| BL-076 | DR-012, FR-049, FR-089, NFR-008, NFR-009, NFR-028, NFR-029, NFR-032 |
| BL-077 | DR-011, DR-012, FR-094, NFR-008, NFR-023, NFR-024, NFR-049 |
| BL-078 | DR-011, DR-012, DR-013, FR-088, FR-099, NFR-008, NFR-013, NFR-040, NFR-047 |
| BL-079 | DR-011, EIR-005, NFR-017, NFR-018, NFR-019, NFR-020 |
| BL-080 | DR-006, DR-011, EIR-005, FR-035, NFR-014, NFR-018, NFR-019, NFR-020 |
| BL-081 | DR-013, DR-014, NFR-046, NFR-047, NFR-048 |
| BL-082 | NFR-049, NFR-050 |
| BL-083 | EIR-006, NFR-006, NFR-007, NFR-008, NFR-009, NFR-010, NFR-011, NFR-012, NFR-013, NFR-014, NFR-015, NFR-016, NFR-047 |
| BL-084 | NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-029, NFR-030, NFR-031, NFR-032, NFR-033 |
| BL-085 | NFR-017, NFR-018, NFR-019, NFR-020, NFR-034, NFR-035, NFR-036, NFR-037 |
| BL-086 | NFR-001, NFR-002, NFR-003, NFR-004, NFR-005 |
| BL-087 | DR-011, NFR-013, NFR-022, NFR-040, NFR-041 |
| BL-088 | DR-013, DR-014, NFR-042, NFR-043, NFR-044, NFR-045 |
| BL-089 | EIR-006, NFR-006, NFR-012, NFR-022, NFR-038, NFR-046 |
| BL-090 | NFR-034, NFR-038, NFR-039 |
| BL-091 | DR-014, NFR-039, NFR-046 |
| BL-092 | DR-001, FR-006, NFR-008, NFR-026, NFR-032, NFR-047 |
| BL-093 | DR-004, FR-081, NFR-027 |
| BL-094 | DR-012, FR-087, NFR-008, NFR-047 |
| BL-095 | DR-010, DR-015, FR-026, FR-090, FR-091, NFR-008, NFR-017, NFR-018, NFR-029 |
| BL-096 | DR-003, DR-012, FR-092, NFR-008, NFR-023 |
| BL-097 | DR-003, DR-012, FR-093, NFR-008, NFR-023, NFR-024 |
| BL-098 | DR-010, DR-015, FR-095, FR-096, FR-097, NFR-008, NFR-029, NFR-030, NFR-047 |
| BL-099 | DR-001, FR-016, NFR-008, NFR-047 |
| BL-100 | DR-015, FR-098, NFR-008, NFR-047 |
| BL-101 | DR-005, DR-012, FR-100, NFR-008, NFR-009, NFR-047 |

### 9.2 API gap reverse index

| EP-G | Explicit requirement association (R) | Treatment |
| --- | --- | --- |
| EP-G01 | FR-094 | Retain API §13 scope; do not assume closure or grant |
| EP-G02 | FR-038 | Retain API §13 scope; do not assume closure or grant |
| EP-G03 | EIR-004, FR-058 | Retain API §13 scope; do not assume closure or grant |
| EP-G04 | FR-071 | Retain API §13 scope; do not assume closure or grant |
| EP-G05 | FR-068, FR-070 | Retain API §13 scope; do not assume closure or grant |
| EP-G06 | FR-049 | Retain API §13 scope; do not assume closure or grant |
| EP-G07 | FR-084, FR-085 | Retain API §13 scope; do not assume closure or grant |
| EP-G08 | FR-082, FR-085 | Retain API §13 scope; do not assume closure or grant |
| EP-G09 | FR-032, FR-041, FR-046, FR-056 | Retain API §13 scope; do not assume closure or grant |
| EP-G10 | FR-047, FR-053 | Retain API §13 scope; do not assume closure or grant |
| EP-G11 | FR-045, FR-054 | Retain API §13 scope; do not assume closure or grant |
| EP-G12 | FR-057, FR-060, FR-062, FR-064 | Retain API §13 scope; do not assume closure or grant |
| EP-G13 | FR-039, FR-063 | Retain API §13 scope; do not assume closure or grant |
| EP-G14 | FR-016 | Retain API §13 scope; do not assume closure or grant |
| EP-G15 | FR-087 | Retain API §13 scope; do not assume closure or grant |
| EP-G16 | FR-100 | Retain API §13 scope; do not assume closure or grant |
| EP-G17 | EIR-003, FR-055 | Retain API §13 scope; do not assume closure or grant |
| EP-G18 | FR-095, FR-096, FR-097, FR-098 | Retain API §13 scope; do not assume closure or grant |
| EP-G19 | FR-093 | Retain API §13 scope; do not assume closure or grant |
| EP-G20 | FR-033, FR-034, FR-035, FR-036, FR-037, FR-044 | Retain API §13 scope; do not assume closure or grant |

### 9.3 Source scenario reverse index

These reverse links describe the focused selections in §06, not all possible links.

| Scenario | Proposed focused requirements |
| --- | --- |
| AC-001 | FR-065, FR-069, FR-072 |
| AC-002 | FR-015, FR-017, FR-022 |
| AC-003 | FR-028, FR-077, NFR-017 |
| AC-004 | FR-020, FR-022, FR-027, FR-028 |
| AC-005 | FR-007, FR-023, FR-024 |
| AC-006 | DR-010, FR-025, FR-027, FR-049, NFR-029 |
| AC-007 | FR-028, FR-030, NFR-018 |
| AC-008 | FR-031, FR-043 |
| AC-009 | FR-032, FR-034, FR-044 |
| AC-010 | DR-006, FR-033, FR-035, NFR-018 |
| AC-011 | DR-006, FR-034, FR-044 |
| AC-012 | FR-037, FR-078 |
| AC-013 | FR-037, FR-039, FR-044, FR-078 |
| AC-014 | FR-046, FR-078 |
| AC-015 | FR-045, FR-079 |
| AC-016 | FR-045 |
| AC-017 | DR-005, FR-029, FR-073, NFR-021 |
| AC-018 | FR-040, FR-085, NFR-008, NFR-047 |
| AC-019 | FR-041, FR-085, NFR-008, NFR-010 |
| AC-020 | FR-039, FR-085, NFR-008 |
| AC-021 | FR-056, FR-057 |
| AC-022 | DR-009, FR-057 |
| AC-023 | FR-060, FR-061 |
| AC-024 | FR-062 |
| AC-025 | DR-007, DR-010, FR-039, FR-063 |
| AC-026 | FR-039, FR-063, NFR-018 |
| AC-027 | FR-026, FR-091 |
| AC-028 | DR-010, FR-026, FR-027, FR-091 |
| AC-029 | DR-004, DR-012, FR-076, FR-080, FR-088 |
| AC-030 | NFR-024, NFR-025 |
| AC-031 | NFR-042, NFR-043, NFR-044, NFR-045 |
| AC-032 | DR-008, FR-052, FR-054 |
| AC-033 | EIR-002, EIR-005, FR-050, FR-051, NFR-019, NFR-020 |
| AC-034 | FR-083, FR-085, NFR-011 |
| SA-TC-001 | FR-028, FR-077, NFR-017 |
| SA-TC-002 | FR-030, NFR-018 |
| SA-TC-003 | FR-030, NFR-018 |
| SA-TC-004 | EIR-001, FR-034, FR-037, NFR-020 |
| SA-TC-005 | DR-006, FR-033, FR-035, FR-039, FR-044 |
| SA-TC-006 | FR-037, FR-078, NFR-019, NFR-020 |
| SA-TC-007 | FR-043, FR-078 |
| SA-TC-008 | FR-045, FR-046, FR-079, NFR-017 |
| SA-TC-009 | FR-045, FR-046, FR-085 |
| SA-TC-010 | DR-004, FR-075, FR-080, NFR-018 |
| SA-TC-011 | DR-008, FR-052, FR-054 |
| SA-TC-012 | DR-010, FR-026, FR-039, FR-063 |
| SA-TC-013 | FR-039, FR-063, NFR-017, NFR-018 |
| SA-TC-014 | FR-021, FR-022, NFR-018 |
| SA-TC-015 | FR-084, FR-085, NFR-008, NFR-016 |
| SA-TC-016 | DR-009, FR-060, FR-061 |
| SA-TC-017 | EIR-003, FR-055, FR-064, NFR-019, NFR-020 |
| SA-TC-018 | FR-084, FR-085, NFR-008, NFR-011 |
| UX-TC-001 | FR-012, FR-013, FR-014 |
| UX-TC-002 | FR-015 |
| UX-TC-003 | FR-007, FR-023, FR-031 |
| UX-TC-004 | FR-025, FR-027 |
| UX-TC-005 | FR-034, FR-036, FR-037 |
| UX-TC-006 | FR-041, FR-053 |
| UX-TC-007 | FR-056, FR-057, FR-062 |
| UX-TC-008 | FR-065, FR-072 |
| UX-TC-009 | FR-074, FR-075 |
| UX-TC-010 | FR-043, FR-045, FR-050, FR-079 |
| UX-TC-011 | FR-059 |
| UX-TC-012 | FR-039, FR-063 |
| UX-TC-013 | FR-084, FR-085 |
| UX-TC-014 | NFR-025 |

### 9.4 Orphan and gap disposition

| Dimension | Disposition | Authority / gate |
| --- | --- | --- |
| Original BREQ association | FR-001–008 missing direct original association; P BREQ-004/013; do not promote to O. BREQ-021/022 deferred. | SRS §10; RDR |
| Original BR/INV | Grouped source tables partial; P/CR-context references are not exhaustive; shared rules reviewed in relevant domain. | BRP; SRS §10 |
| UC and module | FR-055 cross-cutting; FR-007/016/100 have no explicit SDD module association; P ownership navigation. | UCS §8; SDD §05 |
| Public API | 96 FR linked to original operation records. FR-055 internal EP-G17, FR-016/087/100 deferred EP-G14/15/16; remaining 20-gap register governs completeness. | API §13; RDR-G19/G23 |
| UI and database | 55 logical views have recorded requirement ID associations; UI-X-008 is a proposed privacy/retention link to NFR-048 and DR-013 (UXD § supporting view, no operative permission). View or table link is not wire route, schema or enforcement evidence. DR-014 fixture exception. | UXD; DBD |
| Verification | All requirements have P intent; missing original scenario anchor is a test-design task, not N/A. | Doc21; RDR-G21 |
| Unresolved decisions | All 24 residual groups remain open; 22 directly represented in row gates, RDR-G01 (kickoff capacity/budget) and RDR-G19 (OpenAPI and client drift) are global gates; other gates apply by affected work. 19 P actions denied. | RDR §08; AUT §14 |

### 9.5 Cross-document audit findings

Analysis findings are not new approved business decisions. Severity reflects drafting/implementation relevance, not
newly measured production risk; the RDR owns decision status. Resolve affected gates before implementation or
acceptance, not necessarily before repository setup.

| Finding | Severity | Finding / mismatch | Source anchor | Resolution / implementation gate |
| --- | --- | --- | --- | --- |
| RTM-A01 | High | Original traceability is partial | SRS §10; source §§3.40/4.57/5.56/6.52 | 171 requirements recorded, distinguish original and proposed; no coverage conflation. |
| RTM-A02 | High | Eight identity FRs lack original direct BREQ link | FR-001–008; source §3.40/4.57 | Review P BREQ-004/013; preserve identity security and guest purchase intent. |
| RTM-A03 | Medium | NFR/DR/EIR upstream trace is sparse | SRS §§5–7, 10 | Use reasoned quality, data and integration business objective links; not invented BREQs. |
| RTM-A04 | High | Two future business requirements have no current software scope | BREQ-021/022 | Keep explicitly deferred; no loyalty/POS delivery gate in demo. |
| RTM-A05 | High | Original grouped BR links do not exhaust guards | SRS §10.2; BRP §16 | Do not propagate all group relations as hard constraints; review BR-CR and P context. |
| RTM-A06 | High | CR changes supersede older statements | CR-001–008; SRS v1.1 | Link 27 direct targets; apply effective clauses and update impacted tests. |
| RTM-A07 | High | FR-094 supporting clause separate from CR | SRS FR-094; EP-G01; UI-A-021 | Preserve M policy management; no ninth CR or optional-CMS substitution. |
| RTM-A08 | High | UC direct association is not complete behavior proof | UCS §8.1; FR-055 | 99 direct FR associations; notifications cross-cutting, link job and evidence. |
| RTM-A09 | Medium | Three FRs absent from explicit SDD module table | FR-007/016/100; SDD §05 | Candidate checkout/identity, wishlist and reviews ownership; review release boundaries. |
| RTM-A10 | High | API route association not contract completeness | API §15; 96 FR associated | Review exact per-method scope, DTO, permission and 20 gap records; 4 missing routes classified separately. |
| RTM-A11 | High | Mandatory internal notification no public send route | FR-055; EIR-003; EP-G17 | Trace outbox/job/provider contract and failure recovery; justify N/A public route. |
| RTM-A12 | Medium | Deferred route gaps | FR-016/087/100; EP-G14–16 | C/S/C scope unchanged; implement only enabled release. |
| RTM-A13 | High | Mandatory COD collection contract incomplete | FR-038; EP-G02 | Separate collection evidence, settlement and role scopes; RDR-G13. |
| RTM-A14 | High | Private return evidence and product media contracts differ | FR-058/071; EIR-004; EP-G03/04 | Do not inherit staff upload authority for customer evidence; RDR-G17. |
| RTM-A15 | High | Privilege and guest proof incomplete | EP-G07–09; AUT; SEC | Keep bootstrap, approval, audience/CSRF/revocation decisions open. |
| RTM-A16 | High | API exact DTO/status/error and OpenAPI absent | API §14; RDR-G19 | Link executable contract when validated; no fake endpoint completion. |
| RTM-A17 | High | Candidate permissions not approved | AUT §06/14; RDR §08 | All 19 P actions remain denied, D decompositions need validation; never infer from RTM. |
| RTM-A18 | High | Table name link not constraint evidence | DBD §14–19 | Validate exact migration/FK/check/unique and transaction guard in real PG. |
| RTM-A19 | High | DR-015 facts independent of reporting UI | CR-008; SRS DR-015 | Mandatory recognition/cost/settlement data preserved even while FR-095–098 deferred. |
| RTM-A20 | High | Monetary unit residual and cost rounding open | CR-005/008; RDR-G15 | Retain exact arithmetic/caps; close residual rule before affected calculations. |
| RTM-A21 | High | Payment timeout cannot authorize release | CR-001; SA-TC-006 | Test definitive outcome, 15/5/60 rule, late/excess success and no terminal reopen. |
| RTM-A22 | High | COD deadline and packed cancel races | CR-002/003; SA-TC-007–009 | Serialize confirm/expiry and cancel/dispatch, only physical handover consumes. |
| RTM-A23 | High | Inspection and quantity rules are independent of refund | CR-004; INV-008/023/024 | Require eligible inspection, allocation, restock and refund separately; no over-return. |
| RTM-A24 | Medium | UI mixed release shorthand obscures associations | UI-A-021/022 | Explicitly recover FR-093 and FR-098 from exact view rows; retain S/C. |
| RTM-A25 | High | UI presence is not authorization or route | UXD §08; AUT; API | Views may include multiple gated commands; no new permission or endpoint implied. |
| RTM-A26 | Medium | NFRs frequently cross-cut UI and API | NFR-001–050 | Link shared responsive, security, performance, recovery and engineering suites rather than every screen. |
| RTM-A27 | High | Planned scenarios do not cover every clause | 34 AC/18 SA-TC/14 UX-TC | Review every requirement and effective clause; define missing positive/negative/boundary tests in Doc21. |
| RTM-A28 | Medium | AC-003 reconstructed from original example | SRS §9.1; source §3.40 | Retain provenance and exact expected single winner; not independent original row. |
| RTM-A29 | High | Targets are not measured outcomes | NFR-001–005/022/024/037/043/044 | Require actual environment, workload and measured evidence; no runtime claim. |
| RTM-A30 | High | Security and accessibility verification need actual evidence | SEC §15; ENG §12; DS §09 | No known critical/high exploitable findings at release; manual/automated WCAG review, actual test results. |
| RTM-A31 | High | Restore and external recovery need separate evidence | AC-031; NFR-042–045 | Clean restore and reconciliation; measure RPO/RTO, distinguish backup existence from restoration. |
| RTM-A32 | Medium | Backlog links are proposed associations | PBL §12; all 171 linked | Do not treat BL mapping as implementation or estimate per requirement; one issue may serve many requirements. |
| RTM-A33 | Medium | M/S/C counts differ between requirement and work item | 86/11/3 vs 91/7/3 | Keep separate denominators; engineering work has priority independent of FR. |
| RTM-A34 | High | Early COD slice is not full MVP | PMP §04/09/10 | Keep thin-slice gates and full release acceptance separate; no schedule commitment. |
| RTM-A35 | High | All residual gates remain open pending evidence | RDR-G01–24 | Use gate reference and linked decision/issue; no re-scoring, auto closure or new ownership. |
| RTM-A36 | Medium | Traceability maintenance drift | SRS §13; ENG; PBL; RDR | Single RTM stable IDs, reverse derived views, update affected links in same PR; do not copy normative text. |
| RTM-A37 | High | Commercial operation out of scope | DR-014; NFR-046; EIR-006; RDR-G24 | Synthetic-only, mock/sandbox, no live transactions or legal compliance claim. |
| RTM-A38 | Medium | Blank link and N/A need explicit disposition | All matrices | Differentiate cross-cutting, absent evidence, unresolved gap and deferred; never fill mechanically. |
| RTM-A39 | Medium | Source identifiers and abbreviations can drift | Original trace tables; APIR vs API; UI vs UC; DS vs DR | Validate registry IDs and expand shorthand only in correct context; retain original snapshots. |
| RTM-A40 | High | No executable verification evidence yet | Doc21 pending; test specifications/report later | Set all requirements evidence pending; link actual run IDs, environment and release applicability later. |

<a id="section-10-maintenance-change-control-and-approval"></a>

## 10 Maintenance Change Control and Approval

1. For a scope, rule, requirement or contract change, record the change in SRS/BRP or relevant decision authority;
   preserve original ID and amendment history.
2. Inspect affected upstream/analysis, design and delivery rows; update only impacted links with explicit provenance.
   Review API, DB, UI, AUT and PBL authority documents in the same change.
3. Reassess relevant risk/decision gates and verification focus. Never infer permissions or mark a gate closed without
   actual evidence and owner decision.
4. Recompute reverse associations and static ID coverage; record missing or deferred links with reasons. Keep source
   snapshots immutable; stable IDs are primary.
5. Track execution in GitHub issues/test artifacts when available; link immutable run evidence from test report rather
   than duplicating operational status in RTM.
6. Before release, reconcile mandatory and enabled scope, test evidence and unresolved acceptance blockers against
   PMP/ENG. Record owner sign-off with actual date and version.

### 10.1 Static validation performed

| Check | Result |
| --- | --- |
| Approved references | 19 local files resolved |
| Requirement IDs / source anchors | 171 unique effective SRS IDs; original source line IDs checked; 171 upstream/design/verification records |
| FR priority | 86 M / 11 S / 3 C; separate from backlog 91/7/3 |
| Original source tables | All six historical table snapshots matched transcript rows |
| Design references | All referenced UC, API, UI, BL, EP-G and RDR-G IDs resolve to their registers; named DB focus resolves to dictionary (DR-014 fixture exception) |
| Coverage | 101/101 backlog IDs; 20/20 API gaps; 34/34 AC; 18/18 SA-TC; 14/14 UX-TC anchors represented |
| Amendments | 8/8; 27 direct targets checked against effective SRS; FR-094 separately retained |
| Approval boundary | No permissions, provider contract, migration, test pass or readiness claim introduced; all verification NE |

Limitations: existence/anchor and cardinality checks do not prove semantic completeness. Original group mappings and
curated focus links may cover only part of a requirement. Proposed WFS/ADR navigation and verification intents are
analytical additions; inspect actual control/operation scope before implementation. Exact DTO, schema, permissions,
provider behavior, test definitions, runtime and release evidence are unresolved in their authoritative registers.

**Approval record.** The Project Owner approved RTM v1.0 with the foundational documents.

<a id="section-appendix-a-source-traceability"></a>

## Appendix A Source Traceability

The following table snapshots come directly from SHAAJ.md, with source shorthand preserved. They are not edited
normative registers; effective SRS and BRP govern.

### BO → BREQ (§2.27)

Source physical lines L1948–L1975.

| Business objective | Related requirements |
| ------------------------------- | --------------------------------- |
| BO-001 — Digital sales channel | BREQ-001, 004 |
| BO-002 — Nationwide reach | BREQ-005, 008 |
| BO-003 — Shopping experience | BREQ-002, 003, 010, 011, 015 |
| BO-004 — Centralized operations | BREQ-007, 009, 012, 013, 014, 018 |
| BO-005 — Inventory efficiency | BREQ-006, 007 |
| BO-006 — Marketing | BREQ-016, 018, 019, 020, 021 |
| BO-007 — Data-driven decisions | BREQ-009, 014, 017 |
| BO-008 — Business expansion | BREQ-019, 021, 022 |

### BR → software requirement (§3.39)

Source physical lines L3358–L3396.

| Business rules | Related functional requirements |
| -------------------------------------------- | ------------------------------- |
| BR-001, 002 — Unique identifiers | FR-065, 069; DR-001, 002 |
| BR-003, 004 — Publication and visibility | FR-010, 015, 072 |
| BR-005 — Valid selling price | FR-070, 072 |
| BR-006 — Historical product preservation | FR-073 |
| BR-007 — Multiple collections | FR-067 |
| BR-008, 009 — Valid SKU-level inventory | FR-074, 077 |
| BR-010 — Quantity validation | FR-017, 018, 022, 028 |
| BR-011 — Cart does not reserve stock | FR-017, 028 |
| BR-012, 013 — Reservation and release | FR-028, 037, 078 |
| BR-014, 015 — Inspection and adjustment | FR-060, 061, 076, 080 |
| BR-016, 017 — Guest checkout and order ID | FR-007, 023, 029 |
| BR-018 — Contact and delivery address | FR-024 |
| BR-019, 020 — Historical order snapshots | FR-029, 073 |
| BR-021 — Valid state transition | FR-045, 048 |
| BR-022, 023 — Cancellation and authorization | FR-046, 085 |
| BR-024 — BDT currency | NFR-029, DR-006 |
| BR-025, 026 — Payment verification | FR-034, 035 |
| BR-027 — COD confirmation | FR-031, 043 |
| BR-028 — Refund amount constraint | FR-039 |
| BR-029 — Independent statuses | FR-033, 044, 045 |
| BR-030 — Refund records | FR-039, 063 |
| BR-031, 032, 033 — Coupon eligibility | FR-090, 091 |
| BR-034, 035 — Discount limits | FR-026, 027, 091 |
| BR-036, 037 — Return eligibility | FR-056, 057 |
| BR-038 — Replacement availability | FR-062 |
| BR-039, 040 — Inspection and resolution | FR-059, 060, 063 |
| BR-041, 042 — Staff access | FR-082, 084, 085 |
| BR-043 — Audit records | FR-048, 080, 088 |
| BR-044 — Financial record integrity | FR-035, 039; DR-006, 007, 013 |
| BR-045 — Customer information privacy | FR-086, NFR-047 |

### BREQ → FR and verification (§3.40)

Source physical lines L3397–L3425.

| Business requirement | Related FR | Verification reference |
| --------------------------------------- | ----------------------- | ------------------------------- |
| BREQ-001 — Digital sales channel | 009–015 | Storefront walkthrough |
| BREQ-002 — Accurate product information | 015, 065–072 | AC-001, 002 |
| BREQ-003 — Product discovery | 010–014 | Search and filter tests |
| BREQ-004 — Online purchasing | 017–030 | AC-003–007 |
| BREQ-005 — Payment methods | 031–037 | AC-008–013 |
| BREQ-006 — Accurate inventory | 074–081 | AC-003, 014, 015 |
| BREQ-007 — Order processing | 040–048 | AC-016, 017 |
| BREQ-008 — Delivery operations | 049–054 | AC-006, 032, 033 |
| BREQ-009 — Financial records | 033–039, 063 | AC-010, 025, 026 |
| BREQ-010 — Order tracking | 040, 041, 051–055 | AC-018, 019, 032 |
| BREQ-011 — Returns and exchanges | 056–064 | AC-021–026 |
| BREQ-012 — Staff operations | 082–089, 099 | AC-020, 029, 034 |
| BREQ-013 — Information protection | 085, 086; NFR-006–016 | AC-018–020, 034 |
| BREQ-014 — Historical records | 029, 048, 073, 080, 088 | AC-017, 029, 031 |
| BREQ-015 — Business policies | 089, 094 | Policy publication tests |
| BREQ-016 — Promotions | 026, 090–092 | AC-027, 028 |
| BREQ-017 — Reporting | 095–098 | Report reconciliation tests |
| BREQ-018 — Content management | 093, 094 | Content publication tests |
| BREQ-019 — Customer retention | 016, 055 | Wishlist and notification tests |
| BREQ-020 — Product reviews | 100 | Verified purchase tests |
| BREQ-021 — Loyalty program | Deferred | Future release |
| BREQ-022 — POS integration | Deferred | Future release |

### Refined BREQ → FR → UC (§4.57)

Source physical lines L5536–L5567.

| Business requirement | Functional requirement | Use case | Verification |
| -------------------- | ---------------------- | ----------------------------- | ---------------------------------- |
| BREQ-002 | FR-072 | UC-017 | AC-001 |
| BREQ-003 | FR-012–014 | UC-004 | Search/filter scenarios |
| BREQ-004 | FR-028 | UC-007 | SA-TC-001 |
| BREQ-004 | FR-030 | UC-007 | SA-TC-002, 003 |
| BREQ-005 | FR-034, 035 | UC-008 | AC-009–011 |
| BREQ-005 | FR-037 | UC-008 | SA-TC-006 |
| BREQ-006 | FR-077–080 | UC-019, 020, 023 | SA-TC-001, 010 |
| BREQ-007 | FR-043–046 | UC-021, 022, 011 | SA-TC-007–009 |
| BREQ-008 | FR-050–054 | UC-023 | SA-TC-011, AC-032, 033 |
| BREQ-009 | FR-035, 039 | UC-024, 027 | SA-TC-005, 013 |
| BREQ-010 | FR-040, 041, 053 | UC-010 | AC-018, 019 |
| BREQ-011 | FR-056–064 | UC-012, 025–027 | SA-TC-012, 016 |
| BREQ-012 | FR-083–085 | UC-031 | SA-TC-015, 018 |
| BREQ-013 | FR-085, NFR-047 | UC-016, 031 | Authorization scenarios |
| BREQ-014 | FR-029, 048, 080, 088 | UC-007, 020, 032 | AC-017, 029 |
| BREQ-015 | FR-089, 094 | UC-015, 031 | Policy validation |
| BREQ-016 | FR-026, 090–092 | UC-029 | AC-027, 028 |
| BREQ-017 | FR-095–098 | UC-030 | Financial reconciliation scenarios |
| BREQ-018 | FR-093, 094 | UC-029 | Publication scenarios |
| BREQ-019 | FR-016, 055 | UC-013, notification behavior | SA-TC-017 |
| BREQ-020 | FR-100 | UC-014 | Verified purchase scenarios |

### Requirement → architecture (§5.56)

Source physical lines L8142–L8160.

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

### Requirement → UX (§6.52)

Source physical lines L10402–L10429.

| Requirement | UI/UX solution | Verification |
| ----------- | -------------------------------------------- | ------------------------ |
| FR-007 | Prominent guest checkout | UX-TC-003 |
| FR-013 | Category, size, color and price filters | UX-TC-001 |
| FR-015 | PDP gallery and variant-specific details | UX-TC-002 |
| FR-022 | Cart price and availability conflict states | Checkout exception test |
| FR-027 | Itemized final order summary | UX-TC-004 |
| FR-034 | Payment verification and recovery view | UX-TC-005 |
| FR-041 | Verified guest tracking interface | UX-TC-006 |
| FR-045 | State-dependent administrative actions | UX-TC-010 |
| FR-056 | Structured return and exchange request | UX-TC-007 |
| FR-072 | Product publication validation | UX-TC-008 |
| FR-077 | Stock balance and adjustment validation | UX-TC-009 |
| FR-085 | Role-scoped navigation and action visibility | UX-TC-013 |
| NFR-023 | Responsive layout system | Viewport testing |
| NFR-024 | Accessible UI components | WCAG verification |
| NFR-025 | Keyboard-operable workflows | UX-TC-014 |
| NFR-026 | Inline and contextual form errors | Form validation test |
| NFR-027 | Loading, empty, error and success states | UI state inspection |
| NFR-028 | Explicit high-impact operation confirmation | Refund/cancellation test |

<a id="section-appendix-b-association-provenance-anchors"></a>

## Appendix B Association Provenance Anchors

These line anchors permit targeted review of extracted links. Candidate links not mechanically extracted are identified
in the matrix as P. These are extraction-snapshot anchors; new P navigation and verification focus in this RTM are not
original source associations. UI-X-008 supplemental P link uses UXD L1062–1073; this is not an explicit original
requirement-ID mapping. Stable record IDs are the primary references.

| Requirement | Source references used for extraction |
| --- | --- |
| FR-001 | UCS:L2046 [UC]; SDD:L336 [Module]; API:L145 [API]; UXD:L527 [UI]; UXD:L527 [UX-context]; PBL:L166 [BL] |
| FR-002 | UCS:L2047 [UC]; SDD:L336 [Module]; API:L193 [API]; API:L209 [API]; API:L225 [API]; UXD:L515 [UI]; UXD:L515 [UX-context]; PBL:L174 [BL] |
| FR-003 | UCS:L2048 [UC]; SDD:L336 [Module]; API:L161 [API]; API:L177 [API]; UXD:L527 [UI]; UXD:L527 [UX-context]; UXD:L983 [UI]; UXD:L983 [UX-context]; PBL:L166 [BL] |
| FR-004 | UCS:L2049 [UC]; SDD:L336 [Module]; API:L241 [API]; API:L257 [API]; UXD:L539 [UI]; UXD:L539 [UX-context]; PBL:L182 [BL] |
| FR-005 | UCS:L2050 [UC]; SDD:L338 [Module]; API:L337 [API]; API:L353 [API]; UXD:L551 [UI]; UXD:L551 [UX-context]; PBL:L190 [BL] |
| FR-006 | UCS:L2051 [UC]; SDD:L338 [Module]; API:L369 [API]; API:L385 [API]; API:L401 [API]; API:L417 [API]; UXD:L563 [UI]; UXD:L563 [UX-context]; PBL:L850 [BL] |
| FR-007 | SRS:L742 [BR-O]; UCS:L2052 [UC]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; UXD:L527 [UI]; UXD:L527 [UX-context]; PBL:L427 [BL]; SRC:L10408 [Source UX] |
| FR-008 | UCS:L2053 [UC]; SDD:L336 [Module]; API:L225 [API]; API:L257 [API]; API:L273 [API]; UXD:L515 [UI]; UXD:L515 [UX-context]; UXD:L551 [UI]; UXD:L551 [UX-context]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L182 [BL] |
| FR-009 | SRS:L767 [BREQ-O]; UCS:L2054 [UC]; SDD:L339 [Module]; API:L563 [API]; UXD:L407 [UI]; UXD:L407 [UX-context]; UXD:L635 [UI]; UXD:L635 [UX-context]; PBL:L334 [BL] |
| FR-010 | SRS:L733 [BR-O]; SRS:L767 [BREQ-O]; SRS:L769 [BREQ-O]; UCS:L2055 [UC]; SDD:L339 [Module]; API:L435 [API]; API:L483 [API]; API:L499 [API]; UXD:L419 [UI]; UXD:L419 [UX-context]; PBL:L342 [BL] |
| FR-011 | SRS:L767 [BREQ-O]; SRS:L769 [BREQ-O]; UCS:L2056 [UC]; SDD:L339 [Module]; API:L515 [API]; API:L531 [API]; UXD:L431 [UI]; UXD:L431 [UX-context]; PBL:L342 [BL] |
| FR-012 | SRS:L767 [BREQ-O]; SRS:L769 [BREQ-O]; SRC:L5543 [BREQ-O]; SRC:L5543 [Refined UC context]; UCS:L2057 [UC]; SDD:L339 [Module]; API:L547 [API]; UXD:L443 [UI]; UXD:L443 [UX-context]; PBL:L350 [BL] |
| FR-013 | SRS:L767 [BREQ-O]; SRS:L769 [BREQ-O]; SRC:L5543 [BREQ-O]; SRC:L5543 [Refined UC context]; UCS:L2058 [UC]; SDD:L339 [Module]; API:L435 [API]; API:L499 [API]; API:L531 [API]; API:L547 [API]; UXD:L419 [UI]; UXD:L419 [UX-context]; UXD:L431 [UI]; UXD:L431 [UX-context]; UXD:L443 [UI]; UXD:L443 [UX-context]; PBL:L358 [BL]; SRC:L10409 [Source UX] |
| FR-014 | SRS:L767 [BREQ-O]; SRS:L769 [BREQ-O]; SRC:L5543 [BREQ-O]; SRC:L5543 [Refined UC context]; UCS:L2059 [UC]; SDD:L339 [Module]; API:L435 [API]; API:L499 [API]; API:L531 [API]; API:L547 [API]; UXD:L419 [UI]; UXD:L419 [UX-context]; UXD:L431 [UI]; UXD:L431 [UX-context]; UXD:L443 [UI]; UXD:L443 [UX-context]; PBL:L358 [BL] |
| FR-015 | SRS:L733 [BR-O]; SRS:L767 [BREQ-O]; SRS:L768 [BREQ-O]; UCS:L2060 [UC]; SDD:L339 [Module]; API:L451 [API]; API:L467 [API]; UXD:L455 [UI]; UXD:L455 [UX-context]; PBL:L367 [BL]; PBL:L375 [BL]; SRC:L10410 [Source UX] |
| FR-016 | SRS:L785 [BREQ-O]; SRC:L5561 [BREQ-O]; SRC:L5561 [Refined UC context]; UCS:L2061 [UC]; API:L2323 [API gap]; UXD:L623 [UI]; UXD:L623 [UX-context]; PBL:L908 [BL] |
| FR-017 | SRS:L738 [BR-O]; SRS:L739 [BR-O]; SRS:L770 [BREQ-O]; UCS:L2062 [UC]; SDD:L341 [Module]; API:L629 [API]; UXD:L455 [UI]; UXD:L455 [UX-context]; UXD:L467 [UI]; UXD:L467 [UX-context]; PBL:L383 [BL]; PBL:L391 [BL] |
| FR-018 | SRS:L738 [BR-O]; SRS:L770 [BREQ-O]; UCS:L2063 [UC]; SDD:L341 [Module]; API:L645 [API]; API:L661 [API]; UXD:L467 [UI]; UXD:L467 [UX-context]; PBL:L383 [BL]; PBL:L391 [BL] |
| FR-019 | SRS:L770 [BREQ-O]; UCS:L2064 [UC]; SDD:L341 [Module]; API:L645 [API]; API:L661 [API]; API:L677 [API]; UXD:L467 [UI]; UXD:L467 [UX-context]; PBL:L383 [BL] |
| FR-020 | SRS:L770 [BREQ-O]; UCS:L2065 [UC]; SDD:L341 [Module]; API:L613 [API]; API:L629 [API]; API:L645 [API]; API:L661 [API]; API:L677 [API]; UXD:L467 [UI]; UXD:L467 [UX-context]; PBL:L383 [BL]; PBL:L391 [BL] |
| FR-021 | SRS:L770 [BREQ-O]; BRP:L746 [CR]; BRP:L746 [BR-CR]; BRP:L746 [INV-CR]; UCS:L2066 [UC]; SDD:L341 [Module]; API:L193 [API]; API:L613 [API]; API:L693 [API]; UXD:L467 [UI]; UXD:L467 [UX-context]; UXD:L515 [UI]; UXD:L515 [UX-context]; PBL:L383 [BL]; PBL:L399 [BL] |
| FR-022 | SRS:L738 [BR-O]; SRS:L770 [BREQ-O]; BRP:L746 [CR]; BRP:L746 [BR-CR]; BRP:L746 [INV-CR]; UCS:L2067 [UC]; SDD:L341 [Module]; API:L193 [API]; API:L693 [API]; UXD:L467 [UI]; UXD:L467 [UX-context]; UXD:L515 [UI]; UXD:L515 [UX-context]; PBL:L391 [BL]; PBL:L399 [BL]; SRC:L10411 [Source UX] |
| FR-023 | SRS:L742 [BR-O]; SRS:L770 [BREQ-O]; UCS:L2068 [UC]; SDD:L342 [Module]; API:L709 [API]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L427 [BL] |
| FR-024 | SRS:L743 [BR-O]; SRS:L770 [BREQ-O]; UCS:L2069 [UC]; SDD:L342 [Module]; API:L709 [API]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L410 [BL]; PBL:L427 [BL] |
| FR-025 | SRS:L770 [BREQ-O]; UCS:L2070 [UC]; SDD:L342 [Module]; API:L595 [API]; API:L709 [API]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L410 [BL] |
| FR-026 | SRS:L754 [BR-O]; SRS:L770 [BREQ-O]; SRS:L782 [BREQ-O]; SRC:L5558 [BREQ-O]; SRC:L5558 [Refined UC context]; BRP:L745 [CR]; BRP:L745 [BR-CR]; BRP:L745 [INV-CR]; UCS:L2071 [UC]; SDD:L342 [Module]; API:L709 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L874 [BL] |
| FR-027 | SRS:L754 [BR-O]; SRS:L770 [BREQ-O]; BRP:L745 [CR]; BRP:L745 [BR-CR]; BRP:L745 [INV-CR]; UCS:L2072 [UC]; SDD:L342 [Module]; API:L709 [API]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L418 [BL]; SRC:L10412 [Source UX] |
| FR-028 | SRS:L738 [BR-O]; SRS:L739 [BR-O]; SRS:L740 [BR-O]; SRS:L770 [BREQ-O]; SRC:L5544 [BREQ-O]; SRC:L5544 [Refined UC context]; UCS:L2073 [UC]; SDD:L342 [Module]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L308 [BL]; PBL:L435 [BL]; SRC:L8146 [Source design] |
| FR-029 | SRS:L742 [BR-O]; SRS:L744 [BR-O]; SRS:L770 [BREQ-O]; SRS:L780 [BREQ-O]; SRC:L5556 [BREQ-O]; SRC:L5556 [Refined UC context]; UCS:L2074 [UC]; SDD:L342 [Module]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; UXD:L503 [UI]; UXD:L503 [UX-context]; PBL:L435 [BL]; PBL:L514 [BL] |
| FR-030 | SRS:L770 [BREQ-O]; SRC:L5545 [BREQ-O]; SRC:L5545 [Refined UC context]; UCS:L2075 [UC]; SDD:L342 [Module]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; UXD:L503 [UI]; UXD:L503 [UX-context]; PBL:L444 [BL]; SRC:L8147 [Source design] |
| FR-031 | SRS:L749 [BR-O]; SRS:L771 [BREQ-O]; UCS:L2076 [UC]; SDD:L344 [Module]; API:L725 [API]; UXD:L479 [UI]; UXD:L479 [UX-context]; PBL:L453 [BL] |
| FR-032 | SRS:L771 [BREQ-O]; UCS:L2077 [UC]; SDD:L344 [Module]; API:L725 [API]; API:L789 [API]; API:L2318 [API gap]; UXD:L479 [UI]; UXD:L479 [UX-context]; UXD:L491 [UI]; UXD:L491 [UX-context]; PBL:L462 [BL]; PBL:L479 [BL] |
| FR-033 | SRS:L751 [BR-O]; SRS:L771 [BREQ-O]; SRS:L775 [BREQ-O]; BRP:L741 [CR]; BRP:L741 [BR-CR]; BRP:L741 [INV-CR]; UCS:L2078 [UC]; SDD:L344 [Module]; API:L725 [API]; API:L789 [API]; API:L805 [API]; API:L1481 [API]; API:L2161 [API]; API:L2329 [API gap]; UXD:L491 [UI]; UXD:L491 [UX-context]; UXD:L815 [UI]; UXD:L815 [UX-context]; PBL:L470 [BL]; PBL:L487 [BL] |
| FR-034 | SRS:L748 [BR-O]; SRS:L771 [BREQ-O]; SRS:L775 [BREQ-O]; SRC:L5546 [BREQ-O]; SRC:L5546 [Refined UC context]; BRP:L741 [CR]; BRP:L741 [BR-CR]; BRP:L741 [INV-CR]; UCS:L2079 [UC]; SDD:L344 [Module]; API:L789 [API]; API:L805 [API]; API:L1497 [API]; API:L2161 [API]; API:L2329 [API gap]; UXD:L491 [UI]; UXD:L491 [UX-context]; UXD:L815 [UI]; UXD:L815 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L470 [BL]; PBL:L487 [BL]; SRC:L8148 [Source design]; SRC:L10413 [Source UX] |
| FR-035 | SRS:L748 [BR-O]; SRS:L760 [BR-O]; SRS:L771 [BREQ-O]; SRS:L775 [BREQ-O]; SRC:L5546 [BREQ-O]; SRC:L5546 [Refined UC context]; SRC:L5551 [BREQ-O]; SRC:L5551 [Refined UC context]; BRP:L741 [CR]; BRP:L741 [BR-CR]; BRP:L741 [INV-CR]; UCS:L2080 [UC]; SDD:L344 [Module]; API:L789 [API]; API:L1497 [API]; API:L2161 [API]; API:L2329 [API gap]; UXD:L491 [UI]; UXD:L491 [UX-context]; UXD:L815 [UI]; UXD:L815 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L487 [BL]; PBL:L751 [BL] |
| FR-036 | SRS:L771 [BREQ-O]; SRS:L775 [BREQ-O]; BRP:L741 [CR]; BRP:L741 [BR-CR]; BRP:L741 [INV-CR]; UCS:L2081 [UC]; SDD:L344 [Module]; API:L789 [API]; API:L2329 [API gap]; UXD:L491 [UI]; UXD:L491 [UX-context]; UXD:L815 [UI]; UXD:L815 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L487 [BL]; PBL:L496 [BL] |
| FR-037 | SRS:L740 [BR-O]; SRS:L771 [BREQ-O]; SRS:L775 [BREQ-O]; SRC:L5547 [BREQ-O]; SRC:L5547 [Refined UC context]; BRP:L741 [CR]; BRP:L741 [BR-CR]; BRP:L741 [INV-CR]; UCS:L2082 [UC]; SDD:L344 [Module]; API:L789 [API]; API:L805 [API]; API:L1497 [API]; API:L1545 [API]; API:L1561 [API]; API:L2161 [API]; API:L2329 [API gap]; UXD:L491 [UI]; UXD:L491 [UX-context]; UXD:L815 [UI]; UXD:L815 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L496 [BL] |
| FR-038 | SRS:L775 [BREQ-O]; UCS:L2083 [UC]; SDD:L347 [Module]; API:L1481 [API]; API:L1497 [API]; API:L1513 [API]; API:L1529 [API]; API:L1545 [API]; API:L1561 [API]; API:L2177 [API]; API:L2311 [API gap]; UXD:L839 [UI]; UXD:L839 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L599 [BL] |
| FR-039 | SRS:L750 [BR-O]; SRS:L752 [BR-O]; SRS:L760 [BR-O]; SRS:L775 [BREQ-O]; SRC:L5551 [BREQ-O]; SRC:L5551 [Refined UC context]; BRP:L745 [CR]; BRP:L745 [BR-CR]; BRP:L745 [INV-CR]; UCS:L2084 [UC]; SDD:L347 [Module]; API:L773 [API]; API:L1401 [API]; API:L1577 [API]; API:L1593 [API]; API:L1609 [API]; API:L2322 [API gap]; UXD:L827 [UI]; UXD:L827 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L674 [BL]; PBL:L682 [BL]; PBL:L691 [BL]; SRC:L8149 [Source design] |
| FR-040 | SRS:L773 [BREQ-O]; SRS:L776 [BREQ-O]; SRC:L5552 [BREQ-O]; SRC:L5552 [Refined UC context]; UCS:L2085 [UC]; SDD:L343 [Module]; API:L741 [API]; API:L757 [API]; UXD:L575 [UI]; UXD:L575 [UX-context]; UXD:L587 [UI]; UXD:L587 [UX-context]; PBL:L522 [BL] |
| FR-041 | SRS:L773 [BREQ-O]; SRS:L776 [BREQ-O]; SRC:L5552 [BREQ-O]; SRC:L5552 [Refined UC context]; UCS:L2086 [UC]; SDD:L343 [Module]; API:L821 [API]; API:L837 [API]; API:L853 [API]; API:L2318 [API gap]; UXD:L599 [UI]; UXD:L599 [UX-context]; PBL:L530 [BL]; SRC:L10414 [Source UX] |
| FR-042 | SRS:L773 [BREQ-O]; UCS:L2087 [UC]; SDD:L343 [Module]; API:L1321 [API]; API:L1337 [API]; UXD:L779 [UI]; UXD:L779 [UX-context]; PBL:L539 [BL] |
| FR-043 | SRS:L749 [BR-O]; SRS:L773 [BREQ-O]; SRC:L5549 [BREQ-O]; SRC:L5549 [Refined UC context]; BRP:L742 [CR]; BRP:L742 [BR-CR]; BRP:L742 [INV-CR]; UCS:L2088 [UC]; SDD:L343 [Module]; API:L1353 [API]; UXD:L791 [UI]; UXD:L791 [UX-context]; PBL:L453 [BL]; PBL:L505 [BL] |
| FR-044 | SRS:L751 [BR-O]; SRS:L773 [BREQ-O]; SRC:L5549 [BREQ-O]; SRC:L5549 [Refined UC context]; BRP:L741 [CR]; BRP:L741 [BR-CR]; BRP:L741 [INV-CR]; UCS:L2089 [UC]; SDD:L343 [Module]; API:L805 [API]; API:L1497 [API]; API:L1561 [API]; API:L2161 [API]; API:L2329 [API gap]; UXD:L491 [UI]; UXD:L491 [UX-context]; UXD:L791 [UI]; UXD:L791 [UX-context]; UXD:L815 [UI]; UXD:L815 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L470 [BL]; PBL:L487 [BL]; PBL:L496 [BL] |
| FR-045 | SRS:L745 [BR-O]; SRS:L751 [BR-O]; SRS:L773 [BREQ-O]; SRC:L5549 [BREQ-O]; SRC:L5549 [Refined UC context]; BRP:L743 [CR]; BRP:L743 [BR-CR]; BRP:L743 [INV-CR]; UCS:L2090 [UC]; SDD:L343 [Module]; API:L1369 [API]; API:L1385 [API]; API:L1417 [API]; API:L1449 [API]; API:L2320 [API gap]; UXD:L791 [UI]; UXD:L791 [UX-context]; PBL:L547 [BL]; PBL:L558 [BL]; PBL:L574 [BL]; PBL:L591 [BL]; SRC:L10415 [Source UX] |
| FR-046 | SRS:L746 [BR-O]; SRS:L773 [BREQ-O]; SRC:L5549 [BREQ-O]; SRC:L5549 [Refined UC context]; BRP:L743 [CR]; BRP:L743 [BR-CR]; BRP:L743 [INV-CR]; UCS:L2091 [UC]; SDD:L343 [Module]; API:L773 [API]; API:L1401 [API]; API:L1417 [API]; API:L2318 [API gap]; UXD:L587 [UI]; UXD:L587 [UX-context]; UXD:L791 [UI]; UXD:L791 [UX-context]; PBL:L547 [BL] |
| FR-047 | SRS:L773 [BREQ-O]; UCS:L2092 [UC]; SDD:L343 [Module]; API:L741 [API]; API:L757 [API]; API:L853 [API]; API:L2319 [API gap]; UXD:L503 [UI]; UXD:L503 [UX-context]; UXD:L791 [UI]; UXD:L791 [UX-context]; PBL:L514 [BL] |
| FR-048 | SRS:L745 [BR-O]; SRS:L759 [BR-O]; SRS:L773 [BREQ-O]; SRS:L780 [BREQ-O]; SRC:L5556 [BREQ-O]; SRC:L5556 [Refined UC context]; UCS:L2093 [UC]; SDD:L343 [Module]; API:L1337 [API]; UXD:L791 [UI]; UXD:L791 [UX-context]; PBL:L547 [BL]; PBL:L558 [BL]; PBL:L574 [BL]; PBL:L591 [BL] |
| FR-049 | SRS:L774 [BREQ-O]; UCS:L2094 [UC]; SDD:L345 [Module]; API:L595 [API]; API:L1867 [API]; API:L1883 [API]; API:L2315 [API gap]; UXD:L803 [UI]; UXD:L803 [UX-context]; UXD:L959 [UI]; UXD:L959 [UX-context]; PBL:L410 [BL]; PBL:L718 [BL] |
| FR-050 | SRS:L774 [BREQ-O]; SRC:L5550 [BREQ-O]; SRC:L5550 [Refined UC context]; UCS:L2095 [UC]; SDD:L345 [Module]; API:L1433 [API]; UXD:L803 [UI]; UXD:L803 [UX-context]; PBL:L566 [BL] |
| FR-051 | SRS:L774 [BREQ-O]; SRS:L776 [BREQ-O]; SRC:L5550 [BREQ-O]; SRC:L5550 [Refined UC context]; UCS:L2096 [UC]; SDD:L345 [Module]; API:L1433 [API]; UXD:L803 [UI]; UXD:L803 [UX-context]; PBL:L566 [BL] |
| FR-052 | SRS:L774 [BREQ-O]; SRS:L776 [BREQ-O]; SRC:L5550 [BREQ-O]; SRC:L5550 [Refined UC context]; UCS:L2097 [UC]; SDD:L345 [Module]; API:L1465 [API]; API:L2177 [API]; UXD:L803 [UI]; UXD:L803 [UX-context]; PBL:L583 [BL] |
| FR-053 | SRS:L774 [BREQ-O]; SRS:L776 [BREQ-O]; SRC:L5550 [BREQ-O]; SRC:L5550 [Refined UC context]; SRC:L5552 [BREQ-O]; SRC:L5552 [Refined UC context]; UCS:L2098 [UC]; SDD:L345 [Module]; API:L757 [API]; API:L853 [API]; API:L2319 [API gap]; UXD:L587 [UI]; UXD:L587 [UX-context]; UXD:L803 [UI]; UXD:L803 [UX-context]; PBL:L530 [BL]; PBL:L583 [BL] |
| FR-054 | SRS:L774 [BREQ-O]; SRS:L776 [BREQ-O]; SRC:L5550 [BREQ-O]; SRC:L5550 [Refined UC context]; UCS:L2099 [UC]; SDD:L345 [Module]; API:L1465 [API]; API:L2177 [API]; API:L2320 [API gap]; UXD:L803 [UI]; UXD:L803 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L583 [BL]; PBL:L591 [BL] |
| FR-055 | SRS:L776 [BREQ-O]; SRS:L785 [BREQ-O]; SRC:L5561 [BREQ-O]; SRC:L5561 [Refined UC context]; UCS:L2100 [UC]; UCS §3 cross-cutting notification context; SDD:L351 [Module]; API:L2326 [API gap]; UXD:L503 [UI]; UXD:L503 [UX-context]; PBL:L608 [BL] |
| FR-056 | SRS:L755 [BR-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; UCS:L2101 [UC]; SDD:L346 [Module]; API:L869 [API]; API:L2318 [API gap]; UXD:L587 [UI]; UXD:L587 [UX-context]; UXD:L611 [UI]; UXD:L611 [UX-context]; PBL:L616 [BL]; SRC:L10416 [Source UX] |
| FR-057 | SRS:L755 [BR-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; BRP:L744 [CR]; BRP:L744 [BR-CR]; BRP:L744 [INV-CR]; UCS:L2102 [UC]; SDD:L346 [Module]; API:L869 [API]; API:L1659 [API]; API:L2321 [API gap]; UXD:L611 [UI]; UXD:L611 [UX-context]; PBL:L616 [BL] |
| FR-058 | SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; UCS:L2103 [UC]; SDD:L346 [Module]; SDD:L352 [Module]; API:L869 [API]; API:L2312 [API gap]; UXD:L611 [UI]; UXD:L611 [UX-context]; PBL:L616 [BL]; PBL:L625 [BL] |
| FR-059 | SRS:L757 [BR-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; UCS:L2104 [UC]; SDD:L346 [Module]; API:L1627 [API]; API:L1643 [API]; API:L1659 [API]; API:L1675 [API]; UXD:L851 [UI]; UXD:L851 [UX-context]; PBL:L633 [BL] |
| FR-060 | SRS:L741 [BR-O]; SRS:L757 [BR-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; BRP:L744 [CR]; BRP:L744 [BR-CR]; BRP:L744 [INV-CR]; UCS:L2105 [UC]; SDD:L346 [Module]; API:L1691 [API]; API:L1707 [API]; API:L2321 [API gap]; UXD:L851 [UI]; UXD:L851 [UX-context]; PBL:L641 [BL] |
| FR-061 | SRS:L741 [BR-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; BRP:L744 [CR]; BRP:L744 [BR-CR]; BRP:L744 [INV-CR]; UCS:L2106 [UC]; SDD:L346 [Module]; API:L1707 [API]; UXD:L851 [UI]; UXD:L851 [UX-context]; PBL:L649 [BL] |
| FR-062 | SRS:L756 [BR-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; BRP:L744 [CR]; BRP:L744 [BR-CR]; BRP:L744 [INV-CR]; UCS:L2107 [UC]; SDD:L346 [Module]; API:L1723 [API]; API:L1739 [API]; API:L2321 [API gap]; UXD:L851 [UI]; UXD:L851 [UX-context]; PBL:L657 [BL]; PBL:L666 [BL] |
| FR-063 | SRS:L752 [BR-O]; SRS:L757 [BR-O]; SRS:L775 [BREQ-O]; SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; BRP:L744 [CR]; BRP:L744 [BR-CR]; BRP:L744 [INV-CR]; UCS:L2108 [UC]; SDD:L346 [Module]; SDD:L347 [Module]; API:L1577 [API]; API:L1593 [API]; API:L1609 [API]; API:L2322 [API gap]; UXD:L827 [UI]; UXD:L827 [UX-context]; UXD:L851 [UI]; UXD:L851 [UX-context]; UXD:L1031 [UI]; UXD:L1031 [UX-context]; PBL:L674 [BL]; PBL:L682 [BL]; PBL:L691 [BL] |
| FR-064 | SRS:L777 [BREQ-O]; SRC:L5553 [BREQ-O]; SRC:L5553 [Refined UC context]; UCS:L2109 [UC]; SDD:L346 [Module]; API:L885 [API]; API:L1627 [API]; API:L1643 [API]; API:L2321 [API gap]; UXD:L587 [UI]; UXD:L587 [UX-context]; UXD:L611 [UI]; UXD:L611 [UX-context]; UXD:L851 [UI]; UXD:L851 [UX-context]; PBL:L608 [BL]; PBL:L633 [BL]; PBL:L666 [BL] |
| FR-065 | SRS:L732 [BR-O]; SRS:L768 [BREQ-O]; UCS:L2110 [UC]; SDD:L339 [Module]; API:L983 [API]; API:L999 [API]; API:L1015 [API]; API:L1031 [API]; UXD:L695 [UI]; UXD:L695 [UX-context]; UXD:L707 [UI]; UXD:L707 [UX-context]; PBL:L243 [BL] |
| FR-066 | SRS:L768 [BREQ-O]; UCS:L2111 [UC]; SDD:L339 [Module]; API:L1143 [API]; API:L1159 [API]; API:L1175 [API]; UXD:L719 [UI]; UXD:L719 [UX-context]; PBL:L227 [BL] |
| FR-067 | SRS:L736 [BR-O]; SRS:L768 [BREQ-O]; UCS:L2112 [UC]; SDD:L339 [Module]; API:L1191 [API]; API:L1207 [API]; API:L1223 [API]; UXD:L731 [UI]; UXD:L731 [UX-context]; PBL:L235 [BL] |
| FR-068 | SRS:L768 [BREQ-O]; UCS:L2113 [UC]; SDD:L339 [Module]; API:L1095 [API]; API:L1111 [API]; API:L1127 [API]; API:L2314 [API gap]; UXD:L743 [UI]; UXD:L743 [UX-context]; PBL:L251 [BL] |
| FR-069 | SRS:L732 [BR-O]; SRS:L768 [BREQ-O]; UCS:L2114 [UC]; SDD:L339 [Module]; API:L1095 [API]; API:L1111 [API]; API:L1127 [API]; UXD:L743 [UI]; UXD:L743 [UX-context]; PBL:L251 [BL] |
| FR-070 | SRS:L734 [BR-O]; SRS:L768 [BREQ-O]; UCS:L2115 [UC]; SDD:L339 [Module]; API:L1015 [API]; API:L1031 [API]; API:L1095 [API]; API:L1111 [API]; API:L1127 [API]; API:L2314 [API gap]; UXD:L707 [UI]; UXD:L707 [UX-context]; UXD:L743 [UI]; UXD:L743 [UX-context]; PBL:L267 [BL] |
| FR-071 | SRS:L768 [BREQ-O]; UCS:L2116 [UC]; SDD:L339 [Module]; SDD:L352 [Module]; API:L1015 [API]; API:L1031 [API]; API:L1303 [API]; API:L2313 [API gap]; UXD:L707 [UI]; UXD:L707 [UX-context]; PBL:L259 [BL]; PBL:L267 [BL] |
| FR-072 | SRS:L733 [BR-O]; SRS:L734 [BR-O]; SRS:L768 [BREQ-O]; SRC:L5542 [BREQ-O]; SRC:L5542 [Refined UC context]; UCS:L2117 [UC]; SDD:L339 [Module]; API:L1047 [API]; UXD:L707 [UI]; UXD:L707 [UX-context]; PBL:L275 [BL]; SRC:L10417 [Source UX] |
| FR-073 | SRS:L735 [BR-O]; SRS:L744 [BR-O]; SRS:L780 [BREQ-O]; UCS:L2118 [UC]; SDD:L339 [Module]; API:L1063 [API]; API:L1079 [API]; UXD:L695 [UI]; UXD:L695 [UX-context]; UXD:L707 [UI]; UXD:L707 [UX-context]; PBL:L275 [BL] |
| FR-074 | SRS:L737 [BR-O]; SRS:L772 [BREQ-O]; UCS:L2119 [UC]; SDD:L340 [Module]; API:L467 [API]; API:L1239 [API]; UXD:L755 [UI]; UXD:L755 [UX-context]; PBL:L283 [BL]; PBL:L292 [BL]; PBL:L308 [BL] |
| FR-075 | SRS:L772 [BREQ-O]; UCS:L2120 [UC]; SDD:L340 [Module]; API:L1271 [API]; UXD:L755 [UI]; UXD:L755 [UX-context]; PBL:L283 [BL] |
| FR-076 | SRS:L741 [BR-O]; SRS:L772 [BREQ-O]; UCS:L2121 [UC]; SDD:L340 [Module]; API:L1287 [API]; UXD:L755 [UI]; UXD:L755 [UX-context]; PBL:L300 [BL] |
| FR-077 | SRS:L737 [BR-O]; SRS:L772 [BREQ-O]; SRC:L5548 [BREQ-O]; SRC:L5548 [Refined UC context]; UCS:L2122 [UC]; SDD:L340 [Module]; API:L725 [API]; API:L1287 [API]; UXD:L755 [UI]; UXD:L755 [UX-context]; PBL:L300 [BL]; PBL:L308 [BL]; SRC:L8150 [Source design]; SRC:L10418 [Source UX] |
| FR-078 | SRS:L740 [BR-O]; SRS:L772 [BREQ-O]; SRC:L5548 [BREQ-O]; SRC:L5548 [Refined UC context]; BRP:L742 [CR]; BRP:L742 [BR-CR]; BRP:L742 [INV-CR]; UCS:L2123 [UC]; SDD:L340 [Module]; API:L773 [API]; API:L1401 [API]; API:L1417 [API]; UXD:L755 [UI]; UXD:L755 [UX-context]; PBL:L317 [BL]; PBL:L496 [BL]; PBL:L505 [BL] |
| FR-079 | SRS:L772 [BREQ-O]; SRC:L5548 [BREQ-O]; SRC:L5548 [Refined UC context]; UCS:L2124 [UC]; SDD:L340 [Module]; API:L1449 [API]; API:L1739 [API]; UXD:L755 [UI]; UXD:L755 [UX-context]; PBL:L317 [BL]; PBL:L574 [BL] |
| FR-080 | SRS:L741 [BR-O]; SRS:L759 [BR-O]; SRS:L772 [BREQ-O]; SRS:L780 [BREQ-O]; SRC:L5548 [BREQ-O]; SRC:L5548 [Refined UC context]; SRC:L5556 [BREQ-O]; SRC:L5556 [Refined UC context]; UCS:L2125 [UC]; SDD:L340 [Module]; API:L1255 [API]; API:L1271 [API]; API:L1287 [API]; UXD:L767 [UI]; UXD:L767 [UX-context]; PBL:L283 [BL]; PBL:L292 [BL]; PBL:L300 [BL]; PBL:L317 [BL]; PBL:L649 [BL] |
| FR-081 | SRS:L772 [BREQ-O]; UCS:L2126 [UC]; SDD:L340 [Module]; API:L1239 [API]; API:L2111 [API]; UXD:L767 [UI]; UXD:L767 [UX-context]; PBL:L858 [BL] |
| FR-082 | SRS:L758 [BR-O]; SRS:L778 [BREQ-O]; UCS:L2127 [UC]; SDD:L336 [Module]; API:L209 [API]; API:L225 [API]; API:L289 [API]; API:L305 [API]; API:L321 [API]; API:L2317 [API gap]; UXD:L671 [UI]; UXD:L671 [UX-context]; UXD:L995 [UI]; UXD:L995 [UX-context]; PBL:L198 [BL] |
| FR-083 | SRS:L778 [BREQ-O]; SRC:L5554 [BREQ-O]; SRC:L5554 [Refined UC context]; UCS:L2128 [UC]; SDD:L353 [Module]; API:L1787 [API]; API:L1803 [API]; API:L1819 [API]; UXD:L935 [UI]; UXD:L935 [UX-context]; PBL:L216 [BL] |
| FR-084 | SRS:L758 [BR-O]; SRS:L778 [BREQ-O]; SRC:L5554 [BREQ-O]; SRC:L5554 [Refined UC context]; BRP:L747 [CR]; BRP:L747 [BR-CR]; BRP:L747 [INV-CR]; UCS:L2129 [UC]; SDD:L337 [Module]; SDD:L353 [Module]; API:L1835 [API]; API:L1851 [API]; API:L1915 [API]; API:L1931 [API]; API:L2316 [API gap]; UXD:L935 [UI]; UXD:L935 [UX-context]; UXD:L947 [UI]; UXD:L947 [UX-context]; UXD:L1019 [UI]; UXD:L1019 [UX-context]; PBL:L216 [BL] |
| FR-085 | SRS:L746 [BR-O]; SRS:L758 [BR-O]; SRS:L778 [BREQ-O]; SRS:L779 [BREQ-O]; SRC:L5554 [BREQ-O]; SRC:L5554 [Refined UC context]; SRC:L5555 [BREQ-O]; SRC:L5555 [Refined UC context]; BRP:L747 [CR]; BRP:L747 [BR-CR]; BRP:L747 [INV-CR]; UCS:L2130 [UC]; SDD:L337 [Module]; SDD:L353 [Module]; API:L209 [API]; API:L225 [API]; API:L289 [API]; API:L305 [API]; API:L321 [API]; API:L1835 [API]; API:L1851 [API]; API:L1915 [API]; API:L1931 [API]; API:L2316 [API gap]; API:L2317 [API gap]; UXD:L671 [UI]; UXD:L671 [UX-context]; UXD:L683 [UI]; UXD:L683 [UX-context]; UXD:L935 [UI]; UXD:L935 [UX-context]; UXD:L947 [UI]; UXD:L947 [UX-context]; UXD:L995 [UI]; UXD:L995 [UX-context]; UXD:L1007 [UI]; UXD:L1007 [UX-context]; UXD:L1019 [UI]; UXD:L1019 [UX-context]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L207 [BL]; PBL:L702 [BL]; SRC:L8151 [Source design]; SRC:L10419 [Source UX] |
| FR-086 | SRS:L761 [BR-O]; SRS:L778 [BREQ-O]; SRS:L779 [BREQ-O]; UCS:L2131 [UC]; SDD:L338 [Module]; SDD:L353 [Module]; API:L1755 [API]; API:L1771 [API]; UXD:L863 [UI]; UXD:L863 [UX-context]; UXD:L875 [UI]; UXD:L875 [UX-context]; PBL:L710 [BL] |
| FR-087 | SRS:L778 [BREQ-O]; UCS:L2132 [UC]; SDD:L338 [Module]; SDD:L353 [Module]; API:L2324 [API gap]; UXD:L875 [UI]; UXD:L875 [UX-context]; PBL:L866 [BL] |
| FR-088 | SRS:L759 [BR-O]; SRS:L778 [BREQ-O]; SRS:L780 [BREQ-O]; SRC:L5556 [BREQ-O]; SRC:L5556 [Refined UC context]; UCS:L2133 [UC]; SDD:L353 [Module]; API:L1899 [API]; UXD:L971 [UI]; UXD:L971 [UX-context]; PBL:L734 [BL] |
| FR-089 | SRS:L778 [BREQ-O]; SRS:L781 [BREQ-O]; SRC:L5557 [BREQ-O]; SRC:L5557 [Refined UC context]; UCS:L2134 [UC]; SDD:L353 [Module]; API:L1867 [API]; API:L1883 [API]; UXD:L959 [UI]; UXD:L959 [UX-context]; PBL:L718 [BL] |
| FR-090 | SRS:L753 [BR-O]; SRS:L782 [BREQ-O]; SRC:L5558 [BREQ-O]; SRC:L5558 [Refined UC context]; UCS:L2135 [UC]; SDD:L348 [Module]; API:L1951 [API]; API:L1967 [API]; API:L1983 [API]; UXD:L887 [UI]; UXD:L887 [UX-context]; PBL:L874 [BL] |
| FR-091 | SRS:L753 [BR-O]; SRS:L754 [BR-O]; SRS:L782 [BREQ-O]; SRC:L5558 [BREQ-O]; SRC:L5558 [Refined UC context]; UCS:L2136 [UC]; SDD:L348 [Module]; API:L1951 [API]; API:L1967 [API]; API:L1983 [API]; UXD:L887 [UI]; UXD:L887 [UX-context]; PBL:L874 [BL] |
| FR-092 | SRS:L782 [BREQ-O]; SRC:L5558 [BREQ-O]; SRC:L5558 [Refined UC context]; UCS:L2137 [UC]; SDD:L348 [Module]; API:L1999 [API]; API:L2015 [API]; API:L2031 [API]; UXD:L731 [UI]; UXD:L731 [UX-context]; UXD:L899 [UI]; UXD:L899 [UX-context]; PBL:L883 [BL] |
| FR-093 | SRS:L784 [BREQ-O]; SRC:L5560 [BREQ-O]; SRC:L5560 [Refined UC context]; UCS:L2138 [UC]; SDD:L349 [Module]; API:L2047 [API]; API:L2063 [API]; API:L2079 [API]; API:L2328 [API gap]; PBL:L891 [BL]; UXD:L911 [UI] |
| FR-094 | SRS:L781 [BREQ-O]; SRS:L784 [BREQ-O]; SRC:L5557 [BREQ-O]; SRC:L5557 [Refined UC context]; SRC:L5560 [BREQ-O]; SRC:L5560 [Refined UC context]; UCS:L2139 [UC]; SDD:L349 [Module]; API:L579 [API]; API:L2310 [API gap]; UXD:L407 [UI]; UXD:L407 [UX-context]; UXD:L635 [UI]; UXD:L635 [UX-context]; UXD:L647 [UI]; UXD:L647 [UX-context]; UXD:L659 [UI]; UXD:L659 [UX-context]; UXD:L911 [UI]; UXD:L911 [UX-context]; PBL:L726 [BL] |
| FR-095 | SRS:L783 [BREQ-O]; SRC:L5559 [BREQ-O]; SRC:L5559 [Refined UC context]; BRP:L748 [CR]; BRP:L748 [BR-CR]; BRP:L748 [INV-CR]; UCS:L2140 [UC]; SDD:L350 [Module]; API:L2095 [API]; API:L2111 [API]; API:L2327 [API gap]; UXD:L683 [UI]; UXD:L683 [UX-context]; UXD:L923 [UI]; UXD:L923 [UX-context]; PBL:L899 [BL] |
| FR-096 | SRS:L783 [BREQ-O]; SRC:L5559 [BREQ-O]; SRC:L5559 [Refined UC context]; BRP:L748 [CR]; BRP:L748 [BR-CR]; BRP:L748 [INV-CR]; UCS:L2141 [UC]; SDD:L350 [Module]; API:L2095 [API]; API:L2111 [API]; API:L2127 [API]; API:L2327 [API gap]; UXD:L683 [UI]; UXD:L683 [UX-context]; UXD:L923 [UI]; UXD:L923 [UX-context]; PBL:L899 [BL] |
| FR-097 | SRS:L783 [BREQ-O]; SRC:L5559 [BREQ-O]; SRC:L5559 [Refined UC context]; BRP:L748 [CR]; BRP:L748 [BR-CR]; BRP:L748 [INV-CR]; UCS:L2142 [UC]; SDD:L350 [Module]; API:L2095 [API]; API:L2127 [API]; API:L2327 [API gap]; UXD:L683 [UI]; UXD:L683 [UX-context]; UXD:L923 [UI]; UXD:L923 [UX-context]; PBL:L899 [BL] |
| FR-098 | SRS:L783 [BREQ-O]; SRC:L5559 [BREQ-O]; SRC:L5559 [Refined UC context]; UCS:L2143 [UC]; SDD:L350 [Module]; API:L2143 [API]; API:L2327 [API gap]; PBL:L916 [BL]; UXD:L923 [UI] |
| FR-099 | SRS:L778 [BREQ-O]; UCS:L2144 [UC]; SDD:L353 [Module]; API:L1899 [API]; UXD:L971 [UI]; UXD:L971 [UX-context]; PBL:L734 [BL] |
| FR-100 | SRS:L786 [BREQ-O]; SRC:L5562 [BREQ-O]; SRC:L5562 [Refined UC context]; UCS:L2145 [UC]; API:L2325 [API gap]; UXD:L455 [UI]; UXD:L455 [UX-context]; PBL:L924 [BL] |
| NFR-001 | PBL:L334 [BL]; PBL:L342 [BL]; PBL:L367 [BL]; PBL:L799 [BL] |
| NFR-002 | PBL:L342 [BL]; PBL:L350 [BL]; PBL:L358 [BL]; PBL:L799 [BL] |
| NFR-003 | PBL:L418 [BL]; PBL:L799 [BL] |
| NFR-004 | PBL:L350 [BL]; PBL:L799 [BL] |
| NFR-005 | PBL:L350 [BL]; PBL:L799 [BL] |
| NFR-006 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L775 [BL]; PBL:L824 [BL] |
| NFR-007 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L166 [BL]; PBL:L174 [BL]; PBL:L182 [BL]; PBL:L198 [BL]; PBL:L775 [BL] |
| NFR-008 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L174 [BL]; PBL:L190 [BL]; PBL:L198 [BL]; PBL:L207 [BL]; PBL:L216 [BL]; PBL:L227 [BL]; PBL:L235 [BL]; PBL:L243 [BL]; PBL:L251 [BL]; PBL:L259 [BL]; PBL:L275 [BL]; PBL:L292 [BL]; PBL:L383 [BL]; PBL:L453 [BL]; PBL:L514 [BL]; PBL:L522 [BL]; PBL:L530 [BL]; PBL:L539 [BL]; PBL:L547 [BL]; PBL:L558 [BL]; PBL:L566 [BL]; PBL:L591 [BL]; PBL:L599 [BL]; PBL:L616 [BL]; PBL:L625 [BL]; PBL:L633 [BL]; PBL:L641 [BL]; PBL:L682 [BL]; PBL:L702 [BL]; PBL:L710 [BL]; PBL:L718 [BL]; PBL:L726 [BL]; PBL:L734 [BL]; PBL:L775 [BL]; PBL:L850 [BL]; PBL:L866 [BL]; PBL:L874 [BL]; PBL:L883 [BL]; PBL:L891 [BL]; PBL:L899 [BL]; PBL:L908 [BL]; PBL:L916 [BL]; PBL:L924 [BL] |
| NFR-009 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L134 [BL]; PBL:L166 [BL]; PBL:L227 [BL]; PBL:L235 [BL]; PBL:L243 [BL]; PBL:L251 [BL]; PBL:L259 [BL]; PBL:L267 [BL]; PBL:L391 [BL]; PBL:L418 [BL]; PBL:L625 [BL]; PBL:L718 [BL]; PBL:L775 [BL]; PBL:L924 [BL] |
| NFR-010 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L166 [BL]; PBL:L174 [BL]; PBL:L182 [BL]; PBL:L198 [BL]; PBL:L530 [BL]; PBL:L775 [BL] |
| NFR-011 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L174 [BL]; PBL:L182 [BL]; PBL:L198 [BL]; PBL:L207 [BL]; PBL:L216 [BL]; PBL:L530 [BL]; PBL:L775 [BL] |
| NFR-012 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L142 [BL]; PBL:L775 [BL]; PBL:L824 [BL] |
| NFR-013 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L142 [BL]; PBL:L166 [BL]; PBL:L174 [BL]; PBL:L182 [BL]; PBL:L198 [BL]; PBL:L734 [BL]; PBL:L775 [BL]; PBL:L807 [BL] |
| NFR-014 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L470 [BL]; PBL:L487 [BL]; PBL:L583 [BL]; PBL:L751 [BL]; PBL:L775 [BL] |
| NFR-015 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L775 [BL] |
| NFR-016 | SRS:L779 [BREQ-O]; UXD:L1043 [UI]; UXD:L1043 [UX-context]; PBL:L198 [BL]; PBL:L207 [BL]; PBL:L216 [BL]; PBL:L775 [BL]; SRC:L8152 [Source design] |
| NFR-017 | PBL:L109 [BL]; PBL:L283 [BL]; PBL:L292 [BL]; PBL:L300 [BL]; PBL:L308 [BL]; PBL:L317 [BL]; PBL:L383 [BL]; PBL:L391 [BL]; PBL:L399 [BL]; PBL:L435 [BL]; PBL:L453 [BL]; PBL:L470 [BL]; PBL:L496 [BL]; PBL:L505 [BL]; PBL:L547 [BL]; PBL:L558 [BL]; PBL:L574 [BL]; PBL:L591 [BL]; PBL:L599 [BL]; PBL:L616 [BL]; PBL:L641 [BL]; PBL:L649 [BL]; PBL:L657 [BL]; PBL:L666 [BL]; PBL:L674 [BL]; PBL:L682 [BL]; PBL:L691 [BL]; PBL:L742 [BL]; PBL:L791 [BL]; PBL:L874 [BL] |
| NFR-018 | SDD:L354 [Module]; PBL:L283 [BL]; PBL:L300 [BL]; PBL:L308 [BL]; PBL:L317 [BL]; PBL:L399 [BL]; PBL:L435 [BL]; PBL:L444 [BL]; PBL:L453 [BL]; PBL:L487 [BL]; PBL:L496 [BL]; PBL:L505 [BL]; PBL:L547 [BL]; PBL:L574 [BL]; PBL:L599 [BL]; PBL:L608 [BL]; PBL:L649 [BL]; PBL:L657 [BL]; PBL:L666 [BL]; PBL:L674 [BL]; PBL:L682 [BL]; PBL:L691 [BL]; PBL:L742 [BL]; PBL:L751 [BL]; PBL:L791 [BL]; PBL:L874 [BL]; SRC:L8153 [Source design] |
| NFR-019 | SDD:L354 [Module]; PBL:L259 [BL]; PBL:L399 [BL]; PBL:L462 [BL]; PBL:L470 [BL]; PBL:L479 [BL]; PBL:L487 [BL]; PBL:L496 [BL]; PBL:L566 [BL]; PBL:L583 [BL]; PBL:L591 [BL]; PBL:L608 [BL]; PBL:L666 [BL]; PBL:L691 [BL]; PBL:L742 [BL]; PBL:L751 [BL]; PBL:L791 [BL]; SRC:L8154 [Source design] |
| NFR-020 | SDD:L354 [Module]; PBL:L259 [BL]; PBL:L462 [BL]; PBL:L470 [BL]; PBL:L479 [BL]; PBL:L487 [BL]; PBL:L496 [BL]; PBL:L505 [BL]; PBL:L566 [BL]; PBL:L583 [BL]; PBL:L591 [BL]; PBL:L599 [BL]; PBL:L608 [BL]; PBL:L691 [BL]; PBL:L742 [BL]; PBL:L751 [BL]; PBL:L791 [BL] |
| NFR-021 | PBL:L243 [BL]; PBL:L267 [BL]; PBL:L275 [BL]; PBL:L435 [BL]; PBL:L514 [BL]; PBL:L547 [BL] |
| NFR-022 | PBL:L807 [BL]; PBL:L824 [BL] |
| NFR-023 | PBL:L150 [BL]; PBL:L158 [BL]; PBL:L326 [BL]; PBL:L334 [BL]; PBL:L342 [BL]; PBL:L358 [BL]; PBL:L367 [BL]; PBL:L375 [BL]; PBL:L383 [BL]; PBL:L427 [BL]; PBL:L702 [BL]; PBL:L726 [BL]; PBL:L783 [BL]; PBL:L883 [BL]; PBL:L891 [BL]; SRC:L10420 [Source UX] |
| NFR-024 | PBL:L150 [BL]; PBL:L158 [BL]; PBL:L326 [BL]; PBL:L334 [BL]; PBL:L367 [BL]; PBL:L375 [BL]; PBL:L427 [BL]; PBL:L726 [BL]; PBL:L783 [BL]; PBL:L891 [BL]; SRC:L10421 [Source UX] |
| NFR-025 | PBL:L150 [BL]; PBL:L158 [BL]; PBL:L326 [BL]; PBL:L375 [BL]; PBL:L702 [BL]; PBL:L783 [BL]; SRC:L10422 [Source UX] |
| NFR-026 | PBL:L134 [BL]; PBL:L150 [BL]; PBL:L158 [BL]; PBL:L190 [BL]; PBL:L391 [BL]; PBL:L410 [BL]; PBL:L427 [BL]; PBL:L783 [BL]; PBL:L850 [BL]; SRC:L10423 [Source UX] |
| NFR-027 | UXD:L1055 [UI]; UXD:L1055 [UX-context]; PBL:L134 [BL]; PBL:L150 [BL]; PBL:L158 [BL]; PBL:L326 [BL]; PBL:L358 [BL]; PBL:L375 [BL]; PBL:L702 [BL]; PBL:L783 [BL]; PBL:L858 [BL]; SRC:L10424 [Source UX] |
| NFR-028 | PBL:L150 [BL]; PBL:L158 [BL]; PBL:L633 [BL]; PBL:L682 [BL]; PBL:L718 [BL]; PBL:L783 [BL]; SRC:L10425 [Source UX] |
| NFR-029 | SRS:L747 [BR-O]; PBL:L267 [BL]; PBL:L383 [BL]; PBL:L391 [BL]; PBL:L410 [BL]; PBL:L418 [BL]; PBL:L514 [BL]; PBL:L718 [BL]; PBL:L783 [BL]; PBL:L874 [BL]; PBL:L899 [BL] |
| NFR-030 | PBL:L783 [BL]; PBL:L899 [BL] |
| NFR-031 | PBL:L150 [BL]; PBL:L190 [BL]; PBL:L326 [BL]; PBL:L350 [BL]; PBL:L783 [BL] |
| NFR-032 | PBL:L190 [BL]; PBL:L410 [BL]; PBL:L427 [BL]; PBL:L718 [BL]; PBL:L783 [BL]; PBL:L850 [BL] |
| NFR-033 | PBL:L158 [BL]; PBL:L326 [BL]; PBL:L783 [BL] |
| NFR-034 | PBL:L83 [BL]; PBL:L92 [BL]; PBL:L101 [BL]; PBL:L109 [BL]; PBL:L125 [BL]; PBL:L134 [BL]; PBL:L791 [BL]; PBL:L832 [BL] |
| NFR-035 | PBL:L125 [BL]; PBL:L791 [BL] |
| NFR-036 | PBL:L125 [BL]; PBL:L791 [BL] |
| NFR-037 | PBL:L125 [BL]; PBL:L791 [BL] |
| NFR-038 | PBL:L125 [BL]; PBL:L824 [BL]; PBL:L832 [BL] |
| NFR-039 | PBL:L83 [BL]; PBL:L92 [BL]; PBL:L101 [BL]; PBL:L109 [BL]; PBL:L117 [BL]; PBL:L125 [BL]; PBL:L142 [BL]; PBL:L832 [BL]; PBL:L840 [BL] |
| NFR-040 | PBL:L734 [BL]; PBL:L807 [BL] |
| NFR-041 | API:L2193 [API]; API:L2209 [API]; PBL:L807 [BL] |
| NFR-042 | PBL:L815 [BL]; SRC:L8157 [Source design] |
| NFR-043 | PBL:L815 [BL]; SRC:L8157 [Source design] |
| NFR-044 | PBL:L815 [BL]; SRC:L8157 [Source design] |
| NFR-045 | PBL:L815 [BL]; SRC:L8157 [Source design] |
| NFR-046 | PBL:L759 [BL]; PBL:L824 [BL]; PBL:L840 [BL] |
| NFR-047 | SRS:L761 [BR-O]; SRC:L5555 [BREQ-O]; SRC:L5555 [Refined UC context]; PBL:L190 [BL]; PBL:L207 [BL]; PBL:L427 [BL]; PBL:L514 [BL]; PBL:L522 [BL]; PBL:L530 [BL]; PBL:L539 [BL]; PBL:L608 [BL]; PBL:L616 [BL]; PBL:L625 [BL]; PBL:L633 [BL]; PBL:L702 [BL]; PBL:L710 [BL]; PBL:L734 [BL]; PBL:L759 [BL]; PBL:L775 [BL]; PBL:L850 [BL]; PBL:L866 [BL]; PBL:L899 [BL]; PBL:L908 [BL]; PBL:L916 [BL]; PBL:L924 [BL] |
| NFR-048 | PBL:L759 [BL] |
| NFR-049 | PBL:L334 [BL]; PBL:L342 [BL]; PBL:L367 [BL]; PBL:L726 [BL]; PBL:L767 [BL] |
| NFR-050 | PBL:L767 [BL] |
| EIR-001 | PBL:L462 [BL]; PBL:L479 [BL]; PBL:L691 [BL] |
| EIR-002 | PBL:L566 [BL]; PBL:L583 [BL]; PBL:L599 [BL] |
| EIR-003 | API:L2326 [API gap]; PBL:L166 [BL]; PBL:L182 [BL]; PBL:L608 [BL] |
| EIR-004 | API:L2312 [API gap]; PBL:L259 [BL]; PBL:L625 [BL] |
| EIR-005 | PBL:L259 [BL]; PBL:L462 [BL]; PBL:L479 [BL]; PBL:L496 [BL]; PBL:L566 [BL]; PBL:L599 [BL]; PBL:L608 [BL]; PBL:L625 [BL]; PBL:L691 [BL]; PBL:L742 [BL]; PBL:L751 [BL] |
| EIR-006 | PBL:L142 [BL]; PBL:L462 [BL]; PBL:L479 [BL]; PBL:L775 [BL]; PBL:L824 [BL] |
| DR-001 | SRS:L732 [BR-O]; PBL:L109 [BL]; PBL:L166 [BL]; PBL:L174 [BL]; PBL:L190 [BL]; PBL:L198 [BL]; PBL:L216 [BL]; PBL:L243 [BL]; PBL:L251 [BL]; PBL:L435 [BL]; PBL:L444 [BL]; PBL:L710 [BL]; PBL:L850 [BL]; PBL:L908 [BL] |
| DR-002 | SRS:L732 [BR-O]; PBL:L251 [BL] |
| DR-003 | PBL:L227 [BL]; PBL:L235 [BL]; PBL:L243 [BL]; PBL:L251 [BL]; PBL:L259 [BL]; PBL:L267 [BL]; PBL:L275 [BL]; PBL:L342 [BL]; PBL:L350 [BL]; PBL:L367 [BL]; PBL:L883 [BL]; PBL:L891 [BL] |
| DR-004 | PBL:L283 [BL]; PBL:L292 [BL]; PBL:L300 [BL]; PBL:L308 [BL]; PBL:L317 [BL]; PBL:L399 [BL]; PBL:L505 [BL]; PBL:L574 [BL]; PBL:L649 [BL]; PBL:L657 [BL]; PBL:L666 [BL]; PBL:L858 [BL] |
| DR-005 | PBL:L435 [BL]; PBL:L514 [BL]; PBL:L522 [BL]; PBL:L539 [BL]; PBL:L924 [BL]; SRC:L8155 [Source design] |
| DR-006 | SRS:L747 [BR-O]; SRS:L760 [BR-O]; PBL:L453 [BL]; PBL:L462 [BL]; PBL:L470 [BL]; PBL:L487 [BL]; PBL:L496 [BL]; PBL:L599 [BL]; PBL:L751 [BL] |
| DR-007 | SRS:L760 [BR-O]; PBL:L674 [BL]; PBL:L682 [BL]; PBL:L691 [BL] |
| DR-008 | PBL:L566 [BL]; PBL:L574 [BL]; PBL:L583 [BL]; PBL:L591 [BL]; PBL:L666 [BL] |
| DR-009 | PBL:L616 [BL]; PBL:L625 [BL]; PBL:L633 [BL]; PBL:L641 [BL]; PBL:L649 [BL]; PBL:L657 [BL]; PBL:L666 [BL]; PBL:L674 [BL] |
| DR-010 | BRP:L745 [CR]; BRP:L745 [BR-CR]; BRP:L745 [INV-CR]; PBL:L267 [BL]; PBL:L283 [BL]; PBL:L391 [BL]; PBL:L410 [BL]; PBL:L418 [BL]; PBL:L435 [BL]; PBL:L470 [BL]; PBL:L599 [BL]; PBL:L657 [BL]; PBL:L674 [BL]; PBL:L691 [BL]; PBL:L874 [BL]; PBL:L899 [BL]; SRC:L8156 [Source design] |
| DR-011 | PBL:L109 [BL]; PBL:L283 [BL]; PBL:L292 [BL]; PBL:L317 [BL]; PBL:L453 [BL]; PBL:L505 [BL]; PBL:L539 [BL]; PBL:L547 [BL]; PBL:L558 [BL]; PBL:L574 [BL]; PBL:L583 [BL]; PBL:L591 [BL]; PBL:L608 [BL]; PBL:L726 [BL]; PBL:L734 [BL]; PBL:L742 [BL]; PBL:L751 [BL]; PBL:L807 [BL] |
| DR-012 | PBL:L207 [BL]; PBL:L216 [BL]; PBL:L300 [BL]; PBL:L547 [BL]; PBL:L558 [BL]; PBL:L599 [BL]; PBL:L633 [BL]; PBL:L641 [BL]; PBL:L682 [BL]; PBL:L718 [BL]; PBL:L726 [BL]; PBL:L734 [BL]; PBL:L866 [BL]; PBL:L883 [BL]; PBL:L891 [BL]; PBL:L924 [BL] |
| DR-013 | SRS:L760 [BR-O]; PBL:L275 [BL]; PBL:L734 [BL]; PBL:L759 [BL]; PBL:L815 [BL] |
| DR-014 | PBL:L759 [BL]; PBL:L815 [BL]; PBL:L840 [BL] |
| DR-015 | BRP:L748 [CR]; BRP:L748 [BR-CR]; BRP:L748 [INV-CR]; PBL:L283 [BL]; PBL:L435 [BL]; PBL:L583 [BL]; PBL:L599 [BL]; PBL:L649 [BL]; PBL:L674 [BL]; PBL:L691 [BL]; PBL:L874 [BL]; PBL:L899 [BL]; PBL:L916 [BL] |
