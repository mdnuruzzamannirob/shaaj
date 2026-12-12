# SHAAJ — Release Checklist

> **Document blueprint.** This file defines the structure for future authoring. Completed content, observed evidence and
> document approval are pending. Instructions and record layouts below are not implemented behavior or results.

| Document information | Value |
| --- | --- |
| Document ID | Assign when the first complete issue is prepared |
| Intended first version | 1.0 |
| Status | Blueprint — content and approval pending |
| Owner | Project Owner / Solo Developer |
| Preparation stage | Phase 10 — complete for each actual release candidate and deployment |
| Document form | Reusable release gate checklist with evidence and decision records |
| Completion basis | Named release artifact, applicable quality evidence, target readiness and actual owner decision |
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
- [Release Record](#release-record)
- [1. Scope and Candidate Identity](#1-scope-and-candidate-identity)
- [2. Build and Verification Evidence](#2-build-and-verification-evidence)
- [3. Environment and Access Readiness](#3-environment-and-access-readiness)
- [4. Migration, Backup and Recovery Readiness](#4-migration-backup-and-recovery-readiness)
- [5. Documentation and Demo Presentation](#5-documentation-and-demo-presentation)
- [6. Pre-Deployment Decision](#6-pre-deployment-decision)
- [7. Deployment Execution](#7-deployment-execution)
- [8. Post-Deployment Verification](#8-post-deployment-verification)
- [9. Closeout and Follow-Up](#9-closeout-and-follow-up)
- [10. Exceptions and Final Decision](#10-exceptions-and-final-decision)
- [11. Blueprint Completion Checklist](#11-blueprint-completion-checklist)
- [References](#references)

## Release Record

| Release field | Value to record when used |
| --- | --- |
| Candidate / commit / artifact | Actual release identifier, commit and immutable image/build identity |
| Scope and environment | Enabled release scope, migration/configuration and deployment target |
| Operator and owner | Actual responsible operator and release decision authority |
| Planned / actual window | Real intended and observed deployment/check timestamps |
| Evidence index | Actual report, CI, issue, deployment and recovery links |
| Decision | Pending until recorded by the owner after evidence review |

Create or link a release-specific record when this checklist is used. Leave every check unchecked until its actual
evidence supports completion; explain non-applicability explicitly.

## 1. Scope and Candidate Identity

- [ ] **Release scope and mandatory obligations are reviewed.** Identify enabled/deferred requirements and current RTM
  acceptance; do not use item counts as functional coverage.

- [ ] **Artifact, configuration and schema are identified.** Record the tested commit/tag/digest and target
  configuration/migration set.

- [ ] **Open decisions and changes are reconciled.** Link applicable CR/ADR/permission decisions and unresolved
  mandatory blockers.

## 2. Build and Verification Evidence

- [ ] **Required CI/static/build checks pass for the candidate.** Link actual run and failure/skip review, with exact
  artifact identity.

- [ ] **Applicable functional and journey tests pass.** Use the current Test Report and requirement-level acceptance.

- [ ] **Data integrity and recovery-sensitive cases pass.** Include real PostgreSQL race/rollback, idempotency,
  financial caps and external uncertainty.

- [ ] **Security release conditions are satisfied.** Verify scoped access/MFA and no unresolved known critical/high
  exploitable finding.

- [ ] **Applicable UI and measured quality gates are assessed.** Link browser/accessibility/usability, load/LCP and
  scope limitations; record actual observation windows.

## 3. Environment and Access Readiness

- [ ] **Target services, resources, routing and TLS are ready.** Verify actual health, network boundaries and capacity
  for the approved environment.

- [ ] **Configuration, secrets and operator access are valid.** Review environment separation, least privilege and
  safe secret injection; retain no raw credentials in evidence.

- [ ] **Synthetic data and allowed integration modes are enforced.** Confirm live payments/dispatch are disabled and
  notification/provider targets are safe.

## 4. Migration, Backup and Recovery Readiness

- [ ] **Migration and compatibility plan are reviewed.** Identify serialized execution, expected results and
  schema-specific failure recovery.

- [ ] **Required backups and restore evidence are available.** Verify encrypted off-host copies, compatible recovery
  procedure and measured drill evidence.

- [ ] **Rollback or forward-correction steps are rehearsed.** Separate application rollback, schema recovery and
  external-effect reconciliation.

- [ ] **Stop conditions and restoration authority are explicit.** Name the actual owner and required evidence to halt,
  recover or resume.

## 5. Documentation and Demo Presentation

- [ ] **Release-critical setup/API/operations instructions match the candidate.** Verify reproduction, actual
  commands, deployment and support/runbook links.

- [ ] **Staff tasks and reviewer access reflect implemented scope.** Use safe synthetic accounts and the actual
  guide/permission boundaries.

- [ ] **Release notes, limitations and attribution are ready.** Describe actual changes, tested scope, known issues,
  asset rights and AI/third-party contributions as applicable.

## 6. Pre-Deployment Decision

- [ ] **Owner has reviewed evidence and unresolved blockers.** Record approve/reject/defer, scope/conditions, artifact
  and real decision time.

- [ ] **Deployment entry conditions are satisfied.** Confirm actual operator, target, window, backup/checkpoint and
  stop criteria.

## 7. Deployment Execution

- [ ] **Approved artifact/configuration is deployed by the verified procedure.** Link actual commands/run and
  migration/service outcomes.

- [ ] **Service/worker sequencing and readiness are verified.** Record health, traffic handling, migration completion
  and any interruption.

- [ ] **Failures are contained and reconciled.** If applicable, retain failure/recovery evidence and owner resumption
  decision.

## 8. Post-Deployment Verification

- [ ] **Core smoke and scoped access checks pass.** Verify published read and representative safe synthetic journey
  for the deployed build.

- [ ] **Jobs, reconciliation, logs and monitoring are healthy.** Review pending exceptions, alerts, durable operation
  recovery and sensitive-data handling.

- [ ] **Demo configuration and backup operation remain safe.** Check integration modes, synthetic data, backup access
  and public/staff exposure.

- [ ] **Deployed identity and observed outcomes are recorded.** Link actual artifact, environment, time and
  verification evidence.

## 9. Closeout and Follow-Up

- [ ] **Final release disposition and operations handoff are recorded.** Name actual decision, operator/owner,
  outstanding limitations and support/runbook links.

- [ ] **Residual issues have explicit ownership and review.** Link defects, accepted residual impact and any required
  retest/next action.

- [ ] **Release evidence is retained and linked.** Update actual release record, Test Report and RTM without
  fabricating passed scope.

## 10. Exceptions and Final Decision

Record any actual N/A rationale, failed/blocked criterion, residual-risk decision and required corrective evidence. A
checkbox or risk acceptance cannot waive a mandatory requirement or authorize commercial operation. Record the final
owner decision only for the actual reviewed release.

## 11. Blueprint Completion Checklist

- [ ] Checklist aligns with the implemented pipeline and applicable release gates.
- [ ] Exact evidence locations, operator access and stop/recovery procedure are verified.
- [ ] Reusable checklist review is complete before first issue 1.0.
- [ ] Each later release retains its own actual checks, evidence and owner decision.

## References

| Document | Use during authoring |
| --- | --- |
| [Development Plan](../06-planning/development-plan.md) | Milestones, delivery dependencies and effort |
| [Engineering Standards](../04-architecture/engineering-standards.md) | Engineering workflow, DoR/DoD and quality gates |
| [Test Plan](../07-quality/test-plan.md) | Verification strategy, environments, measurements and release gates |
| [Test Report blueprint](../07-quality/test-report.md) | Future build-specific executed results and limitations |
| [Deployment Guide blueprint](deployment-guide.md) | Future verified deployment procedure |
| [Operations Guide blueprint](operations-guide.md) | Future operational runbooks and recovery procedure |
| [Risk and Decision Register](../06-planning/risk-and-decisions.md) | Open decisions, owner disposition and evidence gates |

Use the [documentation register](../README.md) for preparation status. Link actual code, configuration, issue, run and
release artifacts only when they exist.
