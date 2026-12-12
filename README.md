# SHAAJ — সাজ

SHAAJ is a software engineering portfolio project for a fictional, online-first Bangladeshi apparel retailer.
It brings customer shopping and staff retail operations into one system, with particular attention to inventory,
payment reconciliation, authorization and recovery from partial failures.

The project demonstrates the owner's work across business analysis, requirements, architecture, interface design,
implementation, testing and deployment. The demonstration uses synthetic records and mock or sandbox integrations.

## Current status

Phases 01–07 established the documentation baseline. Phase 08 implementation is underway.

The repository currently contains Next.js and NestJS application scaffolds, a pnpm workspace with Turborepo,
a PostgreSQL Compose service, Prisma integration, API configuration tests and a GitHub Actions verification workflow.
Customer shopping and staff business workflows remain planned capabilities. The source inventory was checked on
12 December 2026; this documentation update did not execute application tests or establish release acceptance.

## Table of Contents

- [Demo and Screenshots](#demo-and-screenshots)
- [Core Capabilities](#core-capabilities)
- [Architecture Overview](#architecture-overview)
- [Quick Start](#quick-start)
- [Repository Layout](#repository-layout)
- [Documentation Index](#documentation-index)
- [Ownership and Attribution](#ownership-and-attribution)

## Demo and Screenshots

A portfolio demo, walkthrough and product screenshots are pending implementation. Demo access instructions will be
published with the demonstrated release. The current web application is the initial framework scaffold.

## Core Capabilities

The following describe the intended product scope. Release priorities and acceptance obligations are defined in the
[SRS](docs/02-requirements/srs.md) and [Business Rules](docs/01-product/business-rules.md).

### Customer storefront

- Browse and search apparel, select product variants and manage a shopping cart.
- Place guest or account orders, use COD or mock/sandbox online payment and track fulfillment.
- Access published policies and request eligible cancellations, returns or exchanges.

### Retail operations

- Manage products, variant-level inventory, receipts and stock adjustments.
- Review orders, verify COD, pack merchandise and record shipment progress.
- Inspect returns, arrange replacements, manage refunds and reconcile collections and settlements.
- Restrict staff actions by role, resource ownership and business state, with accountable audit history.

The operating baseline uses BDT, Bangladesh delivery coverage, an English interface with Bengali Unicode support and
Asia/Dhaka business time. Optional marketing and reporting features follow the SRS release priorities.

## Architecture Overview

The selected design is a TypeScript modular monolith. A Next.js application serves the storefront and staff portal;
a NestJS API and planned worker coordinate business operations. PostgreSQL owns transactional state, with Prisma and
explicit SQL for database-specific integrity requirements.

```mermaid
flowchart LR
    Customer[Customer] --> Web[Next.js storefront and staff portal]
    Staff[Staff] --> Web
    Web --> API[NestJS API]
    API --> DB[(PostgreSQL)]
    Worker[Planned worker] --> DB
    API --> Adapters[Planned provider adapters]
    Worker --> Adapters
    API --> Media[Planned S3-compatible storage]
```

The diagram represents the target architecture. Durable PostgreSQL jobs/outbox, isolated customer/staff sessions,
privileged MFA and provider adapters are design commitments awaiting their implementation and verification.

| Area | Repository selection |
| --- | --- |
| Runtime and workspace | Node.js 24, pnpm, Turborepo |
| Web | Next.js App Router, React, TypeScript, Tailwind CSS |
| API and persistence | NestJS, PostgreSQL 18, Prisma |
| Current checks | ESLint/oxlint, Vitest, GitHub Actions |
| Planned release tooling | Docker Compose deployment, Nginx, Playwright, k6 and axe |

See the [Software Design](docs/04-architecture/software-design.md) and
[Architecture Decision Records](docs/04-architecture/adr/README.md) for design rationale.

## Quick Start

### Prerequisites

Use the Node.js version in `.node-version` and the pnpm version in the root `package.json`.
Docker with Compose is required to run the local PostgreSQL service.

### Setup

Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile --ignore-scripts
cp apps/api/.env.example apps/api/.env
docker compose up -d db
pnpm --filter api prisma:generate
```

The example configuration targets the Compose database on local port 5433. Its credentials are local development
values. Review configuration before using a different environment.

### Run the applications

Start each application in a separate terminal.

```sh
pnpm --filter web dev
```

```sh
pnpm --filter api start:dev
```

The default web address is `http://localhost:3000`; the API listens on `http://localhost:4000` unless `PORT` overrides it.
Expect the initial web scaffold and the API's root greeting endpoint at this stage.

### Repository checks

```sh
pnpm lint
pnpm test
pnpm build
```

These commands are defined by the workspace and mirrored in the current CI workflow. API test and build tasks generate
Prisma Client through Turborepo. The steps above were checked against configuration and scripts; a clean-machine run
remains to be recorded. A dedicated Developer Guide is planned.

## Repository Layout

```text
shaaj/
├── apps/
│   ├── web/                   # Next.js application scaffold
│   └── api/                   # NestJS application, Prisma and API tests
├── docs/
│   ├── 01-product/
│   ├── 02-requirements/
│   ├── 03-system-analysis/
│   ├── 04-architecture/adr/
│   ├── 05-design/
│   ├── 06-planning/
│   └── 07-quality/
├── .github/workflows/         # Repository verification
├── docker-compose.yml         # Local PostgreSQL service
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── package.json
└── turbo.json
```

## Documentation Index

<a id="section-approved-documentation-baseline"></a>

### Approved documentation baseline

The owner approved the original 21-document specification baseline. That approval records the agreed specifications;
implementation progress and verification evidence are tracked separately. Individual sign-off dates and actual drafting
hours were not recorded. The documents are being revised against the agreed documentation blueprints.

| # | Document | Identifier | Version | Status |
| --: | ------------------------------------------------------------------------------------- | ------------- | ------- | -------- |
| 1 | [Project Charter](docs/01-product/project-charter.md) | SHAAJ-PC-001 | 1.0 | Approved |
| 2 | [Business Requirements Document](docs/01-product/business-requirements.md) | SHAAJ-BRD-001 | 1.0 | Approved |
| 3 | [Business Rules & Policies](docs/01-product/business-rules.md) | SHAAJ-BRP-001 | 1.0 | Approved |
| 4 | [Software Requirements Specification](docs/02-requirements/srs.md) | SHAAJ-SRS-001 | 1.1 | Approved |
| 5 | [System Analysis Specification](docs/03-system-analysis/system-analysis.md) | SHAAJ-SAD-001 | 1.0 | Approved |
| 6 | [Use Case Specifications](docs/03-system-analysis/use-cases.md) | SHAAJ-UCS-001 | 1.0 | Approved |
| 7 | [System Workflows & State Machines](docs/03-system-analysis/workflows.md) | SHAAJ-WFS-001 | 1.0 | Approved |
| 8 | [Authorization & Permission Matrix](docs/03-system-analysis/authorization.md) | SHAAJ-AUT-001 | 1.0 | Approved |
| 9 | [Software Design Document](docs/04-architecture/software-design.md) | SHAAJ-SDD-001 | 1.0 | Approved |
| 10 | [Database Design Specification](docs/04-architecture/database-design.md) | SHAAJ-DBD-001 | 1.0 | Approved |
| 11 | [API Design Specification](docs/04-architecture/api-design.md) | SHAAJ-API-001 | 1.0 | Approved |
| 12 | [Security Design Specification](docs/04-architecture/security-design.md) | SHAAJ-SEC-001 | 1.0 | Approved |
| 13 | [Architecture Decision Records](docs/04-architecture/adr/README.md) | SHAAJ-ADR-001 | 1.0 | Approved |
| 14 | [Engineering Standards](docs/04-architecture/engineering-standards.md) | SHAAJ-ENG-001 | 1.0 | Approved |
| 15 | [UI/UX Specification](docs/05-design/ui-ux-specification.md) | SHAAJ-UXD-001 | 1.0 | Approved |
| 16 | [Design System](docs/05-design/design-system.md) | SHAAJ-DS-001 | 1.0 | Approved |
| 17 | [Development Plan](docs/06-planning/development-plan.md) | SHAAJ-PMP-001 | 1.0 | Approved |
| 18 | [Product Backlog](docs/06-planning/product-backlog.md) | SHAAJ-PBL-001 | 1.0 | Approved |
| 19 | [Risk and Decision Register](docs/06-planning/risk-and-decisions.md) | SHAAJ-RDR-001 | 1.0 | Approved |
| 20 | [Requirements Traceability Matrix (RTM)](docs/02-requirements/traceability-matrix.md) | SHAAJ-RTM-001 | 1.0 | Approved |
| 21 | [Test Plan](docs/07-quality/test-plan.md) | SHAAJ-TST-001 | 1.0 | Approved |

### Reading guide

| Question | Start with |
| --- | --- |
| Why does this project exist? | Project Charter and Business Requirements |
| What must the product do? | SRS and Business Rules |
| Who may act, and when? | Authorization and Workflows |
| How is the system designed? | Architecture documents and ADRs |
| What should the interface do? | UI/UX Specification and Design System |
| What work and verification remain? | Development Plan, Backlog, RTM and Test Plan |

The SRS owns requirement wording and priority; Business Rules owns policies and invariants. Authorization owns grants,
Workflows owns state transitions, and ADRs record architectural decisions. Use stable IDs and links when reviewing a
change across these documents.

### Planned deliverables

| Document | Preparation stage |
| --- | --- |
| Test Specifications | Alongside feature implementation and test design |
| Test Report | At test execution and release assessment |
| Deployment Guide | During deployment preparation and verification |
| Operations Guide | During operational preparation and recovery exercises |
| Release Checklist | Before and during each release |
| Developer Guide | Alongside verified setup and development procedures |
| Admin User Guide | Alongside implemented staff tasks |
| Case Study | Built from delivery evidence and finalized for portfolio presentation |
| Retrospective | At milestone and project reviews |

Open permission, integration, precision and readiness questions remain in the
[Risk and Decision Register](docs/06-planning/risk-and-decisions.md). Historical documentation coverage and test-plan
associations describe the approved baseline; release claims require evidence for the demonstrated build.

## Ownership and Attribution

SHAAJ is owned and developed by [mdnuruzzamannirob](https://github.com/mdnuruzzamannirob).
The repository and its issue tracker provide the project contact and work history.

The initial specifications were drafted with AI assistance and are undergoing owner-led review. Future portfolio
materials should identify the owner's contributions and credit third-party assets used in the delivered release.
A repository-wide license has yet to be recorded.
