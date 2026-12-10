# SHAAJ — Security Design Specification

| Document control | Value |
| --- | --- |
| Document ID | SHAAJ-SEC-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner / Developer |
| Project | SHAAJ E-commerce Platform — Software Engineering Case Study |
| Repository path | `docs/04-architecture/security-design.md` |
| Language | English |
| Revision | Initial consolidated security design from approved Phase 05 and earlier/later refinements |

**Reading convention.** A baseline control is an approved obligation or design choice. A proposed mechanism needs
implementation validation. An open item needs a decision before the affected feature can proceed. Verification evidence
is pending unless recorded against the control.

## Contents

- [00. Document Control](#section-00-document-control)
- [01. Security Objectives & Scope](#section-01-security-objectives-scope)
- [02. Security Architecture & Trust Boundaries](#section-02-security-architecture-trust-boundaries)
- [03. Threat Model](#section-03-threat-model)
- [04. Identity & Credential Security](#section-04-identity-credential-security)
- [05. Session & Guest Access Design](#section-05-session-guest-access-design)
- [06. Staff MFA & Privileged Administration](#section-06-staff-mfa-privileged-administration)
- [07. Authorization Enforcement](#section-07-authorization-enforcement)
- [08. API & Browser Security](#section-08-api-browser-security)
- [09. Media & File Security](#section-09-media-file-security)
- [10. Integration & Business Integrity Security](#section-10-integration-business-integrity-security)
- [11. Data Protection, Audit & Privacy](#section-11-data-protection-audit-privacy)
- [12. Infrastructure, Secrets & Supply Chain](#section-12-infrastructure-secrets-supply-chain)
- [13. Recovery, Monitoring & Incident Preparedness](#section-13-recovery-monitoring-incident-preparedness)
- [14. Security Control Register & Traceability](#section-14-security-control-register-traceability)
- [15. Security Verification & Release Gates](#section-15-security-verification-release-gates)
- [16. Open Decisions & Residual Risks](#section-16-open-decisions-residual-risks)
- [17. Change Governance & Approval](#section-17-change-governance-approval)
- [Appendix A — Source Traceability](#section-appendix-a-source-traceability)
- [Appendix B — Verification Reference Index](#section-appendix-b-verification-reference-index)

<a id="section-00-document-control"></a>

## 00. Document Control

### Purpose and precedence

This specification defines the security boundaries, control design, threat model and verification obligations for the
selected modular monolith. It is the security-specific implementation reference, not a release certificate or a
penetration-test report. The approved SRS v1.1 governs software obligations, BRP governs business rules and policies,
AUT governs authorization, WFS governs transitions, SDD governs architecture, DBD governs persistence, and API governs
interface contracts. A later approved amendment supersedes only affected earlier behavior. Conflicts must be escalated
through change control, not resolved by silently widening access.

| Reference | Repository location (relative to this file) | Responsibility |
| --- | --- | --- |
| SHAAJ-PC-001 v1.0 | [Project Charter](../01-product/project-charter.md) | Scope and authorization of project |
| SHAAJ-BRD-001 v1.0 | [BRD](../01-product/business-requirements.md) | Business needs |
| SHAAJ-BRP-001 v1.0 | [Business Rules](../01-product/business-rules.md) | Policies and invariants |
| SHAAJ-SRS-001 v1.1 | [SRS](../02-requirements/srs.md) | Normative requirements and AC |
| SHAAJ-SAD-001 v1.0 | [System Analysis](../03-system-analysis/system-analysis.md) | Actors and logical boundaries |
| SHAAJ-UCS-001 v1.0 | [Use Cases](../03-system-analysis/use-cases.md) | Interaction scenarios |
| SHAAJ-WFS-001 v1.0 | [Workflows](../03-system-analysis/workflows.md) | State models and transitions |
| SHAAJ-AUT-001 v1.0 | [Authorization](../03-system-analysis/authorization.md) | Effective grants and candidate actions |
| SHAAJ-SDD-001 v1.0 | [Software Design](software-design.md) | Architecture and modules |
| SHAAJ-DBD-001 v1.0 | [Database Design](database-design.md) | Persistence and constraints |
| SHAAJ-API-001 v1.0 | [API Design](api-design.md) | Logical operation contracts |

The [approval register](../../README.md#section-approved-documentation-baseline) records the owner’s approval of the
foundational documents. Historical source: `SHAAJ.md`; approved construction plan: `SHAAJ-security-design-blueprint.md`.
Source anchors use physical line numbers of the original conversation export. No external security research or provider
testing was undertaken for this consolidation.

<a id="section-01-security-objectives-scope"></a>

## 01. Security Objectives & Scope

Protect confidential customer data, credentials and financial facts; preserve business integrity under failure,
concurrency and replay; prevent unauthorized actions; keep operations attributable and recoverable. Public availability
applies to approved catalog/content only. Guest cart identity, verified order guest, authenticated customer, staff,
provider and internal worker are distinct trust contexts. Synthetic identities do not make all records public. The
initial release is Bangladesh-only, single warehouse, one PostgreSQL authority, no live payment or live courier
dispatch, no unrestricted shared admin credentials. Authentication is server-side opaque sessions, not JWT. The initial
internal slice is not a public MVP.

Security requirements apply to all released capabilities, including optional features when enabled. Do not disable
mandatory scope to avoid unresolved authorization or security work; gate the relevant feature until its prerequisites
are met. External payment/courier contracts, commercial legal review, external certification and production security
assurance are not established by this document.

### Original security requirements (SRS owns effective wording)

| ID | Original requirement | Source line |
| --- | --- | --- |
| NFR-006 | All deployed client-server communication shall use HTTPS. | L2970 |
| NFR-007 | Passwords shall be stored using an appropriate salted adaptive password-hashing algorithm. | L2971 |
| NFR-008 | Protected operations shall enforce server-side authentication and authorization. | L2972 |
| NFR-009 | The system shall validate untrusted input and prevent common injection and browser-based attacks. | L2973 |
| NFR-010 | Authentication, recovery and guest-order access endpoints shall enforce abuse prevention and rate limits. | L2974 |
| NFR-011 | Authentication sessions shall support secure expiry and invalidation. | L2975 |
| NFR-012 | Application secrets shall not be embedded in public source code or exposed to clients. | L2976 |
| NFR-013 | Payment credentials, passwords and authentication tokens shall not be written to application logs. | L2977 |
| NFR-014 | External events shall be authenticated or independently verified before affecting business state. | L2978 |
| NFR-015 | No unresolved known critical or high-severity exploitable security findings shall remain at release. | L2979 |
| NFR-016 | Privileged staff operations shall require multi-factor authentication in the publicly deployed administration environment. | L2980 |

<a id="section-02-security-architecture-trust-boundaries"></a>

## 02. Security Architecture & Trust Boundaries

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
off-host. Browser cookies, callback payloads, job payloads, uploaded files and request data are not inherently trusted.
TLS configuration for internal/off-host links, actual network policy, trusted proxy addresses, forwarding and storage
endpoint restrictions are deployment decisions. Provider callbacks must use a narrowly designated route and adapter
verification rather than a customer/staff session. CI/deployment is an additional privileged control-plane boundary, not
a business role.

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

### Asset classification and exposure review

Use the existing DBD classification and BRP policy, not a second data inventory. Treat even synthetic credentials and
deployed infrastructure secrets as real security assets. Public portfolio visibility does not make every synthetic
record public.

| Asset | Classification / expected protection | Authoritative reference |
| --- | --- | --- |
| Published catalog and approved public assets | Public; exclude draft/archived-only and private metadata; sanitize rich text | BRP, API, SEC-008/013 |
| Customer profile, addresses, guest contact and order details | Confidential; customer ownership or verified single-order access, staff field scope | AUT; NFR-047 |
| Credentials, token hashes, MFA seed/recovery codes | Restricted; hash or encrypt as appropriate; never serialize, cache or log | §5.17, §5.30, SEC-002/003/012/014 |
| Financial facts, settlement and refund evidence | Financial/restricted; authorized projections, no silent alteration, verified facts | BRP, DBD, DR-006/007/013 |
| Return evidence, inspection photos | Private; authorized attachment and short-lived signed reads | SEC-013, EIR-004 |
| Audit, integration and operational records | Internal/restricted; minimized and scoped, protected against ordinary edit/delete | SEC-014/016, DR-012 |
| Backups and environment credentials | Restricted; encrypted off-host backups, least privilege, separate environments | SEC-012/017/018 |
| Public demo dataset and test fixtures | Synthetic identities and business records only; no live money or shipping | NFR-046, DR-014, EIR-006 |

**Boundary enforcement:** Nginx terminates public ingress; web and API use the selected same-origin `/api/v1` route.
API, worker and database remain private; only explicit provider ingress is exposed through the public proxy. Forwarded
headers must be trusted only from configured ingress. Web server rendering must use the caller’s scoped authority rather
than a universal staff credential. Provider identity, worker identity and CI authority do not confer staff permissions.
The API owns authorization, not the network diagram. Exact internal/off-host TLS and network controls remain open.

<a id="section-03-threat-model"></a>

## 03. Threat Model

### Original STRIDE categories

| Threat | Original example | Original mitigation | Source line |
| --- | --- | --- | --- |
| Spoofing | Account or guest token misuse | Secure sessions, MFA, token expiry | L7305 |
| Tampering | Customer manipulates cart total | Authoritative server calculation | L7306 |
| Repudiation | Staff denies inventory adjustment | Audit history and operation identity | L7307 |
| Information disclosure | Customer accesses another customer's order | Resource-level authorization | L7308 |
| Denial of service | Repeated login, checkout or upload attempts | Rate limits, quotas and timeouts | L7309 |
| Elevation of privilege | Staff grants unauthorized role to self | Restricted role assignment and independent approval | L7310 |

### Project-specific threat register

The six original STRIDE categories are preserved in the original STRIDE table above. The register below decomposes those
categories across SHAAJ's trust boundaries and business-specific abuse paths. TH- identifiers are blueprint-local
traceability IDs, not new approved requirements or discovered exploits. Severity estimates assume affected
production-like demo assets; critical means potential core financial integrity or privileged access failure. All
evidence is pending. Use applicable existing SRS AC, SA-TC and technical spikes; further executable tests belong to
Document 21 and feature implementation.

| ID | STRIDE | Scenario | Potential severity | Boundary | Mitigation plan | SEC references | Evidence / source link |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TH-001 | Spoofing | Account/session impersonation | High | Identity/session | Opaque hashed tokens, rotate and revoke, secure cookie, account checks | SEC-001, SEC-002, SEC-004 | NFR-007/011; SPIKE-006 |
| TH-002 | Spoofing | Guest order token or identifier misuse | High | Guest verification | Generic response, single-use credential, order-only session and access proof | SEC-004, SEC-010, SEC-014 | FR-041; AC-019; A08-21 |
| TH-003 | Spoofing | Staff MFA assurance bypass or recovery misuse | Critical | Staff identity | Challenge-only context until MFA; encrypted TOTP seed, hashed one-use codes, scoped recovery | SEC-003, SEC-004, SEC-012 | NFR-016; SPIKE-006 |
| TH-004 | Spoofing | Unverified provider event claims successful payment | Critical | Integration ingress | Verify provider outcome, order, merchant ref, amount/currency; no redirect authority | SEC-011, SEC-004 | FR-034; CR-001; SPIKE-004 |
| TH-005 | Tampering | Client alters cart price, discount or shipping | Critical | Checkout | Authoritative recomputation and reconfirmation; exact monetary validation | SEC-006, SEC-007, SEC-004 | FR-026–030; CR-005 |
| TH-006 | Tampering | Concurrent order/stock mutations violate allocation | Critical | API/DB | Atomic stock update, lock and transactional rollback, idempotency | SEC-004, SEC-006, SEC-016 | FR-028/077; INV-001–008; SPIKE-002/003 |
| TH-007 | Tampering | Repeated or concurrent refund exceeds balance | Critical | Finance | Lock refundable scope, include committed obligations, verified retry handling | SEC-004, SEC-011, SEC-016 | FR-039; INV-019; CR-005 |
| TH-008 | Tampering | Replayed or reordered provider/worker event alters state | High | Integration / worker | Dedup, valid transition, preserve verified facts, reconcile unknowns; no blind retry | SEC-011, SEC-004, SEC-016 | NFR-018–020; SPIKE-004/005 |
| TH-009 | Tampering | Malicious upload or stored content changes browser behavior | High | Media / rendering | Private temp validation, decoded images, safe rendering/CSP | SEC-007, SEC-008, SEC-009, SEC-013 | NFR-009; EIR-004; SPIKE-007 |
| TH-010 | Tampering | Untrusted fields modify permissions or protected settings | Critical | DTO / admin | Explicit allowed fields, permission and key scopes; no mass assignment | SEC-004, SEC-007, SEC-016 | FR-084/085/089; API-A34 |
| TH-011 | Repudiation | Staff denies financial or inventory action | High | Audit | Actor/operation attribution, append-only business history, reason and reference | SEC-016, SEC-014 | FR-088; AC-029; DR-012 |
| TH-012 | Repudiation | Provider result or job effect cannot be reconciled | High | Integration / jobs | Durable reference, verified outcome, recoverable operation history | SEC-011, SEC-016 | NFR-019/020; SPIKE-005 |
| TH-013 | Repudiation | Audit history removed or rewritten by ordinary API | High | Audit / DB | Restrict edit/delete; preserve immutable transaction facts and adjustments | SEC-016, SEC-017 | DR-013; §5.50 audit verification |
| TH-014 | Information disclosure | Cross-customer object or nested resource exposure | Critical | Customer / staff API | Ownership and resource-level checks on every read/write; field scope | SEC-004, SEC-007 | AC-018; AUTH-002 |
| TH-015 | Information disclosure | Private evidence or settlement URL leaked | High | Storage | Scoped issuance, private bucket and 5-minute signed read; no logs/shared cache | SEC-013, SEC-004, SEC-014 | EIR-004; API-A27 |
| TH-016 | Information disclosure | Credential or personal data appears in logs/errors/jobs | High | Logs / async | Redaction and minimized payloads; safe responses and restricted access | SEC-014, SEC-012 | NFR-013/047; §5.47 |
| TH-017 | Information disclosure | Shared cache or search index exposes private content | High | Web / API / search | No shared private cache, published-only projection, private no-index not auth | SEC-004, SEC-008, SEC-009 | NFR-047/050; §5.41 |
| TH-018 | Information disclosure | Backup or secret copied to public repository/client | Critical | CI / deployment | Encrypted off-host backups, least privilege, secret scanning and rotation | SEC-012, SEC-015, SEC-017 | NFR-012; SPIKE-008 |
| TH-019 | Denial of service | Repeated login/recovery/guest checks exhaust resources | High | Public identity | Rate limits, bounded hash workload, generic responses and monitoring | SEC-010, SEC-002 | NFR-010; SPIKE-006 |
| TH-020 | Denial of service | Checkout, search or media request exhausts compute/storage | High | Public API / storage | Bound input, pagination, decoded image size, timeouts and quotas | SEC-007, SEC-010, SEC-013 | NFR-009/010; EIR-004 |
| TH-021 | Denial of service | Unresolved provider or job backlog ties up inventory | High | Worker / inventory | Reconcile every approved interval, escalate unknowns without unsafe release; monitor backlog | SEC-011, SEC-010, SEC-016 | CR-001; NFR-020; SPIKE-005 |
| TH-022 | Elevation of privilege | Customer or guest session reaches staff operation | Critical | API audience | Separate audience and current permission; server-side authz | SEC-004, SEC-003 | FR-085; AUTH-001/007/010 |
| TH-023 | Elevation of privilege | Staff self-assigns privileged role or bypasses approval | Critical | Staff administration | Independent owner-authorized approval; bind target/action; no self escalation; deny unapproved grants | SEC-003, SEC-004, SEC-016 | CR-007; SA-TC-015; A08-15/16 |
| TH-024 | Elevation of privilege | Stale permission after revocation or worker uses unrestricted staff authority | Critical | API / worker | Current permission recheck, constrained system command origin, guarded commit | SEC-004, SEC-016, SEC-017 | AUTH-004/005; AC-034; SA-TC-018 |

Severity is potential impact, not observed vulnerability severity or CVSS. Until tests are performed, mitigations are
design obligations and residual risk remains unmeasured. For each TH row, use the referenced control evidence in Section
14; a failed negative test blocks the affected capability until remediated.

<a id="section-04-identity-credential-security"></a>

## 04. Identity & Credential Security

**Baseline:** Argon2id salted password hashes, server-side opaque sessions, purpose-bound email verification and
recovery credentials. No plaintext passwords, reversible password storage, raw session token at rest or tokens in logs.
Parameter benchmarking, digest selection and rehash policy are unresolved (SD-A02/06). Use approved authentication
requirements FR-001–008 and FR-082, NFR-007/010/011. Exact DTOs and error codes remain API-owned.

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

Exact email link origin, token hashing parameters, resend rules, credential cleanup and concurrent use behavior require
SPIKE-006 and API/DBD alignment. Support password managers and paste from Phase 06; security must not depend on
disabling assistive input. No social-login platform or new authentication provider is selected.

<a id="section-05-session-guest-access-design"></a>

## 05. Session & Guest Access Design

### Original session settings (approved defaults)

| Configuration | Original value | Source line |
| --- | --- | --- |
| Customer idle timeout | 7 days | L7234 |
| Customer absolute lifetime | 30 days | L7235 |
| Staff idle timeout | 30 minutes | L7236 |
| Staff absolute lifetime | 12 hours | L7237 |
| Password recovery token | 15 minutes, single-use | L7238 |
| Email verification token | 24 hours, single-use | L7239 |
| Guest order verification token | 15 minutes, single-use | L7240 |
| Verified guest order session | 30-minute idle timeout, 2-hour absolute lifetime | L7241 |
| Cookie transport | Secure, HttpOnly, host-only | L7242 |
| Cookie SameSite | Lax, with independent CSRF validation | L7243 |
| Password hashing | Argon2id with benchmarked parameters | L7244 |

Store only token hash and metadata in PostgreSQL. Idle and absolute deadlines are independent; activity must not extend
absolute lifetime. Separate staff and customer audience; guest order session has its own narrow scope. Rotate after
authentication or privilege change; invalidate or revalidate after reset, deactivation and applicable permission
revocation. A valid cookie alone is not sufficient authorization. Cookie names, paths, tracking fields, rotation
atomicity and local secure transport behavior remain open (SD-A03/04/11). No insecure deployed fallback.

### Guest verification and post-checkout scope

Guest cart is not an order-access credential. Immediate access after successful guest checkout requires a verified
binding to that newly created order; its exact proof mechanism is unresolved. Later verification follows the source
process below. Never return order details in response to guessed identifiers or order/email pairs; use a generic
response for initiation. Only the matching recorded email receives a single-use credential. Validate and consume it
before granting a time-limited order-specific session. Guard tracking, payment, cancellation and eligible after-sales
separately. No access to other orders, customer accounts or staff operations.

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
before enabling affected endpoints. AC-019 and the negative scenarios in Section 15 are verification anchors.

<a id="section-06-staff-mfa-privileged-administration"></a>

## 06. Staff MFA & Privileged Administration

**Baseline:** TOTP for applicable privileged staff operations in deployed administration, encrypted secret, hashed
one-use recovery codes, separate owner-authorized approval for privileged role assignment and prohibition of
unrestricted self-escalation. No unrestricted shared super-admin account in public demo. Exact privileged-role
classification, assurance freshness, enrollment/reset authority, recovery handling and safe initial bootstrap are open.
Do not treat account creation, successful password login or TOTP setup as granting business permissions.

### MFA lifecycle — proposed implementation design

- Enrollment: authenticate an eligible staff subject and apply approved enrollment authority; create encrypted seed;
  confirm proof of possession before marking verified. Issue recovery codes securely once and store hashes only. Exact
  enrollment challenge and key custody pending.
- Challenge: validate credentials, restrict pre-MFA context to challenge operations, verify enrolled factor and current
  account status before issuing or rotating staff session. Do not grant staff operations on challenge-only state.
- Recovery: validate appropriate recovery authority and consume one-use recovery proof atomically. Reset/re-enrollment
  and session invalidation rules require explicit resolution; no alternate path bypassing MFA. Avoid logging seed, code
  or recovery token. Replay tests required.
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

### Privileged role assignment

The following is a proposed approval protocol, not an expansion of AUTH. Requester and approver differ; approver must
have explicit owner-authorized authority. Bind approval to the intended requester, target, action and grant; recheck
scope, current roles, approval status and applicable MFA at execution. Approval must not be replayable or transferable
to another target. Audit request, decision and execution. Exact expiry, consumption, approver identity, restricted role
set and bootstrap are unresolved; deny until authorized. Do not invent a new universal dual-approval requirement for
refunds.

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

<a id="section-07-authorization-enforcement"></a>

## 07. Authorization Enforcement

AUT is the authoritative grant matrix. All 19 unresolved candidate actions remain unapproved; permission decompositions
do not widen authority. A permitted actor still needs resource ownership/scope, current identity and business
eligibility. System Administrator does not inherently receive financial authority. List, search, export, nested ID,
attachment and setting-key access need the same resource/field checks as direct reads. UI hiding is not enforcement.

### Original AUTH rules

| ID | Original rule | Source line |
| --- | --- | --- |
| AUTH-001 | Staff permissions shall be denied by default. | L5155 |
| AUTH-002 | Customers shall access only their own protected resources. | L5156 |
| AUTH-003 | Guest credentials shall be limited to the authorized order. | L5157 |
| AUTH-004 | Deactivated accounts shall lose protected access. | L5158 |
| AUTH-005 | Role revocation shall affect subsequent protected operations. | L5159 |
| AUTH-006 | Administrative role management shall not permit unrestricted self-escalation. | L5160 |
| AUTH-007 | Privileged staff shall satisfy applicable MFA requirements. | L5161 |
| AUTH-008 | Staff shall not bypass business invariants through administrative privileges. | L5162 |
| AUTH-009 | Sensitive role changes and financial operations shall be auditable. | L5163 |
| AUTH-010 | System Administration shall not automatically grant business or finance permissions. | L5164 |

### Seven source-defined enforcement layers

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
visibility and audit failure behavior must be validated with AUT/API/DBD. No provider or worker is authorized through a
fabricated staff account. AUTH-005 requires subsequent unauthorized requests denied; exact in-flight race semantics
remain open. See SD-A11/14/15/22/28.

<a id="section-08-api-browser-security"></a>

## 08. API & Browser Security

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
using approved permissions only. Review admin and public rendering alike. Checkout price, stock and financial decisions
are server-authoritative; do not serve stale private or checkout-critical values from shared caches. Validate request
size, pagination, external timeouts and decoded upload budgets. Negative tests before enabling relevant protected
writes; SD-A05/16–19/25/35 remain open.

<a id="section-09-media-file-security"></a>

## 09. Media & File Security

### Original upload settings

| Attribute | Original decision | Source line |
| --- | --- | --- |
| Supported product formats | JPEG, PNG, WebP | L7533 |
| Maximum image size | 10 MB | L7534 |
| Return evidence size | 5 MB per image | L7535 |
| Object naming | Generated immutable object keys | L7536 |
| File validation | File signature, decoded image, size and MIME | L7537 |
| Image processing | Sharp | L7538 |
| Image variants | Thumbnail, listing and product detail | L7539 |
| Metadata | PostgreSQL | L7540 |
| Private signed URL lifetime | 5 minutes | L7541 |
| Unattached uploads | Periodic cleanup | L7542 |

Product imagery, banners and brand assets may be public only after validation and approved publication. Return evidence,
inspection photos and settlement documents remain private. Use private temporary storage, generated immutable keys,
validate actual file signature, decoded image, size and MIME; process images with Sharp and publish approved derivatives
only. No uploaded SVG or arbitrary executable file formats in initial release. Metadata resides in PostgreSQL. No binary
image storage in application tables. Private access requires authorization to the specific attached resource before a
five-minute signed URL can be issued; do not log signed URLs. Expiry does not guarantee instant revocation of previously
issued URLs.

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
Preserve retention hold for unresolved cases (Section 11).

<a id="section-10-integration-business-integrity-security"></a>

## 10. Integration & Business Integrity Security

External events and internal job payloads are untrusted until verified. The selected mock payment adapter supports
local/CI testing; SSLCOMMERZ sandbox selected but not validated; Pathao sandbox and courier mock/manual operations.
Adapter
authentication or independent server-side verification must correlate the provider and merchant reference, order, amount
and currency before affecting business state. Preserve distinct genuine transactions; deduplicate repeated events. No
success inferred from redirect, timeout or an unverified payload. Exact callback semantics, response acknowledgement and
provider capability must be demonstrated in SPIKE-004. Manual evidence requires approved staff authority, not a bypass.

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

### Security consequences of the eight approved amendments

| Amendment | Required guard | Failure / exception handling |
| --- | --- | --- |
| CR-001 | Original 15-minute payment initiation window, 5-minute reconciliation, escalate after 60 minutes unresolved; no unsafe stock release or retry | Unknown is not failed; preserve late/excess verified funds; eligible recovery or refund; never reopen terminal cancelled order |
| CR-002 | COD confirmation expires after 24 elapsed hours only while unconfirmed | Release eligible unconfirmed allocation; retain confirmed order allocation |
| CR-003 | Manager-only packed cancellation; no handover, booking resolved and payment safe | Deny normal customer packed cancellation; preserve stock until safe |
| CR-004 | Eligible same-product equal-value exchange; successful inspection and replacement reservation | No premature allocation/dispatch; alternate or refund resolution if unavailable |
| CR-005 | Exact BDT arithmetic, original allocation, committed refund cap, transactional consistency | No over-refund or duplicate financial effect; unresolved obligation retained |
| CR-006 | Idempotent guest cart merge; current prices and eligibility | Preserve carts on failure; no duplicate addition or inventory reservation |
| CR-007 | Deny-by-default resource/action and MFA guards, independent privileged approval | Deny candidate grants and self-escalation; audit sensitive actions |
| CR-008 | Distinct recognition, collection and settlement evidence; immutable facts and adjustments | Do not treat delivery as settlement; preserve historical facts and later adjustment records |

### External interface security coverage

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

<a id="section-11-data-protection-audit-privacy"></a>

## 11. Data Protection, Audit & Privacy

Store hashed session/recovery credentials, encrypted MFA secret and appropriate protected financial references. Never
log passwords, session tokens, recovery credentials, payment PIN, raw personal addresses or unnecessary provider bodies.
Apply redaction at logger, errors, traces, audit projections and job payloads; preserve correlation identifiers.
Proposed allowlist and sentinel tests required. Audit application history is append-only at ordinary application level,
not cryptographic tamper-proof storage. Critical operation records identify accountable actor/system, action, resource,
timestamp and applicable reason; financial corrections preserve original facts and adjustments. No ordinary
update/delete path. Restrict audit search/export to approved scope.

### Original retention baseline (BRP owns policy)

| Data category | Original retention | Source line |
| --- | --- | --- |
| Expired guest carts | 30 days after inactivity | L5393 |
| Expired account-recovery credentials | Invalidated at expiry; remove unnecessary secret data | L5394 |
| Operational application logs | 30 days | L5395 |
| Security and business audit records | 180 days minimum in the demo | L5396 |
| Return evidence files | 90 days after case closure, unless required for unresolved issues | L5397 |
| Historical orders and financial records | Retained for demonstration lifecycle | L5398 |
| Backup snapshots | Rolling 7 daily and 4 weekly copies, subject to infrastructure feasibility | L5399 |

Authorized anonymization may remove unnecessary identity fields while preserving transaction identifiers, quantities and
financial facts. Deletion procedures, credential cleanup, hold processing and retention jobs need implementation review;
OI-008 remains partial. Demo retention is not verified legal retention. No real customer identities in public demo or
tests. Protect real infrastructure secrets even in a synthetic environment. See SD-A27/28/33/34.

### Identity persistence references (original principal columns, not executable schema)

| Table | Principal columns | Source line |
| --- | --- | --- |
| `users` | id, email_normalized, password_hash, status, email_verified_at | L6445 |
| `customers` | id, user_id, full_name, phone | L6446 |
| `staff_profiles` | id, user_id, display_name, status | L6447 |
| `roles` | id, code, name | L6448 |
| `permissions` | id, code, description | L6449 |
| `user_roles` | user_id, role_id, granted_by | L6450 |
| `role_permissions` | role_id, permission_id | L6451 |
| `sessions` | id, user_id, token_hash, audience, expires_at, revoked_at, mfa_verified_at | L6452 |
| `auth_tokens` | id, user_id, purpose, token_hash, expires_at, consumed_at | L6453 |
| `mfa_credentials` | id, user_id, encrypted_secret, verified_at | L6454 |
| `mfa_recovery_codes` | id, user_id, code_hash, consumed_at | L6455 |
| `privileged_approvals` | id, requested_by, approved_by, action, target_id, status | L6456 |

The source also requires unique normalized email, unique session token hashes, unique role/permission association pairs,
and different requester/approver. DBD adds proposed physical definitions and explicitly open lifecycle fields. No
migration or complete authentication schema is claimed here.

<a id="section-12-infrastructure-secrets-supply-chain"></a>

## 12. Infrastructure, Secrets & Supply Chain

Approved single-host baseline: Nginx ingress, Next.js web, NestJS API/worker, private PostgreSQL, off-host object
storage and encrypted backups, Docker Compose. No directly public database or worker ports. Single-host failure is a
known risk, not HA. Use distinct local/CI/staging/demo credentials and validate environment at startup. Commit
`.env.example` placeholders only; no real secrets in source, browser bundles, build logs or public fixtures. Source
includes DATABASE_URL, SESSION_SECRET, MFA_ENCRYPTION_KEY, SMTP/object storage credentials and SSLCOMMERZ credentials;
no selected secrets manager. Defaults PAYMENT_PROVIDER=mock, COURIER_PROVIDER=mock, LIVE_TRANSACTIONS_ENABLED=false.
Reject unsafe demo configuration. Use isolated reviewer environment or limited account, no shared unrestricted
administrator.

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

<a id="section-13-recovery-monitoring-incident-preparedness"></a>

## 13. Recovery, Monitoring & Incident Preparedness

### Original recovery targets

| Attribute | Original design target | Source line |
| --- | --- | --- |
| Database backup frequency | Daily | L7759 |
| Backup retention | 7 daily + 4 weekly copies | L7760 |
| Backup storage | Encrypted, off-host | L7761 |
| Object storage recovery | Versioning or recoverable copies | L7762 |
| RPO | ≤ 24 hours | L7763 |
| RTO | ≤ 4 hours | L7764 |
| Restore verification | Before release and periodic rehearsal | L7765 |

Restore with writes restricted, verified backup and compatible application version. Reconcile inventory/order/financial
facts, provider payment/refund outcomes and durable jobs; external transactions are not reversed by database restore.
Consider resurrected revoked sessions, credentials or old role assignments. Post-restore invalidation/key review is a
proposed safeguard; exact procedure and recovery authorization remain open. Do not resume unsafe writes until
reconciliation and security checks pass. Measure actual RPO/RTO and record evidence before release; configuration alone
is not attainment.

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
inventory mismatches, backup age and uptime. Proposed incident handling: restrict affected operations, preserve redacted
evidence, revoke compromised credentials, contain and remediate, reconcile financial/stock facts, retest and record
owner approval before reopening. Alert thresholds, recipients, escalation, backup key custody and operational runbook
remain pending. No claim of measured availability or recovery.

<a id="section-14-security-control-register-traceability"></a>

## 14. Security Control Register & Traceability

All 18 original control descriptions are reproduced verbatim as headings. Implementation plans and failure guards are
source-supported elaborations, not tested implementations or new permission grants. Owners denote responsible
components, not additional staff roles.

### SEC-001 — HTTPS, HSTS and secure cookie configuration

- **Owner:** Nginx, web/API
- **Effective control / design elaboration:** HTTPS and host-only Secure/HttpOnly/Lax cookies; HSTS; validate canonical
  host and trusted forwarded headers; no public DB/worker.
- **Failure guard:** Reject insecure public access or unsafe cookie/proxy configuration.
- **Traceability:** NFR-006/011; ADR-011
- **Required evidence (pending):** TLS/headers/cookie inspection and direct port/forwarding negative checks; SPIKE-008
- **Open implementation details:** HSTS directives, proxy trust, internal TLS and certificate renewal configuration.

### SEC-002 — Argon2id password storage

- **Owner:** Identity
- **Effective control / design elaboration:** Argon2id salted adaptive hash; benchmark workload on intended deployment;
  no plaintext or reversible passwords.
- **Failure guard:** Reject invalid credentials; never issue session.
- **Traceability:** FR-001/004/008; NFR-007
- **Required evidence (pending):** Hash/verify/recovery tests; no password leakage; SPIKE-006
- **Open implementation details:** Algorithm parameters, rehash policy and concurrency budget.

### SEC-003 — Staff MFA and hashed recovery codes

- **Owner:** Identity / Access Control
- **Effective control / design elaboration:** Staff TOTP; encrypted seed and hashed one-time recovery codes; challenge
  cannot authorize staff actions before required MFA.
- **Failure guard:** Deny insufficient assurance; keep challenge restricted.
- **Traceability:** FR-082/085; NFR-016; AUTH-007; ADR-013
- **Required evidence (pending):** Enrollment, challenge, replay/recovery, revocation and reset tests; SPIKE-006
- **Open implementation details:** Exact assurance scope, enrollment and recovery authority, anti-replay strategy.

### SEC-004 — Server-side RBAC and ownership enforcement

- **Owner:** API guards, application commands
- **Effective control / design elaboration:** Separate audiences; current session/account and permission,
  ownership/field scope, state and transactional guards; deny candidates.
- **Failure guard:** Deny missing grant, scope or invalid state; roll back unsafe mutation.
- **Traceability:** FR-040/041/084/085; AUTH-001–010; CR-007
- **Required evidence (pending):** AC-018–020/034, SA-TC-015/018; negative route/resource/action tests
- **Open implementation details:** Field projections, candidate decisions and revocation/commit ordering.

### SEC-005 — CSRF protection on cookie-authenticated mutations

- **Owner:** API / browser
- **Effective control / design elaboration:** Independent CSRF on cookie-authenticated mutations; origin/credential
  handling; no provider exemption except separately authenticated callback context.
- **Failure guard:** Reject invalid CSRF before mutation.
- **Traceability:** NFR-009; API-A08
- **Required evidence (pending):** Missing/mismatched token, foreign origin, legitimate mutation, callback verification
- **Open implementation details:** Exact CSRF mechanism, token issuance/rotation and allowed origins.

### SEC-006 — Parameterized database queries

- **Owner:** Persistence
- **Effective control / design elaboration:** Parameterized ORM and SQL; allowlist dynamic sort/filter identifiers; no
  user SQL interpolation.
- **Failure guard:** Reject unsupported query inputs; do not execute interpolated SQL.
- **Traceability:** NFR-009; ADR-006
- **Required evidence (pending):** Code review and hostile-input regression against PostgreSQL
- **Open implementation details:** Raw-query helper review and query bounds.

### SEC-007 — DTO validation and explicit allowed fields

- **Owner:** API DTO boundary
- **Effective control / design elaboration:** Validate type, size, format, explicit allowed fields, integer bounds;
  reject or safely handle unknown fields; no mass assignment.
- **Failure guard:** Reject invalid or disallowed fields before writes.
- **Traceability:** NFR-009; FR-030/085; API-A34
- **Required evidence (pending):** Invalid inputs, privilege/status fields, settings key swapping; no mutation
- **Open implementation details:** Exact DTO behavior and limits per endpoint.

### SEC-008 — Output escaping and safe rich-text rendering

- **Owner:** Web / content / API
- **Effective control / design elaboration:** Output escaping, safe rich-text rendering, sanitized public content and
  safe URL policy.
- **Failure guard:** Reject or safely render unsafe content.
- **Traceability:** NFR-009; FR-094
- **Required evidence (pending):** Stored/reflected markup safe rendering, unsafe link rejection
- **Open implementation details:** Rich-text allowed subset and sanitizer selection.

### SEC-009 — Content Security Policy and security headers

- **Owner:** Nginx / Next.js / API
- **Effective control / design elaboration:** CSP and security headers; frame controls, content-type handling and safe
  error responses as proposed; reconcile sandbox redirect/image needs.
- **Failure guard:** Block unsafe rendering/configuration; validate legitimate integration compatibility.
- **Traceability:** NFR-009; EIR-001/004
- **Required evidence (pending):** Header inspection and normal storefront/checkout/admin compatibility
- **Open implementation details:** CSP directives, nonce/hash strategy, rollout and exceptions.

### SEC-010 — Rate limiting and abuse detection

- **Owner:** API edge / identity / media
- **Effective control / design elaboration:** Rate limits and abuse detection for auth/recovery/guest access, checkout
  and uploads; bounded resource use.
- **Failure guard:** Throttle or reject abusive requests without private disclosure.
- **Traceability:** NFR-010; §5.33
- **Required evidence (pending):** Burst and sustained limits, generic response, legitimate recovery, timeout/load tests
- **Open implementation details:** Thresholds, key strategy, shared persistence/cleanup, trusted proxy behavior.

### SEC-011 — Provider event authentication and verification

- **Owner:** Integration adapters / finance
- **Effective control / design elaboration:** Authenticate or independently verify external event; bind
  merchant/provider/order/currency/amount; deduplicate; preserve late/excess funds; do not infer from redirect.
- **Failure guard:** Do not commit unverified financial success; reconcile uncertainty.
- **Traceability:** NFR-014; FR-034/035/037; CR-001; EIR-001/002
- **Required evidence (pending):** Forged, duplicate, mismatch, lost response, unknown/late event tests; SPIKE-004
- **Open implementation details:** Exact provider signing/validation/ACK, unsupported live adapter disabled.

### SEC-012 — Secret management and credential rotation

- **Owner:** Runtime and CI
- **Effective control / design elaboration:** Secrets out of source/logs/client bundles; environment validation;
  purpose-specific credentials and controlled rotation.
- **Failure guard:** Fail closed on missing/unsafe configuration; revoke exposed credentials.
- **Traceability:** NFR-012/013; §5.44
- **Required evidence (pending):** Secret scan, missing/unsafe configuration startup failure, rotation drill
- **Open implementation details:** Secret storage, access, rotation and incident owner procedure.

### SEC-013 — Safe media validation and private storage

- **Owner:** Media / object storage
- **Effective control / design elaboration:** Private temporary upload, validate signature/decoded type/size; only
  processed approved public product media; scoped private signed reads.
- **Failure guard:** Reject invalid object; deny unauthorized read/publication.
- **Traceability:** EIR-004; NFR-047; §5.39
- **Required evidence (pending):** File validation, cross-order URL access, signed expiry, orphan cleanup; SPIKE-007
- **Open implementation details:** Document types/limits, decoded pixel bounds, metadata handling, upload completion binding.

### SEC-014 — Sensitive-data redaction in logs

- **Owner:** Pino / audit / jobs
- **Effective control / design elaboration:** Redact credentials, raw addresses and unnecessary PII across logs, errors,
  provider bodies and job payloads; correlation identifiers retained.
- **Failure guard:** Prevent sensitive log emission; remediate any leakage.
- **Traceability:** NFR-013/040/047; DR-012
- **Required evidence (pending):** Inspect success/error/log/trace payloads using synthetic sensitive sentinels
- **Open implementation details:** Redaction fields, access retention, alert destination.

### SEC-015 — Dependency and container security scanning

- **Owner:** CI/CD
- **Effective control / design elaboration:** Dependency, secret and container scanning before release; assess findings;
  no unresolved known high/critical exploitable issues.
- **Failure guard:** Block release on unresolved known exploitable high/critical findings.
- **Traceability:** NFR-015/038; ADR-024
- **Required evidence (pending):** CI reports and triage evidence, reproducible build provenance
- **Open implementation details:** Scanner selection, policy, false-positive process and artifact signing if adopted.

### SEC-016 — Append-only application audit history

- **Owner:** Audit / persistence
- **Effective control / design elaboration:** Application-level append-only audit; identify actor or system/job, action,
  resource and timestamp; preserve adjustments; no ordinary mutation route.
- **Failure guard:** Deny ordinary audit modification; preserve attributable facts.
- **Traceability:** FR-088/099; DR-012/013; AUTH-009
- **Required evidence (pending):** AC-029/020, unauthorized edit/delete negative tests, evidence completeness
- **Open implementation details:** Audit event fields, persistence grants, denial audit and retention implementation.

### SEC-017 — Encrypted backups and least-privilege database roles

- **Owner:** DB / backups / operations
- **Effective control / design elaboration:** Encrypted off-host backup; least-privilege DB roles; daily backup, restore
  rehearsal and business reconciliation.
- **Failure guard:** Keep recovery restricted until verified; do not claim RPO/RTO without exercise.
- **Traceability:** NFR-042–045; ADR-026; DR-013
- **Required evidence (pending):** Role privilege tests, restore and reconcile evidence; RPO ≤24h, RTO ≤4h measured
- **Open implementation details:** Credential partition, key custody, object restore and incident runbook.

### SEC-018 — Demo/live environment isolation

- **Owner:** Configuration / deployment
- **Effective control / design elaboration:** Mock/sandbox only; no live payment/dispatch, synthetic data; isolated
  reviewer or limited account; fail closed on unsafe environment.
- **Failure guard:** Block unsafe demo startup or public privileged exposure.
- **Traceability:** NFR-046; DR-014; EIR-006; §5.44
- **Required evidence (pending):** Unsafe config startup denial, fixture inspection, reviewer scope and reset isolation
- **Open implementation details:** Hosting controls, reviewer provisioning, reset procedure and credential segregation.

<a id="section-15-security-verification-release-gates"></a>

## 15. Security Verification & Release Gates

### Original acceptance and critical analysis test anchors

Select security-related original AC and SA-TC rows below without claiming execution. Full AC/SA-TC inventories remain in
SRS and Test Specifications. New test ideas are planning references, not executed results.

| ID | Scenario | Expected result | Source line |
| --- | --- | --- | --- |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details | L3336 |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible | L3337 |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded | L3338 |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved | L3347 |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied | L3352 |

| ID | Scenario | Expected result | Source line |
| --- | --- | --- | --- |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded | L5517 |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released | L5518 |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected | L5525 |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated | L5526 |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected | L5527 |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable | L5529 |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied | L5530 |

### Technical validation dependencies

Preserve the original selected security-relevant spike outcomes. Other spikes still apply to relevant business integrity
and platform compatibility. All eight remain planned until actual evidence is recorded.

| ID | Experiment | Success condition | Source line |
| --- | --- | --- | --- |
| SPIKE-001 | Node, Next.js, NestJS, Prisma compatibility | All packages build and run together | L8118 |
| SPIKE-002 | PostgreSQL concurrent reservations | No overselling in concurrent test | L8119 |
| SPIKE-003 | Shared transaction context | Order and inventory roll back together | L8120 |
| SPIKE-004 | SSLCOMMERZ sandbox | Initiation, validation and applicable refund queries work | L8121 |
| SPIKE-005 | Durable job recovery | Safe worker restart after interrupted operation | L8122 |
| SPIKE-006 | Authentication and MFA | Secure login, revocation and role enforcement | L8123 |
| SPIKE-007 | Object storage | Validated public/private media workflow | L8124 |
| SPIKE-008 | Docker deployment | All containers start, communicate and pass health checks | L8125 |

| Stage | Evidence gate (proposed) | Failure handling |
| --- | --- | --- |
| Foundation | Environment validation, secret scan, safe mock configuration, private ports, dependencies pinned and verified | Stop unsafe bootstrap; SPIKE-001/008 and BL-008 |
| Identity before protected operations | SPIKE-006: valid issue/expiry/revoke, MFA enrollment/challenge/recovery, role/ownership negative tests, candidate actions denied | Keep affected protected surface private/disabled; resolve approver and lifecycle gaps |
| Catalog and media | Safe publication, DTO/SQL/HTML, private evidence and signed URL checks; SPIKE-007 | Do not expose unsafe upload/publication or private files |
| Checkout and finance | SPIKE-002/003/004/005: concurrency, idempotency, forged/duplicate events and unknown outcomes, refund cap | Pause affected feature, preserve reservations/obligations; no fake paid states |
| Fulfillment and after-sales | Evidence guards, cancellation race, return quantities, scope and refund authorization | Deny unresolved actions; resolve grant and contract explicitly |
| Release candidate | Security scanning + manual checks, all critical E2E, recovery exercise, config/role audit, no unresolved known exploitable high/critical findings | Block release; document evidence and remediate/retest |
| Public demo | Synthetic records only, live disabled, limited reviewer or isolated admin, no private cache/secret exposure; deployment smoke tests | Do not expose incomplete admin or unsafe integration |

### Planned negative verification scenarios

Use Vitest, real PostgreSQL, Supertest, Playwright, mock/sandbox contract tests and CI scanning as approved. No new tool
selection is asserted. Include failed and concurrent behavior, not only happy path. Proposed test areas below are to be
refined into executable cases; actual outcomes remain pending.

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

<a id="section-16-open-decisions-residual-risks"></a>

## 16. Open Decisions & Residual Risks

IDs SD-Axx are security-design finding identifiers. `Source-resolved` means the approved source gives a constraint;
implementation evidence is still pending. `Open` means the mechanism/decision remains to be finalized before affected
slice, not that the control can be omitted. `Deferred` means outside portfolio commercial scope. Severity is design
impact, not actual observed exploitability. No proposed mitigation grants a new role or changes a business requirement.

| ID | Potential severity | Status | Finding | Proposed resolution / guard | Reference and gate |
| --- | --- | --- | --- | --- | --- |
| SD-A01 | High | Source-resolved | Session architecture drift toward JWT | Preserve ADR-011 opaque server sessions and separate audiences; no JWT migration | SEC-001/004; SPIKE-006 |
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
| SD-A14 | Critical | Source-resolved | Candidate role grants mistaken for approved | Deny 19 unresolved candidate actions; decompositions do not add authority; explicit owner decisions before slice | SEC-004; AUT §14 |
| SD-A15 | High | Open | Field-level projections for staff/customer and audit/report exports | Define allowed list/detail/export/attachment fields, prevent nested ID and key substitution | SEC-004/007/014; A08-05/09/26 |
| SD-A16 | High | Open | DTO validation and dynamic query allowlist details | Finalize explicit fields, nested validation, size/bounds, safe error codes and parameterized SQL | SEC-006/007; API-A13/34 |
| SD-A17 | High | Open | Rich-text and URL rendering policy unspecified | Choose safe allowed subset and sanitize; verify public/administrative display | SEC-008; FR-094 |
| SD-A18 | High | Open | CSP/HSTS/security-header concrete configuration missing | Define header policy and rollout; validate against allowed external resources | SEC-001/009; SPIKE-008 |
| SD-A19 | High | Open | Abuse limits, trusted IP and resource budgets undefined | Per-action thresholds, rate key/store, quotas, backoff, bounded body/page/decode; measure | SEC-010/013; API-A40 |
| SD-A20 | Critical | Open | Provider authentication and callback contract unverified | Sandbox spike validates exact fields, reference correlation and trusted verification; live disabled | SEC-011; API-A19; SPIKE-004 |
| SD-A21 | Critical | Source-resolved | Timeout, duplicate and late payment risk | Preserve CR-001 safe reconciliation and refund obligations; no blind retries | SEC-011/016; BRP/WFS |
| SD-A22 | High | Open | Worker/system command authority and job payload trust | Narrow allowlist, lease/fencing, validated command data and audit; no staff RBAC shortcut | SEC-004/011; A08-27; SPIKE-005 |
| SD-A23 | High | Open | Private evidence upload/attachment/read contract missing | Scope upload, validate object and ownership, issue short-lived reads; keep candidate grants denied | SEC-013; API-A27; SPIKE-007 |
| SD-A24 | High | Open | Image resource abuse and private document policy unspecified | Define decoded limits, allowed document types, metadata/disposition and cleanup; do not enable arbitrary files | SEC-013; §5.39 |
| SD-A25 | High | Open | Private cache, SSR context and search indexing leakage | No shared private cache; authorize every SSR/API read, publish-only sitemap; test | SEC-004/008; NFR-050 |
| SD-A26 | High | Open | Secrets storage/key lifecycle and credential rotation | Define custody, scoped access, rotation and emergency revocation; no secrets in code or client | SEC-012; §5.44 |
| SD-A27 | High | Open | Redaction scope across provider bodies/logs/jobs/errors | Define allowlisted logging, correlation, access and synthetic sentinel tests | SEC-014; NFR-013/047 |
| SD-A28 | High | Open | Audit integrity and data-access filters implementation missing | Append-only app behavior, separate audit permissions, scoped reads and transactional attribution | SEC-016; A08-26; DR-012/013 |
| SD-A29 | High | Open | CI scan tooling, triage and release evidence unspecified | Select tools and gate exploitable high/critical findings; no unverified pass or exception | SEC-015; NFR-015/038 |
| SD-A30 | High | Open | DB runtime, worker, migration and backup grants not finalized | Design least privilege and verify roles; separate SQL grants from staff roles | SEC-017; DBD |
| SD-A31 | High | Open | Recovery key custody and session revocation after restore | Rehearse encrypted off-host restore, restrict writes, reconcile external facts, define credential invalidation | SEC-017; NFR-042–045 |
| SD-A32 | Critical | Source-resolved | Demo accidentally uses live transactions or shared super-admin | Fail closed on unsafe config, mock/sandbox only, synthetic records, restricted reviewer; no public early admin | SEC-018; EIR-006 |
| SD-A33 | High | Open | Retention/anonymization procedure and evidence cleanup incomplete | Implement source demo defaults with hold for unresolved cases, preserve financial facts; commercial rules deferred | NFR-048; OI-008 |
| SD-A34 | High | Deferred | Commercial compliance and live provider validation | Separate pre-commercial legal/payment/privacy/retention review; no compliance claim | OI-002/003/012; EIR-006 |
| SD-A35 | High | Open | Health/monitoring and incident response detail insufficient | Minimal public health; authorized diagnostics; alert ownership, credential compromise response and runbook | SEC-014/017; API-A40 |
| SD-A36 | Critical | Open | No executed security/release evidence | Run slice tests, negative permission matrix, scans, provider and recovery verification; block public release on applicable failures | NFR-015/016/036/045; Phase 07 |

### Resolution ownership and stage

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

- Owner/security: initial privileged bootstrap; exact privileged-role set and independent approver; all unapproved AUT
  candidate actions; MFA reset/recovery authority; field/setting scopes. No candidate grant is approved by accepting
  this blueprint.
- Identity implementation / SPIKE-006: Argon2id parameters; cookie/session names, idle/absolute persistence and
  rotation; token digest and one-time binding; TOTP replay protection, code consumption and recovery; CSRF and
  rate-limit mechanisms; guest order proof; revocation concurrency. Do not finalize unsupported values in this document.
- Integration/media / SPIKE-004/005/007: verified provider callback semantics, job command scope and recovery, private
  asset formats/ownership/limits, storage policy and signed URL issuance; no assumption of live capability.
- Deployment / SPIKE-008 and operations: TLS/HSTS/CSP configuration, ingress trust, secret custody, DB roles, health
  access, log retention cleanup, backup keys, post-restore security and monitoring/incident procedures.
- OI-008 technical retention is partly resolved; commercial legal obligations and actual merchant/courier contracts
  remain deferred (OI-002/003/012). External verification, runtime evidence and release readiness are not achieved by
  documentary approval.

No new business requirement or permission assignment is proposed as operative. Suggested technical elaboration is
source-supported where possible, otherwise explicitly a candidate. Do not change existing priorities or narrow the
mandatory scope to avoid security gaps. Resolve applicable open items before implementing/enabling the relevant
protected operation; preserve formal change control if a decision changes requirements.

<a id="section-17-change-governance-approval"></a>

## 17. Change Governance & Approval

Any change to security requirements, business rules, role authority or integration scope requires impact review and
appropriate owner approval. Record affected requirement IDs, control IDs, threat scenarios, state/data/API changes,
verification and target release. Candidate technical mechanisms may be refined in the appropriate slice; do not silently
change approved business or authorization behavior. Document 19 owns the living decision/risk register; actual evidence
belongs to test and operations artifacts. This document owns security-specific control design, not duplicated schema,
endpoints or permission matrix.

| Approval item | Status |
| --- | --- |
| Original Phases 01–07 baseline | Approved per project owner |
| Documents 01–11 | Approved in conversation |
| Security blueprint | Approved in conversation |
| Final SHAAJ-SEC-001 v1.0 artifact | Approved |
| Unresolved candidate permission grants | Unapproved, non-operative |
| Security tests, scan, provider and deployment evidence | Pending |
| Commercial compliance and live operation | Not validated |

No new binding business requirement, technology choice, permission assignment or live provider capability is asserted.
Diagrams are logical reconstructions; exact syntax/rendering and runtime behavior are not evidence of a deployed system.
Owner approval of the final artifact does not authorize unresolved grants or waive release gates.

<a id="section-appendix-a-source-traceability"></a>

## Appendix A — Source Traceability

| Source | Relevant material | Use in Document 12 |
| --- | --- | --- |
| SHAAJ.md §§3.11, 3.21, 3.25–3.31 (L2450–3100) | Identity, admin, NFR security, reliability, privacy and recovery | Requirements reference; use effective SRS |
| §§3.33–3.38 (L3184–3352) | EIR, DR, acceptance criteria | Interfaces, data boundaries, planned tests |
| §§4.43–4.44 (L5074–5168) | Permission matrix, authorization decision sequence, AUTH rules | AUT owns grants; security consumes rules |
| §§4.45–4.51 (L5170–5404) | Financial reconciliation, expiry, retention/anonymization | BRP/WFS own business behavior |
| §5.17 (L6440–6465) | Identity and access control table register | DBD owns physical schema |
| §§5.30–5.33 (L7206–7338) | Session, guest access, authorization layers, STRIDE and SEC | Primary security source |
| §§5.34–5.38 (L7339–7504) | Payment, courier, refund, jobs/events | Trusted evidence and command identity |
| §§5.39–5.41 (L7505–7580) | Media validation, search and caching | Public/private data separation |
| §§5.43–5.50 (L7611–7815) | Network, environments, configuration, CI, logs, backup, tests | Deployment and verification controls |
| §§5.52–5.56 (L8012–8155) | ADRs, risk, spikes, OI and traceability | Reference decisions; not duplicate ADR register |
| Phase 06 §§6.37–6.38, accessibility discussion (L9936–10141) | Staff MFA setup/challenge, password manager and code paste | Security UX, not visual spec |
| Phase 07 §§7.8, 7.38–7.40, 7.51–7.52 | Private early slice, QA and release gates | Public security gates and evidence |
| Approved docs/02-requirements/srs.md | Effective requirements, amendments, open issues and AC | Normative requirements |
| Approved docs/03-system-analysis/authorization.md §§03–14 | Current grants, proof binding, 19 candidate actions | No permission widening |
| Approved docs/04-architecture/software-design.md §§08–16 | Module boundaries, session architecture, job and deployment gaps | Technical context |
| Approved docs/04-architecture/database-design.md §§4, 17–19 | Credential schemas, retention, data classification and DB gaps | Persistence contract links |
| Approved docs/04-architecture/api-design.md §§04, 12–15 | Logical contracts, EP-G gaps, API-A findings | API contract links; unresolved DTOs remain open |
| Approved business-rules.md, workflows.md, use-cases.md | Eligibility, state guards, after-sales, audit and failure paths | Referenced rather than duplicated |

### Original security control anchors

| ID | Source line | Effective specification |
| --- | --- | --- |
| SEC-001 | L7316 | Section 14 |
| SEC-002 | L7317 | Section 14 |
| SEC-003 | L7318 | Section 14 |
| SEC-004 | L7319 | Section 14 |
| SEC-005 | L7320 | Section 14 |
| SEC-006 | L7321 | Section 14 |
| SEC-007 | L7322 | Section 14 |
| SEC-008 | L7323 | Section 14 |
| SEC-009 | L7324 | Section 14 |
| SEC-010 | L7325 | Section 14 |
| SEC-011 | L7326 | Section 14 |
| SEC-012 | L7327 | Section 14 |
| SEC-013 | L7328 | Section 14 |
| SEC-014 | L7329 | Section 14 |
| SEC-015 | L7330 | Section 14 |
| SEC-016 | L7331 | Section 14 |
| SEC-017 | L7332 | Section 14 |
| SEC-018 | L7333 | Section 14 |

### Source-preservation note

Original STRIDE, NFR, AUTH, session, upload, retention, recovery, schema and selected verification rows have their
original source anchors adjacent to the relevant section. Blueprint-derived TH and SD-A identifiers are design analysis,
not original source identifiers. Source line references are historical, not links to executable code.

<a id="section-appendix-b-verification-reference-index"></a>

## Appendix B — Verification Reference Index

| Reference | Evidence owner / future artifact | Status |
| --- | --- | --- |
| SEC-001–018 | Section 14; executable unit/integration/E2E and CI checks | Planned |
| NFR-006–016 | SRS; security verification reports | Planned |
| AUTH-001–010 | AUT; permission-negative tests | Planned |
| AC-018–020, AC-029, AC-034 | SRS; test specifications | Planned |
| SA-TC-005/006/013–015/017/018 | System analysis; test specifications | Planned |
| SPIKE-001–008 | Development plan and actual spike evidence | Planned |
| TH-001–024, SD-A01–36 | Sections 3/16; risk/decision and verification evidence | Pending |
| EIR-001–006 and CR-001–008 | SRS/API/WFS; adapter contract and business integrity tests | Planned |

### Supporting effective requirements (reference index)

The following are selected cross-cutting references, not a replacement SRS register. FR-084/085 are effective CR-007
statements; other amendments remain applicable to their business domains. All 171 requirements remain in scope according
to their original priorities and applicability.

| Type | Relevant requirement identifiers (SRS v1.1) |
| --- | --- |
| FR | FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-025, FR-028, FR-030, FR-033, FR-034, FR-035, FR-036, FR-037, FR-039, FR-040, FR-041, FR-046, FR-055, FR-058, FR-060, FR-063, FR-077, FR-080, FR-082, FR-083, FR-084, FR-085, FR-086, FR-088, FR-089, FR-094, FR-099 |
| NFR | NFR-017, NFR-018, NFR-019, NFR-020, NFR-021, NFR-022, NFR-028, NFR-035, NFR-036, NFR-037, NFR-038, NFR-040, NFR-041, NFR-042, NFR-043, NFR-044, NFR-045, NFR-046, NFR-047, NFR-048, NFR-050 |
| EIR | EIR-001, EIR-002, EIR-003, EIR-004, EIR-005, EIR-006 |
| DR | DR-005, DR-006, DR-007, DR-011, DR-012, DR-013, DR-014, DR-015 |

**End of specification.**
