# SHAAJ — Security Design Specification

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-SEC-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 05 — System Design |
| Prepared | 12 December 2026 |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes this specification. Open implementation decisions, candidate permissions and verification
obligations retain their stated status. Architecture selections describe intended behavior; they do not certify
implemented or deployed capabilities.

## Table of Contents

- [1. Scope and Security Objectives](#1-scope-and-security-objectives)
  - [1.1 Objectives, assumptions and dependencies](#11-objectives-assumptions-and-dependencies)
  - [1.2 Assets and applicable requirements](#12-assets-and-applicable-requirements)
- [2. Threat Model](#2-threat-model)
  - [2.1 Data flows and trust boundaries](#21-data-flows-and-trust-boundaries)
  - [2.2 Abuse scenarios and control response](#22-abuse-scenarios-and-control-response)
- [3. Identity and Access Design](#3-identity-and-access-design)
  - [3.1 Credentials and recovery](#31-credentials-and-recovery)
  - [3.2 Session audiences and verified guest access](#32-session-audiences-and-verified-guest-access)
  - [3.3 Staff MFA and privileged approval](#33-staff-mfa-and-privileged-approval)
  - [3.4 Authorization enforcement](#34-authorization-enforcement)
- [4. Application and Integration Security](#4-application-and-integration-security)
  - [4.1 Browser and API protections](#41-browser-and-api-protections)
  - [4.2 Uploads and private media](#42-uploads-and-private-media)
  - [4.3 Provider verification and business integrity](#43-provider-verification-and-business-integrity)
- [5. Data and Infrastructure Security](#5-data-and-infrastructure-security)
  - [5.1 Secrets, least privilege and delivery controls](#51-secrets-least-privilege-and-delivery-controls)
  - [5.2 Privacy, logging, audit and retention](#52-privacy-logging-audit-and-retention)
  - [5.3 Backup, recovery and incident response](#53-backup-recovery-and-incident-response)
- [6. Assurance and Residual Risk](#6-assurance-and-residual-risk)
  - [6.1 Security control register](#61-security-control-register)
  - [6.2 Verification and release conditions](#62-verification-and-release-conditions)
  - [6.3 Residual risks, ownership and review triggers](#63-residual-risks-ownership-and-review-triggers)
- [References](#references)

## 1. Scope and Security Objectives

### 1.1 Objectives, assumptions and dependencies

Protect confidential customer data, credentials and financial facts; preserve business integrity under failure,
concurrency and replay; prevent unauthorized actions; keep operations attributable and recoverable. Public
availability applies to approved catalog/content only. Guest cart identity, verified order guest, authenticated
customer, staff, provider and internal worker are distinct trust contexts. Synthetic identities do not make all
records public. The initial release is Bangladesh-only, single warehouse, one PostgreSQL authority, no live payment or
live courier dispatch, no unrestricted shared admin credentials. Authentication is server-side opaque sessions, not
JWT. The initial internal slice is not a public MVP.

Security requirements apply to all released capabilities, including optional features when enabled. Do not disable
mandatory scope to avoid unresolved authorization or security work; gate the relevant feature until its prerequisites
are met. External payment/courier contracts, commercial legal review, external certification and production security
assurance are not established by this document.

Protect confidentiality, business integrity, attributable operations and recoverability across customer, guest, staff,
provider, worker and delivery-control boundaries. Synthetic demo records remain access-controlled; deployed secrets
and credentials require full protection. Trust depends on current account/session, explicit grant, resource scope and
transactional business guards. Security controls apply to optional features when enabled.

This is a design and assurance specification. It does not establish penetration-test results, commercial compliance or
release readiness. Open mechanisms must be resolved before the affected protected operation is enabled.

### 1.2 Assets and applicable requirements

| Asset | Classification / expected protection | Authoritative reference |
| --- | --- | --- |
| Published catalog and approved public assets | Public; exclude draft/archived-only and private metadata; sanitize rich text | BRP, API, SEC-008/013 |
| Customer profile, addresses, guest contact and order details | Confidential; customer ownership or verified single-order access, staff field scope | AUT; NFR-047 |
| Credentials, token hashes, MFA seed/recovery codes | Restricted; hash or encrypt as appropriate; never serialize, cache or log | the relevant security design, the relevant security design, SEC-002/003/012/014 |
| Financial facts, settlement and refund evidence | Financial/restricted; authorized projections, no silent alteration, verified facts | BRP, DBD, DR-006/007/013 |
| Return evidence, inspection photos | Private; authorized attachment and short-lived signed reads | SEC-013, EIR-004 |
| Audit, integration and operational records | Internal/restricted; minimized and scoped, protected against ordinary edit/delete | SEC-014/016, DR-012 |
| Backups and environment credentials | Restricted; encrypted off-host backups, least privilege, separate environments | SEC-012/017/018 |
| Public demo dataset and test fixtures | Synthetic identities and business records only; no live money or shipping | NFR-046, DR-014, EIR-006 |

| ID | Requirement |
| --- | --- |
| NFR-006 | All deployed client-server communication shall use HTTPS. |
| NFR-007 | Passwords shall be stored using an appropriate salted adaptive password-hashing algorithm. |
| NFR-008 | Protected operations shall enforce server-side authentication and authorization. |
| NFR-009 | The system shall validate untrusted input and prevent common injection and browser-based attacks. |
| NFR-010 | Authentication, recovery and guest-order access endpoints shall enforce abuse prevention and rate limits. |
| NFR-011 | Authentication sessions shall support secure expiry and invalidation. |
| NFR-012 | Application secrets shall not be embedded in public source code or exposed to clients. |
| NFR-013 | Payment credentials, passwords and authentication tokens shall not be written to application logs. |
| NFR-014 | External events shall be authenticated or independently verified before affecting business state. |
| NFR-015 | No unresolved known critical or high-severity exploitable security findings shall remain at release. |
| NFR-016 | Privileged staff operations shall require multi-factor authentication in the publicly deployed administration environment. |

## 2. Threat Model

### 2.1 Data flows and trust boundaries

```mermaid
flowchart LR
  subgraph U[Untrusted clients]
    G[Public / guest browser]
    C[Customer browser]
    S[Staff browser]
  end
  subgraph H[Initial single-host private application network]
    P[Nginx public ingress]
    W[Next.js web]
    A[NestJS API and authorization guards]
    J[Internal worker]
    D[(PostgreSQL)]
    P --> W
    P --> A
    W --> A
    A --> D
    J --> D
  end
  G -->|HTTPS| P
  C -->|HTTPS| P
  S -->|HTTPS| P
  A -->|Scoped provider requests| E[Mock / sandbox provider]
  E -->|Designated event ingress| P
  A -->|Authorized object access| O[Object storage]
  J -->|Scoped jobs| E
  J -->|Transactional messages| N[Notification service]
  D -->|Encrypted backup| B[Off-host backup]
```

Logical reconstruction, not verified deployment. Same-origin `/api/v1` browser access through Nginx; web server calls
internal API. API, worker and PostgreSQL are not publicly exposed directly. External objects and backups may be
off-host. Browser cookies, callback payloads, job payloads, uploaded files and request data are not inherently
trusted. TLS configuration for internal/off-host links, actual network policy, trusted proxy addresses, forwarding and
storage endpoint restrictions are deployment decisions. Provider callbacks must use a narrowly designated route and
adapter verification rather than a customer/staff session. CI/deployment is an additional privileged control-plane
boundary, not a business role.

| Boundary | Assets / crossing | Required trust check | Design gap / verification |
| --- | --- | --- | --- |
| Internet → Nginx/API/web | HTTPS requests, cookie, query/body, headers | TLS, trusted proxy configuration, canonical host, CSRF and limits as applicable | TLS/HSTS rollout, forwarding sanitization, request size and timeout bounds |
| Public → guest cart | Guest cart token, cart mutations | Scope token to own cart; no protected order access | Token lifecycle and merge/checkout conversion binding |
| Guest → verified order | Order number, email, single-use credential | Generic initiation response; consume verified token; order-only session | Post-checkout proof and recovery context |
| Customer → protected data | Session, own profile/order/return | Audience, ownership, current session, field projection | SSR and cache isolation, list/download scopes |
| Staff → admin actions | Session, MFA, permissions, approvals | Current explicit grant, business state, independent approval where required | Assurance policy, bootstrap, candidate grants |
| API/worker → database | Credentials, transactions, jobs | Separate least-privilege roles as designed; constraints and transactional guards | Runtime vs migration grants; lock/revocation race |
| Provider → API | IPN, courier event, transaction refs | Adapter-specific authentication/verification, correlate, deduplicate | SPIKE-004; no assumed live credentials |
| Worker → external provider | Job/lease, operation reference | Scoped command, valid durable record, safe retry/reconcile | SPIKE-005; stale lease protection |
| API → storage / browser signed URL | Product media, evidence, settlement files | Validate file, scope resource, private-by-default, short-lived URL | SPIKE-007; object key, content-type, expiry and read scope |
| API/worker → notification service | Recipient and purpose-bound credentials | Minimum necessary data, no credential log, delivery independent of order success | Redirect/link safety, token handling, retry |
| CI → registry/deployment | Build secrets, artifacts, migrations | Controlled release approval, scanning, environment separation | Token scope, branch protection, dependency policy |
| Database → backup / restore | All data and secrets in snapshot | Encrypted off-host, limited access, compatible restore/reconciliation | Key custody, revocation after restore, RPO/RTO rehearsal |

### 2.2 Abuse scenarios and control response

TH-001–024 model abuse of the trust boundaries in Section 2.1. They identify attack preconditions, assets, potential
impact, treatment, controls and residual exposure. Severity is an impact estimate, not an observed vulnerability or a
completed risk-acceptance decision. Project Owner reviews failed controls and unresolved residuals before enabling the
affected capability.

| Threat | Scenario | Potential severity | Controls |
| --- | --- | --- | --- |
| [TH-001](#th-001) | Account/session impersonation | High | SEC-001, SEC-002, SEC-004 |
| [TH-002](#th-002) | Guest order token or identifier misuse | High | SEC-004, SEC-010, SEC-014 |
| [TH-003](#th-003) | Staff MFA assurance bypass or recovery misuse | Critical | SEC-003, SEC-004, SEC-012 |
| [TH-004](#th-004) | Unverified provider event claims successful payment | Critical | SEC-011, SEC-004 |
| [TH-005](#th-005) | Client alters cart price, discount or shipping | Critical | SEC-006, SEC-007, SEC-004 |
| [TH-006](#th-006) | Concurrent order/stock mutations violate allocation | Critical | SEC-004, SEC-006, SEC-016 |
| [TH-007](#th-007) | Repeated or concurrent refund exceeds balance | Critical | SEC-004, SEC-011, SEC-016 |
| [TH-008](#th-008) | Replayed or reordered provider/worker event alters state | High | SEC-011, SEC-004, SEC-016 |
| [TH-009](#th-009) | Malicious upload or stored content changes browser behavior | High | SEC-007, SEC-008, SEC-009, SEC-013 |
| [TH-010](#th-010) | Untrusted fields modify permissions or protected settings | Critical | SEC-004, SEC-007, SEC-016 |
| [TH-011](#th-011) | Staff denies financial or inventory action | High | SEC-016, SEC-014 |
| [TH-012](#th-012) | Provider result or job effect cannot be reconciled | High | SEC-011, SEC-016 |
| [TH-013](#th-013) | Audit history removed or rewritten by ordinary API | High | SEC-016, SEC-017 |
| [TH-014](#th-014) | Cross-customer object or nested resource exposure | Critical | SEC-004, SEC-007 |
| [TH-015](#th-015) | Private evidence or settlement URL leaked | High | SEC-013, SEC-004, SEC-014 |
| [TH-016](#th-016) | Credential or personal data appears in logs/errors/jobs | High | SEC-014, SEC-012 |
| [TH-017](#th-017) | Shared cache or search index exposes private content | High | SEC-004, SEC-008, SEC-009 |
| [TH-018](#th-018) | Backup or secret copied to public repository/client | Critical | SEC-012, SEC-015, SEC-017 |
| [TH-019](#th-019) | Repeated login/recovery/guest checks exhaust resources | High | SEC-010, SEC-002 |
| [TH-020](#th-020) | Checkout, search or media request exhausts compute/storage | High | SEC-007, SEC-010, SEC-013 |
| [TH-021](#th-021) | Unresolved provider or job backlog ties up inventory | High | SEC-011, SEC-010, SEC-016 |
| [TH-022](#th-022) | Customer or guest session reaches staff operation | Critical | SEC-004, SEC-003 |
| [TH-023](#th-023) | Staff self-assigns privileged role or bypasses approval | Critical | SEC-003, SEC-004, SEC-016 |
| [TH-024](#th-024) | Stale permission after revocation or worker uses unrestricted staff authority | Critical | SEC-004, SEC-016, SEC-017 |

#### TH-001

**Scenario:** Account/session impersonation.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Spoofing; Identity/session |
| Asset | Account/session credentials and protected account data |
| Attack precondition | A session token is stolen, fixed or reused after invalidation |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Opaque hashed tokens, rotate and revoke, secure cookie, account checks |
| Controls | SEC-001, SEC-002, SEC-004 |
| Verification references | NFR-007/011; SPIKE-006 |
| Residual exposure | Token theft before revocation still requires bounded lifetime and monitoring. Evidence is pending until the applicable tests pass. |

#### TH-002

**Scenario:** Guest order token or identifier misuse.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Spoofing; Guest verification |
| Asset | Guest order details and eligible actions |
| Attack precondition | A caller guesses an order identifier or acquires proof for another order |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Generic response, single-use credential, order-only session and access proof |
| Controls | SEC-004, SEC-010, SEC-014 |
| Verification references | FR-041; AC-019; A08-21 |
| Residual exposure | Immediate post-checkout proof and anti-enumeration limits remain open. Evidence is pending until the applicable tests pass. |

#### TH-003

**Scenario:** Staff MFA assurance bypass or recovery misuse.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Spoofing; Staff identity |
| Asset | Staff assurance and privileged operations |
| Attack precondition | An attacker reaches an incomplete MFA challenge, recovery or reset path |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Challenge-only context until MFA; encrypted TOTP seed, hashed one-use codes, scoped recovery |
| Controls | SEC-003, SEC-004, SEC-012 |
| Verification references | NFR-016; SPIKE-006 |
| Residual exposure | Recovery/reset authority and TOTP replay behavior need negative tests. Evidence is pending until the applicable tests pass. |

#### TH-004

**Scenario:** Unverified provider event claims successful payment.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Spoofing; Integration ingress |
| Asset | Payment facts and fulfillment eligibility |
| Attack precondition | An attacker submits an event or redirect claiming provider success |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Verify provider outcome, order, merchant ref, amount/currency; no redirect authority |
| Controls | SEC-011, SEC-004 |
| Verification references | FR-034; CR-001; SPIKE-004 |
| Residual exposure | Provider verification/ACK capabilities remain unverified until sandbox evidence. Evidence is pending until the applicable tests pass. |

#### TH-005

**Scenario:** Client alters cart price, discount or shipping.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Tampering; Checkout |
| Asset | Authoritative purchase prices and totals |
| Attack precondition | A browser submits altered price, discount, shipping or total fields |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Authoritative recomputation and reconfirmation; exact monetary validation |
| Controls | SEC-006, SEC-007, SEC-004 |
| Verification references | FR-026–030; CR-005 |
| Residual exposure | Money bounds and quote-version binding need finalized contract tests. Evidence is pending until the applicable tests pass. |

#### TH-006

**Scenario:** Concurrent order/stock mutations violate allocation.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Tampering; API/DB |
| Asset | Available stock, reservations and order integrity |
| Attack precondition | Multiple valid commands contend for the same SKU/allocation |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Atomic stock update, lock and transactional rollback, idempotency |
| Controls | SEC-004, SEC-006, SEC-016 |
| Verification references | FR-028/077; INV-001–008; SPIKE-002/003 |
| Residual exposure | Global lock ordering and actual concurrency evidence remain pending. Evidence is pending until the applicable tests pass. |

#### TH-007

**Scenario:** Repeated or concurrent refund exceeds balance.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Tampering; Finance |
| Asset | Verified funds and committed refundable balance |
| Attack precondition | Multiple approvals or retries contend for the same collection scope |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Lock refundable scope, include committed obligations, verified retry handling |
| Controls | SEC-004, SEC-011, SEC-016 |
| Verification references | FR-039; INV-019; CR-005 |
| Residual exposure | Unit residual and obligation/execution linkage require financial tests. Evidence is pending until the applicable tests pass. |

#### TH-008

**Scenario:** Replayed or reordered provider/worker event alters state.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Tampering; Integration / worker |
| Asset | Provider facts, lifecycle state and external effects |
| Attack precondition | A provider event or worker delivery repeats, reorders or resumes after failure |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Dedup, valid transition, preserve verified facts, reconcile unknowns; no blind retry |
| Controls | SEC-011, SEC-004, SEC-016 |
| Verification references | NFR-018–020; SPIKE-004/005 |
| Residual exposure | At-least-once processing retains uncertainty until reconciled. Evidence is pending until the applicable tests pass. |

#### TH-009

**Scenario:** Malicious upload or stored content changes browser behavior.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Tampering; Media / rendering |
| Asset | Browser execution context and media integrity |
| Attack precondition | An attacker supplies a crafted image, rich text or unsafe URL |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Private temp validation, decoded images, safe rendering/CSP |
| Controls | SEC-007, SEC-008, SEC-009, SEC-013 |
| Verification references | NFR-009; EIR-004; SPIKE-007 |
| Residual exposure | Decoded-resource bounds and allowed rich text remain implementation decisions. Evidence is pending until the applicable tests pass. |

#### TH-010

**Scenario:** Untrusted fields modify permissions or protected settings.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Tampering; DTO / admin |
| Asset | Permissions and protected business/security settings |
| Attack precondition | A caller submits fields or setting keys beyond the permitted action |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Explicit allowed fields, permission and key scopes; no mass assignment |
| Controls | SEC-004, SEC-007, SEC-016 |
| Verification references | FR-084/085/089; API-A34 |
| Residual exposure | Field/key projections and action decomposition require explicit validation. Evidence is pending until the applicable tests pass. |

#### TH-011

**Scenario:** Staff denies financial or inventory action.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Repudiation; Audit |
| Asset | Attributable financial and inventory history |
| Attack precondition | An authorized actor performs a sensitive operation and later disputes it |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Actor/operation attribution, append-only business history, reason and reference |
| Controls | SEC-016, SEC-014 |
| Verification references | FR-088; AC-029; DR-012 |
| Residual exposure | Application audit is attributable but not cryptographically tamper-proof. Evidence is pending until the applicable tests pass. |

#### TH-012

**Scenario:** Provider result or job effect cannot be reconciled.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Repudiation; Integration / jobs |
| Asset | Accountable provider and job operation references |
| Attack precondition | External work succeeds or fails while the response or local completion is lost |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Durable reference, verified outcome, recoverable operation history |
| Controls | SEC-011, SEC-016 |
| Verification references | NFR-019/020; SPIKE-005 |
| Residual exposure | A stable reference does not establish a provider result without verification. Evidence is pending until the applicable tests pass. |

#### TH-013

**Scenario:** Audit history removed or rewritten by ordinary API.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Repudiation; Audit / DB |
| Asset | Audit history and immutable business facts |
| Attack precondition | An ordinary application identity attempts audit modification or destructive deletion |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Restrict edit/delete; preserve immutable transaction facts and adjustments |
| Controls | SEC-016, SEC-017 |
| Verification references | DR-013; design verification audit verification |
| Residual exposure | Privileged database access needs operational controls beyond ordinary API denial. Evidence is pending until the applicable tests pass. |

#### TH-014

**Scenario:** Cross-customer object or nested resource exposure.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Information disclosure; Customer / staff API |
| Asset | Customer identity, order and nested protected data |
| Attack precondition | An authenticated caller substitutes another resource or nested identifier |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Ownership and resource-level checks on every read/write; field scope |
| Controls | SEC-004, SEC-007 |
| Verification references | AC-018; AUTH-002 |
| Residual exposure | Every list, nested read and attachment projection needs scope evidence. Evidence is pending until the applicable tests pass. |

#### TH-015

**Scenario:** Private evidence or settlement URL leaked.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Information disclosure; Storage |
| Asset | Private return/settlement evidence |
| Attack precondition | A signed link or private object reference is disclosed or issued without scope checks |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Scoped issuance, private bucket and 5-minute signed read; no logs/shared cache |
| Controls | SEC-013, SEC-004, SEC-014 |
| Verification references | EIR-004; API-A27 |
| Residual exposure | An already issued signed URL can remain usable until its five-minute expiry. Evidence is pending until the applicable tests pass. |

#### TH-016

**Scenario:** Credential or personal data appears in logs/errors/jobs.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Information disclosure; Logs / async |
| Asset | Secrets, personal data and operational evidence |
| Attack precondition | Success/error paths serialize secrets or personal payloads to logs/jobs |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Redaction and minimized payloads; safe responses and restricted access |
| Controls | SEC-014, SEC-012 |
| Verification references | NFR-013/047; design verification |
| Residual exposure | Redaction must be tested across all success and failure paths. Evidence is pending until the applicable tests pass. |

#### TH-017

**Scenario:** Shared cache or search index exposes private content.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Information disclosure; Web / API / search |
| Asset | Private account data and unpublished catalog content |
| Attack precondition | SSR, cache or index content is reused across principals or publication changes |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | No shared private cache, published-only projection, private no-index not auth |
| Controls | SEC-004, SEC-008, SEC-009 |
| Verification references | NFR-047/050; design verification |
| Residual exposure | Publication invalidation and caller-specific SSR propagation require testing. Evidence is pending until the applicable tests pass. |

#### TH-018

**Scenario:** Backup or secret copied to public repository/client.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Information disclosure; CI / deployment |
| Asset | Backup data, deployment credentials and keys |
| Attack precondition | Repository, client artifact, CI output or backup access exposes restricted material |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Encrypted off-host backups, least privilege, secret scanning and rotation |
| Controls | SEC-012, SEC-015, SEC-017 |
| Verification references | NFR-012; SPIKE-008 |
| Residual exposure | Backup key custody, scoped access and rotation remain operational decisions. Evidence is pending until the applicable tests pass. |

#### TH-019

**Scenario:** Repeated login/recovery/guest checks exhaust resources.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Denial of service; Public identity |
| Asset | Identity availability and verification endpoints |
| Attack precondition | A public caller repeatedly submits credential or recovery requests |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Rate limits, bounded hash workload, generic responses and monitoring |
| Controls | SEC-010, SEC-002 |
| Verification references | NFR-010; SPIKE-006 |
| Residual exposure | Rate thresholds, trusted-IP keys and hashing resource budgets remain open. Evidence is pending until the applicable tests pass. |

#### TH-020

**Scenario:** Checkout, search or media request exhausts compute/storage.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Denial of service; Public API / storage |
| Asset | API, database, compute and object-storage capacity |
| Attack precondition | A caller sends large or repeated queries, checkout or upload requests |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Bound input, pagination, decoded image size, timeouts and quotas |
| Controls | SEC-007, SEC-010, SEC-013 |
| Verification references | NFR-009/010; EIR-004 |
| Residual exposure | Body/page/decode limits and timeout budgets require measurement. Evidence is pending until the applicable tests pass. |

#### TH-021

**Scenario:** Unresolved provider or job backlog ties up inventory.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Denial of service; Worker / inventory |
| Asset | Inventory allocation and background work availability |
| Attack precondition | Provider uncertainty, repeated failure or worker interruption accumulates unresolved work |
| Impact | High potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Reconcile every approved interval, escalate unknowns without unsafe release; monitor backlog |
| Controls | SEC-011, SEC-010, SEC-016 |
| Verification references | CR-001; NFR-020; SPIKE-005 |
| Residual exposure | Reconciliation cannot safely release stock solely to reduce backlog. Evidence is pending until the applicable tests pass. |

#### TH-022

**Scenario:** Customer or guest session reaches staff operation.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Elevation of privilege; API audience |
| Asset | Privileged staff action boundary |
| Attack precondition | A customer or guest presents valid proof to a staff endpoint |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Separate audience and current permission; server-side authz |
| Controls | SEC-004, SEC-003 |
| Verification references | FR-085; AUTH-001/007/010 |
| Residual exposure | Audience isolation, MFA and guard tests are required for every protected surface. Evidence is pending until the applicable tests pass. |

#### TH-023

**Scenario:** Staff self-assigns privileged role or bypasses approval.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Elevation of privilege; Staff administration |
| Asset | Role assignments and independent approval evidence |
| Attack precondition | A requester assigns a privileged role or reuses approval for another target |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Independent owner-authorized approval; bind target/action; no self escalation; deny unapproved grants |
| Controls | SEC-003, SEC-004, SEC-016 |
| Verification references | CR-007; SA-TC-015; A08-15/16 |
| Residual exposure | Independent approver identity and bound approval lifecycle remain unresolved. Evidence is pending until the applicable tests pass. |

#### TH-024

**Scenario:** Stale permission after revocation or worker uses unrestricted staff authority.

| Threat field | Design assessment |
| --- | --- |
| Category and boundary | Elevation of privilege; API / worker |
| Asset | Current grants, sensitive operations and worker authority |
| Attack precondition | A session retains revoked authority or a worker invokes a broad staff command |
| Impact | Critical potential impact on the listed asset; no observed vulnerability asserted |
| Treatment | Current permission recheck, constrained system command origin, guarded commit |
| Controls | SEC-004, SEC-016, SEC-017 |
| Verification references | AUTH-004/005; AC-034; SA-TC-018 |
| Residual exposure | In-flight revocation ordering and constrained worker-command execution remain open. Evidence is pending until the applicable tests pass. |

## 3. Identity and Access Design

### 3.1 Credentials and recovery

**Baseline:** Argon2id salted password hashes, server-side opaque sessions, purpose-bound email verification and
recovery credentials. No plaintext passwords, reversible password storage, raw session token at rest or tokens in
logs. Parameter benchmarking, digest selection and rehash policy are unresolved (SD-A02/06). Use approved
authentication requirements FR-001–008 and FR-082, NFR-007/010/011. Exact DTOs and error codes remain API-owned.

| Flow | Required behavior | Proposed implementation guard / failure |
| --- | --- | --- |
| Registration and verification | Validate allowed fields; create eligible customer; issue single-use email verification credential, 24h lifetime | Bind credential to user and purpose, persist hash, consume atomically with verification; invalid/replayed credential grants no access |
| Login | Verify password and current account status; complete applicable staff MFA; issue random opaque token | Bound credential work and attempts; generic failure; never issue privileged session from incomplete challenge |
| Password recovery | 15-minute single-use credential | Generic initiation response; send only to recorded destination; hash and purpose bind; consume atomically with credential update, invalidate applicable sessions; do not expose link/token in logs |
| Password change | Authorized own-account operation | Apply current identity/credential checks per approved requirements; rotate or invalidate applicable sessions; exact confirmation mechanism stays open |
| Logout / deactivation | Invalidate session or protected access | Server-side revoke, clear cookie; subsequent protected operations denied even if browser retains stale cookie |

The token issuance, consumption and recovery lifecycle below is proposed logical elaboration, not an approved storage
enum. Failure must not grant authority or consume a valid token inconsistently with its intended operation.

```mermaid
flowchart TD
 A[Registration or recovery request] --> B[Validate purpose and eligible account]
 B --> C[Generic outward response]
 B --> D[Issue scoped credential to recorded email]
 D --> E[Present credential]
 E --> F{Valid purpose, unexpired, unused?}
 F -->|No| G[Reject without private disclosure]
 F -->|Yes| H[Atomic consume and intended account update]
 H --> I[Verification or recovery completed]
 H --> J[Applicable session invalidation after credential change]
```

Exact email link origin, token hashing parameters, resend rules, credential cleanup and concurrent use behavior
require SPIKE-006 and API/DBD alignment. Support password managers and paste from Phase 06; security must not depend
on disabling assistive input. No social-login platform or new authentication provider is selected.

### 3.2 Session audiences and verified guest access

#### Session settings

| Configuration | Value |
| --- | --- |
| Customer idle timeout | 7 days |
| Customer absolute lifetime | 30 days |
| Staff idle timeout | 30 minutes |
| Staff absolute lifetime | 12 hours |
| Password recovery token | 15 minutes, single-use |
| Email verification token | 24 hours, single-use |
| Guest order verification token | 15 minutes, single-use |
| Verified guest order session | 30-minute idle timeout, 2-hour absolute lifetime |
| Cookie transport | Secure, HttpOnly, host-only |
| Cookie SameSite | Lax, with independent CSRF validation |
| Password hashing | Argon2id with benchmarked parameters |

Store only token hash and metadata in PostgreSQL. Idle and absolute deadlines are independent; activity must not
extend absolute lifetime. Separate staff and customer audience; guest order session has its own narrow scope. Rotate
after authentication or privilege change; invalidate or revalidate after reset, deactivation and applicable permission
revocation. A valid cookie alone is not sufficient authorization. Cookie names, paths, tracking fields, rotation
atomicity and local secure transport behavior remain open (SD-A03/04/11). No insecure deployed fallback.

#### Guest verification and post-checkout scope

Guest cart is not an order-access credential. Immediate access after successful guest checkout requires a verified
binding to that newly created order; its exact proof mechanism is unresolved. Later verification follows the process
below. Never return order details in response to guessed identifiers or order/email pairs; use a generic response for
initiation. Only the matching recorded email receives a single-use credential. Validate and consume it before granting
a time-limited order-specific session. Guard tracking, payment, cancellation and eligible after-sales separately. No
access to other orders, customer accounts or staff operations.

```mermaid
flowchart TD
 G[Guest requests order access] --> E[Submit order number and email]
 E --> R[Generic response]
 E --> M{Matching eligible order and allowed request?}
 M -->|Yes| T[Send single-use verification credential]
 M -->|No| N[No private disclosure]
 T --> V{Credential valid and unused?}
 V -->|No| N
 V -->|Yes| S[Consume and establish order-scoped session]
 S --> P{Current scope and business guard pass?}
 P -->|Yes| A[Permit eligible action]
 P -->|No| N
```

Proof binding, guest cart merge conversion, session persistence and anti-enumeration limits require explicit design
before enabling affected endpoints. AC-019 and the negative scenarios in the relevant security design are verification
anchors.

### 3.3 Staff MFA and privileged approval

**Baseline:** TOTP for applicable privileged staff operations in deployed administration, encrypted secret, hashed
one-use recovery codes, separate owner-authorized approval for privileged role assignment and prohibition of
unrestricted self-escalation. No unrestricted shared super-admin account in public demo. Exact privileged-role
classification, assurance freshness, enrollment/reset authority, recovery handling and safe initial bootstrap are
open. Do not treat account creation, successful password login or TOTP setup as granting business permissions.

#### MFA lifecycle — proposed implementation design

- Enrollment: authenticate an eligible staff subject and apply approved enrollment authority; create encrypted seed;
  confirm proof of possession before marking verified. Issue recovery codes securely once and store hashes only. Exact
  enrollment challenge and key custody pending.
- Challenge: validate credentials, restrict pre-MFA context to challenge operations, verify enrolled factor and
  current account status before issuing or rotating staff session. Do not grant staff operations on challenge-only
  state.
- Recovery: validate appropriate recovery authority and consume one-use recovery proof atomically. Reset/re-enrollment
  and session invalidation rules require explicit resolution; no alternate path bypassing MFA. Avoid logging seed,
  code or recovery token. Replay tests required.
- Deactivation/revocation: deny subsequent protected operations; revalidate active session and permission. Define race
  ordering with protected commits (SD-A11).

```mermaid
flowchart TD
 A[Staff login] --> B{Credentials and account valid?}
 B -->|No| X[Deny]
 B -->|Yes| C{Applicable MFA satisfied?}
 C -->|No| D[Restricted challenge context]
 D --> E{Valid permitted factor proof?}
 E -->|No| X
 E -->|Yes| F[Issue or rotate staff audience session]
 C -->|Yes| F
 F --> H[Evaluate current permission and resource guards]
```

#### Privileged role assignment

The following is a proposed approval protocol, not an expansion of AUTH. Requester and approver differ; approver must
have explicit owner-authorized authority. Bind approval to the intended requester, target, action and grant; recheck
scope, current roles, approval status and applicable MFA at execution. Approval must not be replayable or transferable
to another target. Audit request, decision and execution. Exact expiry, consumption, approver identity, restricted
role set and bootstrap are unresolved; deny until authorized. Do not invent a new universal dual-approval requirement
for refunds.

```mermaid
flowchart TD
 R[Authorized request] --> B[Bind proposed role operation]
 B --> A{Independent owner-authorized approval?}
 A -->|No or unresolved| D[Deny or leave pending]
 A -->|Yes| V{Current permission, MFA and exact binding valid?}
 V -->|No| D
 V -->|Yes| E[Apply authorized grant and record audit]
 E --> I[Revalidate affected session access]
```

### 3.4 Authorization enforcement

AUT is the authoritative grant matrix. All 19 pending action decisions remain unapproved; permission decompositions do
not widen authority. A permitted actor still needs resource ownership/scope, current identity and business
eligibility. System Administrator does not inherently receive financial authority. List, search, export, nested ID,
attachment and setting-key access need the same resource/field checks as direct reads. UI hiding is not enforcement.

#### AUTH rules

| ID | Rule |
| --- | --- |
| AUTH-001 | Staff permissions shall be denied by default. |
| AUTH-002 | Customers shall access only their own protected resources. |
| AUTH-003 | Guest credentials shall be limited to the authorized order. |
| AUTH-004 | Deactivated accounts shall lose protected access. |
| AUTH-005 | Role revocation shall affect subsequent protected operations. |
| AUTH-006 | Administrative role management shall not permit unrestricted self-escalation. |
| AUTH-007 | Privileged staff shall satisfy applicable MFA requirements. |
| AUTH-008 | Staff shall not bypass business invariants through administrative privileges. |
| AUTH-009 | Sensitive role changes and financial operations shall be auditable. |
| AUTH-010 | System Administration shall not automatically grant business or finance permissions. |

#### Seven specified enforcement layers

| Layer | Check | Failure behavior |
| --- | --- | --- |
| Authentication | Valid identity/session | Reject unauthenticated protected operation |
| Account status | Active user | Deny deactivated account |
| Staff MFA | Required authentication assurance | Deny insufficient assurance |
| Permission | Specific allowed action | Deny missing or candidate grant |
| Resource policy | Ownership and permitted data scope | Deny or safely omit unauthorized data |
| Business policy | Current state and eligibility | Reject invalid operation |
| Persistence | Transactional consistency and database constraints | Roll back invalid committed mutation |

```mermaid
sequenceDiagram
 participant C as Caller
 participant A as API guards
 participant P as Resource and business policies
 participant D as Transactional persistence
 C->>A: Protected request
 A->>A: Validate identity, audience, account, MFA, grant
 alt Context or permission denied
 A-->>C: Safe denial
 else Context permitted
 A->>P: Resolve resource and current eligibility
 alt Scope or business guard fails
 P-->>C: Safe denial or conflict
 else Eligible
 P->>D: Execute scoped command with persistence guards
 D-->>C: Authorized result or rollback
 end
 end
```

Proposed transactional recheck for critical mutations: resolve permission revocation versus commit ordering, using
approved current-role and state rules without inventing lock order. Actual guard ordering, query projection, error
visibility and audit failure behavior must be validated with AUT/API/DBD. No provider or worker is authorized through
a fabricated staff account. AUTH-005 requires subsequent unauthorized requests denied; exact in-flight race semantics
remain open. See SD-A11/14/15/22/28.

## 4. Application and Integration Security

### 4.1 Browser and API protections

| Surface | Effective control | Proposed detail / open gate |
| --- | --- | --- |
| HTTPS and cookies | SEC-001: HTTPS, HSTS, secure cookie configuration | Nginx canonical host, proxy trust, HSTS rollout, certificate lifecycle and internal transport configuration open |
| Cookie-authenticated mutations | SEC-005: independent CSRF validation | Validate applicable origin and token before mutation; SameSite=Lax alone insufficient. Exact issuance/rotation, origins and token form open |
| Provider ingress | SEC-011: independent trusted event verification | Narrow designated adapter route, not blanket CSRF exemption; no browser redirect authority |
| DTOs | SEC-007: explicit allowed fields, validation | Validate nested types, lengths, identifiers, integer/money bounds and permitted settings keys; no mass assignment; exact DTO rejection contract API-owned |
| Persistence | SEC-006: parameterized database queries | Parameterize values, allowlist dynamic sort/filter identifiers; review raw SQL and bound queries |
| Rendering | SEC-008/009: escape output, safe rich text, CSP and headers | Propose approved allowed markup/URL subset, frame/content type/referrer controls; select header directives after sandbox/media compatibility |
| Abuse | SEC-010: rate limiting and abuse detection | Auth/recovery/guest order endpoints plus applicable checkout/upload quotas, timeouts and bounds. No numeric thresholds invented; trusted IP and distributed store open |
| Private caching/indexing | NFR-047/050 | Authorize SSR and every API read; no shared private cache; published-only sitemap; robots rules not access control |
| Errors and health | Safe errors and authorized diagnostics | No stack traces, credential details or sensitive identifiers to unauthorized users; exact status/envelope API-owned |

Mandatory policy publication FR-094 is independent from deferred CMS. Sanitize its public content and restrict changes
using approved permissions only. Review admin and public rendering alike. Checkout price, stock and financial
decisions are server-authoritative; do not serve stale private or checkout-critical values from shared caches.
Validate request size, pagination, external timeouts and decoded upload budgets. Negative tests before enabling
relevant protected writes; SD-A05/16–19/25/35 remain open.

### 4.2 Uploads and private media

#### upload settings

| Attribute | Decision |
| --- | --- |
| Supported product formats | JPEG, PNG, WebP |
| Maximum image size | 10 MB |
| Return evidence size | 5 MB per image |
| Object naming | Generated immutable object keys |
| File validation | File signature, decoded image, size and MIME |
| Image processing | Sharp |
| Image variants | Thumbnail, listing and product detail |
| Metadata | PostgreSQL |
| Private signed URL lifetime | 5 minutes |
| Unattached uploads | Periodic cleanup |

Product imagery, banners and brand assets may be public only after validation and approved publication. Return
evidence, inspection photos and settlement documents remain private. Use private temporary storage, generated
immutable keys, validate actual file signature, decoded image, size and MIME; process images with Sharp and publish
approved derivatives only. No uploaded SVG or arbitrary executable file formats in initial release. Metadata resides
in PostgreSQL. No binary image storage in application tables. Private access requires authorization to the specific
attached resource before a five-minute signed URL can be issued; do not log signed URLs. Expiry does not guarantee
instant revocation of previously issued URLs.

```mermaid
flowchart TD
 U[Authorized upload context] --> T[Private temporary object]
 T --> V{Validate size, type, decode and attachment scope}
 V -->|Invalid| Q[Reject and schedule eligible cleanup]
 V -->|Valid| K{Public approved publication?}
 K -->|Yes| P[Process and publish approved public variants]
 K -->|No| S[Private validated object]
 S --> A{Authorized resource read?}
 A -->|Yes| L[Short-lived signed URL]
 A -->|No| D[Deny]
```

Decoded-pixel bounds, metadata stripping, document format and count limits, storage CORS/policy, signed upload
completion binding, orphan cleanup and revocation exposure need SPIKE-007 validation. No arbitrary document format
permission inferred. Private evidence attachment and settlement reads with unapproved candidate grants stay denied.
Preserve retention hold for unresolved cases (the relevant security design).

### 4.3 Provider verification and business integrity

External events and internal job payloads are untrusted until verified. The selected mock payment adapter supports
local/CI testing; sandbox and mock/manual courier capabilities need validation. Adapter authentication or independent
server-side verification must correlate the provider and merchant reference, order, amount and currency before
affecting business state. Preserve distinct genuine transactions; deduplicate repeated events. No success inferred
from redirect, timeout or an unverified payload. Exact callback semantics, response acknowledgement and provider
capability must be demonstrated in SPIKE-004. Manual evidence requires approved staff authority, not a bypass.

```mermaid
flowchart TD
 E[Provider event or reconciliation result] --> V{Trusted adapter verification and correlation?}
 V -->|No or unknown| Q[Reject or reconcile without false success]
 V -->|Yes| D{Already processed same event?}
 D -->|Yes| R[No repeated effect]
 D -->|No| G[Check eligible state and invariants]
 G --> T[Commit verified facts and eligible effects]
 T --> J[Durable job or exception record]
 J --> W[Scoped worker command with lease and safe recovery]
 W -->|External reconciliation result, if applicable| V
```

#### Security consequences of the eight approved amendments

| Amendment | Required guard | Failure / exception handling |
| --- | --- | --- |
| CR-001 | 15-minute payment initiation window, 5-minute reconciliation, escalate after 60 minutes unresolved; no unsafe stock release or retry | Unknown is not failed; preserve late/excess verified funds; eligible recovery or refund; never reopen terminal cancelled order |
| CR-002 | COD confirmation expires after 24 elapsed hours only while unconfirmed | Release eligible unconfirmed allocation; retain confirmed order allocation |
| CR-003 | Manager-only packed cancellation; no handover, booking resolved and payment safe | Deny normal customer packed cancellation; preserve stock until safe |
| CR-004 | Eligible same-product equal-value exchange; successful inspection and replacement reservation | No premature allocation/dispatch; alternate or refund resolution if unavailable |
| CR-005 | Exact BDT arithmetic, original allocation, committed refund cap, transactional consistency | No over-refund or duplicate financial effect; unresolved obligation retained |
| CR-006 | Idempotent guest cart merge; current prices and eligibility | Preserve carts on failure; no duplicate addition or inventory reservation |
| CR-007 | Deny-by-default resource/action and MFA guards, independent privileged approval | Deny candidate grants and self-escalation; audit sensitive actions |
| CR-008 | Distinct recognition, collection and settlement evidence; immutable facts and adjustments | Do not treat delivery as settlement; preserve historical facts and later adjustment records |

#### External interface security coverage

| Interface | Security acceptance condition |
| --- | --- |
| EIR-001 | Verified payment and refund results, accountable references and safe retry; sandbox capability evidence pending |
| EIR-002 | Authorized shipment and settlement evidence, deduplicated events, no live dispatch |
| EIR-003 | Purpose-bound transactional messages, minimum data, no secret logging; recoverable delivery failure |
| EIR-004 | Authorized media/evidence attachment and retrieval, validated uploads and private storage |
| EIR-005 | Timeouts and errors retain recoverable operation identity and prevent duplicate effects |
| EIR-006 | Distinct mock/sandbox/live configuration; unsafe live activity prohibited in demo |

Workers execute scoped durable commands, not generic privileged staff operations. Validate job identity, expected
resource/state, operation key and current lease; safe recovery and fencing strategy remain unresolved. Keep a durable
reference and reconcile uncertain external results before repetition; no blind retry. Notification failure cannot
invalidate a committed purchase; use purpose-bound minimal messages without logging credentials. SDD/WFS/DBD/API own
transaction boundaries, state model and wire contracts. SPIKE-002/003/004/005 validate concurrency, rollback, provider
behavior and worker recovery.

## 5. Data and Infrastructure Security

### 5.1 Secrets, least privilege and delivery controls

Approved single-host baseline: Nginx ingress, Next.js web, NestJS API/worker, private PostgreSQL, off-host object
storage and encrypted backups, Docker Compose. No directly public database or worker ports. Single-host failure is a
known risk, not HA. Use distinct local/CI/staging/demo credentials and validate environment at startup. Commit
`.env.example` placeholders only; no real secrets in source, browser bundles, build logs or public fixtures.
Configuration includes DATABASE_URL, SESSION_SECRET, MFA_ENCRYPTION_KEY, SMTP/object storage credentials and
SSLCOMMERZ credentials; no selected secrets manager. Defaults PAYMENT_PROVIDER=mock, COURIER_PROVIDER=mock,
LIVE_TRANSACTIONS_ENABLED=false. Reject unsafe demo configuration. Use isolated reviewer environment or limited
account, no shared unrestricted administrator.

```mermaid
flowchart LR
 C[Developer / GitHub Actions] --> S[Static checks and tests]
 S --> V[Dependency, secret and container scans]
 V --> B[Versioned build artifact]
 B --> T[Staging controlled migration and smoke tests]
 T --> G{Release and backup evidence accepted?}
 G -->|No| X[Block deployment]
 G -->|Yes| D[Demo deployment and health verification]
 D --> P[Nginx ingress]
 P --> A[Private application services]
 A --> DB[(Private PostgreSQL)]
```

Proposed least-privilege access: distinct runtime, worker, migration and backup SQL permissions; exact grants require
DBD/operations design and tests. SQL roles are not staff roles. Controlled migration step, not every replica startup;
prefer compatible expand/contract; rollback is not automatic database reversal. Select scanners and triage procedures
before release; unresolved known exploitable high/critical findings block release. Secret rotation, custody, CI token
scope, registry policy and credential compromise handling remain open. No claim of scan or deployment success.

### 5.2 Privacy, logging, audit and retention

Store hashed session/recovery credentials, encrypted MFA secret and appropriate protected financial references. Never
log passwords, session tokens, recovery credentials, payment PIN, raw personal addresses or unnecessary provider
bodies. Apply redaction at logger, errors, traces, audit projections and job payloads; preserve correlation
identifiers. Proposed allowlist and sentinel tests required. Audit application history is append-only at ordinary
application level, not cryptographic tamper-proof storage. Critical operation records identify accountable
actor/system, action, resource, timestamp and applicable reason; financial corrections preserve original facts and
adjustments. No ordinary update/delete path. Restrict audit search/export to approved scope.

#### Retention baseline (BRP owns policy)

| Data category | Retention |
| --- | --- |
| Expired guest carts | 30 days after inactivity |
| Expired account-recovery credentials | Invalidated at expiry; remove unnecessary secret data |
| Operational application logs | 30 days |
| Security and business audit records | 180 days minimum in the demo |
| Return evidence files | 90 days after case closure, unless required for unresolved issues |
| Historical orders and financial records | Retained for demonstration lifecycle |
| Backup snapshots | Rolling 7 daily and 4 weekly copies, subject to infrastructure feasibility |

Authorized anonymization may remove unnecessary identity fields while preserving transaction identifiers, quantities
and financial facts. Deletion procedures, credential cleanup, hold processing and retention jobs need implementation
review; OI-008 remains partial. Demo retention is not verified legal retention. No real customer identities in public
demo or tests. Protect real infrastructure secrets even in a synthetic environment. See SD-A27/28/33/34.

### 5.3 Backup, recovery and incident response

#### recovery targets

| Attribute | Design target |
| --- | --- |
| Database backup frequency | Daily |
| Backup retention | 7 daily + 4 weekly copies |
| Backup storage | Encrypted, off-host |
| Object storage recovery | Versioning or recoverable copies |
| RPO | ≤ 24 hours |
| RTO | ≤ 4 hours |
| Restore verification | Before release and periodic rehearsal |

Restore with writes restricted, verified backup and compatible application version. Reconcile
inventory/order/financial facts, provider payment/refund outcomes and durable jobs; external transactions are not
reversed by database restore. Consider resurrected revoked sessions, credentials or old role assignments. Post-restore
invalidation/key review is a proposed safeguard; exact procedure and recovery authorization remain open. Do not resume
unsafe writes until reconciliation and security checks pass. Measure actual RPO/RTO and record evidence before
release; configuration alone is not attainment.

```mermaid
flowchart TD
 I[Incident or restore exercise] --> W[Restrict writes and isolate affected environment]
 W --> B[Verify encrypted backup and compatible version]
 B --> R[Restore database and recover required objects]
 R --> S[Review credentials, sessions and role changes]
 S --> C[Reconcile orders, stock, jobs and external money facts]
 C --> G{Security and consistency checks pass?}
 G -->|No| H[Keep restricted and investigate]
 G -->|Yes| A[Authorize controlled resumption and record evidence]
```

Monitor API latency, errors, DB connections/slow queries, CPU/memory, job backlog/age, unresolved payments/refunds,
inventory mismatches, backup age and uptime. Proposed incident handling: restrict affected operations, preserve
redacted evidence, revoke compromised credentials, contain and remediate, reconcile financial/stock facts, retest and
record owner approval before reopening. Alert thresholds, recipients, escalation, backup key custody and operational
runbook remain pending. No claim of measured availability or recovery.

## 6. Assurance and Residual Risk

### 6.1 Security control register

SEC-001–018 define control objectives, responsible components, implementation design, failure behavior and required
evidence. Project Owner is accountable for implementation and review. Each control is a design obligation with
verification pending; supporting scaffold code does not establish that the control has passed. Evidence must identify
the control/test, commit/artifact, environment, procedure, result and remaining defect. Failed applicable controls
block the affected surface or release under the relevant security design.

#### Control index

| Control | Objective | Responsible component |
| --- | --- | --- |
| [SEC-001](#sec-001) | HTTPS, HSTS and secure cookie configuration. | Nginx, web/API |
| [SEC-002](#sec-002) | Argon2id password storage. | Identity |
| [SEC-003](#sec-003) | Staff MFA and hashed recovery codes. | Identity / Access Control |
| [SEC-004](#sec-004) | Server-side RBAC and ownership enforcement. | API guards, application commands |
| [SEC-005](#sec-005) | CSRF protection on cookie-authenticated mutations. | API / browser |
| [SEC-006](#sec-006) | Parameterized database queries. | Persistence |
| [SEC-007](#sec-007) | DTO validation and explicit allowed fields. | API DTO boundary |
| [SEC-008](#sec-008) | Output escaping and safe rich-text rendering. | Web / content / API |
| [SEC-009](#sec-009) | Content Security Policy and security headers. | Nginx / Next.js / API |
| [SEC-010](#sec-010) | Rate limiting and abuse detection. | API edge / identity / media |
| [SEC-011](#sec-011) | Provider event authentication and verification. | Integration adapters / finance |
| [SEC-012](#sec-012) | Secret management and credential rotation. | Runtime and CI |
| [SEC-013](#sec-013) | Safe media validation and private storage. | Media / object storage |
| [SEC-014](#sec-014) | Sensitive-data redaction in logs. | Pino / audit / jobs |
| [SEC-015](#sec-015) | Dependency and container security scanning. | CI/CD |
| [SEC-016](#sec-016) | Append-only application audit history. | Audit / persistence |
| [SEC-017](#sec-017) | Encrypted backups and least-privilege database roles. | DB / backups / operations |
| [SEC-018](#sec-018) | Demo/live environment isolation. | Configuration / deployment |

#### SEC-001

**Objective:** HTTPS, HSTS and secure cookie configuration.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Nginx, web/API
- **Implementation design:** HTTPS and host-only Secure/HttpOnly/Lax cookies; HSTS; validate canonical host and
  trusted forwarded headers; no public DB/worker.
- **Failure guard:** Reject insecure public access or unsafe cookie/proxy configuration.
- **Traceability:** NFR-006/011; ADR-011
- **Verification and evidence required:** TLS/headers/cookie inspection and direct port/forwarding negative checks;
  SPIKE-008
- **Open implementation details:** HSTS directives, proxy trust, internal TLS and certificate renewal configuration.

#### SEC-002

**Objective:** Argon2id password storage.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Identity
- **Implementation design:** Argon2id salted adaptive hash; benchmark workload on intended deployment; no plaintext or
  reversible passwords.
- **Failure guard:** Reject invalid credentials; never issue session.
- **Traceability:** FR-001/004/008; NFR-007
- **Verification and evidence required:** Hash/verify/recovery tests; no password leakage; SPIKE-006
- **Open implementation details:** Algorithm parameters, rehash policy and concurrency budget.

#### SEC-003

**Objective:** Staff MFA and hashed recovery codes.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Identity / Access Control
- **Implementation design:** Staff TOTP; encrypted seed and hashed one-time recovery codes; challenge cannot authorize
  staff actions before required MFA.
- **Failure guard:** Deny insufficient assurance; keep challenge restricted.
- **Traceability:** FR-082/085; NFR-016; AUTH-007; ADR-013
- **Verification and evidence required:** Enrollment, challenge, replay/recovery, revocation and reset tests;
  SPIKE-006
- **Open implementation details:** Exact assurance scope, enrollment and recovery authority, anti-replay strategy.

#### SEC-004

**Objective:** Server-side RBAC and ownership enforcement.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** API guards, application commands
- **Implementation design:** Separate audiences; current session/account and permission, ownership/field scope, state
  and transactional guards; deny candidates.
- **Failure guard:** Deny missing grant, scope or invalid state; roll back unsafe mutation.
- **Traceability:** FR-040/041/084/085; AUTH-001–010; CR-007
- **Verification and evidence required:** AC-018–020/034, SA-TC-015/018; negative route/resource/action tests
- **Open implementation details:** Field projections, candidate decisions and revocation/commit ordering.

#### SEC-005

**Objective:** CSRF protection on cookie-authenticated mutations.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** API / browser
- **Implementation design:** Independent CSRF on cookie-authenticated mutations; origin/credential handling; no
  provider exemption except separately authenticated callback context.
- **Failure guard:** Reject invalid CSRF before mutation.
- **Traceability:** NFR-009; API-A08
- **Verification and evidence required:** Missing/mismatched token, foreign origin, legitimate mutation, callback
  verification
- **Open implementation details:** Exact CSRF mechanism, token issuance/rotation and allowed origins.

#### SEC-006

**Objective:** Parameterized database queries.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Persistence
- **Implementation design:** Parameterized ORM and SQL; allowlist dynamic sort/filter identifiers; no user SQL
  interpolation.
- **Failure guard:** Reject unsupported query inputs; do not execute interpolated SQL.
- **Traceability:** NFR-009; ADR-006
- **Verification and evidence required:** Code review and hostile-input regression against PostgreSQL
- **Open implementation details:** Raw-query helper review and query bounds.

#### SEC-007

**Objective:** DTO validation and explicit allowed fields.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** API DTO boundary
- **Implementation design:** Validate type, size, format, explicit allowed fields, integer bounds; reject or safely
  handle unknown fields; no mass assignment.
- **Failure guard:** Reject invalid or disallowed fields before writes.
- **Traceability:** NFR-009; FR-030/085; API-A34
- **Verification and evidence required:** Invalid inputs, privilege/status fields, settings key swapping; no mutation
- **Open implementation details:** Exact DTO behavior and limits per endpoint.

#### SEC-008

**Objective:** Output escaping and safe rich-text rendering.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Web / content / API
- **Implementation design:** Output escaping, safe rich-text rendering, sanitized public content and safe URL policy.
- **Failure guard:** Reject or safely render unsafe content.
- **Traceability:** NFR-009; FR-094
- **Verification and evidence required:** Stored/reflected markup safe rendering, unsafe link rejection
- **Open implementation details:** Rich-text allowed subset and sanitizer selection.

#### SEC-009

**Objective:** Content Security Policy and security headers.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Nginx / Next.js / API
- **Implementation design:** CSP and security headers; frame controls, content-type handling and safe error responses
  as proposed; reconcile sandbox redirect/image needs.
- **Failure guard:** Block unsafe rendering/configuration; validate legitimate integration compatibility.
- **Traceability:** NFR-009; EIR-001/004
- **Verification and evidence required:** Header inspection and normal storefront/checkout/admin compatibility
- **Open implementation details:** CSP directives, nonce/hash strategy, rollout and exceptions.

#### SEC-010

**Objective:** Rate limiting and abuse detection.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** API edge / identity / media
- **Implementation design:** Rate limits and abuse detection for auth/recovery/guest access, checkout and uploads;
  bounded resource use.
- **Failure guard:** Throttle or reject abusive requests without private disclosure.
- **Traceability:** NFR-010; the relevant security design
- **Verification and evidence required:** Burst and sustained limits, generic response, legitimate recovery,
  timeout/load tests
- **Open implementation details:** Thresholds, key strategy, shared persistence/cleanup, trusted proxy behavior.

#### SEC-011

**Objective:** Provider event authentication and verification.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Integration adapters / finance
- **Implementation design:** Authenticate or independently verify external event; bind
  merchant/provider/order/currency/amount; deduplicate; preserve late/excess funds; do not infer from redirect.
- **Failure guard:** Do not commit unverified financial success; reconcile uncertainty.
- **Traceability:** NFR-014; FR-034/035/037; CR-001; EIR-001/002
- **Verification and evidence required:** Forged, duplicate, mismatch, lost response, unknown/late event tests;
  SPIKE-004
- **Open implementation details:** Exact provider signing/validation/ACK, unsupported live adapter disabled.

#### SEC-012

**Objective:** Secret management and credential rotation.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Runtime and CI
- **Implementation design:** Secrets out of source/logs/client bundles; environment validation; purpose-specific
  credentials and controlled rotation.
- **Failure guard:** Fail closed on missing/unsafe configuration; revoke exposed credentials.
- **Traceability:** NFR-012/013; the relevant security design
- **Verification and evidence required:** Secret scan, missing/unsafe configuration startup failure, rotation drill
- **Open implementation details:** Secret storage, access, rotation and incident owner procedure.

#### SEC-013

**Objective:** Safe media validation and private storage.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Media / object storage
- **Implementation design:** Private temporary upload, validate signature/decoded type/size; only processed approved
  public product media; scoped private signed reads.
- **Failure guard:** Reject invalid object; deny unauthorized read/publication.
- **Traceability:** EIR-004; NFR-047; the relevant security design
- **Verification and evidence required:** File validation, cross-order URL access, signed expiry, orphan cleanup;
  SPIKE-007
- **Open implementation details:** Document types/limits, decoded pixel bounds, metadata handling, upload completion
  binding.

#### SEC-014

**Objective:** Sensitive-data redaction in logs.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Pino / audit / jobs
- **Implementation design:** Redact credentials, raw addresses and unnecessary PII across logs, errors, provider
  bodies and job payloads; correlation identifiers retained.
- **Failure guard:** Prevent sensitive log emission; remediate any leakage.
- **Traceability:** NFR-013/040/047; DR-012
- **Verification and evidence required:** Inspect success/error/log/trace payloads using synthetic sensitive sentinels
- **Open implementation details:** Redaction fields, access retention, alert destination.

#### SEC-015

**Objective:** Dependency and container security scanning.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** CI/CD
- **Implementation design:** Dependency, secret and container scanning before release; assess findings; no unresolved
  known high/critical exploitable issues.
- **Failure guard:** Block release on unresolved known exploitable high/critical findings.
- **Traceability:** NFR-015/038; ADR-024
- **Verification and evidence required:** CI reports and triage evidence, reproducible build provenance
- **Open implementation details:** Scanner selection, policy, false-positive process and artifact signing if adopted.

#### SEC-016

**Objective:** Append-only application audit history.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Audit / persistence
- **Implementation design:** Application-level append-only audit; identify actor or system/job, action, resource and
  timestamp; preserve adjustments; no ordinary mutation route.
- **Failure guard:** Deny ordinary audit modification; preserve attributable facts.
- **Traceability:** FR-088/099; DR-012/013; AUTH-009
- **Verification and evidence required:** AC-029/020, unauthorized edit/delete negative tests, evidence completeness
- **Open implementation details:** Audit event fields, persistence grants, denial audit and retention implementation.

#### SEC-017

**Objective:** Encrypted backups and least-privilege database roles.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** DB / backups / operations
- **Implementation design:** Encrypted off-host backup; least-privilege DB roles; daily backup, restore rehearsal and
  business reconciliation.
- **Failure guard:** Keep recovery restricted until verified; do not claim RPO/RTO without exercise.
- **Traceability:** NFR-042–045; ADR-026; DR-013
- **Verification and evidence required:** Role privilege tests, restore and reconcile evidence; RPO ≤24h, RTO ≤4h
  measured
- **Open implementation details:** Credential partition, key custody, object restore and incident runbook.

#### SEC-018

**Objective:** Demo/live environment isolation.

**Implementation status:** Design specified; implementation-specific evidence pending.

- **Owner:** Configuration / deployment
- **Implementation design:** Mock/sandbox only; no live payment/dispatch, synthetic data; isolated reviewer or limited
  account; fail closed on unsafe environment.
- **Failure guard:** Block unsafe demo startup or public privileged exposure.
- **Traceability:** NFR-046; DR-014; EIR-006; the relevant security design
- **Verification and evidence required:** Unsafe config startup denial, fixture inspection, reviewer scope and reset
  isolation
- **Open implementation details:** Hosting controls, reviewer provisioning, reset procedure and credential
  segregation.

### 6.2 Verification and release conditions

#### acceptance and critical analysis test anchors

The following AC and SA-TC associations select security acceptance scenarios. Full AC/SA-TC inventories remain in SRS
and Test Specifications. New test ideas are planning references, not executed results.

| ID | Scenario | Expected result |
| --- | --- | --- |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied |

| ID | Scenario | Expected result |
| --- | --- | --- |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied |

#### Technical validation dependencies

Security-relevant spikes establish technical feasibility. Other spikes still apply to relevant business integrity and
platform compatibility. All eight remain planned until actual evidence is recorded.

| ID | Experiment | Success condition |
| --- | --- | --- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement |
| SPIKE-007 | Object storage | Validated public/private media workflow |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks |

| Stage | Evidence gate (proposed) | Failure handling |
| --- | --- | --- |
| Foundation | Environment validation, secret scan, safe mock configuration, private ports, dependencies pinned and verified | Stop unsafe bootstrap; SPIKE-001/008 and BL-008 |
| Identity before protected operations | SPIKE-006: valid issue/expiry/revoke, MFA enrollment/challenge/recovery, role/ownership negative tests, candidate actions denied | Keep affected protected surface private/disabled; resolve approver and lifecycle gaps |
| Catalog and media | Safe publication, DTO/SQL/HTML, private evidence and signed URL checks; SPIKE-007 | Do not expose unsafe upload/publication or private files |
| Checkout and finance | SPIKE-002/003/004/005: concurrency, idempotency, forged/duplicate events and unknown outcomes, refund cap | Pause affected feature, preserve reservations/obligations; no fake paid states |
| Fulfillment and after-sales | Evidence guards, cancellation race, return quantities, scope and refund authorization | Deny unresolved actions; resolve grant and contract explicitly |
| Release candidate | Security scanning + manual checks, all critical E2E, recovery exercise, config/role audit, no unresolved known exploitable high/critical findings | Block release; document evidence and remediate/retest |
| Public demo | Synthetic records only, live disabled, limited reviewer or isolated admin, no private cache/secret exposure; deployment smoke tests | Do not expose incomplete admin or unsafe integration |

#### Planned negative verification scenarios

Use Vitest, real PostgreSQL, Supertest, Playwright, mock/sandbox contract tests and CI scanning as approved. No new
tool selection is asserted. Include failed and concurrent behavior, not only happy path. Proposed test areas below are
to be refined into executable cases; actual outcomes remain pending.

| Test area | Planned checks | Expected invariant |
| --- | --- | --- |
| Credentials/session | Wrong password; expired/reused recovery token; idle and absolute expiry; rotate/revoke; deactivated account; simultaneous reset/reuse | No protected authority after invalidation; single-use credentials consumed once |
| MFA and privileged assignment | Challenge-only requests, recovery replay, self-approval, target/action substitution, stale approval, revoked grant | No unassured privileged action; independent approval and current permission |
| Guest/customer ownership | Guessed order, wrong email, cross-order token, nested ID substitution, customer session on admin route, guest cart vs guest order | No private data or mutation outside authorized scope |
| Permission and field policy | Candidate action, wrong role, direct API despite hidden UI, settings key swapping, unauthorized list/export/download, revoked session | Default deny; no implicit widened privilege |
| Browser/API validation | CSRF absent/wrong, foreign origin, untrusted forwarded host, unallowed DTO fields, injection input, unsafe rich text | No unauthorized mutation or executable content; safe errors |
| Abuse | Bounded login/recovery/guest attempts, upload and checkout limits; rate limiting under expected workload | No enumeration; bounded resources with legitimate operation retained |
| Provider/job | Invalid event, wrong amount/currency/order, duplicate, late verified success, lost response, worker restart or stale lease | No fabricated or duplicate money, no unsafe release, recoverable obligations |
| Media | Spoofed content type, invalid signature, oversized image, unapproved public file, cross-resource signed read, expired URL | Only validated published media public; private resource scope maintained |
| Privacy/audit | Secret sentinel in logs/error/job output, cross-account SSR cache, ordinary audit update/delete, unauthorized log projection | No sensitive leakage; preserved attributable history |
| Deployment/restore | Live flags/credentials on demo, public DB listener, dependency/secret/container scan, backup access and restore reconciliation | Unsafe configuration denied; no known exploitable high/critical release finding; verified recovery |

All applicable mandatory SRS requirements and quality gates remain required. No unresolved known critical or
high-severity exploitable findings (NFR-015), applicable privileged MFA (NFR-016), critical end-to-end tests and
recovery exercise must be satisfied before public release. Identified business-logic modules target at least 80%
statement coverage, supplemented by rule and branch tests; this does not replace negative security testing. No tests,
scans, spikes or deployment verification have been executed as part of this document. Record actual test IDs,
build/commit, environment, evidence, date and outcome in test/release artifacts; do not mark a planned row passed.

### 6.3 Residual risks, ownership and review triggers

SD-A01–036 track unresolved mechanisms and established constraints. Established constraints remain mandatory;
implementation and assurance evidence are separate. Open mechanisms require resolution before the affected slice.
Commercial-only review is deferred beyond the demo. Severity is potential design impact, not an observed exploit.
Project Owner is accountable for the following component-owned resolutions.

| ID | Potential severity | Status | Finding | Proposed resolution / guard | Reference and gate |
| --- | --- | --- | --- | --- | --- |
| SD-A01 | High | Constraint established | Session architecture drift toward JWT | Preserve ADR-011 opaque server sessions and separate audiences; no JWT migration | SEC-001/004; SPIKE-006 |
| SD-A02 | High | Open | Argon2id parameters and rehash not selected | Benchmark safe hash settings, bound auth work; document migration/rehash | SEC-002; SPIKE-006 |
| SD-A03 | Critical | Open | Session idle/absolute fields and rotation semantics incomplete | Define last activity/absolute creation, atomic rotation and revoke behavior with DBD/API; preserve 11 values | SEC-001/004; DB-A34 |
| SD-A04 | High | Open | Cookie names, paths, host/forwarding and secure local dev behavior | Define audience separation, host-only/Secure/HttpOnly/Lax in deployed env, no insecure deployment fallback | SEC-001/005; SPIKE-006/008 |
| SD-A05 | Critical | Open | CSRF mechanism and trusted origin rules missing | Validate token/origin on cookie mutations; scoped provider callback path; tests before protected writes | SEC-005; API-A08 |
| SD-A06 | High | Open | Token issuance/consume/recovery concurrency and link leakage | Purpose-bound hashed single-use credentials, atomic consume, sanitized links and generic responses | SEC-004/010/014; identity slice |
| SD-A07 | Critical | Open | MFA enrollment/challenge and assurance boundary incomplete | Define restricted pre-MFA context, TOTP enrollment verification and required scope; no premature staff access | SEC-003; A08-19; SPIKE-006 |
| SD-A08 | Critical | Open | MFA reset/recovery authority and replay handling unspecified | Hashed one-use recovery codes, encrypted seed, reset/revoke process, recovery audit; no bypass | SEC-003/012; A08-19 |
| SD-A09 | Critical | Open | Initial privileged bootstrap and approver identity missing | Owner decision on safe bootstrap and independent approver; no unrestricted seed/admin account | SEC-004/018; A08-15/16 |
| SD-A10 | Critical | Open | Privileged approval lifecycle lacks exact binding/expiry/consumption | Bind requester, target, action, intended grant and independent approval; recheck before apply | SEC-004/016; API-A33; A08-15–17 |
| SD-A11 | Critical | Open | Revocation concurrent with protected commit | Define ordering/recheck strategy; deny subsequent unauthorized operations, race test | SEC-004; A08-30; SA-TC-018 |
| SD-A12 | Critical | Open | Guest post-checkout proof binding incomplete | Specify scope for immediate payment and later order verification; no guessed order IDs | SEC-004/010; API-A05; A08-21 |
| SD-A13 | High | Open | Generic lookup responses and abuse controls incomplete | No account/order enumeration; measure abuse limits and recovery link handling | SEC-010; API-A09 |
| SD-A14 | Critical | Constraint established | Candidate role grants mistaken for approved | Deny 19 pending action decisions; decompositions do not add authority; explicit owner decisions before slice | SEC-004; Authorization pending-action register |
| SD-A15 | High | Open | Field-level projections for staff/customer and audit/report exports | Define allowed list/detail/export/attachment fields, prevent nested ID and key substitution | SEC-004/007/014; A08-05/09/26 |
| SD-A16 | High | Open | DTO validation and dynamic query allowlist details | Finalize explicit fields, nested validation, size/bounds, safe error codes and parameterized SQL | SEC-006/007; API-A13/34 |
| SD-A17 | High | Open | Rich-text and URL rendering policy unspecified | Choose safe allowed subset and sanitize; verify public/administrative display | SEC-008; FR-094 |
| SD-A18 | High | Open | CSP/HSTS/security-header concrete configuration missing | Define header policy and rollout; validate against allowed external resources | SEC-001/009; SPIKE-008 |
| SD-A19 | High | Open | Abuse limits, trusted IP and resource budgets undefined | Per-action thresholds, rate key/store, quotas, backoff, bounded body/page/decode; measure | SEC-010/013; API-A40 |
| SD-A20 | Critical | Open | Provider authentication and callback contract unverified | Sandbox spike validates exact fields, reference correlation and trusted verification; live disabled | SEC-011; API-A19; SPIKE-004 |
| SD-A21 | Critical | Constraint established | Timeout, duplicate and late payment risk | Preserve CR-001 safe reconciliation and refund obligations; no blind retries | SEC-011/016; BRP/WFS |
| SD-A22 | High | Open | Worker/system command authority and job payload trust | Narrow allowlist, lease/fencing, validated command data and audit; no staff RBAC shortcut | SEC-004/011; A08-27; SPIKE-005 |
| SD-A23 | High | Open | Private evidence upload/attachment/read contract missing | Scope upload, validate object and ownership, issue short-lived reads; keep candidate grants denied | SEC-013; API-A27; SPIKE-007 |
| SD-A24 | High | Open | Image resource abuse and private document policy unspecified | Define decoded limits, allowed document types, metadata/disposition and cleanup; do not enable arbitrary files | SEC-013; media design |
| SD-A25 | High | Open | Private cache, SSR context and search indexing leakage | No shared private cache; authorize every SSR/API read, publish-only sitemap; test | SEC-004/008; NFR-050 |
| SD-A26 | High | Open | Secrets storage/key lifecycle and credential rotation | Define custody, scoped access, rotation and emergency revocation; no secrets in code or client | SEC-012; the relevant security design |
| SD-A27 | High | Open | Redaction scope across provider bodies/logs/jobs/errors | Define allowlisted logging, correlation, access and synthetic sentinel tests | SEC-014; NFR-013/047 |
| SD-A28 | High | Open | Audit integrity and data-access filters implementation missing | Append-only app behavior, separate audit permissions, scoped reads and transactional attribution | SEC-016; A08-26; DR-012/013 |
| SD-A29 | High | Open | CI scan tooling, triage and release evidence unspecified | Select tools and gate exploitable high/critical findings; no unverified pass or exception | SEC-015; NFR-015/038 |
| SD-A30 | High | Open | DB runtime, worker, migration and backup grants not finalized | Design least privilege and verify roles; separate SQL grants from staff roles | SEC-017; DBD |
| SD-A31 | High | Open | Recovery key custody and session revocation after restore | Rehearse encrypted off-host restore, restrict writes, reconcile external facts, define credential invalidation | SEC-017; NFR-042–045 |
| SD-A32 | Critical | Constraint established | Demo accidentally uses live transactions or shared super-admin | Fail closed on unsafe config, mock/sandbox only, synthetic records, restricted reviewer; no public early admin | SEC-018; EIR-006 |
| SD-A33 | High | Open | Retention/anonymization procedure and evidence cleanup incomplete | Implement approved demo defaults with hold for unresolved cases, preserve financial facts; commercial rules deferred | NFR-048; OI-008 |
| SD-A34 | High | Deferred | Commercial compliance and live provider validation | Separate pre-commercial legal/payment/privacy/retention review; no compliance claim | OI-002/003/012; EIR-006 |
| SD-A35 | High | Open | Health/monitoring and incident response detail insufficient | Minimal public health; authorized diagnostics; alert ownership, credential compromise response and runbook | SEC-014/017; API-A40 |
| SD-A36 | Critical | Open | No executed security/release evidence | Run slice tests, negative permission matrix, scans, provider and recovery verification; block public release on applicable failures | NFR-015/016/036/045; Phase 07 |

| Findings | Responsible component / owner | Resolve before |
| --- | --- | --- |
| SD-A01–08, SD-A11–13 | Project owner, Identity/API/DBD | Protected identity and guest operations; SPIKE-006 |
| SD-A09/10/14/15 | Project owner, Access Control/AUT | Privileged bootstrap, grants, resource projections and protected endpoints |
| SD-A16–19/25 | API/Web/Nginx | Relevant mutation, publication, browser and abuse-sensitive features |
| SD-A20–22 | Integration/worker/finance | Payment, courier and durable jobs; SPIKE-004/005 |
| SD-A23/24 | Media/API/storage | Media and private evidence; SPIKE-007 |
| SD-A26–30 | Developer, CI, persistence | Environment setup and relevant protected feature/release |
| SD-A31/35 | Operations | Recovery and monitoring before release |
| SD-A32/36 | Project owner, release engineering | Public demo release |
| SD-A33 | Privacy/operations | Retention/anonymization feature and demo release |
| SD-A34 | Project owner and qualified commercial review | Any real commercial launch |

Review this threat model after changes to audience/session behavior, grants, provider contracts, upload formats,
public exposure, sensitive data flows or deployment/recovery controls. An incident or failed negative test triggers
review of affected threats and controls. Update requirements, authorization, architecture, schema and API contracts
when their governed behavior changes. No unresolved permission is granted by control approval.

## References

| Reference | Responsibility |
| --- | --- |
| [Project Charter](../01-product/project-charter.md) | Scope, objectives and governance |
| [Business Requirements](../01-product/business-requirements.md) | Operating model and business needs |
| [Business Rules](../01-product/business-rules.md) | Policies, timing and invariants |
| [SRS](../02-requirements/srs.md) | Initial 171-requirement specification, priorities and acceptance criteria |
| [Traceability Matrix](../02-requirements/traceability-matrix.md) | Requirement-to-design and verification relationships |
| [System Analysis](../03-system-analysis/system-analysis.md) | Actors, domains and logical flows |
| [Use Cases](../03-system-analysis/use-cases.md) | Interaction and exception paths |
| [Workflows](../03-system-analysis/workflows.md) | Independent lifecycles and transition guards |
| [Authorization](../03-system-analysis/authorization.md) | Effective resource–action grants and pending decisions |
| [Software Design](software-design.md) | Runtime structure and module collaboration |
| [Database Design](database-design.md) | Persistence, integrity and transaction design |
| [API Design](api-design.md) | Operation contracts and interface gaps |
| [Architecture Decision Records](adr/README.md) | Decision rationale, consequences and revisit criteria |
| [Engineering Standards](engineering-standards.md) | Engineering conventions and delivery gates |

[UI/UX Specification](../05-design/ui-ux-specification.md) and [Design System](../05-design/design-system.md) define
views and reusable design contracts. [Development Plan](../06-planning/development-plan.md),
[Product Backlog](../06-planning/product-backlog.md) and
[Risk and Decision Register](../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../07-quality/test-plan.md) defines verification strategy and acceptance gates. Implementation evidence
belongs to the relevant test and release records.
