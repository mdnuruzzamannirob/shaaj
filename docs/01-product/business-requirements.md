# SHAAJ — Business Requirements Document

**Software Engineering Case Study**
**SHAAJ-BRD-001 · Version 1.0**

## Contents

- [0. Document Control](#section-0-document-control)
- [1. Business Context](#section-1-business-context)
- [2. Market & Competitive Analysis](#section-2-market-competitive-analysis)
- [3. Brand Strategy & Positioning](#section-3-brand-strategy-positioning)
- [4. Business Model](#section-4-business-model)
- [5. Target Customers](#section-5-target-customers)
- [6. Product & Merchandising Strategy](#section-6-product-merchandising-strategy)
- [7. Financial Business Model](#section-7-financial-business-model)
- [8. Strategic Business Assessment](#section-8-strategic-business-assessment)
- [9. Business Operating Model](#section-9-business-operating-model)
- [10. Customer Journey](#section-10-customer-journey)
- [11. Business Process Model](#section-11-business-process-model)
- [12. Business Requirements](#section-12-business-requirements)
- [13. Business Objectives Traceability](#section-13-business-objectives-traceability)
- [14. Business Performance Indicators](#section-14-business-performance-indicators)
- [15. Business Governance](#section-15-business-governance)
- [16. Assumptions & Limitations](#section-16-assumptions-limitations)
- [17. Document Approval](#section-17-document-approval)
- [Appendix A — Original Source Traceability](#section-appendix-a-original-source-traceability)

<a id="section-0-document-control"></a>

## 0. Document Control

| Attribute | Value |
| ------------------- | --------------------------------------------------------------------------------------- |
| Document title | SHAAJ — Business Requirements Document (BRD) |
| Document ID | SHAAJ-BRD-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Project | SHAAJ E-commerce Platform |
| Project nature | Self-initiated portfolio project |
| Owner | Project Owner / Solo Developer |
| Prepared date | 10 December 2026 |
| Repository location | `docs/01-product/business-requirements.md` |
| Language | English |

### 0.1 Purpose and audience

SHAAJ sells its own inventory through a single online storefront. This document connects the retailer’s objectives to
customer needs, merchandising decisions, operating processes and business measures. The business requirements register
incorporates SHAAJ-BAD-001 v1.0.

The intended audience is the project owner acting as business analyst, designer, engineer and reviewer, as well as
future developers and portfolio reviewers. This document specifies business needs, not software implementation
contracts. It supports the SRS, system analysis, UI/UX specification, backlog and verification planning.

### 0.2 Reference baselines

| Reference | Version / basis | Relevance |
| ---------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------- |
| [Project Charter](project-charter.md) — SHAAJ-PC-001 | 1.0; owner-approved | Purpose, objectives, scope and project governance |
| SHAAJ-BAD-001 | 1.0; Phase 02 approved | Primary business analysis source |
| SHAAJ-SRS-001 | 1.0 + CR-001–008; approved | Software requirements and release priorities; incorporated in SRS v1.1 |
| SHAAJ-SAD-001 | 1.0; approved | Refined business behavior and analysis decisions |
| SHAAJ-SDD-001 | 1.0; approved | Integration constraints and technical direction |
| SHAAJ-UXD-001 | 1.0; approved | Brand direction and design specification |
| SHAAJ-PMP-001 | 1.0; owner-confirmed | Delivery priorities and portfolio release criteria |
| Documentation Master Plan and BRD blueprint | Owner-approved conversation | Consolidation, boundaries and build order |

The historical source is the project conversation exported as `SHAAJ.md`. Section references in this document refer to
that transcript unless otherwise stated. Phases 01–06 have explicit approvals in the transcript; the owner subsequently
confirmed Phase 07 approval. The standalone Charter and this BRD blueprint have also been approved. No implementation or
commercial readiness is implied.

### 0.3 Information classification

| Classification | Interpretation |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Established | Initial project brief and owner-confirmed project identity or governance |
| Research-based | Secondary research observations reported in the historical conversation; not independently verified during consolidation |
| Approved business assumption | Hypothetical business choices accepted by the owner for the simulated portfolio project |
| Illustrative | Sample prices, financial examples, personas and performance targets, not measured SHAAJ data or binding commercial commitments |
| Derived explanation | Business rationale, process ownership and outcomes explained from the baseline; not new mandatory requirements or authorization grants |
| Outstanding | Details requiring validation, specification or future decision; not silently resolved |

<a id="section-1-business-context"></a>

## 1. Business Context

### 1.1 Business definition

SHAAJ is a proposed Bangladeshi fashion and lifestyle brand offering contemporary and culturally inspired apparel
through a dedicated digital commerce platform. The brand aims to provide accessible fashion, dependable product quality,
transparent pricing and a convenient online shopping experience. It is a fictional operating model for a self-initiated
portfolio project; this is not a representation of an audited existing retailer.

### 1.2 Business identity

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

### 1.3 Relationship to Project Charter

The approved Charter defines the business problems (BP-001–007), business objectives (BO-001–008), technical objectives,
project scope, stakeholders and success criteria. This BRD elaborates the business needs underlying those objectives; it
does not replace the Charter or redefine project authorization. The project aims to establish an independent digital
sales channel, reach customers across Bangladesh, improve the shopping experience, centralize operations and support
future expansion. No actual SHAAJ operational problem has been verified with client records.

### 1.4 Business scope and boundaries

The business model includes online product discovery and purchasing, customer service, catalog and SKU inventory
management, checkout, order processing, payment and settlement records, delivery, after-sales, authorized staff
operations and transparent policies. Promotions, dynamic merchandising and reporting belong to the broader product
vision but are governed by release priorities (Section 12). SHAAJ owns inventory and controls pricing. Suppliers are
sourcing partners, not sellers on a marketplace. Manufacturing, procurement/ERP workflows, physical outlet POS, native
apps, multi-vendor sales, international delivery and international multi-currency are outside the initial release.
Actual commercial fulfillment and real financial transactions are outside the portfolio demo environment.

<a id="section-2-market-competitive-analysis"></a>

## 2. Market & Competitive Analysis

### 2.1 Bangladesh market observations

The historical Phase 02 analysis attributed the following observations to the Bangladesh Bureau of Statistics (BBS) ICT
Access and Use by Households and Individuals Survey 2024–25, as reported by Bangladesh Sangbad Sangstha (BSS) on 2 June
2026. These are recorded observations from the original analysis, not independently verified statistics or SHAAJ
customer data.

| Observation | Reported value |
| ------------------------------------------------- | ------------------------------------------------------------- |
| National online purchasing participation | 14.4% |
| Cash on Delivery usage among online shoppers | 86.8% |
| Dhaka division online purchasing participation | 21.3% |
| Barishal division online purchasing participation | 8.7% |
| Leading purchase category | Fashion-related goods (clothing, footwear and sporting goods) |

The original analysis also cited the U.S. International Trade Administration's eCommerce material (`trade.gov`) for
contextual observations concerning mobile commerce and digital payments. Exact article/report URLs and methodology
details were not preserved in the export for these citations. Do not treat the figures as current independently verified
measurements or use them to estimate SHAAJ revenue without further research.

### 2.2 Business implications

| Original market observation | Implication for SHAAJ |
| ------------------------------------------ | ------------------------------------------------------------ |
| Strong demand for fashion-related products | Fashion-focused product catalog |
| High COD usage | COD as a core payment method |
| Growing mobile commerce | Mobile-first shopping experience |
| Regional differences in online purchasing | Nationwide delivery with Dhaka-focused initial marketing |
| Payment and delivery concerns | Transparent checkout and order tracking |
| Festival-driven fashion shopping | Seasonal collections and campaigns, subject to release scope |

### 2.3 Competitor benchmarking

The original analysis used established fashion retailers and alternative online channels as references, not as designs
to copy. The following is a qualitative benchmark, not a measured competitor pricing or service comparison.

| Reference | Benchmark area | Learning for SHAAJ |
| ----------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------- |
| [Aarong](https://www.aarong.com/) | Cultural identity, traditional fashion, product diversity, trust | Brand storytelling and after-sales service |
| [YELLOW](https://www.yellowclothing.net/) | Contemporary fashion, collection-based merchandising | Branded shopping experience and merchandising |
| [Sailor](https://sailor.clothing/) | Lifestyle fashion, discovery, size guides | Product discovery, fit information and service |
| [Le Reve](https://www.lerevecraze.com/) | Family fashion, broad assortment, seasonal campaigns | Category organization and retail operations |
| [Kay Kraft](https://www.kaykraft.com/) | Ethnic fashion, local textile and craftsmanship | Local cultural relevance |
| Facebook-based shops | Social commerce | Customer acquisition |
| Daraz | Marketplace commerce | Shopping convenience |

The original conversation mentioned YELLOW's published free shipping and 15-day exchange policy and referred to other
retailers' delivery, sizing and exchange practices. These are historical research notes with incomplete policy-page
provenance; they are not asserted as current policy or adopted as SHAAJ's policy.

### 2.4 Competitive differentiation

SHAAJ's proposed differentiation combines a clean mobile-first shopping experience, accurate
size/fabric/color/measurement information, transparent pricing and delivery costs, realistic availability, convenient
checkout and tracking, policy-based exchange management and contemporary fashion with Bangladeshi cultural identity.
This does not assert that competitors lack these capabilities. Customer trust and dependable fulfillment are central to
the proposed value proposition.

### 2.5 Research limitations

No primary customer interviews, measured positioning study, competitor audit, market share assessment or commercial
validation has been completed. The research provides directional context only. If used in a public portfolio case study,
source claims should be verified against original publications and dated before presenting them as independently
established facts.

<a id="section-3-brand-strategy-positioning"></a>

## 3. Brand Strategy & Positioning

### 3.1 Brand identity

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

### 3.2 Brand direction

**Tagline:** Style, Rooted in You.
**Bangla expression:** নিজস্বতায় সাজ, প্রতিদিন।

The Phase 02 creative direction was carried into the approved Phase 06 brand specification: affordable to mid-range
contemporary Bangladeshi fashion, modern/elegant/confident personality, refined but approachable experience and a
minimal, editorial, warm-neutral visual direction. The positioning remains a hypothesis, not a measured competitor
pricing map. The design system and final assets are owned by the UI/UX deliverables, not this BRD.

### 3.3 Customer value proposition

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

<a id="section-4-business-model"></a>

## 4. Business Model

### 4.1 Retail operating model

SHAAJ is an inventory-led, direct-to-consumer, single-brand B2C retailer. Its own website is the primary sales channel,
with social and search channels supporting discovery. Initial fulfillment uses one centralized warehouse and courier
partners. Manufacturing and third-party seller functionality are excluded.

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

### 4.2 Business Model Canvas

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

Product bundles and campaigns describe business opportunities, not new mandatory software features. The SRS and release
plan govern actual functionality.

<a id="section-5-target-customers"></a>

## 5. Target Customers

### 5.1 Market segmentation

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

### 5.2 Segment prioritization

| Segment | Priority |
| ------------------------------ | --------------------- |
| Young professionals | Primary |
| University students | Primary |
| Fashion-conscious young adults | Primary |
| Festival shoppers | Secondary |
| Family shoppers | Secondary |
| Premium luxury shoppers | Not a focus initially |

### 5.3 Customer personas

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

### 5.4 Business implications

Product information and fit guidance support purchase confidence; transparent checkout and delivery costs support
price-sensitive buyers; guest checkout reduces friction; tracking, clear policies and after-sales workflows support
trust beyond Dhaka. Seasonal collections support occasion-based discovery. Discount, wishlist and dynamic campaign
expectations do not override approved enhancement priorities. The UI/UX specification should reference these personas
rather than maintain a separate competing persona register.

<a id="section-6-product-merchandising-strategy"></a>

## 6. Product & Merchandising Strategy

### 6.1 Product taxonomy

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

### 6.2 Category and collection concepts

| Concept | Business meaning | Example |
| ---------- | ------------------------------------------------------------------- | -------------- |
| Category | Relatively stable classification by product type | Panjabi |
| Collection | Curated merchandising group, potentially seasonal or campaign-based | Eid Collection |

A product may belong to multiple collections. Proposed collections are Eid Collection, Pohela Boishakh, Summer
Essentials, Winter Collection, Everyday Basics, Office Essentials and New Arrivals. The same Panjabi may appear under
its category and in Eid Collection and New Arrivals. Core catalog organization is distinct from enhanced promotional
campaign management.

### 6.3 Product, variant and SKU concept

A product is a fashion design or offering. A variant is a sellable size/color combination (where applicable), with its
own SKU, stock and, if required, selling price. Stock is managed at SKU level, not simply at product level. Three colors
and five sizes can yield up to fifteen combinations; not every combination must be offered. Publication and sellability
rules are governed by Document 03.

**Illustrative example:** Classic Cotton Panjabi; product code `SH-M-PNJ-001`; example selling price BDT 1,890. Sample
sizes M, L and XL below illustrate availability; the original example also displayed S and XXL. These are synthetic
examples, not production data.

| Color | Size | SKU suffix | Stock |
| --------- | ---- | ---------- | ----- |
| Off-white | M | OW-M | 12 |
| Off-white | L | OW-L | 8 |
| Black | M | BK-M | 5 |
| Black | L | BK-L | 0 |
| Olive | XL | OL-XL | 7 |

A Black–L variant with zero stock does not imply the entire product is out of stock. The product's availability depends
on its sellable variants. Inventory behavior is summarized in Section 11 and specified normatively in Document 03 and
the SRS.

### 6.4 Pricing strategy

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

<a id="section-7-financial-business-model"></a>

## 7. Financial Business Model

### 7.1 Revenue and costs

Direct product sales are the primary revenue source. Seasonal collections and bundles are business merchandising
possibilities; applicable delivery charges contribute to customer payments. Subscription, seller commission and
advertisement revenue are excluded from the initial business model. The principal cost categories are merchandise
procurement, warehousing, packaging, courier costs, payment processing, marketing and technology.

### 7.2 Order economics

At business level, customer payment comprises applicable merchandise selling value after discounts plus charged
delivery. Merchandise gross profit is net merchandise sales less applicable merchandise cost. Contribution profit
accounts for variable costs such as delivery, packaging, payment fees and marketing attributable to an order. It is not
net business profit; fixed operating costs, taxes, return losses and other overhead are excluded from the original
example. Detailed financial allocation, rounding, refund and reporting rules are owned by the rules and software
requirements documents.

The exported simulator in Section 2.14 retains these displayed outputs and component amounts:

| Recorded illustrative item | BDT unless noted |
| ----------------------------- | ---------------: |
| Customer pays | 1,870 |
| Product gross profit | 840 |
| Product cost | 950 |
| Fulfillment cost | 130 |
| Payment fee | 37.4 |
| Marketing cost | 120 |
| Contribution profit per order | 632.6 |
| Contribution margin | 33.8% |

The displayed contribution profit equals 1,870 − 950 − 130 − 37.4 − 120 = 632.6; the displayed contribution margin is
rounded. The original simulator does not retain every input (selling price, discount, delivery charge, separate courier
and packaging costs and fee percentage). This document preserves its visible data without reconstructing missing inputs
or establishing a normative calculation contract from the example.

### 7.3 Financial record requirements

The business needs accurate payment, refund, COD collection and settlement records (BREQ-009) and historical records
(BREQ-014). A delivered order, payment collection and merchant settlement represent different events. Verified excess
and late payments must be accounted for rather than discarded. Refunds must be controlled and auditable. Sales,
discounts, merchandise returns, costs, collections and settlements must not be conflated. Detailed rules and
CR-005/CR-008 recognition requirements apply; the operational model is not statutory accounting, taxation or complete
ERP functionality. Financial reports are enhancement scope while accurate transactional records and reconciliation
remain mandatory.

<a id="section-8-strategic-business-assessment"></a>

## 8. Strategic Business Assessment

### 8.1 SWOT analysis

| Strengths (hypothesized) | Weaknesses (hypothesized) |
| --------------------------------- | ---------------------------------- |
| Independent digital sales channel | Unestablished brand recognition |
| Focused fashion catalog | Limited initial product assortment |
| Direct customer relationships | No historical customer data |
| Control over brand experience | Limited operational resources |
| Centralized business operations | Third-party service dependencies |

| Opportunities | Threats |
| ------------------------------ | --------------------------------- |
| Domestic online fashion demand | Established competitors |
| Social commerce acquisition | COD order rejection |
| Festival-driven purchases | High return and exchange costs |
| Nationwide customer reach | Supply chain disruptions |
| Future omnichannel expansion | Customer trust and security risks |

### 8.2 Opportunities and constraints

The business model offers a 24/7 digital storefront, wider domestic reach, more centralized operations, direct brand
experience and a foundation for data-informed decisions. A single warehouse, controlled assortment, one developer,
mock/sandbox dependencies and absence of real operational data constrain execution. These are business-model hypotheses;
the Charter governs project constraints and the Risk & Decision Register governs tracked risks.

<a id="section-9-business-operating-model"></a>

## 9. Business Operating Model

### 9.1 Business roles

The operating roles are simulated organizational responsibilities. One staff member may hold multiple roles subject to
approved authorization controls. Roles here do not confer resource access; the Authorization Specification establishes
the permission matrix.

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

### 9.2 Operating relationships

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

This diagram depicts business relationships, not deployed services, API calls or physical routing. Supplier sourcing and
manufacturing are outside platform automation. The payment provider and courier are external business partners; actual
portfolio integrations are mock or sandbox (or manual courier operations). No real dispatch or charge is permitted in
the public demo.

<a id="section-10-customer-journey"></a>

## 10. Customer Journey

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
shopping/service experience are governed by enhancement or future scope. Detailed screen flows and interactions belong
to the UI/UX specification.

<a id="section-11-business-process-model"></a>

## 11. Business Process Model

### 11.1 Business process inventory

The original process IDs and names below are preserved. Participants and expected outcomes are derived business-level
responsibilities, not permission grants or new requirements. Release relevance follows the approved SRS and planning
baseline.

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

### 11.2 Product lifecycle

```mermaid
flowchart TD
    A[Source product] --> B[Verify information and quality] --> C[Create draft product] --> D[Create variants and SKUs] --> E[Receive and verify inventory] --> F[Assign prices, images and descriptions] --> G[Review and publish] --> H[Available for purchase]
    H --> I[Unpublish, discontinue or archive]
    I --> J[Preserve historical sales records]
```

Publication must satisfy the approved catalog rules. A product referenced by historical orders cannot be permanently
deleted. Detailed criteria and data constraints belong to Document 03 and the SRS.

### 11.3 Order placement and payment

```mermaid
flowchart TD
    A[Customer reviews checkout] --> B{Valid address, price and stock?}
    B -->|No| C[Correct details or review availability and price]
    C --> A
    B -->|Yes| D[Record order and reserve stock]
    D --> E{Payment method}
    E -->|COD| F[Staff verifies order]
    E -->|Digital| G[Initiate and verify payment]
    G --> H{Verified successful?}
    H -->|Yes| I[Confirm eligible order]
    H -->|Unknown| J[Reconcile or escalate]
    H -->|Definitively unsuccessful| K[Eligible retry or safe cancellation]
    J --> L[Resolve payment, allocation or refund obligation]
    F -->|Accepted| I
    F -->|Rejected or expired| M[Cancel and release allocation]
    I --> N[Fulfillment]
```

This is an illustrative business flow reconstructed from Sections 2.20 and 4.45–4.49, not an exhaustive state machine.
In particular, a late payment may require separate recovery or refund treatment and a terminal cancelled order is not
reopened. The detailed transition guards, retries and deadlines belong to Document 03 and Document 07.

| Business exception | Approved business response |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| Stock unavailable | Prevent order completion for unavailable quantity |
| Price changed | Inform customer and recalculate total before confirmation |
| Online payment failed | Allow eligible retry within payment rules |
| Payment timeout | Reconcile before safe release; unknown outcome does not establish failure |
| COD verification failed or expired | Cancel unconfirmed order and release stock |
| Duplicate payment notification | Do not record a payment twice |
| Payment received after expiry | Preserve verified payment; safely resolve/recover or refund according to eligibility |
| Invalid delivery address | Request correction |

### 11.4 Fulfillment and order lifecycle

Confirmed orders proceed to picking the correct SKUs and quantities, quality verification, packing and invoice
preparation, courier assignment and tracking, physical handover, delivery (or exception), and payment/courier settlement
reconciliation. Failed delivery may require verified reattempt or return-to-origin and inspection. A normal customer
cancellation is before packing subject to eligibility; the approved manager-only packed cancellation exception requires
no physical handover and resolution of applicable courier booking. Exact conditions are maintained in Document 03 and
workflows.

Order, payment, shipment and after-sales lifecycles are independent. A delivered COD order does not imply merchant
settlement. The original conceptual examples below illustrate separation, not canonical state enumerations or a list of
permitted transitions. Phase 04 state machines take precedence over these Phase 02 labels.

| Order status | Payment status | Shipment status |
| ------------ | --------------- | --------------- |
| Pending | Unpaid | Not assigned |
| Confirmed | Paid | Pending |
| Shipped | Unpaid (COD) | In transit |
| Delivered | Collected (COD) | Delivered |
| Closed | Settled | Delivered |
| Cancelled | Refund pending | Not shipped |

### 11.5 Inventory management concept

| Inventory concept | Business meaning |
| ----------------- | ------------------------------------------------ |
| On-hand stock | Sellable units present in the warehouse |
| Reserved stock | Units allocated to orders |
| Available stock | Units available for new purchases |
| In-transit stock | Dispatched units |
| Damaged stock | Units unfit for sale |
| Returned stock | Returned units awaiting inspection as applicable |

**Available stock = On-hand stock − Reserved stock.**

```mermaid
flowchart TD
    A[Sellable on-hand stock] --> B[Available stock]
    A --> C[Reserved stock]
    B -->|Order placement| C
    C -->|Eligible cancellation| B
    C -->|Physical courier handover| D[In-transit stock]
    D -->|Return to warehouse| E[Inspection]
    E -->|Sellable| A
    E -->|Not sellable| F[Damaged or non-sellable disposition]
```

The diagram is conceptual, not a ledger or state-transition contract. Cart additions do not reserve stock. Order
placement creates the allocation; eligible cancellation releases it; physical courier handover consumes both reserved
and sellable on-hand quantity. For example, if on-hand stock is 20 units and reserved stock is 6, available stock is 14.
Reserving one additional unit changes reserved stock to 7 and available stock to 13; dispatch of one reserved unit
reduces on-hand and reserved by one while leaving available quantity unchanged. Returned merchandise requires inspection
before sellable restoration. The normative inventory rules and concurrency requirements are maintained in Document 03,
SRS and Database Design.

### 11.6 Return, refund and exchange overview

```mermaid
flowchart TD
    A[Customer submits request] --> B[Verify order and policy eligibility]
    B -->|Rejected| C[Record reason and notify]
    B -->|Approved| D[Collect returned merchandise]
    D --> E[Inspect condition]
    E --> F{Eligible resolution}
    F -->|Refund| G[Authorize and record refund obligation]
    F -->|Exchange| H[Check and allocate eligible replacement after inspection]
    F -->|Not eligible| I[Record disposition and decision]
    H --> J[Fulfill replacement or resolve unavailable stock]
    G --> K[Execute and reconcile refund]
    J --> L[Adjust relevant records and close when resolved]
    K --> L
    I --> L
```

Return, refund and exchange are distinct business concepts. A physical return does not automatically complete a refund.
The approved Phase 04 refinement limits normal exchange to eligible equal-value variants of the same product and
allocates replacement stock after successful inspection. A replacement may be unavailable; applicable refund or other
policy resolution is required. The original scenarios below are conditional examples, not unconditional promises.

| Scenario | Proposed resolution |
| --------------------------- | ----------------------------------------------------------------- |
| Incorrect size | Exchange subject to availability |
| Incorrect color delivered | Free replacement |
| Damaged product | Replacement or refund |
| Wrong product delivered | Free replacement or refund |
| Replacement out of stock | Refund where applicable |
| Customer changes preference | Subject to return policy |
| Used or washed product | Generally ineligible, subject to defect claims and applicable law |
| Delivery refused | Return to warehouse and inspection |

The original Phase 02 scenario descriptions must be read subject to the later approved equal-value exchange, inspection
and refund rules. An incorrect or damaged item requires the applicable authorized policy resolution; used/washed product
restrictions remain subject to defect claims and applicable rights. Document 03 owns exact eligibility, cost
responsibility and request windows. Financial limits include committed pending refunds, and partial merchandise refunds
use original net purchase values with approved allocation and rounding.

### 11.7 Marketing and reporting

Campaign management (BPR-014) supports eligible seasonal or promotional merchandising and discounts. It is an
enhancement, not an MVP prerequisite. Financial and operational reporting (BPR-015) depends on reliable order,
inventory, payment, collection, refund and settlement records. Mandatory transaction history and auditability remain in
scope even when enhanced sales/profit dashboards and CSV export are deferred. Section 14 describes the business KPI
inventory.

<a id="section-12-business-requirements"></a>

## 12. Business Requirements

### 12.1 Requirement classification

A business requirement expresses an outcome the business needs; software requirements specify observable capabilities
and constraints to satisfy it. Business rules establish permitted operations. This register preserves the original 22
approved BREQ statements and priorities verbatim. Rationale and expected outcomes are derived from the business
baseline, not new functional acceptance criteria.

### 12.2 Business requirements register

| ID | Business requirement | Priority | Business rationale | Expected business outcome |
| -------- | ---------------------------------------------- | -------- | --------------------------------------------------- | -------------------------------------------------------------------------------------- |
| BREQ-001 | Establish an independent online sales channel. | Must | Independent brand presence and direct relationships | Owned digital storefront supports direct sales |
| BREQ-002 | Present accurate fashion product information. | Must | Reduce uncertainty about fit and quality | Customers can assess accurate apparel information |
| BREQ-003 | Enable convenient product discovery. | Must | Help shoppers find relevant merchandise | Relevant items can be discovered conveniently |
| BREQ-004 | Enable customers to purchase products online. | Must | Enable digital sales to customers | Customers can place purchase requests |
| BREQ-005 | Support locally relevant payment methods. | Must | Accommodate domestic payment preferences | COD and eligible simulated digital payment workflows supported |
| BREQ-006 | Maintain accurate variant-level inventory. | Must | Avoid overselling and improve stock visibility | Accurate SKU balances and allocations |
| BREQ-007 | Centralize customer order processing. | Must | Reduce fragmented order processing | Orders can be managed through centralized operations |
| BREQ-008 | Support nationwide delivery operations. | Must | Reach serviceable regions beyond Dhaka | Domestic delivery workflows and transparent service coverage |
| BREQ-009 | Maintain accurate payment and refund records. | Must | Preserve financial accountability | Payments, refunds and settlements are traceable |
| BREQ-010 | Support customer order tracking. | Must | Reduce uncertainty after purchase | Customers can obtain order progress |
| BREQ-011 | Support product returns and exchanges. | Must | Address fit and quality issues | Eligible returns and exchanges can be resolved |
| BREQ-012 | Enable authorized staff to manage operations. | Must | Support specialized operational responsibilities | Staff can perform permitted tasks |
| BREQ-013 | Protect customer and business information. | Must | Protect trust and sensitive data | Access and use of information are controlled |
| BREQ-014 | Maintain historical business records. | Must | Preserve history and accountability | Historical business records remain reliable |
| BREQ-015 | Support transparent business policies. | Must | Make expectations and terms transparent | Applicable policy information is available |
| BREQ-016 | Enable promotional campaigns and discounts. | Should | Support seasonal merchandising and acquisition | Eligible promotions can be managed in enhancement release |
| BREQ-017 | Provide sales and inventory reporting. | Should | Support data-informed operational decisions | Enhanced sales and inventory reporting |
| BREQ-018 | Manage digital merchandising content. | Should | Support flexible merchandising | Enhanced digital content administration |
| BREQ-019 | Support customer retention activities. | Could | Encourage repeat shopping | Optional retention functionality, while mandatory transactional service remains in MVP |
| BREQ-020 | Support customer product reviews. | Could | Support informed purchase decisions | Optional verified-purchase reviews |
| BREQ-021 | Enable loyalty and reward programs. | Future | Support repeat purchase incentives | Deferred loyalty capability |
| BREQ-022 | Support physical outlet integration. | Future | Support future omnichannel operations | Deferred physical outlet integration |

### 12.3 MoSCoW prioritization

| Priority | Count | Interpretation |
| -------- | ----: | --------------------------------------------- |
| Must | 15 | Essential business needs |
| Should | 3 | Important business enhancements |
| Could | 2 | Optional business enhancements |
| Future | 2 | Not part of planned initial releases |
| Total | 22 | Entire original business requirement register |

### 12.4 Release boundaries

Business priority is not a one-to-one software release classification. The approved SRS contains 100 functional
requirements: 86 Must, 11 Should and 3 Could. There are also 50 non-functional, 15 data and 6 external interface
requirements, for 171 specified requirements in the source baseline. Applicable quality requirements and approved
amendments are part of release readiness. The effective SRS is v1.0 plus CR-001–008; standalone v1.1 is pending. The
delivery plan, not this BRD, controls detailed milestone acceptance.

| Release | Business interpretation |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Early internal demonstration | Thin end-to-end COD purchase path: product/variant creation, stock receipt, discovery, cart, guest COD order, stock allocation and staff confirmation; not full MVP |
| v1.0 Portfolio MVP | 86 mandatory functional requirements unless formally amended, applicable quality gates and verification evidence; shopping, payment simulation, fulfillment, after-sales, staff operations, settings, published policies, reliable financial records and audit history |
| v1.1 Business Enhancement | Should Have functionality, including coupons, campaigns, dynamic merchandising, enhanced reports, low-stock notifications, saved addresses and support notes as specified |
| v1.2 Optional Enhancement | Could Have functionality, including wishlist, permitted CSV export and verified-purchase reviews as specified |
| Future | Loyalty and physical outlet integration; other exclusions remain governed by Charter and SRS |

Transactional notifications (FR-055), business settings (FR-089), published policy/contact information (FR-094) and
operational audit history (FR-099) are mandatory even though retention, dynamic content and enhanced reporting have
lower business priority. FR-090–093 and FR-095–097 are Should; FR-098 and FR-100 are Could. Coupon behavior applies when
implemented, not as a mandate to ship it in MVP. The reporting recognition rules are approved, but advanced reports are
deferred. The portfolio demonstration uses synthetic data and mock or eligible sandbox integration; real payment and
live courier dispatch must be disabled.

<a id="section-13-business-objectives-traceability"></a>

## 13. Business Objectives Traceability

### 13.1 Objective-to-requirement mapping

The following original mapping is preserved. BO identifiers originate in the Charter; BREQ identifiers are owned by this
BRD.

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

### 13.2 Downstream specification references

The full RTM will own BREQ-to-FR/NFR, business rule, use case, acceptance, implementation and verification mapping. The
original Section 3.40 accounts for all 22 business requirements (including two deferred ones), and Section 4.57 refines
selected mappings. This BRD does not duplicate those tables. For illustration:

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

<a id="section-14-business-performance-indicators"></a>

## 14. Business Performance Indicators

### 14.1 KPI inventory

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

### 14.2 Approved reporting recognition refinements

Phase 04 (SAD-023 and CR-008; Section 4.50) established that sales, collection and settlement recognition are different.
Gross merchandise sales recognize delivered original merchandise value before discount; discounts are allocated to
recognized sales, and recognized merchandise return adjustments reduce net sales. COGS uses recorded purchase-time cost
for delivered items; eligible sellable returns with corresponding inventory restoration may reverse COGS, whereas
damaged returns do not automatically reverse cost. Cash collection and settlement use separate verified events. COD
outstanding is collected COD less reconciled settlement allocations; refund outstanding is approved obligations less
completed applicable refunds. Placed, confirmed and delivered counts use their corresponding event timestamps. Reporting
periods use Asia/Dhaka start-inclusive, end-exclusive date ranges. Later adjustments do not silently rewrite earlier
sales facts. These are approved business-level recognition principles; exact calculation contracts belong to the SRS and
reporting design, not a second independent KPI implementation in this BRD.

### 14.3 Measurement prerequisites

Conversion requires reliable session and purchase-event data; acquisition cost requires acquisition spending and new
customer attribution; repeat-customer rate needs an eligible customer identity and counting definition; inventory
turnover requires historical inventory values and COGS; cancellation, delivery and return ratios need consistently
defined event populations and periods. The original analysis did not fully define these measurement contracts, tax
treatment or analytics infrastructure. No additional analytics feature is made mandatory by listing the KPIs. A zero
denominator or unavailable data must be addressed when the relevant metric is specified; this document does not invent a
convention.

### 14.4 Illustrative business targets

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
approved Charter, applicable requirements, test evidence and release acceptance criteria, not actual customer
conversion, revenue or profit.

<a id="section-15-business-governance"></a>

## 15. Business Governance

### 15.1 Business rules, policies and glossary

Document 03 (`business-rules.md`, planned) is the authoritative location for BR-001–045, exact
delivery/payment/return/exchange/refund policies and the domain glossary. It will reconcile Phase 02 with approved later
refinements; it must not silently replace original rule IDs. The following is a boundary note, not a second normative
register:

| Area | Later approved refinement to carry forward |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Online payment | 15-minute initiation deadline; reconcile unknown payment outcomes before safe release, escalate unresolved status after 60 minutes (CR-001) |
| COD | Unconfirmed verification expires after 24 elapsed hours; confirmed orders retain allocation (CR-002) |
| Packed cancellation | Exceptional manager authorization, no physical handover and applicable courier booking resolution (CR-003) |
| Exchange | Eligible equal-value variant of same product; allocate replacement after successful inspection (CR-004) |
| Refunds and allocation | Pending committed refunds count toward limit; original net purchase values and deterministic allocation/rounding (CR-005) |
| Guest cart | Idempotent merge, revalidation and customer notice; no reservation from merge (CR-006) |
| Authorization | Deny by default, resource-scoped access; no unrestricted self-escalation (CR-007) |
| Reporting | Distinguish sales, collection, settlement and recognized adjustments (CR-008) |

Original policy examples include area-based delivery fees, standard request window, refund initiation target and
business eligibility rules. Exact values and configurable settings are deliberately not duplicated here; see Section
2.25 and later analysis decisions until Document 03 is approved. Applicable consumer rights cannot be limited by
internal policies.

### 15.2 Business decision and risk registers

Document 19 (`../06-planning/risk-and-decisions.md`, planned) owns the original BD-001–025 business decisions and
BRS-001–012 business risk register, including their original mitigations and impact classifications. Core decisions are
reflected in this BRD's business model, inventory and release boundaries. Principal risk themes are COD refusal,
overselling, sizing returns, fraud, courier delays, incorrect dispatch, duplicate refunds, unauthorized staff actions,
excessive promotion discounts, seasonal stock shortages, customer trust and settlement discrepancies. Their mitigations
rely on verification, accurate information, stock reservation, SKU-based fulfillment, financial controls, access control
and auditability, tracking, escalation and reconciliation. Do not maintain a second complete risk register here. Until
the planned document is approved, Sections 2.29–2.30 of the original transcript remain the source baseline.

### 15.3 Compliance and external dependencies

The source identifies the Bangladesh Digital Commerce Operation Guidelines 2021 and applicable consumer protection,
taxation, payment and data protection requirements as matters for review before commercial launch. No independent legal
review has been performed. Business identity, product and price transparency, privacy, terms, delivery and refund
policies, complaint handling and transaction records are business considerations. Actual legal obligations, merchant
agreements, provider capabilities, tax treatment, data retention and customer rights must be validated for commercial
operation. Payment and courier capability in the portfolio environment is a simulation, not live commercial
authorization.

### 15.4 Change management and content ownership

Changes to business scope, business requirements, priorities, policies or significant business decisions require owner
review and traceable impact analysis before acceptance. Git maintains document history. BRD changes should be linked to
affected Charter objectives, SRS, rules, workflows, RTM and backlog as appropriate. Technical implementation changes
that do not affect business needs need not change this document.

| Information | Authoritative location |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| Project purpose and authorization | [Project Charter](project-charter.md) |
| Business context, personas, product strategy, BREQ, BPR, KPIs and BO-to-BREQ mapping | This BRD |
| BR-001–045, exact operational policy values, glossary | `business-rules.md` (planned) |
| BD-001–025 and BRS-001–012 | `../06-planning/risk-and-decisions.md` (planned) |
| Software requirements and acceptance criteria | `../02-requirements/srs.md` (planned) |
| Downstream requirements traceability | `../02-requirements/traceability-matrix.md` (planned) |
| Detailed use cases, workflows and permissions | `../03-system-analysis/` (planned) |
| Technical contracts | `../04-architecture/` (planned) |
| UI/UX specification and design system | `../05-design/` (planned) |
| Delivery scope, milestone and backlog execution | `../06-planning/` (planned) |

Planned paths identify approved documentation destinations, not claims of existing files.

<a id="section-16-assumptions-limitations"></a>

## 16. Assumptions & Limitations

| Area | Current basis / limitation |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Business identity | Owner-approved hypothetical retailer; no actual client contract or validated operational records |
| Market evidence | Original secondary research with incomplete citation details; not independently reverified |
| Customer evidence | Fictional personas; no primary interviews, usability validation or measured demographics |
| Product and prices | Proposed assortment and hypothetical ranges; no supplier or competitor price survey |
| Finance | Original simulator inputs partially missing; no actual revenue, COGS, taxes, or margin validation |
| Inventory and operations | Single warehouse and simulated staff; no observed operational velocity or delivery service levels |
| Integration | Mock/sandbox payments, mock/manual courier; no actual merchant or courier contracts |
| KPI measurement | Some formulas lack complete calculation definitions, event populations, data collection and tax treatment; reporting design remains pending |
| Compliance | Commercial legal, privacy, taxation, retention and operational review outstanding |
| Specifications | Standalone SRS v1.1, detailed rules, workflows, executable schema, exhaustive API contracts and full high-fidelity designs are not completed by this BRD |

These limitations do not block consolidation of the owner-approved business baseline. They do constrain claims of market
validation, real business performance, implementation completeness and commercial readiness. Any new decisions required
to close gaps must be recorded and approved, rather than inferred as already accepted.

<a id="section-17-document-approval"></a>

## 17. Document Approval

| Item | Status |
| ---------------------------------------- | --------------------------------------- |
| Original Phase 02 business baseline | Approved in source conversation |
| Parent Project Charter | Approved and baselined by project owner |
| BRD blueprint and consolidation strategy | Approved by project owner |
| Reconstructed BRD v1.0 | Approved |
| Owner approval date | Individual date unrecorded |
| Maintenance responsibility | Project Owner / Solo Developer |

Use the BRD for business requirements and [Business Rules & Policies](business-rules.md) for the operating rules that
implement them.

<a id="section-appendix-a-original-source-traceability"></a>

## Appendix A — Original Source Traceability

| Original conversation section | Consolidated destination |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 2.1–2.2 Document information and analysis roadmap | Section 0; original ID retained as reference |
| 2.3 Business definition | Section 1 |
| 2.4 Bangladesh market research | Section 2 |
| 2.5 Competitor analysis | Section 2 |
| 2.6 Brand positioning | Section 3 |
| 2.7 Business model | Section 4 |
| 2.8 Market segmentation | Section 5 |
| 2.9 Customer personas | Section 5 |
| 2.10 Value proposition | Section 3 |
| 2.11 Category strategy | Section 6 |
| 2.12 Product/variant concept | Sections 6, 11; normative rules in Document 03 |
| 2.13 Pricing strategy | Section 6 |
| 2.14 Revenue model and unit economics | Section 7; visible simulator outputs retained |
| 2.15 Business Model Canvas | Section 4 |
| 2.16 SWOT analysis | Section 8 |
| 2.17 Business departments | Section 9 |
| 2.18 Customer journey | Section 10 |
| 2.19 Process inventory | Section 11 |
| 2.20 Business process models | Section 11; detailed workflows in Document 07 |
| 2.21 Order lifecycle | Section 11; canonical states in Document 07 |
| 2.22 Inventory management | Section 11; normative rules in Document 03 |
| 2.23 Return/refund/exchange | Section 11; normative policies in Document 03 |
| 2.24 Business rules (BR-001–045) | Document 03; referenced in Section 15 |
| 2.25 Business policies | Document 03; governance in Section 15 |
| 2.26 Business requirements (BREQ-001–022) | Section 12 |
| 2.27 BO-to-BREQ traceability | Section 13 |
| 2.28 Business KPIs and illustrative targets | Section 14 |
| 2.29 Business risks (BRS-001–012) | Document 19; referenced in Section 15 |
| 2.30 Business decisions (BD-001–025) | Document 19; referenced in Section 15 |
| 2.31 Domain glossary | Document 03; referenced in Section 15 |
| 2.32 Deliverables and limitations | Sections 0, 16, 17 |
| 3.22 Marketing, content and reporting; 3.40–3.44 traceability and release scope | Sections 12–14 |
| 4.45–4.50 and 4.58 analysis decisions / CR-001–008 | Sections 7, 11, 14–15; detailed consolidation in SRS and Document 03 |
| 5 integration decisions | Sections 1, 9, 15–16 |
| 6.5–6.6 Brand positioning and creative direction | Section 3 |
| 7.8–7.10 release strategy and WBS; 7.52 MVP acceptance; 7.53 portfolio deliverables | Sections 12, 14–17 |

All diagrams and derived rationale in this BRD are reconstructed business-level explanations based on the source, not
additional approved requirements or implementation evidence. Where the transcript contains interactive or visual
artifacts not fully serialized to Markdown, the visible text and approved business intent have been preserved without
inventing missing data.
