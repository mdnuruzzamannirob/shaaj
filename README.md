# SHAAJ · সাজ

**Bangladeshi fashion commerce, from storefront to settlement.**

A solo software engineering portfolio project for a fictional, single-brand apparel retailer. SHAAJ connects a
customer storefront with the staff workflows behind it: catalog, inventory, orders, fulfillment, returns, exchanges
and financial reconciliation.

The project brings business analysis, system design, interface design and implementation into one traceable body of
work. Its engineering focus is dependable behavior when stock is scarce, requests repeat, permissions change or an
external service gives an uncertain answer.

[Quick start](#quick-start) · [Architecture](#architecture) · [Documentation](#documentation) ·
[Delivery status](#delivery-status)

> **Project stage:** Phase 08 implementation is underway. The 21 foundational documents are approved; the repository
> currently contains the application and infrastructure foundation. Commerce workflows and a public demo are pending.

## Contents

- [The Project](#the-project)
- [Product Scope](#product-scope)
- [Engineering Focus](#engineering-focus)
- [Architecture](#architecture)
- [Delivery Status](#delivery-status)
- [Quick Start](#quick-start)
- [Repository Layout](#repository-layout)
- [Documentation](#documentation)
- [Ownership and Attribution](#ownership-and-attribution)

## The Project

A fashion purchase connects many separate facts: what a customer selected, what stock can be promised, what was paid,
what was physically handed over and what can later be returned or refunded. SHAAJ models those facts together while
preserving their distinct lifecycles and responsibilities.

The product serves Bangladesh in BDT, uses Asia/Dhaka business time and provides an English interface with Bengali
Unicode support. The planned visual direction is editorial and product-led, with a shared design foundation for
storefront and staff tools.

The portfolio environment uses synthetic records, mock or supported sandbox payments, and mock/manual courier
operations. Commercial transactions and real dispatch sit outside this release scope. The
[Project Charter](docs/01-product/project-charter.md) explains the project's purpose and boundaries; the
[Business Requirements](docs/01-product/business-requirements.md) document explains the modeled retailer.

## Product Scope

The following is the planned product scope. Implementation acceptance follows the [SRS](docs/02-requirements/srs.md)
and [Business Rules](docs/01-product/business-rules.md).

| Customer storefront | Staff operations |
| --- | --- |
| Discover published apparel through categories, collections, search, filters and sorting | Create products, manage variants/media and control publication |
| Inspect product details, size guides, variant options and availability | Receive inventory, review balances and record accountable stock adjustments |
| Manage guest/account carts and place orders with transparent delivery charges and totals | Review orders, verify COD and manage guarded cancellation, packing and shipment workflows |
| Use COD or mock/sandbox online payment with clear failure and unresolved states | Reconcile verified payments, COD collections and courier settlements |
| Access own orders, receipts and tracking through account or verified guest access | Inspect returns, restore eligible stock, allocate replacements and execute permitted refunds |
| Read policies and request eligible returns or exchanges | Manage authorized customer, staff, policy and settings tasks with scoped audit history |

Optional saved addresses, low-stock alerts, support notes, promotions, merchandising and reporting follow the Should
release. Wishlist, CSV export and verified-purchase reviews follow the Could release. Mandatory policy management,
operational queues and financial facts remain part of the MVP. See the
[Product Backlog](docs/06-planning/product-backlog.md) for all 20 epics and 101 work items.

## Engineering Focus

- **Inventory that can be promised:** atomic multi-item reservations, last-unit concurrency and rollback; carts do not
  reserve stock, and physical handover consumes an allocation once.
- **Financial consistency:** exact BDT minor-unit arithmetic, immutable purchase snapshots, independent collection and
  settlement records, and refund caps that include committed pending amounts.
- **Safe external recovery:** independently verified payment outcomes, durable operation references and reconciliation
  for timeout, duplicate, late and excess-payment cases.
- **Durable background work:** transactional outbox/inbox and PostgreSQL-backed jobs with replay, interruption and
  recovery safeguards.
- **Scoped access:** separate customer/staff sessions, current server-side grants, resource/state guards and
  applicable staff MFA; privileged role changes preserve independent approval requirements.
- **Evidence-backed delivery:** meaningful rule, database, API and journey tests, measured quality targets and a clean
  restore exercise before the relevant release acceptance.

These are design and acceptance commitments. The [Test Plan](docs/07-quality/test-plan.md) defines the verification
strategy; the [Traceability Matrix](docs/02-requirements/traceability-matrix.md) connects all 171 requirements to their
business, design, work and verification context.

## Architecture

The selected design is a TypeScript modular monolith. One Next.js application hosts the storefront and staff portal; a
NestJS API and planned worker coordinate domain operations. PostgreSQL is the transactional source of truth, with
Prisma and explicit SQL where database-specific integrity requires it.

```mermaid
flowchart LR
    Shopper[Customer] --> Web[Next.js storefront and staff portal]
    Staff[Authorized staff] --> Web
    Web --> API[NestJS API]
    API --> DB[(PostgreSQL)]
    Worker[Planned worker] --> DB
    API --> Integrations[Planned provider adapters]
    Worker --> Integrations
    API --> Media[Planned S3-compatible media]
```

This diagram describes the target system. Current application scaffolds do not establish implemented worker, provider,
storage or commerce behavior.

| Layer | Selection |
| --- | --- |
| Runtime and workspace | Node.js 24, pnpm, Turborepo |
| Web | Next.js App Router, React, TypeScript, Tailwind CSS |
| API and persistence | NestJS, PostgreSQL 18, Prisma and explicit SQL |
| Current check foundation | ESLint/oxlint, Vitest, Supertest and GitHub Actions configuration |
| Planned runtime and release services | PostgreSQL-backed worker, S3-compatible storage, Docker Compose and Nginx |
| Planned verification tools | Playwright, k6, axe-core/manual accessibility checks, security scans and recovery drills |

Explore the [Software Design](docs/04-architecture/software-design.md),
[Database Design](docs/04-architecture/database-design.md), [API Design](docs/04-architecture/api-design.md) and
[Architecture Decision Records](docs/04-architecture/adr/README.md) for contracts and trade-offs. Actual versions and
scripts live in the repository manifests and lockfile.

## Delivery Status

| Stage | Current position | Next evidence |
| --- | --- | --- |
| Phases 01–07 — initiation through planning | 21 foundational documents approved at version 1.0 | Resolve slice-specific decisions and complete the design assets and technical proofs needed by implementation |
| Phase 08 — implementation | Next.js/NestJS scaffolds, workspace, PostgreSQL Compose service, Prisma foundation, a shared HTTP contract, migration baseline and CI checks are present | Implement and verify dependency-ready business slices |
| Phase 09 — testing | Test Plan approved; Test Specifications and Test Report blueprints prepared | Concrete cases, executable suites and build-specific observed results |
| Phase 10 — deployment | Deployment, operations and release-checklist blueprints prepared | Verified target configuration, deployment, smoke and recovery evidence |
| Phase 11 — documentation | Foundations complete; developer and staff-guide blueprints prepared | Verified setup instructions and implemented task walkthroughs |
| Phase 12 — portfolio presentation | Case study and retrospective blueprints prepared | Delivered behavior, attributable work, actual results and lessons |

A public demo, product screenshots and walkthrough are pending implementation. They will be added with the release
they demonstrate. Current status is based on source/configuration inspection on 12 December 2026; documentation
preparation does not establish application test results or release acceptance.

## Quick Start

### Prerequisites

Use the Node.js version in [.node-version](.node-version), the pnpm version in [package.json](package.json), and
Docker with Compose for local PostgreSQL.

### Install and prepare

Run from the repository root. Create the API environment file from the example if you have not configured it yet; keep
any existing local configuration.

```sh
pnpm install --frozen-lockfile --ignore-scripts
```

```sh
# First-time setup: create local configuration if the file is absent.
test -f apps/api/.env || cp apps/api/.env.example apps/api/.env
```

```sh
docker compose up --wait db
pnpm --filter api prisma:migrate:deploy
pnpm --filter api prisma:generate
```

The example configuration connects to local PostgreSQL on port 5433. Its credentials are development values; review
configuration before targeting another environment. The foundation migration establishes the namespace and migration
ledger for feature migrations. Keep `LIVE_TRANSACTIONS_ENABLED=false` in local, test and demo environments. The API
rejects any explicit value other than `false`.

Use `docker compose down` to stop and remove the local container. The named database volume persists when you run
`docker compose up --wait db` again. Run `docker compose down --volumes` only for a disposable database you intend to
erase.

### Run the applications

Use separate terminals:

```sh
pnpm --filter web dev
```

```sh
pnpm --filter api start:dev
```

| Application | Default address | Current behavior |
| --- | --- | --- |
| Web | `http://localhost:3000` | Initial Next.js scaffold |
| API | `http://localhost:4000` | NestJS root greeting and `GET /api/v1/health`; `PORT` can override the port |

### Run repository checks

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Turborepo generates Prisma Client before API lint, type checking, tests and build. CI starts both compiled applications
and checks the migration, transaction probes and data persistence against disposable PostgreSQL. The API's HTTP and
configuration tests run under `pnpm test`. The web workspace currently contributes lint, type checking, build and
startup verification.

## Repository Layout

```text
shaaj/
├── apps/
│   ├── web/                         # Next.js application scaffold
│   └── api/                         # NestJS application, Prisma and API tests
├── docs/
│   ├── README.md                    # Document register and preparation status
│   ├── 01-product/                  # Charter, business needs and policies
│   ├── 02-requirements/             # SRS and traceability
│   ├── 03-system-analysis/          # Use cases, lifecycles and authorization
│   ├── 04-architecture/             # Software, data, API, security and standards
│   │   └── adr/                    # Architecture decision records
│   ├── 05-design/                   # UI/UX and design system
│   ├── 06-planning/                 # Delivery, backlog, risks and decisions
│   ├── 07-quality/                  # Approved Test Plan; future quality blueprints
│   ├── 08-operations/               # Deployment, operations and release blueprints
│   ├── 09-guides/                   # Developer and staff-guide blueprints
│   └── 10-portfolio/                # Case study and retrospective blueprints
├── .github/workflows/               # Repository verification workflow
├── docker-compose.yml              # Local PostgreSQL service
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── package.json
└── turbo.json
```

## Documentation

<a id="section-approved-documentation-baseline"></a>

The [documentation register](docs/README.md) is the preparation index: **21 approved foundational documents** and
**nine future-document blueprints**. Blueprints define the intended structure; their completed content, evidence and
approval remain pending. Each completed document starts at version 1.0.

| To understand… | Start here |
| --- | --- |
| Purpose and business context | [Project Charter](docs/01-product/project-charter.md) · [Business Requirements](docs/01-product/business-requirements.md) |
| Product behavior and policy | [SRS](docs/02-requirements/srs.md) · [Business Rules](docs/01-product/business-rules.md) |
| User journeys and access | [Use Cases](docs/03-system-analysis/use-cases.md) · [Authorization](docs/03-system-analysis/authorization.md) · [Workflows](docs/03-system-analysis/workflows.md) |
| System decisions | [Software Design](docs/04-architecture/software-design.md) · [Security Design](docs/04-architecture/security-design.md) · [ADRs](docs/04-architecture/adr/README.md) |
| Interface behavior and visual language | [UI/UX Specification](docs/05-design/ui-ux-specification.md) · [Design System](docs/05-design/design-system.md) |
| Delivery and acceptance | [Development Plan](docs/06-planning/development-plan.md) · [Product Backlog](docs/06-planning/product-backlog.md) · [Test Plan](docs/07-quality/test-plan.md) |

Open permissions, provider contracts, financial residuals and measurement choices retain their status in the
[Risk and Decision Register](docs/06-planning/risk-and-decisions.md). A document link or approved plan does not close
an implementation gate.

## Ownership and Attribution

Created and maintained by [mdnuruzzamannirob](https://github.com/mdnuruzzamannirob) as a solo engineering portfolio
project. Initial specifications were prepared with AI assistance under the project owner's direction. Portfolio
materials will distinguish the owner's implementation, AI-assisted work and third-party assets, with evidence and
credit for the delivered release.

The repository and issue tracker provide project history and contact. A repository-wide license has yet to be
recorded.
