# SHAAJ — Developer Guide

> **Document blueprint.** This file defines the structure for future authoring. Completed content, observed evidence and
> document approval are pending. Instructions and record layouts below are not implemented behavior or results.

| Document information | Value |
| --- | --- |
| Document ID | Assign when the first complete issue is prepared |
| Intended first version | 1.0 |
| Status | Blueprint — content and approval pending |
| Owner | Project Owner / Solo Developer |
| Preparation stage | Phase 08–11 — alongside implementation; verified setup available before public release |
| Document form | Developer onboarding and engineering workflow handbook |
| Completion basis | Current repository, reproducible setup, implemented module boundaries, tooling and observed development procedures |
| Blueprint prepared | 12 December 2026 |

## Document Control

### Revision and issue record

| Record | Date | Description | Disposition |
| --- | --- | --- | --- |
| Blueprint preparation | 12 December 2026 | Content structure prepared for the first complete issue | Content pending; document not issued |

When content is complete, assign its document ID and record the first issue as version 1.0. Add the actual content
review and approval dates at that point; the blueprint preparation date is not an execution or release date.

### Review and approval record

| Review | Responsible reviewer | Required record | State |
| --- | --- | --- | --- |
| Content and factual review | Project Owner and relevant domain responsibility | Applicable build/scope, checked sources, unresolved items and review outcome | Pending content |
| First-issue approval | Project Owner | Final issue, decision, date and remaining limitations | Pending content and review |

## Table of Contents

- [Document Control](#document-control)
  - [Revision and issue record](#revision-and-issue-record)
  - [Review and approval record](#review-and-approval-record)
- [1. Orientation](#1-orientation)
  - [1.1 Audience, project scope and guide applicability](#11-audience-project-scope-and-guide-applicability)
  - [1.2 Repository and architecture map](#12-repository-and-architecture-map)
- [2. Development Environment](#2-development-environment)
  - [2.1 Supported tools and prerequisites](#21-supported-tools-and-prerequisites)
  - [2.2 Clean setup and local configuration](#22-clean-setup-and-local-configuration)
  - [2.3 Database, migrations and synthetic fixtures](#23-database-migrations-and-synthetic-fixtures)
  - [2.4 Running applications and services](#24-running-applications-and-services)
  - [2.5 Setup verification and common failures](#25-setup-verification-and-common-failures)
- [3. Code and Contract Conventions](#3-code-and-contract-conventions)
  - [3.1 Module boundaries and shared contracts](#31-module-boundaries-and-shared-contracts)
  - [3.2 Persistence and transaction patterns](#32-persistence-and-transaction-patterns)
  - [3.3 Money, identifiers, timestamps and snapshots](#33-money-identifiers-timestamps-and-snapshots)
  - [3.4 Authorization and security patterns](#34-authorization-and-security-patterns)
  - [3.5 Idempotency, jobs and provider adapters](#35-idempotency-jobs-and-provider-adapters)
  - [3.6 UI components and interaction contracts](#36-ui-components-and-interaction-contracts)
- [4. Working on a Change](#4-working-on-a-change)
  - [4.1 Select and refine work](#41-select-and-refine-work)
  - [4.2 Implement, test and review](#42-implement-test-and-review)
  - [4.3 Change requirements, schemas or contracts](#43-change-requirements-schemas-or-contracts)
  - [4.4 Merge and release handoff](#44-merge-and-release-handoff)
- [5. Testing and Debugging](#5-testing-and-debugging)
  - [5.1 Test map and executable commands](#51-test-map-and-executable-commands)
  - [5.2 Debugging and safe diagnostics](#52-debugging-and-safe-diagnostics)
  - [5.3 Troubleshooting catalog](#53-troubleshooting-catalog)
- [6. Documentation and Maintenance](#6-documentation-and-maintenance)
  - [6.1 Ownership and update map](#61-ownership-and-update-map)
  - [6.2 Dependencies and development data lifecycle](#62-dependencies-and-development-data-lifecycle)
- [7. Content Completion Checklist](#7-content-completion-checklist)
- [References](#references)

## 1. Orientation

### 1.1 Audience, project scope and guide applicability

Identify the supported release/commit range, developer audience, portfolio boundaries and implemented versus planned
areas. Explain which specification and executable artifact owns each kind of truth.

### 1.2 Repository and architecture map

Show actual application/package/module directories, ownership and dependency direction. Link approved
architecture/ADRs and actual entry points without inventing future folders as implemented code.

## 2. Development Environment

### 2.1 Supported tools and prerequisites

Document the reproducible steps and current paths for: Actual runtime/package pins, OS/container/database needs,
tested tool commands and verified machine prerequisites.

### 2.2 Clean setup and local configuration

Document the reproducible steps and current paths for: Verified clone/install/configuration steps, safe example files,
environment-variable purposes and expected results; preserve existing local secrets.

### 2.3 Database, migrations and synthetic fixtures

Document the reproducible steps and current paths for: Actual start/migrate/generate/seed commands, isolated test
versus development targets, least-privilege access and safe reset/cleanup.

### 2.4 Running applications and services

Document the reproducible steps and current paths for: Working directories, commands, default addresses,
web/API/worker and local provider/email/storage dependencies that actually exist.

### 2.5 Setup verification and common failures

Document the reproducible steps and current paths for: Expected smoke/check output and observed troubleshooting,
including failed configuration, ports, generated clients and schema mismatch.

## 3. Code and Contract Conventions

### 3.1 Module boundaries and shared contracts

Explain implemented patterns with small current code references and meaningful failure examples for: Domain ownership,
dependency direction, application commands, transaction coordination, shared DTOs/errors and actual generated contract
workflow.

### 3.2 Persistence and transaction patterns

Explain implemented patterns with small current code references and meaningful failure examples for: Prisma/explicit
SQL boundaries, migration ownership, lock ordering, constraints, atomic operations, rollback and real database tests.

### 3.3 Money, identifiers, timestamps and snapshots

Explain implemented patterns with small current code references and meaningful failure examples for: Actual
bigint/minor-unit/wire-string handling, deterministic allocation, approved residual rules, UTC instants/Asia-Dhaka
business periods and immutable purchase facts.

### 3.4 Authorization and security patterns

Explain implemented patterns with small current code references and meaningful failure examples for: Current
audience/grant/resource/state checks, MFA context, independent privileged approval, safe input/output, private
evidence and redaction.

### 3.5 Idempotency, jobs and provider adapters

Explain implemented patterns with small current code references and meaningful failure examples for: Implemented
operation identities, outbox/inbox, leases/retries, unknown outcome reconciliation, mock/sandbox boundaries and fault
harness.

### 3.6 UI components and interaction contracts

Explain implemented patterns with small current code references and meaningful failure examples for: Actual
token/component organization, enabled views, responsive/accessibility behavior, permission/state-driven actions and
source of design truth.

## 4. Working on a Change

### 4.1 Select and refine work

Describe the actual issue/branch workflow and applicable DoR: BL/requirement links, reviewed scope, dependency slice,
design, contracts, grants, acceptance and estimate.

### 4.2 Implement, test and review

Document local static/unit/DB/API/provider/browser checks, fixture isolation and applicable DoD. Link the installed
templates/commands or clearly identify specification examples that are not installed.

### 4.3 Change requirements, schemas or contracts

Show the real CR/ADR/Authorization/contract/migration process, affected documentation/RTM updates and
compatibility/recovery checks. Keep shared work and evidence linked once.

### 4.4 Merge and release handoff

Describe actual CI checks, supported branch/ruleset behavior, release artifact identity and deployment handoff. Record
self-review honestly and avoid invented independent staffing or automation.

## 5. Testing and Debugging

### 5.1 Test map and executable commands

Index actual test files/suites, requirement/scenario links, commands, environment and expected artifacts. Explain
coverage module scope and gaps; a runner without feature cases is not full acceptance.

### 5.2 Debugging and safe diagnostics

Provide observed debugging workflows, correlation/operation IDs, authorized database inspection and provider/worker
fault reproduction. Keep secrets and private evidence out of shared output.

### 5.3 Troubleshooting catalog

For each observed symptom record environment, cause, diagnosis, tested remedy and verification. Distinguish a known
fix from an unverified suggestion.

## 6. Documentation and Maintenance

### 6.1 Ownership and update map

Link where rules, grants, architecture, schema, API, UI, backlog, risk, test intent and actual evidence are
maintained. Identify what must change with a code or contract update.

### 6.2 Dependencies and development data lifecycle

Describe actual update/compatibility/rollback review, generated artifacts, fixture cleanup and safe local/test reset.
Record versioned guides and remaining setup limitations.

## 7. Content Completion Checklist

- [ ] A clean setup and current application/service commands are verified.
- [ ] Repository paths and patterns match implemented code and actual contracts.
- [ ] Tests, CI, contribution workflow and troubleshooting are evidence-backed.
- [ ] Scope, permission, data-safety and release boundaries remain explicit.
- [ ] First issue 1.0 is reviewed against the supported build before approval.

## References

| Document | Use during authoring |
| --- | --- |
| [Engineering Standards](../04-architecture/engineering-standards.md) | Engineering workflow, DoR/DoD and quality gates |
| [API Design](../04-architecture/api-design.md) | Reviewed operation contracts and residual decisions |
| [Database Design](../04-architecture/database-design.md) | Persistence, integrity, migration and transaction rules |
| [Security Design](../04-architecture/security-design.md) | Threats, controls, privacy and recovery constraints |
| [Authorization](../03-system-analysis/authorization.md) | Current grants, resource/state scope and pending decisions |
| [Test Plan](../07-quality/test-plan.md) | Verification strategy, environments, measurements and release gates |
| [Test Specifications blueprint](../07-quality/test-specifications.md) | Future concrete cases, fixtures and executable references |
| [Deployment Guide blueprint](../08-operations/deployment-guide.md) | Future verified deployment procedure |

Use the [documentation register](../README.md) for preparation status. Link actual code, configuration, issue, run and
release artifacts only when they exist.
