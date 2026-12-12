# SHAAJ — Admin User Guide

> **Document blueprint.** This file defines the structure for future authoring. Completed content, observed evidence and
> document approval are pending. Instructions and record layouts below are not implemented behavior or results.

| Document information | Value |
| --- | --- |
| Document ID | Assign when the first complete issue is prepared |
| Intended first version | 1.0 |
| Status | Blueprint — content and approval pending |
| Owner | Project Owner / Solo Developer |
| Preparation stage | Phase 08–11 — after each staff workflow is implemented and verified |
| Document form | Task-oriented staff user guide |
| Completion basis | Implemented staff interface, accepted role/action scope, synthetic screenshots and verified task walkthroughs |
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
- [1. Getting Started](#1-getting-started)
  - [1.1 Purpose, audience and supported release](#11-purpose-audience-and-supported-release)
  - [1.2 Access, roles and navigation](#12-access-roles-and-navigation)
  - [1.3 Reading status, amounts and confirmations](#13-reading-status-amounts-and-confirmations)
- [2. Task Walkthrough Format](#2-task-walkthrough-format)
- [3. Catalog and Inventory Tasks](#3-catalog-and-inventory-tasks)
  - [3.1 Create and maintain products](#31-create-and-maintain-products)
  - [3.2 Publish, unpublish and archive](#32-publish-unpublish-and-archive)
  - [3.3 Receive stock and review balances](#33-receive-stock-and-review-balances)
  - [3.4 Adjust stock and inspect movements](#34-adjust-stock-and-inspect-movements)
- [4. Orders, Payment and Fulfillment Tasks](#4-orders-payment-and-fulfillment-tasks)
  - [4.1 Find and review orders](#41-find-and-review-orders)
  - [4.2 Verify COD and handle cancellation](#42-verify-cod-and-handle-cancellation)
  - [4.3 Review online payment and financial exceptions](#43-review-online-payment-and-financial-exceptions)
  - [4.4 Pack, book and record handover](#44-pack-book-and-record-handover)
  - [4.5 Track delivery, reattempt and RTO](#45-track-delivery-reattempt-and-rto)
  - [4.6 Reconcile COD collection and settlement](#46-reconcile-cod-collection-and-settlement)
- [5. Returns, Exchanges and Refunds](#5-returns-exchanges-and-refunds)
  - [5.1 Review a return request](#51-review-a-return-request)
  - [5.2 Receive and inspect returned merchandise](#52-receive-and-inspect-returned-merchandise)
  - [5.3 Allocate and fulfill an exchange](#53-allocate-and-fulfill-an-exchange)
  - [5.4 Review and execute a permitted refund](#54-review-and-execute-a-permitted-refund)
- [6. Administration and Governance](#6-administration-and-governance)
  - [6.1 Customer support and permitted customer records](#61-customer-support-and-permitted-customer-records)
  - [6.2 Policies and business settings](#62-policies-and-business-settings)
  - [6.3 Staff lifecycle and role assignment](#63-staff-lifecycle-and-role-assignment)
  - [6.4 Audit and operational queues](#64-audit-and-operational-queues)
  - [6.5 Optional marketing and reporting](#65-optional-marketing-and-reporting)
- [7. Errors, Safe Recovery and Help](#7-errors-safe-recovery-and-help)
  - [7.1 Common messages and safe next action](#71-common-messages-and-safe-next-action)
  - [7.2 Escalation and support information](#72-escalation-and-support-information)
  - [7.3 Glossary and screenshot index](#73-glossary-and-screenshot-index)
- [8. Content Completion Checklist](#8-content-completion-checklist)
- [References](#references)

## 1. Getting Started

### 1.1 Purpose, audience and supported release

State the staff audience, supported application release and simulated operating environment. Explain allowed demo use
and where staff obtain help.

### 1.2 Access, roles and navigation

Describe actual login/MFA/recovery/logout, session expiry, assigned roles, role-specific navigation and access-denied
handling. Link Authorization as the grant authority; do not turn pending candidate roles into allowed actions.

### 1.3 Reading status, amounts and confirmations

Explain user-visible order/payment/shipment/after-sales distinctions, BDT display, business time, validation,
unresolved outcomes and financially significant confirmation dialogs.

## 2. Task Walkthrough Format

| Task section | Content to provide from the implemented workflow |
| --- | --- |
| Goal and eligible user | Staff objective, required actual role/action scope and permitted resource |
| Before starting | Required order/item/payment/stock state, input and verified evidence |
| Steps | Actual navigation and action labels, ordered inputs and confirmation |
| Expected result | Visible result, independent status/amount/stock changes and relevant audit reference |
| Exceptions and recovery | Validation, denied action, stale state, unavailable stock, pending external result and safe next action |
| Illustration | Synthetic screenshot/caption matching the supported release; no private credentials or real customer data |

Use clear staff-facing instructions. Keep implementation internals in Developer/Operations Guides unless they help the
staff member make a meaningful decision.

## 3. Catalog and Inventory Tasks

### 3.1 Create and maintain products

Write verified walkthroughs for: Actual category/collection/variant/SKU, media, price and size-guide editing with
validated fields.

### 3.2 Publish, unpublish and archive

Write verified walkthroughs for: Completeness checks, zero-stock visibility, purchase eligibility and preservation of
historical orders.

### 3.3 Receive stock and review balances

Write verified walkthroughs for: Verified receipt input, SKU quantity/cost, resulting on-hand/reserved/available
balance and duplicate-operation feedback.

### 3.4 Adjust stock and inspect movements

Write verified walkthroughs for: Permitted adjustment reasons/evidence, allocated-stock constraints and scoped
movement/audit access.

## 4. Orders, Payment and Fulfillment Tasks

### 4.1 Find and review orders

Write verified walkthroughs for: Actual filters/search, permitted customer data, snapshots, receipt and independent
state/financial summaries.

### 4.2 Verify COD and handle cancellation

Write verified walkthroughs for: Allowed confirmation, unconfirmed expiry visibility, eligible cancellation and
manager-only packed exception with the required guards.

### 4.3 Review online payment and financial exceptions

Write verified walkthroughs for: Verified/failed/unresolved results, late/excess facts and permitted
reconciliation/escalation; explain safe next action without blind retry.

### 4.4 Pack, book and record handover

Write verified walkthroughs for: Actual preparation, mock/manual booking, unresolved booking response and physical
handover confirmation; booking does not consume stock.

### 4.5 Track delivery, reattempt and RTO

Write verified walkthroughs for: Verified status evidence, stale/duplicate update handling, failed delivery and
authorized return-to-origin receipt/closure.

### 4.6 Reconcile COD collection and settlement

Write verified walkthroughs for: Separate collection and courier settlement entry/review, references, mismatches and
permitted resolution.

## 5. Returns, Exchanges and Refunds

### 5.1 Review a return request

Write verified walkthroughs for: Eligible item/quantity/window, reason, private evidence, permitted approval/rejection
and exception escalation.

### 5.2 Receive and inspect returned merchandise

Write verified walkthroughs for: Actual receipt, inspection outcome/reason, disputed/non-sellable handling and
eligible sellable restocking.

### 5.3 Allocate and fulfill an exchange

Write verified walkthroughs for: Successful inspection, eligible same-product/equal-value replacement, stock failure
alternatives and guarded dispatch.

### 5.4 Review and execute a permitted refund

Write verified walkthroughs for: Original purchase values, verified funds/pending commitments, actual FIN actions,
confirmation and reconciliation of failed/unknown execution.

## 6. Administration and Governance

### 6.1 Customer support and permitted customer records

Document actual role-appropriate walkthroughs for: Scoped search/read, sensitive-field boundaries and any explicitly
enabled support notes.

### 6.2 Policies and business settings

Document actual role-appropriate walkthroughs for: Mandatory policy editing/publication and allowed delivery/settings
changes, with validation and history.

### 6.3 Staff lifecycle and role assignment

Document actual role-appropriate walkthroughs for: Actual account management, deactivation, grant/revoke and
independently authorized privileged approval; no self-escalation.

### 6.4 Audit and operational queues

Document actual role-appropriate walkthroughs for: Permitted filters/fields and trace references; operational work
stays distinct from deferred reporting.

### 6.5 Optional marketing and reporting

Document actual role-appropriate walkthroughs for: Include only implemented and enabled enhancements, with
release/role limits. Keep later capabilities clearly separate from current staff tasks.

## 7. Errors, Safe Recovery and Help

### 7.1 Common messages and safe next action

Catalog actual validation/permission/state errors, saved/unsaved changes and unknown external outcomes. Explain when
to retry, wait, reconcile or contact the responsible operator.

### 7.2 Escalation and support information

Provide actual reporting route, required non-sensitive references and observed behavior to include. Exclude passwords,
session tokens, recovery codes and private media links from reports.

### 7.3 Glossary and screenshot index

Define staff-facing terms, status/amount meanings and indexed synthetic illustrations for the supported release.

## 8. Content Completion Checklist

- [ ] Every included task was checked against the supported interface and role/action grants.
- [ ] Actual labels, screenshots, prerequisites, outcomes and recovery steps agree.
- [ ] Pending grants and unimplemented enhancements are not presented as available.
- [ ] Screenshots and support examples use synthetic, non-sensitive data.
- [ ] Staff-facing walkthroughs and first issue 1.0 are reviewed before approval.

## References

| Document | Use during authoring |
| --- | --- |
| [Authorization](../03-system-analysis/authorization.md) | Current grants, resource/state scope and pending decisions |
| [Business Rules](../01-product/business-rules.md) | Policy, timing, stock and money invariants |
| [UI/UX Specification](../05-design/ui-ux-specification.md) | Intended views and interaction behavior; validate against actual implementation |
| [API Design](../04-architecture/api-design.md) | Reviewed operation contracts and residual decisions |
| [Operations Guide blueprint](../08-operations/operations-guide.md) | Future operational runbooks and recovery procedure |

Use the [documentation register](../README.md) for preparation status. Link actual code, configuration, issue, run and
release artifacts only when they exist.
