# SHAAJ — Test Plan

| Field | Value |
| --- | --- |
| Document ID | SHAAJ-TST-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner / solo developer |
| Repository path | `docs/07-quality/test-plan.md` |
| Baseline | Original Phases 01–07; approved Documents 01–20; approved Test Plan blueprint |
| Purpose | Risk-based verification strategy, execution and release acceptance policy |
| Evidence baseline | No executed application verification evidenced; NE throughout |

**Version history:** 1.0 — Initial Test Plan following blueprint approval. No actual execution date or independent
sign-off is inferred.

## Contents

- [00. Document Control](#section-00-document-control)
- [01. Scope & Quality Objectives](#section-01-scope-quality-objectives)
- [02. Test Strategy & Levels](#section-02-test-strategy-levels)
- [03. Environments & Test Data](#section-03-environments-test-data)
- [04. Requirement Verification Plan](#section-04-requirement-verification-plan)
- [05. Critical Business Scenarios](#section-05-critical-business-scenarios)
- [06. API, Data & Integration Testing](#section-06-api-data-integration-testing)
- [07. Security & Privacy Verification](#section-07-security-privacy-verification)
- [08. Performance & Reliability](#section-08-performance-reliability)
- [09. UI/UX, Accessibility & Compatibility](#section-09-ui-ux-accessibility-compatibility)
- [10. Recovery & Deployment Verification](#section-10-recovery-deployment-verification)
- [11. Test Execution, Defects & Reporting](#section-11-test-execution-defects-reporting)
- [12. Milestone & Release Quality Gates](#section-12-milestone-release-quality-gates)
- [13. Open Decisions & Audit Register](#section-13-open-decisions-audit-register)
- [14. Approval & Maintenance](#section-14-approval-maintenance)
- [Appendix A — Source Traceability & Documentary Validation](#section-appendix-a-source-traceability-documentary-validation)

<a id="section-00-document-control"></a>

## 00. Document Control

This plan governs verification during Phase 08 implementation and Phase 09 consolidated quality assessment. The
effective [SRS v1.1](../02-requirements/srs.md) defines normative requirements;
[RTM](../02-requirements/traceability-matrix.md) owns detailed cross-document associations;
[BRP](../01-product/business-rules.md), [WFS](../03-system-analysis/workflows.md),
[AUT](../03-system-analysis/authorization.md) and approved architecture govern expected business and technical behavior.
[ENG](../04-architecture/engineering-standards.md) governs development practices,
[PMP](../06-planning/development-plan.md) release planning, [PBL](../06-planning/product-backlog.md) work scope and
[RDR](../06-planning/risk-and-decisions.md) unresolved decisions. Conflicts require change control, not silent
reinterpretation.

**Provenance:** O = retained original register (or identified faithful English rendering); R = reconciled approved
specification; P = source-supported planning elaboration, including suite assignments and proposed testing procedures;
NE = no executed evidence; D = deferred; X = genuinely not applicable, with recorded reason. P does not change an
underlying requirement or approve a candidate technical choice. TP-S, TP-A and TP-D are local planning references, not
actual test-case IDs. All execution results belong in future reports and CI artifacts. No new authorization grant,
commercial release, or provider validation is implied.

Maintain one strategy document. Detailed case inputs and executable commands belong in future `test-specifications.md`
and executable tests; actual results and release disposition belong in `test-report.md`. Reference the approved SRS by
ID instead of duplicating full clauses. Approval of this plan establishes a documentary baseline, not evidence that a
gate has passed.

<a id="section-01-scope-quality-objectives"></a>

## 01. Scope & Quality Objectives

Test the Bangladesh storefront and restricted staff portal with synthetic customer and order data. Use mock payments and
manual or simulated courier updates. Use a provider sandbox only when authorized. Real payments and dispatch are outside
the test environment. Sections 08–12 define the quality targets and release checks.

| Scope | Verification commitment |
| --- | --- |
| v1.0 mandatory FRs | 86 M; every applicable requirement and critical flow accepted before release |
| v1.1 enhancements | 11 S; deferred until explicitly enabled; verify safe absence in v1.0 |
| v1.2 enhancements | 3 C; deferred until explicitly enabled; verify safe absence in v1.0 |
| Cross-cutting obligations | 50 NFR + 15 DR + 6 EIR; apply to enabled scope and mandatory safety; document any real N/A |
| Early internal COD slice | MS-002 scope only; not v1.0 acceptance |
| Excluded | Commercial launch, real financial/dispatch activities, unapproved permission grants, actual operational claims without evidence |

Mandatory policy management, collection/settlement facts, audit integrity and other required capabilities must not
depend on optional marketing, CMS or reporting features. Initial QA environment, hardware, time/budget availability,
exact commands, provider credentials, high-fidelity designs and technical feasibility are unverified.
Requirements/design approval enables preparation; affected implementation and release gates still require evidence.

<a id="section-02-test-strategy-levels"></a>

## 02. Test Strategy & Levels

### 2.1 Nine original categories (O, §5.49)

| Test type | Tools | Scope |
| ----------------- | ------------------------------------------ | -------------------------------------------------- |
| Unit | Vitest | Pricing, refund math, eligibility, state guards |
| Integration | Vitest + real PostgreSQL | Transactions, constraints, concurrency |
| API | Supertest | Validation, permissions, response contracts |
| Provider contract | Mock and sandbox tests | Payment and courier adapters |
| End-to-end | Playwright | Customer purchase and admin fulfillment |
| Performance | k6 | SRS baseline workloads |
| Accessibility | axe-core + manual | Keyboard, focus, semantics, contrast |
| Security | Automated scanning and manual verification | Authentication, access control, injection, uploads |
| Recovery | Restore exercise | Backup integrity and reconciliation |

The original testing pyramid has no fixed numerical ratio. Prefer inexpensive domain unit checks for rules; use real
PostgreSQL to prove persistence and concurrent correctness; use API and E2E checks for contracts and user-visible
effects; mock external outcomes deterministically and sandbox only where access is confirmed. Review and monitoring are
additional evidence methods, not invented source test categories.

### 2.2 Proposed risk-based suites and owners

All owners are responsibilities of the solo developer, not additional staff or authority grants. External usability
participants may be recruited later; no participant or independent reviewer is assumed. Run tests before merging
affected work and full applicable gates before release. Stage names are selection groups, not committed executable
commands.

| Local suite P | Focus | Methods (P) | Verification purpose | Gate dependency |
| --- | --- | --- | --- | --- |
| TP-S01 | Foundation & quality | Unit/static review; deployment smoke | Toolchain, lint/type/build, migration, docs reproducibility, CI | QG-001/002/003; SPIKE-001/008 |
| TP-S02 | Customer identity & session | Unit/API/DB/E2E/security | Registration, verification, reset, profile, session isolation, ownership | QG-004/006; RDR-G09 |
| TP-S03 | Public catalog & discovery | Unit/API/DB/E2E | Published projections, SKU filters, sort, search, pagination, hidden drafts | QG-004/005/007; RDR-G06 |
| TP-S04 | Cart & quote | Unit/API/DB/E2E | No reserve, persistent cart, merge, stale price, totals, terms, address | QG-004/005; RDR-G10 |
| TP-S05 | Checkout & reservation | Unit/API/DB/E2E | All-line atomic order/reserve, last SKU race, retry/conflict, immutable snapshots | QG-004/005; SPIKE-002/003 |
| TP-S06 | Payment & reconciliation | Unit/API/DB/provider/E2E | Verified amount/currency/ref, unknown/late/excess, refund obligations | QG-004/005/006; RDR-G11/12 |
| TP-S07 | Orders, shipment & COD | Unit/API/DB/provider/E2E | State guards, expiry, packing, handover, stale events, RTO, collection/settlement | QG-004/005; RDR-G13 |
| TP-S08 | Return, exchange & refund | Unit/API/DB/provider/E2E | Elapsed window, overlap, inspection, replacement, cap, controlled retry | QG-004/005/006; RDR-G14/15 |
| TP-S09 | Admin catalog & inventory | Unit/API/DB/E2E | Publication, variants, receipt/adjustment, movement evidence, archive | QG-004/005; RDR-G06/07 |
| TP-S10 | Staff authorization & audit | Unit/API/DB/security/E2E | Roles, MFA, scope, revoked sessions, approvals, candidate denial, audit | QG-006; RDR-G07/08/09/18 |
| TP-S11 | Policy & optional features | Unit/API/DB/E2E | Mandatory content, conditional promotions, reporting, notes, wishlist, reviews | QG-004/006; RDR-G16/23 |
| TP-S12 | External integrations & worker | Provider/API/DB/security | Mock/sandbox boundary, lost ACK, retries, jobs, media, email and callback auth | QG-004/005/006; SPIKE-004/005/007 |
| TP-S13 | Performance & availability | Performance/monitoring | k6 dataset and load, LCP browser profile, p95, errors, uptime observation | QG-008; RDR-G21/22 |
| TP-S14 | Accessibility & usability | E2E/accessibility/manual | Reflow, keyboard, semantic states, contrast, cross-browser, task comprehension | QG-007; RDR-G20/21 |
| TP-S15 | Data integrity & migration | DB integration/review | Keys, constraints, audit/snapshots, money, migration and history | QG-005; RDR-G04/05/15 |
| TP-S16 | Recovery & release safety | Recovery/security/smoke | Off-host restore, RPO/RTO, reconciliation, deployment, live disabled | QG-008; RDR-G22/24 |
| TP-S17 | Privacy, security & abuse | Security/API/DB/review | Secrets, rate limits, CSRF, uploads, private projection, retention, scanning | QG-006; RDR-G17/18 |
| TP-S18 | Localization, SEO & compatibility | E2E/API/review | BDT, Asia/Dhaka, Unicode, Bangladesh addresses, canonical URLs, private indexing | QG-007; NFR-029–033/049–050 |

### 2.3 Selection and exit policy (P)

Start with the business rule and invariant, then select the cheapest reliable evidence that exercises the real boundary.
Every applicable rule receives positive and negative cases; add boundary, state, concurrency, interruption,
authorization and recovery cases according to risk. Unit tests cannot substitute for transactional proof;
SQLite/in-memory stores cannot substitute for PostgreSQL locking tests. API and browser tests complement rather than
duplicate all unit branches. Every suite uses the effective SRS and relevant design as oracle; critical tests assert
persisted state, observable outcomes, and absence of forbidden side effects. A suite is not accepted merely because its
runner exits successfully: review skipped, flaky, blocked and unimplemented cases against the applicable scope. See
§§11–12 for release gates.

<a id="section-03-environments-test-data"></a>

## 03. Environments & Test Data

### 3.1 Original environment categories (O, §5.44)

| Environment | Purpose |
| --------------------- | -------------------------------------------------- |
| Local | Development, Docker Compose, mock integrations |
| Test / CI | Ephemeral PostgreSQL, isolated deterministic tests |
| Staging | Production-like integration and acceptance tests |
| Portfolio Demo | Publicly accessible synthetic shopping experience |
| Commercial Production | Future, separate credentials and compliance |

### 3.2 Environment acceptance (P)

| Environment | Planned use and safety | Required evidence / unresolved gate |
| --- | --- | --- |
| Local | Docker Compose, synthetic fixtures, mock providers, Mailpit, isolated object store; no actual customer records | Reproducible setup, pinned toolchain, validated env; SPIKE-001 |
| Test/CI | Ephemeral real PostgreSQL (selected PG18, validate actual version), migrations, separate worker/provider stubs and private storage; fresh deterministic dataset per suite | Seed and isolation proof, migration, concurrency; RDR-G02/03/04/05 |
| Staging | Production-like configuration, HTTPS, scoped test staff, mock and authorized sandbox only; separate bucket, DB, credentials and email sink | Record hardware/runtime/config, deploy smoke and no live calls; SPIKE-004/008 |
| Portfolio Demo | Synthetic records; mock/sandbox with explicit safe config; constrained admin/reviewer accounts; no destructive load or restore against public demo | Demo label, live-disabled checks, monitoring, smoke, controlled rollback; RDR-G22/24 |
| Commercial Production | Out of scope; no live credentials, real payment, courier dispatch or commercial readiness claim | Separate approval and compliance evidence |

### 3.3 Proposed fixture families (not actual records)

| Fixture family | Variation and oracle |
| --- | --- |
| Identity and access | Guest carts, verified/unverified customers A/B, expired/revoked sessions, each approved staff role and no-permission identity; wrong audience, independent approver fixture only after approval, all 19 candidate actions denied. Never use live credentials. |
| Catalog | Draft/incomplete, published, archived, multiple collections, category tree; size M/L and colors across variants including same-SKU combined filter, zero stock and stable sort tie. Product and SKU unique; public visibility oracle. |
| Inventory | 0/1/2/3 units, competing reservations, receive duplicate, insufficient multi-line order, adjustment reason, failed inspection, sellable restock, replacement shipment; reconcile ledger and balances before/after. |
| Money/checkout | BDT integer minor units, subtotal 100000 and Dhaka charge 7000 = 107000; outside Dhaka 13000; stale version, terms and address, exact tie/half-up/discount residual, partial refund cap incl. pending commitments. No invented per-unit residual rule. |
| Payment | COD unpaid then verified collection, mock successful/failed/unknown/late/excess attempts, wrong amount/currency/ref, callback replay, lost ACK, provider event reordering. Use provider-independent query facts and clocks. |
| Fulfillment | Pending/confirmed/packed/shipped/delivered/failed/RTO, resolved and unresolved booking, no handover vs handover proof, duplicate/stale event, separate settlement facts. |
| After-sales | Delivered at known UTC and business date; day 5, seven elapsed day boundary, quantities 2 vs 3, overlapping requests, damaged item, same product/equal value replacement and no stock, approved refund retry. |
| Media & privacy | Synthetic Unicode text and images; valid/invalid signature, oversize, private order evidence, expired access, cross-customer and log redaction sentinels. No real customer image or address. |
| Operational | Seeded outbox/inbox/job rows, interrupted worker, stale lease, idempotency key and matching/different canonical request, audit record, corrupt/valid backup copies in isolated restore environment. |
| Performance | Baseline of 2,000 products, 10,000 variants, 20,000 historical orders, 5,000 synthetic customers as baseline; additional cart/order operations generated during run; seed/report actual counts and stock pool. |

Use synthetic addresses/contact information that cannot send real email/SMS. Deterministic random seed and clock, unique
per-test operation identifiers, separate sessions and transaction boundaries. Reset via isolated DB/schema or controlled
truncate/seed after deciding worker lifecycle; do not wrap concurrency tests in a single shared test transaction. Use
synchronization barriers to force races, not arbitrary sleeps. Record pre/post database and external mock state; a
successful HTTP response alone is insufficient. Inject transient faults only in authorized isolated environment. Test
data retention and artifact redaction follow BRP/SEC; exact TTL and cleanup remain RDR-G18.

<a id="section-04-requirement-verification-plan"></a>

## 04. Requirement Verification Plan

Each row identifies the effective SRS clause by ID and source anchor; read the entire clause, including applicable
amendments, before authoring cases. The RTM verification focus and source scenario links are retained exactly as
planning associations (P); suite/method and RDR links are planned selection aids, not new requirements.
Backlog/UC/API/DB/UI associations are maintained in RTM rather than duplicated here. A dash in scenario/gate column
means no curated association, not exemption. Every row is NE; deferred cases are D / NE. When a test is authored,
allocate its actual ID and link it to the requirement, relevant scenario and commit. Define expected results against the
entire SRS clause rather than the short verification focus.

### 4.1 FR verification plan

| Requirement / source (R) | Release scope | Scenario links (P, RTM) | Verification focus (P, RTM) | Primary suite / methods (P) | Gate links (P, RTM) | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| FR-001 (SRS L177; original L2457) | M / v1.0 | — | Unique email; duplicate/invalid registration rejected; account remains unverified until proof. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | NE |
| FR-002 (SRS L178; original L2458) | M / v1.0 | — | Valid login/logout and wrong credential; rotate/revoke session; verify audience and rate limits. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | NE |
| FR-003 (SRS L179; original L2459) | M / v1.0 | — | Valid, expired, replayed and wrong-account email proof; no unverified activation. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | NE |
| FR-004 (SRS L180; original L2460) | M / v1.0 | — | Generic recovery response; single-use expiring token; reset revokes applicable sessions. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | NE |
| FR-005 (SRS L181; original L2461) | M / v1.0 | — | Read/edit own profile; reject foreign account and disallowed fields. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | NE |
| FR-006 (SRS L182; original L2462) | S / deferred v1.1 | — | Add/update/delete own saved addresses; foreign address denied; checkout works without saved address feature. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | D / NE |
| FR-007 (SRS L183; original L2463) | M / v1.0 | AC-005, UX-TC-003 | Guest order with required contact and terms; no account forced; post-placement access requires order-specific proof. | TP-S05; API/DB/E2E | RDR-G09 | NE |
| FR-008 (SRS L184; original L2464) | M / v1.0 | — | Change password with current credential; old sessions invalidated; reject invalid or stale authorization. | TP-S02; Unit/API/DB/E2E/security | RDR-G09 | NE |
| FR-009 (SRS L192; original L2479) | M / v1.0 | — | Public homepage navigation, featured published content and fallback when optional CMS disabled. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-010 (SRS L193; original L2480) | M / v1.0 | — | Category listing exposes only published eligible products; unknown category/empty state. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-011 (SRS L194; original L2481) | M / v1.0 | — | Collection membership including multi-collection product; unpublished products hidden. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-012 (SRS L195; original L2482) | M / v1.0 | UX-TC-001 | Name/keyword search, empty results, pagination and no draft exposure. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-013 (SRS L196; original L2483) | M / v1.0 | UX-TC-001 | Combined size/color/availability applies to same eligible SKU; price and category boundaries. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-014 (SRS L197; original L2484) | M / v1.0 | UX-TC-001 | Ascending/descending price and newest arrival; stable pagination and tie handling subject to API decision. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-015 (SRS L198; original L2485) | M / v1.0 | AC-002, UX-TC-002 | Published details and variant stock; zero-stock product visible but purchase disabled; no draft direct URL. | TP-S03; API/DB/E2E | RDR-G06, RDR-G20 | NE |
| FR-016 (SRS L199; original L2486) | C / deferred v1.2 | — | Authenticated own wishlist add/remove; duplicate harmless and feature disabled at v1.0. | TP-S11; API/DB/E2E | RDR-G23 | D / NE |
| FR-017 (SRS L207; original L2506) | M / v1.0 | AC-002 | Add eligible variant and quantity; reject invalid/unavailable SKU; no inventory reservation. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-018 (SRS L208; original L2507) | M / v1.0 | — | Update quantity within stock; zero/invalid/excess handling per API; no inventory reservation. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-019 (SRS L209; original L2508) | M / v1.0 | — | Remove item and clear cart; ownership and replay; no stock effect. | TP-S04; API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-020 (SRS L210; original L2509) | M / v1.0 | AC-004 | Recompute merchandise subtotal from current server prices; no stale or client-authoritative total. | TP-S04; API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-021 (SRS L211; original L2510) | M / v1.0 | SA-TC-014 | Reload/persist carts; atomic idempotent login merge; forced failure preserves both originals. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-022 (SRS L212; original L2511) | M / v1.0 | AC-002, AC-004, SA-TC-014 | Sum same SKU, cap at stock, remove unpublished/unavailable, apply current prices and notify; revalidate checkout separately; no reserve. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-023 (SRS L220; original L2551) | M / v1.0 | AC-005, UX-TC-003 | Guest/account checkout valid paths; unauthenticated guest cannot read unrelated order; no optional address dependency. | TP-S05; API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-024 (SRS L221; original L2552) | M / v1.0 | AC-005 | Required fields including email/mobile/terms; invalid district/area/contact rejected; optional instructions preserved. | TP-S04; Unit/API/E2E | RDR-G04, RDR-G10 | NE |
| FR-025 (SRS L222; original L2553) | M / v1.0 | AC-006, UX-TC-004 | Serviceable zone charge from configured area; Dhaka/outside default; reject unsupported area; calendar/zone decisions open. | TP-S04; Unit/API/E2E | RDR-G04, RDR-G10 | NE |
| FR-026 (SRS L223; original L2554) | S / deferred v1.1 | AC-027, AC-028, SA-TC-012 | Enabled coupon eligibility and exact minor-unit half-up/largest-remainder allocation with stable tie; disabled no application. | TP-S04; Unit/API/DB | RDR-G04, RDR-G10 | D / NE |
| FR-027 (SRS L224; original L2555) | M / v1.0 | AC-004, AC-006, AC-028, UX-TC-004 | Itemized authoritative payable and snapshot reconciliation; price change requires reconfirmation; promotions disabled still works. | TP-S04; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-028 (SRS L225; original L2556) | M / v1.0 | AC-003, AC-004, AC-007, SA-TC-001 | Real PostgreSQL final-stock race and all-lines rollback; exactly one winner at stock one; no negative stock. | TP-S05; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-029 (SRS L226; original L2557) | M / v1.0 | AC-017 | Unique order number, immutable names/SKU/attributes/prices/discounts/address and cost after edits. | TP-S05; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-030 (SRS L227; original L2558) | M / v1.0 | AC-007, SA-TC-002, SA-TC-003 | Same submission/key/payload yields one order and reservation; changed payload conflict; retry after uncertain response. | TP-S05; Unit/API/DB/E2E | RDR-G04, RDR-G10 | NE |
| FR-031 (SRS L252; original L2634) | M / v1.0 | AC-008, UX-TC-003 | Valid simulated COD placement and confirmation; payment unpaid until verified collection; no live transaction. | TP-S06; Unit/API/DB/E2E | RDR-G11, RDR-G12 | NE |
| FR-032 (SRS L253; original L2635) | M / v1.0 | AC-009 | Mock/sandbox online attempt, independent verification and unknown recovery; live mode disabled. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | NE |
| FR-033 (SRS L254; original L2636) | M / v1.0 | AC-010, SA-TC-005 | Distinct attempt and order/amount/currency refs; genuine late/excess payment retained separately from duplicate. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | NE |
| FR-034 (SRS L255; original L2637) | M / v1.0 | AC-009, AC-011, SA-TC-004, UX-TC-005 | Verify provider identity, order, amount/currency; forged redirect and mismatch cannot confirm. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | NE |
| FR-035 (SRS L256; original L2638) | M / v1.0 | AC-010, SA-TC-005 | Duplicate event one transaction; distinct genuine excess recorded and escalated; concurrent replay safe. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | NE |
| FR-036 (SRS L257; original L2639) | M / v1.0 | UX-TC-005 | Definitive failed retry within remaining original 15 min only; unknown/expired blocked pending reconciliation/recovery. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | NE |
| FR-037 (SRS L258; original L2640) | M / v1.0 | AC-012, AC-013, SA-TC-004, SA-TC-006, UX-TC-005 | 15 min initiation cutoff, 5 min reconciliation, 60 min escalation; timeout alone no release; definitive eligible release once. | TP-S06; Unit/API/DB/provider | RDR-G11, RDR-G12 | NE |
| FR-038 (SRS L259; original L2641) | M / v1.0 | — | Authorized verified COD collection and courier settlement independently reconciled; duplicate/mismatch and unresolved scope gates. | TP-S07; Unit/API/DB/provider | RDR-G13, RDR-G15 | NE |
| FR-039 (SRS L260; original L2642) | M / v1.0 | AC-013, AC-020, AC-025, AC-026, SA-TC-005, SA-TC-012, SA-TC-013, UX-TC-012 | Full/partial refund original net units, pending cap and shipping policy; concurrent cap, unknown retry no duplicate; residual rule open. | TP-S08; Unit/API/DB/provider | RDR-G13, RDR-G15 | NE |
| FR-040 (SRS L268; original L2668) | M / v1.0 | AC-018 | Authenticated own order list/detail and immutable history; foreign order and sensitive projection denied. | TP-S07; API/DB/E2E/security | RDR-G09, RDR-G13 | NE |
| FR-041 (SRS L269; original L2669) | M / v1.0 | AC-019, UX-TC-006 | Verified guest order-specific proof; guessed order/email, expired/replayed token and foreign resource denied. | TP-S02; API/DB/security/E2E | RDR-G09, RDR-G13 | NE |
| FR-042 (SRS L270; original L2670) | M / v1.0 | — | Authorized order list, search and filter with scoped projection; reject unauthorized access; no optional analytics substitution. | TP-S07; API/E2E | RDR-G09, RDR-G13 | NE |
| FR-043 (SRS L271; original L2671) | M / v1.0 | AC-008, SA-TC-007, UX-TC-010 | COD confirmed only after verification; payment unpaid; pending 24 h expiry vs confirmation race. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | NE |
| FR-044 (SRS L272; original L2672) | M / v1.0 | AC-009, AC-011, AC-013, SA-TC-005 | Verified late success preserve allocation or recover only if eligible and stock; terminal cancelled never reopen; refund obligation otherwise. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | NE |
| FR-045 (SRS L273; original L2673) | M / v1.0 | AC-015, AC-016, SA-TC-008, SA-TC-009, UX-TC-010 | Allowed state transitions and immutable history; reject Pending to Delivered and cross-domain inferred state. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | NE |
| FR-046 (SRS L274; original L2674) | M / v1.0 | AC-014, SA-TC-008, SA-TC-009 | Pre-pack eligible cancellation; manager-only packed exception, resolved booking and safe payment, no handover; cancel/dispatch race. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | NE |
| FR-047 (SRS L275; original L2675) | M / v1.0 | — | Generate receipt with immutable purchased items and itemized financial summary; authorized retrieval and no tax-invoice compliance claim. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | NE |
| FR-048 (SRS L276; original L2676) | M / v1.0 | — | Preserve timestamp, actor and reason for order status changes; reject history tampering and verify rollback with transition. | TP-S07; Unit/API/DB/provider/E2E | RDR-G09, RDR-G13 | NE |
| FR-049 (SRS L284; original L2705) | M / v1.0 | AC-006 | Authorized delivery area and charge edit; invalid area/rate rejected; quoted snapshot unchanged. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | NE |
| FR-050 (SRS L285; original L2706) | M / v1.0 | AC-033, UX-TC-010 | Packed eligible shipment booking; unknown response lookup; no second active original outbound; no stock consumption at booking. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | NE |
| FR-051 (SRS L286; original L2707) | M / v1.0 | AC-033 | Record courier/consignment/tracking identity and preserve history; duplicate refs and malformed evidence rejected. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | NE |
| FR-052 (SRS L287; original L2708) | M / v1.0 | AC-032, SA-TC-011 | Verified authorized/manual status event; stale event cannot regress delivery; event replay safe. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | NE |
| FR-053 (SRS L288; original L2709) | M / v1.0 | UX-TC-006 | Own/verified guest tracking; no leaked third-party/private metadata; unknown state accurately shown. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | NE |
| FR-054 (SRS L289; original L2710) | M / v1.0 | AC-032, SA-TC-011 | Failed delivery, reattempt or RTO receipt evidence and inspection; no repeated consumption or false delivered state. | TP-S07; Unit/API/DB/provider/E2E | RDR-G13, RDR-G16 | NE |
| FR-055 (SRS L290; original L2711) | M / v1.0 | SA-TC-017 | Significant order/shipment event creates durable notification; dedupe, failure retry; committed order not rolled back. | TP-S12; DB/provider/E2E | RDR-G12 | NE |
| FR-056 (SRS L298; original L2730) | M / v1.0 | AC-021, UX-TC-007 | Eligible owned delivered item request; reject unrelated order/item and ineligible quantity. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | NE |
| FR-057 (SRS L299; original L2731) | M / v1.0 | AC-021, AC-022, UX-TC-007 | Seven elapsed-day boundary, overlapping active requests and released rejection/cancellation; exception routed to authorized review. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | NE |
| FR-058 (SRS L300; original L2732) | M / v1.0 | — | Reason, quantity and private supporting evidence; type/size/ownership validation and authorized retrieval. | TP-S08; API/DB/security/E2E | RDR-G14, RDR-G15 | NE |
| FR-059 (SRS L301; original L2733) | M / v1.0 | UX-TC-011 | Scoped approve/reject with reason and valid state; no early replacement allocation or unapproved reviewer authority. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | NE |
| FR-060 (SRS L302; original L2734) | M / v1.0 | AC-023, SA-TC-016 | Record physical receipt and inspection; rejected reason, disputes handled by authorized review; allocate only after success. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | NE |
| FR-061 (SRS L303; original L2735) | M / v1.0 | AC-023, SA-TC-016 | Only inspected sellable restock increases availability; non-sellable/uninspected excluded; replay and refund independence. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | NE |
| FR-062 (SRS L304; original L2736) | M / v1.0 | AC-024, UX-TC-007 | Same-product equal-value replacement reserve after successful inspection; retain until handover/cancel; unavailable alternative/refund. | TP-S08; Unit/API/DB/E2E | RDR-G14, RDR-G15 | NE |
| FR-063 (SRS L305; original L2737) | M / v1.0 | AC-025, AC-026, SA-TC-012, SA-TC-013, UX-TC-012 | Refund obligation ties original order/items/transaction; failed/unknown obligation retained; controlled retry and cap. | TP-S08; Unit/API/DB/provider | RDR-G14, RDR-G15 | NE |
| FR-064 (SRS L306; original L2738) | M / v1.0 | SA-TC-017 | Authorized customer progress and significant decisions notification; no internal evidence leakage. | TP-S12; API/DB/provider/E2E | RDR-G14, RDR-G15 | NE |
| FR-065 (SRS L314; original L2759) | M / v1.0 | AC-001, UX-TC-008 | Create/edit valid product under approved grant; invalid fields and unauthorized writes rejected. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-066 (SRS L315; original L2760) | M / v1.0 | — | Hierarchical category parent integrity and cycle protection; candidate write grant remains denied until approved. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-067 (SRS L316; original L2761) | M / v1.0 | — | Multi-collection membership and removal; category independent; candidate grant gate. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-068 (SRS L317; original L2762) | M / v1.0 | — | Size/color and supported attributes with unique eligible variant combination; invalid attributes rejected. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-069 (SRS L318; original L2763) | M / v1.0 | AC-001 | Unique SKU and valid product relation; duplicate rejected; stable SKU references. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-070 (SRS L319; original L2764) | M / v1.0 | — | Positive valid price and variant price behavior; server authority and existing purchase snapshot preserved. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-071 (SRS L320; original L2765) | M / v1.0 | — | Authorized product-only media upload/reorder/remove and size guide; invalid file and private-evidence cross-scope denied. | TP-S09; API/DB/security/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-072 (SRS L321; original L2766) | M / v1.0 | AC-001, UX-TC-008 | Incomplete draft cannot publish; complete zero-stock may publish but not purchased; cache/public projection correct. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-073 (SRS L322; original L2767) | M / v1.0 | AC-017 | Unpublish/archive without deleting historical purchase snapshots; no public exposure; scoped action gate. | TP-S09; Unit/API/DB/E2E | RDR-G06, RDR-G07, RDR-G17 | NE |
| FR-074 (SRS L330; original L2779) | M / v1.0 | UX-TC-009 | On-hand/reserved/available invariant per SKU; excluded inspection/damaged stock; public projection separate. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | NE |
| FR-075 (SRS L331; original L2780) | M / v1.0 | SA-TC-010, UX-TC-009 | Identified receiving operation and weighted cost movement; duplicate receipt/rollback/concurrent update safe. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | NE |
| FR-076 (SRS L332; original L2781) | M / v1.0 | AC-029 | Adjustment quantity/reason and audit; reject below active allocation; atomic movement. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | NE |
| FR-077 (SRS L333; original L2782) | M / v1.0 | AC-003, SA-TC-001 | Real PG concurrent reserve/adjust tests; stock never negative; exactly one success on last unit. | TP-S05; Unit/DB/API | RDR-G04, RDR-G05 | NE |
| FR-078 (SRS L334; original L2783) | M / v1.0 | AC-012, AC-013, AC-014, SA-TC-006, SA-TC-007 | Release reserved only once after eligible cancellation/reconciled expiry; pending COD 24h, confirmed retained; unknown holds. | TP-S05; Unit/DB/API | RDR-G04, RDR-G05 | NE |
| FR-079 (SRS L335; original L2784) | M / v1.0 | AC-015, SA-TC-008, UX-TC-010 | Physical handover decreases both on-hand and reserved once; booking/replay does not consume. | TP-S07; Unit/DB/API | RDR-G04, RDR-G05 | NE |
| FR-080 (SRS L336; original L2785) | M / v1.0 | AC-029, SA-TC-010 | Every committed balance change has auditable movement; rollback and restricted history fields. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | NE |
| FR-081 (SRS L337; original L2786) | S / deferred v1.1 | — | Configurable low-stock threshold boundaries; optional alert/report remains disabled in v1.0. | TP-S09; Unit/API/DB/E2E | RDR-G04, RDR-G05 | D / NE |
| FR-082 (SRS L345; original L2864) | M / v1.0 | — | Staff-only authentication, required MFA, separate session audience, deactivation/revoke and secure recovery gate. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | NE |
| FR-083 (SRS L346; original L2865) | M / v1.0 | AC-034 | Authorized staff lifecycle; subsequent protected operation denied after deactivation; no self escalation. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | NE |
| FR-084 (SRS L347; original L2866) | M / v1.0 | SA-TC-015, SA-TC-018, UX-TC-013 | Predefined roles and scoped grant/revoke; separate owner-authorized approval, no self-benefit, stale/replayed approval denied. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | NE |
| FR-085 (SRS L348; original L2867) | M / v1.0 | AC-018, AC-019, AC-020, AC-034, SA-TC-009, SA-TC-015, SA-TC-018, UX-TC-013 | Every protected command checks current account/session/grant/ownership/state; MFA and audit; wrong audience, foreign resource and candidate grant denied. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G08, RDR-G09 | NE |
| FR-086 (SRS L349; original L2868) | M / v1.0 | — | Scoped legitimate customer search/view; approved projection only; unresolved candidate access denied. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G18 | NE |
| FR-087 (SRS L350; original L2869) | S / deferred v1.1 | — | Scoped support note creation, protected visibility and disabled-feature denial; no public note access. | TP-S10; API/DB/security | RDR-G07, RDR-G18 | D / NE |
| FR-088 (SRS L351; original L2870) | M / v1.0 | AC-029 | Audit critical admin/finance changes with actor/resource/time; no ordinary modification/deletion; restricted read. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G18 | NE |
| FR-089 (SRS L352; original L2871) | M / v1.0 | — | Supported business vs security settings separation, validated values and audit; no admin implied business grant. | TP-S10; Unit/API/DB/security/E2E | RDR-G07, RDR-G18 | NE |
| FR-090 (SRS L360; original L2899) | S / deferred v1.1 | — | Authorized coupon lifecycle and disabled feature; invalid dates/rates/limits rejected. | TP-S11; Unit/API/DB/E2E | RDR-G23 | D / NE |
| FR-091 (SRS L361; original L2900) | S / deferred v1.1 | AC-027, AC-028 | One coupon per order, dates/eligibility/usage limits and concurrent cap; invalid coupon rejected; exact discount. | TP-S11; Unit/API/DB/E2E | RDR-G23 | D / NE |
| FR-092 (SRS L362; original L2901) | S / deferred v1.1 | — | Authorized campaigns/featured collections if enabled; schedule/public projection and optional management disabled otherwise. | TP-S11; Unit/API/DB/E2E | RDR-G23 | D / NE |
| FR-093 (SRS L363; original L2902) | S / deferred v1.1 | — | Authorized homepage banner and featured product management when enabled; published content safe; mandatory policies independent. | TP-S11; Unit/API/DB/E2E | RDR-G23 | D / NE |
| FR-094 (SRS L364; original L2903) | M / v1.0 | — | Public required policies and authorized mandatory policy management independently of optional CMS; version and publish gate. | TP-S11; API/DB/E2E/security | RDR-G16 | NE |
| FR-095 (SRS L365; original L2904) | S / deferred v1.1 | — | Sales/order/inventory summaries, placed/confirmed/delivered event timestamps, gross merchandise sales on verified delivery, active-SKU thresholds; underlying facts retained. | TP-S11; Unit/API/DB/E2E | RDR-G15, RDR-G23 | D / NE |
| FR-096 (SRS L366; original L2905) | S / deferred v1.1 | — | Filter date range and business status using Asia/Dhaka start-inclusive/end-exclusive event boundaries; verify matching facts. | TP-S11; Unit/API/DB/E2E | RDR-G15, RDR-G23 | D / NE |
| FR-097 (SRS L367; original L2906) | S / deferred v1.1 | — | Revenue/COGS/returns/collection/settlement distinction; purchase-time cost and sellable-return-only reversal; Asia/Dhaka boundaries. | TP-S11; Unit/API/DB/E2E | RDR-G15, RDR-G23 | D / NE |
| FR-098 (SRS L368; original L2907) | C / deferred v1.2 | — | Authorized scoped CSV export only if enabled; allowed fields, date bounds and no private leak; candidate grant denied. | TP-S11; API/DB/security | RDR-G15, RDR-G23 | D / NE |
| FR-099 (SRS L369; original L2908) | M / v1.0 | — | Authorized audit history and permitted filters/projection; security, financial and operational audit scopes separated. | TP-S10; API/DB/security | RDR-G07, RDR-G18 | NE |
| FR-100 (SRS L370; original L2909) | C / deferred v1.2 | — | Verified-purchase review submission and distinct moderation when enabled; nonbuyer/foreign review denied; no implicit grant. | TP-S11; API/DB/E2E | RDR-G23 | D / NE |

### 4.2 NFR verification plan

| Requirement / source (R) | Release scope | Scenario links (P, RTM) | Verification focus (P, RTM) | Primary suite / methods (P) | Gate links (P, RTM) | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| NFR-001 (SRS L381; original L2946) | Applicable / enabled scope | — | Measure LCP on agreed mobile profile, cold/warm catalog and representative key pages; <=2.5 s. | TP-S13; Performance/browser measurement | RDR-G21 | NE |
| NFR-002 (SRS L382; original L2947) | Applicable / enabled scope | — | Measure catalog p95 <=500 ms at SRS workload; include filter queries and cache conditions. | TP-S13; Performance/k6 | RDR-G21 | NE |
| NFR-003 (SRS L383; original L2948) | Applicable / enabled scope | — | Measure internal checkout p95 <=1 s excluding provider time, instrument internal latency separately. | TP-S13; Performance/k6 | RDR-G21 | NE |
| NFR-004 (SRS L384; original L2949) | Applicable / enabled scope | — | Sustain 100 simulated users for 15 min after warm-up with prescribed dataset and 70/20/10 mix. | TP-S13; Performance/k6 | RDR-G21 | NE |
| NFR-005 (SRS L385; original L2950) | Applicable / enabled scope | — | Measure unexpected server error rate <1% using explicit request denominator and workload. | TP-S13; Performance/k6 | RDR-G21 | NE |
| NFR-006 (SRS L405; original L2970) | Applicable / enabled scope | — | Inspect deployed TLS and redirect/transport configuration; verify protected endpoints HTTPS. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-007 (SRS L406; original L2971) | Applicable / enabled scope | — | Inspect stored hashes and salt, verify adaptive algorithm configuration and reject plaintext. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-008 (SRS L407; original L2972) | Applicable / enabled scope | AC-018, AC-019, AC-020, SA-TC-015, SA-TC-018 | Test anonymous/wrong audience, foreign resources, revoked roles and denied candidate grants. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-009 (SRS L408; original L2973) | Applicable / enabled scope | — | Test invalid DTO, injection, XSS/CSRF, overposting and malformed file inputs. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-010 (SRS L409; original L2974) | Applicable / enabled scope | AC-019 | Exercise account recovery/login/guest abuse limits and non-enumerating responses. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-011 (SRS L410; original L2975) | Applicable / enabled scope | AC-034, SA-TC-018 | Verify expiry, logout, password change, deactivation and revocation with prior session. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-012 (SRS L411; original L2976) | Applicable / enabled scope | — | Inspect repo, build output, environment and client bundles for secret exposure. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-013 (SRS L412; original L2977) | Applicable / enabled scope | — | Inject sentinel tokens/passwords/provider credentials and verify redaction in logs/errors. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-014 (SRS L413; original L2978) | Applicable / enabled scope | — | Reject forged/mismatched callbacks; independently verify distinct payment and courier evidence. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-015 (SRS L414; original L2979) | Applicable / enabled scope | — | Review findings and release gate: no unresolved known critical/high exploitable issue. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-016 (SRS L415; original L2980) | Applicable / enabled scope | SA-TC-015 | Exercise privileged MFA, recovery/bootstrap, separate approval and bypass attempts. | TP-S17; Security/API/config review | RDR-G07, RDR-G08, RDR-G09, RDR-G18 | NE |
| NFR-017 (SRS L421; original L3010) | Applicable / enabled scope | AC-003, SA-TC-001, SA-TC-008, SA-TC-013 | Real PostgreSQL atomic placement rollback, stock race and coupled records consistency. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | NE |
| NFR-018 (SRS L422; original L3011) | Applicable / enabled scope | AC-007, AC-010, AC-026, SA-TC-002, SA-TC-003, SA-TC-010, SA-TC-013, SA-TC-014 | Replay same/different payload, concurrent receipt/refund/event, assert one accountable effect. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | NE |
| NFR-019 (SRS L423; original L3012) | Applicable / enabled scope | AC-033, SA-TC-006, SA-TC-017 | Inject provider timeout/partial failure; preserve facts, no unsafe retry/release. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | NE |
| NFR-020 (SRS L424; original L3013) | Applicable / enabled scope | AC-033, SA-TC-004, SA-TC-006, SA-TC-017 | Find unresolved attempts/jobs/refunds, escalate and reconcile with durable references. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | NE |
| NFR-021 (SRS L425; original L3014) | Applicable / enabled scope | AC-017 | Edit/archive catalog after purchase; historical purchase snapshot unchanged. | TP-S15; Unit/DB/API/provider as applicable | RDR-G04, RDR-G11, RDR-G12 | NE |
| NFR-022 (SRS L426; original L3015) | Applicable / enabled scope | — | Measure monthly uptime excluding documented planned maintenance; target 99.5%, no claim from short run. | TP-S13; Monitoring/config review | RDR-G22 | NE |
| NFR-023 (SRS L432; original L3023) | Applicable / enabled scope | — | Check 320–1920 px and approved viewport matrix for overflow and accessible task layout. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | NE |
| NFR-024 (SRS L433; original L3024) | Applicable / enabled scope | AC-030 | Automated and manual WCAG 2.2 AA storefront review; document scope and findings. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | NE |
| NFR-025 (SRS L434; original L3025) | Applicable / enabled scope | AC-030, UX-TC-014 | Keyboard-only purchase and core admin task, focus management and escape behavior. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | NE |
| NFR-026 (SRS L435; original L3026) | Applicable / enabled scope | — | Invalid inputs show field-specific messages without disclosing protected data. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | NE |
| NFR-027 (SRS L436; original L3027) | Applicable / enabled scope | — | Inspect loading/empty/error/success in core flows; verify unknown payment not failure. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | NE |
| NFR-028 (SRS L437; original L3028) | Applicable / enabled scope | — | Explicit confirmation on destructive and financial admin actions, server guards retained. | TP-S14; Accessibility/E2E/manual | RDR-G20, RDR-G21 | NE |
| NFR-029 (SRS L443; original L3040) | Applicable / enabled scope | AC-006 | Test BDT symbol, integer minor-unit amounts, rounding and display reconciliation. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | NE |
| NFR-030 (SRS L444; original L3041) | Applicable / enabled scope | — | Check Asia/Dhaka boundary, stored instants and start-inclusive/end-exclusive report periods. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | NE |
| NFR-031 (SRS L445; original L3042) | Applicable / enabled scope | — | Round-trip Bengali Unicode through forms, storage, search/display and fallback fonts. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | NE |
| NFR-032 (SRS L446; original L3043) | Applicable / enabled scope | — | Validate Bangladesh contact/address, area serviceability and errors. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | NE |
| NFR-033 (SRS L447; original L3044) | Applicable / enabled scope | — | Record latest two stable major versions of supported four browsers at release; core workflow tests. | TP-S18; Unit/E2E/browser review | RDR-G20, RDR-G21 | NE |
| NFR-034 (SRS L453; original L3052) | Applicable / enabled scope | — | Review module boundaries and conventions; build/lint/typecheck after pinned tool validation. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | NE |
| NFR-035 (SRS L454; original L3053) | Applicable / enabled scope | — | Trace each critical invariant to automated positive, negative, race and rollback tests. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | NE |
| NFR-036 (SRS L455; original L3054) | Applicable / enabled scope | — | Run critical E2E suites before release; retain environment and results. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | NE |
| NFR-037 (SRS L456; original L3055) | Applicable / enabled scope | — | Identify business-logic modules; measure >=80% statements plus branch/rule coverage. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | NE |
| NFR-038 (SRS L457; original L3056) | Applicable / enabled scope | — | Demonstrate automated build/test/controlled release and failure stop. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | NE |
| NFR-039 (SRS L458; original L3057) | Applicable / enabled scope | — | Clean clone setup with documented commands and pinned versions, no private secrets. | TP-S01; Static/CI/review; automated tests and coverage as applicable | RDR-G02, RDR-G03 | NE |
| NFR-040 (SRS L464; original L3065) | Applicable / enabled scope | — | Inspect structured logs for timestamp/request or operation ID and safe redaction. | TP-S16; API/operational review | RDR-G18, RDR-G22 | NE |
| NFR-041 (SRS L465; original L3066) | Applicable / enabled scope | — | Verify health/monitoring and authorized error visibility without sensitive disclosure. | TP-S16; API/operational review | RDR-G18, RDR-G22 | NE |
| NFR-042 (SRS L466; original L3067) | Applicable / enabled scope | AC-031 | Inspect daily encrypted off-host backups and media coverage; backup job failure visible. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | NE |
| NFR-043 (SRS L467; original L3068) | Applicable / enabled scope | AC-031 | Measure actual data-loss window on clean restore, <=24 h target. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | NE |
| NFR-044 (SRS L468; original L3069) | Applicable / enabled scope | AC-031 | Time end-to-end restore and reconciliation, <=4 h target. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | NE |
| NFR-045 (SRS L469; original L3070) | Applicable / enabled scope | AC-031 | Restore to clean environment, check business invariants and external outcome reconciliation. | TP-S16; Recovery/restore measurement | RDR-G18, RDR-G22 | NE |
| NFR-046 (SRS L475; original L3092) | Applicable / enabled scope | — | Verify synthetic fixtures, demo labels and no real customer/provider records. | TP-S17; Security/API/privacy review | RDR-G18, RDR-G24 | NE |
| NFR-047 (SRS L476; original L3093) | Applicable / enabled scope | AC-018 | Test scoped customer projections, foreign IDs, role restrictions and log exposure. | TP-S17; Security/API/privacy review | RDR-G18, RDR-G24 | NE |
| NFR-048 (SRS L477; original L3094) | Applicable / enabled scope | — | Review approved retention/deletion/anonymization policy and financial record preservation. | TP-S17; Security/API/privacy review | RDR-G18, RDR-G24 | NE |
| NFR-049 (SRS L478; original L3095) | Applicable / enabled scope | — | Inspect public published page title, description, canonical and unpublished suppression. | TP-S18; API/E2E/SEO review | RDR-G20, RDR-G21 | NE |
| NFR-050 (SRS L479; original L3096) | Applicable / enabled scope | — | Check public sitemap, private noindex and authentication independently. | TP-S18; API/E2E/SEO review | RDR-G20, RDR-G21 | NE |

### 4.3 DR verification plan

| Requirement / source (R) | Release scope | Scenario links (P, RTM) | Verification focus (P, RTM) | Primary suite / methods (P) | Gate links (P, RTM) | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| DR-001 (SRS L522; original L3234) | Applicable / enabled scope | — | Uniqueness and referential integrity across identity, product, order and financial keys. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-002 (SRS L523; original L3235) | Applicable / enabled scope | — | Reject duplicate SKU and missing product relation. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-003 (SRS L524; original L3236) | Applicable / enabled scope | — | Publication completeness, attribute/media association and safe archival. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-004 (SRS L525; original L3237) | Applicable / enabled scope | AC-029, SA-TC-010 | Reconcile active reservations and movement ledger to balances; concurrent receipt and rollback. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-005 (SRS L526; original L3238) | Applicable / enabled scope | AC-017 | Mutate catalog/address after order; verify immutable purchase snapshot and cost. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-006 (SRS L527; original L3239) | Applicable / enabled scope | AC-010, AC-011, SA-TC-005 | Verified amount/currency/order/reference and distinct transaction retention. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-007 (SRS L528; original L3240) | Applicable / enabled scope | AC-025 | Refund obligation FK, approval evidence, pending cap and reconciliation. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-008 (SRS L529; original L3241) | Applicable / enabled scope | AC-032, SA-TC-011 | Consignment/type/address snapshot, tracking history and stale event. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-009 (SRS L530; original L3242) | Applicable / enabled scope | AC-022, SA-TC-016 | Original item/quantity links and overlapping returns, replacement trace. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-010 (SRS L531; original L3243) | Applicable / enabled scope | AC-006, AC-025, AC-028, SA-TC-012 | Exact minor units, half-up/largest remainder, unit residual decision, pending cap. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-011 (SRS L532; original L3244) | Applicable / enabled scope | — | Creation/event timestamp and modification history including ordering. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-012 (SRS L533; original L3245) | Applicable / enabled scope | AC-029 | Audit actor/action/resource/timestamp and denied tampering. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-013 (SRS L534; original L3246) | Applicable / enabled scope | — | Restrict ordinary deletion; archive and governed anonymization preserve facts. | TP-S15; DB integration/migration/review | RDR-G05 | NE |
| DR-014 (SRS L535; original L3247) | Applicable / enabled scope | — | Synthetic-only fixture and demo dataset review. | TP-S17; Fixture and privacy review | RDR-G24 | NE |
| DR-015 (SRS L536; original L3248) | Applicable / enabled scope | — | Delivery recognition, separate collections/settlements, purchase cost and sellable return COGS reversal; preserve underlying facts even if reports disabled. | TP-S15; DB integration/migration/review | RDR-G15 | NE |

### 4.4 EIR verification plan

| Requirement / source (R) | Release scope | Scenario links (P, RTM) | Verification focus (P, RTM) | Primary suite / methods (P) | Gate links (P, RTM) | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| EIR-001 (SRS L495; original L3186) | Applicable / enabled scope | SA-TC-004 | Mock/sandbox initiation, independent status query, callback dedupe, refund timeout and evidence; provider specifics SPIKE-004. | TP-S12; Provider/API/DB/security as applicable | RDR-G11 | NE |
| EIR-002 (SRS L496; original L3187) | Applicable / enabled scope | AC-033 | Mock/manual booking, tracking/stale event, handover, separate COD/settlement, unknown booking recovery. | TP-S12; Provider/API/DB/security as applicable | RDR-G13 | NE |
| EIR-003 (SRS L497; original L3188) | Applicable / enabled scope | SA-TC-017 | Recovery/order/shipment/after-sales events, durable notification retry and dedupe; no public send route. | TP-S12; Provider/API/DB/security as applicable | RDR-G12 | NE |
| EIR-004 (SRS L498; original L3189) | Applicable / enabled scope | — | Product public vs order-scoped private media, upload validation, expiry and authorized retrieval. | TP-S12; Provider/API/DB/security as applicable | RDR-G17 | NE |
| EIR-005 (SRS L499; original L3190) | Applicable / enabled scope | AC-033 | Inject external timeout/lost ACK/duplicate event, reconcile before retry, durable operation identity. | TP-S12; Provider/API/DB/security as applicable | RDR-G11, RDR-G12 | NE |
| EIR-006 (SRS L500; original L3191) | Applicable / enabled scope | — | Verify mock/sandbox separation, disabled live mode and credentials; fail closed on unsafe configuration. | TP-S12; Provider/API/DB/security as applicable | RDR-G24 | NE |

### 4.5 Coverage accounting

171 unique planned verification rows (100 FR, 50 NFR, 15 DR, 6 EIR). 86 mandatory FRs, 14 deferred FRs and 71
cross-cutting requirements are mapped. 91 have a curated source-scenario association (62 FR); absence of such an
association does not waive a requirement. For every release, declare applicable scope and exclusions before execution.
Report acceptance against applicable requirements; report deferred, blocked, not run and justified N/A separately. An
individual test may support several requirements and a requirement may need multiple cases. A requirement passes
acceptance only after its full applicable clause has sufficient current passing evidence and no unresolved blocking
gate. Actual executed verification evidenced at this baseline: 0/171. No test pass is asserted.

<a id="section-05-critical-business-scenarios"></a>

## 05. Critical Business Scenarios

### 5.1 AC-001–034 (O reconciled by SRS §9.1)

AC-003 is explicitly reconstructed; AC-027/028 are applicable when promotions enabled. Preserve CR safeguards in
expanded tests.

| AC | Scenario | Expected result | Source |
| --- | --- | --- | --- |
| AC-001 | A draft product has no sellable variant; authorized catalog manager attempts publication. | Reject publication, identify missing requirement and retain draft status. | FR-065/069/072; L3278–3292 |
| AC-002 | Published Panjabi size M available, size L zero stock; attempt to add L. | Reject unavailable variant without affecting M availability. | FR-015/017/022; L3294–3308 |
| AC-003 | Only one sellable unit remains; two concurrent customers attempt purchase (reconstructed from §3.40). | Exactly one succeeds; either may win; available stock remains zero, never negative. | FR-028/077; NFR-017; L3310–3316, §3.40 |
| AC-004 | A product price changes after being added to cart; customer attempts checkout | Updated price is shown and customer reconfirms before ordering | L3322 |
| AC-005 | A guest submits valid checkout details | Order is created without requiring registration | L3323 |
| AC-006 | Merchandise subtotal ৳1,000; Dhaka delivery selected; no discount | Final payable amount is ৳1,070 | L3324 |
| AC-007 | The same checkout submission is retried | Only one order and one stock reservation exist | L3325 |
| AC-008 | A valid COD order is verified | Order becomes Confirmed; payment remains Unpaid | L3326 |
| AC-009 | A valid online payment is independently verified | Payment becomes Paid and eligible order becomes Confirmed | L3327 |
| AC-010 | A successful payment callback is delivered three times | Only one successful financial transaction is recorded | L3328 |
| AC-011 | A payment callback amount differs from the order amount | Order is not confirmed; discrepancy is flagged | L3329 |
| AC-012 | Payment reservation expires and provider confirms no successful payment | Reservation is released exactly once | L3330 |
| AC-013 | Payment succeeds after stock reservation has been released | System safely reallocates stock or records refund resolution; no overselling | L3331 |
| AC-014 | An unfulfilled order with 3 reserved units is cancelled | Exactly 3 reserved units are released | L3332 |
| AC-015 | An order with 2 reserved units is dispatched | Reserved and on-hand quantities each decrease by 2 | L3333 |
| AC-016 | Staff attempts Pending → Delivered transition | Invalid state transition is rejected | L3334 |
| AC-017 | Product name and price change after purchase | Historical order values remain unchanged | L3335 |
| AC-018 | Customer A attempts to access Customer B's order | Access is denied without exposing private details | L3336 |
| AC-019 | An unauthorized guest submits a guessed order number | Private order details remain inaccessible | L3337 |
| AC-020 | Catalog Manager attempts to approve a refund without permission | Operation is denied and the security event recorded | L3338 |
| AC-021 | A customer submits a normal return on day 5 after delivery | Request is accepted if all eligibility conditions are satisfied | L3339 |
| AC-022 | Customer requests 3 returned units after purchasing only 2 | Request is rejected | L3340 |
| AC-023 | A damaged returned item fails quality inspection | Item does not increase sellable inventory | L3341 |
| AC-024 | Requested replacement variant has no available stock | Exchange is not confirmed; alternative resolution is offered | L3342 |
| AC-025 | Refundable balance is ৳1,200; refund request is ৳1,500 | Refund is rejected | L3343 |
| AC-026 | Refund operation is retried following a timeout | No duplicate monetary refund occurs | L3344 |
| AC-027 | An expired coupon is submitted | Discount is not applied | L3345 |
| AC-028 | Coupon reduces merchandise amount below zero | Negative merchandise total is prevented | L3346 |
| AC-029 | Authorized staff changes inventory quantity | Stock movement and corresponding audit information are preserved | L3347 |
| AC-030 | Customer completes the purchase journey using keyboard only | Core purchase workflow remains operable | L3348 |
| AC-031 | Backup is restored into a clean recovery environment | Required business records are recoverable and integrity checks pass | L3349 |
| AC-032 | Courier reports delivery failure | Shipment and order reflect the exception without falsely recording a successful delivery | L3350 |
| AC-033 | Provider times out during shipment creation | Retry or reconciliation does not produce an untracked duplicate shipment | L3351 |
| AC-034 | Staff account is deactivated during an active session | Subsequent protected operations are denied | L3352 |

### 5.2 SA-TC-001–018 (O, SRS §9.3 / original §4.56)

| Scenario ID | Operation | Expected outcome | Source physical line |
| --- | --- | --- | --- |
| SA-TC-001 | Concurrent last-item purchase | One committed order and one reservation | 5513 |
| SA-TC-002 | Checkout retry with same submission | Same order identifier returned | 5514 |
| SA-TC-003 | Same submission ID with changed data | Conflicting request rejected | 5515 |
| SA-TC-004 | Payment succeeds after browser closes | Payment independently recovered | 5516 |
| SA-TC-005 | Different payment attempts both succeed | Excess payment obligation recorded | 5517 |
| SA-TC-006 | Online payment remains unknown past deadline | Reservation not unsafely released | 5518 |
| SA-TC-007 | COD confirmation exceeds 24 hours | Pending order expires and stock released | 5519 |
| SA-TC-008 | Cancellation and dispatch attempted concurrently | Consistent single winning transition | 5520 |
| SA-TC-009 | Packed cancellation without manager authorization | Rejected | 5521 |
| SA-TC-010 | Receive identical stock operation twice | Single inventory increment | 5522 |
| SA-TC-011 | Stale courier event arrives after delivery | Delivered state preserved | 5523 |
| SA-TC-012 | Partial return after coupon discount | Correct original net purchase value refunded | 5524 |
| SA-TC-013 | Concurrent refunds exceed collected amount | Excess commitment rejected | 5525 |
| SA-TC-014 | Guest cart merge repeated | Quantities not duplicated | 5526 |
| SA-TC-015 | Admin attempts unauthorized self-escalation | Permission assignment rejected | 5527 |
| SA-TC-016 | Returned item fails inspection | Sellable stock unchanged | 5528 |
| SA-TC-017 | Notification delivery fails after order placement | Order remains valid and notification recoverable | 5529 |
| SA-TC-018 | Role revoked while staff is logged in | Subsequent unauthorized request denied | 5530 |

### 5.3 Fourteen original critical design verification scenarios (O, §5.50)

| Design capability (O) | Verification scenario (O) | Expected evidence (P) |
| --- | --- | --- |
| Atomic reservation | Two parallel orders for last available SKU | Exactly one committed order/reservation; loser rejected; no negative available stock. |
| Multi-item transaction | One unavailable SKU causes full rollback | No order, reservation, ledger or outbox partial commit after rejected line. |
| Idempotency | Concurrent identical checkout submissions | Same canonical submission yields one order; changed payload conflicts. |
| Order state locking | Cancellation and dispatch race | One winning state transition; inventory effects match winner; no handover if cancelled. |
| Refund consistency | Concurrent refund approvals exceed balance | Pending plus completed commitments never exceed collected refundable balance. |
| Payment reconciliation | Gateway succeeds but response is lost | Independent verified provider query recovers outcome; unknown not treated as failure. |
| Durable jobs | Worker terminates after external operation | Restart/reconcile external effect; no duplicate financial, shipment or inventory operation. |
| Audit integrity | Unauthorized attempt to edit history | Mutation rejected; prior audit history unchanged; applicable security event retained. |
| Authorization | Customer accesses another order | Deny cross-owner read/download/mutation; no resource detail leak. |
| Role revocation | Logged-in staff loses permission | Subsequent unauthorized operations denied; ordering race subject to decision gate. |
| Cart merging | Same guest cart merged twice | One conversion, capped quantities, originals preserved on failure; no reservation. |
| Return eligibility | Overlapping item-level requests | Cumulative requested/approved quantities constrained; reject overlap exceeding eligibility. |
| Historical data | Product edited after successful purchase | Order snapshot prices, names, costs and identifiers remain historical. |
| Backup recovery | Restore and compare business invariants | Compatible restore, business invariants and external reconciliation verified; measure RPO/RTO. |

### 5.4 CR-specific high-risk scenario expansion (P)

These plans extend, not replace, the above acceptance registers. Each requires actual case definitions and evidence;
fault/race variants must assert persistent state, audit and business side effects.

| Amendment / anchors | Planned scenarios and oracle | Blocking decision |
| --- | --- | --- |
| CR-001; AC-009–013; SA-TC-004–006 | 15-minute initiation window; 5-minute unknown reconciliation; 60-minute unresolved escalation; verified failure releases once; unknown retains reservation; late success only recover eligible order with stock; cancelled terminal order never reopens; verified late/excess funds tracked as obligation; no unsafe retries. Test provider lost response and worker restart. | RDR-G04/10/11/12/15 |
| CR-002; SA-TC-007 | Unconfirmed COD expiry at 24 elapsed hours; confirmation race, confirmed survives initial deadline; stock release exactly once and payment facts independent. | RDR-G13 |
| CR-003; AC-014–016; SA-TC-008/009 | Customer prepack cancellation; packed manager exception only with no handover, resolved booking and safe payment; concurrent cancel/dispatch exactly one winning transition; invalid jumps denied. | RDR-G07/13 |
| CR-004; AC-021–026; SA-TC-012/013/016 | Seven elapsed days, overlap quantity, exception review, private evidence; approval does not reserve replacement; successful inspection then eligible same-product equal-value reserve, unavailable alternative/refund; only sellable restock; refund commitment cap and retry. | RDR-G07/14/15/17 |
| CR-005; AC-006/025/028; SA-TC-012/013 | Integer minor units, half-up percentage, largest remainder allocation stable item ID ties, original net purchase value, shipping separate, pending commitments capped; test repeated partial refunds and cost/rounding residual. Do not invent per-unit residual allocation before decision. | RDR-G15 |
| CR-006; SA-TC-014 | Idempotent guest cart merge, sum capped by applicable limits, notify reductions, revalidate price/eligibility, preserve both originals on failure; no reservation; concurrent merge/replay. | RDR-G09/10 |
| CR-007; AC-018–020/034; SA-TC-015/018 | Deny by default, current identity/audience/resource/field/state, separate owner-authorized approval, MFA, stale/replayed approval, no self-escalation, revoke races; 19 candidate actions remain denied. | RDR-G07/08/09 |
| CR-008; FR-095–097, DR-015 | When reporting enabled, delivery-time gross sales vs collections and settlements, return adjustment not overwrite, cost reversal only sellable stock restored, Asia/Dhaka start inclusive/end exclusive. Mandatory financial facts verified even with reports disabled. | RDR-G15/23 |

### 5.5 Data and concurrency depth (P)

Use real PG with multiple independent connections and explicit barriers: last-unit reservation, multi-line
all-or-nothing, same-key same/different body (replay vs conflict), receipt duplication, return overlap, concurrent
refund obligations, cancel/dispatch, cart conversion, role revoke ordering. Assert committed rows, quantities, financial
transaction uniqueness, ledger and outbox effects, immutable snapshots, and rejected attempt side effects. Force
transaction abort after individual writes and verify full rollback. Test lock ordering/deadlock retry only after RDR-G04
decision. Run migration on empty and representative populated DB; assess compatibility/rollback and back up before
destructive change. DBD owns 70 logical tables and exact schema decisions. No claim that 70 migrations exist.

<a id="section-06-api-data-integration-testing"></a>

## 06. API, Data & Integration Testing

Use API Design operation IDs API-001–124 as contract scope; exact route and DTO/status authority remains API Design.
Test each applicable method/path with allowed and denied actor, malformed input, boundary, missing resource, state
conflict, replay, scoped projection, response contract and persisted effects as appropriate; public reads do not grant
staff mutation. For all 20 EP-G gaps, resolve necessary contracts or scope before accepting affected functionality; keep
optional gaps deferred and internal notifications internal. OpenAPI generation/diff/consumer tests require RDR-G19 and
real contract; no executable schema assumed. Test all eight idempotency scopes: checkout principal/key, inventory
receipt operation, merchant attempt reference, provider event/transaction, shipment operation, refund operation, guest
cart conversion, notification event/recipient/template. Atomic claim and business persistence, same key/different
payload conflict, unknown external outcome recovery before retry. Do not promise exactly-once external transport.

Provider contract tests: EIR-001–006 cover deterministic mock success/failure/timeout/unknown/replay, independent
payment query, callback authenticity, wrong reference/amount/currency, courier stale events and booking reconciliation,
notification outbox retry, private media, and live-mode fail-closed. Sandbox SSLCOMMERZ is conditional SPIKE-004; absent
credentials, mock fulfills simulation only. No live provider calls or financial/courier operations. Worker interruption
after external effect before acknowledgement must not duplicate effect; leases/reconciliation remain RDR-G12.

### 6.1 Contract inventory (R; suite associations P)

Use the API Design operation register as the single authoritative method/path inventory. Each operation must have
applicable contract and access tests; deferred operations require disabled-state safety checks instead of unauthorized
implementation.

| API Design section | Operation IDs | Count | Primary suite |
| --- | --- | --- | --- |
| Authentication and Customer API | API-001–API-018 | 18 | TP-S02/10 |
| Public Catalog API | API-019–API-029 | 11 | TP-S03 |
| Cart and Checkout API | API-030–API-047 | 18 | TP-S04/05/06 |
| Admin Catalog and Inventory API | API-048–API-068 | 21 | TP-S09 |
| Admin Orders and Finance API | API-069–API-087 | 19 | TP-S06/07/08 |
| Admin After-sales and Management API | API-088–API-107 | 20 | TP-S08/10 |
| Marketing, Content and Reporting API | API-108–API-120 | 13 | TP-S11 |
| Integration and Health API | API-121–API-124 | 4 | TP-S01/12/16 |

### 6.2 Persistence, idempotency and integration evidence

Use DBD's 70 logical tables as schema coverage inventory, not as an assertion of migrations. Test each applicable
primary/foreign key, uniqueness, check constraint, delete/archive policy, protected fields, historical snapshot and
state/quantity/money invariant on the real selected PostgreSQL version. Test all eight state dimensions separately,
their valid/invalid transitions and cross-state consistency; compare ledger, order, payment attempt, shipment, return,
refund and settlement facts. The real PG test harness must use independent transactions and controllable barriers
(§5.5). Use DBD and WFS as detailed oracles. Test schema migration from empty and representative populated data; failed
migration/rollback and restore require reviewed safe procedures.

| Original idempotency scope | Required scenario / persistent oracle (P) |
| --- | --- |
| Checkout principal/key | Concurrent same submission returns same order; changed canonical payload conflicts; one reservation set |
| Inventory receipt operation | Duplicate receipt does not increment twice; operation/ledger consistent |
| Payment attempt merchant reference | Retry/query tracks one attempt identity; distinct verified successes preserve excess obligation |
| Provider event/transaction | Replay or concurrent callbacks produce one verified financial/event effect; stale or tampered data rejected/reconciled |
| Shipment operation | Unknown booking reconciled before retry; no untracked duplicate shipment |
| Refund operation | Timeout/replay reconciled before retry; commitments capped; no duplicate money movement |
| Guest cart conversion | Repeated conversion not duplicated; failure preserves originals; caps and notification |
| Notification event/recipient/template | Retries recover delivery without duplicate committed send intent; no rollback of order for notification failure |

Exact key/hash/TTL, lease, provider contract and transaction implementation remain open where specified in API/DBD/RDR.
Verify applicable EP-G01–20 resolution before affected release, not by assuming proposed endpoint paths or candidate
grants. EIR-001–006 individual plans appear in §4.4. No live credentials or calls in demo verification.

<a id="section-07-security-privacy-verification"></a>

## 07. Security & Privacy Verification

Security tests follow [SEC](../04-architecture/security-design.md) §§03, 14–16 and
[AUT](../03-system-analysis/authorization.md) §§04, 06, 13–14. All controls and negative cases below are planned. Do not
run intrusive checks on live services or use real personal data. Scope, accounts and environment must be authorized
before testing.

### 7.1 Security controls (R)

| Control | Approved description | Required evidence (SEC §14) | State |
| --- | --- | --- | --- |
| SEC-001 | HTTPS, HSTS and secure cookie configuration | TLS/headers/cookie inspection and direct port/forwarding negative checks; SPIKE-008 | NE |
| SEC-002 | Argon2id password storage | Hash/verify/recovery tests; no password leakage; SPIKE-006 | NE |
| SEC-003 | Staff MFA and hashed recovery codes | Enrollment, challenge, replay/recovery, revocation and reset tests; SPIKE-006 | NE |
| SEC-004 | Server-side RBAC and ownership enforcement | AC-018–020/034, SA-TC-015/018; negative route/resource/action tests | NE |
| SEC-005 | CSRF protection on cookie-authenticated mutations | Missing/mismatched token, foreign origin, legitimate mutation, callback verification | NE |
| SEC-006 | Parameterized database queries | Code review and hostile-input regression against PostgreSQL | NE |
| SEC-007 | DTO validation and explicit allowed fields | Invalid inputs, privilege/status fields, settings key swapping; no mutation | NE |
| SEC-008 | Output escaping and safe rich-text rendering | Stored/reflected markup safe rendering, unsafe link rejection | NE |
| SEC-009 | Content Security Policy and security headers | Header inspection and normal storefront/checkout/admin compatibility | NE |
| SEC-010 | Rate limiting and abuse detection | Burst and sustained limits, generic response, legitimate recovery, timeout/load tests | NE |
| SEC-011 | Provider event authentication and verification | Forged, duplicate, mismatch, lost response, unknown/late event tests; SPIKE-004 | NE |
| SEC-012 | Secret management and credential rotation | Secret scan, missing/unsafe configuration startup failure, rotation drill | NE |
| SEC-013 | Safe media validation and private storage | File validation, cross-order URL access, signed expiry, orphan cleanup; SPIKE-007 | NE |
| SEC-014 | Sensitive-data redaction in logs | Inspect success/error/log/trace payloads using synthetic sensitive sentinels | NE |
| SEC-015 | Dependency and container security scanning | CI reports and triage evidence, reproducible build provenance | NE |
| SEC-016 | Append-only application audit history | AC-029/020, unauthorized edit/delete negative tests, evidence completeness | NE |
| SEC-017 | Encrypted backups and least-privilege database roles | Role privilege tests, restore and reconcile evidence; RPO ≤24h, RTO ≤4h measured | NE |
| SEC-018 | Demo/live environment isolation | Unsafe config startup denial, fixture inspection, reviewer scope and reset isolation | NE |

### 7.2 Authorization rules (O) and negative checks (P)

| Rule | Source rule | Planned oracle |
| --- | --- | --- |
| AUTH-001 | Staff permissions shall be denied by default. | Absent explicit grant denies. |
| AUTH-002 | Customers shall access only their own protected resources. | Cross-customer resources denied including nested IDs. |
| AUTH-003 | Guest credentials shall be limited to the authorized order. | Verified exact order only; guessed order or cart credential insufficient. |
| AUTH-004 | Deactivated accounts shall lose protected access. | Deactivated user cannot perform subsequent protected operations. |
| AUTH-005 | Role revocation shall affect subsequent protected operations. | Revoked role cannot authorize subsequent request; concurrent ordering remains open. |
| AUTH-006 | Administrative role management shall not permit unrestricted self-escalation. | Self-escalation and invalid/replayed approval denied. |
| AUTH-007 | Privileged staff shall satisfy applicable MFA requirements. | Privileged action denied without required MFA assurance. |
| AUTH-008 | Staff shall not bypass business invariants through administrative privileges. | Authorized role still cannot bypass state, stock or money guard. |
| AUTH-009 | Sensitive role changes and financial operations shall be auditable. | Sensitive role and financial action retains authorized audit record. |
| AUTH-010 | System Administration shall not automatically grant business or finance permissions. | ADM without separate business/finance authority denied. |

### 7.3 Threat, privacy and abuse verification

AUT §06/14 and SEC §§03,07,15 are authoritative: 67 action keys with E/R/D/P/deny, 10 original AUTH rules, 24 threat
scenarios over six STRIDE categories, 19 unresolved candidate permissions. Test every applicable explicit
role/resource/state boundary; R scope must not become full resource read; D action decomposition must be confirmed, not
seeded independently; P and ungranted actions deny. Negative cases for absent/invalid session, wrong audience, guest
cart vs order proof, nested ID substitution, list/download leakage, scoped settings, inactive staff, MFA/recovery
replay, self-approval, stale/revoked role and direct API despite hidden UI. Verify 19 candidate actions deny until
separately approved. No operational role changes or grants created.

Test credential hashing, HTTPS/headers, session cookie and expiry settings, CSRF and rate-limit abuse (threshold
decisions pending), input overposting, SQL parameterization, escaping and safe rich text, private media
type/size/signature/access/expiry, provider tamper, audit immutability, secret/log/client bundle redaction, synthetic
privacy and dependency/container scans. Use authorized local/CI/staging only, redact evidence; manual review complements
scans. Public privileged MFA and zero unresolved known critical/high exploitable findings are release blockers. Exact
bootstrap, recovery, proof binding, concurrent revoke, CSRF mechanism and rate limits remain open. Threat scenarios are
planned, not findings from a penetration test.

<a id="section-08-performance-reliability"></a>

## 08. Performance & Reliability

### 8.1 Effective numeric performance requirements (R, SRS §5.1)

| ID | Effective target |
| --- | --- |
| NFR-001 | Storefront loading performance — LCP ≤ 2.5 seconds on key pages under defined mobile test conditions |
| NFR-002 | Catalog read operation latency — p95 ≤ 500 ms under baseline load |
| NFR-003 | Internal checkout processing latency — p95 ≤ 1 second, excluding external provider delays |
| NFR-004 | Concurrent usage — Support 100 concurrent simulated users |
| NFR-005 | Request reliability under baseline load — Unexpected server error rate below 1% |

| Parameter | Proposed configuration |
| ------------------------ | ----------------------------------------------------------- |
| Products | 2,000 |
| Product variants | 10,000 |
| Historical orders | 20,000 |
| Synthetic customers | 5,000 |
| Concurrent virtual users | 100 |
| Sustained test duration | 15 minutes after warm-up |
| Workload | 70% catalog reads, 20% carts, 10% checkout/order operations |

### 8.2 Proposed measurement protocol and unresolved variables

- k6: seed exact baseline counts, record commit/runtime/PG/indexes, hardware CPU/RAM/storage, network location and
  provider mode. Warm up until agreed stable conditions, then sustain 100 virtual users for 15 minutes after warm-up.
  Preserve 70% catalog reads / 20% carts / 10% checkout/order operations. Define denominator as measured operations (not
  mix of VUs) only after workload design approval. Candidate include list/search/filter/PDP, cart reads/writes and
  checkout/order. Preallocate distinct synthetic users and sufficient stock; separate intentional business rejections
  from unexpected server errors. Measure actual request mix, achieved throughput, p95 by category, timeout/error count
  and denominator, queue/DB/CPU/memory observations; retain raw sanitized results. No invented arrival rate or warm-up
  duration.
- LCP: separate browser measurement (not k6 API latency); key storefront routes on defined mobile
  browser/device/network, cold and warm cache conditions; report each route/profile and sample aggregation method.
  Target ≤2.5s under defined mobile conditions; actual device, network, browser, sampling/repeats and acceptance
  aggregation are TP-D04/RDR-G21 decisions. Avoid substituting a desktop Lighthouse score for source metric.
- Catalog p95 ≤500ms; internal checkout p95 ≤1s excluding external provider delays; instrument internal spans and
  end-to-end separately, document exclusion boundary; unexpected server error rate <1% using declared denominator. 100
  concurrent simulated users sustained; no target for arbitrary QPS. A failed measurement blocks affected acceptance;
  optimize and rerun identical profile, disclose changes.
- Reliability: worker restart/replay, database rollback, external outages, no silent corruption, no duplicated money or
  stock; monitor jobs and reconciliation. Availability target 99.5% monthly excluding documented planned maintenance.
  Configure uptime monitoring before release, retain measurement window, downtime and exclusions. Do not claim monthly
  availability from 15-minute load or a smoke test. No additional availability/SLO guarantee.

<a id="section-09-ui-ux-accessibility-compatibility"></a>

## 09. UI/UX, Accessibility & Compatibility

### 9.1 Original usability tasks (O, §6.45)

| Original UX ID | Participant | Task (English rendering of source) |
| --- | --- | --- |
| UX-TC-001 | Customer | Find a Panjabi of a specified size and price range |
| UX-TC-002 | Customer | Use the size guide to select a suitable variant |
| UX-TC-003 | Customer | Complete a COD order without creating an account |
| UX-TC-004 | Customer | Identify delivery charge and final payable total |
| UX-TC-005 | Customer | Recover safely from failed payment |
| UX-TC-006 | Guest customer | Track a verified guest order |
| UX-TC-007 | Customer | Request an eligible size exchange |
| UX-TC-008 | Catalog Manager | Create and publish a valid product |
| UX-TC-009 | Inventory Manager | Receive and verify SKU stock |
| UX-TC-010 | Order Operator | Confirm and dispatch a COD order |
| UX-TC-011 | Customer Support | Review a return request |
| UX-TC-012 | Finance Operator | Identify partial refund eligibility |
| UX-TC-013 | System Admin | Perform authorized staff role assignment |
| UX-TC-014 | Keyboard user | Complete the core purchase flow |

### 9.2 Original UX success criteria (O, §6.46)

| Metric | Initial target |
| ---------------------------- | --------------------------------------------------- |
| Core purchase task success | At least 90% in evaluated attempts |
| Checkout completion | No mandatory account creation blocker |
| Critical usability issues | Zero unresolved before release |
| Payment status comprehension | Participants correctly distinguish paid and pending |
| Admin workflow accuracy | No critical incorrect state transitions |
| Keyboard accessibility | All core workflows operable |
| Responsive usability | No unintended horizontal page overflow |
| Checkout price transparency | All payable charges displayed before submission |

### 9.3 Coverage protocol (P)

All 56 logical views (22 customer, 26 admin, 8 supporting) are applicability-aware scope from UXD; no requirement to
implement deferred views in MVP. Record enabled routes and role, normal/loading/empty/validation/error/success/recovery
states, keyboard access and focus restoration; safe payment unknown vs failed, guest order proof, permission-denied
direct routes, policy independent of CMS. Use DS component tokens and contrast requirements; no claim of native Figma
delivery.

Responsive widths: 320, 360, 390, 640, 768, 1024, 1280, 1440, 1920 px. Test representative templates at all widths,
affected components at breakpoints and core tasks on small/large; no unintended horizontal page overflow. Evaluate
storefront WCAG 2.2 AA target via axe-core and manual keyboard, focus order/visibility, labels, semantics, errors,
contrast, reflow, screen-reader announcements, reduced motion and authentication/checkout. Core admin keyboard paths
required; include critical dialogs and destructive/financial confirmations. Automated pass does not prove conformance.
Browser matrix: latest two stable major releases of Chrome, Firefox, Edge and Safari at release; record actual
browser/version/device, cannot pin now or claim browser coverage from Chromium alone. Test Bengali Unicode, BDT,
Asia/Dhaka dates and address validation; canonical URLs, public sitemap and private indexing controls (not
authorization).

Usability study: representative participants after prototype or implementation; record consent, roles, sample size,
tasks, success numerator/denominator, time, errors, assistance, comprehension and qualitative feedback. Initial ≥90%
core purchase task success target; no account blocker, zero unresolved critical usability issues, correct paid/pending
understanding. Participant recruitment, sample size, assistive technology/browser matrix remain open; small formative
study not representative of Bangladesh market. No actual evaluation yet.

<a id="section-10-recovery-deployment-verification"></a>

## 10. Recovery & Deployment Verification

### 10.1 Original backup and recovery design (O, §5.48)

| Attribute | Design target |
| ------------------------- | ------------------------------------- |
| Database backup frequency | Daily |
| Backup retention | 7 daily + 4 weekly copies |
| Backup storage | Encrypted, off-host |
| Object storage recovery | Versioning or recoverable copies |
| RPO | ≤ 24 hours |
| RTO | ≤ 4 hours |
| Restore verification | Before release and periodic rehearsal |

### 10.2 Proposed restore drill

Use isolated clean recovery environment with synthetic records; establish known recovery checkpoints and verified backup
timestamp, encrypted off-host artifact and recovery access. Pause writes for controlled drill, restore compatible
schema/app/media, verify checksum and migration compatibility, compare counts, identifiers, purchase snapshots,
inventory balances/reservations/movements, order/payment/refund/settlement facts, audit and job state. Reconcile
independently verified external provider outcomes after restore (restoring DB does not reverse external effects); detect
duplicate operation IDs and replay safely. Measure RPO from recoverable data point relative to simulated failure; RTO
from agreed service interruption start until verified safe restoration, including reconciliation and smoke checks;
record times, duration, lost interval, actual results and deficiencies. Targets ≤24h and ≤4h, daily backup, rolling 7
daily +4 weekly copies, recoverable object media. No claim until drill. Access, tooling, restore runbook and exact
measurement boundary require RDR-G22.

Release smoke: pinned build/config, DB migration, app/API/worker health, scoped identity, published product read,
representative synthetic order/fulfillment smoke in safe environment, logs and backup, live payment and courier
disabled. Do not run destructive production tests. If failure, stop release, preserve evidence, use compatible rollback
or forward fix with DB/external reconciliation; do not blindly revert schema or financial facts.

<a id="section-11-test-execution-defects-reporting"></a>

## 11. Test Execution, Defects & Reporting

### 11.1 Execution cadence and evidence (P)

- Before work: DoR (10 criteria) and applicable design/contract/spike gates. Define case intent against SRS/PBL/RTM;
  create actual test IDs at implementation. I01-004/008/009 validate compatibility, real PG race and transaction
  rollback. Docs completion does not mark code-ready on unresolved gates.
- Local and PR: static checks, unit, affected real PG/API/provider/authorization cases, UI states as applicable; test
  new/changed rules and regression. CI configured at kickoff, exact commands and job split pending. No fixed pyramid
  ratio or artificial test count target. DoD (15 criteria) from ENG/PMP. Coverage ≥80% statements for identified
  business-logic modules plus rule/branch tests; candidate scope pricing, checkout/reservation, lifecycle guards,
  eligibility/refund/exchange, idempotency, policy/role enforcement and financial calculations; finalize actual module
  paths and denominator at implementation, not repo-wide or line coverage substitute. Do not exclude failing modules
  silently.
- Iterations: increment-specific E2E and integration suites, review unresolved defects and blocked tests; record commit
  and evidence. Early internal COD demo MS-002 is limited scope, no MVP acceptance. MS-009 consolidated QA, performance,
  security, accessibility and restore; MS-010 evidence/documentation. Exact milestone mapping in PMP authoritative;
  source §7.40 labels are responsibility categories, not one-to-one MS IDs.
- Release candidate: all applicable critical acceptance tests, regression, contract checks, data/race, security,
  accessibility, performance and restore; verify scope toggles and demo configuration. Rerun affected gates after fixes.
  A flaky test is a defect, not automatically accepted after retries. No silent waiver of mandatory requirements or
  security/recovery gate; formal amendment and owner approval required for scope change. Record residual medium/low
  defects with risk/impact, acceptance authority and follow-up.

Proposed evidence record (future test report / CI artifact, no actual entries):

| Field | Required content |
| --- | --- |
| Identity | Actual test ID, suite, requirement(s), source scenario, UC/INV/SEC where relevant, backlog/PR |
| Reproducibility | Commit/build, environment, dependency/database/browser versions, sanitized config, seed/fixture, command, date/time, runner |
| Expectation | Given/When/Then or arrange/act/assert, expected persistent and external effects |
| Observation | Actual result, measured values, redacted logs/screenshots/reports, artifact path, duration |
| Disposition | Pass / Fail / Blocked / Not run / N/A with justification; deferred scope separately; defect ID and severity; retest link |
| Approval | Scope owner review and release decision only after actual evidence; do not invent independent staff or signature |

Metrics: planned requirement association 171/171; executed verification 0/171 evidenced at baseline. For release, report
accepted applicable requirements / applicable requirements, test outcomes by scope, critical suite status, blocked/not
run/deferred counts, statement coverage with module paths, defects by severity, measured targets and restore outcomes.
Do not conflate test-pass rate with requirement acceptance, or documentary coverage with executed coverage.

### 11.2 Defect severity (O, §7.39)

| Severity | Definition | Example | Resolution policy |
| ---------------- | ------------------------------------ | ------------------------------------- | ----------------------------------- |
| Critical — SEV-1 | Core integrity or security failure | Duplicate refund, unauthorized access | Immediate priority; release blocked |
| High — SEV-2 | Major workflow cannot complete | Checkout fails for valid purchases | Resolve before affected release |
| Medium — SEV-3 | Feature works with substantial issue | Filter inconsistency | Prioritize by impact |
| Low — SEV-4 | Minor visual or non-critical issue | Misaligned icon | Schedule in backlog |

### 11.3 Triage and reporting (P)

The solo developer owns test design, execution, investigation, fixes and owner review. Track defects once in the future
issue tracker, linking failed case, commit, environment, reproduction, severity, impact, requirement, actual/expected
result and evidence. Severity is impact; priority is scheduling, not identical. Retest fixes with regression and record
the actual result. Do not waive a failed mandatory requirement by reclassifying severity; blocked acceptance stays
blocked. Medium/low residuals may be reviewed with documented rationale only if release gates still pass. Redact
secrets, credentials and personal data from CI logs, screenshots and reports. A test-report entry must link to current
evidence and not simply repeat a checkbox from the plan. Exact artifact retention, automated runner commands and
reporting integration remain TP-D01/13.

<a id="section-12-milestone-release-quality-gates"></a>

## 12. Milestone & Release Quality Gates

### 12.1 Engineering quality gates (O, §7.38)

| Gate ID | Quality gate | Required evidence |
| ------- | ---------------------- | ---------------------------------------------- |
| QG-001 | Requirements readiness | Approved specification and acceptance criteria |
| QG-002 | Design readiness | Necessary UI and technical design |
| QG-003 | Implementation quality | Reviewed code and passing static checks |
| QG-004 | Functional correctness | Passing acceptance tests |
| QG-005 | Data integrity | Database constraint and concurrency tests |
| QG-006 | Security | Access control and vulnerability verification |
| QG-007 | User experience | Responsive and accessibility verification |
| QG-008 | Release readiness | Deployment, recovery and smoke-test evidence |

### 12.2 Milestone verification responsibilities (O, §7.40)

| Milestone | Principal verification |
| ------------- | ---------------------------------------------------------- |
| Foundation | Build, environment, migration and health tests |
| Identity | Session, MFA, revocation and authorization |
| Catalog | Product lifecycle, variant and publication validation |
| Inventory | Concurrency, reservation and stock movement consistency |
| Storefront | Search, filtering, responsive UI and accessibility |
| Checkout | Pricing, duplicate submission and transaction rollback |
| Payment | Verification, timeout, reconciliation and duplicate events |
| Fulfillment | Valid transitions, handover and delivery exceptions |
| After-sales | Eligibility, refund limits and exchange allocation |
| Final release | E2E regression, performance, security and restore tests |

### 12.3 Entry, exit and release pipeline

Use the original 10 DoR and 15 DoD criteria in ENG/PMP; no duplicate checklist. Start an affected feature only with
applicable design, contract and acceptance readiness. Local development → CI → staging → release candidate → portfolio
demo → post-release verification (source §7.51). Before merging, pass applicable DoD and affected QG; before release,
all applicable QG and release conditions below require recorded evidence. Phase 09 consolidates regression and release
assessment, not the first time testing occurs. MS-002 is limited early COD evidence, not MVP. Readiness at repository
kickoff and public release differ. No independent reviewer is assumed.

### 12.4 Original MVP release criteria (O, §7.52)

| Release criterion | Required outcome |
| ------------------- | ---------------------------------------------------------------- |
| Functional coverage | 86 mandatory FRs accepted, unless formally amended |
| Shopping journey | Guest and registered purchase paths operational |
| Inventory | No overselling in defined concurrency tests |
| Payments | Mock verification, failure recovery and deduplication verified |
| Fulfillment | Valid order, shipment and settlement workflows |
| After-sales | Return, exchange and refund scenarios passing |
| Security | No unresolved known critical or high exploitable findings |
| Performance | Approved targets measured against defined test conditions |
| Accessibility | Storefront AA target evaluated and core keyboard flows verified |
| Recovery | Successful documented backup restoration exercise |
| CI/CD | Build and required tests passing |
| Demo safety | Real payments and live courier dispatch disabled |
| Documentation | Setup, architecture, API and operational documentation available |

The monthly uptime caveat and deterministic mock fallback in source §7.52 remain binding. The 13 criteria are
cumulative; availability monitoring before release and actual observation afterward. Required acceptance of 86 M FRs
unless formally amended; applicable 71 NFR/DR/EIR too. Do not claim a sandbox test if sandbox unavailable, conformance
if not evaluated, or successful backup from configuration alone.

### 12.5 Technical spikes (R, SEC/PMP)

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

All eight remain evidence gates, not executed experiments. SPIKE-001/002/003 are I01 early blockers for their dependent
work. Other spike success conditions must be evidenced before dependent features or release. See PMP §07 for sequencing
and timeboxes; no extra estimate is added here.

<a id="section-13-open-decisions-audit-register"></a>

## 13. Open Decisions & Audit Register

Findings below are documentary observations/proposals, not defects in unimplemented software. Preserve originals and
link to RDR; exact tools and thresholds cannot be promoted without approval/evidence.

| ID (P) | Finding | Planned disposition | Authority/gate |
| --- | --- | --- | --- |
| TP-A01 | Source AC set is selective, not exhaustive | Plan all 171 requirement rows; detailed cases later | RTM / §04 |
| TP-A02 | AC-003 export concatenated | Use SRS reconstructed two-buyer case, label provenance | SRS §9.1 |
| TP-A03 | AC-027/028 conditional | Run only if promotion enabled; mandatory pricing constraints remain | SRS §9 |
| TP-A04 | 14 deferred FRs | Keep disabled in v1.0; verify safe absence, no scope drift | RDR-G23 |
| TP-A05 | Original 9 test categories lack commands | Use ENG-selected tools, pin and prove commands at kickoff | RDR-G02/03 |
| TP-A06 | No executed evidence | NE throughout; actual test/report and artifact IDs later | RTM §08 |
| TP-A07 | Unspecified fixture lifecycle | Real PG isolation, seed, worker lifecycle decision | RDR-G03/04 |
| TP-A08 | Database schema logical only | Validate migration and constraint decisions; no SQLite substitute | RDR-G05 |
| TP-A09 | Concurrency test synchronization unresolved | Independent sessions, barriers, assert persisted postconditions | RDR-G04 |
| TP-A10 | Quote/idempotency exactness open | No invented hash/TTL/version contract; replay/conflict tests | RDR-G10 |
| TP-A11 | Payment unknown/late/excess not generic failure | CR-001 timing, preserve obligation and reservation safeguards | RDR-G11/12 |
| TP-A12 | Sandbox access and capabilities unverified | Mock fallback; no sandbox pass claim | SPIKE-004 |
| TP-A13 | Durable job recovery contract open | Lost ACK, stale lease, dedupe and reconciliation cases | RDR-G12 |
| TP-A14 | COD collection and booking contract gaps | Separate collection/settlement, no dispatch without proof | RDR-G13 |
| TP-A15 | Return and replacement exception actor open | Inspection, eligible allocation, private evidence; deny candidate | RDR-G14 |
| TP-A16 | Money residual decisions open | Verify agreed half-up/largest remainder; block unresolved unit residual | RDR-G15 |
| TP-A17 | 19 candidate permissions unapproved | Negative tests, no grants or role expansion | RDR-G07 |
| TP-A18 | MFA bootstrap/recovery/approval open | Challenge, replay, self approval, no unsafe public admin | RDR-G08 |
| TP-A19 | Guest proof/CSRF/revocation ordering open | Current scope and race tests; do not choose exact mechanism | RDR-G09 |
| TP-A20 | API gaps/DTOs not wire-ready | 20 EP-G, 124 logical operation IDs; no fake OpenAPI | RDR-G19 |
| TP-A21 | Media validation and licenses pending | Private retrieval, validated type/size, provenance | RDR-G17 |
| TP-A22 | Privacy/retention implementation unresolved | Synthetic fixtures, redaction, legal hold/anonymization review | RDR-G18 |
| TP-A23 | Performance environment unspecified | Record hardware, runtime, DB, provider and network profile | RDR-G21 |
| TP-A24 | Workload arrival rate/warm-up undefined | Preserve 100 VU, 15m, 70/20/10; agree execution parameters | RDR-G21 |
| TP-A25 | Latency exclusion/denominator unspecified | Instrument internal checkout and document unexpected error denominator | RDR-G21 |
| TP-A26 | LCP mobile profile undefined | Separate browser measurement; select route/device/network/samples | RDR-G21 |
| TP-A27 | Coverage scope not yet concrete code paths | 80% statement coverage in identified business-logic modules only | NFR-037 / RDR-G03 |
| TP-A28 | Monthly availability unmeasured | Uptime instrumentation before release; observe actual period | NFR-022 / RDR-G22 |
| TP-A29 | Native UI/Figma pending | View/DS scope, actual high-fidelity artifacts before applicable UI | RDR-G20 |
| TP-A30 | Browser versions depend on release | Record latest two stable major versions at release | NFR-033 |
| TP-A31 | Automated axe not full conformance | Manual WCAG/keyboard/AT and report limits | RDR-G21 |
| TP-A32 | Usability participant sample unknown | Agree formative recruitment and metrics; no representative claim | UXD §6.45–46 |
| TP-A33 | Recovery target not measured | Clean restore, external reconciliation, measured RPO/RTO | RDR-G22 |
| TP-A34 | Demo and commercial scopes distinct | Live disabled and synthetic only; separate launch review | RDR-G24 |
| TP-A35 | Quality gates no execution status | Use original QG/DoR/DoD and 13 criteria; evidence before sign-off | ENG/PMP |
| TP-A36 | Early COD milestone not MVP | Scope-limited demo acceptance; v1.0 all applicable gates | PMP §04/09 |
| TP-A37 | Risk ownership solo not independent reviewer | Role responsibilities only; no fake independent approval | RDR / PMP |
| TP-A38 | Artifact duplication risk | Reference RTM/SRS/ENG and executable tests; test-report owns evidence | Maintenance model |

### 13.1 Proposed local decision gates (all open; no new technical choice approved)

| ID P | Decision | Existing gate | When | Closure evidence |
| --- | --- | --- | --- | --- |
| TP-D01 | Test runner/version/commands and CI evidence | RDR-G02/03 | I01 before CI | Pinned toolchain, actual commands, artifact retention and secrets safe |
| TP-D02 | Database lifecycle and concurrency harness | RDR-G03/04/05 | I01-008/009 | Isolation, synchronization, clock and cleanup verified on real PG |
| TP-D03 | Coverage module list/measurement | RDR-G03 | before applicable business slice | Module paths, statements denominator, branch/rule obligations |
| TP-D04 | LCP browser/mobile/network profile | RDR-G21 | before performance acceptance | Selected routes, device/network, cold/warm, repetitions and aggregation |
| TP-D05 | k6 workload and infrastructure | RDR-G21 | before performance acceptance | Exact baseline, operation mix, warm-up, arrival model, error/latency denominator, environment |
| TP-D06 | Security test configuration and authority | RDR-G07/08/09/17/18 | before protected feature | Explicit permission decisions, no candidate grants; safe isolated tests and approved thresholds |
| TP-D07 | Provider and worker fault harness | RDR-G11/12/13 | before payment/fulfillment | Mock fixtures, allowed sandbox evidence, durable recovery proof |
| TP-D08 | Financial residual and return oracles | RDR-G14/15 | before affected calculation | Approved residual/eligibility rules and boundary cases |
| TP-D09 | OpenAPI and client contract validation | RDR-G19 | before consumer integration | Executable schemas verified, exact operation/DTO/status and gaps resolved |
| TP-D10 | UI/accessibility/browser matrix | RDR-G20/21 | before affected UI / release | Actual versions, AT, widths and manual/automated checks |
| TP-D11 | Usability study protocol | RDR-G20/21 | before participant study | Task script, sample/consent, evidence and target denominator |
| TP-D12 | Restore and release evidence protocol | RDR-G22/24 | before public release | Backup access, measurement clock, safe drill, external reconciliation and smoke |
| TP-D13 | Live case IDs, defect triage and tracking | RDR-G03 | during feature development | Actual test specifications, CI/issue links, no duplicate status tracking |

TP-D references supplement, not replace, RDR’s 24 residual gates. All unresolved decisions and 19 candidate permissions
retain their existing status; no test may seed or exercise an unapproved grant as allowed. Test inability caused by an
unresolved requirement/contract is Blocked, not N/A. Record closure evidence in RDR and link rather than maintaining
parallel decision states here.

<a id="section-14-approval-maintenance"></a>

## 14. Approval & Maintenance

The Project Owner reviews this document for coverage, provenance, consistency with the effective SRS and approved
blueprint, and unresolved decision preservation. The approved test plan completes the 21 foundational documentation
groups; it does not prove repository bootstrap, kickoff readiness or commercial release readiness. Confirm actual
environment, resources, designs and applicable technical gates before affected work.

On requirement change, amend the SRS and relevant authoritative source, update RTM and affected case metadata, review
the suite strategy/gate only if impacted, and rerun relevant evidence. Maintain actual tests and case IDs as development
proceeds; use the future test report and CI artifacts for results. Do not maintain duplicate live status in this static
Test Plan. Final release approval requires recorded applicable gate evidence and explicit owner disposition. All metrics
in this version are planned targets or documentary counts, not observed system performance.

<a id="section-appendix-a-source-traceability-documentary-validation"></a>

## Appendix A — Source Traceability & Documentary Validation

Physical lines refer to the actual original `SHAAJ.md` file; approved documents provide English effective wording and
corrections. Do not treat original excerpt as superseding the later CRs.

| Source section | Physical lines | Source evidence |
| --- | --- | --- |
| §3.24–3.31 | 2940–3096 | 50 NFRs; performance dataset/thresholds, security, reliability, accessibility, localization, testability, recovery, privacy |
| §3.35–3.36 | 3179–3248 | 6 EIR, 15 DR; effective SRS owns later amendments |
| §3.37–3.38 | 3266–3356 | Given/When/Then; 34 ACs; AC-003 truncated in export, reconciled in SRS; AC-027/028 conditional |
| §4.56 | 5507–5532 | 18 SA-TC original scenarios |
| §5.44 | 7621–7631 | 5 environment categories |
| §5.48–5.50 | 7755–7815 | recovery targets, 9 test categories, 14 design verification scenarios |
| §5.54 technical spikes | 8112–8128 | 8 spikes (see exact SPIKE rows below) |
| §6.39 | 10002–10006 | 9 responsive test widths |
| §6.45–6.46 | 10145–10188 | 14 usability tasks, 8 success targets, measurement and sample caveat |
| §7.36–7.40 | 11870–11968 | DoR/DoD, 8 QG, 4 severities, 10 milestone responsibility categories |
| §7.51–7.52 | 12324–12372 | release pipeline, 13 acceptance criteria, availability/sandbox caveats |

### A.1 Approved dependency inventory

| Document | Repository path |
| --- | --- |
| SHAAJ — Business Requirements Document | [01-product/business-requirements.md](../01-product/business-requirements.md) |
| SHAAJ — Business Rules & Policies | [01-product/business-rules.md](../01-product/business-rules.md) |
| SHAAJ — Project Charter | [01-product/project-charter.md](../01-product/project-charter.md) |
| SHAAJ — Software Requirements Specification | [02-requirements/srs.md](../02-requirements/srs.md) |
| SHAAJ — Requirements Traceability Matrix (RTM) | [02-requirements/traceability-matrix.md](../02-requirements/traceability-matrix.md) |
| SHAAJ — Authorization & Permission Matrix | [03-system-analysis/authorization.md](../03-system-analysis/authorization.md) |
| SHAAJ — System Analysis Specification | [03-system-analysis/system-analysis.md](../03-system-analysis/system-analysis.md) |
| SHAAJ — Use Case Specifications | [03-system-analysis/use-cases.md](../03-system-analysis/use-cases.md) |
| SHAAJ — System Workflows & State Machines | [03-system-analysis/workflows.md](../03-system-analysis/workflows.md) |
| SHAAJ — Architecture Decision Records | [04-architecture/adr/README.md](../04-architecture/adr/README.md) |
| SHAAJ — API Design Specification | [04-architecture/api-design.md](../04-architecture/api-design.md) |
| SHAAJ — Database Design Specification | [04-architecture/database-design.md](../04-architecture/database-design.md) |
| SHAAJ — Engineering Standards | [04-architecture/engineering-standards.md](../04-architecture/engineering-standards.md) |
| SHAAJ — Security Design Specification | [04-architecture/security-design.md](../04-architecture/security-design.md) |
| SHAAJ — Software Design Document | [04-architecture/software-design.md](../04-architecture/software-design.md) |
| SHAAJ — Design System | [05-design/design-system.md](../05-design/design-system.md) |
| SHAAJ — UI/UX Specification | [05-design/ui-ux-specification.md](../05-design/ui-ux-specification.md) |
| SHAAJ — Development Plan | [06-planning/development-plan.md](../06-planning/development-plan.md) |
| SHAAJ — Product Backlog | [06-planning/product-backlog.md](../06-planning/product-backlog.md) |
| SHAAJ — Risk and Decision Register | [06-planning/risk-and-decisions.md](../06-planning/risk-and-decisions.md) |

### A.2 Validation inventory

| Register | Documentary count | Evidence |
| --- | --- | --- |
| FR / NFR / DR / EIR | 100 / 50 / 15 / 6 | 171 unique exact SRS/RTM matched |
| FR priorities | 86 M / 11 S / 3 C | Original effective priority retained |
| AC / SA-TC / UX-TC | 34 / 18 / 14 | Source IDs matched approved SRS/UXD |
| Critical design verification | 14 | Original §5.50 |
| Test categories / environments | 9 / 5 | Original §5.49 / §5.44 |
| Performance parameters / target clauses | 7 / 5 | Original §3.24 / SRS §5.1 |
| QG / defect severity / milestone responsibilities | 8 / 4 / 10 | Original §7.38–40 |
| Release criteria / spikes | 13 / 8 | Original §7.52 / SEC/PMP |
| Responsive widths / usability targets | 9 / 8 | Original §6.39 / §6.46 |
| SEC controls | 18 | Approved SEC headings; negative testing plan |
| CRs | 8 | Amendment-specific verification plan |
| API operations / gaps / logical tables / views | 124 / 20 / 70 / 56 | Approved doc reference scope; reference inventory; not individually executed |
| RDR residual decisions / candidate permissions | 24 / 19 | Open / denied; references only |
| Local planned suites / audit findings / decisions | 18 / 38 / 13 | Planning identifiers (not case IDs) |
| Execution evidence | 0/171 | NE, no code/test execution |

**Validation scope:** structural and documentary reconciliation only; no test commands, builds, provider calls,
accessibility evaluation, security scans, actual recovery drill or performance run. Source-specific references are
provided for owner review.

**Additional checks:** all 171 matrix rows were compared with exact effective SRS clauses and RTM source-scenario,
verification-focus and backlog/gate associations; full clauses and backlog links remain in their authoritative
documents. 124 operation headings were counted in API Design and grouped by actual section; 18 security control evidence
rows and 10 AUTH rules were extracted from approved documents. All 15 principal sections are present. No test execution
or quality claim follows from these checks.
