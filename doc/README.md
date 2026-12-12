# SHAAJ — Project Documentation

This directory contains the first versions of SHAAJ's project documents, prepared from the agreed blueprints and
project planning decisions. Each document starts at version 1.0 and identifies its review status. SHAAJ is a solo
engineering portfolio project modeling a fictional Bangladeshi apparel retailer. Documents are written in English.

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

| Deliverable | Required preparation basis |
| --- | --- |
| Test Specifications | Pending — Phase 08–09: reviewed feature contracts, fixtures and concrete case design |
| Test Report | Pending — Phase 09/increment review: executed tests and build-specific evidence |
| Deployment Guide | Verified target configuration and deployment procedure |
| Operations Guide | Verified monitoring, maintenance and recovery procedures |
| Release Checklist | Release-specific checks and evidence |
| Developer Guide | Verified setup and development procedures |
| Admin User Guide | Implemented staff interfaces and tasks |
| Case Study | Delivered capabilities and attributable evidence |
| Retrospective | Actual delivery experience and outcomes |

## Writing and Review Rules

- Use the agreed document-specific blueprint and retain useful business and engineering coverage.
- Preserve stable requirement, rule, objective and decision IDs.
- Link completed project documents directly. Identify related documents awaiting preparation by name and status.
- Record unresolved decisions with their impact and relevant owner or gate.
- Distinguish selected design, implemented capability and observed verification.
- Check links, navigation, retained identifiers and internal consistency for each document.
