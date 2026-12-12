# SHAAJ — UI/UX Specification

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-UXD-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Designer / Solo Developer |
| Phase | 06 — UI/UX Design |
| Scope | Storefront, customer account, administration and supporting interfaces |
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

Approval establishes the design specification. Pending implementation choices, permissions, assets and verification
retain their stated status. A documented interface or component does not establish an implemented capability.

## Table of Contents

- [1. Scope and Design Basis](#1-scope-and-design-basis)
  - [1.1 Purpose, audience and authority](#11-purpose-audience-and-authority)
  - [1.2 Users, needs and evidence limits](#12-users-needs-and-evidence-limits)
  - [1.3 Release and access boundaries](#13-release-and-access-boundaries)
- [2. Experience Strategy and Information Architecture](#2-experience-strategy-and-information-architecture)
  - [2.1 Experience principles and brand expression](#21-experience-principles-and-brand-expression)
  - [2.2 Navigation model and sitemaps](#22-navigation-model-and-sitemaps)
  - [2.3 Customer and staff journeys](#23-customer-and-staff-journeys)
- [3. Shared Interaction and Content Rules](#3-shared-interaction-and-content-rules)
  - [3.1 Navigation, forms and application states](#31-navigation-forms-and-application-states)
  - [3.2 Operational tables and contextual actions](#32-operational-tables-and-contextual-actions)
  - [3.3 Confirmation, conflicts and financial feedback](#33-confirmation-conflicts-and-financial-feedback)
- [4. Storefront and Customer Experience](#4-storefront-and-customer-experience)
  - [4.1 Discovery and product evaluation](#41-discovery-and-product-evaluation)
  - [4.2 Cart and checkout](#42-cart-and-checkout)
  - [4.3 Payment result and order confirmation](#43-payment-result-and-order-confirmation)
  - [4.4 Account, tracking and after-sales](#44-account-tracking-and-after-sales)
- [5. Administration Experience](#5-administration-experience)
  - [5.1 Shell, role context and task queues](#51-shell-role-context-and-task-queues)
  - [5.2 Catalog, inventory and order operations](#52-catalog-inventory-and-order-operations)
  - [5.3 Fulfillment, finance and after-sales](#53-fulfillment-finance-and-after-sales)
- [6. Logical View Specifications](#6-logical-view-specifications)
  - [6.1 Customer views](#61-customer-views)
  - [6.2 Administration views](#62-administration-views)
  - [6.3 Supporting views](#63-supporting-views)
- [7. Responsive, Accessible and Localized Experience](#7-responsive-accessible-and-localized-experience)
  - [7.1 Responsive task continuity](#71-responsive-task-continuity)
  - [7.2 Accessibility and localization](#72-accessibility-and-localization)
  - [7.3 Status, feedback and motion](#73-status-feedback-and-motion)
- [8. Design Assurance, Handoff and Governance](#8-design-assurance-handoff-and-governance)
  - [8.1 Usability evaluation plan](#81-usability-evaluation-plan)
  - [8.2 Progressive design and handoff](#82-progressive-design-and-handoff)
  - [8.3 Design decisions and requirement relationships](#83-design-decisions-and-requirement-relationships)
  - [8.4 Open decisions, risks and review triggers](#84-open-decisions-risks-and-review-triggers)
- [References](#references)

## 1. Scope and Design Basis

### 1.1 Purpose, audience and authority

This specification defines the information users need, available interactions, navigation, view states and recovery
behavior for SHAAJ. It guides design, frontend implementation and acceptance review. Design System owns reusable
visual/component contracts; the SRS and Business Rules own required behavior, Authorization owns grants and Workflows
owns state transitions. Backend contracts remain authoritative for data, eligibility and results.

The portfolio models a fictional Bangladesh apparel retailer with synthetic transactions. Design approval establishes
intent; high-fidelity frames, native Figma prototypes, production assets and executed usability/accessibility evidence
remain pending. A logical view may be a route, section, dialog or composition. The 56-view inventory is not a route
map.

### 1.2 Users, needs and evidence limits

| Persona / audience | Need informing the design | Design response |
| --- | --- | --- |
| Nusrat — mobile student shopper | Affordable choices, fit confidence and visible charges | Filter by size/price, use a contextual size guide and show the full payable total |
| Tanvir — mobile/desktop professional | Fast, predictable purchase and delivery visibility | Prominent guest path, focused checkout and authoritative tracking |
| Farzana — mobile family shopper | Delivery reliability, support and clear returns | Readable policies, verified order access and item-level after-sales progress |
| Rafi — mobile occasion shopper | Collection discovery and serviceable delivery | Clear collections/new arrivals and area-specific charge/serviceability |
| Staff — role-specific operations | Accurate task context, exceptions and recoverable commands | Scoped queues, separate business states and explicit high-impact review |

The four customer personas are fictional hypotheses defined in Business Requirements. No primary interviews,
participant study or measured market preference is established. The following design assumptions describe intended
responses to uncertainty; validate them through the tasks in Section 8.1.

| Research area | SHAAJ design decision |
| ---------------------------- | ----------------------------------------------------------------------- |
| Size and fitting uncertainty | Visible size options, measurements and contextual size guide |
| Product discovery | Category, size, color and price filtering |
| Mobile product evaluation | Large images, image zoom and clear gallery navigation |
| Checkout friction | Prominent guest checkout and minimal redundant input |
| Price transparency | Shipping charge and final payable amount before submission |
| Navigation | Clear categories and accessible search |
| Administrative data tables | Search, filters, comparison and contextual row actions |
| Accessibility | Keyboard interaction, sufficient contrast and accessible authentication |

### 1.3 Release and access boundaries

The MVP includes 86 mandatory functional requirements and applicable quality/data/interface obligations. Saved
addresses, configured coupons/campaigns, low-stock threshold identification, dynamic homepage CMS and reporting follow
Should priorities. Wishlist, export and verified-purchase reviews follow Could priorities. Mandatory policy content
and management remain available independently of optional banners/CMS. An operational admin landing shell does not
make analytical dashboards mandatory.

M, S and C in the view records refer to their associated requirement priorities. Mixed views expose only enabled
capabilities. Existing E/R grants retain their approved scope; D decompositions require validation before independent
assignment, and P/absent grants deny. Authorization retains 19 pending action decisions. A visible control, frame or
successful authentication never activates one. Resolve affected mandatory action gaps before enabling that slice; keep
the requirement in scope.

## 2. Experience Strategy and Information Architecture

### 2.1 Experience principles and brand expression

| ID | Principle | Application |
| --- | --- | --- |
| DP-001 | Product-first | Give garment photography and product information the strongest visual hierarchy |
| DP-002 | Clarity over decoration | Use restrained surfaces and motion; avoid ornamental effects |
| DP-003 | Mobile-first | Design the core purchasing task for small screens first |
| DP-004 | Trust by transparency | Expose price, selected-variant availability, delivery and policy conditions |
| DP-005 | Familiarity | Use recognizable shopping and operational interaction patterns |
| DP-006 | Consistency | Reuse semantic tokens, components and shared interaction contracts |
| DP-007 | Error prevention | Identify invalid selections and explain correction before consequential submission |
| DP-008 | User control | Provide eligible edit, review, cancellation and recovery paths |
| DP-009 | Accessibility | Support keyboard, assistive technology and readable reflow |
| DP-010 | Operational efficiency | Use contextual staff tasks and clear data/action hierarchy |

Use a modern editorial, product-first presentation that is refined and approachable. The initial theme is light, with
burgundy accents, warm neutrals and legible ink text. Staff interfaces share foundations while prioritizing neutral
task surfaces and information density. Design System owns exact palette, typography, spacing and token roles.
Moodboards and wordmark direction do not establish approved logo or imagery assets.

### 2.2 Navigation model and sitemaps

Storefront, customer account and staff navigation have separate information contexts. Preserve safe filter and back
navigation state. Use meaningful titles, landmarks and breadcrumbs. Every protected destination still requires current
server-side access checks. The sitemaps organize information, not physical folders or final URLs. Hide deferred
feature entries until enabled; candidate action writes remain denied even where an authorized read projection exists.

```text
SHAAJ Storefront
│
├── Home
│
├── Shop
│   ├── Men
│   │   ├── Panjabi
│   │   ├── Shirts
│   │   ├── T-shirts
│   │   ├── Polo Shirts
│   │   ├── Trousers
│   │   └── Winter Wear
│   │
│   ├── Women
│   │   ├── Saree
│   │   ├── Kurti
│   │   ├── Salwar Kameez
│   │   ├── Tops
│   │   ├── Pants
│   │   └── Winter Wear
│   │
│   ├── Collections
│   ├── New Arrivals
│   ├── Search Results
│   └── Product Details
│
├── Shopping
│   ├── Cart
│   ├── Checkout
│   ├── Payment Result / Recovery
│   └── Order Confirmation
│
├── Account
│   ├── Login / Registration
│   ├── Password Recovery
│   ├── Profile
│   ├── Addresses
│   ├── Order History
│   ├── Order Details
│   └── Returns & Exchanges
│
├── Track Order
│   ├── Verify Order Access
│   └── Order Details
│
└── Information
    ├── About SHAAJ
    ├── Contact & Support
    ├── Delivery Policy
    ├── Return & Exchange Policy
    ├── Privacy Policy
    └── Terms & Conditions
```

```text
SHAAJ Administration
│
├── Overview
│
├── Catalog
│   ├── Products
│   ├── Categories
│   ├── Collections
│   └── Product Variants
│
├── Inventory
│   ├── Stock Overview
│   ├── Receive Stock
│   ├── Stock Adjustments
│   └── Movement History
│
├── Sales
│   ├── Orders
│   ├── Order Details
│   └── Shipments
│
├── After-sales
│   ├── Return Requests
│   ├── Inspections
│   └── Exchanges
│
├── Finance
│   ├── Payments
│   ├── Refunds
│   ├── Settlements
│   └── Reconciliation
│
├── Customers
│
├── Marketing
│   ├── Coupons
│   └── Campaigns
│
├── Content
│   ├── Homepage
│   └── Policy Pages
│
├── Reports
│
└── Administration
    ├── Staff
    ├── Roles & Permissions
    ├── Business Settings
    ├── Privileged Approvals
    └── Audit Logs
```

### 2.3 Customer and staff journeys

#### Purchase journey

```mermaid
flowchart TD
  A[Home, category or search] --> B[Listing]
  B --> C[Product details]
  C --> D{Eligible variant?}
  D -->|No| C
  D -->|Yes| E[Cart]
  E --> F[Checkout: guest or sign in]
  F --> G[Contact, delivery and review]
  G --> H{Server price, stock and address valid?}
  H -->|No| I[Correct or reconfirm]
  I --> G
  H -->|Yes| J[Submit once]
  J --> K{Known committed order?}
  K -->|Unknown| L[Recover same operation]
  L --> K
  K -->|No committed effect confirmed| I
  K -->|Yes| M{Payment method}
  M -->|COD| N[Order received, awaiting verification]
  M -->|Online| O[Provider handoff and verified result]
  N --> P[Authorized tracking]
  O --> P
```

#### Payment recovery

```mermaid
flowchart TD
  A[Provider return or recovery entry] --> B[Retrieve authoritative state]
  B --> C{Verified outcome?}
  C -->|Successful| D[Show verified result]
  C -->|Definitive failure| E{Safe retry and within window?}
  E -->|Yes| F[Offer eligible retry]
  E -->|No| G[Explain recovery or fresh checkout]
  C -->|Unresolved| H[Persistent pending message]
  H --> I[Reconcile, escalate when due]
  I --> B
  C -->|Late or excess| J[Accountable exception resolution]
```

#### Account and guest access

```mermaid
flowchart TD
  A[Account or tracking entry] --> B{Audience}
  B -->|New customer| C[Register and verify email]
  B -->|Registered| D[Login or recovery]
  B -->|Guest tracking| E[Order-specific verification]
  C --> F[Eligible account entry]
  D --> F
  E --> G{Proof valid?}
  G -->|Yes| H[Scoped order view]
  G -->|No| I[Generic recovery or denial]
```

#### After-sales

```mermaid
flowchart TD
  A[Authorized delivered order] --> B[Select item and quantity]
  B --> C{Eligible request?}
  C -->|No| D[Correct or seek exception review]
  C -->|Yes| E[Reason, optional evidence and preference]
  E --> F[Review and submit]
  F --> G[Track review, receipt and inspection]
  G --> H{Eligible resolution}
  H -->|Replacement| I[Conditional until stock allocated]
  H -->|Refund| J[Track obligation and verified result]
  H -->|Dispute| K[Authorized exception review]
```

#### Admin fulfillment

```mermaid
flowchart TD
  A[Authorized task queue] --> B[Order details]
  B --> C[Review and confirm eligible order]
  C --> D[Process and pack]
  D --> E[Book shipment]
  E --> F{Booking known?}
  F -->|Unknown| G[Reconcile before retry]
  F -->|Known| H[Verify actual handover]
  H --> I[Dispatch and track]
  I --> J[Delivery or exception]
```

#### Financial actions and privileged assignment

Refund approval and execution remain separate stages. FIN may perform both under the approved policy; an independent
two-person refund rule is not implied. Privileged role assignment requires a distinct authorized approver. Both flows
require current permissions, resource scope and eligible business state.

```mermaid
flowchart TD
  A[Refund obligation] --> B[Authorized balance and item review]
  B --> C[Commit eligible approved refund]
  C --> D[Execute with stable operation identity]
  D --> E{Verified result?}
  E -->|Yes| F[Show recorded completion and remaining obligation]
  E -->|Unknown| G[Keep obligation visible and reconcile before retry]
```

```mermaid
flowchart TD
  A[Authorized role-assignment request] --> B[Bind target, action and role set]
  B --> C{Distinct authorized approver and valid decision?}
  C -->|No or unresolved| D[Keep pending or deny]
  C -->|Yes| E[Recheck current authority and exact approval binding]
  E --> F[Apply once and show audit reference]
```

## 3. Shared Interaction and Content Rules

### 3.1 Navigation, forms and application states

Every view inherits this contract. View-specific rules refine the applicable behavior; component variants belong to
Design System.

| Concern | Required interaction |
| --- | --- |
| Navigation | Use semantic links for navigation and buttons for operations; preserve meaningful focus and relevant safe state; do not expose protected destinations as authorized actions. |
| Loading | Use a layout-preserving skeleton for known content, or a labelled progress indicator for operations; avoid misleading stale success indicators. |
| Empty | Distinguish no records, no matching filters, unavailable items, and denied access; offer a relevant safe next action. |
| Errors | Associate field errors with their fields; summarize submission errors where useful; maintain recoverable non-secret input; distinguish failure from unknown outcome. |
| Submission | Show in-progress state, prevent accidental duplicate submission and retain operation identity where required; do not auto-replay an irreversible operation after timeout. |
| High-impact action | Review target, amount/quantity, business consequence and reason where applicable; confirmation does not override server authorization, state or transactional guards. |
| Concurrent change | Refresh authoritative data, show the relevant conflict and require reconfirmation when changed amount/state invalidates the previous review. |
| Success | Only show verified committed outcome; distinguish request received, approved, processing and completed. Provide next action and durable reference as applicable. |
| Access | Use audience, ownership, resource, permission and state guards; hide or disable unauthorized actions without implying security is implemented by UI. No secret or sensitive data in error text. |
| Accessibility | Logical headings, names, keyboard access, visible focus, persistent labels, appropriate announcements; mobile layout must preserve functionality. |
| Forms | Group related fields, label required inputs, retain values safely, identify invalid fields and enable correction. Exact required fields and validation rules follow SRS/API/SEC. |
| Tables | Meaningful column headers, bounded server-backed results, contextual actions, labelled horizontal scroll on small screens; no unsafe bulk actions. |

### 3.2 Operational tables and contextual actions

| Element | Specification |
| --------------- | ------------------------------------------------------ |
| Search | Relevant searchable identifiers |
| Filters | Status, date range and domain-specific criteria |
| Sorting | Supported fields with clear sort direction |
| Columns | Task-relevant information |
| Row density | Compact and comfortable variants where needed |
| Pagination | Server-backed bounded results |
| Row actions | Contextual, permission-based |
| Bulk actions | Only safe and approved business operations |
| Empty state | Distinguish no records from no matching results |
| Error state | Retry without losing relevant filters |
| Mobile behavior | Prioritized columns, horizontal scroll where necessary |

| Order | Customer | Order state | Payment position | Method | Total (BDT) |
| --- | --- | --- | --- | --- | --- |
| SH-10001 | Demo Customer A | Pending | Unpaid | COD | ৳1,960 |
| SH-10002 | Demo Customer B | Confirmed | Paid | Online | ৳2,770 |
| SH-10003 | Demo Customer C | Packed | Unpaid | COD | ৳1,490 |
| SH-10004 | Demo Customer D | Shipped | Paid | Online | ৳2,190 |
| SH-10005 | Demo Customer E | Delivered | Collected | COD | ৳890 |

These are synthetic display examples. Order state, payment position and payment method use separate columns; none is
inferred from another. Use natural text wrapping and safe, authorized task actions rather than unrestricted bulk
transitions.

### 3.3 Confirmation, conflicts and financial feedback

Before a destructive or financially significant staff action, show the exact target, quantity/amount, consequence,
reason/evidence where required and an explicit confirm/cancel choice. Confirmation does not supply a missing grant,
resolve an uncertain provider result or bypass state guards. Recheck authoritative eligibility at submission.

A changed price, quantity or state invalidates the previous review where relevant. Show the conflict, preserve safe
input, refresh authoritative values and require renewed consent. A timeout after submission may mean an unknown
outcome; retain the operation reference and recover the same operation. Do not automatically create another order,
booking or refund. Use persistent payment/refund exception panels; short-lived toast feedback is supplementary.

Order acceptance, COD confirmation, verified collection, merchant settlement and refund completion are distinct. Never
show payment success from a browser redirect or label an unknown result as definitive failure. Display exact
server-computed BDT values and historical purchase allocations; frontend previews are not financial authority.

## 4. Storefront and Customer Experience

### 4.1 Discovery and product evaluation

Public navigation should prioritize categories, collections and search. Use a consistent product-card pattern and
product-specific availability. Published zero-stock products may remain visible but cannot be purchased. Product
images are reference-only until approved/appropriately licensed assets exist. Optional campaign storytelling and
popularity signals are gated; static curated featured products are sufficient for the mandatory homepage.

Category, collection and search filters must match the same eligible variant. A black color match on one SKU and size
L on another SKU must not imply a purchasable black/L combination. Preserve supported query state in the URL and
revalidate price/availability at cart and checkout boundaries.

#### Homepage

| Section | Purpose | Priority |
| ---------------------------- | ------------------------------------------------ | -------- |
| Header & navigation | Access categories, search and shopping | Must |
| Hero | Communicate collection and primary shopping path | Must |
| Shop by category | Direct product discovery | Must |
| New arrivals | Display recently published products | Must |
| Featured collection | Curated merchandising | Must |
| Editorial campaign section | Brand storytelling | Should |
| Popular products | Data-based product discovery | Should |
| Trust and policy information | Communicate delivery and exchange conditions | Must |
| Footer | Navigation and business information | Must |

#### Product listing

| Element | Behavior |
| --------------- | -------------------------------------------------------------- |
| Category title | Current browsing context |
| Result count | Number of matching products where available |
| Size filter | Prominent fashion-specific filtering |
| Color filter | Color swatch with accessible color name |
| Price filter | Minimum and maximum price |
| Availability | Show currently purchasable variants |
| Applied filters | Visible, individually removable selections |
| Sorting | Newest, price ascending, price descending |
| Product grid | Consistent imagery, names, prices and availability |
| Pagination | Load more or cursor-based navigation with URL-restorable state |

#### Product detail

| Element | Design requirement |
| -------------------- | ---------------------------------------------------- |
| Product imagery | Multiple viewpoints, model fit and textile close-ups |
| Gallery | Thumbnail navigation and accessible image zoom |
| Product name | Clear readable title |
| Price | Current price and applicable genuine discount |
| Color selection | Visual swatches with text labels |
| Size selection | Visible individual size options |
| Size guide | Measurements, units and fitting instructions |
| Availability | Selected SKU-specific stock state |
| Add to bag | Enabled only for eligible selections |
| Description | Fabric, fit, pattern and care |
| Delivery information | Area-based charges and estimated duration |
| Returns information | Concise policy summary and full policy access |

### 4.2 Cart and checkout

Cart does not reserve stock. The UI presents current server data and reconciles price and availability changes without
implying allocation. Guest cart merging follows CR-006: combine intended quantities, cap to availability, notify on
changes, preserve both original carts on failed merge and do not repeat quantity additions. No forced registration.

| Situation | UX response |
| --------------------- | ----------------------------------------------- |
| Empty cart | Explain empty state and offer browsing |
| Product unavailable | Identify affected item and offer removal |
| Price changed | Highlight previous and current price |
| Insufficient quantity | Update allowed quantity with explanation |
| Guest cart merged | Summarize merged or removed quantities |
| Cart request failed | Retain recoverable cart state and provide retry |

Checkout uses a section-based single page with a desktop form/summary layout and a mobile single column. A collapsible
mobile summary must keep the payable total and changed-price warnings discoverable.

1. Contact: choose guest or sign in; provide required name, email and mobile number.
2. Delivery: district, area, detailed address, authoritative charge and available estimate.
3. Payment: COD or the configured eligible mock/sandbox online method.
4. Review: items, applicable discount, shipping, final payable total and accepted terms version.

Saved-address and coupon controls appear only when their enhancements are enabled. One-time delivery details remain
available. Final stock/price/serviceability checks occur at submission; a quote does not reserve stock. No invented
tax, zone, working-day calendar or delivery promise.

| UX requirement | Expected behavior |
| ------------------------------ | ---------------------------------------------------------------- |
| Form validation | Inline, contextual and field-specific |
| Address selection | Validate serviceability and recalculate the authoritative delivery charge |
| Final amount change | Reconfirmation required |
| Duplicate submit | Processing state; same operation identity preserved |
| Network failure | Explain whether order creation is known or unknown |
| Payment deadline | Show remaining eligibility without promising unsafe auto-release |
| Payment retry | Enabled only when previous outcome is safely resolved |
| Refresh / return from provider | Retrieve authoritative order and payment state |

### 4.3 Payment result and order confirmation

Display order receipt and payment verification as distinct facts. COD receipt means pending staff verification, not
collected or confirmed; unconfirmed COD expires after 24 elapsed hours. Online initiation eligibility is 15 minutes,
not automatic stock release. An unresolved attempt must be reconciled; approved reconciliation cadence and manual
escalation follow BRP (5 and 60 minutes respectively). The browser redirect alone cannot confirm payment. An
unresolved payment must not enable unsafe retry. Late or excess verified funds remain accountable; recovery only if
eligible and all stock can be allocated, otherwise refund resolution; never reopen a terminal cancelled order. Use
persistent status and recovery navigation rather than a transient toast. Notifications are cross-cutting (FR-055) and
failure to send a notification never invalidates a committed order.

### 4.4 Account, tracking and after-sales

Account screens expose own resources only; guest tracking is order-specific and verified. Separate guest proof from
customer and staff sessions. Use account content below; saved addresses are S. Historical snapshots remain unchanged
by ordinary profile edits.

| Section | Content |
| --------------------- | ------------------------------------------------- |
| Account overview | Customer name, recent orders, quick links |
| Personal details | Name, email, mobile number |
| Saved addresses | Address management — Should Have |
| Security | Password change, session-related controls |
| Order history | Order number, date, items, amount and status |
| Order details | Order snapshots, payment and delivery information |
| Returns and exchanges | Eligible requests and resolution tracking |

Customer-facing tracking may simplify internal transitions but may not misrepresent them: placed, confirmed, packed,
shipped and delivered are distinct; payment/refund/shipment labels remain independent. Normal customer cancellation is
limited to eligible pre-packed orders; a shipped order uses delivery exception assistance. Closed fulfillment does not
prohibit an otherwise eligible return. Return/exchange request is item-level; show remaining eligible quantity and
seven elapsed-day standard window from delivery. The preferred replacement is conditional, not reserved at request;
allocation follows successful inspection of returned merchandise, then dispatch if eligible. A refund approval is not
successful reimbursement. Use clear support and exceptional-review pathways without promising outcomes. Evidence
upload must be private; the selected 5 MB per evidence image limit remains; exact formats/count, attachment and
retrieval contracts require review.

## 5. Administration Experience

### 5.1 Shell, role context and task queues

Prioritize operational clarity over marketing visuals. Use role-scoped navigation, task queues, list/detail/forms and
state-dependent actions. MVP overview is an operational entry shell only; metric dashboards and reporting are S. The
following role-oriented information categories do not constitute permissions. System administration does not imply
business or finance access. No new grants are approved here.

| Area | Function |
| ------------------- | --------------------------------------------- |
| Navigation sidebar | Module access according to assigned roles |
| Top bar | Breadcrumb, user identity, relevant utilities |
| Page header | Page title, description and primary action |
| Main content | Tables, forms and operational panels |
| Action required | Pending tasks and operational exceptions |
| Dashboard summaries | Authorized business metrics |
| Notifications | Relevant operational messages, if implemented |

| Role | Relevant information |
| -------------------- | -------------------------------------------------------- |
| Business Owner | Sales, gross profit, performance and oversight |
| Store Manager | Orders, stock, delivery and unresolved operations |
| Catalog Manager | Products, drafts, publication state |
| Inventory Manager | Stock levels, movements and inspection tasks |
| Order Operator | Pending, processing, packed and dispatch queues |
| Customer Support | Open complaints and return requests |
| Finance Operator | Collections, refund obligations and settlements |
| System Administrator | Staff accounts, security events and privileged approvals |

Marketing staff use only their authorized promotion/banner/moderation surfaces when the corresponding enhancement is
enabled. The role-oriented information list is a navigation aid; Authorization owns each actual action and field
projection.

### 5.2 Catalog, inventory and order operations

Product editor sections: basic information (name, code, description, fabric, fit, care), organization (category and
collections), media (primary image, gallery, alt text, order), pricing, variants (size/color/SKU), size guide (units
and measurements) and search appearance (slug, title, description preview). Save draft and validate/publish
separately. Publication may be valid at zero stock; stock updates only through dedicated inventory actions.

Inventory detail separates sellable on-hand, reserved and available; preview resulting balance for
receiving/adjustment with reason and cost as applicable. Preview is not authoritative. Verify actual committed balance
and ledger movement; no negative available quantity, no duplicate movement, no sellable restoration before successful
inspection. Order detail shows immutable items and totals, allowed address/contact, allocation, payment attempts,
shipments, timeline and permitted audit context. Present next eligible action, not all theoretically possible actions.
A packed cancellation requires manager authority, no handover and resolved booking; it is not a customer action.
Courier booking is not dispatch; verify physical handover separately.

### 5.3 Fulfillment, finance and after-sales

| Screen | Essential information |
| ------------------ | -------------------------------------------------------------------------- |
| Payments | Order, provider, payment attempt, reference, amount and verification |
| Refund obligations | Reason, eligible amount, authorization and outstanding amount |
| Refund execution | Original transaction, previous refunds, remaining balance and result |
| Settlements | Courier/provider reference, collected, fees, received and difference |
| Reconciliation | Unknown payment, duplicate genuine payment, mismatch and unresolved refund |

| Workflow | Interface sequence |
| ------------------ | ----------------------------------------------------------------- |
| Publish product | Products → Edit → Validate → Publish |
| Receive stock | Inventory → Select SKU → Quantity and cost → Review → Receive |
| Adjust stock | SKU details → Adjustment → Reason → Balance preview → Confirm |
| Confirm COD | Pending orders → Review contact → Verify → Confirm |
| Fulfill order | Confirmed → Processing → Packing review → Packed |
| Dispatch | Packed order → Shipment booking → Verify handover → Dispatch |
| Resolve return | Requests → Eligibility review → Approve → Receive → Inspect |
| Execute exchange | Inspected return → Eligible variant → Reserve → Dispatch |
| Process refund | Refund obligation → Balance check → Approve → Execute → Reconcile |
| Manage permissions | Staff details → Role assignment → Required approval → Apply |

Refund UI separates obligation, approval, execution, committed pending amount, successful refund and remaining
balance. Exact money uses BDT minor-unit arithmetic; UI displays server-computed original net item allocations and
applicable shipping. Never infer refund success from a submitted action. Delivery, verified COD collection and
merchant settlement remain distinct. Reports use Asia/Dhaka period boundaries and later adjustments rather than
overwriting history (CR-008). High-impact commands require explicit confirmation. Privileged role assignments also
require independent
owner-authorized approval; this does not add a two-person refund rule. No bulk operation bypasses these constraints.

## 6. Logical View Specifications

The catalog contains 22 customer, 26 administration and eight supporting views. Each record defines audience/entry,
content, layout/navigation, feature-specific states and recovery, constraints and verification references. Shared
loading, empty, success, error, responsive and accessibility rules apply to every relevant view. The record's exact
field names and responses are governed by API Design; listed operations are design dependencies, not evidence of an
implemented route or a granted action.

Protected views require current audience/account/session, applicable staff MFA, explicit action and resource/field
scope. Customer data is own-resource only; verified guest authority is exact-order only. Staff list, detail, nested
resource and attachment reads require their own validated projection. Recheck these conditions after revocation and on
replay. The server also enforces business eligibility and transaction guards.

### 6.1 Customer views

| View | Title | Release priority |
| --- | --- | --- |
| [UI-C-001](#ui-c-001) | Homepage | M + S |
| [UI-C-002](#ui-c-002) | Category listing | M |
| [UI-C-003](#ui-c-003) | Collection listing | M |
| [UI-C-004](#ui-c-004) | Search results | M |
| [UI-C-005](#ui-c-005) | Product details | M + C |
| [UI-C-006](#ui-c-006) | Cart | M |
| [UI-C-007](#ui-c-007) | Checkout | M + S |
| [UI-C-008](#ui-c-008) | Payment result | M |
| [UI-C-009](#ui-c-009) | Order confirmation | M |
| [UI-C-010](#ui-c-010) | Login | M |
| [UI-C-011](#ui-c-011) | Registration | M |
| [UI-C-012](#ui-c-012) | Password recovery | M |
| [UI-C-013](#ui-c-013) | Customer account | M |
| [UI-C-014](#ui-c-014) | Addresses | S |
| [UI-C-015](#ui-c-015) | Order history | M |
| [UI-C-016](#ui-c-016) | Order details | M |
| [UI-C-017](#ui-c-017) | Guest tracking | M |
| [UI-C-018](#ui-c-018) | Return / exchange | M |
| [UI-C-019](#ui-c-019) | Wishlist | C |
| [UI-C-020](#ui-c-020) | About | M context |
| [UI-C-021](#ui-c-021) | Contact & support | M |
| [UI-C-022](#ui-c-022) | Policy pages | M |

#### UI-C-001

| View contract | Specification |
| --- | --- |
| Title | Homepage |
| Release priority | M + S. |
| Audience and entry | Guest or customer; public landing or logo navigation. |
| Content and interaction | Header/search/cart; static or configured hero, categories, arrivals and featured products; footer policy links. |
| Layout and navigation | Lead with editorial image and one shop action; category cards, arrivals and curated products follow; footer and search remain reachable. |
| States and recovery | Failed product feed retains navigation and retry; no published items shows browsing guidance; test keyboard entry into listing and imagery alternatives. |
| Constraints and exceptions | No auto carousel; no analytics-based popularity promise or dynamic campaign editing in MVP; preserve image alternatives. |
| Related use cases | UC-004, UC-015. |
| Requirement / verification references | FR-009, 094; UXD-009; responsive/image performance. |
| Logical API dependencies | [API-019](../04-architecture/api-design.md#api-019), [API-022](../04-architecture/api-design.md#api-022), [API-024](../04-architecture/api-design.md#api-024), [API-027](../04-architecture/api-design.md#api-027), [API-028](../04-architecture/api-design.md#api-028) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-002

| View contract | Specification |
| --- | --- |
| Title | Category listing |
| Release priority | M. |
| Audience and entry | Shopper; category navigation or breadcrumb. |
| Content and interaction | Category heading, results count if available, filters (size/color/price/availability/category), sorting and product cards. |
| Layout and navigation | Heading and breadcrumb above filter summary, sort and cards; desktop filter sidebar, mobile drawer; choose product or clear filters. |
| States and recovery | Invalid query values recover without losing valid filters; empty match shows removable filters; back from PDP restores listing state. |
| Constraints and exceptions | URL-restorable query, remove chips, mobile drawer; invalid filters and no-match state; server-backed paging. |
| Related use cases | UC-004, UC-005. |
| Requirement / verification references | FR-010, 013, 014; UX-TC-001; pagination contract open. |
| Logical API dependencies | [API-019](../04-architecture/api-design.md#api-019), [API-022](../04-architecture/api-design.md#api-022), [API-023](../04-architecture/api-design.md#api-023) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-003

| View contract | Specification |
| --- | --- |
| Title | Collection listing |
| Release priority | M. |
| Audience and entry | Shopper; collection card or link. |
| Content and interaction | Collection description and published product grid; share listing controls. |
| Layout and navigation | Show collection title and description followed by shared listing; choose product or return to shop. |
| States and recovery | Unavailable collection has safe not-found state; empty published collection shows other browsing paths; no draft membership exposure. |
| Constraints and exceptions | Empty or unpublished collection must not expose drafts; membership is not category hierarchy. |
| Related use cases | UC-004, UC-005. |
| Requirement / verification references | FR-011, 013, 014; catalog tests. |
| Logical API dependencies | [API-024](../04-architecture/api-design.md#api-024), [API-025](../04-architecture/api-design.md#api-025) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-004

| View contract | Specification |
| --- | --- |
| Title | Search results |
| Release priority | M. |
| Audience and entry | Shopper; search field submission. |
| Content and interaction | Search query, results and filter/sort state. |
| Layout and navigation | Search query remains editable; results heading, filters and sort follow; open result or revise query. |
| States and recovery | Announce no matches separately from load failure; retry same query and restore filter state after back. |
| Constraints and exceptions | Keep query on retry and back navigation; distinguish no results from network failure. |
| Related use cases | UC-004, UC-005. |
| Requirement / verification references | FR-012–014; UX-TC-001. |
| Logical API dependencies | [API-026](../04-architecture/api-design.md#api-026) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-005

| View contract | Specification |
| --- | --- |
| Title | Product details |
| Release priority | M + C. |
| Audience and entry | Shopper; published product card or direct link. |
| Content and interaction | Gallery, SKU-specific price/availability, fabric/fit/care, visible color and size, size guide, add-to-bag, policy link. |
| Layout and navigation | Desktop gallery and detail columns; mobile gallery then name, price, size/color, availability and add-to-bag; size guide opens accessible dialog or section. |
| States and recovery | Unavailable combination labelled; changing variant updates price/availability; failed add retains selection and retry; archived/unpublished link safe not-found. |
| Constraints and exceptions | Zero stock does not mean unpublished; require eligible variant; optional reviews in later release only. |
| Related use cases | UC-005, UC-006, UC-014. |
| Requirement / verification references | FR-015, 017, 100 (C candidate association); UX-TC-002; AC-001/002. |
| Logical API dependencies | [API-020](../04-architecture/api-design.md#api-020), [API-021](../04-architecture/api-design.md#api-021), [API-031](../04-architecture/api-design.md#api-031) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-006

| View contract | Specification |
| --- | --- |
| Title | Cart |
| Release priority | M. |
| Audience and entry | Guest or customer; bag link or add success. |
| Content and interaction | Line items, variant, current unit price, quantity/remove/clear, subtotal and checkout action. |
| Layout and navigation | Item image/name, SKU attributes, quantity, price, remove and clear; totals and checkout; mobile stacked cards. |
| States and recovery | Show item-specific price/availability conflict, merge summary and retry; cart remains editable, not reserved; checkout blocked until corrected. |
| Constraints and exceptions | No reservation claim; merge notices, unavailable/price change and failure recovery; server-authoritative quantity. |
| Related use cases | UC-006, UC-007. |
| Requirement / verification references | FR-017–022; CR-006; AC-004/005; retry preservation. |
| Logical API dependencies | [API-030](../04-architecture/api-design.md#api-030), [API-031](../04-architecture/api-design.md#api-031), [API-032](../04-architecture/api-design.md#api-032), [API-033](../04-architecture/api-design.md#api-033), [API-034](../04-architecture/api-design.md#api-034), [API-035](../04-architecture/api-design.md#api-035) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-007

| View contract | Specification |
| --- | --- |
| Title | Checkout |
| Release priority | M + S. |
| Audience and entry | Guest or customer; eligible cart checkout. |
| Content and interaction | Guest or sign in; name/email/mobile, district/area/address, delivery, COD/online, review itemized total. |
| Layout and navigation | Single page with contact, delivery, payment and review sections; desktop side summary, mobile collapsible summary plus total near submit; links to policies. |
| States and recovery | Field errors linked to inputs; price/stock conflict focuses summary and asks reconfirmation; unknown submit recovers same identity rather than second order. |
| Constraints and exceptions | Coupon/saved addresses (S) gated; reconfirm changed total; same submission identity; unknown outcome lookup; no unsafe second order. |
| Related use cases | UC-007, UC-008, UC-009. |
| Requirement / verification references | FR-007, 023–031, 032; CR-005; UX-TC-003/004; AC-003–007. |
| Logical API dependencies | [API-029](../04-architecture/api-design.md#api-029), [API-036](../04-architecture/api-design.md#api-036), [API-037](../04-architecture/api-design.md#api-037) |
| Contract or access gate | EP-G09 — post-checkout guest proof |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-008

| View contract | Specification |
| --- | --- |
| Title | Payment result |
| Release priority | M. |
| Audience and entry | Purchaser; configured provider return or order recovery. |
| Content and interaction | Provider handoff and authoritative payment result/recovery view. |
| Layout and navigation | Prominent verified status, order reference when authorized, amount and next step; unresolved status persistent; safe recovery links. |
| States and recovery | A redirect alone never displays paid; refresh authoritative state; no retry during unknown attempt; show support escalation without promising release. |
| Constraints and exceptions | Browser redirect is not proof; unknown ≠ failed; no unsafe retry; deadline is initiation eligibility, escalation not stock release. |
| Related use cases | UC-008, UC-010. |
| Requirement / verification references | FR-032–037, 044; CR-001; UX-TC-005; AC-008–013. |
| Logical API dependencies | [API-041](../04-architecture/api-design.md#api-041), [API-042](../04-architecture/api-design.md#api-042) |
| Contract or access gate | EP-G20 — provider-return verification and recovery |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-009

| View contract | Specification |
| --- | --- |
| Title | Order confirmation |
| Release priority | M. |
| Audience and entry | Purchaser; committed order outcome. |
| Content and interaction | Order reference, immutable totals, status, safe next action and tracking entry. |
| Layout and navigation | Reference, immutable itemized total, payment and order status, delivery estimate if known, tracking action; show next step. |
| States and recovery | Pending COD clearly awaiting verification; online pending separate; notification failure does not invalidate order; no private details without access. |
| Constraints and exceptions | COD received awaiting verification; online awaiting verification if unresolved; do not expose private data without scoped access. |
| Related use cases | UC-007, UC-009, UC-010. |
| Requirement / verification references | FR-029, 030, 047, 055; AC-007/008. |
| Logical API dependencies | [API-037](../04-architecture/api-design.md#api-037), [API-039](../04-architecture/api-design.md#api-039), [API-045](../04-architecture/api-design.md#api-045) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-010

| View contract | Specification |
| --- | --- |
| Title | Login |
| Release priority | M. |
| Audience and entry | Guest; login link or protected route. |
| Content and interaction | Credentials, sign in, logout entry and password recovery. |
| Layout and navigation | Email/password, sign in and recovery; password manager/paste; safe return to shopping or account. |
| States and recovery | Generic failure, rate-limit feedback as permitted; preserve non-secret data; merge result notice; never retain entered password on failure. |
| Constraints and exceptions | Avoid enumeration; preserve intended route only if safe; cart merge on login and session invalidation. |
| Related use cases | UC-002, UC-006. |
| Requirement / verification references | FR-002, 008, 021/022; CR-006; UX-TC-014. |
| Logical API dependencies | [API-004](../04-architecture/api-design.md#api-004), [API-005](../04-architecture/api-design.md#api-005), [API-006](../04-architecture/api-design.md#api-006), [API-035](../04-architecture/api-design.md#api-035) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-011

| View contract | Specification |
| --- | --- |
| Title | Registration |
| Release priority | M. |
| Audience and entry | Guest; registration link. |
| Content and interaction | Email/password registration and verification continuation. |
| Layout and navigation | Email/password fields and requirements, verification continuation and login link; checkout stays available as guest. |
| States and recovery | Invalid fields contextual; generic existing-account response where required by SEC; show verification pending and safe resend only per contract. |
| Constraints and exceptions | Unique email/validation without unnecessary disclosure; no forced registration before checkout. |
| Related use cases | UC-001. |
| Requirement / verification references | FR-001, 003, 007; UI-X-001. |
| Logical API dependencies | [API-001](../04-architecture/api-design.md#api-001), [API-002](../04-architecture/api-design.md#api-002), [API-003](../04-architecture/api-design.md#api-003) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-012

| View contract | Specification |
| --- | --- |
| Title | Password recovery |
| Release priority | M. |
| Audience and entry | Guest or customer; recovery entry. |
| Content and interaction | Recovery request and reset form. |
| Layout and navigation | Request email then token-authorized reset form; password requirements and return to sign in. |
| States and recovery | Generic request acknowledgement; expired/used token provides restart; no secret in displayed error or persisted form. |
| Constraints and exceptions | Generic request acknowledgement; expired/used token recovery; no credentials in links/logs beyond approved mechanism. |
| Related use cases | UC-002. |
| Requirement / verification references | FR-004; security design recovery controls. |
| Logical API dependencies | [API-007](../04-architecture/api-design.md#api-007), [API-008](../04-architecture/api-design.md#api-008) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-013

| View contract | Specification |
| --- | --- |
| Title | Customer account |
| Release priority | M. |
| Audience and entry | Registered customer; account navigation. |
| Content and interaction | Profile, account navigation, password/session controls. |
| Layout and navigation | Overview, personal details form, security and order links; saved addresses link only enabled later. |
| States and recovery | Only own data; profile update does not alter snapshots; reauthentication if required; session expiry offers secure login. |
| Constraints and exceptions | Own resources only; profile update does not mutate historical snapshots; sensitive reauthentication details deferred. |
| Related use cases | UC-003, UC-002, UC-010. |
| Requirement / verification references | FR-005, 008; Authorization; keyboard verification. |
| Logical API dependencies | [API-009](../04-architecture/api-design.md#api-009), [API-013](../04-architecture/api-design.md#api-013), [API-014](../04-architecture/api-design.md#api-014) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-014

| View contract | Specification |
| --- | --- |
| Title | Addresses |
| Release priority | S. |
| Audience and entry | Registered customer; account address link when enabled. |
| Content and interaction | Saved address list, add/edit/delete and selection at checkout if enabled. |
| Layout and navigation | Address list, add/edit/delete forms, selection in checkout when supported; mobile stacked. |
| States and recovery | No saved-address blocker in MVP; field validation, ownership denial, delete confirmation when applicable; checkout retains independent entered address. |
| Constraints and exceptions | Do not imply mandatory saved addresses; one-time delivery address remains available for MVP. |
| Related use cases | UC-003, UC-007. |
| Requirement / verification references | FR-006; checkout regression. |
| Logical API dependencies | [API-015](../04-architecture/api-design.md#api-015), [API-016](../04-architecture/api-design.md#api-016), [API-017](../04-architecture/api-design.md#api-017), [API-018](../04-architecture/api-design.md#api-018) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-015

| View contract | Specification |
| --- | --- |
| Title | Order history |
| Release priority | M. |
| Audience and entry | Registered customer; account order history. |
| Content and interaction | Order list, date, amount and domain status; details links. |
| Layout and navigation | Order cards or table with reference, date, amount, order/payment summaries and details links. |
| States and recovery | No orders vs network error; preserve page state; no cross-customer records; use snapshot totals. |
| Constraints and exceptions | Own order history only; no results vs failed load; use immutable order facts. |
| Related use cases | UC-010. |
| Requirement / verification references | FR-040; ownership tests. |
| Logical API dependencies | [API-038](../04-architecture/api-design.md#api-038) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-016

| View contract | Specification |
| --- | --- |
| Title | Order details |
| Release priority | M. |
| Audience and entry | Authorized customer or verified guest; history/tracking. |
| Content and interaction | Order items, snapshots, totals, payment and shipment states, customer timeline, eligible cancellation and after-sales. |
| Layout and navigation | Items and totals, address where permitted, independent order/payment/shipment labels, progress timeline and available actions. |
| States and recovery | Packed/shipped cannot normal-cancel; show delivery exception help; closed order may still have eligible return; refresh after conflict. |
| Constraints and exceptions | Only eligible pre-pack customer cancellation; closed fulfillment can have eligible returns; delivery failure path/support not cancellation. |
| Related use cases | UC-010, UC-011, UC-012. |
| Requirement / verification references | FR-040, 046, 053, 056, 064; CR-003/004; UX-TC-007. |
| Logical API dependencies | [API-039](../04-architecture/api-design.md#api-039), [API-040](../04-architecture/api-design.md#api-040), [API-042](../04-architecture/api-design.md#api-042), [API-046](../04-architecture/api-design.md#api-046), [API-047](../04-architecture/api-design.md#api-047) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-017

| View contract | Specification |
| --- | --- |
| Title | Guest tracking |
| Release priority | M. |
| Audience and entry | Guest; tracking entry or confirmation link. |
| Content and interaction | Order-specific verification and tracking view after successful proof. |
| Layout and navigation | Verification form before details; after verified scope show only that order and permitted tracking/after-sales entry. |
| States and recovery | Wrong, expired or unauthorized proof gets generic recovery; exact proof mechanism pending; no enumeration or cross-order access. |
| Constraints and exceptions | Order number alone insufficient; generic denial, expired proof and retry limits; do not expose other orders. |
| Related use cases | UC-010, UC-012. |
| Requirement / verification references | FR-041; AUTH/SEC; UX-TC-006. |
| Logical API dependencies | [API-043](../04-architecture/api-design.md#api-043), [API-044](../04-architecture/api-design.md#api-044), [API-045](../04-architecture/api-design.md#api-045) |
| Contract or access gate | EP-G09 — exact order-bound proof |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-018

| View contract | Specification |
| --- | --- |
| Title | Return / exchange |
| Release priority | M. |
| Audience and entry | Authorized purchaser; eligible delivered item. |
| Content and interaction | Eligible item/quantity, request type, reason, optional evidence, preferred variant, review/submit/status. |
| Layout and navigation | Item selection, quantity, reason, type and preferred variant, optional private evidence, review, progress; mobile sequential sections. |
| States and recovery | Window/quantity conflict explains correction; unavailable replacement conditional; private evidence failure recoverable; distinguish approval from completed refund. |
| Constraints and exceptions | Seven elapsed days; overlapping requests consume eligibility; evidence private; conditional exchange only after inspection; refund approved ≠ succeeded. |
| Related use cases | UC-012. |
| Requirement / verification references | FR-056–058, 064; CR-004; UX-TC-007; EP-G03 private evidence contract; selected size limit in Security Design. |
| Logical API dependencies | [API-046](../04-architecture/api-design.md#api-046), [API-047](../04-architecture/api-design.md#api-047) |
| Contract or access gate | EP-G03 — private evidence attachment/retrieval |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-019

| View contract | Specification |
| --- | --- |
| Title | Wishlist |
| Release priority | C. |
| Audience and entry | Registered customer; optional save control or wishlist link. |
| Content and interaction | Save/remove wishlist and empty state for registered customer. |
| Layout and navigation | Saved product cards, remove action, open PDP; empty state. |
| States and recovery | Not visible as operative feature until C release; unavailable product marked, stale product no longer purchasable; ownership denial. |
| Constraints and exceptions | No anonymous protected list or mandatory scope; enable only in approved later release. |
| Related use cases | UC-013. |
| Requirement / verification references | FR-016; v1.2. |
| Logical API dependencies | No finalized operation assigned; see the stated contract gate |
| Contract or access gate | EP-G14 — wishlist contract for its later release |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-020

| View contract | Specification |
| --- | --- |
| Title | About |
| Release priority | M context. |
| Audience and entry | Public visitor; footer/about link. |
| Content and interaction | About brand and customer value proposition, linked to storefront. |
| Layout and navigation | Brand story and value proposition with category/collection CTA; readable editorial hierarchy. |
| States and recovery | Use licensed assets only; no claims of real stores/operations; missing image has alternative and text unaffected. |
| Constraints and exceptions | Use approved identity; no real company or licensed imagery claims; static content sufficient. |
| Related use cases | UC-004, UC-015. |
| Requirement / verification references | FR-009, 094; Information architecture. |
| Logical API dependencies | [API-028](../04-architecture/api-design.md#api-028) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-021

| View contract | Specification |
| --- | --- |
| Title | Contact & support |
| Release priority | M. |
| Audience and entry | Public visitor; support link or order help. |
| Content and interaction | Contact/support information and relevant order-help entry. |
| Layout and navigation | Published contact channels and policy links; entry to verified tracking for order issues. |
| States and recovery | No public order lookup or promised live service; missing published contact details flag content readiness. |
| Constraints and exceptions | No public exposure of protected order details; not a new live chat/ticketing system. |
| Related use cases | UC-015, UC-010. |
| Requirement / verification references | FR-094; scope check. |
| Logical API dependencies | [API-028](../04-architecture/api-design.md#api-028) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

#### UI-C-022

| View contract | Specification |
| --- | --- |
| Title | Policy pages |
| Release priority | M. |
| Audience and entry | Public visitor; footer, checkout or PDP policy link. |
| Content and interaction | Published delivery, returns, privacy and terms with readable hierarchy. |
| Layout and navigation | Readable headings and updated approved content for delivery, returns, privacy, terms; back to context. |
| States and recovery | If policy unavailable show honest failure and retry; never invent terms; preserve checkout data and prevent unreviewed terms being represented as agreed. |
| Constraints and exceptions | Public approved content only; consistent with BRP; commercial claims clearly demo; policy editing handled by UI-A-021. |
| Related use cases | UC-015. |
| Requirement / verification references | FR-094; publication/keyboard tests. |
| Logical API dependencies | [API-028](../04-architecture/api-design.md#api-028) |
| Public/protected access | Published discovery/content is public. Account and order data require own-customer or verified exact-order scope; cart identity does not authorize order access. |

### 6.2 Administration views

| View | Title | Release priority |
| --- | --- | --- |
| [UI-A-001](#ui-a-001) | Staff login | M |
| [UI-A-002](#ui-a-002) | Dashboard | M shell / S analytics |
| [UI-A-003](#ui-a-003) | Product listing | M |
| [UI-A-004](#ui-a-004) | Product editor | M |
| [UI-A-005](#ui-a-005) | Categories | M |
| [UI-A-006](#ui-a-006) | Collections | M |
| [UI-A-007](#ui-a-007) | Variants | M |
| [UI-A-008](#ui-a-008) | Inventory overview | M |
| [UI-A-009](#ui-a-009) | Stock movements | M + S (FR-081 low-stock threshold identification is S) |
| [UI-A-010](#ui-a-010) | Orders | M |
| [UI-A-011](#ui-a-011) | Order details | M |
| [UI-A-012](#ui-a-012) | Shipments | M |
| [UI-A-013](#ui-a-013) | Payments | M |
| [UI-A-014](#ui-a-014) | Refunds | M |
| [UI-A-015](#ui-a-015) | Settlement | M |
| [UI-A-016](#ui-a-016) | After-sales | M |
| [UI-A-017](#ui-a-017) | Customers | M |
| [UI-A-018](#ui-a-018) | Customer details | M + S |
| [UI-A-019](#ui-a-019) | Coupons | S |
| [UI-A-020](#ui-a-020) | Campaigns | S |
| [UI-A-021](#ui-a-021) | Content | M + S |
| [UI-A-022](#ui-a-022) | Reports | S + C |
| [UI-A-023](#ui-a-023) | Staff | M |
| [UI-A-024](#ui-a-024) | Roles | M |
| [UI-A-025](#ui-a-025) | Settings | M |
| [UI-A-026](#ui-a-026) | Audit logs | M |

#### UI-A-001

| View contract | Specification |
| --- | --- |
| Title | Staff login |
| Release priority | M. |
| Audience and entry | Staff; admin entry. |
| Content and interaction | Staff credentials and MFA path, recovery/access-denied state. |
| Layout and navigation | Separate login form and required MFA continuation; accessible credential entry. |
| States and recovery | Generic invalid credentials, inactive account, MFA challenge and safe recovery; no business data pre-auth. |
| Constraints and exceptions | Separate staff and customer audiences; no privileged operation before required MFA; bootstrap/recovery not finalized. |
| Related use cases | UC-016. |
| Requirement / verification references | FR-082, 085; UI-X-002/003; SPIKE-006. |
| Logical API dependencies | [API-010](../04-architecture/api-design.md#api-010), [API-011](../04-architecture/api-design.md#api-011), [API-012](../04-architecture/api-design.md#api-012) |
| Contract or access gate | EP-G08 — staff session/MFA lifecycle |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-002

| View contract | Specification |
| --- | --- |
| Title | Dashboard |
| Release priority | M shell / S analytics. |
| Audience and entry | Authenticated staff; admin entry. |
| Content and interaction | Role-scoped task navigation and permitted operational entry links; later metrics/charts. |
| Layout and navigation | Task-oriented shell with allowed module links and permitted operational queue entry; later role-scoped summary metrics. |
| States and recovery | Empty permitted task list distinguished from denied access; no analytics requests in MVP; inaccessible links absent. |
| Constraints and exceptions | Do not silently grant dashboard data or require FR-095–097 in MVP; recognize sales/collections/settlements separately. |
| Related use cases | UC-016, UC-030. |
| Requirement / verification references | FR-095–097 (S); FR-085;  prose. |
| Logical API dependencies | No finalized operation assigned; see the stated contract gate |
| Contract or access gate | EP-G08 — current staff session; analytics only in its enhancement release |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-003

| View contract | Specification |
| --- | --- |
| Title | Product listing |
| Release priority | M. |
| Audience and entry | Authorized catalog staff; catalog navigation. |
| Content and interaction | Searchable product list, draft/published/archived status, create/edit links. |
| Layout and navigation | Search/filter product table, status, primary create action, contextual edit/archive links. |
| States and recovery | No records vs filter mismatch; failed query retains filters; archive protected historical products rather than deleting them. |
| Constraints and exceptions | Authorized records only; no hard-delete of historical products; contextual row actions. |
| Related use cases | UC-017. |
| Requirement / verification references | FR-065, 073; UX-TC-008. |
| Logical API dependencies | [API-048](../04-architecture/api-design.md#api-048), [API-050](../04-architecture/api-design.md#api-050) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-004

| View contract | Specification |
| --- | --- |
| Title | Product editor |
| Release priority | M. |
| Audience and entry | Authorized catalog staff; create/edit link. |
| Content and interaction | Product fields, categories, media, variant/price/size info, draft and publish actions. |
| Layout and navigation | Sections for basic info, organization, media, pricing, variants, size guide and search appearance; save draft and validate/publish separately. |
| States and recovery | Show field/section publication issues, media failure and stale data; no direct stock editing; retain draft input when safe. |
| Constraints and exceptions | Section-level validation; at least one valid variant, zero stock allowed; no stock overwrite; validated media. |
| Related use cases | UC-017. |
| Requirement / verification references | FR-065, 070–073; UX-TC-008; AC-001. |
| Logical API dependencies | [API-049](../04-architecture/api-design.md#api-049), [API-051](../04-architecture/api-design.md#api-051), [API-052](../04-architecture/api-design.md#api-052), [API-053](../04-architecture/api-design.md#api-053), [API-054](../04-architecture/api-design.md#api-054), [API-068](../04-architecture/api-design.md#api-068) |
| Contract or access gate | EP-G04/05 — media, attributes and price scope |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-005

| View contract | Specification |
| --- | --- |
| Title | Categories |
| Release priority | M. |
| Audience and entry | Authorized staff only; category module. |
| Content and interaction | Category tree, name/slug, parent and status controls as approved. |
| Layout and navigation | Hierarchy and category editor with parent selection and status, approved operations only. |
| States and recovery | Cycle/referenced-record conflict; no inferred create/update/delete grant; preserve tree selection after error. |
| Constraints and exceptions | No cycles; impact/referenced record guards; exact action grants remain candidates. |
| Related use cases | UC-018. |
| Requirement / verification references | FR-066; AUT and API gap. |
| Logical API dependencies | [API-058](../04-architecture/api-design.md#api-058), [API-059](../04-architecture/api-design.md#api-059), [API-060](../04-architecture/api-design.md#api-060) |
| Contract or access gate | Pending category.write grant |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-006

| View contract | Specification |
| --- | --- |
| Title | Collections |
| Release priority | M. |
| Audience and entry | Authorized staff only; collection module. |
| Content and interaction | Collection list/editor, eligible product membership. |
| Layout and navigation | Collection list, editor and product membership picker; separate campaign entry later. |
| States and recovery | Membership changes validated; unpublished product not exposed; unauthorized actions unavailable and server denied. |
| Constraints and exceptions | Many-to-many; distinguish standard collections from campaigns; candidate grants not operative. |
| Related use cases | UC-018, UC-029. |
| Requirement / verification references | FR-067; FR-092 S separately. |
| Logical API dependencies | [API-061](../04-architecture/api-design.md#api-061), [API-062](../04-architecture/api-design.md#api-062), [API-063](../04-architecture/api-design.md#api-063) |
| Contract or access gate | Pending collection.write grant |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-007

| View contract | Specification |
| --- | --- |
| Title | Variants |
| Release priority | M. |
| Audience and entry | Authorized catalog staff; product variants. |
| Content and interaction | Variant SKU, attributes, price and activation. |
| Layout and navigation | Variant list and attribute selection/editor, SKU, price and active flag; link to inventory rather than editing stock. |
| States and recovery | Duplicate SKU/combination, invalid price, historical reference and stale edit conflict shown; preserve recoverable inputs. |
| Constraints and exceptions | Unique SKU and combination; historical references preserved; inventory edit via dedicated actions. |
| Related use cases | UC-017. |
| Requirement / verification references | FR-068–070; AC-002. |
| Logical API dependencies | [API-055](../04-architecture/api-design.md#api-055), [API-056](../04-architecture/api-design.md#api-056), [API-057](../04-architecture/api-design.md#api-057) |
| Contract or access gate | EP-G05 — validated variant/attribute/price decomposition |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-008

| View contract | Specification |
| --- | --- |
| Title | Inventory overview |
| Release priority | M. |
| Audience and entry | Authorized inventory staff; inventory navigation. |
| Content and interaction | SKU balances, receiving/adjustment form, quantity and cost/reason, preview. |
| Layout and navigation | SKU balance list and detail; receive/adjust workflow with quantity, reason, cost as applicable, resulting balance preview and review. |
| States and recovery | Reject negative available stock or concurrent conflict; refresh balance and re-review; repeat submission must not duplicate movement. |
| Constraints and exceptions | On-hand/reserved/available separate; no negative stock; server check concurrency; no sellable restoration before inspection. |
| Related use cases | UC-019, UC-020. |
| Requirement / verification references | FR-074–079; UX-TC-009; AC-003/014/015. |
| Logical API dependencies | [API-064](../04-architecture/api-design.md#api-064), [API-066](../04-architecture/api-design.md#api-066), [API-067](../04-architecture/api-design.md#api-067) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-009

| View contract | Specification |
| --- | --- |
| Title | Stock movements |
| Release priority | M + S (FR-081 low-stock threshold identification is S). |
| Audience and entry | Authorized inventory staff; movement link. |
| Content and interaction | Movement history, reasons, reference and low-stock indicators. |
| Layout and navigation | Chronological ledger with SKU, delta, reference, reason, timestamps and actor if permitted; low-stock indicators only per enabled scope. |
| States and recovery | No destructive edit; filter and retry with context; audit visibility separately authorized; optional low-stock threshold identification not mandatory. |
| Constraints and exceptions | Append-only accountable facts; role-scoped visibility; no direct ledger overwrite. |
| Related use cases | UC-019, UC-020. |
| Requirement / verification references | FR-080/081; audit tests. |
| Logical API dependencies | [API-065](../04-architecture/api-design.md#api-065) |
| Contract or access gate | Pending inventory.movement.read grant and field scope |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-010

| View contract | Specification |
| --- | --- |
| Title | Orders |
| Release priority | M. |
| Audience and entry | Authorized order staff; orders module. |
| Content and interaction | Search/filter orders and operational queues. |
| Layout and navigation | Search/filter and status-specific task queues; open detail for eligible operations. |
| States and recovery | No bulk transition by default; distinguish empty queue and failed query; pending COD vs unresolved online clearly separate. |
| Constraints and exceptions | Only permitted data; pending COD and unresolved online not conflated; no unsafe bulk transition. |
| Related use cases | UC-021, UC-022. |
| Requirement / verification references | FR-042; UX-TC-010. |
| Logical API dependencies | [API-069](../04-architecture/api-design.md#api-069) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-011

| View contract | Specification |
| --- | --- |
| Title | Order details |
| Release priority | M. |
| Audience and entry | Authorized order staff; order detail. |
| Content and interaction | Order snapshots, contact/delivery, allocation, payment, timeline, confirmation/packing/cancellation actions. |
| Layout and navigation | Snapshot items, amounts, permitted contact/address, allocation, attempts, shipment and timeline; next eligible action prominent. |
| States and recovery | Manager-only packed cancellation with resolved booking, no handover and safely reconciled payment outcome; stale state refresh; high-impact dialog reason and evidence; no duplicate effect. |
| Constraints and exceptions | State and permission guards; packed exception manager only, no handover, resolved booking and safely reconciled payment outcome; no refund double submission. |
| Related use cases | UC-021, UC-022, UC-023, UC-011. |
| Requirement / verification references | FR-043–048; CR-001–003; UX-TC-010. |
| Logical API dependencies | [API-070](../04-architecture/api-design.md#api-070), [API-071](../04-architecture/api-design.md#api-071), [API-072](../04-architecture/api-design.md#api-072), [API-073](../04-architecture/api-design.md#api-073), [API-074](../04-architecture/api-design.md#api-074), [API-075](../04-architecture/api-design.md#api-075) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-012

| View contract | Specification |
| --- | --- |
| Title | Shipments |
| Release priority | M. |
| Audience and entry | Authorized fulfillment staff; shipment queue/order detail. |
| Content and interaction | Shipment details, booking, physical handover, tracking, failed delivery/RTO. |
| Layout and navigation | Booking, reference, handover evidence, tracking, failure and RTO details; separate original/return/exchange shipment contexts. |
| States and recovery | Unknown booking requires reconciliation; no repeated booking; handover only after valid allocation; RTO receipt not restock until inspection. |
| Constraints and exceptions | Booking ≠ dispatch; reconcile unknown booking; RTO inspected; no second actual primary outbound dispatch; retain non-cancelled shipment history. |
| Related use cases | UC-023, UC-026. |
| Requirement / verification references | FR-049–054; UX-TC-010; SA-TC-011. |
| Logical API dependencies | [API-076](../04-architecture/api-design.md#api-076), [API-077](../04-architecture/api-design.md#api-077), [API-078](../04-architecture/api-design.md#api-078) |
| Contract or access gate | EP-G11 — delivery exception/RTO commands and authority |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-013

| View contract | Specification |
| --- | --- |
| Title | Payments |
| Release priority | M. |
| Audience and entry | Authorized finance/operation actor within scope; payment queue. |
| Content and interaction | Payment attempts/transactions, verified evidence, exception/recovery queue. |
| Layout and navigation | Order reference, provider attempt, amount, verified transaction and exception; link to reconciliation case. |
| States and recovery | No unverified success/manual overwrite; late and excess payments tracked; hide unauthorized resolution actions; retain unknown state. |
| Constraints and exceptions | No browser/provider unverified success; late/excess payments accountable; finance vs order authority distinct. |
| Related use cases | UC-008, UC-021, UC-024. |
| Requirement / verification references | FR-033–037, 044; CR-001; UI-X-005. |
| Logical API dependencies | [API-079](../04-architecture/api-design.md#api-079), [API-080](../04-architecture/api-design.md#api-080) |
| Contract or access gate | Pending payment-record projection and exception-resolution authority |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-014

| View contract | Specification |
| --- | --- |
| Title | Refunds |
| Release priority | M. |
| Audience and entry | Authorized finance actor; refund queue. |
| Content and interaction | Obligation, item amounts, shipping applicability, prior/committed refunds, remaining cap, approval/execution status. |
| Layout and navigation | Obligation reason, net item allocation, shipping, successful and committed refunds, cap, approval and execution review. |
| States and recovery | If cap changes refresh and reconfirm; failed/unresolved operation remains obligation; do not enable second execution until safe. |
| Constraints and exceptions | High-impact confirmation; no execute without approved obligation; failed/unresolved retained; server cap check. |
| Related use cases | UC-027. |
| Requirement / verification references | FR-039, 063; CR-005; UX-TC-012; SA-TC-013. |
| Logical API dependencies | [API-085](../04-architecture/api-design.md#api-085), [API-086](../04-architecture/api-design.md#api-086), [API-087](../04-architecture/api-design.md#api-087) |
| Contract or access gate | EP-G13 — refund retry/reconciliation and execution identity |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-015

| View contract | Specification |
| --- | --- |
| Title | Settlement |
| Release priority | M. |
| Audience and entry | Authorized finance actor; settlement queue. |
| Content and interaction | COD collections, settlement records, references, fees/received amounts and discrepancies. |
| Layout and navigation | Separate collection and settlement records with reference, collected, fees, received and difference; reconcile within allowed actions. |
| States and recovery | Mismatch stays visible; delivery cannot infer cash received; no overwrite of historical facts; missing evidence blocks completion. |
| Constraints and exceptions | Delivery ≠ collection ≠ settlement; unknown/mismatch remains unresolved; no silent overwrite. |
| Related use cases | UC-024. |
| Requirement / verification references | FR-038; CR-008; UI-X-005. |
| Logical API dependencies | [API-081](../04-architecture/api-design.md#api-081), [API-082](../04-architecture/api-design.md#api-082), [API-083](../04-architecture/api-design.md#api-083), [API-084](../04-architecture/api-design.md#api-084) |
| Contract or access gate | EP-G02 — COD collection distinct from settlement |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-016

| View contract | Specification |
| --- | --- |
| Title | After-sales |
| Release priority | M. |
| Audience and entry | Authorized support/inventory/order/finance actors by action; after-sales queue. |
| Content and interaction | Request queue/detail, eligibility review, receipt, inspection, replacement and outcome. |
| Layout and navigation | Request detail, item eligibility, receipt, inspection, preferred replacement, allocation and refund/closure status. |
| States and recovery | Separate actor grants; disputed inspection and unavailable replacement visible; pending refund not closed; no restock before sellable inspection. |
| Constraints and exceptions | Role action candidates remain denied; stock restored only if sellable; same-product equal-value allocation after inspection. |
| Related use cases | UC-025, UC-026, UC-027. |
| Requirement / verification references | FR-059–064; CR-004; UX-TC-011. |
| Logical API dependencies | [API-088](../04-architecture/api-design.md#api-088), [API-089](../04-architecture/api-design.md#api-089), [API-090](../04-architecture/api-design.md#api-090), [API-091](../04-architecture/api-design.md#api-091), [API-092](../04-architecture/api-design.md#api-092), [API-093](../04-architecture/api-design.md#api-093), [API-094](../04-architecture/api-design.md#api-094), [API-095](../04-architecture/api-design.md#api-095) |
| Contract or access gate | EP-G12 — after-sales exception/resolution and pending action decisions |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-017

| View contract | Specification |
| --- | --- |
| Title | Customers |
| Release priority | M. |
| Audience and entry | Authorized staff; customer module. |
| Content and interaction | Search permitted customer records for legitimate operations. |
| Layout and navigation | Scoped search and minimal result columns; open permitted customer details. |
| States and recovery | No broad export or unrelated search; generic denial and safe retry; avoid exposing contact details unnecessarily. |
| Constraints and exceptions | Masked/minimal information and scope guards; no unrestricted export or enumeration. |
| Related use cases | UC-028. |
| Requirement / verification references | FR-086; BR-045; SEC. |
| Logical API dependencies | [API-096](../04-architecture/api-design.md#api-096) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-018

| View contract | Specification |
| --- | --- |
| Title | Customer details |
| Release priority | M + S. |
| Audience and entry | Authorized staff; customer result. |
| Content and interaction | Permitted customer information, authorized linked records; support notes only if enabled. |
| Layout and navigation | Permitted profile and order/support context; optional support-note editor only in S release. |
| States and recovery | No additional scope from linked record; no silent change of historical snapshots; note error preserves non-secret input. |
| Constraints and exceptions | No finance or unrelated customer data inferred; support notes FR-087 S. |
| Related use cases | UC-028. |
| Requirement / verification references | FR-086/087; privacy and authorization tests. |
| Logical API dependencies | [API-097](../04-architecture/api-design.md#api-097) |
| Contract or access gate | EP-G15 — support-note enhancement contract |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-019

| View contract | Specification |
| --- | --- |
| Title | Coupons |
| Release priority | S. |
| Audience and entry | Authorized marketing actor when S enabled; promotions navigation. |
| Content and interaction | Coupon eligibility, usage, date, activation controls. |
| Layout and navigation | Coupon list, editor for code, dates, eligibility, discount and limits; activate/deactivate. |
| States and recovery | Expired/invalid coupon cannot apply; one per order and nonnegative merchandise; invalid values or conflicts shown before publish. |
| Constraints and exceptions | No enabled MVP coupons; exact money and maximum one coupon when enabled. |
| Related use cases | UC-029. |
| Requirement / verification references | FR-090/091; CR-005; v1.1. |
| Logical API dependencies | [API-108](../04-architecture/api-design.md#api-108), [API-109](../04-architecture/api-design.md#api-109), [API-110](../04-architecture/api-design.md#api-110) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-020

| View contract | Specification |
| --- | --- |
| Title | Campaigns |
| Release priority | S. |
| Audience and entry | Authorized marketing actor when S enabled; campaign navigation. |
| Content and interaction | Campaign editor and featured collections. |
| Layout and navigation | Campaign list/editor, featured collection and scheduling controls within contract. |
| States and recovery | Do not equate ordinary collections with marketing campaign; time/eligibility conflicts explained; no MVP campaign access. |
| Constraints and exceptions | Separate campaign management from mandatory ordinary collection management; free delivery campaign deferred. |
| Related use cases | UC-029. |
| Requirement / verification references | FR-092; v1.1. |
| Logical API dependencies | [API-111](../04-architecture/api-design.md#api-111), [API-112](../04-architecture/api-design.md#api-112), [API-113](../04-architecture/api-design.md#api-113) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-021

| View contract | Specification |
| --- | --- |
| Title | Content |
| Release priority | M + S. |
| Audience and entry | Authorized policy/content actor; content navigation. |
| Content and interaction | Mandatory policy/content management; later homepage banners and featured content. |
| Layout and navigation | Separate mandatory policy editing/publication area from S homepage/banner management; draft/published distinction and preview as proposed. |
| States and recovery | Exact publish grant/endpoint pending; no candidate action enabled; validation errors remain in context; public view uses published content. |
| Constraints and exceptions | Separate FR-094 from FR-093; policy role approved narrowly, publish decomposition and endpoint unresolved. |
| Related use cases | UC-029, UC-015. |
| Requirement / verification references | FR-094 M, 093 S; AUT and API gap. |
| Logical API dependencies | [API-114](../04-architecture/api-design.md#api-114), [API-115](../04-architecture/api-design.md#api-115), [API-116](../04-architecture/api-design.md#api-116) |
| Contract or access gate | EP-G01 — mandatory policy administration; listed banner operations are S only |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-022

| View contract | Specification |
| --- | --- |
| Title | Reports |
| Release priority | S + C. |
| Audience and entry | Authorized report viewer when S enabled; report navigation. |
| Content and interaction | Date/status filters, recognized sales/discounts/refunds/COGS, inventory and permitted CSV later. |
| Layout and navigation | Date/status filters, recognized sales and inventory summaries, accessible table alongside charts; CSV only C. |
| States and recovery | Empty period vs unavailable data; timezone and metric definitions visible; no inferred settlement; scoped export only if enabled. |
| Constraints and exceptions | Asia/Dhaka ranges, later adjustments, sales vs collections/settlement; report/export scoped and release gated. |
| Related use cases | UC-030. |
| Requirement / verification references | FR-095–097 S, 098 C; CR-008. |
| Logical API dependencies | [API-117](../04-architecture/api-design.md#api-117), [API-118](../04-architecture/api-design.md#api-118), [API-119](../04-architecture/api-design.md#api-119), [API-120](../04-architecture/api-design.md#api-120) |
| Contract or access gate | EP-G18 — scoped reporting and separately authorized export |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-023

| View contract | Specification |
| --- | --- |
| Title | Staff |
| Release priority | M. |
| Audience and entry | Authorized admin; staff navigation. |
| Content and interaction | Staff list, activation/deactivation and authorized role entry. |
| Layout and navigation | List and account creation/activation/deactivation forms; role assignments link to separate workflow. |
| States and recovery | Confirm high-impact change; revocation enforced server-side; no self-escalation; denied or stale change refreshes state. |
| Constraints and exceptions | Revocation applies server-side; cannot grant self privilege; no arbitrary permissions. |
| Related use cases | UC-031. |
| Requirement / verification references | FR-083–085; UX-TC-013. |
| Logical API dependencies | [API-098](../04-architecture/api-design.md#api-098), [API-099](../04-architecture/api-design.md#api-099), [API-100](../04-architecture/api-design.md#api-100) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-024

| View contract | Specification |
| --- | --- |
| Title | Roles |
| Release priority | M. |
| Audience and entry | Authorized admin/approver only; roles module. |
| Content and interaction | Predefined role assignments, restricted approval request/review, audit context. |
| Layout and navigation | Predefined roles, current assignments and restricted request review entry; show approval requirement. |
| States and recovery | No unrestricted permission editor or self-approval; unresolved grant stays denied; stale approval cannot apply revoked authority. |
| Constraints and exceptions | Independent owner-authorized approval; exact bootstrap/approver action unresolved; UI not an authority. |
| Related use cases | UC-031. |
| Requirement / verification references | FR-084/085; CR-007; UI-X-004. |
| Logical API dependencies | [API-101](../04-architecture/api-design.md#api-101), [API-102](../04-architecture/api-design.md#api-102), [API-106](../04-architecture/api-design.md#api-106), [API-107](../04-architecture/api-design.md#api-107) |
| Contract or access gate | EP-G07 — independent approval decision/application lifecycle |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-025

| View contract | Specification |
| --- | --- |
| Title | Settings |
| Release priority | M. |
| Audience and entry | Authorized settings actor; settings navigation. |
| Content and interaction | Supported delivery/business configuration fields, current values, validation and confirm. |
| Layout and navigation | Grouped supported delivery and business settings with current value, units, validation and confirmation. |
| States and recovery | Zone, calendar and bounds not invented; fixed policies not editable; refresh concurrent values; no access beyond grants. |
| Constraints and exceptions | Only authorized configurable values; fixed policies not editable by implication; exact zone/calendar/ranges open. |
| Related use cases | UC-031, UC-023. |
| Requirement / verification references | FR-049, 089; BRP configuration register. |
| Logical API dependencies | [API-103](../04-architecture/api-design.md#api-103), [API-104](../04-architecture/api-design.md#api-104) |
| Contract or access gate | EP-G06 — serviceability configuration and scoped setting reads |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

#### UI-A-026

| View contract | Specification |
| --- | --- |
| Title | Audit logs |
| Release priority | M. |
| Audience and entry | Authorized audit viewer; audit navigation. |
| Content and interaction | Searchable audit/activity history, filter and permitted record detail. |
| Layout and navigation | Filters and bounded searchable activity table; detail for permitted reference, actor, timestamp and reason. |
| States and recovery | Redact secrets, no destructive edit; denied resource generic; no export implied; failed query retains filters. |
| Constraints and exceptions | Redact secrets; no destructive edit or unrestricted export; scope-sensitive access. |
| Related use cases | UC-032. |
| Requirement / verification references | FR-088, 099; AUTH/SEC. |
| Logical API dependencies | [API-105](../04-architecture/api-design.md#api-105) |
| Staff access | Authorize each requested action and data projection against Authorization. P and absent grants deny; D is not independently assigned until validated. A mixed read/write view does not share one blanket grant. |

### 6.3 Supporting views

| View | Title | Release priority |
| --- | --- | --- |
| [UI-X-001](#ui-x-001) | Email verification | M |
| [UI-X-002](#ui-x-002) | Staff MFA setup | M |
| [UI-X-003](#ui-x-003) | Staff MFA challenge | M |
| [UI-X-004](#ui-x-004) | Privileged approval review | M |
| [UI-X-005](#ui-x-005) | Reconciliation case details | M |
| [UI-X-006](#ui-x-006) | Session expired / access denied | M |
| [UI-X-007](#ui-x-007) | System unavailable / maintenance | M support |
| [UI-X-008](#ui-x-008) | Data privacy request handling | M support / unresolved action |

#### UI-X-001

| View contract | Specification |
| --- | --- |
| Title | Email verification |
| Release priority | M. |
| Audience and entry | Registered applicant; verification continuation/link. |
| Content and interaction | Verification result and safe resend/continue action. |
| Layout and navigation | Verification result and approved resend/continue; sign-in or safe return. |
| States and recovery | Expired/invalid/used token state; no enumeration; retry only per SEC policy. |
| Constraints and exceptions | Expired/invalid/repeated token feedback, no account enumeration. |
| Related use cases | UC-001. |
| Requirement / verification references | FR-003; security policy. |
| Logical API dependencies | [API-002](../04-architecture/api-design.md#api-002), [API-003](../04-architecture/api-design.md#api-003) |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-002

| View contract | Specification |
| --- | --- |
| Title | Staff MFA setup |
| Release priority | M. |
| Audience and entry | Required staff; authorized enrollment continuation. |
| Content and interaction | MFA enrollment instruction and confirmation for required staff. |
| Layout and navigation | Explain setup, protected enrollment secret and accessible confirmation; exit to challenge when complete. |
| States and recovery | No privileged session until required MFA; recovery/bootstrap contract unresolved; no secret logged or copied into error state. |
| Constraints and exceptions | Do not expose secret outside authorized enrollment; recovery/bootstrap procedure open. |
| Related use cases | UC-016. |
| Requirement / verification references | FR-082, 085; SPIKE-006. |
| Logical API dependencies | [API-012](../04-architecture/api-design.md#api-012) |
| Contract or access gate | EP-G08 — enrollment/reset authority and bootstrap |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-003

| View contract | Specification |
| --- | --- |
| Title | Staff MFA challenge |
| Release priority | M. |
| Audience and entry | Required staff; login challenge. |
| Content and interaction | MFA challenge with accessible code entry, paste and retry guidance. |
| Layout and navigation | Labelled code field, paste support and submit; safe recovery link only if approved. |
| States and recovery | Invalid/expired code, throttling and session expiry; no bypass; clear secrets after submission as appropriate. |
| Constraints and exceptions | No protected actions before successful assurance; error/retry limits; never log codes. |
| Related use cases | UC-016. |
| Requirement / verification references | FR-085; UX-TC-013. |
| Logical API dependencies | [API-011](../04-architecture/api-design.md#api-011) |
| Contract or access gate | EP-G08 — restricted challenge/recovery scope |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-004

| View contract | Specification |
| --- | --- |
| Title | Privileged approval review |
| Release priority | M. |
| Audience and entry | Authorized independent approver; privileged request review. |
| Content and interaction | Privileged assignment request, requested role, proposer, decision and audit reference. |
| Layout and navigation | Requested role, target, proposer, evidence, authority and review outcome; audit reference. |
| States and recovery | Exact approver action pending; no self-approval or provisional execution; revoked/stale request denied. |
| Constraints and exceptions | No self-approval; actor authority candidate not granted; approval workflow unresolved. |
| Related use cases | UC-031. |
| Requirement / verification references | FR-084/085; CR-007; AUT. |
| Logical API dependencies | [API-101](../04-architecture/api-design.md#api-101), [API-106](../04-architecture/api-design.md#api-106), [API-107](../04-architecture/api-design.md#api-107) |
| Contract or access gate | EP-G07 — independent decision authority remains unresolved |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-005

| View contract | Specification |
| --- | --- |
| Title | Reconciliation case details |
| Release priority | M. |
| Audience and entry | Authorized reconciliation actor; payment/refund/shipment exception queue. |
| Content and interaction | Reconciliation case evidence, attempt/reference, known/unknown state, permitted resolution action. |
| Layout and navigation | Case evidence, references and known/unknown state, investigation and approved resolution controls. |
| States and recovery | No unsafe retry or manual fabricated success; retain unknown; candidate write actions denied; conflict refresh. |
| Constraints and exceptions | No unsafe manual success/overwrite/retry; exact action permissions unresolved. |
| Related use cases | UC-008, UC-023, UC-024, UC-027. |
| Requirement / verification references | FR-034–039, 044, 054, 063; CR-001/005. |
| Logical API dependencies | [API-080](../04-architecture/api-design.md#api-080), [API-083](../04-architecture/api-design.md#api-083), [API-084](../04-architecture/api-design.md#api-084), [API-087](../04-architecture/api-design.md#api-087) |
| Contract or access gate | EP-G11/13 — courier/refund recovery; candidate actions remain denied |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-006

| View contract | Specification |
| --- | --- |
| Title | Session expired / access denied |
| Release priority | M. |
| Audience and entry | Any protected audience; expired session or denied request. |
| Content and interaction | Session expiry and access-denied recovery. |
| Layout and navigation | Distinguish login-required from authorization denial; safe navigation and reauthentication if appropriate. |
| States and recovery | Do not reveal resource existence; preserve only safe context; do not replay irreversible action automatically. |
| Constraints and exceptions | Differentiate login required from denied; avoid leaking protected resource existence; safe retry/re-auth. |
| Related use cases | UC-002, UC-010, UC-016, UC-031. |
| Requirement / verification references | FR-008, 085; NFR-006–016; SEC. |
| Logical API dependencies | [API-005](../04-architecture/api-design.md#api-005), [API-006](../04-architecture/api-design.md#api-006) |
| Contract or access gate | EP-G08 — audience-correct logout/session contract |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-007

| View contract | Specification |
| --- | --- |
| Title | System unavailable / maintenance |
| Release priority | M support. |
| Audience and entry | Any audience; service unavailability. |
| Content and interaction | Unavailable/maintenance message, retry or safe exit. |
| Layout and navigation | Plain-language unavailable state, safe retry, return or support information if published. |
| States and recovery | No false transaction failure; route to outcome lookup after recovery; no stack traces or secrets. |
| Constraints and exceptions | Do not assert order failure on network timeout; no stack trace or secret. |
| Related use cases | UC-007, UC-008, UC-023, UC-027. |
| Requirement / verification references | NFR-027; reliability requirements; operational review. |
| Logical API dependencies | No finalized operation assigned; see the stated contract gate |
| Contract or access gate | Global error/recovery projection; health endpoints are infrastructure diagnostics, not a customer troubleshooting API |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

#### UI-X-008

| View contract | Specification |
| --- | --- |
| Title | Data privacy request handling |
| Release priority | M support / unresolved action. |
| Audience and entry | Authorized privacy actor; approved privacy workflow if available. |
| Content and interaction | Privacy request intake/review and authorized anonymization status. |
| Layout and navigation | Request intake/review and anonymization outcome; record scope, reason and retained facts. |
| States and recovery | No direct delete of financial/history data; candidate actor and route unresolved; deny writes until approved. |
| Constraints and exceptions | No destructive delete of transaction facts; exact scope, route and actor grant unresolved; deny until approved. |
| Related use cases | UC-028, UC-031. |
| Requirement / verification references | DR/privacy and BRP retention; AUT/SEC; EP gap. |
| Logical API dependencies | No finalized operation assigned; see the stated contract gate |
| Contract or access gate | Privacy actor, intake/decision/anonymization operation and record scope remain unresolved |
| Supporting-context access | Use only the required challenge, resource or operational context. This view does not establish a new actor grant or universal recovery authority. |

## 7. Responsive, Accessible and Localized Experience

### 7.1 Responsive task continuity

Use content-driven breakpoints and the nine design-verification widths: 320, 360, 390, 640, 768, 1024, 1280, 1440 and
1920 px. Data tables may scroll inside labelled regions; the page itself must reflow. Sticky controls must not cover
focus, errors or payable totals. Final geometry requires actual content and browser validation.

Grid columns, gutter values and container geometry are defined in
[Design System](design-system.md#3-layout-and-responsive-composition).

| Component | Mobile | Tablet | Desktop |
| ---------------- | ----------------------------- | ------------------- | ---------------------------- |
| Header | Compact, drawer navigation | Compact navigation | Full navigation |
| Hero | Stacked image and copy | Stacked or split | Editorial split layout |
| Product grid | 2 columns; one-column fallback at 320 px | 3 columns | 4 columns |
| Filters | Full-height drawer | Drawer or sidebar | Sidebar |
| PDP | Gallery above product details | Stacked or split | Two-column layout |
| Cart | Single column | Flexible columns | Items and summary columns |
| Checkout | Single column | Flexible summary | Two-column form and summary |
| Account | Compact navigation | Adaptive navigation | Sidebar |
| Admin navigation | Drawer | Collapsed sidebar | Expanded sidebar |
| Admin forms | Single column | Mixed layout | Two-column where appropriate |
| Admin tables | Prioritized data and scroll | Adaptive columns | Full task-oriented table |

Use content-driven breakpoints. Test at all nine widths; verify no unintended page-level horizontal scrolling,
keyboard focus not covered by sticky UI, readable product cards at 320 px (single-column fallback allowed), and
task-essential table data available on small screens. Use desktop form/summary columns for checkout and mobile
collapsible summary; do not hide payable total or errors. Layout values are design baselines, not tested measurements.

### 7.2 Accessibility and localization

NFR-024 targets WCAG 2.2 AA storefront; NFR-025 requires keyboard navigation for core shopping/admin workflows. Apply
accessibility principles to admin without falsely claiming formal admin conformance. The 44 × 44 px project touch
target is preferred, distinct from WCAG AA minimum target-size criteria. Normal text 4.5:1, large text 3:1, essential
control contrast 3:1 where applicable. These are targets, not conformance results. Selected contrast calculations
belong in [Design System](design-system.md); verify actual rendered text, focus, overlays and imagery in browser.
Implementation accessibility evidence is pending. English UI with Bengali Unicode/font support; do not imply a full
Bangla localization release. BDT formatting and Asia/Dhaka business time; show exact server-authoritative money and
time-based eligibility, not client-clock guesses.

| Area | Design specification |
| -------------------------- | ---------------------------------------------------- |
| Normal text contrast | Minimum 4.5:1 |
| Large text contrast | Minimum 3:1 |
| Essential control contrast | Minimum 3:1 where applicable |
| Mobile touch targets | Project target 44 × 44 px |
| Keyboard focus | Clearly visible and not obscured |
| Keyboard navigation | Logical order and operable controls |
| Dialogs | Focus management, escape handling and return focus |
| Forms | Persistent labels, helper text and accessible errors |
| Product images | Meaningful alt text |
| Color swatches | Text label and selected state |
| Icons | Accessible names for icon-only actions |
| Tables | Semantic headers and row relationships |
| Live updates | Appropriate accessible announcements |
| Reduced motion | User preference respected |
| Authentication | Password managers and paste supported |
| Zoom and reflow | Core functionality preserved without content loss |

| Component | Expected behavior |
| --------------- | ------------------------------------------------------------ |
| Button | Native semantics, meaningful accessible name |
| Select | Keyboard selection and accessible option labels |
| Combobox | Searchable options, active option announcement |
| Tabs | Appropriate keyboard interaction and selected state |
| Drawer | Focus managed within modal boundaries |
| Image gallery | Keyboard-operable controls and accessible image alternatives |
| Tooltip | Not the sole source of essential information |
| Toast | Accessible announcement without stealing focus |
| Filter controls | Clear checked/selected state |
| Size selector | Single-select semantics and unavailable-state announcement |
| Data table | Proper row and column associations |

Proposed verification: keyboard-only end-to-end shopping and admin workflows; focus visibility/return focus and no
traps outside intended modal; accessible names, error association, live updates, color-independent status, text
zoom/reflow; screen reader review of size selector, gallery, tables, MFA and checkout; automated axe checks plus
manual review. Preserve password manager and code paste support. Define actual browser/device/AT matrix in test plan
and validate after implementation. Do not claim automated checks alone establish WCAG compliance.

The preferred project mobile target is 44 × 44 CSS px.
[WCAG target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) defines a 24 × 24
CSS px AA minimum with specified exceptions; do not substitute either number for the complete criterion. Preserve
semantic controls, keyboard alternatives for drag/reorder, usable authentication and visible, unobscured focus.
Pattern and criterion references are listed at the end of this document.

### 7.3 Status, feedback and motion

#### Domain status presentation

| Status | Domain | Visual treatment |
| ----------------- | -------------- | --------------------------------- |
| Pending | Order | Neutral |
| Confirmed | Order | Information |
| Processing | Order | Information |
| Packed | Order | Information |
| Shipped | Order | Information |
| Delivered | Order | Success |
| Cancelled | Order | Danger / neutral terminal |
| Unpaid | Payment | Neutral |
| Paid | Payment | Success |
| Unresolved | Payment | Warning |
| Refund processing | Refund | Information |
| Refunded | Refund | Success |
| Low stock | Inventory | Warning |
| Out of stock | Inventory | Neutral with clear unavailability |
| Rejected | Return request | Danger / neutral terminal |

The table is a selected presentation mapping, not an exhaustive status enum. WFS governs all states. For unresolved
payment/refund or failed delivery/RTO, display a contextual warning and recovery action only if eligible; do not map a
refund or settlement status to an order state. For denied access show secure recovery rather than a resource-specific
error. Color is supplemental to text and accessible semantics.

#### Feedback rules

| Feedback type | Usage |
| ------------------ | ---------------------------------------- |
| Inline validation | Field-specific errors |
| Toast | Short, non-critical operation feedback |
| Alert | Persistent warning or contextual problem |
| Dialog | Confirmation and high-impact decisions |
| Skeleton | Predictable content loading |
| Spinner | Active short-duration operation |
| Progress indicator | Multi-stage or longer operation |
| Status timeline | Order, shipment or return progress |

Motion durations and reduced-motion behavior are specified in
[Design System](design-system.md#62-motion-and-reduced-motion).

Give each shared state a persistent textual meaning and recovery action when applicable. Loading does not imply
success, empty is distinct from filtered zero, and errors must not erase forms or filters. Use safe operation identity
on retried writes. Do not use disappearing toast alone for critical payment or reconciliation issues. Status labels
must not collapse independent domains into one “completed” state. Use reduced-motion preference; no auto-playing
carousel, scroll hijacking, or decorative infinite motion.

## 8. Design Assurance, Handoff and Governance

### 8.1 Usability evaluation plan

UX-TC-001–014 are planned formative tasks. Start with a usable prototype or implemented slice, use synthetic data and
record participant profile, sample limitations, device/viewport, completion, time, errors, assistance, status
comprehension and corrective action. Staff-role simulations are not commercial staff validation. Set consent and
handling of study notes before participant sessions. Do not infer population-wide success from a small study.

| Test ID | Participant | Task |
| --- | --- | --- |
| UX-TC-001 | Customer | Find a Panjabi in a specified size and price range |
| UX-TC-002 | Customer | Choose a suitable variant using the size guide |
| UX-TC-003 | Customer | Place a COD order without creating an account |
| UX-TC-004 | Customer | Identify delivery charge and final payable total before submission |
| UX-TC-005 | Customer | Recover safely from a failed or unresolved payment |
| UX-TC-006 | Guest customer | Verify access and track the correct order |
| UX-TC-007 | Customer | Request an eligible size exchange |
| UX-TC-008 | Catalog Manager | Create a valid product and publish it |
| UX-TC-009 | Inventory Manager | Receive SKU stock and verify the recorded balance |
| UX-TC-010 | Order Operator | Confirm an eligible COD order and record actual dispatch |
| UX-TC-011 | Customer Support | Review a return request within authorized scope |
| UX-TC-012 | Finance Operator | Identify the eligible amount of a partial refund |
| UX-TC-013 | System Administrator | Complete an authorized staff-role assignment with required independent approval |
| UX-TC-014 | Keyboard user | Complete the core purchasing flow using a keyboard |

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

The 90% task-success figure is an initial evaluation target, not a measured outcome or population estimate. Define
what constitutes a successful attempt and report the actual denominator, exclusions and assistance. Critical issues
block affected acceptance; formal release gates remain in SRS and Engineering Standards.

### 8.2 Progressive design and handoff

Prepare high-fidelity screens and clickable primary/exception journeys progressively ahead of the affected slice.
Start with foundations, catalog/inventory and the guest COD path; then payment recovery, fulfillment, after-sales,
protected administration and later enhancements. Do not require all 56 high-fidelity frames before implementation. For
a slice, record desktop/mobile layouts, applicable tablet adaptation, loading/empty/error states, financial and
permission exceptions, focus behavior, fields/formatting and current contract references.

Figma organization, token/component mapping and asset evidence follow Design System. No native Figma file, complete
prototype or licensed product catalog is supplied by this specification. Link actual frames, component variants, asset
rights and browser evidence as they become available.

| Handoff item | Expected specification |
| ------------------ | ------------------------------------------------ |
| Design tokens | Named primitives and semantic values |
| Component library | Variants, states and accessibility behavior |
| Screen inventory | Requirements-linked identifiers |
| Layouts | Desktop, tablet and mobile rules |
| Typography | Font family, sizes, weight and line height |
| Assets | Approved images, icons and licensing information |
| Data specification | Fields, formatting and display conditions |
| Business states | Valid states and associated actions |
| Permissions | Role-specific interface visibility |
| Form behavior | Validation, errors and submission recovery |
| Prototypes | Primary and critical exception journeys |
| QA references | Usability and accessibility acceptance criteria |

A slice handoff passes when each applicable row has a concrete artifact or verified reference. Missing permission,
provider or private-media contracts remain blockers for their affected operations. Record deviations and owner
decisions; do not mark a frame accepted solely because this document is Approved.

### 8.3 Design decisions and requirement relationships

| Decision ID | Selected design direction |
| ----------- | ------------------------------------------------------------ |
| UXD-001 | Modern editorial fashion visual direction |
| UXD-002 | Signature Burgundy primary brand color |
| UXD-003 | Warm-neutral surfaces and ink typography |
| UXD-004 | Source Serif 4, Inter and Noto Sans Bengali typography |
| UXD-005 | Shared storefront and administration design foundations |
| UXD-006 | Primitive, semantic and component token architecture |
| UXD-007 | Light theme for initial release |
| UXD-008 | Mobile-first storefront design |
| UXD-009 | Product-first homepage without auto-playing carousel |
| UXD-010 | Visible size and color selection |
| UXD-011 | URL-persistent product filtering |
| UXD-012 | Guest checkout as a prominent path |
| UXD-013 | Section-based single-page checkout |
| UXD-014 | Transparent area-based delivery charges |
| UXD-015 | Separate payment success, failure and unresolved states |
| UXD-016 | Customer-friendly order tracking timeline |
| UXD-017 | Item-level return and exchange interface |
| UXD-018 | Task-oriented administrative navigation |
| UXD-019 | Reusable administrative data tables |
| UXD-020 | State-dependent and permission-dependent actions |
| UXD-021 | Explicit confirmation for financially significant operations |
| UXD-022 | WCAG 2.2 AA storefront accessibility target |
| UXD-023 | 44 px preferred mobile touch targets |
| UXD-024 | Restrained motion with reduced-motion support |
| UXD-025 | Comprehensive feedback and exception states |

| Requirement | UI/UX solution | Verification |
| ----------- | -------------------------------------------- | ------------------------ |
| FR-007 | Prominent guest checkout | UX-TC-003 |
| FR-013 | Category, size, color and price filters | UX-TC-001 |
| FR-015 | PDP gallery and variant-specific details | UX-TC-002 |
| FR-022 | Cart price and availability conflict states | Checkout exception test |
| FR-027 | Itemized final order summary | UX-TC-004 |
| FR-034 | Payment verification and recovery view | UX-TC-005 |
| FR-041 | Verified guest tracking interface | UX-TC-006 |
| FR-045 | State-dependent administrative actions | UX-TC-010 |
| FR-056 | Structured return and exchange request | UX-TC-007 |
| FR-072 | Product publication validation | UX-TC-008 |
| FR-077 | Stock balance and adjustment validation | UX-TC-009 |
| FR-085 | Role-scoped navigation and action visibility | UX-TC-013 |
| NFR-023 | Responsive layout system | Viewport testing |
| NFR-024 | Accessible UI components | WCAG verification |
| NFR-025 | Keyboard-operable workflows | UX-TC-014 |
| NFR-026 | Inline and contextual form errors | Form validation test |
| NFR-027 | Loading, empty, error and success states | UI state inspection |
| NFR-028 | Explicit high-impact operation confirmation | Refund/cancellation test |

CR-001–008 are reflected in payment recovery, COD expiry, packed cancellation, inspection-before-exchange, original
monetary allocation/refund cap, cart merge, current authorization and event-based financial presentation. FR-055 is
cross-cutting: a failed notification does not invalidate an accepted order. Mandatory policy and guest purchase
support remain explicit even where one view spans several requirements. Review submission/moderation (FR-100) uses
conditional PDP/admin subviews in its Could release; no extra stable view ID or route is created here. The
Traceability Matrix owns full requirement relationships; these selected design links are not execution evidence.

### 8.4 Open decisions, risks and review triggers

UX-G01–041 identify constraints, remaining design refinements and acceptance gates. They are not counts of observed
software defects. Project Owner owns resolution with the relevant design/API/security authority before the affected
slice. Documented constraints remain required; executable, visual and participant evidence remains pending.
[Risk and Decision Register](../06-planning/risk-and-decisions.md) will track ongoing delivery status.

| ID | Impact | Related constraint | Finding and proposed treatment | Resolution gate |
| --- | --- | --- | --- | --- |
| UX-G01 | High | SRS | Keep the documented 56-view model separate from final route composition. | [UI/UX Specification](ui-ux-specification.md) / routing |
| UX-G02 | High | FR-095–097 S | Overview shell is M support; advanced analytics and chart data are S. Preserve task navigation without new metric permission. | Admin shell |
| UX-G03 | High | UI-A-021; FR-093/094; AUT | Mandatory policies separated from banner CMS; policy publication decomposition and candidate endpoint unresolved. | Content slice |
| UX-G04 | Medium | UI-C-014; FR-006 S | Saved addresses deferred; one-time checkout address M. | Account slice |
| UX-G05 | Medium | UI-C-019; FR-016 C | Wishlist not mandatory; gate navigation and actions. | v1.2 |
| UX-G06 | Medium | FR-100 C | Review submission/moderation missing named views; candidate PDP/admin subviews only. | v1.2 |
| UX-G07 | High | UI-C-007; FR-007,023–031 | Guest CTA prominent; no login gate; coupon control only when enabled. | Checkout |
| UX-G08 | High | CR-005; FR-027 | Itemized total exact and server-authoritative; change requires explicit reconfirmation. | Checkout |
| UX-G09 | High | CR-006; UI-C-006 | Merge notice and safe retry; no reservation and no duplicated items. | Cart |
| UX-G10 | High | FR-028/030; AC-003 | Concurrent last unit and duplicate submission require reliable conflict/known-or-unknown outcome UI. | Checkout |
| UX-G11 | High | CR-001 | 15-minute timer denotes initiation eligibility, not release; 60-minute escalation not automatic failure. | Payment |
| UX-G12 | High | FR-034–037; UI-C-008 | Provider redirect cannot assert success; verified late/excess payment exception; safe retry only. | Payment |
| UX-G13 | High | CR-002; UI-C-009/A-011 | COD received pending verification not confirmed; 24 elapsed-hour expiry only unconfirmed. | Commerce |
| UX-G14 | High | UI-C-017; AUT / INV-027 | Order number not proof; resource-scoped verification, expired proof and generic denial; mechanism open. | Guest tracking / SPIKE-006 |
| UX-G15 | High | CR-003; UI-A-011 | Packed exception manager only with no handover and booking resolved; customer cannot cancel packed. | Fulfillment |
| UX-G16 | High | UI-A-012; WFS | Courier booking not dispatch; unknown booking reconcile, RTO inspection. | Fulfillment |
| UX-G17 | High | CR-004; UI-C-018/A-016 | Seven elapsed days, overlapping eligible quantity, conditional replacement after inspection. | After-sales |
| UX-G18 | High | API EIR-004; UI-C-018 | Private evidence format/count/attachment/access contract not settled; no public URL. | SPIKE-007 / after-sales |
| UX-G19 | High | CR-005; UI-A-014 | Pending refund commitments reduce cap; item/shipping values, verified execution and unresolved obligations distinct. | Finance |
| UX-G20 | High | CR-008; UI-A-015/022 | Delivery, COD collection, settlements, recognized returns and sales separate; no inferred paid state. | Finance/reporting |
| UX-G21 | High | UI-A-004; FR-072 | Publication completeness vs stock availability; zero stock can remain published; distinct save draft/publish. | Catalog |
| UX-G22 | High | UI-A-008; INV-001–008 | Do not edit stock in product form; preview balance not authoritative; conflict recovery. | Inventory |
| UX-G23 | High | CR-007; UI-A-023/024; UI-X-004 | Role UI not enforcement; separate approval and no self-escalation; candidate grants remain denied. | SPIKE-006 |
| UX-G24 | High | UI-X-002/003; SEC | MFA bootstrap/recovery, revocation race and exact challenges unresolved; no shortcut. | SPIKE-006 |
| UX-G25 | High | UI-X-005/008; AUT/API | Reconciliation/privacy actions missing definitive permission/contract; show only approved scope; no implicit write access. | Relevant slice |
| UX-G26 | Medium | API | URL persistent filters; load-more vs cursor wire shape not finalized; restore state and handle invalid params. | Catalog |
| UX-G27 | Medium | NFR-023 | 320–1920 px, nine test widths; table scrolling constrained; no layout conformance yet. | UI QA |
| UX-G28 | High | NFR-024/025 | Contrast samples not full WCAG verification; manual keyboard/AT plus automated checks. | UI QA |
| UX-G29 | Medium | Design requirement | Independent status domains; incomplete status treatment for RTO, unresolved refunds/attempts and access denied; derive from WFS. | Shared UI |
| UX-G30 | Medium | Design requirement | Reduced motion and no decorative auto-play; test actual focus and transitions. | [Design System](design-system.md) / UI QA |
| UX-G31 | Medium | Design requirement | Moodboard images are not licensed assets; no final logo or product photography. | Design assets |
| UX-G32 | Medium | NFR localization | Bengali glyphs and BDT formatting need browser tests; no promise of translated UI. | UI QA |
| UX-G33 | High | Design requirement | Usability tasks and targets planned only; record small sample limitations, no fabricated success rates. | [Test Plan](../07-quality/test-plan.md) / prototype |
| UX-G34 | Medium | Design requirement | Native Figma and full high-fidelity missing; create slice by slice; no claim of existing designs. | Phase 08 design tasks |
| UX-G35 | Medium | SRS | Selected UI mapping requires implementation/test evidence; FR-055 cross-cutting, FR-007/030/031/049/094 explicit in relevant screens. | [Traceability Matrix](../02-requirements/traceability-matrix.md) |
| UX-G36 | High | UI-A-005/006/016; AUT | Category/collection and after-sales write grants remain incomplete; deny unapproved writes and independently scope authorized read projections. | Feature gate |
| UX-G37 | Medium | CR-008 | Charts illustrative only; accessible tabular alternatives, correct period and metric definitions. | v1.1 reporting |
| UX-G38 | High | NFR-028 | Bulk actions only safe and approved; refund/verification/unsafe state changes not blindly bulk-operated. | Admin UI |
| UX-G39 | Medium | BRP settings; UI-A-025 | Delivery zones, working-day calendar, exact config ranges open; no invented data or UI edit authority. | Delivery/settings |
| UX-G40 | High | UI-C-018/022; BRP | Commercial policy wording and legal exceptions not commercially validated; mark demo and retain review path. | Commercial launch |
| UX-G41 | Medium | SDD/ENG | Do not duplicate design system or API contracts; exact frontend paths, dependencies and tokens validated in slice. | [Design System](design-system.md) / implementation |

| Risk | Mitigation |
| --------------------------------------------- | ---------------------------------------------------- |
| Attractive UI but poor purchasing usability | Customer task-based testing |
| Generic fashion template appearance | Distinct editorial identity and original photography |
| Excessive customization of every component | Shared design tokens and component reuse |
| Complex mobile checkout | Minimal fields and section-based layout |
| Incorrect interpretation of financial states | Separate domain-specific status displays |
| Too many administrative actions | Contextual and permission-based action hierarchy |
| Slow image-heavy storefront | Responsive images and performance budgets |
| Accessibility regressions | Component and workflow-level testing |
| Copyright issues with product imagery | Original or appropriately licensed assets |
| Excessive design effort before implementation | Prioritize mandatory screens and core workflows |

Review the specification when navigation, observable behavior, view inventory, release scope, permissions, monetary
presentation or critical recovery changes. Requirement/policy/grant changes need the owning approval, not a visual
override. Maintain stable DP, UXD, UI and UX-TC identifiers. Keep tokens/components in Design System, wire contracts
in API Design and measured results in later test/release records. Commercial policy/provider readiness requires its
own evidence; the demo must not imply live commercial guarantees.

## References

| Project document | Responsibility |
| --- | --- |
| [Project Charter](../01-product/project-charter.md) | Portfolio scope, objectives and constraints |
| [Business Requirements](../01-product/business-requirements.md) | Fictional personas, operating model and business needs |
| [Business Rules](../01-product/business-rules.md) | Policies, timings, financial rules and invariants |
| [SRS](../02-requirements/srs.md) | 171 initial requirements, release priorities and acceptance criteria |
| [Traceability Matrix](../02-requirements/traceability-matrix.md) | Requirement-to-design and planned verification relationships |
| [System Analysis](../03-system-analysis/system-analysis.md) | Actors, goals and logical information flows |
| [Use Cases](../03-system-analysis/use-cases.md) | Interaction and exception paths |
| [Workflows](../03-system-analysis/workflows.md) | Independent lifecycles and transition guards |
| [Authorization](../03-system-analysis/authorization.md) | Approved action grants, restrictions and pending decisions |
| [Software Design](../04-architecture/software-design.md) | Frontend composition and module boundaries |
| [Database Design](../04-architecture/database-design.md) | Persistence, snapshots and transaction design |
| [API Design](../04-architecture/api-design.md) | Logical operations, response semantics and open contracts |
| [Security Design](../04-architecture/security-design.md) | Sessions, guest scope, media and security controls |
| [Engineering Standards](../04-architecture/engineering-standards.md) | Implementation, review and verification practices |
| [Architecture Decision Records](../04-architecture/adr/README.md) | Selected architecture and decision rationale |
| [Design System](design-system.md) | Tokens and reusable component contracts |

[Development Plan](../06-planning/development-plan.md), [Product Backlog](../06-planning/product-backlog.md) and
[Risk and Decision Register](../06-planning/risk-and-decisions.md) define delivery planning.
[Test Plan](../07-quality/test-plan.md) defines verification strategy and acceptance gates. Test Specifications, Test
Report and operational guides require the relevant later implementation/evidence.

| External reference | Use |
| --- | --- |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Storefront accessibility target and success criteria |
| [Contrast minimum guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Text contrast and large-text distinction |
| [Target size minimum guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | AA pointer-target size and exceptions |
| [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) | Reference patterns for keyboard, focus and widget semantics |

External guidance reviewed on 12 December 2026. W3C success criteria define the accessibility target; pattern guidance
informs implementation and does not certify a chosen library.
