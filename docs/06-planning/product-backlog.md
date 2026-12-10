# SHAAJ — Product Backlog

**Document ID:** SHAAJ-PBL-001  
**Version:** 1.0  
**Document group:** 18 of 21 foundational groups  
**Owner:** Project Owner / solo developer  
**Status:** Approved · [approval register](../../README.md#section-approved-documentation-baseline).
**Repository path:** `docs/06-planning/product-backlog.md`  
**Language:** English

## Contents

- [00. Document Control](#section-00-document-control)
- [01. Backlog Scope and Governance](#section-01-backlog-scope-and-governance)
- [02. Epic Register](#section-02-epic-register)
- [03. Foundation and Identity](#section-03-foundation-and-identity)
- [04. Catalog, Inventory and Storefront](#section-04-catalog-inventory-and-storefront)
- [05. Checkout, Payment and Orders](#section-05-checkout-payment-and-orders)
- [06. Fulfillment, After-sales and Finance](#section-06-fulfillment-after-sales-and-finance)
- [07. Administration and Quality](#section-07-administration-and-quality)
- [08. Post-MVP Enhancements](#section-08-post-mvp-enhancements)
- [09. Dependency and Release Reconciliation](#section-09-dependency-and-release-reconciliation)
- [10. Refinement and Estimation](#section-10-refinement-and-estimation)
- [11. Execution and Quality Gates](#section-11-execution-and-quality-gates)
- [12. Traceability and Open Decisions](#section-12-traceability-and-open-decisions)
- [13. Approval and Maintenance](#section-13-approval-and-maintenance)
- [Appendix A — Source Reconciliation and Audit](#section-appendix-a-source-reconciliation-and-audit)

<a id="section-00-document-control"></a>

## 00. Document Control

This document is the stable initial work register for Phase 08, built from the approved Phase 07 planning baseline and
Product Backlog blueprint. It defines all original epic and backlog records, their source-supported refinement,
acceptance outcomes, proposed dependency slices and verification references. No implementation, repository setup, issue
creation, test execution or new approval is implied. Original source fields (EP ID/title/primary scope, BL
ID/title/priority and the ten optional FR cells) are distinguished from derived planning fields throughout.
Source-supported criteria below are intended for refinement and acceptance review; they cannot supersede authoritative
product requirements, approve a candidate staff grant, settle a wire contract, or change a technical decision. The final
document requires separate owner approval.

### Authority and maintenance boundaries

| Authority | Relative location from this file | Responsibility |
| --- | --- | --- |
| Original conversation | `SHAAJ.md` (source archive, physical line references in Appendix A) | Original Phase 07 registers, estimates, task examples and decisions |
| Charter, BRD, BRP | [Product documents](../01-product/) | Scope, business goals, effective rules |
| SRS v1.1 | [SRS](../02-requirements/srs.md) | Effective FR/NFR/DR/EIR, AC and CR scope |
| SAD, UCS, WFS, AUT | [System analysis](../03-system-analysis/) | Use cases, invariants, workflows, authority and ownership |
| SDD, DBD, API, SEC, ADR | [Architecture](../04-architecture/) | Technical design and unresolved contracts, security gates and decisions |
| ENG | [Engineering standards](../04-architecture/engineering-standards.md) | Engineering workflow, DoR/DoD, verification, issue template |
| UXD, DS | [Design](../05-design/) | Screen behavior, accessibility, visual tokens and components |
| PMP | [Development plan](development-plan.md) | Authoritative estimates, milestones, capacity, iteration plans, dependencies |
| Risk and verification | [Risk and Decision Register](risk-and-decisions.md), [Requirements Traceability Matrix](../02-requirements/traceability-matrix.md), [Test Plan](../07-quality/test-plan.md) | Check open decisions, follow requirement mappings and identify the verification evidence to collect. |

Maintain the stable source register here; once GitHub Issues and Projects are configured, maintain live statuses, task
estimates, iteration assignment, PR links and evidence there only. Update requirements/architecture in their
authoritative specifications, not duplicated narratives in the backlog. The reverse association index is derived from
item records, not a second authority. Regenerate or reconcile it when an approved mapping changes. Cross-link shared
tasks rather than count hours twice.

<a id="section-01-backlog-scope-and-governance"></a>

## 01. Backlog Scope and Governance

| Work classification | Original backlog count | Effective SRS FR count | Release disposition |
| --- | ---: | ---: | --- |
| Must | 91 | 86 | Mandatory project scope and applicable quality/release gates for v1.0 |
| Should | 7 | 11 | Deferred v1.1 enhancements |
| Could | 3 | 3 | Deferred v1.2 enhancements |
| Total | 101 | 100 | 20 epics, 101 work items; not one-to-one FR mapping |

All 50 NFRs, 15 DRs and 6 EIRs remain applicable to enabled scope as defined by SRS. The backlog includes engineering,
design, QA, release and documentation as well as features; 91 Must items do not mean 91 mandatory FRs. No loyalty/POS or
live-commerce scope is added. Bangladesh-only simulated D2C portfolio system, synthetic records, mock/manual courier,
mock payment and SSLCOMMERZ sandbox only. Keep mandatory policy content and financial data facts separate from optional
CMS, promotions and reporting. Prioritize dependency-ready mandatory work. A high-level item may be split into multiple
child issues; the same child can contribute to multiple requirements without duplicated hours. Formal change control is
required to change scope or original priorities; rolling-wave refinement can adjust execution sequence without such
changes.

Hierarchy: initiative → epic → feature → user story → development task → test case. Stable EP/BL identifiers support
issue/PR references. No live statuses or per-item hours are inferred. For BL-001, the
[approval register](../../README.md#section-approved-documentation-baseline) lists all 21 approved documents. Owner
acceptance of the I01-001 closeout still needs a record.

<a id="section-02-epic-register"></a>

## 02. Epic Register

Original epic IDs, titles and primary scope below are verbatim; primary BL assignments and release mix are
source-supported proposals. Shared work is cross-linked by requirements, gates and dependencies. Each BL has exactly one
proposed primary epic.

| Epic ID | Original title | Original primary scope | Proposed primary BL assignments | M/S/C | Source |
| --- | --- | --- | --- | --- | --- |
| EP-001 | Project Foundation | Repository, Docker, CI, database setup | BL-001, BL-002, BL-003, BL-004, BL-005, BL-006, BL-007, BL-008 | 8/0/0 | L11053 |
| EP-002 | Design System | Design tokens, components and outstanding high-fidelity screens | BL-009, BL-010 | 2/0/0 | L11054 |
| EP-003 | Identity & Access | Customer authentication, staff access, MFA, RBAC | BL-011, BL-012, BL-013, BL-014, BL-015, BL-016, BL-017, BL-092 | 7/1/0 | L11055 |
| EP-004 | Product Catalog | Products, categories, collections, variants, media | BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-024 | 7/0/0 | L11056 |
| EP-005 | Inventory Management | Stock receiving, reservation, adjustments, movements | BL-025, BL-026, BL-027, BL-028, BL-029, BL-093 | 5/1/0 | L11057 |
| EP-006 | Storefront | Homepage, listing, search, filters, product details | BL-030, BL-031, BL-032, BL-033, BL-034, BL-035, BL-036, BL-101 | 7/0/1 | L11058 |
| EP-007 | Shopping Cart | Guest cart, account cart, validation, merging | BL-037, BL-038, BL-039, BL-099 | 3/0/1 | L11059 |
| EP-008 | Checkout | Address, delivery charges, quote, atomic order placement | BL-040, BL-041, BL-042, BL-043, BL-044 | 5/0/0 | L11060 |
| EP-009 | Payment Management | COD, online payment, verification, reconciliation | BL-045, BL-046, BL-047, BL-048, BL-049, BL-050, BL-051 | 7/0/0 | L11061 |
| EP-010 | Order Management | Confirmation, cancellation, lifecycle and history | BL-052, BL-053, BL-054, BL-055, BL-056, BL-057 | 6/0/0 | L11062 |
| EP-011 | Fulfillment | Courier booking, dispatch, delivery and tracking | BL-058, BL-059, BL-060, BL-061 | 4/0/0 | L11063 |
| EP-012 | After-sales | Return requests, inspection and exchange | BL-064, BL-065, BL-066, BL-067, BL-068, BL-069, BL-070 | 7/0/0 | L11064 |
| EP-013 | Finance | Refunds, collections and settlements | BL-062, BL-071, BL-072, BL-073 | 4/0/0 | L11065 |
| EP-014 | Administration | Staff, customers, permissions and settings | BL-074, BL-075, BL-076, BL-094 | 3/1/0 | L11066 |
| EP-015 | Content & Marketing | Policies, banners, campaigns and coupons | BL-077, BL-095, BL-096, BL-097 | 1/3/0 | L11067 |
| EP-016 | Reports & Analytics | Dashboard metrics and reporting | BL-098, BL-100 | 0/1/1 | L11068 |
| EP-017 | Reliability & Security | Jobs, audit, observability, security controls | BL-063, BL-078, BL-079, BL-080, BL-081, BL-082, BL-087 | 7/0/0 | L11069 |
| EP-018 | Quality Assurance | Functional, integration, E2E, performance and accessibility tests | BL-083, BL-084, BL-085, BL-086 | 4/0/0 | L11070 |
| EP-019 | Deployment | Staging, demo environment and recovery | BL-088, BL-089 | 2/0/0 | L11071 |
| EP-020 | Documentation & Portfolio | Developer documentation and professional case study | BL-090, BL-091 | 2/0/0 | L11072 |

### Item record conventions (Sections 03–08)

- Source and priority are exact. The epic and milestone/release emphasis are proposed full-acceptance associations, not
  original per-item assignments or dates. Source FR cell appears only on BL-092–101; an absent original FR column does
  not mean no applicable FR.
- Trace order is FR; NFR; DR; EIR, followed by UC and original AC anchors. An em dash means no specific association
  assigned. CR, SA-TC, API gap and slice links guide refinement. UC links are based on requirement intersections and may
  cover only part of a UC. BR/INV chains must be checked in BRP/SAD/WFS during refinement and full RTM, not guessed.
- The listed acceptance criteria and scenarios are source-supported elaborations (not verbatim source AC). Apply
  authoritative effective AC and all applicable requirements, permission, state, transaction and privacy guards. Deny
  all 19 unresolved candidate grants; a BL assignment does not authorize an action. Where an exact design is open,
  resolve it before affected execution; no assumed new route, DTO or permission.
- Evidence targets below are prospective, not test results. Link the actual issue, PR, applicable automated
  test/negative case, screenshots or operational evidence and decisions in the board. All items require applicable ENG
  DoR/DoD/QG. No estimates or status fields are assigned here, apart from original representative task estimates in §10.
  Dependency links denote relevant slices, not whole-item completion; §09 controls overlapping work.

<a id="section-03-foundation-and-identity"></a>

## 03. Foundation and Identity

### BL-001 — Consolidate SRS v1.1 and approved amendments

- **Original baseline:** L11084; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-034, NFR-039.
- **Acceptance criteria (source-supported):** Confirm consolidated SRS v1.1 and CR-001–008, approved foundational
  documents and root index; record remaining readiness items without claiming executable contracts complete.
- **Refined scenario (proposed):** Given the approved pre-development specifications, when the owner reviews the
  consolidated index, then each required document and outstanding gate is identifiable; incomplete readiness remains
  open.
- **Completion evidence to obtain:** Review the approved SRS, CR register and document index against the readiness
  checklist; record missing documents or links as open, not Done.

### BL-002 — Initialize Git repository and pnpm monorepo

- **Original baseline:** L11085; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-034, NFR-039.
- **Dependencies:** Prerequisites: BL-001.
- **Acceptance criteria (source-supported):** Clean clone yields documented pnpm workspace and repository boundaries; no
  secret or generated private data committed.
- **Refined scenario (proposed):** Given a verified development machine, when a clean clone installs the pinned
  workspace, then the documented package boundaries resolve without private credentials.
- **Completion evidence to obtain:** Fresh-clone workspace install, package resolution, tracked file review and secret
  exclusion; confirm local machine readiness first.

### BL-003 — Configure Next.js and NestJS applications

- **Original baseline:** L11086; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-034, NFR-039.
- **Dependencies:** Prerequisites: BL-002, SPIKE-001.
- **Acceptance criteria (source-supported):** Pinned compatible Next/Nest apps build and start independently; module
  boundaries and shared configuration documented.
- **Completion evidence to obtain:** Independent web/API startup and build logs with pinned runtime and dependency
  compatibility results; record SPIKE-001 failures.

### BL-004 — Configure PostgreSQL and Prisma migrations

- **Original baseline:** L11087; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-017, NFR-034, NFR-039, DR-001, DR-011.
- **Dependencies:** Prerequisites: BL-002, SPIKE-001.
- **Acceptance criteria (source-supported):** Clean PostgreSQL migration and Prisma access work; transaction/constraint
  design tested incrementally, no claim of complete executable schema.
- **Completion evidence to obtain:** Empty PostgreSQL database migration, schema constraint and transaction rollback
  checks; document unresolved SQL/Prisma mappings.

### BL-005 — Configure Docker Compose and local services

- **Original baseline:** L11088; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-039.
- **Dependencies:** Prerequisites: BL-002, BL-003, BL-004.
- **Acceptance criteria (source-supported):** Documented local Compose startup, healthy database and required test
  services; no production credentials.
- **Completion evidence to obtain:** Compose startup from documented configuration, service health, teardown/restart and
  persistent data checks using synthetic fixtures.

### BL-006 — Establish lint, type checking, tests and CI

- **Original baseline:** L11089; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-034, NFR-035, NFR-036, NFR-037, NFR-038, NFR-039.
- **Dependencies:** Prerequisites: BL-002, BL-003.
- **Acceptance criteria (source-supported):** Lint/type/test/build checks run and fail on broken sample; coverage target
  enforced for identified logic at applicable release gate.
- **Refined scenario (proposed):** Given a deliberately failing validation check, when CI runs, then the failure is
  visible and the applicable merge gate cannot be treated as satisfied.
- **Completion evidence to obtain:** CI run records for both valid and intentionally failing lint/type/test/build
  changes; verify proposed commands before configuring branch gates.

### BL-007 — Implement shared API contracts and error format

- **Original baseline:** L11090; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-009, NFR-026, NFR-027, NFR-034.
- **Dependencies:** Prerequisites: BL-003.
- **Acceptance criteria (source-supported):** Consistent server validation, structured problem responses, correlation
  IDs and generated-client strategy; exact DTOs remain feature-gated.
- **Completion evidence to obtain:** Contract tests for valid response, invalid input, forbidden access and correlated
  structured error; compare generated client with accepted schema once available.

### BL-008 — Configure environment validation and secret handling

- **Original baseline:** L11091; priority **Must**; proposed primary EP-001; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-012, NFR-013, NFR-039, EIR-006.
- **Dependencies:** Prerequisites: BL-003.
- **Acceptance criteria (source-supported):** Missing/invalid environment fails safely; demo configuration cannot enable
  live transactions; logs and repository contain no secrets.
- **Completion evidence to obtain:** Startup with missing/invalid required configuration and attempt to enable real
  integrations; inspect redacted logs and tracked files for secrets.

### BL-009 — Implement design tokens and UI primitives

- **Original baseline:** L11092; priority **Must**; proposed primary EP-002; proposed acceptance milestone: MS-001.
- **Proposed references:** NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-031. Acceptance criteria: AC-030.
- **Dependencies:** Prerequisites: BL-003.
- **Acceptance criteria (source-supported):** Tokens and core reusable controls implement approved design states,
  keyboard/focus and contrast verification; candidate mappings explicitly resolved before use.
- **Completion evidence to obtain:** Component state samples, keyboard/focus and contrast review for implemented tokens;
  track unresolved mappings in DS, not a second token register.

### BL-010 — Complete MVP high-fidelity screen designs

- **Original baseline:** L11093; priority **Must**; proposed primary EP-002; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-033. Acceptance criteria: AC-030.
- **Dependencies:** Prerequisites: BL-009.
- **Acceptance criteria (source-supported):** Progressively complete high-fidelity designs for all applicable mandatory
  journeys before their UI DoR; deferred views not required for MVP; review responsive and recovery states.
- **Completion evidence to obtain:** Versioned screen review linked to UXD view IDs, mobile/desktop layout and
  failure/recovery states; record remaining applicable designs before their UI tasks.

### BL-011 — Customer registration and email verification

- **Original baseline:** L11094; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-001, FR-003, NFR-007, NFR-009, NFR-010, NFR-013, DR-001, EIR-003. Use cases: UC-001.
- **Dependencies:** Prerequisites: BL-004, BL-007, BL-008, BL-079.
- **Acceptance criteria (source-supported):** Unique email and secure password registration; single-use verification
  proves ownership, invalid/replayed proof fails; notification outage preserves accurate state.
- **Completion evidence to obtain:** Registration integration tests for duplicate identity, expired/replayed
  verification proof and simulated email failure; only valid proof marks ownership verified.

### BL-012 — Login, logout and secure session management

- **Original baseline:** L11095; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-002, NFR-007, NFR-008, NFR-010, NFR-011, NFR-013, DR-001. Use cases: UC-002.
- **Dependencies:** CR-006. Prerequisites: BL-004, BL-007, BL-008, SPIKE-006.
- **Acceptance criteria (source-supported):** Customer sign-in/logout, secure expiry and revocation work; staff audience
  not granted; coordinate BL-039, preserve both carts on failed merge and expose accurate recoverable outcome. Exact
  login/merge sequencing remains open.
- **Completion evidence to obtain:** Customer login/logout, session expiry and revocation tests; wrong-audience access
  rejected; coordinate successful and failed guest-cart merge with BL-039.

### BL-013 — Password recovery and password change

- **Original baseline:** L11096; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-004, FR-008, NFR-007, NFR-010, NFR-011, NFR-013, EIR-003. Use cases: UC-002.
- **Dependencies:** Prerequisites: BL-011, BL-012.
- **Acceptance criteria (source-supported):** Single-use recovery and authorized password change invalidate applicable
  sessions; expired or repeated proof denied; generic response and no secret leakage.
- **Completion evidence to obtain:** Recovery request enumeration check, expiry/replay negative tests, successful
  password change and invalidated applicable sessions.

### BL-014 — Customer profile management

- **Original baseline:** L11097; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-005, NFR-008, NFR-026, NFR-031, NFR-032, NFR-047, DR-001. Use cases: UC-003.
- **Dependencies:** Prerequisites: BL-012.
- **Acceptance criteria (source-supported):** Own profile read/update validates inputs; other-account access denied;
  order-time addresses remain immutable; saved addresses optional.
- **Completion evidence to obtain:** Own-profile update and invalid field tests; direct access to another account
  denied; existing order snapshot unchanged.

### BL-015 — Staff authentication and MFA

- **Original baseline:** L11098; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-082, NFR-007, NFR-008, NFR-010, NFR-011, NFR-013, NFR-016, DR-001. Use cases: UC-016.
  Acceptance criteria: AC-034.
- **Dependencies:** CR-007. SA-TC-018. API gaps: EP-G08. Prerequisites: BL-004, BL-007, BL-008, SPIKE-006.
- **Acceptance criteria (source-supported):** Private staff auth slice distinct from publicly deployed privileged MFA,
  enrollment/recovery and revocation; no full privilege before applicable MFA and approved bootstrap.
- **Refined scenario (proposed):** Given staff authentication without required MFA proof, when a privileged public
  action is requested, then access is denied; private development access must not bypass public deployment requirements.
- **Completion evidence to obtain:** SPIKE-006 and staff session/MFA evidence, invalid factor and revoked session
  checks; verify private-only exposure until bootstrap/recovery gates resolved.

### BL-016 — RBAC and resource-level authorization

- **Original baseline:** L11099; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-085, NFR-008, NFR-011, NFR-016, NFR-047, DR-012. Use cases: UC-016, UC-031. Acceptance
  criteria: AC-018, AC-019, AC-020, AC-034.
- **Dependencies:** CR-007. SA-TC-018. Prerequisites: BL-015, SPIKE-006.
- **Acceptance criteria (source-supported):** Deny by default at server, verify audience/session/current
  role/ownership/state for protected commands; deny candidate grants and test scoped reads and revocation.
- **Refined scenario (proposed):** Given a valid session lacking the required approved action or resource scope, when a
  direct API call is attempted, then it is denied before protected effects; unresolved candidate grants remain denied.
- **Completion evidence to obtain:** Run authorization matrix negative tests across role, resource, audience and
  lifecycle; exercise permission revocation race and denied candidate actions.

### BL-017 — Staff lifecycle and privileged role approval

- **Original baseline:** L11100; priority **Must**; proposed primary EP-003; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-083, FR-084, NFR-008, NFR-011, NFR-016, DR-001, DR-012. Use cases: UC-031. Acceptance
  criteria: AC-034.
- **Dependencies:** CR-007. SA-TC-015, SA-TC-018. API gaps: EP-G07. Prerequisites: BL-015, BL-016.
- **Acceptance criteria (source-supported):** Authorized lifecycle, grant/revoke and separate approval under the
  approved authorization design; no self-escalation; exact approver/decomposition unresolved, no bypass.
- **Refined scenario (proposed):** Given a requester attempting to approve their own privilege increase, when the
  approval command is submitted, then the change is rejected and recorded; do not implement an approver role until
  authorized.
- **Completion evidence to obtain:** Grant/revoke/deactivate tests with approved authority only, reject self-escalation
  and missing separate approval; audit actor and decision evidence.

<a id="section-04-catalog-inventory-and-storefront"></a>

## 04. Catalog, Inventory and Storefront

### BL-018 — Category hierarchy management

- **Original baseline:** L11106; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-066, NFR-008, NFR-009, DR-003. Use cases: UC-018.
- **Dependencies:** Prerequisites: BL-004, BL-016.
- **Acceptance criteria (source-supported):** Valid category hierarchy persists; cycles/invalid parent rejected; public
  projection shows published eligible products only; candidate write authority resolved.
- **Completion evidence to obtain:** Hierarchy create/update and cycle rejection; query public view for
  unpublished/archived content; block unresolved write permission until approved.

### BL-019 — Collection management

- **Original baseline:** L11107; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-067, NFR-008, NFR-009, DR-003. Use cases: UC-018.
- **Dependencies:** Prerequisites: BL-004, BL-016, BL-020.
- **Acceptance criteria (source-supported):** Manage multiple collection memberships with stable references; only
  eligible published products exposed; exact grant and contract resolved.
- **Completion evidence to obtain:** Collection membership across multiple products and a product across multiple
  collections; public result restricted to published eligible products; scoped writes.

### BL-020 — Product draft and editor

- **Original baseline:** L11108; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-065, NFR-008, NFR-009, NFR-021, DR-001, DR-003. Use cases: UC-017. Acceptance criteria:
  AC-001, AC-017.
- **Dependencies:** Prerequisites: BL-004, BL-016, BL-018.
- **Acceptance criteria (source-supported):** Authorized draft creation/edit persists valid data without exposing draft;
  immutable order snapshots unaffected.
- **Completion evidence to obtain:** Create incomplete draft, validate editor changes and persistence; draft remains
  private; prevent unapproved media/category actions through broad editor permission.

### BL-021 — Attributes, variants and unique SKUs

- **Original baseline:** L11109; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-068, FR-069, NFR-008, NFR-009, DR-001, DR-002, DR-003. Use cases: UC-017. Acceptance
  criteria: AC-001.
- **Dependencies:** API gaps: EP-G05. Prerequisites: BL-020.
- **Acceptance criteria (source-supported):** Supported attributes and unique SKU/variant combination; invalid duplicate
  rejected by persistence; variant write decomposition resolved.
- **Completion evidence to obtain:** Attempt duplicate SKU and invalid combination; verify independent variant
  availability and approved attribute values/uniqueness constraints.

### BL-022 — Product media upload and processing

- **Original baseline:** L11110; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-071, NFR-008, NFR-009, NFR-019, NFR-020, DR-003, EIR-004, EIR-005. Use cases: UC-017.
- **Dependencies:** API gaps: EP-G04. Prerequisites: BL-020, SPIKE-007.
- **Acceptance criteria (source-supported):** Validate image size/type, finalize safe public media and
  attach/reorder/remove; reject unauthorized or invalid uploads; no private evidence exposure.
- **Completion evidence to obtain:** SPIKE-007 evidence plus type/size/invalid-content and unauthorized upload checks;
  publish only eligible processed media, no private evidence leakage.

### BL-023 — Product pricing and size guides

- **Original baseline:** L11111; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-070, FR-071, NFR-009, NFR-021, NFR-029, DR-003, DR-010. Use cases: UC-017. Acceptance
  criteria: AC-017.
- **Dependencies:** API gaps: EP-G04, EP-G05. Prerequisites: BL-020, BL-021.
- **Acceptance criteria (source-supported):** Valid product/variant prices use exact BDT; size guide available; price
  changes do not mutate historical snapshots; exact field and permission boundaries resolved.
- **Completion evidence to obtain:** Reject invalid prices and size-guide data; compare exact BDT rendering, valid
  variants and authorized update; immutable order snapshots after edits.

### BL-024 — Product publication and archive lifecycle

- **Original baseline:** L11112; priority **Must**; proposed primary EP-004; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-072, FR-073, NFR-008, NFR-021, DR-003, DR-013. Use cases: UC-017. Acceptance criteria:
  AC-001, AC-017.
- **Dependencies:** Prerequisites: BL-020, BL-021, BL-022, BL-023.
- **Acceptance criteria (source-supported):** Reject incomplete draft publication, allow valid zero-stock publication;
  unpublish/archive hides public data and preserves history; resolve decomposed authority.
- **Completion evidence to obtain:** Attempt invalid publication, then eligible publication and archive; verify public
  catalog, historical order data and audit history, without assumed unpublish grant.

### BL-025 — Stock receiving and cost calculation

- **Original baseline:** L11113; priority **Must**; proposed primary EP-005; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-074, FR-075, FR-080, NFR-017, NFR-018, DR-004, DR-010, DR-011, DR-015. Use cases: UC-019,
  UC-020.
- **Dependencies:** CR-008. SA-TC-010. Prerequisites: BL-021, BL-016, SPIKE-002, SPIKE-003.
- **Acceptance criteria (source-supported):** Receipt commits sellable balances, movement and cost accounting once;
  invalid/duplicate receipt fails or replays safely; cost snapshots retained.
- **Refined scenario (proposed):** Given one receipt operation submitted twice, when the receiving transaction
  completes, then balance, movement and cost reflect one receipt only.
- **Completion evidence to obtain:** Repeat receiving operation and concurrently receive stock; reconcile quantity,
  movement and weighted cost against original inputs and exact rounding policy.

### BL-026 — Stock balance and movement history

- **Original baseline:** L11114; priority **Must**; proposed primary EP-005; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-074, FR-080, NFR-008, NFR-017, DR-004, DR-011. Use cases: UC-019, UC-020.
- **Dependencies:** Prerequisites: BL-025.
- **Acceptance criteria (source-supported):** SKU on-hand/reserved/available reconcile; scoped movement history reflects
  immutable operations; restricted reads honored.
- **Completion evidence to obtain:** Reconcile on-hand/reserved/available with movements and scoped reads; deny
  unapproved history access and verify stable historical entries.

### BL-027 — Stock adjustment and inventory invariants

- **Original baseline:** L11115; priority **Must**; proposed primary EP-005; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-076, FR-077, FR-080, NFR-017, NFR-018, DR-004, DR-012. Use cases: UC-019, UC-020.
  Acceptance criteria: AC-029.
- **Dependencies:** Prerequisites: BL-025, BL-026.
- **Acceptance criteria (source-supported):** Adjustment with reason and actor records movement; negative available or
  reducing below reserved denied under concurrency.
- **Completion evidence to obtain:** Reject adjustment below reserved quantity or unauthorized/missing reason; inspect
  before/after balance and append-only movement/audit evidence.

### BL-028 — Atomic inventory reservation service

- **Original baseline:** L11116; priority **Must**; proposed primary EP-005; proposed acceptance milestone: MS-003.
- **Proposed references:** FR-028, FR-074, FR-077, NFR-017, NFR-018, DR-004. Use cases: UC-007, UC-019, UC-020.
  Acceptance criteria: AC-003.
- **Dependencies:** SA-TC-001. Prerequisites: BL-021, BL-025, SPIKE-002, SPIKE-003.
- **Acceptance criteria (source-supported):** Real PostgreSQL concurrent last-unit test has one winner; multi-SKU
  failure rolls back all balances and reservations; AC-003, SA-TC-001, applicable INV-001–008/030.
- **Refined scenario (proposed):** Given one available SKU unit and two concurrent legitimate reservation requests, when
  both execute, then at most one succeeds and the balance never becomes negative. Given a multi-SKU request with one
  insufficient SKU, when placement fails, then no partial allocation or order persists.
- **Completion evidence to obtain:** Real PostgreSQL last-unit race, multi-SKU failure and rollback, idempotent retry;
  compare balances and movements, as expanded below.

### BL-029 — Reservation release and consumption

- **Original baseline:** L11117; priority **Must**; proposed primary EP-005; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-078, FR-079, FR-080, NFR-017, NFR-018, DR-004, DR-011. Use cases: UC-011, UC-019, UC-020,
  UC-023. Acceptance criteria: AC-012, AC-014, AC-015.
- **Dependencies:** CR-002. Prerequisites: BL-028.
- **Acceptance criteria (source-supported):** Release active eligible reservation exactly once; physical handover alone
  consumes reserved and on-hand; stale/duplicate terminal action no second movement. Implement release portion for
  COD/checkout before later dispatch.
- **Refined scenario (proposed):** Given a reserved order with no handover, when eligible cancellation releases it, then
  only reserved quantity decreases. Given actual valid handover, then on-hand and reserved decrease together once.
- **Completion evidence to obtain:** Duplicate release and handover events, invalid transition and cancellation/handover
  race; verify exact quantity deltas and no double consumption.

### BL-030 — Responsive storefront shell

- **Original baseline:** L11118; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** NFR-023, NFR-024, NFR-025, NFR-027, NFR-031, NFR-033. Acceptance criteria: AC-030.
- **Dependencies:** Prerequisites: BL-009.
- **Acceptance criteria (source-supported):** Responsive public shell navigation and states work at approved widths and
  keyboard; private routes protected separately.
- **Completion evidence to obtain:** Responsive navigation, keyboard focus, mobile menu and safe private navigation;
  compare against UXD shell and supported viewport checks.

### BL-031 — Homepage and featured products

- **Original baseline:** L11119; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-009, NFR-001, NFR-023, NFR-024, NFR-049. Use cases: UC-004.
- **Dependencies:** Prerequisites: BL-024, BL-030.
- **Acceptance criteria (source-supported):** Public homepage and featured published products function without optional
  dynamic merchandising; empty/error states accurate.
- **Completion evidence to obtain:** Homepage with published eligible featured content and empty/failure state; test
  without optional campaigns or dynamic merchandising.

### BL-032 — Category and collection listings

- **Original baseline:** L11120; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-010, FR-011, NFR-001, NFR-002, NFR-023, NFR-049, DR-003. Use cases: UC-004.
- **Dependencies:** Prerequisites: BL-018, BL-019, BL-024, BL-030.
- **Acceptance criteria (source-supported):** Category and collection listings display eligible published products,
  clear empty states and canonical navigation.
- **Completion evidence to obtain:** Category/collection navigation, pagination and empty listing; direct draft/archived
  query excluded and selected filters retained.

### BL-033 — Product search and pagination

- **Original baseline:** L11121; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-012, NFR-002, NFR-004, NFR-005, NFR-031, DR-003. Use cases: UC-004.
- **Dependencies:** Prerequisites: BL-024, BL-032.
- **Acceptance criteria (source-supported):** Keyword search and bounded pagination avoid draft exposure; test relevant
  Bengali Unicode text and deterministic pagination.
- **Completion evidence to obtain:** Search for matching/nonmatching Unicode text, invalid/bounded pagination and
  deterministic sort; review published projection and query performance.

### BL-034 — Combined variant filtering and sorting

- **Original baseline:** L11122; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-013, FR-014, NFR-002, NFR-023, NFR-027. Use cases: UC-004.
- **Dependencies:** Prerequisites: BL-021, BL-026, BL-032, BL-033.
- **Acceptance criteria (source-supported):** Combined size/color/availability constraints match the same eligible
  variant; sort price/newest, persist URL filters and handle invalid/empty cases.
- **Refined scenario (proposed):** Given one variant in the requested size and a different variant in the requested
  color, when both filters are applied, then the product does not qualify unless a single eligible variant satisfies
  both.
- **Completion evidence to obtain:** Cross-variant counterexample where size and color exist on different SKUs; ensure
  no false combined match; verify URL/filter persistence and sort.

### BL-035 — Product details and image gallery

- **Original baseline:** L11123; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-015, NFR-001, NFR-023, NFR-024, NFR-049, DR-003. Use cases: UC-005.
- **Dependencies:** Prerequisites: BL-022, BL-023, BL-024, BL-030.
- **Acceptance criteria (source-supported):** Published detail shows descriptions, images, fabric, price, size guide and
  variants; unpublished URL denied; zero-stock item labeled unavailable.
- **Completion evidence to obtain:** Published product detail, gallery, size guide and missing/unpublished product
  behavior; keyboard and accessible image controls.

### BL-036 — Size and color selection

- **Original baseline:** L11124; priority **Must**; proposed primary EP-006; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-015, NFR-023, NFR-024, NFR-025, NFR-027. Use cases: UC-005. Acceptance criteria: AC-002.
- **Dependencies:** Prerequisites: BL-021, BL-026, BL-035.
- **Acceptance criteria (source-supported):** Selectable valid size/color combinations update price/availability;
  unavailable selection cannot be purchased; keyboard controls usable.
- **Completion evidence to obtain:** Available, unavailable and incomplete variant choices; add only selected eligible
  SKU and verify current price/stock feedback.

### BL-037 — Guest and registered shopping carts

- **Original baseline:** L11125; priority **Must**; proposed primary EP-007; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-017, FR-018, FR-019, FR-020, FR-021, NFR-008, NFR-017, NFR-023, NFR-029. Use cases:
  UC-006. Acceptance criteria: AC-002.
- **Dependencies:** CR-006. Prerequisites: BL-036.
- **Acceptance criteria (source-supported):** Own guest/account cart persists, adds/updates/removes/clears SKU and
  computes current subtotal; no stock reservation; guest slice before account integration.
- **Completion evidence to obtain:** Guest and registered cart persistence and isolation, with empty/invalid states;
  verify no on-hand or reservation changes.

### BL-038 — Cart quantity and price validation

- **Original baseline:** L11126; priority **Must**; proposed primary EP-007; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-017, FR-018, FR-020, FR-022, NFR-009, NFR-017, NFR-026, NFR-029, DR-010. Use cases:
  UC-006. Acceptance criteria: AC-002, AC-004.
- **Dependencies:** CR-006. Prerequisites: BL-037, BL-026.
- **Acceptance criteria (source-supported):** Reject invalid quantities; current price and availability revalidated and
  changes surfaced; no stock reservation or purchase guarantee.
- **Completion evidence to obtain:** Changed price, unavailable SKU and excess quantity; confirm server recalculation
  and actionable reconfirmation, not stale trusted totals.

### BL-039 — Idempotent guest cart merging

- **Original baseline:** L11127; priority **Must**; proposed primary EP-007; proposed acceptance milestone: MS-004.
- **Proposed references:** FR-021, FR-022, NFR-017, NFR-018, NFR-019, DR-004. Use cases: UC-006.
- **Dependencies:** CR-006. SA-TC-014. Prerequisites: BL-012, BL-037, BL-038.
- **Acceptance criteria (source-supported):** CR-006 merge preserves eligible items, caps combined quantity, updates
  prices/notifies, removes unavailable items; repeat no double-add; failure preserves both carts.
- **Refined scenario (proposed):** Given overlapping guest/account SKU quantities, when the same merge operation is
  repeated, then the merge effect occurs once with validated quantities and price. Given a failed atomic merge, then
  both original carts remain recoverable.
- **Completion evidence to obtain:** Merge with repeated and concurrent conversion requests, caps and changed prices;
  inject failure and verify both originals recoverable, no reserve.

<a id="section-05-checkout-payment-and-orders"></a>

## 05. Checkout, Payment and Orders

### BL-040 — Delivery zone and address validation

- **Original baseline:** L11133; priority **Must**; proposed primary EP-008; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-024, FR-025, FR-049, NFR-026, NFR-029, NFR-032, DR-010. Use cases: UC-007, UC-023.
  Acceptance criteria: AC-006.
- **Dependencies:** API gaps: EP-G06. Prerequisites: BL-007.
- **Acceptance criteria (source-supported):** Validate required contact/address and serviceable area against configured
  charges; use approved Dhaka/outside defaults without inventing full zone dataset; initial setting slice from BL-076.
- **Completion evidence to obtain:** Serviceable and unsupported area cases, required address fields, correct configured
  BDT delivery amount and unauthorized settings mutation.

### BL-041 — Authoritative checkout quote

- **Original baseline:** L11134; priority **Must**; proposed primary EP-008; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-027, NFR-003, NFR-009, NFR-029, DR-010. Use cases: UC-007. Acceptance criteria: AC-004, AC-006.
- **Dependencies:** CR-005. Prerequisites: BL-038, BL-040.
- **Acceptance criteria (source-supported):** Server-authoritative itemized quote reconciles exact BDT, revalidates cart
  version and shipping; promotions disabled in MVP; quote is not reservation.
- **Refined scenario (proposed):** Given a stale cart version or changed price, when the quote is requested or used,
  then the authoritative server rejects or requires reconfirmation rather than trusting stale totals. Quote alone
  creates no reservation.
- **Completion evidence to obtain:** Quote with current cart/version/area and method, stale version and tampered totals;
  verify exact server totals and no inventory reservation.

### BL-042 — Guest and registered checkout

- **Original baseline:** L11135; priority **Must**; proposed primary EP-008; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-007, FR-023, FR-024, NFR-023, NFR-024, NFR-026, NFR-032, NFR-047. Use cases: UC-007.
  Acceptance criteria: AC-005, AC-030.
- **Dependencies:** API gaps: EP-G09. Prerequisites: BL-037, BL-040, BL-041.
- **Acceptance criteria (source-supported):** Guest and registered checkout collect required contact, address, payment
  and accepted terms; one-off delivery address works without optional saved addresses; stale price requires
  reconfirmation.
- **Completion evidence to obtain:** Guest and signed-in checkout with missing terms/contact/address and stale quote;
  verify one-off address path and no unauthorized post-checkout access.

### BL-043 — Atomic order creation and snapshots

- **Original baseline:** L11136; priority **Must**; proposed primary EP-008; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-028, FR-029, NFR-017, NFR-018, NFR-021, DR-001, DR-005, DR-010, DR-015. Use cases: UC-007.
  Acceptance criteria: AC-003, AC-007, AC-017.
- **Dependencies:** CR-005, CR-008. SA-TC-001. Prerequisites: BL-028, BL-041, BL-042, SPIKE-003.
- **Acceptance criteria (source-supported):** Commit order, immutable purchase/cost/address snapshots, unique number,
  allocation and applicable operation record atomically; inject rollback; no order on insufficient stock.
- **Refined scenario (proposed):** Given insufficient stock or an injected transaction failure, when order placement is
  attempted, then no partial order, snapshot, allocation or conversion remains committed.
- **Completion evidence to obtain:** Last-stock concurrent order placement and injected failure after partial work;
  compare immutable purchase snapshots, allocation, cart conversion and transaction outcome.

### BL-044 — Checkout idempotency

- **Original baseline:** L11137; priority **Must**; proposed primary EP-008; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-030, NFR-018, DR-001. Use cases: UC-007. Acceptance criteria: AC-007.
- **Dependencies:** SA-TC-002, SA-TC-003. Prerequisites: BL-043.
- **Acceptance criteria (source-supported):** Same key and canonical intent returns existing order once; conflicting
  reuse rejected; atomic idempotency and reservation, test concurrent retry.
- **Refined scenario (proposed):** Given a successful checkout operation, when the same principal and key replay the
  same canonical intent, then the existing result is returned. A different intent using that key conflicts without
  another order.
- **Completion evidence to obtain:** Replay same scoped idempotency key, parallel identical request and changed
  canonical payload; verify one order and conflict without extra stock use.

### BL-045 — COD order verification workflow

- **Original baseline:** L11138; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-031, FR-043, NFR-008, NFR-017, NFR-018, DR-006, DR-011. Use cases: UC-009, UC-021.
  Acceptance criteria: AC-008.
- **Dependencies:** CR-002. Prerequisites: BL-043, BL-044, BL-016.
- **Acceptance criteria (source-supported):** Eligible pending COD with verified contact and active allocation confirms;
  payment remains unpaid; rejection cancels/releases eligible stock; expiry and cancellation races handled with
  BL-051/056.
- **Refined scenario (proposed):** Given an eligible pending COD order with verified contact/order and active
  reservation, when an authorized staff member confirms before expiry, then order confirmation retains allocation and
  payment remains unpaid.
- **Completion evidence to obtain:** Eligible pending COD confirmation and rejection with recorded verification,
  unconfirmed expiry race; payment remains unpaid until verified collection.

### BL-046 — Mock online payment provider

- **Original baseline:** L11139; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-032, NFR-019, NFR-020, DR-006, EIR-001, EIR-005, EIR-006. Use cases: UC-008. Acceptance
  criteria: AC-009.
- **Dependencies:** CR-001. API gaps: EP-G20. Prerequisites: BL-043, BL-044, BL-008.
- **Acceptance criteria (source-supported):** Deterministic mock initiates/independently verifies result and models
  success, failure and unknown; no live transactions; do not equate mock success with sandbox proof.
- **Completion evidence to obtain:** Mock success/failure/unknown scenarios and independent verification; ensure
  live-mode configuration denied and label simulation evidence.

### BL-047 — Payment attempts and verified transactions

- **Original baseline:** L11140; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-033, FR-034, FR-044, NFR-014, NFR-017, NFR-019, NFR-020, DR-006, DR-010. Use cases:
  UC-008, UC-021, UC-024. Acceptance criteria: AC-009, AC-011.
- **Dependencies:** CR-001. SA-TC-004, SA-TC-005. API gaps: EP-G20. Prerequisites: BL-046.
- **Acceptance criteria (source-supported):** Distinct attempts and verified transactions bound to
  order/amount/currency/reference; redirects not proof; confirm only valid eligible allocation; retain genuine
  late/excess funds.
- **Refined scenario (proposed):** Given a browser success return without verified provider evidence, when it reaches
  the application, then it does not mark payment paid or confirm the order. Verified genuine late funds remain durably
  recorded.
- **Completion evidence to obtain:** Verified transaction/reference/amount/currency match, redirect spoof, expired/late
  and excess verified funds; inspect durable exception record and no invalid confirmation.

### BL-048 — SSLCOMMERZ sandbox integration spike

- **Original baseline:** L11141; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-032, NFR-019, NFR-020, EIR-001, EIR-005, EIR-006. Use cases: UC-008.
- **Dependencies:** API gaps: EP-G20. Prerequisites: BL-046.
- **Acceptance criteria (source-supported):** Timeboxed sandbox capability/limitations, verification and refund/recovery
  evidence; if unavailable document failure and keep supported mock, no false claim of sandbox integration.
- **Completion evidence to obtain:** SPIKE-004 timebox record, sandbox capabilities and limitations with redacted
  reproducible results; failure or access unavailable remains open, not a passed experiment.

### BL-049 — Duplicate and mismatched payment handling

- **Original baseline:** L11142; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-033, FR-034, FR-035, FR-036, FR-044, NFR-014, NFR-018, NFR-019, NFR-020, DR-006. Use
  cases: UC-008, UC-021, UC-024. Acceptance criteria: AC-010, AC-011, AC-013.
- **Dependencies:** CR-001. SA-TC-004, SA-TC-005. API gaps: EP-G20. Prerequisites: BL-047, BL-080.
- **Acceptance criteria (source-supported):** Duplicate event yields one effect, distinct excess retained, mismatch
  blocks confirmation; unknown outcome reconciled before retry; late recovery only if eligible and safe allocation.
- **Refined scenario (proposed):** Given a duplicate provider event, when it is processed again, then the business
  effect is not repeated. Given a distinct verified excess transaction, then preserve it and route it to the approved
  reconciliation/refund process.
- **Completion evidence to obtain:** Duplicate event and distinct excess payment, mismatch and unknown retry; verify one
  event effect, preserved genuine funds and safe reconciliation.

### BL-050 — Payment deadline and reconciliation jobs

- **Original baseline:** L11143; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-036, FR-037, FR-044, FR-078, NFR-017, NFR-018, NFR-019, NFR-020, DR-006, EIR-005. Use
  cases: UC-008, UC-011, UC-021. Acceptance criteria: AC-012, AC-013.
- **Dependencies:** CR-001. SA-TC-004, SA-TC-006. API gaps: EP-G20. Prerequisites: BL-047, BL-049, BL-079, SPIKE-005.
- **Acceptance criteria (source-supported):** Original 15-minute initiation deadline; unresolved reconcile every 5
  minutes and escalate after 60; unknown alone never releases; reconcile before retry and do not create a new attempt
  after the original deadline until eligible recovery has been established; terminal cancelled never reopens.
- **Refined scenario (proposed):** Given an unknown payment outcome after the initiation deadline, when reconciliation
  runs, then no unsafe new attempt or release occurs; continue the approved reconciliation and escalation schedule,
  never reopen a cancelled terminal order.
- **Completion evidence to obtain:** Controlled clock test at initiation deadline and 5/60-minute
  reconciliation/escalation boundaries; confirm no premature release or reopening of cancelled order.

### BL-051 — COD verification expiration

- **Original baseline:** L11144; priority **Must**; proposed primary EP-009; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-043, FR-078, NFR-017, NFR-018, NFR-020, DR-004, DR-011. Use cases: UC-009, UC-011, UC-021.
  Acceptance criteria: AC-014.
- **Dependencies:** CR-002. SA-TC-007. Prerequisites: BL-045, BL-029, BL-079, SPIKE-005.
- **Acceptance criteria (source-supported):** Unconfirmed COD expires at 24 elapsed hours, releases once; confirmed
  order retains allocation; simultaneous confirm/expiry only valid outcome.
- **Refined scenario (proposed):** Given an unconfirmed COD order at 24 elapsed hours, when the expiry job commits, then
  cancellation and eligible release occur once. Given a confirmed order, then the expiry job retains its allocation.
- **Completion evidence to obtain:** Controlled 24-hour expiry plus confirmation/expiry race, duplicate worker
  execution; compare active reservation, cancelled status and confirmed retention.

### BL-052 — Order result and receipt

- **Original baseline:** L11145; priority **Must**; proposed primary EP-010; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-029, FR-047, NFR-008, NFR-021, NFR-029, NFR-047, DR-005. Use cases: UC-007, UC-010.
  Acceptance criteria: AC-017, AC-019.
- **Dependencies:** API gaps: EP-G10. Prerequisites: BL-043, BL-044, BL-054.
- **Acceptance criteria (source-supported):** Own verified order result/receipt reflects actual status and immutable
  purchased financial summary; pending/unknown not paid; no public lookup or statutory invoice claim.
- **Completion evidence to obtain:** Receipt/result for authorized customer or verified guest, unpaid/unknown/paid
  states, immutable purchase data and denied public/other-order access.

### BL-053 — Customer order history

- **Original baseline:** L11146; priority **Must**; proposed primary EP-010; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-040, NFR-008, NFR-047, DR-005. Use cases: UC-010. Acceptance criteria: AC-018.
- **Dependencies:** Prerequisites: BL-012, BL-043.
- **Acceptance criteria (source-supported):** Customer history and detail restricted to own orders, correct independent
  statuses and snapshots; deny other-account access.
- **Completion evidence to obtain:** Own history and detail with independent payment/shipment states; direct URL and API
  other-account denial; historical snapshot retained after product edits.

### BL-054 — Secure guest order tracking

- **Original baseline:** L11147; priority **Must**; proposed primary EP-010; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-041, FR-053, NFR-008, NFR-010, NFR-011, NFR-047. Use cases: UC-010. Acceptance criteria: AC-019.
- **Dependencies:** API gaps: EP-G09, EP-G10. Prerequisites: BL-043, BL-007, SPIKE-006.
- **Acceptance criteria (source-supported):** Generic verification request, matching email and single-use order-bound
  proof, scoped session and expiry; initial post-checkout proof unresolved and must be resolved before protected
  follow-up.
- **Refined scenario (proposed):** Given a guest token or scoped session for another order, when protected order data is
  requested, then access is denied. Given expired or used proof, then no new verified session is created.
- **Completion evidence to obtain:** Generic verification response, wrong email, token replay/expiry, wrong order and
  scoped session expiry; protected initial order result awaits resolved proof binding.

### BL-055 — Administrative order listing and details

- **Original baseline:** L11148; priority **Must**; proposed primary EP-010; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-042, NFR-008, NFR-047, DR-005, DR-011. Use cases: UC-021.
- **Dependencies:** Prerequisites: BL-016, BL-043.
- **Acceptance criteria (source-supported):** Authorized staff list/filter/detail restricted by role and field scope; no
  optional analytics required for operational queue.
- **Completion evidence to obtain:** Staff lists and filters for permitted roles, restricted fields, denied direct order
  detail and empty states; no optional report dependency.

### BL-056 — Order state transitions and cancellation

- **Original baseline:** L11149; priority **Must**; proposed primary EP-010; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-045, FR-046, FR-048, NFR-008, NFR-017, NFR-018, NFR-021, DR-011, DR-012. Use cases:
  UC-011, UC-022. Acceptance criteria: AC-014, AC-016.
- **Dependencies:** CR-001, CR-003. SA-TC-008, SA-TC-009. API gaps: EP-G11. Prerequisites: BL-045, BL-029, BL-055.
- **Acceptance criteria (source-supported):** Only valid transitions; normal pre-pack cancellation and manager-only
  packed exception without handover/resolved booking/safe payment; preserve history and exact-once release, never reopen
  cancelled.
- **Refined scenario (proposed):** Given a packed order, when cancellation is attempted by an unauthorized actor or
  after handover, then reject it. An authorized manager exception requires resolved booking, no handover and safe
  payment disposition.
- **Completion evidence to obtain:** Invalid transitions, pre-pack cancellation and manager-only packed exception tests
  including handover race and uncertain payment; audit and reservation/refund obligations.

<a id="section-06-fulfillment-after-sales-and-finance"></a>

## 06. Fulfillment, After-sales and Finance

### BL-057 — Order processing and packing

- **Original baseline:** L11155; priority **Must**; proposed primary EP-010; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-045, FR-048, NFR-008, NFR-017, DR-011, DR-012. Use cases: UC-022. Acceptance criteria: AC-016.
- **Dependencies:** CR-003. Prerequisites: BL-056.
- **Acceptance criteria (source-supported):** Authorized confirmed orders process/pack under guards; packing not
  dispatch, no stock consumption; reject invalid states and audit changes.
- **Completion evidence to obtain:** Confirmed-to-processing-to-packed path, unauthorized/invalid state rejection;
  verify stock unchanged before actual handover and audit entry.

### BL-058 — Mock and manual shipment booking

- **Original baseline:** L11156; priority **Must**; proposed primary EP-011; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-050, FR-051, NFR-008, NFR-019, NFR-020, DR-008, EIR-002, EIR-005. Use cases: UC-023.
  Acceptance criteria: AC-033.
- **Dependencies:** CR-003. Prerequisites: BL-057.
- **Acceptance criteria (source-supported):** Eligible packed order booked through mock/manual adapter with durable
  operation ref; timeout reconciled before retry, no untracked duplicate, no real dispatch.
- **Completion evidence to obtain:** Mock/manual booking, duplicate operation and timeout/reconciliation; record durable
  reference and verify no shipment or stock consumption merely from booking.

### BL-059 — Physical handover and inventory consumption

- **Original baseline:** L11157; priority **Must**; proposed primary EP-011; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-045, FR-048, FR-079, NFR-017, NFR-018, DR-004, DR-008, DR-011. Use cases: UC-022, UC-023.
  Acceptance criteria: AC-015.
- **Dependencies:** CR-003. SA-TC-008. Prerequisites: BL-057, BL-058, BL-029.
- **Acceptance criteria (source-supported):** Physical handover evidence drives Shipped and consumes on-hand/reserved
  once in same transaction; booking alone does not; reject duplicate or invalid handover.
- **Refined scenario (proposed):** Given a booked shipment not yet physically handed over, when booking status updates,
  then inventory is not consumed. Verified handover consumes allocation exactly once.
- **Completion evidence to obtain:** Recorded physical handover versus booking, retry and cancellation race; verify
  once-only on-hand/reserved decrease and shipment/order history.

### BL-060 — Shipment tracking and delivery updates

- **Original baseline:** L11158; priority **Must**; proposed primary EP-011; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-052, FR-053, FR-054, NFR-014, NFR-019, NFR-020, DR-008, DR-011, DR-015, EIR-002. Use
  cases: UC-010, UC-023. Acceptance criteria: AC-016, AC-032.
- **Dependencies:** CR-008. SA-TC-011. API gaps: EP-G10. Prerequisites: BL-059, BL-080.
- **Acceptance criteria (source-supported):** Authorized manual/verified simulated events update ordered history and own
  tracking; delivery records recognition timestamp and notifies via worker; no inferred success from failure.
- **Completion evidence to obtain:** Ordered and duplicate/out-of-order event replay, delivered recognition timestamp
  and private tracking; verify delivery is not inferred from failed events or COD collection.

### BL-061 — Delivery failure, reattempt and RTO

- **Original baseline:** L11159; priority **Must**; proposed primary EP-011; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-045, FR-048, FR-054, NFR-008, NFR-017, NFR-019, NFR-020, DR-008, DR-011. Use cases:
  UC-022, UC-023. Acceptance criteria: AC-032.
- **Dependencies:** API gaps: EP-G11. Prerequisites: BL-060.
- **Acceptance criteria (source-supported):** Delivery failure recorded without success; controlled reattempt/RTO and
  receipt/closure guards; stock restoration only by approved sellable disposition; exact command authority unresolved.
- **Completion evidence to obtain:** Delivery failure, authorized reattempt/RTO and guarded receipt/closure; verify no
  premature sellable restock or fabricated delivery; unresolved grants block actions.

### BL-062 — COD collection and settlement reconciliation

- **Original baseline:** L11160; priority **Must**; proposed primary EP-013; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-038, NFR-008, NFR-017, NFR-018, NFR-020, DR-006, DR-010, DR-012, DR-015, EIR-002, EIR-005.
  Use cases: UC-024.
- **Dependencies:** CR-008. API gaps: EP-G02. Prerequisites: BL-045, BL-060, BL-016.
- **Acceptance criteria (source-supported):** Record verified COD collection separately from courier settlement;
  reconcile amounts, references, mismatches and evidence; no automatic paid-from-delivered assumption; collection
  grant/contract pending.
- **Refined scenario (proposed):** Given delivered COD without verified collection, when order and settlement records
  are displayed, then delivery does not imply paid; collection and settlement remain independent.
- **Completion evidence to obtain:** Compare verified COD collection with settlement reference and amount, mismatch and
  duplicate collection/settlement; delivery alone does not imply paid.

### BL-063 — Transactional notification workflows

- **Original baseline:** L11161; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-006.
- **Proposed references:** FR-055, FR-064, NFR-018, NFR-019, NFR-020, NFR-047, DR-011, EIR-003, EIR-005. Use cases:
  UC-010, UC-012, UC-025.
- **Dependencies:** SA-TC-017. API gaps: EP-G17. Prerequisites: BL-079, SPIKE-005.
- **Acceptance criteria (source-supported):** Durable transactional notifications for account/order/shipment/after-sales
  events, dedupe by event/recipient/template and retry safely; delivery failure never rolls back business fact.
- **Completion evidence to obtain:** Business transaction and outbox commit, duplicate notification event, provider
  failure/restart; verify one logical notification and unchanged committed business fact.

### BL-064 — Return eligibility and item-level requests

- **Original baseline:** L11162; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-056, FR-057, FR-058, NFR-008, NFR-017, NFR-047, DR-009. Use cases: UC-012. Acceptance
  criteria: AC-021, AC-022.
- **Dependencies:** CR-004. API gaps: EP-G12. Prerequisites: BL-060, BL-054.
- **Acceptance criteria (source-supported):** Own eligible item request with reason/qty, seven elapsed days and
  applicable exceptions; unresolved quantities count toward eligibility, concurrent over-request denied.
- **Refined scenario (proposed):** Given requested quantity exceeds the still-eligible purchased quantity after existing
  requests, when submission is attempted, then reject it without overcommitting quantity; enforce the approved
  elapsed-day eligibility and exception rules.
- **Completion evidence to obtain:** Boundary at seven elapsed days, other-order request, overlapping pending quantity
  and concurrent over-request; apply only approved exception route.

### BL-065 — Return evidence upload

- **Original baseline:** L11163; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-058, NFR-008, NFR-009, NFR-047, DR-009, EIR-004, EIR-005. Use cases: UC-012.
- **Dependencies:** API gaps: EP-G03. Prerequisites: BL-054, BL-064, SPIKE-007.
- **Acceptance criteria (source-supported):** Private evidence upload and authorized retrieval scoped to order/request;
  reject invalid file/other customer access; finalize attachment safely, no public product upload bypass.
- **Completion evidence to obtain:** Invalid media/type/size, order-bound evidence finalize, other-user retrieval denied
  and private object inaccessible publicly; SPIKE-007 evidence.

### BL-066 — Return review and approval

- **Original baseline:** L11164; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-059, FR-064, NFR-008, NFR-028, NFR-047, DR-009, DR-012. Use cases: UC-012, UC-025.
  Acceptance criteria: AC-021, AC-022.
- **Dependencies:** CR-004. API gaps: EP-G12. Prerequisites: BL-064, BL-065, BL-016.
- **Acceptance criteria (source-supported):** Authorized review/approve/reject with reason, notify accurate status;
  conditional exchange approval does not reserve stock; unresolved exception/reject authority resolved.
- **Completion evidence to obtain:** Authorized review with recorded reason, rejected/exception review scope and
  conditional exchange approval; confirm no allocation before successful inspection.

### BL-067 — Return receipt and merchandise inspection

- **Original baseline:** L11165; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-060, NFR-008, NFR-017, DR-009, DR-012. Use cases: UC-026. Acceptance criteria: AC-023.
- **Dependencies:** CR-004. SA-TC-016. API gaps: EP-G12. Prerequisites: BL-066.
- **Acceptance criteria (source-supported):** Record receipt and inspection result/reason, separate rejected/disputed
  resolution; no final replacement before successful inspection; authority gaps gate affected actions.
- **Completion evidence to obtain:** Return receipt and inspection outcomes including disputed/non-sellable case; verify
  audit and no premature allocation; unresolved authority remains denied.

### BL-068 — Sellable restocking and non-sellable disposition

- **Original baseline:** L11166; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-061, FR-080, NFR-017, NFR-018, DR-004, DR-009, DR-015. Use cases: UC-019, UC-020, UC-026.
  Acceptance criteria: AC-023.
- **Dependencies:** CR-004, CR-008. SA-TC-016. Prerequisites: BL-067, BL-026.
- **Acceptance criteria (source-supported):** Only inspected sellable merchandise restores available stock once;
  non-sellable disposition separate from refund; eligible COGS reversal only with restoration.
- **Completion evidence to obtain:** Repeat sellable restock and non-sellable disposition; reconcile stock/movement and
  original-cost reversal only when sellable restoration occurs.

### BL-069 — Replacement variant allocation

- **Original baseline:** L11167; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-062, NFR-017, NFR-018, DR-004, DR-009, DR-010. Use cases: UC-026. Acceptance criteria: AC-024.
- **Dependencies:** CR-004. API gaps: EP-G12. Prerequisites: BL-067, BL-028.
- **Acceptance criteria (source-supported):** Successful inspection precedes same-product equal-value replacement
  reservation; no available stock means eligible alternative/refund, not confirmation; retain allocation until guarded
  dispatch/cancel.
- **Refined scenario (proposed):** Given return review approval but no successful inspection, when replacement
  allocation is attempted, then no reservation occurs. After successful inspection, allocate only eligible equal-value
  same-product stock or follow the approved alternative/refund path.
- **Completion evidence to obtain:** Eligible same-product equal-value replacement after successful inspection, no stock
  and concurrent allocation race; verify no pre-inspection allocation or unsupported alternative.

### BL-070 — Exchange fulfillment

- **Original baseline:** L11168; priority **Must**; proposed primary EP-012; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-062, FR-064, NFR-017, NFR-018, NFR-019, DR-004, DR-008, DR-009. Use cases: UC-012, UC-025,
  UC-026. Acceptance criteria: AC-015, AC-024.
- **Dependencies:** CR-004. API gaps: EP-G12. Prerequisites: BL-069, BL-058, BL-059.
- **Acceptance criteria (source-supported):** Separate replacement shipment/hand-over consumes allocation exactly once;
  customer progress correct; no new order revenue; resolve dispatch scope.
- **Completion evidence to obtain:** Separate exchange shipment and handover replay, cancellation/recovery and customer
  status; compare replacement allocation and no duplicate order revenue.

### BL-071 — Refund obligations and amount allocation

- **Original baseline:** L11169; priority **Must**; proposed primary EP-013; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-039, FR-063, NFR-017, NFR-018, DR-007, DR-009, DR-010, DR-015. Use cases: UC-027.
  Acceptance criteria: AC-025.
- **Dependencies:** CR-001, CR-005, CR-008. SA-TC-012. API gaps: EP-G13. Prerequisites: BL-047, BL-062, BL-066.
- **Acceptance criteria (source-supported):** Create auditable item-linked obligations where applicable, and separate
  verified late/excess payment obligations using original net purchase values, exact BDT and cap against verified funds
  less succeeded/committed; per-unit residual policy unresolved; safe obligations also support earlier payment/cancel
  exceptions.
- **Completion evidence to obtain:** Original purchase amount and discount allocation with previous successful/pending
  refunds, late/excess verified money and shipping separation; unresolved residual rules block affected amounts.

### BL-072 — Concurrency-safe refund approval

- **Original baseline:** L11170; priority **Must**; proposed primary EP-013; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-039, FR-063, NFR-008, NFR-017, NFR-018, NFR-028, DR-007, DR-012. Use cases: UC-027.
  Acceptance criteria: AC-020, AC-025.
- **Dependencies:** CR-005. SA-TC-013. API gaps: EP-G13. Prerequisites: BL-071, BL-016.
- **Acceptance criteria (source-supported):** Authorized finance approval uses locked balance/committed pending cap;
  concurrent approvals cannot exceed available; denied catalog action audited.
- **Refined scenario (proposed):** Given two authorized refund approvals whose combined value exceeds the remaining
  verified refundable balance, when both execute concurrently, then committed and succeeded refunds remain within the
  cap.
- **Completion evidence to obtain:** Two simultaneous refund approvals above remaining cap, unauthorized role and audit
  evidence; only permitted total committed, with no duplicate obligation.

### BL-073 — Refund execution and reconciliation

- **Original baseline:** L11171; priority **Must**; proposed primary EP-013; proposed acceptance milestone: MS-007.
- **Proposed references:** FR-039, FR-063, NFR-017, NFR-018, NFR-019, NFR-020, DR-007, DR-010, DR-015, EIR-001, EIR-005.
  Use cases: UC-027. Acceptance criteria: AC-026.
- **Dependencies:** CR-001, CR-005, CR-008. API gaps: EP-G13. Prerequisites: BL-072, BL-079.
- **Acceptance criteria (source-supported):** Execute/reconcile with stable operation reference; timeout remains
  unresolved and no blind retry; failure retains obligation, verified success updates financial facts once.
- **Refined scenario (proposed):** Given a refund attempt with unknown provider result, when recovery runs, then
  reconcile the stable operation reference before any safe retry; do not discard the obligation.
- **Completion evidence to obtain:** Verified refund success, timeout/unknown, failure and duplicate provider
  confirmation; compare obligation, committed amount and financial history; no blind retry.

<a id="section-07-administration-and-quality"></a>

## 07. Administration and Quality

### BL-074 — Role-scoped administration shell

- **Original baseline:** L11177; priority **Must**; proposed primary EP-014; proposed acceptance milestone: MS-008.
- **Proposed references:** FR-085, NFR-008, NFR-023, NFR-025, NFR-027, NFR-047. Use cases: UC-016, UC-031. Acceptance
  criteria: AC-020, AC-030.
- **Dependencies:** CR-007. Prerequisites: BL-009, BL-015, BL-016.
- **Acceptance criteria (source-supported):** Role-scoped navigation, queues and safe direct URL behavior; server
  authority mandatory, no unrestricted dashboard or optional analytics dependency.
- **Completion evidence to obtain:** Role-specific navigation/queues and direct route/API access, denied roles and
  partial failure; no need for optional analytics.

### BL-075 — Authorized customer management

- **Original baseline:** L11178; priority **Must**; proposed primary EP-014; proposed acceptance milestone: MS-008.
- **Proposed references:** FR-086, NFR-008, NFR-047, DR-001. Use cases: UC-028.
- **Dependencies:** Prerequisites: BL-016, BL-074.
- **Acceptance criteria (source-supported):** Authorized scoped customer search/read with least disclosure; support
  notes deferred; no unrestricted finance customer search.
- **Completion evidence to obtain:** Authorized scoped search/read and denied broad access; inspect least-disclosure
  projection, no implicit finance search or support-note scope.

### BL-076 — Business settings and delivery configuration

- **Original baseline:** L11179; priority **Must**; proposed primary EP-014; proposed acceptance milestone: MS-008.
- **Proposed references:** FR-049, FR-089, NFR-008, NFR-009, NFR-028, NFR-029, NFR-032, DR-012. Use cases: UC-023, UC-031.
- **Dependencies:** API gaps: EP-G06. Prerequisites: BL-016, BL-074.
- **Acceptance criteria (source-supported):** Separate business/security settings authority and validated delivery
  zone/charge updates; no arbitrary key writes; minimal delivery config needed earlier for quote.
- **Completion evidence to obtain:** Business/security settings role separation, invalid delivery charge and forbidden
  arbitrary key; verify quote uses authorized effective configuration.

### BL-077 — Public policies and policy management

- **Original baseline:** L11180; priority **Must**; proposed primary EP-015; proposed acceptance milestone: MS-008.
- **Proposed references:** FR-094, NFR-008, NFR-023, NFR-024, NFR-049, DR-011, DR-012. Use cases: UC-015, UC-029.
- **Dependencies:** API gaps: EP-G01. Prerequisites: BL-016, BL-074.
- **Acceptance criteria (source-supported):** Publish mandatory delivery/return/privacy/contact/terms pages and
  authorized policy version management independent of optional CMS; preserve terms acceptance reference; publish
  decomposition pending.
- **Completion evidence to obtain:** All mandatory public policy pages, authorized version update/publish when approved,
  prior accepted terms preserved, independent of optional CMS.

### BL-078 — Operational audit trail and authorized search

- **Original baseline:** L11181; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-008.
- **Proposed references:** FR-088, FR-099, NFR-008, NFR-013, NFR-040, NFR-047, DR-011, DR-012, DR-013. Use cases:
  UC-032. Acceptance criteria: AC-020, AC-029, AC-034.
- **Dependencies:** CR-007. Prerequisites: BL-016, BL-074.
- **Acceptance criteria (source-supported):** Critical administrative/financial actions preserve
  actor/resource/time/reason and scoped searchable history; no edit/delete or sensitive logging; audit writing
  accompanies earlier features.
- **Completion evidence to obtain:** Mutating command and denied critical action audit, restricted search and attempted
  modify/delete; compare actor/resource/reason/time and sensitive-field redaction.

### BL-079 — Transactional outbox and durable background jobs

- **Original baseline:** L11182; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-005.
- **Proposed references:** NFR-017, NFR-018, NFR-019, NFR-020, DR-011, EIR-005.
- **Dependencies:** SA-TC-017. API gaps: EP-G17. Prerequisites: BL-004, BL-007, SPIKE-005.
- **Acceptance criteria (source-supported):** Transactional outbox/DB jobs survive worker restart, retry and dedupe;
  atomic state/event commit, uncertain external outcome reconciled; lease/retry settings validated, not invented.
- **Refined scenario (proposed):** Given committed state plus outbox event and an interrupted worker, when it restarts,
  then recover durable work and deduplicate effects without repeating an uncertain external action.
- **Completion evidence to obtain:** Process termination after transactional commit and during worker execution;
  restart/retry/lease and dedupe evidence, state reconciliation before external retry.

### BL-080 — Integration inbox and event deduplication

- **Original baseline:** L11183; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-005.
- **Proposed references:** FR-035, NFR-014, NFR-018, NFR-019, NFR-020, DR-006, DR-011, EIR-005. Use cases: UC-008, UC-024.
- **Dependencies:** CR-001. SA-TC-005, SA-TC-011. Prerequisites: BL-004, BL-007.
- **Acceptance criteria (source-supported):** Verified integration inbox deduplicates provider+event/transaction
  identity; distinct legitimate payment retained, invalid event cannot mutate state.
- **Completion evidence to obtain:** Valid duplicate and invalid/unverified inbox events, distinct real simulated
  transaction references and out-of-order processing; verify effects and exception history.

### BL-081 — Data retention and demo privacy controls

- **Original baseline:** L11184; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-008.
- **Proposed references:** NFR-046, NFR-047, NFR-048, DR-013, DR-014.
- **Dependencies:** Prerequisites: BL-008, BL-016.
- **Acceptance criteria (source-supported):** Synthetic fixtures only; documented retention/deletion/anonymization
  preserving transactional history; no unapproved statutory policy or personal records.
- **Completion evidence to obtain:** Inspect seed/demo fixtures for synthetic data only,
  retention/deletion/anonymization workflow and preserved financial/audit facts; document unresolved retention
  decisions.

### BL-082 — SEO metadata, sitemap and private-page protection

- **Original baseline:** L11185; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-008.
- **Proposed references:** NFR-049, NFR-050.
- **Dependencies:** Prerequisites: BL-030, BL-032, BL-035, BL-074.
- **Acceptance criteria (source-supported):** Public canonical metadata and sitemap contain published catalog only;
  private pages noindex and authenticated; noindex not security boundary.
- **Completion evidence to obtain:** Sitemap and canonical metadata contain only published routes; verify private pages
  enforce authentication in addition to noindex; check missing/unpublished routes.

### BL-083 — Security verification and threat mitigation

- **Original baseline:** L11186; priority **Must**; proposed primary EP-018; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-006, NFR-007, NFR-008, NFR-009, NFR-010, NFR-011, NFR-012, NFR-013, NFR-014, NFR-015,
  NFR-016, NFR-047, EIR-006. Acceptance criteria: AC-018, AC-019, AC-020, AC-034.
- **Dependencies:** CR-007. Prerequisites: BL-016, BL-017, BL-054, BL-065, BL-078.
- **Acceptance criteria (source-supported):** Verify SEC controls, threat cases, authorization negative paths, scans and
  no unresolved critical/high exploitable finding; HTTPS, MFA and live-mode isolation before public exposure.
- **Completion evidence to obtain:** SEC control/threat evidence, authorization regression, dependency and vulnerability
  scans, no known unresolved critical/high exploitable finding at public release.

### BL-084 — Responsive and accessibility verification

- **Original baseline:** L11187; priority **Must**; proposed primary EP-018; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-023, NFR-024, NFR-025, NFR-026, NFR-027, NFR-028, NFR-029, NFR-030, NFR-031, NFR-032,
  NFR-033. Acceptance criteria: AC-030.
- **Dependencies:** Prerequisites: BL-009, BL-030, BL-074.
- **Acceptance criteria (source-supported):** Verify 320–1920 px, keyboard/focus, screen reader, field
  errors/loading/empty/error, BDT/Dhaka/Bengali and release-time supported browser matrix; do not claim WCAG conformance
  untested.
- **Completion evidence to obtain:** Viewport/browser matrix and keyboard/focus/screen reader/error/empty checks; record
  accessibility violations and retest, not an unverified conformance claim.

### BL-085 — Unit, integration and E2E test suites

- **Original baseline:** L11188; priority **Must**; proposed primary EP-018; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-017, NFR-018, NFR-019, NFR-020, NFR-034, NFR-035, NFR-036, NFR-037. Acceptance criteria:
  AC-001, AC-003, AC-007, AC-015, AC-020, AC-025, AC-026.
- **Dependencies:** Prerequisites: BL-006.
- **Acceptance criteria (source-supported):** Run rule/branch, real DB/API integration and E2E suites throughout
  increments; identified business logic at least 80% statement coverage plus critical scenario tests; final regression
  not first testing.
- **Completion evidence to obtain:** CI unit, PostgreSQL integration, API and Playwright E2E outputs for applicable
  critical rules and workflows; measure identified business logic coverage and investigate failures.

### BL-086 — Load and performance testing

- **Original baseline:** L11189; priority **Must**; proposed primary EP-018; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-001, NFR-002, NFR-003, NFR-004, NFR-005.
- **Dependencies:** Prerequisites: BL-085.
- **Acceptance criteria (source-supported):** Defined synthetic load profile and mobile test conditions; LCP ≤2.5s,
  catalog p95 ≤500ms, internal checkout p95 ≤1s excluding provider, 100 concurrent and unexpected error rate <1% under
  the defined workload; measured evidence required.
- **Completion evidence to obtain:** Document synthetic workload, environment, provider exclusions and measurement
  settings; retain p95, LCP, concurrency and unexpected-error reports against SRS.

### BL-087 — Logging, monitoring and health checks

- **Original baseline:** L11190; priority **Must**; proposed primary EP-017; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-013, NFR-022, NFR-040, NFR-041, DR-011.
- **Dependencies:** Prerequisites: BL-007, BL-008.
- **Acceptance criteria (source-supported):** Structured redacted correlation logs, safe health/monitoring and
  authorized error views; configure uptime tracking for 99.5% monthly target, not a measured result.
- **Completion evidence to obtain:** Exercise correlation/redaction, safe health checks and authorized error visibility;
  collect uptime measurement plan and real evidence when available.

### BL-088 — Backup and restoration exercise

- **Original baseline:** L11191; priority **Must**; proposed primary EP-019; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-042, NFR-043, NFR-044, NFR-045, DR-013, DR-014. Acceptance criteria: AC-031.
- **Dependencies:** Prerequisites: BL-004, BL-005, BL-087.
- **Acceptance criteria (source-supported):** Daily encrypted off-host backups and media recovery; restore clean
  environment with integrity/reconciliation, measure RPO ≤24h/RTO ≤4h; exact storage/retention feasibility pending.
- **Refined scenario (proposed):** Given an encrypted off-host backup, when restoration is exercised in isolation, then
  demonstrate integrity and measure actual recovery against RPO/RTO targets; missing evidence is not a pass.
- **Completion evidence to obtain:** Restore encrypted off-host DB/media backup in isolated environment, reconcile
  history/stock/financial data and measure RPO/RTO against targets.

### BL-089 — Staging and portfolio deployment

- **Original baseline:** L11192; priority **Must**; proposed primary EP-019; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-006, NFR-012, NFR-022, NFR-038, NFR-046, EIR-006.
- **Dependencies:** Prerequisites: BL-083, BL-084, BL-085, BL-086, BL-087, BL-088, SPIKE-008.
- **Acceptance criteria (source-supported):** Controlled staging/demo deployment with all applicable mandatory gates and
  smoke/rollback/recovery; synthetic data and no real transactions; hosting/budget open.
- **Completion evidence to obtain:** Staging/demo health, smoke, migration/rollback/recovery evidence and release
  checklist; verify synthetic data, no live payments/courier and required gates.

### BL-090 — Release documentation and evidence

- **Original baseline:** L11193; priority **Must**; proposed primary EP-020; proposed acceptance milestone: MS-009.
- **Proposed references:** NFR-034, NFR-038, NFR-039.
- **Dependencies:** Prerequisites: BL-006.
- **Acceptance criteria (source-supported):** Versioned setup, architecture/API/operations notes, release checklist,
  traceability and reproducible test evidence complete before affected release; maintain incrementally.
- **Completion evidence to obtain:** Reproduce setup from clean environment using versioned docs; verify links, release
  checklist, operations/recovery notes and trace/evidence references.

### BL-091 — Portfolio case study and demonstration

- **Original baseline:** L11194; priority **Must**; proposed primary EP-020; proposed acceptance milestone: MS-010.
- **Proposed references:** NFR-039, NFR-046, DR-014.
- **Dependencies:** Prerequisites: BL-090, BL-089.
- **Acceptance criteria (source-supported):** Publish truthful case study/demo and verified milestones with reproducible
  evidence, limitations and retrospective; no implication of live business operations.
- **Completion evidence to obtain:** Review portfolio claims against actual PR/demo/test/milestone evidence; label
  limitations and simulation, retain retrospective and reproducibility.

<a id="section-08-post-mvp-enhancements"></a>

## 08. Post-MVP Enhancements

### BL-092 — Saved customer addresses

- **Original baseline:** L11200; priority **Should**; proposed primary EP-003; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `006`.
- **Proposed references:** FR-006, NFR-008, NFR-026, NFR-032, NFR-047, DR-001. Use cases: UC-003.
- **Dependencies:** Prerequisites: BL-014.
- **Acceptance criteria (source-supported):** Own saved address CRUD validates format/ownership; existing order
  snapshots unchanged; one-off checkout independent.
- **Completion evidence to obtain:** Saved-address ownership and validation tests, existing order snapshot unchanged;
  disable feature and verify one-off checkout still works.

### BL-093 — Low-stock alerts

- **Original baseline:** L11201; priority **Should**; proposed primary EP-005; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `081`.
- **Proposed references:** FR-081, NFR-027, DR-004. Use cases: UC-020.
- **Dependencies:** Prerequisites: BL-026.
- **Acceptance criteria (source-supported):** Configurable threshold identifies low-stock SKU correctly; optional alert
  behavior and scope verified without changing mandatory balances.
- **Completion evidence to obtain:** Threshold boundary and stock balance unaffected, scoped read and optional alert
  behavior; verify mandatory inventory works with feature disabled.

### BL-094 — Customer support notes

- **Original baseline:** L11202; priority **Should**; proposed primary EP-014; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `087`.
- **Proposed references:** FR-087, NFR-008, NFR-047, DR-012. Use cases: UC-028.
- **Dependencies:** API gaps: EP-G15. Prerequisites: BL-075.
- **Acceptance criteria (source-supported):** Scoped support note recording/read authorized and audited, no public leak;
  not required for mandatory return reasons.
- **Completion evidence to obtain:** Authorized scoped notes and unauthorized access tests, audit and no public leak;
  mandatory review reasons work without notes.

### BL-095 — Coupons and eligibility rules

- **Original baseline:** L11203; priority **Should**; proposed primary EP-015; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `026, 090, 091`.
- **Proposed references:** FR-026, FR-090, FR-091, NFR-008, NFR-017, NFR-018, NFR-029, DR-010, DR-015. Use cases:
  UC-007, UC-029. Acceptance criteria: AC-027, AC-028.
- **Dependencies:** CR-005. SA-TC-012. Prerequisites: BL-041, BL-043, BL-016.
- **Acceptance criteria (source-supported):** Authorized coupon lifecycle and one eligible coupon/order, validate
  usage/date, exact half-up/largest remainder; no negative merchandise and preserve purchase allocation.
- **Refined scenario (proposed):** Given eligible coupon discount allocated across items, when order totals and later
  refundable amounts are computed, then preserve the approved exact minor-unit and largest-remainder allocation and
  original purchase values.
- **Completion evidence to obtain:** Eligible/ineligible, expired/usage limit and concurrent coupon redemption;
  reconcile exact allocation and preserved snapshots; disable coupons and verify zero-discount quote.

### BL-096 — Promotional campaigns

- **Original baseline:** L11204; priority **Should**; proposed primary EP-015; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `092`.
- **Proposed references:** FR-092, NFR-008, NFR-023, DR-003, DR-012. Use cases: UC-029.
- **Dependencies:** Prerequisites: BL-019, BL-016.
- **Acceptance criteria (source-supported):** Authorized campaigns/featured collections with validity; published
  eligible catalog only and distinct from mandatory collection management.
- **Completion evidence to obtain:** Campaign validity, publication and eligible collections; scoped administration and
  disabled-feature storefront unaffected.

### BL-097 — Dynamic homepage merchandising

- **Original baseline:** L11205; priority **Should**; proposed primary EP-015; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `093`.
- **Proposed references:** FR-093, NFR-008, NFR-023, NFR-024, DR-003, DR-012. Use cases: UC-029.
- **Dependencies:** API gaps: EP-G19. Prerequisites: BL-031, BL-016.
- **Acceptance criteria (source-supported):** Authorized dynamic banners/featured products; accessible imagery/links and
  only eligible publication; mandatory homepage remains functional disabled.
- **Completion evidence to obtain:** Banner content validity, accessible links/imagery, authorization and safe eligible
  projection; base homepage works with feature disabled.

### BL-098 — Sales, inventory and financial dashboards

- **Original baseline:** L11206; priority **Should**; proposed primary EP-016; proposed acceptance milestone: v1.1
  (deferred); original FR cell: `095–097`.
- **Proposed references:** FR-095, FR-096, FR-097, NFR-008, NFR-029, NFR-030, NFR-047, DR-010, DR-015. Use cases: UC-030.
- **Dependencies:** CR-008. API gaps: EP-G18. Prerequisites: BL-043, BL-060, BL-062, BL-068, BL-073.
- **Acceptance criteria (source-supported):** CR-008 event-based gross merchandise sales on delivery; net
  discounts/return adjustments, collection/settlement separate, original cost/eligible reversal; Dhaka start
  inclusive/end exclusive and role-scoped reports.
- **Refined scenario (proposed):** Given delivery in one reporting interval and return in a later interval, when reports
  are generated, then recognize original delivery and later adjustment separately, not rewrite the earlier period.
- **Completion evidence to obtain:** Reconcile delivered recognition, return adjustments, original COGS and
  collection/settlement against source records; test Dhaka interval boundary and scoped reports.

### BL-099 — Wishlist

- **Original baseline:** L11207; priority **Could**; proposed primary EP-007; proposed acceptance milestone: v1.2
  (deferred); original FR cell: `016`.
- **Proposed references:** FR-016, NFR-008, NFR-047, DR-001. Use cases: UC-013.
- **Dependencies:** API gaps: EP-G14. Prerequisites: BL-012, BL-035.
- **Acceptance criteria (source-supported):** Authenticated own wishlist add/remove without reservation; no unpublished
  product exposure, exact endpoint deferred.
- **Completion evidence to obtain:** Own authenticated add/remove and forbidden other-account access; unpublished items
  hidden and reservation unchanged; unresolved route not implemented by assumption.

### BL-100 — CSV report export

- **Original baseline:** L11208; priority **Could**; proposed primary EP-016; proposed acceptance milestone: v1.2
  (deferred); original FR cell: `098`.
- **Proposed references:** FR-098, NFR-008, NFR-047, DR-015. Use cases: UC-030.
- **Dependencies:** API gaps: EP-G18. Prerequisites: BL-098.
- **Acceptance criteria (source-supported):** Authorized scoped CSV export respects report filters and privacy;
  candidate export grants and sanitization resolved; depends on enabled reporting.
- **Completion evidence to obtain:** Filter/export totals match authorized report; deny candidate permission until
  approved, verify CSV formula-injection handling and privacy before feature enablement.

### BL-101 — Verified product reviews

- **Original baseline:** L11209; priority **Could**; proposed primary EP-006; proposed acceptance milestone: v1.2
  (deferred); original FR cell: `100`.
- **Proposed references:** FR-100, NFR-008, NFR-009, NFR-047, DR-005, DR-012. Use cases: UC-014.
- **Dependencies:** API gaps: EP-G16. Prerequisites: BL-053, BL-060, BL-016.
- **Acceptance criteria (source-supported):** Verified purchase review submission and separately authorized moderation;
  public projection safe, no fabricated reviews, endpoint/grant decisions resolved.
- **Completion evidence to obtain:** Verified eligible purchase and non-purchaser rejection, authorized moderation and
  public projection; disabled-feature flow unaffected, candidate route/grants unresolved.

<a id="section-09-dependency-and-release-reconciliation"></a>

## 09. Dependency and Release Reconciliation

Do not treat the original BL number as a linear development order. Proposed dependency graph in §§03–08 is acyclic when
considering BL-to-BL references, but is not a computed schedule; exact issue-level dependency order and estimates must
be refined. Explicit slice gates supersede simplistic whole-item blocking. Before starting a protected feature, resolve
the relevant AUT/SEC action grants and API contract. Exact staff bootstrap/approval/MFA recovery, guest proof, session
revocation ordering, DTOs, database constraints, provider handling, media privacy, job retry/lease, per-unit residuals
and policy publication remain open. Initial private development auth is not authorization to expose admin publicly.

| Early requirement | Later item / acceptance | Proposed sequencing rule |
| --- | --- | --- |
| Minimal private auth and RBAC | BL-015–017, BL-074 | I03 private staff path only; authorize every command from first use, full role lifecycle and privileged MFA before public exposure; no bypass. |
| Initial catalog draft/variant/publication/receipt | BL-018–028 | I03 narrow slices can precede complete media/collections/editor; valid minimum product publication required; finalize all mandatory fields before full BL-024 acceptance. |
| Public homepage/list/detail/variant, guest cart | BL-030–039 | I04 narrow guest slice; account cart/merge follows identity; no reservation at cart. |
| Delivery rules, accepted terms | BL-040, BL-076–077 | Implement initial serviceable zone/charge and versioned mandatory policy/terms before checkout; later complete admin UI does not block safe narrow setup. |
| Guest order proof | BL-042–044, BL-052/054 | Create authoritative order and safe verified proof together as needed; unresolved post-checkout proof design gates access, not relaxed order authorization. Receipt can use verified access only. |
| Quote/order placement UI | BL-041–044 | Agree quote/request contracts first; checkout UI/form can develop alongside domain commands; integrated acceptance requires atomic placement and idempotency. |
| Reservation release and consume | BL-029/051/056/059 | Release path necessary for COD expiry/cancel early; consumption only on handover later. BL-028 reservation before checkout; no terminal release on unknown provider outcome. |
| COD demo | BL-045/051/056 | Thin demonstration is private, not full MVP. If expiry or other guard not complete, do not expose as a live-capable workflow; document limited test scope, complete rules before feature acceptance. |
| Jobs/inbox/notifications | BL-079/080/063 | Establish durable minimal job/verification infrastructure before identity delivery and expiry/payment dependent work; extend events gradually. No direct public notification-send endpoint. |
| Audit & logging | BL-078/087 | Critical mutations and auth denials log appropriately from first implementation; complete scoped search/monitoring later. |
| Payment/refund obligations | BL-047/49/50/56, BL-071–073 | Durable financial exceptions and safe cancellation obligations during commerce; full refund workflow later. BL-071 related payment/COD source depending on transaction type, not both required for every refund. No unresolved financial handling in release. |
| Private evidence | BL-064/065 | Request/evidence intent and safe attachment contract designed jointly; no public storage. Complete submission acceptance only when evidence path applicable. |
| Financial fact persistence | BL-025/043/060/062/068/071/073 | DR-015 cost snapshots, recognition events, collection/settlement and eligible COGS reversal captured now; dashboards only BL-098 S. |
| UI, quality, documentation | BL-009/010/083–086/090 | Progressive high-fidelity design before affected DoR, verification with each increment, release-wide review later; do not postpone all testing/docs. |
| Deployment | BL-005/089, SPIKE-008 | Local Compose and deployment feasibility early, final staged demo only after all mandatory applicable gates. |

### Milestone and early slice handoff

Original milestone effort and target weeks stay in PMP §09. Proposed main acceptance associations in §§03–08 do not
allocate hours to individual BLs; do not recompute workload totals by number of linked items. MS-001 (100h) covers first
two cycles and foundation; MS-002 (225h) is thin internal demo around week 13, drawing partial BLs from MS-003–005 and
core settings/policy/guard work. MS-003 complete identity/catalog/inventory; MS-004 complete shopping; MS-005 commerce;
MS-006 fulfillment; MS-007 after-sales; MS-008 remaining admin; MS-009 QA/release; MS-010 portfolio evidence. No
invented MS-011. Internal v0.1–0.6 and v0.9 are labels, not mandatory published deadlines; v1.0 needs all 86 M FR and
applicable NFR/DR/EIR, not 91 feature-only FR. S deferred v1.1, C deferred v1.2; CSV export depends on optional
reporting. A failed or unavailable sandbox experiment must be documented, not passed; approved mock mode remains a
possible simulation path. No live payments/courier or real customer records.

### Release classification guard

Original 91 M items include delivery, design, security, tests, documents and portfolio presentation. The seven S and
three C rows are preserved exactly. Do not make BL-092 (saved addresses) a checkout prerequisite; BL-093 low-stock
threshold S separate from stock invariant; BL-094 support notes S separate from required review reasons; BL-095 coupon
conditional separate from exact money and zero-discount quote; BL-096/097 optional merchandising separate from public
collections/homepage; BL-098 reporting UI S separate from mandatory audit/operational queues and DR-015; BL-100 optional
export depends on enabled reports; BL-099 and BL-101 require own-session/verified purchase and approved permissions. No
new scope additions without approved change request.

### Workstream dependency handoff

Use the 13 original dependency rows and sequencing constraints in
[PMP §11](development-plan.md#section-11-dependencies-and-critical-path). Resolve slice/interface blockers and record
the actual issue link, owner and next action at refinement. The original workstream plan remains authoritative; no
computed task-level critical path or start/finish dates are asserted. Maintain the proposed BL graph only as a planning
aid. In particular, design identity/guest verification and order placement jointly; bring minimal settings, policy,
audit, job and integration infrastructure forward as needed instead of blocking every thin slice on completion of the
whole later milestone.

<a id="section-10-refinement-and-estimation"></a>

## 10. Refinement and Estimation

The following BL-028 task rows are the original example with exact IDs and hours; no estimate is assigned to the
remaining 100 original items. Source acceptance references AC-003, SA-TC-001, applicable INV-001–008 and INV-030. The
30h is already included in the inventory work package and 1,275h base, not additional. The 50h spike budget and first
four iteration totals likewise overlap base estimates. Original planning assumption 25h/week, 50h/iteration, base 1,275h
\+ 255h reserve = 1,530h, 61.2 weeks rounded 62; actual capacity and measured velocity unknown. No committed calendar
dates.

| Task ID | Original development task | Original effort | Source |
| --- | --- | --- | --- |
| TASK-INV-001 | Finalize stock balance and reservation schema | 3h | L11221 |
| TASK-INV-002 | Create database constraints and indexes | 2h | L11222 |
| TASK-INV-003 | Implement atomic conditional stock update | 4h | L11223 |
| TASK-INV-004 | Implement multi-SKU transaction orchestration | 5h | L11224 |
| TASK-INV-005 | Integrate stock movement records | 3h | L11225 |
| TASK-INV-006 | Implement stock-related domain errors | 2h | L11226 |
| TASK-INV-007 | Write concurrent reservation integration tests | 5h | L11227 |
| TASK-INV-008 | Verify rollback and idempotency behavior | 4h | L11228 |
| TASK-INV-009 | Document contracts and implementation decisions | 2h | L11229 |
| **Total** | | **30h** | |

| Spike | Original experiment | Timebox | Original completion evidence | Proposed BL / source iteration association | Source |
| --- | --- | ---: | --- | --- | --- |
| SPIKE-001 | Framework and runtime compatibility | 5h | Working build with pinned dependencies | BL-002–006, I01-004 | L11244 |
| SPIKE-002 | PostgreSQL concurrent reservations | 6h | Passing last-item concurrency test | BL-025/028/043, I01-008 | L11245 |
| SPIKE-003 | Cross-module transaction context | 5h | Verified full rollback | BL-028/043/072, I01-009 | L11246 |
| SPIKE-004 | SSLCOMMERZ sandbox | 8h | Verified integration capabilities and limitations | BL-048, BL-046–050/073 | L11247 |
| SPIKE-005 | Durable job failure recovery | 8h | Worker restart and deduplication evidence | BL-079/063/050/051 | L11248 |
| SPIKE-006 | Sessions, MFA and RBAC | 8h | Authentication and revocation demonstration | BL-012/015–017/054/083 | L11249 |
| SPIKE-007 | S3-compatible object storage | 5h | Secure public/private media tests | BL-022/065 | L11250 |
| SPIKE-008 | Docker deployment | 5h | Running containers and health checks | BL-005/089, I02 | L11251 |
| **Total** | | **50h** | | | |

### First four iterations — original tasks and estimates

Mapping below is a proposed issue association, not an execution status or additional effort. I02–04 source has no task
IDs. I01-001 already has documentation evidence, but final package/index acceptance pending. The source I01-002
prerequisite is actual local machine verification; do not claim Git or apps initialized. Four cycles total 200h. I05
onward rolling wave.

| Iteration | Original task ID | Original task | Hours | Proposed related items | Source |
| --- | --- | --- | ---: | --- | --- |
| I01 | I01-001 | Consolidate approved SRS amendments and document index | 6h | BL-001 | L11594 |
| I01 | I01-002 | Initialize Git repository and pnpm workspace | 4h | BL-002 | L11595 |
| I01 | I01-003 | Bootstrap Next.js and NestJS applications | 4h | BL-003 | L11596 |
| I01 | I01-004 | Runtime and framework compatibility spike | 5h | SPIKE-001 / BL-003 | L11597 |
| I01 | I01-005 | PostgreSQL, Prisma and Docker Compose foundation | 7h | BL-004/005 | L11598 |
| I01 | I01-006 | Environment validation and secret handling | 3h | BL-008 | L11599 |
| I01 | I01-007 | CI, lint, type check and test foundation | 5h | BL-006 | L11600 |
| I01 | I01-008 | Atomic reservation concurrency spike | 6h | SPIKE-002 / BL-028 | L11601 |
| I01 | I01-009 | Shared transaction rollback spike | 5h | SPIKE-003 / BL-043 | L11602 |
| I01 | I01-010 | README, review and next iteration planning | 5h | BL-001/090 | L11603 |
| I02 | — | Shared API response and error contracts | 5h | BL-007 | L11614 |
| I02 | — | Initial identity and catalog schema design | 7h | BL-004/011/020 | L11615 |
| I02 | — | Docker deployment feasibility spike | 5h | SPIKE-008 / BL-005 | L11616 |
| I02 | — | Initial application layouts and navigation | 7h | BL-030/074 | L11617 |
| I02 | — | High-fidelity storefront direction and key screens | 10h | BL-010 | L11618 |
| I02 | — | Design token implementation | 5h | BL-009 | L11619 |
| I02 | — | Shared buttons, inputs, dialogs and status components | 7h | BL-009 | L11620 |
| I02 | — | Responsive checks, documentation and review | 4h | BL-084/090 | L11621 |
| I03 | — | Minimal private development staff authentication | 8h | BL-015/016 | L11630 |
| I03 | — | Product, category and variant schema | 7h | BL-004/018/020/021 | L11631 |
| I03 | — | Product creation and publication vertical slice | 10h | BL-020/021/024 | L11632 |
| I03 | — | Initial product editor UI | 8h | BL-020/023 | L11633 |
| I03 | — | Stock balance and receiving workflow | 10h | BL-025/026 | L11634 |
| I03 | — | Integration tests and review | 7h | BL-085 | L11635 |
| I04 | — | Public catalog API | 7h | BL-031–035 | L11644 |
| I04 | — | Homepage and product listing vertical slice | 10h | BL-030–032 | L11645 |
| I04 | — | Product details and variant selector | 10h | BL-035/036 | L11646 |
| I04 | — | Guest cart persistence | 8h | BL-037 | L11647 |
| I04 | — | Cart UI and validation | 8h | BL-037/038 | L11648 |
| I04 | — | Integration and responsive tests | 7h | BL-084/085 | L11649 |

### Estimate ownership and change handling

The PMP §08 three-point estimates remain 910h optimistic, 1,275h most likely and 1,840h pessimistic. The base plus 255h
(20%) reserve = 1,530h; at assumed 25 productive hours/week this is 61.2 weeks, rounded to 62, or 31 two-week
iterations. Not a deadline. The representative 30h, 50h spike timeboxes and 200h first four iterations overlap the base,
not additional budget. Do not allocate a uniform estimate to every BL; break near-term ready work into small tasks,
record estimated and actual hours once on the board, and review forecast against observed velocity. Actual availability,
equipment, hosting, budget and technical feasibility remain unverified. If an experiment cannot establish feasibility in
its timebox, record the evidence and revisit the ADR; do not silently claim success or change technology.

<a id="section-11-execution-and-quality-gates"></a>

## 11. Execution and Quality Gates

Use GitHub Issues/Projects only after repository creation and owner setup decision; current source board is
illustrative. Source hierarchy: initiative → epic → feature → user story → development task → test case. Stable Markdown
is a baseline, not a duplicate sprint board. Issue fields from §7.43: Type (Epic, feature, task, bug, spike,
documentation), Priority (Must, Should, Could), Status (Backlog, Ready, In Progress, Review, Done, Blocked), Module,
Estimate, Actual effort, Iteration, Milestone, Requirement IDs, Dependency. Proposed project association field: parent
epic / BL ID and linked child issues, where supported. Do not claim GitHub configuration exists. Use statuses/DoR/DoD in
PMP/ENG, maximum one active implementation item and two awaiting review. Blocked-item WIP counting unresolved; explicit
blocker and next action. No auto-close on commit, approval, time spent or partial slice. No issue status asserted from
this audit; BL-001 evidence pending final baseline and index review. Post-MVP items deferred, not deleted.

### Planned issue refinement schema (template; not live)

- Title `[BL-ID] Original title` (child task retains parent reference; original TASK-INV and I01 IDs only where source supplied).
- Objective / scope / explicit out of scope; type, primary EP, relevant FR/NFR/DR/EIR; use case and exact BR/INV
  references confirmed from authoritative docs; affected CR, source AC and candidate acceptance scenarios.
- Dependencies: blocking issue or slice/interface, actual gate/evidence, unresolved decision and resolution owner;
  relevant API/DB/UX/permission references. Technical approach candidate until evidence and approval where required.
- Given/When/Then positive path plus meaningful negative, permission, state, idempotency/race or failure/recovery tests
  as applicable; DoR and DoD from ENG. Test IDs added by test planning/implementation, never invented as source AC.
- Estimate in hours only when refined, actual effort tracked once, iteration/milestone as assigned, release priority,
  status, PR and test evidence, N/A rationale. Parent closes only after all applicable child outcomes and acceptance. No
  duplicate work hours for shared tasks; cross-link instead.

### Verification and scope control

ENG owns 10 DoR, 15 DoD, 8 QG and severity criteria. For high-risk operations verify real database concurrency, server
authorization, rollback, deduplication, immutable financial/history and external uncertainty; for UI include accessible
keyboard/focus, loading/empty/error/recovery, responsive states and applicable UX verification. For spikes record
pass/fail/blocked, environment, reproducible output and decision disposition, not just elapsed timebox. For docs verify
source, identifiers, content and index; for operations prove backup/restore/health and smoke; for release require all
applicable mandatory requirements and evidence. Do not use generic completion criteria alone: §§03–08 include per-item
outcomes and selected Given/When/Then refinements; complete other scenarios at issue refinement. Actual test execution
and full RTM are separate. Formal CR to change scope/priority/requirements; task decomposition and proposed sequencing
can adapt without silently changing baseline. Use approved PD-001–020 and PMP; no scope deletion.

### Execution checklist at kickoff

Use the canonical issue template in ENG Appendix A, not a copied editable template here. The first development slice
must have verified machine/tool prerequisites, approved foundational baseline and index, selected and estimated work,
named blocking decisions, objective acceptance checks, and a reviewable output. Configure status fields and WIP rules
only when the repository exists. Every implementation issue is gated by the applicable 10 DoR criteria before selection,
15 DoD criteria before closure and 8 QG checks at applicable phase/release boundaries. The source illustrative Ready
column is not an actual status; no evidence from the document-only phase proves implementation done.

<a id="section-12-traceability-and-open-decisions"></a>

## 12. Traceability and Open Decisions

All 171 effective SRS requirement IDs have at least one proposed BL association. This is a bidirectional *planning
association* check, not a coverage claim for implementation, test execution, mandatory acceptance or all source BR/INV
chains. The requirement register remains authoritative in SRS. Doc 20 owns full RTM with BREQ/BR/INV, UC, AC, release,
implementation/test/evidence disposition. When a requirement spans work, all applicable pieces must be accepted; one
linked BL done does not close an FR. The table below is a validation index, derived from the item records in §§03–08;
update from those records, not as an independently maintained requirement definition. FR-055 is internal and
cross-cutting; optional FR-026 is never mandatory merely because FR-027 uses exact money arithmetic. FR-094 and DR-015
are mandatory independent of optional CMS/report screens. BREQ-021 loyalty and BREQ-022 POS remain deferred outside this
release scope.

| Requirement ID | Source priority (FR only) | Proposed associated BLs |
| --- | --- | --- |
| FR-001 | M | BL-011 |
| FR-002 | M | BL-012 |
| FR-003 | M | BL-011 |
| FR-004 | M | BL-013 |
| FR-005 | M | BL-014 |
| FR-006 | S | BL-092 |
| FR-007 | M | BL-042 |
| FR-008 | M | BL-013 |
| FR-009 | M | BL-031 |
| FR-010 | M | BL-032 |
| FR-011 | M | BL-032 |
| FR-012 | M | BL-033 |
| FR-013 | M | BL-034 |
| FR-014 | M | BL-034 |
| FR-015 | M | BL-035, BL-036 |
| FR-016 | C | BL-099 |
| FR-017 | M | BL-037, BL-038 |
| FR-018 | M | BL-037, BL-038 |
| FR-019 | M | BL-037 |
| FR-020 | M | BL-037, BL-038 |
| FR-021 | M | BL-037, BL-039 |
| FR-022 | M | BL-038, BL-039 |
| FR-023 | M | BL-042 |
| FR-024 | M | BL-040, BL-042 |
| FR-025 | M | BL-040 |
| FR-026 | S | BL-095 |
| FR-027 | M | BL-041 |
| FR-028 | M | BL-028, BL-043 |
| FR-029 | M | BL-043, BL-052 |
| FR-030 | M | BL-044 |
| FR-031 | M | BL-045 |
| FR-032 | M | BL-046, BL-048 |
| FR-033 | M | BL-047, BL-049 |
| FR-034 | M | BL-047, BL-049 |
| FR-035 | M | BL-049, BL-080 |
| FR-036 | M | BL-049, BL-050 |
| FR-037 | M | BL-050 |
| FR-038 | M | BL-062 |
| FR-039 | M | BL-071, BL-072, BL-073 |
| FR-040 | M | BL-053 |
| FR-041 | M | BL-054 |
| FR-042 | M | BL-055 |
| FR-043 | M | BL-045, BL-051 |
| FR-044 | M | BL-047, BL-049, BL-050 |
| FR-045 | M | BL-056, BL-057, BL-059, BL-061 |
| FR-046 | M | BL-056 |
| FR-047 | M | BL-052 |
| FR-048 | M | BL-056, BL-057, BL-059, BL-061 |
| FR-049 | M | BL-040, BL-076 |
| FR-050 | M | BL-058 |
| FR-051 | M | BL-058 |
| FR-052 | M | BL-060 |
| FR-053 | M | BL-054, BL-060 |
| FR-054 | M | BL-060, BL-061 |
| FR-055 | M | BL-063 |
| FR-056 | M | BL-064 |
| FR-057 | M | BL-064 |
| FR-058 | M | BL-064, BL-065 |
| FR-059 | M | BL-066 |
| FR-060 | M | BL-067 |
| FR-061 | M | BL-068 |
| FR-062 | M | BL-069, BL-070 |
| FR-063 | M | BL-071, BL-072, BL-073 |
| FR-064 | M | BL-063, BL-066, BL-070 |
| FR-065 | M | BL-020 |
| FR-066 | M | BL-018 |
| FR-067 | M | BL-019 |
| FR-068 | M | BL-021 |
| FR-069 | M | BL-021 |
| FR-070 | M | BL-023 |
| FR-071 | M | BL-022, BL-023 |
| FR-072 | M | BL-024 |
| FR-073 | M | BL-024 |
| FR-074 | M | BL-025, BL-026, BL-028 |
| FR-075 | M | BL-025 |
| FR-076 | M | BL-027 |
| FR-077 | M | BL-027, BL-028 |
| FR-078 | M | BL-029, BL-050, BL-051 |
| FR-079 | M | BL-029, BL-059 |
| FR-080 | M | BL-025, BL-026, BL-027, BL-029, BL-068 |
| FR-081 | S | BL-093 |
| FR-082 | M | BL-015 |
| FR-083 | M | BL-017 |
| FR-084 | M | BL-017 |
| FR-085 | M | BL-016, BL-074 |
| FR-086 | M | BL-075 |
| FR-087 | S | BL-094 |
| FR-088 | M | BL-078 |
| FR-089 | M | BL-076 |
| FR-090 | S | BL-095 |
| FR-091 | S | BL-095 |
| FR-092 | S | BL-096 |
| FR-093 | S | BL-097 |
| FR-094 | M | BL-077 |
| FR-095 | S | BL-098 |
| FR-096 | S | BL-098 |
| FR-097 | S | BL-098 |
| FR-098 | C | BL-100 |
| FR-099 | M | BL-078 |
| FR-100 | C | BL-101 |
| NFR-001 | Applicable scope | BL-031, BL-032, BL-035, BL-086 |
| NFR-002 | Applicable scope | BL-032, BL-033, BL-034, BL-086 |
| NFR-003 | Applicable scope | BL-041, BL-086 |
| NFR-004 | Applicable scope | BL-033, BL-086 |
| NFR-005 | Applicable scope | BL-033, BL-086 |
| NFR-006 | Applicable scope | BL-083, BL-089 |
| NFR-007 | Applicable scope | BL-011, BL-012, BL-013, BL-015, BL-083 |
| NFR-008 | Applicable scope | BL-012, BL-014, BL-015, BL-016, BL-017, BL-018, BL-019, BL-020, BL-021, BL-022, BL-024, BL-026, BL-037, BL-045, BL-052, BL-053, BL-054, BL-055, BL-056, BL-057, BL-058, BL-061, BL-062, BL-064, BL-065, BL-066, BL-067, BL-072, BL-074, BL-075, BL-076, BL-077, BL-078, BL-083, BL-092, BL-094, BL-095, BL-096, BL-097, BL-098, BL-099, BL-100, BL-101 |
| NFR-009 | Applicable scope | BL-007, BL-011, BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-038, BL-041, BL-065, BL-076, BL-083, BL-101 |
| NFR-010 | Applicable scope | BL-011, BL-012, BL-013, BL-015, BL-054, BL-083 |
| NFR-011 | Applicable scope | BL-012, BL-013, BL-015, BL-016, BL-017, BL-054, BL-083 |
| NFR-012 | Applicable scope | BL-008, BL-083, BL-089 |
| NFR-013 | Applicable scope | BL-008, BL-011, BL-012, BL-013, BL-015, BL-078, BL-083, BL-087 |
| NFR-014 | Applicable scope | BL-047, BL-049, BL-060, BL-080, BL-083 |
| NFR-015 | Applicable scope | BL-083 |
| NFR-016 | Applicable scope | BL-015, BL-016, BL-017, BL-083 |
| NFR-017 | Applicable scope | BL-004, BL-025, BL-026, BL-027, BL-028, BL-029, BL-037, BL-038, BL-039, BL-043, BL-045, BL-047, BL-050, BL-051, BL-056, BL-057, BL-059, BL-061, BL-062, BL-064, BL-067, BL-068, BL-069, BL-070, BL-071, BL-072, BL-073, BL-079, BL-085, BL-095 |
| NFR-018 | Applicable scope | BL-025, BL-027, BL-028, BL-029, BL-039, BL-043, BL-044, BL-045, BL-049, BL-050, BL-051, BL-056, BL-059, BL-062, BL-063, BL-068, BL-069, BL-070, BL-071, BL-072, BL-073, BL-079, BL-080, BL-085, BL-095 |
| NFR-019 | Applicable scope | BL-022, BL-039, BL-046, BL-047, BL-048, BL-049, BL-050, BL-058, BL-060, BL-061, BL-063, BL-070, BL-073, BL-079, BL-080, BL-085 |
| NFR-020 | Applicable scope | BL-022, BL-046, BL-047, BL-048, BL-049, BL-050, BL-051, BL-058, BL-060, BL-061, BL-062, BL-063, BL-073, BL-079, BL-080, BL-085 |
| NFR-021 | Applicable scope | BL-020, BL-023, BL-024, BL-043, BL-052, BL-056 |
| NFR-022 | Applicable scope | BL-087, BL-089 |
| NFR-023 | Applicable scope | BL-009, BL-010, BL-030, BL-031, BL-032, BL-034, BL-035, BL-036, BL-037, BL-042, BL-074, BL-077, BL-084, BL-096, BL-097 |
| NFR-024 | Applicable scope | BL-009, BL-010, BL-030, BL-031, BL-035, BL-036, BL-042, BL-077, BL-084, BL-097 |
| NFR-025 | Applicable scope | BL-009, BL-010, BL-030, BL-036, BL-074, BL-084 |
| NFR-026 | Applicable scope | BL-007, BL-009, BL-010, BL-014, BL-038, BL-040, BL-042, BL-084, BL-092 |
| NFR-027 | Applicable scope | BL-007, BL-009, BL-010, BL-030, BL-034, BL-036, BL-074, BL-084, BL-093 |
| NFR-028 | Applicable scope | BL-009, BL-010, BL-066, BL-072, BL-076, BL-084 |
| NFR-029 | Applicable scope | BL-023, BL-037, BL-038, BL-040, BL-041, BL-052, BL-076, BL-084, BL-095, BL-098 |
| NFR-030 | Applicable scope | BL-084, BL-098 |
| NFR-031 | Applicable scope | BL-009, BL-014, BL-030, BL-033, BL-084 |
| NFR-032 | Applicable scope | BL-014, BL-040, BL-042, BL-076, BL-084, BL-092 |
| NFR-033 | Applicable scope | BL-010, BL-030, BL-084 |
| NFR-034 | Applicable scope | BL-001, BL-002, BL-003, BL-004, BL-006, BL-007, BL-085, BL-090 |
| NFR-035 | Applicable scope | BL-006, BL-085 |
| NFR-036 | Applicable scope | BL-006, BL-085 |
| NFR-037 | Applicable scope | BL-006, BL-085 |
| NFR-038 | Applicable scope | BL-006, BL-089, BL-090 |
| NFR-039 | Applicable scope | BL-001, BL-002, BL-003, BL-004, BL-005, BL-006, BL-008, BL-090, BL-091 |
| NFR-040 | Applicable scope | BL-078, BL-087 |
| NFR-041 | Applicable scope | BL-087 |
| NFR-042 | Applicable scope | BL-088 |
| NFR-043 | Applicable scope | BL-088 |
| NFR-044 | Applicable scope | BL-088 |
| NFR-045 | Applicable scope | BL-088 |
| NFR-046 | Applicable scope | BL-081, BL-089, BL-091 |
| NFR-047 | Applicable scope | BL-014, BL-016, BL-042, BL-052, BL-053, BL-054, BL-055, BL-063, BL-064, BL-065, BL-066, BL-074, BL-075, BL-078, BL-081, BL-083, BL-092, BL-094, BL-098, BL-099, BL-100, BL-101 |
| NFR-048 | Applicable scope | BL-081 |
| NFR-049 | Applicable scope | BL-031, BL-032, BL-035, BL-077, BL-082 |
| NFR-050 | Applicable scope | BL-082 |
| DR-001 | Applicable scope | BL-004, BL-011, BL-012, BL-014, BL-015, BL-017, BL-020, BL-021, BL-043, BL-044, BL-075, BL-092, BL-099 |
| DR-002 | Applicable scope | BL-021 |
| DR-003 | Applicable scope | BL-018, BL-019, BL-020, BL-021, BL-022, BL-023, BL-024, BL-032, BL-033, BL-035, BL-096, BL-097 |
| DR-004 | Applicable scope | BL-025, BL-026, BL-027, BL-028, BL-029, BL-039, BL-051, BL-059, BL-068, BL-069, BL-070, BL-093 |
| DR-005 | Applicable scope | BL-043, BL-052, BL-053, BL-055, BL-101 |
| DR-006 | Applicable scope | BL-045, BL-046, BL-047, BL-049, BL-050, BL-062, BL-080 |
| DR-007 | Applicable scope | BL-071, BL-072, BL-073 |
| DR-008 | Applicable scope | BL-058, BL-059, BL-060, BL-061, BL-070 |
| DR-009 | Applicable scope | BL-064, BL-065, BL-066, BL-067, BL-068, BL-069, BL-070, BL-071 |
| DR-010 | Applicable scope | BL-023, BL-025, BL-038, BL-040, BL-041, BL-043, BL-047, BL-062, BL-069, BL-071, BL-073, BL-095, BL-098 |
| DR-011 | Applicable scope | BL-004, BL-025, BL-026, BL-029, BL-045, BL-051, BL-055, BL-056, BL-057, BL-059, BL-060, BL-061, BL-063, BL-077, BL-078, BL-079, BL-080, BL-087 |
| DR-012 | Applicable scope | BL-016, BL-017, BL-027, BL-056, BL-057, BL-062, BL-066, BL-067, BL-072, BL-076, BL-077, BL-078, BL-094, BL-096, BL-097, BL-101 |
| DR-013 | Applicable scope | BL-024, BL-078, BL-081, BL-088 |
| DR-014 | Applicable scope | BL-081, BL-088, BL-091 |
| DR-015 | Applicable scope | BL-025, BL-043, BL-060, BL-062, BL-068, BL-071, BL-073, BL-095, BL-098, BL-100 |
| EIR-001 | Applicable scope | BL-046, BL-048, BL-073 |
| EIR-002 | Applicable scope | BL-058, BL-060, BL-062 |
| EIR-003 | Applicable scope | BL-011, BL-013, BL-063 |
| EIR-004 | Applicable scope | BL-022, BL-065 |
| EIR-005 | Applicable scope | BL-022, BL-046, BL-048, BL-050, BL-058, BL-062, BL-063, BL-065, BL-073, BL-079, BL-080 |
| EIR-006 | Applicable scope | BL-008, BL-046, BL-048, BL-083, BL-089 |

### Verification anchor audit

All 34 original AC IDs have a proposed association, and all 18 SA-TC identifiers are mapped below in addition to the
item records. Use SRS effective acceptance clarifications, not original AC in isolation. SA-TC references are not new
test IDs. All eight approved amendments remain binding; the BL associations below indicate affected work, not a new
amendment. Full traceability and test specifications remain Docs 20–21 and implementation artifacts.

| Original AC | Proposed BL associations |
| --- | --- |
| AC-001 | BL-020, BL-021, BL-024, BL-085 |
| AC-002 | BL-036, BL-037, BL-038 |
| AC-003 | BL-028, BL-043, BL-085 |
| AC-004 | BL-038, BL-041 |
| AC-005 | BL-042 |
| AC-006 | BL-040, BL-041 |
| AC-007 | BL-043, BL-044, BL-085 |
| AC-008 | BL-045 |
| AC-009 | BL-046, BL-047 |
| AC-010 | BL-049 |
| AC-011 | BL-047, BL-049 |
| AC-012 | BL-029, BL-050 |
| AC-013 | BL-049, BL-050 |
| AC-014 | BL-029, BL-051, BL-056 |
| AC-015 | BL-029, BL-059, BL-070, BL-085 |
| AC-016 | BL-056, BL-057, BL-060 |
| AC-017 | BL-020, BL-023, BL-024, BL-043, BL-052 |
| AC-018 | BL-016, BL-053, BL-083 |
| AC-019 | BL-016, BL-052, BL-054, BL-083 |
| AC-020 | BL-016, BL-072, BL-074, BL-078, BL-083, BL-085 |
| AC-021 | BL-064, BL-066 |
| AC-022 | BL-064, BL-066 |
| AC-023 | BL-067, BL-068 |
| AC-024 | BL-069, BL-070 |
| AC-025 | BL-071, BL-072, BL-085 |
| AC-026 | BL-073, BL-085 |
| AC-027 | BL-095 |
| AC-028 | BL-095 |
| AC-029 | BL-027, BL-078 |
| AC-030 | BL-009, BL-010, BL-030, BL-042, BL-074, BL-084 |
| AC-031 | BL-088 |
| AC-032 | BL-060, BL-061 |
| AC-033 | BL-058 |
| AC-034 | BL-015, BL-016, BL-017, BL-078, BL-083 |

### System analysis verification anchors

| ID | Affected BLs (proposed) |
| --- | --- |
| SA-TC-001 | BL-028, BL-043 |
| SA-TC-002 | BL-044 |
| SA-TC-003 | BL-044 |
| SA-TC-004 | BL-047, BL-049, BL-050 |
| SA-TC-005 | BL-047, BL-049, BL-080 |
| SA-TC-006 | BL-050 |
| SA-TC-007 | BL-051 |
| SA-TC-008 | BL-056, BL-059 |
| SA-TC-009 | BL-056 |
| SA-TC-010 | BL-025 |
| SA-TC-011 | BL-060, BL-080 |
| SA-TC-012 | BL-071, BL-095 |
| SA-TC-013 | BL-072 |
| SA-TC-014 | BL-039 |
| SA-TC-015 | BL-017 |
| SA-TC-016 | BL-067, BL-068 |
| SA-TC-017 | BL-063, BL-079 |
| SA-TC-018 | BL-015, BL-016, BL-017 |

### Approved amendments

| ID | Affected BLs (proposed) |
| --- | --- |
| CR-001 | BL-046, BL-047, BL-049, BL-050, BL-056, BL-071, BL-073, BL-080 |
| CR-002 | BL-045, BL-051, BL-029 |
| CR-003 | BL-056, BL-057, BL-058, BL-059 |
| CR-004 | BL-064, BL-066, BL-067, BL-068, BL-069, BL-070 |
| CR-005 | BL-041, BL-043, BL-071, BL-072, BL-073, BL-095 |
| CR-006 | BL-012, BL-037, BL-038, BL-039 |
| CR-007 | BL-015, BL-016, BL-017, BL-074, BL-078, BL-083 |
| CR-008 | BL-025, BL-043, BL-060, BL-062, BL-068, BL-071, BL-073, BL-098 |

### API contract and permission gap handoff

All 20 existing EP-G entries are associated with backlog work below; exact contracts, staff grants and wire schema
remain in API/AUT/SEC. Do not reproduce or approve new endpoint paths or permission grants here. EP-G14/15/16/18/19
follow original release priority. API design source gap titles/contents can be reviewed in API §13. No gap is resolved
merely by assigning a BL.

| Existing API gap | Proposed affected BLs |
| --- | --- |
| EP-G01 | BL-077 |
| EP-G02 | BL-062 |
| EP-G03 | BL-065 |
| EP-G04 | BL-022, BL-023 |
| EP-G05 | BL-021, BL-023 |
| EP-G06 | BL-040, BL-076 |
| EP-G07 | BL-017 |
| EP-G08 | BL-015 |
| EP-G09 | BL-042, BL-054 |
| EP-G10 | BL-052, BL-054, BL-060 |
| EP-G11 | BL-056, BL-061 |
| EP-G12 | BL-064, BL-066, BL-067, BL-069, BL-070 |
| EP-G13 | BL-071, BL-072, BL-073 |
| EP-G14 | BL-099 |
| EP-G15 | BL-094 |
| EP-G16 | BL-101 |
| EP-G17 | BL-063, BL-079 |
| EP-G18 | BL-098, BL-100 |
| EP-G19 | BL-097 |
| EP-G20 | BL-046, BL-047, BL-048, BL-049, BL-050 |

### Unresolved implementation gates

| Gate area | Affected BL examples | Authority and disposition |
| --- | --- | --- |
| Runtime, DB and CI compatibility | BL-002–008, BL-028, BL-043 | ENG/ADR and SPIKE-001–003; pin actual versions, test rollback/concurrency before affected work. |
| Identity, role approvals, permission revocation, CSRF, guest proof | BL-011–017, BL-042, BL-052/054, BL-083 | AUT/SEC/API and SPIKE-006; all 19 candidate grants remain unapproved, no role seed or API grant assumed. |
| Exact endpoint DTOs, constraints and operation semantics | BL-007, BL-018–029, BL-040–080 | API/DBD/SDD; 20 EP-G associations above are handoffs, not approved paths or resolution. |
| Payment, external uncertainty and financial allocation | BL-041–051, BL-056, BL-062, BL-071–073, BL-095/098 | CR-001/005/008, BRP/WFS/API/DBD, SPIKE-004/005; precise residual rules and provider capabilities remain open. |
| Private evidence and media authorization | BL-022, BL-064–065 | SEC/API/DBD and SPIKE-007; resolve storage policy, finalization and access. |
| Jobs, retry and durable recovery | BL-050–051, BL-063, BL-079–080 | SDD/API/SEC and SPIKE-005; test actual retry/lease/restart behavior. |
| Outstanding Figma designs, tokens and accessibility evidence | BL-009–010, BL-030–042, BL-074, BL-084 | UXD/DS; logical design is not implemented UI or accessibility proof. |
| Privacy, retention, monitoring, deployment and budget | BL-081–089 | SEC/ENG/PMP and SPIKE-008; actual environment and measured recovery/quality required. |
| Capacity, issue-level estimates, board setup | BL-001–006, all refined items | PMP/ENG; confirm actual availability, tools, WIP interpretation and estimates at kickoff. |

The audit findings in Appendix A remain observations and planned treatments, not a second live risk register. Document
19 will own ongoing risk/decision tracking; RTM and Test Plan will own detailed traceability and verification planning.
Do not add BL-102+ or promote S/C scope without approved change control.

<a id="section-13-approval-and-maintenance"></a>

## 13. Approval and Maintenance

The Project Owner approved original EP/BL scope and this source-supported planning structure. It does not resolve open
technical decisions, authorize new roles or grants, assert feature completion, or guarantee the estimate or schedule.
The proposed dependency order, epic assignments, milestone emphasis, mappings and acceptance elaborations remain subject
to refinement and authoritative specifications. No GitHub project, issues, executable test suite or code has been
created by preparing this document.

After approval, proceed to Document 19 — Risk and Decision Register, Document 20 — Traceability Matrix, and Document 21
— Test Plan. Before Phase 08, reconcile the foundational package and root index, confirm actual local
environment/capacity/budget, identify remaining gates and obtain the applicable DoR evidence for the first selected
issue. Use the PMP readiness checklist and ENG engineering gates; never infer readiness merely from approval of Markdown
documents.

<a id="section-appendix-a-source-reconciliation-and-audit"></a>

## Appendix A — Source Reconciliation and Audit

### Source extraction anchors

Physical line numbers refer to the original `SHAAJ.md` transcript, not current repository files. EP and BL records carry
their original line references inline. Original optional FR cells are preserved in BL-092–101; original mandatory rows
had no FR column. No duplicate title inventory is required.

| Source section | Physical line range | Treatment in this specification |
| --- | --- | --- |
| 7.8–7.9 | L10900–10942 | 10 release labels; mandatory scope freeze; internal COD slice not MVP |
| 7.10–7.11 | L10943–11048 | WBS vs work hierarchy; reference PMP |
| 7.12 | L11049–11075 | Extract 20 epic rows exactly |
| 7.13 | L11076–11212 | Extract 101 principal item rows exactly incl. optional FR cells |
| 7.14 | L11213–11237 | Nine original TASK-INV rows and 30h total |
| 7.15 | L11238–11259 | Eight experiments; timeboxes total 50h; all pending |
| 7.22–7.24 | L11483–11559 | 10 milestone targets and exits; proposed BL slice mapping |
| 7.25–7.30 | L11560–11675 | Four detailed iterations, 30 tasks; rolling-wave beyond |
| 7.31–7.32 | L11676–11721 | 13 workstream dependencies, logical sequence, not CPM |
| 7.36–7.40 | L11839–11955 | 10 DoR, 15 DoD, 8 QG, severity and verification practices |
| 7.41–7.44 | L11956–12150 | Git/issue/board template and illustrative board |
| 7.52–7.55 | L12350–12458 | Release gates, portfolio evidence, PD-001–020 |
| 7.58 | L12566 onward | Assumptions, unfinished deliverables, no repo/code created |

### Backlog gap and audit register

All findings below are analyst observations based on the original source and effective specifications, not approved new
requirements. H = high risk to readiness/integrity if left unmanaged; M = planning/maintenance risk; severity is audit
triage, not defect SEV. Preserve gaps and link to responsible documents; no new BL-102+ in this specification. Child
issue candidates or decision resolutions live under existing BL when appropriate, with explicit owner review. If genuine
missing product scope is discovered, record formal change rather than silently add work.

| Finding | Risk | Observation | Source / affected work | Required treatment |
| --- | --- | --- | --- | --- |
| PBL-A01 | H | No explicit item-to-epic links in source | All BL / §7.12–13 | Propose one primary epic, cross-link related work; verify ownership, do not label as original. |
| PBL-A02 | H | No mandatory FR mapping in original BL table | BL-001–091 / SRS §4 | Use proposed bidirectional FR index; all 100 associated, not verification. |
| PBL-A03 | H | NFR/DR/EIR not mapped at item level | SRS §§5–7 | Map all 71 non-FR requirements; keep applicability and test methods in RTM. |
| PBL-A04 | M | 91 Must items confused with 86 M FR | §7.7/13 | Preserve distinct counts, include enabling and evidence work. |
| PBL-A05 | H | Per-item acceptance missing except example | §7.14 / SRS §9 | Candidate acceptance for each item; 34 AC, SA-TC and CR anchors; refine tests. |
| PBL-A06 | H | No per-item dependency graph | §7.31 / PMP §11 | Proposed slice dependencies and gate table; no fabricated CPM. |
| PBL-A07 | M | No estimates per original item | §7.17/26–29 | No equal allocation or invented hours; rolling-wave estimates once refined. |
| PBL-A08 | M | Milestone link absent at BL level | §7.22/24 | Proposed acceptance emphasis only; retain source milestone totals. |
| PBL-A09 | H | BL-001 source consolidation not same as kickoff complete | BL-001/I01-001 | SRS/document approvals exist, verify remaining docs/index/DoD; no automatic Done. |
| PBL-A10 | H | Exact dependency versions/CI configuration unresolved | BL-002–008 / ENG / SPIKE-001 | Pin via working compatibility and config evidence; no invented tool versions. |
| PBL-A11 | H | Logical database/API not executable | BL-004/007 / DBD/API | Incremental migrations/DTO/OpenAPI validation; do not claim completed code. |
| PBL-A12 | H | High-fidelity designs still incomplete | BL-009/010 / UXD/DS | Progressively complete applicable UI DoR; final token mapping validation; Figma not created. |
| PBL-A13 | H | Staff minimal private slice vs full MFA | BL-015/016 / SPIKE-006 | No public privileged exposure or full-session bypass; exact bootstrap/recovery open. |
| PBL-A14 | H | Privileged role approval authority unresolved | BL-017 / API EP-G07 / AUT | Separate approver, target/role binding and no self-escalation; deny unresolved grant. |
| PBL-A15 | H | Catalog write/media permission gaps | BL-018–024 / EP-G04/05 | Resolve exact command decomposition/candidate grants before affected work. |
| PBL-A16 | H | Race-safe stock and order transaction unproven | BL-025–029/043 / SPIKE-002/003 | Real PostgreSQL race, rollback, constraints and operation identity evidence. |
| PBL-A17 | H | Reservation release and consumption span milestones | BL-029/051/056/059 | Early release guards; dispatch at physical handover only; do not duplicate movement. |
| PBL-A18 | H | Account cart merge semantics could drift | BL-037–039 / CR-006 | No reserve; cap/revalidate, preserve carts on failure, idempotent repeat. |
| PBL-A19 | H | Delivery configuration required before full admin | BL-040/076 / EP-G06 | Initial serviceable zones and charge contract; exact dataset/calendar open. |
| PBL-A20 | H | Policy publication mandatory and terms binding | BL-042/077 / FR-094 EP-G01 | Early published terms/version and later full management; optional CMS independent. |
| PBL-A21 | H | Checkout price/discount and snapshot integrity | BL-041/043/095 / CR-005 | M quote without promo, exact BDT and cost snapshot; per-unit residual open. |
| PBL-A22 | H | Duplicate checkout and guest proof gap | BL-043/044/054 / EP-G09 | Atomic key/operation and safe order-scoped proof; no guessed order ID access. |
| PBL-A23 | H | Mock/sandbox and unknown payment outcomes | BL-046–050 / CR-001 EP-G20 | Independent verification; preserve distinct excess; reconcile unknown; mock ≠ sandbox. |
| PBL-A24 | H | Unconfirmed COD expiry and confirmation race | BL-045/051 / CR-002 | 24 elapsed hours only unconfirmed, exact-once eligible release; no confirmed expiry. |
| PBL-A25 | H | Packed cancellation exception and shipment race | BL-056–059 / CR-003 | Manager-only guard, no physical handover, resolved booking and safe financial handling. |
| PBL-A26 | H | Delivery failure/RTO authority and state gap | BL-060/061 / EP-G11 | No inferred delivery or premature restock; resolve reattempt/RTO closure and scope. |
| PBL-A27 | H | COD collection separate from settlement | BL-062 / EP-G02 | Explicit verified collection, settlement reconciliation, resolve collection permission. |
| PBL-A28 | H | Notification infrastructure not direct route | BL-063/079 / EP-G17 | Durable internal event delivery; dedupe, safe failure; no public send endpoint. |
| PBL-A29 | H | Return evidence private access incomplete | BL-064/065 / EP-G03 | Order-scoped upload/finalize/retrieval; SPIKE-007; candidate route not grant. |
| PBL-A30 | H | Return exception/inspection/exchange sequencing | BL-066–070 / CR-004 EP-G12 | Conditional approve, inspect first, sellable restock, eligible equal-value same-product allocation; no premature reserve. |
| PBL-A31 | H | Refund cap, pending commitments and recovery | BL-071–073 / CR-005 EP-G13 | Exact original purchase values, concurrency guard, no blind retry; obligation persists. |
| PBL-A32 | H | Operations shell vs deferred analytics | BL-074/098 / FR-095–097 | Role-scoped operational queues M; reporting S. |
| PBL-A33 | H | Customer support scope and notes | BL-075/094 / EP-G15 | Least disclosure and scoped search; optional notes separate; no assumed finance search. |
| PBL-A34 | H | Audit writes needed before later audit UI | BL-078 / FR-088/099 | Record critical actor/resource/history from first mutation; no edit/delete. |
| PBL-A35 | H | Job lease/retry/restart design unvalidated | BL-079/080 / SPIKE-005 | Durable outbox/inbox dedupe, state reconciliation before external retry. |
| PBL-A36 | H | Demo privacy and retention unresolved | BL-081/082 / SEC | Synthetic only; documented deletion/anonymization preserving transactions; noindex not auth. |
| PBL-A37 | H | Mandatory DR-015 facts despite deferred reports | BL-025/043/060/062/068/071/073/098 / CR-008 | Capture cost, recognition, collection/settlement and adjustments now; no retroactive fabricated facts. |
| PBL-A38 | H | Cross-cutting tests not final-phase-only | BL-083–086 / ENG | Per-slice tests and release regression; no unsupported coverage/conformance claims. |
| PBL-A39 | H | Performance, browser and availability evidence absent | BL-084/086/087 / SRS | Define workload/device/measurement, release-time browser matrix, uptime period; targets not results. |
| PBL-A40 | H | Backup/restore and hosting not verified | BL-088/089 / SPIKE-008 | Measured recovery, actual host sizing/budget, staging and smoke; no real transactions. |
| PBL-A41 | M | Release documentation must precede release | BL-090/091 / PMP MS-009–010 | Keep operational/reproduction evidence release-ready; portfolio enhancement later. |
| PBL-A42 | H | Optional items could be accidentally pulled into MVP | BL-092–101 / PD-010 | Preserve seven S/three C; dependencies do not promote optional scope. |
| PBL-A43 | M | Source board illustrative, no live issue status | §7.43 | Configure after kickoff; no Ready/Done inferred; resolve blocked WIP semantics. |
| PBL-A44 | M | Duplicate planning data would raise maintenance cost | PMP / future board / RTM | Stable baseline here, live execution in board, full trace in RTM, tests in Test Plan. |
| PBL-A45 | H | Capacity and estimate assumptions not measured | PMP §08/16 | Confirm actual availability/hardware/budget, reforecast after observed velocity; no deadline. |
| PBL-A46 | H | Early COD demo mistaken for MVP | MS-002 / §7.8 | Thin private slice around week 13 before reserve; 86 M FR and applicable gates for v1.0. |
| PBL-A47 | H | All mapping is association, not evidence | §§03–08, 12 / Doc 20–21 | Retain pending evidence and unresolved decisions; no fabricated tests/implementation. |

### Static document validation

Checks performed against the original project transcript, approved blueprint, SRS, UCS, SAD, API, PMP and ENG. These are
structural/document checks, not implementation or test execution evidence.

| Check | Result |
| --- | ---: |
| Main sections | 14/14 |
| Original EP / BL rows and exact original fields | 20/20 · 101/101 |
| Per-item acceptance criteria and targeted evidence | 101/101 |
| Priority distribution | 91 Must / 7 Should / 3 Could |
| Original optional FR cells | 10/10 |
| FR / NFR / DR / EIR association IDs | 100/100 · 50/50 · 15/15 · 6/6 |
| AC / SA-TC / CR association IDs | 34/34 · 18/18 · 8/8 |
| API gap associations | 20/20 |
| Original task example / spike rows / iteration tasks | 9/9 · 8/8 · 30/30 |
| Original task/spike/iteration values | Source-row comparison passed |
| Audit findings | 47/47 |
| Proposed BL dependency graph | All references exist; acyclic |
| Proposed high-risk/near-term Given/When/Then refinements | 31 |

Original estimates and source optional FR values are unchanged. Association coverage is not a proof of complete
implementation, complete business-rule/invariant traceability or successful tests. Dependency graph acyclicity does not
establish feasible execution timing or eliminate overlapping slice gates. Exact BR/INV and issue/test IDs require
RTM/test planning and implementation refinement. All open technical decisions and unapproved grants remain open; no live
board or code/test status was verified or created. Final owner approval remains pending.

End of document.
