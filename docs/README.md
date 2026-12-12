# SHAAJ — Project Documentation

This directory contains 21 approved foundational documents at version 1.0 and nine blueprints for future
implementation, testing, operations and portfolio deliverables. The foundational register tracks approved preparation;
blueprints reserve each later document's structure while its completed content, evidence and approval remain pending.

SHAAJ is a solo engineering portfolio project modeling a fictional Bangladeshi apparel retailer. Documents are written
in English. Each completed document starts at version 1.0; a prepared blueprint is not an issued or approved document.

## Table of Contents

- [Phase-by-Phase Register](#phase-by-phase-register)
- [Later Deliverables](#later-deliverables)
- [Writing and Review Rules](#writing-and-review-rules)

## Phase-by-Phase Register

| Phase | Document | Preparation status |
| --- | --- | --- |
| 01 — Project Initiation | [Project Charter](01-product/project-charter.md) | Version 1.0 — Approved |
| 02 — Business Analysis | [Business Requirements](01-product/business-requirements.md) | Version 1.0 — Approved |
| 02 — Business Analysis | [Business Rules and Policies](01-product/business-rules.md) | Version 1.0 — Approved |
| 03 — Requirement Engineering | [SRS](02-requirements/srs.md) | Version 1.0 — Approved |
| 03 — Requirement Engineering | [Traceability Matrix](02-requirements/traceability-matrix.md) | Version 1.0 — Approved; reconciled with SRS |
| 04 — System Analysis | [System Analysis](03-system-analysis/system-analysis.md) | Version 1.0 — Approved |
| 04 — System Analysis | [Use Case Specifications](03-system-analysis/use-cases.md) | Version 1.0 — Approved |
| 04 — System Analysis | [Workflows and State Machines](03-system-analysis/workflows.md) | Version 1.0 — Approved |
| 04 — System Analysis | [Authorization and Permission Matrix](03-system-analysis/authorization.md) | Version 1.0 — Approved |
| 05 — System Design | [Software Design](04-architecture/software-design.md) | Version 1.0 — Approved |
| 05 — System Design | [Database Design](04-architecture/database-design.md) | Version 1.0 — Approved |
| 05 — System Design | [API Design](04-architecture/api-design.md) | Version 1.0 — Approved |
| 05 — System Design | [Security Design](04-architecture/security-design.md) | Version 1.0 — Approved |
| 05 — System Design | [Engineering Standards](04-architecture/engineering-standards.md) | Version 1.0 — Approved |
| 05 — System Design | [Architecture Decision Records](04-architecture/adr/README.md) | Version 1.0 — Approved |
| 06 — UI/UX Design | [UI/UX Specification](05-design/ui-ux-specification.md) | Version 1.0 — Approved |
| 06 — UI/UX Design | [Design System](05-design/design-system.md) | Version 1.0 — Approved |
| 07 — Project Planning | [Development Plan](06-planning/development-plan.md) | Version 1.0 — Approved |
| 07 — Project Planning | [Product Backlog](06-planning/product-backlog.md) | Version 1.0 — Approved |
| 07 — Project Planning | [Risk and Decision Register](06-planning/risk-and-decisions.md) | Version 1.0 — Approved |
| 07 — Project Planning | [Test Plan](07-quality/test-plan.md) | Version 1.0 — Approved; governs Phase 08–09 verification |

The phase assignments identify each document's initial preparation point. Traceability, decisions and design
refinement continue as the relevant work progresses. This register tracks document preparation
independently of implementation.

## Later Deliverables

These files contain document-specific blueprints. Complete them against the actual contracts, implementation and
evidence at the stated stage. Their header, control record and contents identify what must be authored; no test,
deployment, operational or portfolio result is recorded by their existence.

| Deliverable | Preparation status | Completion basis |
| --- | --- | --- |
| [Test Specifications](07-quality/test-specifications.md) | Blueprint — content and approval pending | Phase 08–09: reviewed contracts, concrete cases, deterministic fixtures and executable references |
| [Test Report](07-quality/test-report.md) | Blueprint — content and approval pending | Phase 09/increment assessment: actual build-specific runs, metrics, defects and acceptance recommendation |
| [Deployment Guide](08-operations/deployment-guide.md) | Blueprint — content and approval pending | Phase 10/before release: actual target configuration, verified rollout, smoke and recovery procedure |
| [Operations Guide](08-operations/operations-guide.md) | Blueprint — content and approval pending | Phase 10 onward: verified monitoring, maintenance, domain runbooks, backups and restore/reconciliation |
| [Release Checklist](08-operations/release-checklist.md) | Blueprint — content and approval pending | Phase 10/each release: candidate identity, applicable gate evidence, actual checks and owner decision |
| [Developer Guide](09-guides/developer-guide.md) | Blueprint — content and approval pending | Phase 08–11: reproducible setup and actual module, test, contribution and troubleshooting workflows |
| [Admin User Guide](09-guides/admin-user-guide.md) | Blueprint — content and approval pending | Phase 08–11: implemented staff tasks, accepted role scope and verified synthetic walkthroughs |
| [Case Study](10-portfolio/case-study.md) | Blueprint — content and approval pending | Phase 12: delivered capabilities, attributable work, actual media and measured evidence |
| [Retrospective](10-portfolio/retrospective.md) | Blueprint — content and approval pending | Phase 12/milestone reviews: recorded plan/actual outcomes, observed lessons and corrective actions |

Release-critical setup/API/operations instructions must be ready before the affected public release. Phase 11
consolidation does not postpone those prerequisites. Preserve pending decisions and measured-evidence boundaries while
completing each blueprint.

## Writing and Review Rules

- Use the agreed document-specific blueprint and retain useful business and engineering coverage.
- Preserve stable requirement, rule, objective and decision IDs.
- Link completed documents and blueprint files directly. Keep their preparation and approval status explicit.
- Record unresolved decisions with their impact and relevant owner or gate.
- Distinguish selected design, implemented capability and observed verification.
- Populate a blueprint from actual inputs before issuing its first completed version 1.0 and recording approval.
- Check links, navigation, retained identifiers and internal consistency for each document.
