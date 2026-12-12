# SHAAJ — Operations Guide

> **Document blueprint.** This file defines the structure for future authoring. Completed content, observed evidence and
> document approval are pending. Instructions and record layouts below are not implemented behavior or results.

| Document information | Value |
| --- | --- |
| Document ID | Assign when the first complete issue is prepared |
| Intended first version | 1.0 |
| Status | Blueprint — content and approval pending |
| Owner | Project Owner / Solo Developer |
| Preparation stage | Phase 10 onward — operational preparation, drills and actual maintenance |
| Document form | Service operations handbook with domain-specific runbooks |
| Completion basis | Verified deployed services, observability, access, maintenance and recovery procedures |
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
- [1. Operating Context](#1-operating-context)
  - [1.1 Service scope, audience and responsibility](#11-service-scope-audience-and-responsibility)
  - [1.2 Service and dependency inventory](#12-service-and-dependency-inventory)
- [2. Access and Routine Operation](#2-access-and-routine-operation)
  - [2.1 Operator access and credential handling](#21-operator-access-and-credential-handling)
  - [2.2 Routine health and reconciliation review](#22-routine-health-and-reconciliation-review)
  - [2.3 Scheduled maintenance and updates](#23-scheduled-maintenance-and-updates)
  - [2.4 Data lifecycle and demo reset](#24-data-lifecycle-and-demo-reset)
- [3. Monitoring and Alerting](#3-monitoring-and-alerting)
  - [3.1 Signals and measurement definitions](#31-signals-and-measurement-definitions)
  - [3.2 Alert inventory and routing](#32-alert-inventory-and-routing)
  - [3.3 Evidence, privacy and retention](#33-evidence-privacy-and-retention)
- [4. Operational Runbooks](#4-operational-runbooks)
  - [4.1 Standard runbook record](#41-standard-runbook-record)
  - [4.2 Service or database unavailability](#42-service-or-database-unavailability)
  - [4.3 Stalled jobs, outbox/inbox and notification failures](#43-stalled-jobs-outboxinbox-and-notification-failures)
  - [4.4 Payment, refund and settlement exceptions](#44-payment-refund-and-settlement-exceptions)
  - [4.5 Inventory, shipment and after-sales inconsistencies](#45-inventory-shipment-and-after-sales-inconsistencies)
  - [4.6 Media, access and security events](#46-media-access-and-security-events)
  - [4.7 Capacity, certificate and dependency incidents](#47-capacity-certificate-and-dependency-incidents)
- [5. Backup, Restore and Continuity](#5-backup-restore-and-continuity)
  - [5.1 Backup schedule, copies and custody](#51-backup-schedule-copies-and-custody)
  - [5.2 Clean restore procedure](#52-clean-restore-procedure)
  - [5.3 External reconciliation and safe resumption](#53-external-reconciliation-and-safe-resumption)
  - [5.4 Recovery measurements and drill record](#54-recovery-measurements-and-drill-record)
- [6. Incident and Change Management](#6-incident-and-change-management)
  - [6.1 Incident lifecycle](#61-incident-lifecycle)
  - [6.2 Controlled operational changes](#62-controlled-operational-changes)
  - [6.3 Maintenance register and follow-up](#63-maintenance-register-and-follow-up)
- [7. Content Completion Checklist](#7-content-completion-checklist)
- [References](#references)

## 1. Operating Context

### 1.1 Service scope, audience and responsibility

Define operated environments/services, synthetic demo boundaries, actual operator responsibilities and
decision/escalation authority. Record real contacts and access channels when assigned.

### 1.2 Service and dependency inventory

List deployed versions/artifacts, service owners, endpoints/exposure, database/storage/jobs/integrations,
configuration locations and health dependencies.

## 2. Access and Routine Operation

### 2.1 Operator access and credential handling

Write the verified procedure, frequency/trigger, access, evidence and failure response for: Actual least-privilege
access, MFA, secret custody/rotation, emergency access and audit evidence.

### 2.2 Routine health and reconciliation review

Write the verified procedure, frequency/trigger, access, evidence and failure response for: Service health, logs,
backlog/lease age, reconciliation exceptions, backup success and synthetic demo integrity.

### 2.3 Scheduled maintenance and updates

Write the verified procedure, frequency/trigger, access, evidence and failure response for: Dependency/container
patching, configuration/certificate renewal, controlled migrations, resource checks and the release process.

### 2.4 Data lifecycle and demo reset

Write the verified procedure, frequency/trigger, access, evidence and failure response for: Retention/anonymization,
governed deletion, legal/financial holds, isolated synthetic reset and required integrity checks.

## 3. Monitoring and Alerting

### 3.1 Signals and measurement definitions

Record actual logs/metrics, correlation/operation identifiers, health/readiness, business-integrity signals and
dashboard access. Define latency/error/availability denominators and observation windows.

### 3.2 Alert inventory and routing

Provide the actual alert condition/threshold, severity, routing owner, runbook, acknowledgement/escalation and
recovery signal. Distinguish configured monitoring from observed service levels.

### 3.3 Evidence, privacy and retention

Specify log/report access, redaction, sensitive-data sentinels, artifact retention and audit preservation. Exclude raw
secrets, tokens and private evidence URLs from shared diagnostics.

## 4. Operational Runbooks

### 4.1 Standard runbook record

| Runbook field | Content to provide |
| --- | --- |
| Trigger and impact | Observable symptom, affected services/business records and severity |
| Safe entry | Required identity, target environment, authoritative decision and stop conditions |
| Diagnosis | Verified commands/queries, expected signals and redacted evidence |
| Action | Ordered containment/recovery steps; protected operations use their existing authority |
| Verification | Expected service, stock/money/state invariants and external reconciliation |
| Closure | Actual incident/change record, owner decision, follow-up and prevention |

### 4.2 Service or database unavailability

Diagnose and recover application, proxy or database failures without unsafe schema/data changes. Record the actual
safe commands, authority, expected results and closure evidence using the runbook format.

### 4.3 Stalled jobs, outbox/inbox and notification failures

Inspect leases, retries/dead letters and operation identities; reconcile interrupted external effects before replay.
Record the actual safe commands, authority, expected results and closure evidence using the runbook format.

### 4.4 Payment, refund and settlement exceptions

Use verified provider facts, preserve unknown/late/excess obligations and separate COD collection from settlement.
Define authorized investigation and resolution steps. Record the actual safe commands, authority, expected results and
closure evidence using the runbook format.

### 4.5 Inventory, shipment and after-sales inconsistencies

Contain affected mutations, compare allocation/ledger/handover and inspection evidence, and use reviewed correction
procedures with audit. Record the actual safe commands, authority, expected results and closure evidence using the
runbook format.

### 4.6 Media, access and security events

Address private-media exposure, credential compromise, unauthorized access or unsafe demo configuration; preserve
evidence and follow scoped containment/recovery. Record the actual safe commands, authority, expected results and
closure evidence using the runbook format.

### 4.7 Capacity, certificate and dependency incidents

Document observed resource saturation, certificate/storage failures and update incompatibilities with tested
mitigations and retest. Record the actual safe commands, authority, expected results and closure evidence using the
runbook format.

## 5. Backup, Restore and Continuity

### 5.1 Backup schedule, copies and custody

Provide verified instructions and evidence for: Actual database/media coverage, frequency, encrypted off-host
retention, ownership/access, integrity checks and failed-backup response.

### 5.2 Clean restore procedure

Provide verified instructions and evidence for: Authorized isolated target, compatible app/schema/media,
timestamps/checkpoints, tested restore steps and integrity validation.

### 5.3 External reconciliation and safe resumption

Provide verified instructions and evidence for: Known payment/refund/booking effects, operation deduplication, job
state, immutable facts and required smoke checks before resuming writes/effects.

### 5.4 Recovery measurements and drill record

Provide verified instructions and evidence for: Actual RPO/RTO clocks, data-loss/service-restoration evidence,
observed deficiencies, owner disposition and next drill. Targets remain distinct from achieved results.

## 6. Incident and Change Management

### 6.1 Incident lifecycle

Define detection, classification, containment, diagnosis, correction, recovery verification, closure and review.
Record real timeline, actions, owner and communication when an incident occurs.

### 6.2 Controlled operational changes

Define reviewed configuration/data repairs, approval scope, backup/checkpoint, execution log, retest and recovery.
Operational access cannot create business grants or waive stock/financial invariants.

### 6.3 Maintenance register and follow-up

Link actual maintenance/drill/incident records, accepted residual risks, unresolved actions and ownership. Keep
durable procedures here and event-specific history in its actual record.

## 7. Content Completion Checklist

- [ ] Inventory and access reflect actual operated services.
- [ ] Alerts, thresholds, diagnostics and domain runbooks are implemented and checked.
- [ ] Backup/restore and external reconciliation have rehearsal evidence.
- [ ] Data retention, privacy and privileged actions follow their authorities.
- [ ] Contacts, incident records and residual risks use actual assignments/evidence.
- [ ] Completed procedures and first issue are reviewed before approval.

## References

| Document | Use during authoring |
| --- | --- |
| [Security Design](../04-architecture/security-design.md) | Threats, controls, privacy and recovery constraints |
| [Database Design](../04-architecture/database-design.md) | Persistence, integrity, migration and transaction rules |
| [Authorization](../03-system-analysis/authorization.md) | Current grants, resource/state scope and pending decisions |
| [Deployment Guide blueprint](deployment-guide.md) | Future verified deployment procedure |
| [Release Checklist blueprint](release-checklist.md) | Future release-specific checks and decision evidence |
| [Test Plan](../07-quality/test-plan.md) | Verification strategy, environments, measurements and release gates |
| [Risk and Decision Register](../06-planning/risk-and-decisions.md) | Open decisions, owner disposition and evidence gates |

Use the [documentation register](../README.md) for preparation status. Link actual code, configuration, issue, run and
release artifacts only when they exist.
