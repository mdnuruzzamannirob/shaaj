# SHAAJ — Project Charter

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-PC-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 01 — Project Initiation |
| Prepared | 12 December 2026 |
| Planning basis | Approved Phase 01–07 decisions |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

Version 1.0 is the approved first issue of this document.

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes the documented scope and decisions. Implementation and release acceptance require the evidence
specified for their applicable milestones.

## Executive Summary

SHAAJ is a self-initiated software engineering portfolio project modeling a fictional Bangladeshi apparel retailer. It
combines a customer storefront with staff tools for catalog, inventory, orders, fulfillment and after-sales. The
project demonstrates end-to-end engineering, including requirements analysis, system design, transactional
correctness, access control, automated verification and deployment.

The owner develops and manages the project individually. Delivery uses controlled scope, small increments and
evidence-based milestone acceptance. The portfolio release uses synthetic records and mock or sandbox integrations.
The SRS defines release obligations; this charter establishes the project's mandate,
boundaries and decision authority.

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Intended audience](#12-intended-audience)
  - [1.3 Related documents](#13-related-documents)
- [2. Project Background](#2-project-background)
  - [2.1 Retail business context](#21-retail-business-context)
  - [2.2 Business problem and opportunity](#22-business-problem-and-opportunity)
  - [2.3 Portfolio purpose](#23-portfolio-purpose)
- [3. Objectives and Success Criteria](#3-objectives-and-success-criteria)
  - [3.1 Business objectives](#31-business-objectives)
  - [3.2 Engineering objectives](#32-engineering-objectives)
  - [3.3 Measurable acceptance outcomes](#33-measurable-acceptance-outcomes)
- [4. Project Scope](#4-project-scope)
  - [4.1 Product capabilities](#41-product-capabilities)
  - [4.2 Release and operating boundaries](#42-release-and-operating-boundaries)
  - [4.3 Demonstration boundaries](#43-demonstration-boundaries)
  - [4.4 Scope exclusions](#44-scope-exclusions)
- [5. Ownership and Responsibilities](#5-ownership-and-responsibilities)
  - [5.1 Project owner and developer](#51-project-owner-and-developer)
  - [5.2 Users and reviewers](#52-users-and-reviewers)
  - [5.3 Decision and acceptance authority](#53-decision-and-acceptance-authority)
- [6. Deliverables and Milestones](#6-deliverables-and-milestones)
  - [6.1 Software and documentation deliverables](#61-software-and-documentation-deliverables)
  - [6.2 Verification and portfolio deliverables](#62-verification-and-portfolio-deliverables)
  - [6.3 High-level timeline and exit criteria](#63-high-level-timeline-and-exit-criteria)
- [7. Feasibility and Constraints](#7-feasibility-and-constraints)
  - [7.1 Assumptions and dependencies](#71-assumptions-and-dependencies)
  - [7.2 Capacity and budget basis](#72-capacity-and-budget-basis)
  - [7.3 Initial risks and reassessment triggers](#73-initial-risks-and-reassessment-triggers)
- [8. Governance and Authorization](#8-governance-and-authorization)
  - [8.1 Delivery and change approach](#81-delivery-and-change-approach)
  - [8.2 Acceptance evidence](#82-acceptance-evidence)
  - [8.3 Authorization conditions](#83-authorization-conditions)
- [References](#references)
- [Appendix — Glossary](#appendix--glossary)

## 1. Introduction

### 1.1 Purpose

This charter establishes why SHAAJ is being built, the boundaries of the undertaking, its intended outcomes and the
authority responsible for scope and acceptance. It provides a stable reference for resolving project-level questions.

### 1.2 Intended audience

The owner uses the charter to govern delivery. Developers and reviewers use it to understand objectives and
constraints. Portfolio readers can use it to connect the engineering work to the modeled business.

### 1.3 Related documents

The [Business Requirements](business-requirements.md) explains customer and operational needs.
[Business Rules](business-rules.md) defines policy and invariants.
The [SRS](../02-requirements/srs.md) establishes software obligations and release priorities. The Development Plan
owns execution
estimates and sequencing; active risks and decisions belong to the Risk and Decision Register. References
identify the available edition of each.

## 2. Project Background

### 2.1 Retail business context

SHAAJ models an inventory-led, single-brand direct-to-consumer apparel business serving Bangladesh. The initial
assortment covers men's and women's apparel with size and color variants. Customers use a browser-based storefront;
staff coordinate inventory and order operations through restricted tools.

### 2.2 Business problem and opportunity

Retail activities depend on connected product, stock, order and financial information. Disconnected handling makes it
difficult to identify available stock, follow fulfillment, reconcile collected money and resolve returns consistently.
SHAAJ models an integrated process with explicit responsibilities, lifecycle states and accountable records.

Business personas and operating assumptions describe a fictional retailer. Commercial revenue, conversion and growth
outcomes require real operating evidence and are outside the evidence available for this portfolio project.

The following initiation problems describe the modeled retailer.

| ID | Potential business problem |
| --- | --- |
| BP-001 | Lack of a centralized online shopping platform |
| BP-002 | Inefficient product and inventory management |
| BP-003 | Complex or manual order processing |
| BP-004 | Limited visibility into business performance |
| BP-005 | Inconsistent customer shopping experience |
| BP-006 | Difficulty scaling digital commerce operations |
| BP-007 | Fragmented payment and delivery management |

### 2.3 Portfolio purpose

The project provides evidence of the owner's ability to analyze a domain, define testable behavior, make architectural
trade-offs and deliver a working system. Particular demonstrations include concurrency-safe inventory, payment outcome
reconciliation, bounded refund commitments and authorization across customer and staff contexts.

## 3. Objectives and Success Criteria

### 3.1 Business objectives

| ID | Objective |
| ------ | ------------------------------------------------- |
| BO-001 | Establish an independent digital sales channel |
| BO-002 | Reach customers across Bangladesh |
| BO-003 | Deliver a seamless online shopping experience |
| BO-004 | Centralize e-commerce business operations |
| BO-005 | Improve inventory and order management efficiency |
| BO-006 | Support marketing and promotional activities |
| BO-007 | Enable data-driven business decisions |
| BO-008 | Support future business expansion |

Marketing, analytics and future expansion objectives span the product direction. Their release
applicability follows the SRS priorities.

### 3.2 Engineering objectives

| ID | Objective |
| ------ | --------------------------------------------------- |
| TO-001 | Develop a responsive and accessible web application |
| TO-002 | Establish secure authentication and authorization |
| TO-003 | Maintain data integrity and consistency |
| TO-004 | Design a maintainable and extensible architecture |
| TO-005 | Ensure reliable transaction processing |
| TO-006 | Implement automated software testing |
| TO-007 | Establish a reliable deployment process |
| TO-008 | Maintain comprehensive technical documentation |

### 3.3 Measurable acceptance outcomes

| ID | Success criterion | Target / evidence |
| ------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PSC-001 | MVP requirements implementation | 100% of approved MVP scope: 86 mandatory FRs unless formally amended, and applicable quality, data and interface requirements. Traceability and acceptance evidence required. |
| PSC-002 | Critical business workflow tests | 100% pass for defined critical workflow tests, including applicable failure and recovery paths. |
| PSC-003 | Known critical security vulnerabilities at release | Zero; later release gate also requires no unresolved known high exploitable findings. |
| PSC-004 | Known critical functional defects at release | Zero. |
| PSC-005 | Responsive support | Verified mobile, tablet and desktop experience; evaluate storefront accessibility and core keyboard flows. |
| PSC-006 | Customer purchase workflow | End-to-end operational guest and registered purchase paths, including COD and verified simulated online payment behavior. |
| PSC-007 | Administrative workflow | End-to-end operational mandatory administration, order fulfillment, shipment and settlement, and after-sales workflows. |
| PSC-008 | Inventory consistency | No negative stock in tested scenarios and no overselling in defined concurrency tests. |
| PSC-009 | Deployment | Accessible live demonstration with restricted administrative access, synthetic data, real payments and live courier dispatch disabled. |
| PSC-010 | Documentation | All agreed deliverables completed at their applicable stage, including setup, architecture, API and operational documentation at release. |
| PSC-011 | Source code | Maintainable, reproducible Git repository with required CI/CD checks passing. |
| PSC-012 | Portfolio presentation | Complete evidence-based project case study with working demo, design and engineering trade-offs, test evidence and limitations. |

The owner evaluates each criterion using evidence for the release under review. Performance and availability targets
require stated measurement conditions. Actual implementation, test results and operational outcomes will be recorded
at their delivery stages. This charter defines the acceptance basis.

## 4. Project Scope

### 4.1 Product capabilities

| ID | Business capability |
| ------ | ------------------------------------ |
| SC-001 | Customer-facing digital storefront |
| SC-002 | Product catalog management |
| SC-003 | Customer account management |
| SC-004 | Shopping cart and checkout |
| SC-005 | Payment processing workflow |
| SC-006 | Order management |
| SC-007 | Inventory management |
| SC-008 | Shipping and delivery management |
| SC-009 | Return and exchange management |
| SC-010 | Administrative dashboard |
| SC-011 | Marketing and promotional management |
| SC-012 | Reporting and analytics |
| SC-013 | Content management |
| SC-014 | Security and access management |

### 4.2 Release and operating boundaries

The SRS baseline contains 100 functional requirements, 50 non-functional requirements, 15 data requirements and six
external interface requirements. Functional priorities are 86 Must for v1.0, 11 Should for v1.1 and three Could for
v1.2. Applicable quality, data and interface obligations accompany the mandatory functional scope.

The mandatory product includes guest and registered shopping, variant catalog, stock reservation, COD and simulated
online payments, fulfillment, returns, inspection, replacement and refunds, together with required policies,
administration and security. Optional capabilities retain their SRS priority.

The operating baseline uses BDT, serviceable locations in Bangladesh, an English interface with Bengali Unicode
support and Asia/Dhaka business time.

### 4.3 Demonstration boundaries

The demonstration uses synthetic customer and order records, restricted staff access and mock/manual courier
operations. Online payment uses deterministic mock behavior or an approved, validated sandbox. Provider-specific
acceptance depends on evidence for the actual adapter and environment.

### 4.4 Scope exclusions

| ID | Excluded capability |
| ------ | ------------------------------------ |
| OS-001 | Native Android and iOS applications |
| OS-002 | Multi-vendor marketplace |
| OS-003 | International shipping |
| OS-004 | Physical outlet POS system |
| OS-005 | Complete ERP system |
| OS-006 | Manufacturing management |
| OS-007 | Advanced AI recommendation engine |
| OS-008 | Full accounting and payroll system |
| OS-009 | International multi-currency support |

The SRS additionally excludes multi-warehouse inventory, loyalty rewards, installment and partial payments, real-time
support chat, advanced marketing automation, full bilingual UI, split shipment fulfillment, advanced tax automation
and social authentication from the initial scope. Future extensibility is evaluated against the
delivery cost of the accepted release.

## 5. Ownership and Responsibilities

### 5.1 Project owner and developer

The same person owns and develops SHAAJ. The owner approves scope and resources, assesses trade-offs and accepts
milestones. The developer performs analysis, design, implementation, verification, deployment and documentation.

### 5.2 Users and reviewers

| ID | Stakeholder | Classification | Responsibility |
| ------ | ------------------------ | ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| ST-001 | Business Owner | Simulated business role | Business direction and approval within the modeled organization |
| ST-002 | Project Sponsor | Actual project responsibility held by owner; no external sponsor established | Resources and project authorization |
| ST-003 | Project Manager | Actual project responsibility held by owner | Planning and coordination |
| ST-004 | Software Engineer | Actual project responsibility held by owner | Design and development |
| ST-005 | Store Manager | Simulated business role | E-commerce operations |
| ST-006 | Inventory Manager | Simulated business role | Stock management |
| ST-007 | Order Processing Staff | Simulated business role | Order fulfillment |
| ST-008 | Marketing Manager | Simulated business role | Campaigns and promotions |
| ST-009 | Customer Support Staff | Simulated business role | Customer assistance |
| ST-010 | Customers | Simulated target users; demo users where applicable | Online shopping |
| ST-011 | Payment Service Provider | External integration dependency | Payment processing |
| ST-012 | Courier Service Provider | External integration dependency | Product delivery |

The modeled business roles provide analysis context. Effective system grants are defined in Authorization. External
services remain integration dependencies until access and capabilities are validated.

### 5.3 Decision and acceptance authority

The owner approves material scope, policy, permission and release changes. Structured self-review, automated checks
and external feedback where available support acceptance. Review records identify the person and evidence involved.

## 6. Deliverables and Milestones

### 6.1 Software and documentation deliverables

| ID | Original deliverable | Planned destination / outcome |
| ------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------ |
| DL-001 | Project Initiation Document | Consolidated into this Project Charter. |
| DL-002 | Business Requirements Document | BRD and Business Rules & Policies. |
| DL-003 | Software Requirements Specification | Consolidated SRS 1.0, with traceability and acceptance criteria. |
| DL-004 | System Analysis Documentation | System Analysis Specification, Use Cases, Workflows and Authorization & Permission Matrix. |
| DL-005 | System Architecture Document | Software Design Document, API Design, Security Design, ADRs and Engineering Standards. |
| DL-006 | Database Design Documentation | Database Design Specification, ERD, executable schema and migrations. |
| DL-007 | UI/UX Design and Prototype | UI/UX Specification, Design System, wireframes, actual high-fidelity designs and prototype. |
| DL-008 | Customer Storefront | Implemented and verified responsive web storefront. |
| DL-009 | Admin Dashboard | Implemented and verified role-based administration portal. |
| DL-010 | Backend Application and API | Implemented backend, OpenAPI contracts and integration workflows. |
| DL-011 | Software Testing Documentation | Test Plan, Test Specifications, automated tests, execution evidence and Test Summary Report. |
| DL-012 | Deployment and Infrastructure Setup | Deployment configuration, CI/CD, Deployment Guide, Operations Guide and Release Checklist. |
| DL-013 | User and Technical Documentation | README, Developer Guide, Administration User Guide and supporting technical documentation. |
| DL-014 | GitHub Repository | Reproducible source code, configuration, history and issue-based work tracking. |
| DL-015 | Live Demonstration | Public portfolio storefront with restricted administrative access and safe simulated operations. |
| DL-016 | Portfolio Case Study | Technical and UI/UX case study, demonstration video and retrospective, supported by verified evidence. |

### 6.2 Verification and portfolio deliverables

Delivery evidence includes repeatable setup, required automated checks, critical workflow results, measured quality
checks and a verified recovery exercise at the applicable milestone. Portfolio outputs include a restricted
demonstration, case study and retrospective with explicit contribution and attribution.

### 6.3 High-level timeline and exit criteria

| Phase | Expected outcome | Exit basis |
| --- | --- | --- |
| 01 — Project Initiation | Project mandate and boundaries | Accepted charter |
| 02 — Business Analysis | Business needs and rules | Accepted business baseline |
| 03 — Requirement Engineering | Testable requirements and priorities | Accepted SRS |
| 04 — System Analysis | Actors, flows, states and access model | Consistent analysis specifications |
| 05 — System Design | Architecture and implementation direction | Accepted designs and documented open gates |
| 06 — UI/UX Design | Interaction and visual specifications | Accepted UX and design-system baseline |
| 07 — Project Planning | Work, estimates, risks and test approach | Accepted delivery planning baseline |
| 08 — Implementation | Working feature increments | Slice acceptance and relevant technical evidence |
| 09 — Testing | Cross-system quality assessment | Applicable exit criteria and defect disposition |
| 10 — Deployment | Verified deployed release | Health, smoke and recovery evidence |
| 11 — Documentation | Verified user and operational guidance | Guides agree with delivered behavior |
| 12 — Portfolio Presentation | Evidence-based project presentation | Demo, case study and retrospective |

Design refinement, testing and documentation continue through implementation. The Development Plan owns the detailed
milestones, dependencies and forecast.

## 7. Feasibility and Constraints

### 7.1 Assumptions and dependencies

| ID | Original assumption | Current interpretation |
| ------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| AS-001 | SHAAJ will operate as a single-brand B2C retailer. | Approved simulated business model; inventory-led D2C. |
| AS-002 | The primary market will be Bangladesh. | Approved domestic market; serviceable regions only. |
| AS-003 | Products will have size and color variations where applicable. | Approved variant-level inventory model. |
| AS-004 | Transactions will primarily use BDT. | Approved operating currency. |
| AS-005 | Customers will primarily access the platform through mobile and desktop browsers. | Responsive browser-based experience; tablet support also targeted. |
| AS-006 | Third-party payment services may be required. | Approved mock/sandbox integration direction; live merchant access unconfirmed. |
| AS-007 | Third-party courier services may handle deliveries. | Approved mock/manual fulfillment direction; live dispatch excluded from demo. |
| AS-008 | Authorized staff will manage business operations. | Approved simulated staff roles and authorization requirements. |
| AS-009 | The initial release will be web-based. | Approved web application scope. |
| AS-010 | Demonstration data will be synthetic. | Retained portfolio safety constraint. |
| AS-011 | External integrations may use sandbox or mock services. | Approved portfolio integration boundary. |
| AS-012 | The project will initially be developed by a solo developer. | Confirmed project delivery model. |

Delivery depends on compatible tooling, implementation-slice readiness, technical proof for integrity and recovery,
synthetic fixtures and appropriately licensed assets. Payment sandbox availability is assessed alongside the approved
mock alternative. Hosting and storage choices require capacity and cost validation.

### 7.2 Capacity and budget basis

| ID | Original constraint | Current interpretation |
| ------ | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| CN-001 | Solo development resources | Scope, work in progress and infrastructure must remain manageable by one person. |
| CN-002 | No confirmed business requirements | No external client requirements; an owner-approved simulated requirements baseline now exists. |
| CN-003 | No access to actual business operational data | Use synthetic data and modeled business processes. |
| CN-004 | Unconfirmed development and infrastructure budget | Reference costs have been estimated; actual spending commitment remains unconfirmed. |
| CN-005 | Dependency on third-party API availability | Validate integration capabilities and retain approved mock/manual alternatives. |
| CN-006 | Limited access to live merchant integrations | No live payment or courier operation in the public demonstration. |
| CN-007 | Development schedule yet to be established | Relative milestone estimates exist; actual capacity and committed dates remain unverified. |
| CN-008 | Portfolio project must not expose real customer data | Preserve demo data safety and secure access controls. |

The Phase 07 planning assumptions are one developer at 25 productive hours per week, two-week planning cycles, 1,275
base hours and 255 contingency hours, giving a 1,530-hour forecast of approximately 62 weeks. These are planning
assumptions. Actual capacity, start dates and subsequent forecasts belong in the Development Plan.

The preliminary paid-hosting estimate is USD 59–77 per month. Actual spending requires an owner decision using current
requirements and pricing. A sustainable budget and committed deadline remain to be confirmed.

### 7.3 Initial risks and reassessment triggers

| ID | Initial risk | Probability | Impact |
| ------ | ------------------------------- | ----------- | ------ |
| RK-001 | Unclear business requirements | High | High |
| RK-002 | Scope creep | High | High |
| RK-003 | Overengineering | High | High |
| RK-004 | Development delays | Medium | High |
| RK-005 | Payment integration limitations | High | Medium |
| RK-006 | Courier integration limitations | Medium | Medium |
| RK-007 | Security vulnerabilities | Medium | High |
| RK-008 | Inventory inconsistencies | Medium | High |
| RK-009 | Infrastructure cost | Medium | Medium |
| RK-010 | Incomplete project delivery | Medium | High |

These are initiation ratings. The Risk and Decision Register owns subsequent assessments, mitigation status and
closure evidence. Reassess feasibility when capacity or budget changes, a required provider capability is unavailable,
a technical spike fails or proposed scope exceeds the accepted baseline.

Technical feasibility depends on runtime compatibility and proof of the transaction and recovery design. Operational
feasibility is assessed for the simulated portfolio environment. Commercial deployment would require its own business,
provider and compliance assessment.

## 8. Governance and Authorization

### 8.1 Delivery and change approach

Use iterative delivery with Kanban and two-week planning cycles. The agreed work-in-progress limits are one active
implementation item and at most two awaiting review. Work is tracked through repository issues and review records.

For a material change, record the reason, affected requirements, policies and designs, effort and risk impact, and the
owner's approve/reject/defer decision. Architectural decisions are recorded in ADRs. Update the affected
specifications and verification plan together.

### 8.2 Acceptance evidence

The owner accepts milestones against their stated exit criteria. Release assessment covers mandatory scope, critical
failures and recovery, security, defined quality targets and operational readiness. Test and deployment records
identify the build and environment. Open gates apply at the relevant slice or release point.

### 8.3 Authorization conditions

The Project Owner approves the project mandate, scope and decision authority in this first charter. Material changes
require the change process in Section 8.1. Implementation and release decisions retain their own acceptance evidence.

## References

| Document | Purpose |
| --- | --- |
| [Business Requirements](business-requirements.md) | Business needs and objectives |
| [Business Rules](business-rules.md) | Policies and invariants |
| [SRS](../02-requirements/srs.md) | Effective requirements and release priorities |
| [Authorization](../03-system-analysis/authorization.md) | Actor and role grants |
| [Development Plan](../06-planning/development-plan.md) | Estimates, milestones and dependencies |
| [Risk and Decision Register](../06-planning/risk-and-decisions.md) | Active risks and unresolved decisions |
| [Test Plan](../07-quality/test-plan.md) | Verification and acceptance strategy |

## Appendix — Glossary

| Term | Meaning |
| --- | --- |
| D2C | Direct sale from the modeled retailer to the customer |
| SKU | Identifier of a sellable product variant |
| COD | Cash on Delivery |
| MVP | The mandatory portfolio release defined by the SRS |
| Baseline | An accepted version used as a reference for controlled changes |
| Acceptance evidence | Records demonstrating whether a stated criterion was met |
