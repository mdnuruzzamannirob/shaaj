# SHAAJ — সাজ

SHAAJ is a portfolio project for a fictional Bangladeshi apparel retailer. This repository contains the approved
specifications for the storefront, staff tools and retail operations.

**Current stage.** Phase 08, iteration 01 (engineering kickoff). The owner confirmed the documentation baseline on 10
December 2026. The next engineering task requires a workstation check. Application verification has yet to begin.

## Contents

- [SHAAJ — সাজ](#shaaj--সাজ)
  - [Contents](#contents)
  - [Project scope](#project-scope)
  - [Architecture direction](#architecture-direction)
  - [Approved documentation baseline](#approved-documentation-baseline)
    - [Reading and maintenance](#reading-and-maintenance)
  - [Repository layout](#repository-layout)
  - [Development kickoff](#development-kickoff)
    - [Local environment verification — next gate](#local-environment-verification--next-gate)
  - [Verification and open gates](#verification-and-open-gates)

<a id="section-project-scope"></a>

## Project scope

SHAAJ models an online-first D2C retailer offering contemporary and ethnic-fusion apparel for men and women. The
portfolio release supports product discovery, variant-level inventory, guest and account checkout, COD and sandbox/mock
online payment, order fulfillment, returns, exchanges, refunds and role-scoped administration. BDT, Bangladesh-only
delivery, English interface with Bengali Unicode support, and Asia/Dhaka business time apply. The effective SRS and
business rules define the exact scope and release priorities. Use synthetic data, Pathao sandbox or mock/manual
courier and sandbox/mock
payments only. No real customer data, real payments, live courier contracts or commercial operation are authorized.

<a id="section-architecture-direction"></a>

## Architecture direction

- TypeScript monorepo: Next.js App Router storefront/admin, NestJS REST API and worker, PostgreSQL with Prisma and
  explicit SQL where required.
- Modular monolith, shared generated contracts, durable PostgreSQL jobs/outbox, S3-compatible media storage; no
  microservices or external broker in the baseline.
- Cookie-based isolated customer/staff sessions, server-enforced scoped authorization, MFA for privileged access,
  transaction-scoped inventory and monetary invariants.
- pnpm workspace and Turborepo for package management and task orchestration, respectively; Docker Compose, GitHub Actions,
  Vitest/Supertest/Playwright/k6/axe are the selected engineering direction. Turborepo setup is planned, not yet
  installed.
  Exact versions, commands, configurations and feasibility remain subject to implementation validation and SPIKE-001.
  See the architecture and engineering standards for authority.

<a id="section-approved-documentation-baseline"></a>

## Approved documentation baseline

The Project Owner approved the 21 documents below and authorized the I01-001 documentation closeout after the readiness
audit. The approval covers the specifications. Individual sign-off dates and actual hours were not recorded. Open
implementation decisions remain in the Risk and Decision Register.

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

### Reading and maintenance

| To answer a question about | Start with |
| -------------------------------------------------- | ------------------------------------------------------------------------ |
| Why the retailer needs a feature | Project Charter and Business Requirements |
| Which behavior is required for release | SRS v1.1, including CR-001–008, and Business Rules & Policies |
| Who may act and which states can change | Authorization & Permission Matrix and System Workflows |
| How a change affects the API, storage or interface | Architecture specifications, ADRs, UI/UX Specification and Design System |
| When to build or verify a feature | Development Plan, Product Backlog, RTM and Test Plan |

The Project Owner reviews changes that affect approved scope or permissions. Track execution in GitHub Issues and
Projects once initialized. Source line references point to the private historical transcript. Keep that transcript and
the drafting blueprints outside the public repository.

<a id="section-repository-layout"></a>

## Repository layout

The pnpm monorepo contains the Next.js web and NestJS API scaffolds. The root workspace discovers packages under
`apps/*` and `packages/*`. See [ADR-023](docs/04-architecture/adr/README.md#adr-023) for the workspace and Turborepo
decisions. The root lockfile serves the workspace. A scaffold lockfile is also tracked under `apps/web`, so the
repository still has two lockfiles.

```text
SHAAJ/
├── README.md
├── docs/
│   ├── 01-product/
│   ├── 02-requirements/
│   ├── 03-system-analysis/
│   ├── 04-architecture/adr/
│   ├── 05-design/
│   ├── 06-planning/
│   └── 07-quality/
├── apps/web/                # Next.js scaffold for storefront and admin
├── apps/api/                # NestJS API scaffold; worker planned
├── packages/contracts/      # planned
├── packages/config/         # planned
├── infra/docker/            # planned
├── infra/nginx/             # planned
├── infra/scripts/           # planned
├── tests/e2e/               # planned
├── tests/performance/       # planned
├── .github/workflows/       # planned
├── .gitignore
├── .env.example             # planned
├── docker-compose.yml       # planned
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
└── turbo.json               # planned
```

Add test specifications/reports, deployment/operations documentation, guides and portfolio outputs as actual evidence
becomes available. No license, public visibility or remote URL is assumed.

<a id="section-development-kickoff"></a>

## Development kickoff

I01-001 (6h original estimate): consolidate the approved SRS amendments, index and approval record, verify the package.
The documentation-only deliverable is complete in this exported snapshot; owner acceptance of closeout and transfer to
the real local workspace are not yet evidenced. Record actual effort separately; do not credit the estimate
automatically. I01-002 (4h estimate): initialize Git and pnpm workspace only after the workstation check. I01-003–010
cover app shells, compatibility spike, PostgreSQL/Prisma/Compose, environment validation, CI, concurrency and atomic
rollback spikes, and clean reproduction/review. See [Development Plan](docs/06-planning/development-plan.md) and
[Engineering Standards](docs/04-architecture/engineering-standards.md).

### Local environment verification — next gate

Run the checks below on the actual developer workstation, not a hosted assistant container. No installation or
initialization commands are needed for this check. Missing commands are findings, not failures requiring immediate ad
hoc installation. Do not publish credentials, environment variables, private paths or machine identifiers.

| Check | Evidence to collect |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| Platform | OS/version, CPU architecture, shell, native vs WSL/VM if applicable |
| Resources | Logical CPU cores, RAM, free SSD space on intended workspace drive; Docker/virtualization support |
| Tools | `git --version`, `node --version`, `pnpm --version`, `docker --version`, `docker compose version` |
| Docker readiness | `docker info --format '{{.ServerVersion}}'` (daemon accessible; missing/unavailable reported as such) |
| Workspace | Intended local project location, repo visibility preference; no existing project overwritten |
| Capacity and budget | Sustainable hours/week and spending limit; confirm before commitments |

Source hardware guidance (not universal hard limits): modern 4-core CPU, 8 GB RAM, 40 GB free SSD minimum recommended;
6–8+ cores, 16–32 GB RAM, 100 GB+ free SSD preferred. Exact dependency versions and compatible platform setup will be
confirmed through SPIKE-001. Original planning assumptions remain 25h/week, 1,275h base + 255h reserve (1,530h total),
approximately 62 weeks; not a deadline. No paid infrastructure is required for initial private exploration. Do not run
live payment or courier tests.

<a id="section-verification-and-open-gates"></a>

## Verification and open gates

Documentation coverage: 171 requirements, 124 original API operations, 32 use cases, 26 ADRs, 56 logical views, 101
backlog items. Executed application verification: 0/171 evidenced. All 19 candidate permissions remain denied pending
explicit decisions; 24 residual decision gates and eight technical spikes remain tracked in the
[Risk and Decision Register](docs/06-planning/risk-and-decisions.md). The approved 21-document package removes the
documentation-index and approval-metadata gaps only. Actual workstation verification is still required before I01-002.
Feature-specific contracts, permission decisions, provider validation, high-fidelity design, security, performance,
accessibility and recovery gates must be satisfied at the applicable task or release. No production readiness or
commercial approval is claimed.
