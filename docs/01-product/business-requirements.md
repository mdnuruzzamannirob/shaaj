# SHAAJ — Business Requirements Document

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-BRD-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Solo Developer |
| Phase | 02 — Business Analysis |
| Prepared | 12 December 2026 |
| Planning basis | Approved Phase 02 business analysis and later approved refinements |

## Document Control

### Revision history

| Version | Date | Description | Status |
| --- | --- | --- | --- |
| 1.0 | 12 December 2026 | Initial issue | Approved |

### Review and approval

Version 1.0 is the approved first issue of this document.

| Version | Approver | Decision | Approval date |
| --- | --- | --- | --- |
| 1.0 | Project Owner | Approved | 12 December 2026 |

Approval establishes the documented scope and decisions. Implementation and release acceptance require the evidence
specified for their applicable milestones.

## Executive Summary

SHAAJ models a fictional, inventory-led apparel retailer selling to consumers in Bangladesh through its own website.
Its business needs are accurate product and variant information, convenient purchasing, coordinated fulfillment,
reliable inventory and financial records, and accountable after-sales service.

The business requirements comprise 15 Must, three Should, two Could and two Future needs. Software release priorities
are defined in the SRS. Business personas, price ranges and performance aspirations are simulated planning inputs. The
portfolio demonstrates engineering outcomes through synthetic records and mock or sandbox integrations.

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose, audience and scope](#11-purpose-audience-and-scope)
  - [1.2 Evidence and assumption conventions](#12-evidence-and-assumption-conventions)
- [2. Business Context](#2-business-context)
  - [2.1 Retail identity and business model](#21-retail-identity-and-business-model)
  - [2.2 Market context and evidence limitations](#22-market-context-and-evidence-limitations)
  - [2.3 Brand and value proposition](#23-brand-and-value-proposition)
  - [2.4 Assortment, catalog and pricing direction](#24-assortment-catalog-and-pricing-direction)
  - [2.5 Revenue, costs and order economics](#25-revenue-costs-and-order-economics)
- [3. Business Problems and Opportunities](#3-business-problems-and-opportunities)
  - [3.1 Operational problems](#31-operational-problems)
  - [3.2 Desired business improvements](#32-desired-business-improvements)
  - [3.3 Strategic assessment](#33-strategic-assessment)
- [4. Customers and Stakeholders](#4-customers-and-stakeholders)
  - [4.1 Target segments and priorities](#41-target-segments-and-priorities)
  - [4.2 Customer personas](#42-customer-personas)
  - [4.3 Customer needs and business responses](#43-customer-needs-and-business-responses)
  - [4.4 Operational responsibilities](#44-operational-responsibilities)
- [5. Business Operations](#5-business-operations)
  - [5.1 Customer journey](#51-customer-journey)
  - [5.2 Business process register](#52-business-process-register)
  - [5.3 Catalog and inventory operations](#53-catalog-and-inventory-operations)
  - [5.4 Ordering, payment and fulfillment](#54-ordering-payment-and-fulfillment)
  - [5.5 After-sales and financial accountability](#55-after-sales-and-financial-accountability)
  - [5.6 Marketing and reporting operations](#56-marketing-and-reporting-operations)
- [6. Objectives and Requirements](#6-objectives-and-requirements)
  - [6.1 Business objectives](#61-business-objectives)
  - [6.2 Business requirements register](#62-business-requirements-register)
  - [6.3 Priorities and release interpretation](#63-priorities-and-release-interpretation)
  - [6.4 Objective-to-requirement mapping](#64-objective-to-requirement-mapping)
  - [6.5 Verification handoff](#65-verification-handoff)
- [7. Business Measures](#7-business-measures)
  - [7.1 Metric definitions and formulas](#71-metric-definitions-and-formulas)
  - [7.2 Recognition principles](#72-recognition-principles)
  - [7.3 Measurement prerequisites](#73-measurement-prerequisites)
  - [7.4 Illustrative targets](#74-illustrative-targets)
- [8. Constraints and Open Questions](#8-constraints-and-open-questions)
  - [8.1 Assumptions and constraints](#81-assumptions-and-constraints)
  - [8.2 Validation needs and decision ownership](#82-validation-needs-and-decision-ownership)
  - [8.3 Change and information ownership](#83-change-and-information-ownership)
- [References](#references)
- [Appendices](#appendices)
  - [Appendix A — Business glossary](#appendix-a--business-glossary)
  - [Appendix B — Research Directions and Benchmark References](#appendix-b--research-directions-and-benchmark-references)

## 1. Introduction

### 1.1 Purpose, audience and scope

This document explains the business needs behind SHAAJ's software requirements. The owner, acting as analyst, designer
and engineer, uses it to connect customer problems, retail processes and acceptance outcomes. Portfolio reviewers can
use it to understand why the product capabilities were selected.

The BRD owns business context, personas, BREQ and BPR registers, KPI definitions and objective mappings. Business
Rules owns policies, the SRS owns software obligations, and Authorization owns action grants.

### 1.2 Evidence and assumption conventions

| Classification | Meaning |
| --- | --- |
| Agreed business decision | Choice approved for the simulated retailer |
| Business assumption | Hypothesis requiring evidence before commercial reliance |
| Illustrative | Fictional persona, price, financial example or aspirational target |
| Derived rationale | Explanation connecting an agreed need to its intended outcome |
| Pending decision | Detail requiring an explicit decision or validation |

The project uses a fictional business brief. Primary interviews, audited operating data and measured customer demand
are outside the evidence currently available.

## 2. Business Context

### 2.1 Retail identity and business model

| Attribute | Proposed decision |
| ------------------------- | ------------------------------ |
| Brand name | SHAAJ |
| বাংলা নাম | সাজ |
| Industry | Fashion & Apparel |
| Business type | Retail |
| Business model | B2C |
| Brand structure | Single-brand |
| Market | Domestic — Bangladesh |
| Sales channel | Online-first |
| Price segment | Affordable to mid-range |
| Inventory model | Inventory-led retail |
| Revenue source | Direct product sales |
| Operating currency | BDT |
| Initial fulfillment model | Centralized inventory location |

SHAAJ is an inventory-led, direct-to-consumer, single-brand B2C retailer. Its own website is the primary sales
channel, with social and search channels supporting discovery. Initial fulfillment uses one centralized warehouse and
courier partners. Manufacturing and third-party seller functionality are excluded.

| Business characteristic | Decision |
| ----------------------- | -------------------------------------- |
| Product ownership | SHAAJ owns its sellable inventory |
| Product sourcing | Manufacturers and suppliers |
| Sales channel | Owned e-commerce website |
| Customers | Individual consumers |
| Pricing authority | SHAAJ |
| Fulfillment | Central warehouse and courier partners |
| Payment collection | COD and digital payments |
| Customer relationship | Direct |
| Third-party sellers | Not allowed |
| Manufacturing | Outside platform scope |

| Building block | Business model |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| Key partners | Apparel suppliers, manufacturers, courier partners, payment providers |
| Key activities | Product sourcing, inventory management, digital marketing, order fulfillment |
| Key resources | Fashion inventory, e-commerce platform, brand identity, operational staff |
| Value propositions | Accessible fashion, transparent pricing, convenient shopping, reliable customer service |
| Customer relationships | Self-service shopping, customer support, order notifications, after-sales service |
| Channels | E-commerce website, Facebook, Instagram, search engines |
| Customer segments | Students, young professionals, fashion-conscious adults, festival shoppers, domestic online consumers |
| Cost structure | Product procurement, warehousing, delivery and packaging, payment processing, marketing and technology |
| Revenue streams | Direct apparel sales, seasonal collections, product bundles, applicable delivery charges |

Product bundles and campaigns describe business opportunities, not new mandatory software features. The SRS and
release plan govern actual functionality.

### 2.2 Market context and evidence limitations

The proposed positioning combines affordable to mid-range apparel, mobile-first discovery, clear fit information and
transparent order costs. These choices form the simulated retail brief. Qualitative research directions and benchmark
references are listed in Appendix B.

Primary customer interviews, market-share measurement and a commercial positioning study remain outstanding. The
fictional personas guide scenario design; feedback and usability evidence can refine them without creating new release
commitments. Business assumptions are reviewed when they materially affect scope or operating policy.

### 2.3 Brand and value proposition

| Attribute | Proposed brand identity |
| ----------------- | ------------------------------------- |
| Brand name | SHAAJ — সাজ |
| Brand category | Fashion & Lifestyle |
| Brand personality | Modern, elegant, confident |
| Brand tone | Warm, minimal, approachable |
| Brand values | Quality, authenticity, accessibility |
| Fashion direction | Contemporary and ethnic fusion |
| Price positioning | Affordable to mid-range |
| Primary audience | Young adults and professionals |
| Brand philosophy | Everyday style with cultural identity |

**Tagline:** Style, Rooted in You. **Bangla expression:** নিজস্বতায় সাজ, প্রতিদিন।

The Phase 02 creative direction was carried into the approved Phase 06 brand specification: affordable to mid-range
contemporary Bangladeshi fashion, modern/elegant/confident personality, refined but approachable experience and a
minimal, editorial, warm-neutral visual direction. The positioning remains a hypothesis, not a measured competitor
pricing map. The design system and final assets are owned by the UI/UX deliverables, not this BRD.

SHAAJ delivers accessible, contemporary Bangladeshi fashion through a trustworthy and convenient digital shopping
experience, combining transparent product information, flexible payments and dependable customer service.

| Customer pain point | Proposed business response |
| ------------------------------------ | ---------------------------------------------- |
| Cannot determine correct size | Detailed measurements and size guide |
| Uncertainty about product quality | Fabric details and accurate product photos |
| Hidden delivery costs | Transparent order summary |
| Complicated checkout | Guest checkout and simplified workflow |
| Lack of preferred payment method | COD and supported digital payments |
| Uncertain order status | Order tracking and notifications |
| Difficult size exchange | Structured exchange request process |
| Difficulty finding relevant products | Search, category and attribute-based filtering |

### 2.4 Assortment, catalog and pricing direction

The initial assortment focuses on men's and women's apparel. Accessories are proposed post-MVP; kids, footwear and
cosmetics are later expansion opportunities.

```text
Men
├── Panjabi
├── Shirts
├── T-shirts
├── Polo shirts
├── Trousers
└── Winter wear
Women
├── Saree
├── Kurti
├── Salwar Kameez
├── Tops
├── Pants
└── Winter wear
Accessories (post-MVP)
```

| Concept | Business meaning | Example |
| ---------- | ------------------------------------------------------------------- | -------------- |
| Category | Relatively stable classification by product type | Panjabi |
| Collection | Curated merchandising group, potentially seasonal or campaign-based | Eid Collection |

A product may belong to multiple collections. Proposed collections are Eid Collection, Pohela Boishakh, Summer
Essentials, Winter Collection, Everyday Basics, Office Essentials and New Arrivals. The same Panjabi may appear under
its category and in Eid Collection and New Arrivals. Core catalog organization is distinct from enhanced
promotional campaign management.

A product is a fashion design or offering. A variant is a sellable size/color combination (where applicable), with its
own SKU, stock and, if required, selling price. Stock is managed at SKU level, not simply at product level. Three
colors and five sizes can yield up to fifteen combinations; not every combination must be offered. Publication and
sellability rules are governed by Business Rules.

**Illustrative example:** Classic Cotton Panjabi; product code `SH-M-PNJ-001`; example selling price BDT 1,890.
Sample sizes M, L and XL below illustrate availability; the original example also displayed S and XXL. These are
synthetic examples, not production data.

| Color | Size | SKU suffix | Stock |
| --------- | ---- | ---------- | ----- |
| Off-white | M | OW-M | 12 |
| Off-white | L | OW-L | 8 |
| Black | M | BK-M | 5 |
| Black | L | BK-L | 0 |
| Olive | XL | OL-XL | 7 |

A Black–L variant with zero stock does not imply the entire product is out of stock. The product's availability
depends on its sellable variants. Inventory behavior is summarized in Section 5 and specified
normatively in Business Rules and the SRS.

The following proposed ranges illustrate affordable to mid-range positioning in BDT. They are not competitor survey
averages, mandatory price floors/ceilings or database validation constraints.

| Product | Proposed price range |
| ------------- | -------------------- |
| Men's T-shirt | ৳590–990 |
| Polo shirt | ৳890–1,490 |
| Casual shirt | ৳1,190–1,990 |
| Panjabi | ৳1,490–3,490 |
| Trousers | ৳1,290–2,490 |
| Women's Tops | ৳790–1,490 |
| Kurti | ৳990–2,290 |
| Salwar Kameez | ৳1,790–3,990 |
| Saree | ৳1,490–4,990 |
| Winter wear | ৳1,490–3,490 |

### 2.5 Revenue, costs and order economics

Direct product sales are the primary revenue source. Seasonal collections and bundles are business merchandising
possibilities; applicable delivery charges contribute to customer payments. Subscription, seller commission and
advertisement revenue are excluded from the initial business model. The principal cost categories are merchandise
procurement, warehousing, packaging, courier costs, payment processing, marketing and technology.

At business level, customer payment comprises applicable merchandise selling value after discounts plus charged
delivery. Merchandise gross profit is net merchandise sales less applicable merchandise cost. Contribution profit
accounts for variable costs such as delivery, packaging, payment fees and marketing attributable to an order. It is
not net business profit; fixed operating costs, taxes, return losses and other overhead are excluded from this
example. Detailed financial allocation, rounding, refund and reporting rules are owned by the rules and
software requirements documents.

The following fictional order-economics example illustrates variable costs and contribution:

| Illustrative item | BDT unless noted |
| ----------------------------- | ---------------: |
| Implied net merchandise sales (product cost + product gross profit) | 1,790 |
| Unallocated difference between customer payment and net merchandise sales | 80 |
| Customer pays | 1,870 |
| Product gross profit | 840 |
| Product cost | 950 |
| Fulfillment cost | 130 |
| Payment fee | 37.4 |
| Marketing cost | 120 |
| Contribution profit per order | 632.6 |
| Contribution margin | 33.8% |

Product cost of 950 plus product gross profit of 840 implies net merchandise sales of 1,790. The customer payment of
1,870 exceeds that amount by 80. This example does not allocate the difference to delivery or another charge; it does
not define a checkout tariff. Actual checkout uses the configured delivery policy, including its default
Dhaka/outside-Dhaka rates of 70/130.

Contribution profit equals 1,870 − 950 − 130 − 37.4 − 120 = 632.6. The 33.8% contribution margin uses total customer
payment as its denominator and is rounded. Actual order calculations follow Business Rules and SRS. This illustration
does not establish a verified margin or a complete commercial cost model.

## 3. Business Problems and Opportunities

### 3.1 Operational problems

The modeled business needs a consistent source of product information, availability and order progress. Fragmented
handling can create inaccurate stock promises, unclear delivery costs, duplicate financial actions and uncertain
responsibility for customer complaints. These are domain problems selected for the simulated project; primary client
interviews and operational records have yet to establish their incidence in an actual SHAAJ business.

### 3.2 Desired business improvements

SHAAJ's proposed differentiation combines a clean mobile-first shopping experience, accurate
size/fabric/color/measurement information, transparent pricing and delivery costs, realistic availability, convenient
checkout and tracking, policy-based exchange management and contemporary fashion with Bangladeshi cultural identity.
This does not assert that competitors lack these capabilities. Customer trust and dependable fulfillment are central
to the proposed value proposition.

The business model offers a 24/7 digital storefront, wider domestic reach, more centralized operations, direct brand
experience and a foundation for data-informed decisions. A single warehouse, controlled assortment, one developer,
mock/sandbox dependencies and absence of real operational data constrain execution. These are business-model
hypotheses; the Charter governs project constraints and the Risk & Decision Register governs tracked risks.

### 3.3 Strategic assessment

The modeled retailer controls assortment, pricing and its digital sales channel. Constraints include an unestablished
brand, limited resources and reliance on payment and courier services. Seasonal merchandising and domestic reach are
opportunities to evaluate. COD refusal, returns and trust concerns inform the
operating rules and active risk register.

These are planning judgments for the fictional business. The business-case review uses validated evidence if the
project is later considered for commercial use.

## 4. Customers and Stakeholders

### 4.1 Target segments and priorities

| Segmentation | Proposed target |
| ------------------- | --------------------------------------- |
| Primary age group | 18–35 years |
| Secondary age group | 36–50 years |
| Gender | Men and women |
| Occupation | Students, professionals, entrepreneurs |
| Income segment | Budget-conscious and middle-income |
| Primary geography | Dhaka and major urban areas |
| Secondary geography | Other serviceable regions of Bangladesh |
| Shopping behavior | Convenience-oriented, fashion-conscious |
| Device preference | Mobile-first |
| Purchase occasions | Everyday, office, casual, festivals |

| Segment | Priority |
| ------------------------------ | --------------------- |
| Young professionals | Primary |
| University students | Primary |
| Fashion-conscious young adults | Primary |
| Festival shoppers | Secondary |
| Family shoppers | Secondary |
| Premium luxury shoppers | Not a focus initially |

### 4.2 Customer personas

All personas are fictional, research-informed hypotheses. Their budgets, preferences and expectations are not measured
SHAAJ customer demographics or commitments to particular release features.

#### Persona 01 — Nusrat — 22, university student, Dhaka

| Attribute | Details |
| ------------------- | ------------------------------------ |
| Budget per purchase | ৳800–1,800 |
| Device | Smartphone |
| Preferred payment | COD / bKash |
| Motivation | Trendy and affordable outfits |
| Pain points | High delivery fees, inaccurate sizes |
| Expectations | Discounts, filters, easy exchange |

#### Persona 02 — Tanvir — 29, software professional, Dhaka

| Attribute | Details |
| ------------------- | ----------------------------------------- |
| Budget per purchase | ৳1,500–4,000 |
| Device | Mobile and desktop |
| Preferred payment | Card / Mobile banking |
| Motivation | Quality and convenience |
| Pain points | Slow checkout, uncertain delivery |
| Expectations | Fast purchase, tracking, accurate details |

#### Persona 03 — Farzana — 35, family shopper, Chattogram

| Attribute | Details |
| ------------------- | -------------------------------------------- |
| Budget per purchase | ৳2,000–5,000 |
| Device | Smartphone |
| Preferred payment | COD |
| Motivation | Reliable fashion shopping from home |
| Pain points | Delivery reliability, difficult returns |
| Expectations | Trustworthy service, support, clear policies |

#### Persona 04 — Rafi — 25, young professional, Rajshahi

| Attribute | Details |
| ------------------- | ----------------------------------- |
| Budget per purchase | ৳1,000–3,000 |
| Device | Smartphone |
| Preferred payment | Mobile banking |
| Motivation | Festival and occasion-based fashion |
| Pain points | Limited local collections |
| Expectations | New arrivals, nationwide delivery |

### 4.3 Customer needs and business responses

Product information and fit guidance support purchase confidence; transparent checkout and delivery costs support
price-sensitive buyers; guest checkout reduces friction; tracking, clear policies and after-sales workflows support
trust beyond Dhaka. Seasonal collections support occasion-based discovery. Discount, wishlist and dynamic campaign
expectations do not override approved enhancement priorities. The UI/UX specification should reference these personas
rather than maintain a separate competing persona register.

### 4.4 Operational responsibilities

The operating roles are simulated organizational responsibilities. One staff member may hold multiple roles subject to
approved authorization controls. Roles here do not confer resource access; the Authorization Specification
establishes the permission matrix.

| Business role | Responsibilities |
| -------------------- | --------------------------------------------- |
| Business Owner | Business strategy and authorization |
| Store Manager | Overall e-commerce operations |
| Catalog Manager | Products, categories, collections |
| Inventory Manager | Stock receiving and adjustment |
| Order Operator | Order confirmation and fulfillment |
| Marketing Manager | Campaigns, coupons and content |
| Customer Support | Complaints, returns and exchanges |
| Finance Operator | Payment, refund and settlement reconciliation |
| System Administrator | Users, permissions and system configuration |

```mermaid
flowchart TD
    SUP[Manufacturers and suppliers] -->|Merchandise sourcing| WH[Single SHAAJ warehouse]
    WH -->|SKU availability and fulfillment| OPS[SHAAJ commerce operations]
    OPS -->|Product information and shopping service| C[Customers]
    C -->|Purchase and service requests| OPS
    OPS <-->|Payment and reconciliation| PAY[Payment provider]
    OPS <-->|Delivery and settlement records| CR[Courier partner]
    WH -->|Packed goods| CR
    CR -->|Delivery| C
    C -->|Eligible returned merchandise via courier| WH
```

This diagram depicts business relationships, not deployed services, API calls or physical routing. Supplier sourcing
and manufacturing are outside platform automation. The payment provider and courier are external business partners;
actual portfolio integrations are mock or sandbox (or manual courier operations). No real dispatch or charge
is permitted in the public demo.

## 5. Business Operations

### 5.1 Customer journey

| Stage | Touchpoints | Customer perspective / business purpose |
| ------------- | ------------------------------------------- | --------------------------------------- |
| Awareness | Facebook, Instagram, Google, word of mouth | Discover SHAAJ |
| Discovery | Homepage, categories, collections, search | Find suitable clothing |
| Consideration | Product details, images, size guide | Assess product suitability |
| Purchase | Cart, checkout, payment selection | Purchase conveniently with clear totals |
| Fulfillment | Confirmation, shipment, tracking | Know when the order will arrive |
| Post-purchase | Delivery, support, return or exchange | Resolve fit or quality issues |
| Retention | New collections, repeat purchase, campaigns | Consider shopping again |

```mermaid
flowchart LR
    A[Awareness] --> B[Discovery] --> C[Consideration] --> D[Purchase] --> E[Fulfillment] --> F[Post-purchase] --> G[Retention]
```

Some touchpoints are outside the platform (e.g., external social marketing). Retention activities beyond the mandatory
shopping/service experience are governed by enhancement or future scope. Detailed screen flows and interactions
belong to the UI/UX specification.

### 5.2 Business process register

The original process IDs and names below are preserved. Participants and expected outcomes are derived business-level
responsibilities, not permission grants or new requirements. Release relevance follows the
approved SRS and planning baseline.

| Process ID | Business process | Participating roles | Expected outcome | Release relevance |
| ---------- | ----------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------- |
| BPR-001 | Product onboarding | Catalog Manager; suppliers (external) | Product information and sellable assortment prepared | MVP; sourcing outside platform |
| BPR-002 | Product publishing | Catalog Manager | Eligible catalog offerings become publicly discoverable | MVP |
| BPR-003 | Inventory receiving | Inventory Manager | Received stock is recorded at SKU level | MVP |
| BPR-004 | Product discovery | Customer | Relevant product information found | MVP |
| BPR-005 | Customer checkout | Customer | Valid purchase intent and transparent costs established | MVP |
| BPR-006 | Order placement | Customer; commerce operations | Recorded order and allocated stock | MVP |
| BPR-007 | Payment processing | Customer; Finance Operator; payment provider | Verified payment or COD obligation recorded | MVP |
| BPR-008 | Order confirmation | Order Operator | Eligible order approved for fulfillment | MVP |
| BPR-009 | Order fulfillment | Order Operator; Inventory Manager; courier | Correct goods picked, packed and handed over | MVP |
| BPR-010 | Delivery and settlement | Courier; Order Operator; Finance Operator | Delivery outcome and collection/settlement reconciled | MVP |
| BPR-011 | Order cancellation | Customer; Order Operator; Store Manager | Eligible order cancelled and obligations resolved | MVP |
| BPR-012 | Return and refund | Customer; Customer Support; Finance Operator; Inventory Manager | Eligible return inspected and refund resolved | MVP |
| BPR-013 | Product exchange | Customer; Customer Support; Inventory Manager | Eligible replacement allocated and fulfilled | MVP |
| BPR-014 | Campaign management | Marketing Manager | Eligible campaign and promotional benefits | Enhancement |
| BPR-015 | Financial and operational reporting | Finance Operator; Store Manager | Reliable records and business visibility | MVP records; enhanced reports later |

### 5.3 Catalog and inventory operations

Catalog staff prepare product descriptions, images, fit information and sellable variants. Inventory staff record
received and adjusted SKU quantities. Eligible products are published for discovery, with current variant
availability communicated to customers.

The business outcome is a consistent catalog and accountable SKU stock. The
[inventory policy](business-rules.md#25-balance-allocation-and-physical-disposition) defines reservation,
handover and inspection effects. Detailed state transitions belong to Workflows.

### 5.4 Ordering, payment and fulfillment

Customers review serviceability, contact details and an itemized total before placing an order. Operations must retain
the purchase facts and allocated stock, confirm the eligible payment or COD branch, and coordinate picking, packing
and physical courier handover. Customers can inspect recorded order progress.

Unknown payment outcomes require financial reconciliation. Failed delivery requires an accountable resolution such as
verified reattempt or return-to-origin. Cancellation eligibility follows
[Business Rules](business-rules.md#5-fulfillment-and-cancellation) . These processes support
BPR-005–011 and retain the separation of order, shipment, collection and settlement records.

### 5.5 After-sales and financial accountability

Customers submit policy-eligible return or exchange requests. Staff record the review, receipt, inspection and chosen
resolution. Replacement availability and refund obligations must be traceable to the original purchase. A request may
remain unresolved while inspection, stock or financial recovery is pending.

The business needs accurate payment, collection, refund and settlement records, with preserved historical facts
(BREQ-009 and BREQ-014). After-sales records connect support, inventory and finance responsibilities. Eligibility,
quantity limits, costs and refund arithmetic are defined in
[Business Rules](business-rules.md#6-returns-exchanges-and-refunds) . Business reports can build on the
records when their enhancement scope is enabled.

### 5.6 Marketing and reporting operations

Campaign management (BPR-014) supports eligible seasonal or promotional merchandising and discounts. It is an
enhancement, not an MVP prerequisite. Financial and operational reporting (BPR-015) depends on reliable order,
inventory, payment, collection, refund and settlement records. Mandatory transaction history and auditability remain
in scope even when enhanced sales/profit dashboards and CSV export are deferred. Section 7
describes the business KPI inventory.

## 6. Objectives and Requirements

### 6.1 Business objectives

| ID | Objective |
| --- | --- |
| BO-001 | Establish an independent digital sales channel |
| BO-002 | Reach customers across Bangladesh |
| BO-003 | Deliver a seamless online shopping experience |
| BO-004 | Centralize e-commerce business operations |
| BO-005 | Improve inventory and order management efficiency |
| BO-006 | Support marketing and promotional activities |
| BO-007 | Enable data-driven business decisions |
| BO-008 | Support future business expansion |

### 6.2 Business requirements register

The register preserves the accepted business need and priority. Expected outcomes guide review of the related software
requirements. Quantitative business targets are defined separately in Section 7.

| Requirement | Priority |
| --- | --- |
| [BREQ-001](#breq-001) | Must |
| [BREQ-002](#breq-002) | Must |
| [BREQ-003](#breq-003) | Must |
| [BREQ-004](#breq-004) | Must |
| [BREQ-005](#breq-005) | Must |
| [BREQ-006](#breq-006) | Must |
| [BREQ-007](#breq-007) | Must |
| [BREQ-008](#breq-008) | Must |
| [BREQ-009](#breq-009) | Must |
| [BREQ-010](#breq-010) | Must |
| [BREQ-011](#breq-011) | Must |
| [BREQ-012](#breq-012) | Must |
| [BREQ-013](#breq-013) | Must |
| [BREQ-014](#breq-014) | Must |
| [BREQ-015](#breq-015) | Must |
| [BREQ-016](#breq-016) | Should |
| [BREQ-017](#breq-017) | Should |
| [BREQ-018](#breq-018) | Should |
| [BREQ-019](#breq-019) | Could |
| [BREQ-020](#breq-020) | Could |
| [BREQ-021](#breq-021) | Future |
| [BREQ-022](#breq-022) | Future |

#### BREQ-001

**Business need** — Establish an independent online sales channel.

| Field | Definition |
| --- | --- |
| Rationale | Independent brand presence and direct relationships |
| Priority | Must |
| Expected outcome | Owned digital storefront supports direct sales |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-002

**Business need** — Present accurate fashion product information.

| Field | Definition |
| --- | --- |
| Rationale | Reduce uncertainty about fit and quality |
| Priority | Must |
| Expected outcome | Customers can assess accurate apparel information |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-003

**Business need** — Enable convenient product discovery.

| Field | Definition |
| --- | --- |
| Rationale | Help shoppers find relevant merchandise |
| Priority | Must |
| Expected outcome | Relevant items can be discovered conveniently |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-004

**Business need** — Enable customers to purchase products online.

| Field | Definition |
| --- | --- |
| Rationale | Enable digital sales to customers |
| Priority | Must |
| Expected outcome | Customers can place purchase requests |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-005

**Business need** — Support locally relevant payment methods.

| Field | Definition |
| --- | --- |
| Rationale | Accommodate domestic payment preferences |
| Priority | Must |
| Expected outcome | COD and eligible simulated digital payment workflows supported |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-006

**Business need** — Maintain accurate variant-level inventory.

| Field | Definition |
| --- | --- |
| Rationale | Avoid overselling and improve stock visibility |
| Priority | Must |
| Expected outcome | Accurate SKU balances and allocations |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-007

**Business need** — Centralize customer order processing.

| Field | Definition |
| --- | --- |
| Rationale | Reduce fragmented order processing |
| Priority | Must |
| Expected outcome | Orders can be managed through centralized operations |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-008

**Business need** — Support nationwide delivery operations.

| Field | Definition |
| --- | --- |
| Rationale | Reach serviceable regions beyond Dhaka |
| Priority | Must |
| Expected outcome | Domestic delivery workflows and transparent service coverage |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-009

**Business need** — Maintain accurate payment and refund records.

| Field | Definition |
| --- | --- |
| Rationale | Preserve financial accountability |
| Priority | Must |
| Expected outcome | Payments, refunds and settlements are traceable |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-010

**Business need** — Support customer order tracking.

| Field | Definition |
| --- | --- |
| Rationale | Reduce uncertainty after purchase |
| Priority | Must |
| Expected outcome | Customers can obtain order progress |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-011

**Business need** — Support product returns and exchanges.

| Field | Definition |
| --- | --- |
| Rationale | Address fit and quality issues |
| Priority | Must |
| Expected outcome | Eligible returns and exchanges can be resolved |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-012

**Business need** — Enable authorized staff to manage operations.

| Field | Definition |
| --- | --- |
| Rationale | Support specialized operational responsibilities |
| Priority | Must |
| Expected outcome | Staff can perform permitted tasks |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-013

**Business need** — Protect customer and business information.

| Field | Definition |
| --- | --- |
| Rationale | Protect trust and sensitive data |
| Priority | Must |
| Expected outcome | Access and use of information are controlled |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-014

**Business need** — Maintain historical business records.

| Field | Definition |
| --- | --- |
| Rationale | Preserve history and accountability |
| Priority | Must |
| Expected outcome | Historical business records remain reliable |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-015

**Business need** — Support transparent business policies.

| Field | Definition |
| --- | --- |
| Rationale | Make expectations and terms transparent |
| Priority | Must |
| Expected outcome | Applicable policy information is available |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-016

**Business need** — Enable promotional campaigns and discounts.

| Field | Definition |
| --- | --- |
| Rationale | Support seasonal merchandising and acquisition |
| Priority | Should |
| Expected outcome | Eligible promotions can be managed in enhancement release |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-017

**Business need** — Provide sales and inventory reporting.

| Field | Definition |
| --- | --- |
| Rationale | Support data-informed operational decisions |
| Priority | Should |
| Expected outcome | Enhanced sales and inventory reporting |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-018

**Business need** — Manage digital merchandising content.

| Field | Definition |
| --- | --- |
| Rationale | Support flexible merchandising |
| Priority | Should |
| Expected outcome | Enhanced digital content administration |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-019

**Business need** — Support customer retention activities.

| Field | Definition |
| --- | --- |
| Rationale | Encourage repeat shopping |
| Priority | Could |
| Expected outcome | Optional retention functionality, while mandatory transactional service remains in MVP |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-020

**Business need** — Support customer product reviews.

| Field | Definition |
| --- | --- |
| Rationale | Support informed purchase decisions |
| Priority | Could |
| Expected outcome | Optional verified-purchase reviews |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-021

**Business need** — Enable loyalty and reward programs.

| Field | Definition |
| --- | --- |
| Rationale | Support repeat purchase incentives |
| Priority | Future |
| Expected outcome | Deferred loyalty capability |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

#### BREQ-022

**Business need** — Support physical outlet integration.

| Field | Definition |
| --- | --- |
| Rationale | Support future omnichannel operations |
| Priority | Future |
| Expected outcome | Deferred physical outlet integration |
| Review basis | Related requirement and verification associations in [RTM](../02-requirements/traceability-matrix.md); applicable release follows SRS |
| Source | Approved Phase 02 business requirements |

### 6.3 Priorities and release interpretation

| Priority | Count | Interpretation |
| -------- | ----: | --------------------------------------------- |
| Must | 15 | Essential business needs |
| Should | 3 | Important business enhancements |
| Could | 2 | Optional business enhancements |
| Future | 2 | Not part of planned initial releases |
| Total | 22 | Entire original business requirement register |

Business priority is not a one-to-one software release classification. The approved SRS contains 100 functional
requirements: 86 Must, 11 Should and 3 Could. There are also 50 non-functional, 15 data and 6 external interface
requirements, for 171 specified requirements in the project specification. Applicable quality requirements and
approved amendments are part of release readiness. SRS version 1.0 includes the agreed CR-001–008 planning decisions.
The delivery plan, not this BRD, controls detailed milestone acceptance.

| Release | Business interpretation |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Early internal demonstration | Thin end-to-end COD purchase path: product/variant creation, stock receipt, discovery, cart, guest COD order, stock allocation and staff confirmation; not full MVP |
| v1.0 Portfolio MVP | 86 mandatory functional requirements unless formally amended, applicable quality gates and verification evidence; shopping, payment simulation, fulfillment, after-sales, staff operations, settings, published policies, reliable financial records and audit history |
| v1.1 Business Enhancement | Should Have functionality, including coupons, campaigns, dynamic merchandising, enhanced reports, low-stock notifications, saved addresses and support notes as specified |
| v1.2 Optional Enhancement | Could Have functionality, including wishlist, permitted CSV export and verified-purchase reviews as specified |
| Future | Loyalty and physical outlet integration; other exclusions remain governed by Charter and SRS |

Transactional notifications (FR-055), business settings (FR-089), published policy/contact information (FR-094) and
operational audit history (FR-099) are mandatory even though retention, dynamic content and enhanced reporting have
lower business priority. FR-090–093 and FR-095–097 are Should; FR-098 and FR-100 are Could. Coupon behavior applies
when implemented, not as a mandate to ship it in MVP. The reporting recognition rules are approved, but advanced
reports are deferred. The portfolio demonstration uses synthetic data and mock or eligible sandbox integration; real
payment and live courier dispatch must be disabled.

### 6.4 Objective-to-requirement mapping

The following original mapping is preserved. BO identifiers originate in the Charter; BREQ
identifiers are owned by this BRD.

| Business objective | Related requirements |
| ------------------------------- | --------------------------------- |
| BO-001 — Digital sales channel | BREQ-001, 004 |
| BO-002 — Nationwide reach | BREQ-005, 008 |
| BO-003 — Shopping experience | BREQ-002, 003, 010, 011, 015 |
| BO-004 — Centralized operations | BREQ-007, 009, 012, 013, 014, 018 |
| BO-005 — Inventory efficiency | BREQ-006, 007 |
| BO-006 — Marketing | BREQ-016, 018, 019, 020, 021 |
| BO-007 — Data-driven decisions | BREQ-009, 014, 017 |
| BO-008 — Business expansion | BREQ-019, 021, 022 |

### 6.5 Verification handoff

The RTM owns BREQ-to-FR/NFR, business rule, use case, acceptance, implementation and verification mapping. The
baseline maps the business requirements, including deferred items, and identifies proposed downstream associations.
This BRD does not duplicate those tables. For illustration:

| Trace level | Inventory example |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| Business objective | BO-005 — Improve inventory management efficiency |
| Business requirement | BREQ-006 — Maintain accurate variant-level inventory |
| Business rule | BR-008 — Available inventory cannot be negative |
| Functional requirement | FR-077 — Prevent negative available stock, including during concurrent orders |
| Acceptance criterion | AC-003 — Two concurrent customers attempt to purchase the last available unit; exactly one succeeds |
| Planned verification | SA-TC-001 / future concurrency test; actual evidence pending |

The chain is a planned verification path, not proof that an implementation or test has succeeded. Requirement IDs and
trace references must remain stable when documents are consolidated.

## 7. Business Measures

### 7.1 Metric definitions and formulas

These are the twelve original business indicators. Formulas express intended business measurements, not necessarily
implemented MVP reports. The refined recognition rules below apply where relevant; undefined denominators, event
definitions and data sources require specification before implementation.

| KPI | Calculation |
| ------------------------- | -------------------------------------------------------- |
| Gross Sales | Merchandise value before discounts and returns |
| Net Merchandise Sales | Gross sales − discounts − merchandise refunds/returns |
| Gross Profit | Net merchandise sales − applicable COGS |
| Average Order Value | Net order sales ÷ counted orders |
| Conversion Rate | Purchasing sessions ÷ total sessions × 100 |
| Cancellation Rate | Cancelled orders ÷ placed orders × 100 |
| Delivery Success Rate | Delivered shipments ÷ finalized shipment attempts × 100 |
| Return Rate | Returned units ÷ delivered units × 100 |
| Repeat Customer Rate | Repeat purchasing customers ÷ purchasing customers × 100 |
| Inventory Turnover | COGS ÷ average inventory value |
| Stockout Rate | Out-of-stock active SKUs ÷ active SKUs × 100 |
| Customer Acquisition Cost | Acquisition spending ÷ new customers acquired |

### 7.2 Recognition principles

Business measures use attributable events and consistent periods. Sales recognition, collections and merchant
settlements represent different events. The
[recognition policy](business-rules.md#73-financial-recognition-and-reporting) defines their effective treatment,
including later
adjustments and eligible cost reversals.

The reporting design specifies the population, period and denominator for each enabled metric. A metric in this BRD
does not establish an implemented report. Mandatory financial records support the applicable release even
when enhanced reporting is deferred.

### 7.3 Measurement prerequisites

Conversion requires reliable session and purchase-event data; acquisition cost requires acquisition spending and new
customer attribution; repeat-customer rate needs an eligible customer identity and counting definition; inventory
turnover requires historical inventory values and COGS; cancellation, delivery and return ratios need consistently
defined event populations and periods. The original analysis did not fully define these measurement contracts, tax
treatment or analytics infrastructure. No additional analytics feature is made mandatory by listing the KPIs. A zero
denominator or unavailable data must be addressed when the relevant metric is specified; this
document does not invent a convention.

### 7.4 Illustrative targets

| KPI | Illustrative target |
| ------------------------- | --------------------- |
| Conversion rate | ≥ 2% |
| Delivery success rate | ≥ 90% |
| Cancellation rate | ≤ 10% |
| Return rate | ≤ 8% |
| Inventory record accuracy | ≥ 99% |
| Order dispatch target | Within 2 working days |

The six targets are simulated business aspirations, not verified industry benchmarks or mandatory portfolio release
metrics. Delivery and dispatch targets depend on operational capabilities. Inventory record accuracy is a business
aspiration and does not replace the system's mandatory stock consistency rules. Project completion is evaluated by the
approved Charter, applicable requirements, test evidence and release acceptance criteria, not actual
customer conversion, revenue or profit.

## 8. Constraints and Open Questions

### 8.1 Assumptions and constraints

| Area | Current basis / limitation |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Business identity | Owner-approved hypothetical retailer; no actual client contract or validated operational records |
| Market evidence | Market assumptions require dated primary evidence before commercial reliance |
| Customer evidence | Fictional personas; no primary interviews, usability validation or measured demographics |
| Product and prices | Proposed assortment and hypothetical ranges; no supplier or competitor price survey |
| Finance | Illustrative cost model; actual revenue, costs and margins remain unmeasured |
| Inventory and operations | Single warehouse and simulated staff; no observed operational velocity or delivery service levels |
| Integration | Mock/sandbox payments, mock/manual courier; no actual merchant or courier contracts |
| KPI measurement | Some formulas lack complete calculation definitions, event populations, data collection and tax treatment; reporting design remains pending |
| Compliance | Commercial legal, privacy, taxation, retention and operational review outstanding |
| Specifications | Approved SRS, rule and workflow baselines exist. Executable schema, exact implementation contracts and high-fidelity artifacts require their applicable implementation evidence |

These limitations do not block consolidation of the owner-approved business baseline. They do constrain claims of
market validation, real business performance, implementation completeness and commercial readiness. Any new decisions
required to close gaps must be recorded and approved, rather than inferred as already accepted.

### 8.2 Validation needs and decision ownership

| Question | Required outcome | Accountable responsibility |
| --- | --- | --- |
| Do personas reflect intended users? | User feedback with sample and limitations | Owner / UX |
| Are supplier costs and service levels realistic? | Operational inputs if commercial use is pursued | Owner / Business |
| How will each optional KPI be computed? | Event population, denominator, period and unavailable-data convention | Owner / Reporting |
| Which provider capabilities are available? | Adapter-specific validation at the relevant slice | Owner / Engineering |
| What obligations apply to commercial operation? | Qualified review before any commercial launch | Owner |

Active risks, decisions and evidence belong in the Risk and Decision Register. Business risks include COD refusal,
sizing returns, delivery delays, duplicate refunds and settlement discrepancies. Their current status is maintained
there. These questions remain open until an explicit decision or evidence resolves them.

### 8.3 Change and information ownership

Changes to business needs, priorities or operating assumptions require owner review. Identify affected objectives,
requirements, rules, workflows, backlog and verification before accepting a material change. Technical changes that
preserve business behavior can be handled in the relevant design and implementation records.

| Information | Owner document |
| --- | --- |
| Project mandate and acceptance | Project Charter |
| Business context, BREQ, BPR, personas and KPIs | This BRD |
| Policy values and invariants | Business Rules |
| Required software behavior and priority | SRS |
| Actors, flows and grants | System Analysis, Workflows and Authorization |
| Requirement associations | RTM |
| Risks and pending decisions | Risk and Decision Register |

## References

| Document | Use |
| --- | --- |
| [Project Charter](project-charter.md) | Mandate, objectives and scope |
| [Business Rules](business-rules.md) | Effective operating policies |
| [SRS](../02-requirements/srs.md) | Requirements and release priorities |
| [Workflows](../03-system-analysis/workflows.md) | State and event behavior |
| [Authorization](../03-system-analysis/authorization.md) | Effective grants |
| [RTM](../02-requirements/traceability-matrix.md) | Requirement associations |
| [Risk and Decision Register](../06-planning/risk-and-decisions.md) | Business decisions and risks |

Research provenance and its limitations are recorded in Section 2.2. Commercial claims require identified primary
sources, dates and applicable methodology.

## Appendices

### Appendix A — Business glossary

| Term | Meaning |
| --- | --- |
| Product | A fashion design or offering presented to customers |
| Variant | A sellable combination of supported product options |
| SKU | A unique identifier for a variant |
| Category | Stable product-type classification |
| Collection | A curated group of products |
| Collection of funds | Verified receipt of customer money |
| Settlement | Reconciliation and transfer of collected funds to the retailer |

### Appendix B — Research Directions and Benchmark References

The proposed retailer and customer segments are planning assumptions. Market size, COD usage, competitor policies and
commercial performance are not established by this document. Validate relevant claims against dated primary evidence
before using them to make commercial decisions.

| Reference | Topic to investigate |
| --- | --- |
| [Aarong](https://www.aarong.com/) | Apparel presentation and cultural brand identity |
| [YELLOW](https://www.yellowclothing.net/) | Collection-based merchandising |
| [Sailor](https://sailor.clothing/) | Product discovery and sizing information |
| [Le Reve](https://www.lerevecraze.com/) | Category organization and seasonal assortment |
| [Kay Kraft](https://www.kaykraft.com/) | Local textile and cultural context |

These links identify research subjects. Claims about their current pricing, policies or comparative performance
require a dated review. SHAAJ's policies are defined in Business Rules.
