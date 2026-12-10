# SHAAJ — UI/UX Specification

| Field | Value |
| --- | --- |
| Document ID | SHAAJ-UXD-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner / Designer (solo developer) |
| Scope | Customer storefront, administration portal and supporting interfaces |
| Source | Original Phase 06; approved Documents 01–14; Phase 07 release scope |
| Repository path | `docs/05-design/ui-ux-specification.md` |

## Contents

- [00. Document control](#section-00-document-control)
- [01. UX strategy](#section-01-ux-strategy)
- [02. Information architecture](#section-02-information-architecture)
- [03. Shared interaction patterns](#section-03-shared-interaction-patterns)
- [04. Storefront discovery](#section-04-storefront-discovery)
- [05. Cart and checkout](#section-05-cart-and-checkout)
- [06. Customer account and after-sales](#section-06-customer-account-and-after-sales)
- [07. Administration portal](#section-07-administration-portal)
- [08. Individual logical view specifications](#section-08-individual-logical-view-specifications)
- [09. Responsive design](#section-09-responsive-design)
- [10. Status, feedback and motion](#section-10-status-feedback-and-motion)
- [11. Accessibility and localization](#section-11-accessibility-and-localization)
- [12. User flows and prototype requirements](#section-12-user-flows-and-prototype-requirements)
- [13. Usability validation](#section-13-usability-validation)
- [14. Handoff and governance](#section-14-handoff-and-governance)
- [15. Traceability and open issues](#section-15-traceability-and-open-issues)
- [16. Approval](#section-16-approval)
- [Appendix A — Source traceability and original view inventory](#section-appendix-a-source-traceability-and-original-view-inventory)
- [Appendix B — Document validation and limitations](#section-appendix-b-document-validation-and-limitations)

<a id="section-00-document-control"></a>

## 00. Document control

The view specifications describe what customers and staff see, which actions they can take and how each screen handles
failure. Use the release priority and permission references for each view when designing its controls. Screen layouts
and verification scenarios elaborate the requirements. Backend contracts and unresolved permissions still need separate
decisions.

Precedence: SRS v1.1 determines feature obligations and release priority; BRP determines business policies; UCS and WFS
determine valid behavior and independent states; AUT determines grants and denials; API, DBD and SEC determine technical
boundaries. Phase 06 defines design intent and Phase 07 governs release scope. If a conflict arises, stop and resolve it
through change control, rather than silently implementing the older UI example. No screen or navigation item grants
authority. Original source tables appear either in their relevant section or Appendix A. Code, Figma and tests become
executable/visual authorities when created.

### References

| Baseline | Specification relationship |
| --- | --- |
| `../01-product/business-requirements.md` | Personas and business scope, brand and taxonomy |
| `../01-product/business-rules.md` | Prices, reservations, timing, exchange and refund rules |
| `../02-requirements/srs.md` | FR priorities, NFR-023–028, CRs, FR-094 supporting clause |
| `../03-system-analysis/system-analysis.md`, `use-cases.md`, `workflows.md` | Actors, UC IDs, failure paths and independent state domains |
| `../03-system-analysis/authorization.md` | Explicit grants vs decompositions and candidates; default deny |
| `../04-architecture/software-design.md`, `database-design.md`, `api-design.md`, `security-design.md` | Data availability, logical contracts, security and pending decisions |
| `../04-architecture/engineering-standards.md`, `adr/README.md` | Quality gates, approved architecture and integration constraints |

<a id="section-01-ux-strategy"></a>

## 01. UX strategy

The portfolio business is a simulated Bangladesh-only single-brand fashion retailer. The approved BRD owns the four
fictional personas and market assumptions; use those personas to assess discovery, fit, price transparency, guest
checkout, delivery and returns. There is no primary customer research. Original secondary research directions are
historical source observations; complete bibliographic evidence is not present in the conversation export and this work
did not independently revalidate them. The design is modern editorial, product-first, refined but approachable. Light
theme initially; restrained burgundy, warm neutrals and legible ink text. Typography uses Source Serif 4, Inter and
Bengali support via Noto Sans Bengali. Exact tokens, components and contrast calculations belong to Document 16; no
duplicated live token register.

### Research directions (source §6.3)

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

### Design principles (source §6.4)

| ID | Principle | Application |
| ------ | ----------------------- | ------------------------------------------------------------- |
| DP-001 | Product-first | পোশাক ও product photography হবে visual hierarchy-এর কেন্দ্রবিন্দু |
| DP-002 | Clarity over decoration | অপ্রয়োজনীয় animation, gradients ও ornamental UI পরিহার |
| DP-003 | Mobile-first | ছোট screen থেকে shopping experience design |
| DP-004 | Trust by transparency | Price, stock, delivery ও policies স্পষ্টভাবে প্রকাশ |
| DP-005 | Familiarity | Established e-commerce interaction patterns |
| DP-006 | Consistency | Shared design tokens এবং reusable components |
| DP-007 | Error prevention | Invalid operations আগেই identify করা |
| DP-008 | User control | Edit, cancel, review এবং recovery options |
| DP-009 | Accessibility | Inclusive এবং keyboard-operable interfaces |
| DP-010 | Operational efficiency | Admin workflows-এ কম friction ও স্পষ্ট data hierarchy |

### Brand positioning (source §6.5)

| Attribute | Direction |
| ------------------ | -------------------------------- |
| Brand name | SHAAJ — সাজ |
| Tagline | Style, Rooted in You. |
| Market position | Affordable to mid-range fashion |
| Personality | Modern, elegant, confident |
| Cultural direction | Contemporary Bangladeshi fashion |
| Brand experience | Refined but approachable |
| Visual direction | Minimal, editorial, warm-neutral |
| Primary audience | 18–35 years |

<a id="section-02-information-architecture"></a>

## 02. Information architecture

Use public storefront navigation, customer account navigation and separately authenticated staff navigation. Preserve
the source sitemaps as logical information architecture, not a file or URL map. Wishlist, saved addresses, campaigns,
advanced reporting, dynamic CMS and reviews are gated by release priorities and permissions. Show only permitted staff
module links; direct navigation must still undergo server authorization. Customer order access uses ownership or
verified order-specific scope. Breadcrumbs and back navigation preserve safe context; use meaningful page titles and
landmarks. Supporting views may be dialogs, subviews or routes according to later implementation.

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

<a id="section-03-shared-interaction-patterns"></a>

## 03. Shared interaction patterns

Every view inherits the following contract. Screen-specific exceptions in §08 take precedence within the approved
behavior. The precise component variants belong to Document 16.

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

### Administrative table pattern (source §6.30)

| **Order** | **Status** | **Payment** | **Total** |
| --------------------------- | ---------- | ---------------- | --------- |
| SH-10001<br>Demo Customer A | Pending | Unpaid<br>COD | ৳1,960 |
| SH-10002<br>Demo Customer B | Confirmed | Paid<br>Online | ৳2,770 |
| SH-10003<br>Demo Customer C | Packed | Unpaid<br>COD | ৳1,490 |
| SH-10004<br>Demo Customer D | Shipped | Paid<br>Online | ৳2,190 |
| SH-10005<br>Demo Customer E | Delivered | Collected<br>COD | ৳890 |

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

The five order rows above are illustrative source specimens, not live orders, test fixtures or claims of production
data. Preserve independent order and payment labels.

<a id="section-04-storefront-discovery"></a>

## 04. Storefront discovery

Public navigation should prioritize categories, collections and search. Use a consistent product-card pattern and
product-specific availability. Published zero-stock products may remain visible but cannot be purchased. Product images
are reference-only until approved/appropriately licensed assets exist. Optional campaign storytelling and popularity
signals are gated; static curated featured products are sufficient for the mandatory homepage.

### Homepage (source §6.18)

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

### Product listing (source §6.19)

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

### Product detail (source §6.20)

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

<a id="section-05-cart-and-checkout"></a>

## 05. Cart and checkout

Cart does not reserve stock. The UI presents current server data and reconciles price and availability changes without
implying allocation. Guest cart merging follows CR-006: combine intended quantities, cap to availability, notify on
changes, preserve both original carts on failed merge and do not repeat quantity additions. No forced registration.

### Cart feedback (source §6.21)

| Situation | UX response |
| --------------------- | ----------------------------------------------- |
| Empty cart | Explain empty state and offer browsing |
| Product unavailable | Identify affected item and offer removal |
| Price changed | Highlight previous and current price |
| Insufficient quantity | Update allowed quantity with explanation |
| Guest cart merged | Summarize merged or removed quantities |
| Cart request failed | Retain recoverable cart state and provide retry |

### Checkout structure (source §6.22)

Use a section-based single page with desktop form and order-summary columns, mobile single column and collapsible
summary. 1. Customer information: guest or sign in, name, email, mobile. 2. Delivery information: district, area,
detailed address, charge, estimated delivery. 3. Payment: COD or configured demo online payment. 4. Review: items,
applicable discount, shipping, exact payable total and terms. Saved addresses and coupon controls are enhancement-only;
one-time delivery details remain mandatory. Price and quantity are server authoritative; changed payable totals require
reconfirmation. No speculative taxes or shipping zones.

### Error prevention (source §6.24)

| UX requirement | Expected behavior |
| ------------------------------ | ---------------------------------------------------------------- |
| Form validation | Inline, contextual and field-specific |
| Address selection | Serviceability যাচাই এবং delivery charge recalculation |
| Final amount change | Reconfirmation required |
| Duplicate submit | Processing state; same operation identity preserved |
| Network failure | Explain whether order creation is known or unknown |
| Payment deadline | Show remaining eligibility without promising unsafe auto-release |
| Payment retry | Enabled only when previous outcome is safely resolved |
| Refresh / return from provider | Retrieve authoritative order and payment state |

### Payment and order outcomes

Display order receipt and payment verification as distinct facts. COD receipt means pending staff verification, not
collected or confirmed; unconfirmed COD expires after 24 elapsed hours. Online initiation eligibility is 15 minutes, not
automatic stock release. An unresolved attempt must be reconciled; approved reconciliation cadence and manual escalation
follow BRP (5 and 60 minutes respectively). The browser redirect alone cannot confirm payment. An unresolved payment
must not enable unsafe retry. Late or excess verified funds remain accountable; recovery only if eligible and all stock
can be allocated, otherwise refund resolution; never reopen a terminal cancelled order. Use persistent status and
recovery navigation rather than a transient toast. Notifications are cross-cutting (FR-055) and failure to send a
notification never invalidates a committed order.

<a id="section-06-customer-account-and-after-sales"></a>

## 06. Customer account and after-sales

Account screens expose own resources only; guest tracking is order-specific and verified. Separate guest proof from
customer and staff sessions. Use source account content below; saved addresses are S. Historical snapshots remain
unchanged by ordinary profile edits.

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
prohibit an otherwise eligible return. Return/exchange request is item-level; show remaining eligible quantity and seven
elapsed-day standard window from delivery. The preferred replacement is conditional, not reserved at request; allocation
follows successful inspection of returned merchandise, then dispatch if eligible. A refund approval is not successful
reimbursement. Use clear support and exceptional-review pathways without promising outcomes. Evidence upload must be
private; exact upload contract and limits remain unresolved.

<a id="section-07-administration-portal"></a>

## 07. Administration portal

Prioritize operational clarity over marketing visuals. Use role-scoped navigation, task queues, list/detail/forms and
state-dependent actions. MVP overview is an operational entry shell only; metric dashboards and reporting are S. The
following original role-oriented information categories do not constitute permissions. System administration does not
imply business or finance access. No new grants are approved here.

### Admin shell (source §6.28)

| Area | Function |
| ------------------- | --------------------------------------------- |
| Navigation sidebar | Module access according to assigned roles |
| Top bar | Breadcrumb, user identity, relevant utilities |
| Page header | Page title, description and primary action |
| Main content | Tables, forms and operational panels |
| Action required | Pending tasks and operational exceptions |
| Dashboard summaries | Authorized business metrics |
| Notifications | Relevant operational messages, if implemented |

### Role-oriented information (source §6.29)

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

### Product, inventory and order operation patterns

Product editor sections: basic information (name, code, description, fabric, fit, care), organization (category and
collections), media (primary image, gallery, alt text, order), pricing, variants (size/color/SKU), size guide (units and
measurements) and search appearance (slug, title, description preview). Save draft and validate/publish separately.
Publication may be valid at zero stock; stock updates only through dedicated inventory actions.

Inventory detail separates sellable on-hand, reserved and available; preview resulting balance for receiving/adjustment
with reason and cost as applicable. Preview is not authoritative. Verify actual committed balance and ledger movement;
no negative available quantity, no duplicate movement, no sellable restoration before successful inspection. Order
detail shows immutable items and totals, allowed address/contact, allocation, payment attempts, shipments, timeline and
permitted audit context. Present next eligible action, not all theoretically possible actions. A packed cancellation
requires manager authority, no handover and resolved booking; it is not a customer action. Courier booking is not
dispatch; verify physical handover separately.

### Finance (source §6.34)

| Screen | Essential information |
| ------------------ | -------------------------------------------------------------------------- |
| Payments | Order, provider, payment attempt, reference, amount and verification |
| Refund obligations | Reason, eligible amount, authorization and outstanding amount |
| Refund execution | Original transaction, previous refunds, remaining balance and result |
| Settlements | Courier/provider reference, collected, fees, received and difference |
| Reconciliation | Unknown payment, duplicate genuine payment, mismatch and unresolved refund |

### Administrative workflows (source §6.35)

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

Refund UI separates obligation, approval, execution, committed pending amount, successful refund and remaining balance.
Exact money uses BDT minor-unit arithmetic; UI displays server-computed original net item allocations and applicable
shipping. Never infer refund success from a submitted action. Delivery, verified COD collection and merchant settlement
remain distinct. Reports use Asia/Dhaka period boundaries and later adjustments rather than overwriting history
(CR-008). High-impact financial and authorization changes require confirmation and applicable independent approvals. No
bulk operation bypasses these constraints.

<a id="section-08-individual-logical-view-specifications"></a>

## 08. Individual logical view specifications

All 56 source IDs are preserved: 22 customer, 26 administration, 8 supporting. A logical view is not a route. M is
mandatory (or mandatory support), S is enhancement, C is optional. Mixed views expose only enabled and permitted
actions. Original source register is in Appendix A. Additional screen composition, navigation, recovery and UC
associations are source-supported elaborations, not new independent requirements. Every view inherits §03, §09–11, SRS,
WFS and AUT; all protected interactions require server authorization. Exact DTOs, wire schemas, permissions, routes and
component visuals remain in their respective artifacts. Verification points below are planned, not executed. For
view-specific keyboard/viewport verification, use the shared responsive and accessibility contract plus the controls
explicitly listed in each view.

All storefront views must support mobile and desktop layouts with labeled controls, visible keyboard focus and content
reflow. In administration views, keep essential task data visible on mobile and show the full task context on desktop.
For supporting views and dialogs, announce status changes and restore focus after dismissal.

### UI-C-001 — Homepage

- **Release priority:** M + S.
- **Content and interaction:** Header/search/cart; static or configured hero, categories, arrivals and featured
  products; footer policy links.
- **Constraints and exceptions:** No auto carousel; no analytics-based popularity promise or dynamic campaign editing in
  MVP; preserve image alternatives.
- **Verification references:** FR-009, 094; UXD-009; responsive/image performance.
- **Actor and entry:** Guest or customer; public landing or logo navigation.
- **Layout and navigation:** Lead with editorial image and one shop action; category cards, arrivals and curated
  products follow; footer and search remain reachable.
- **Screen states and recovery:** Failed product feed retains navigation and retry; no published items shows browsing
  guidance; test keyboard entry into listing and imagery alternatives.
- **Related use cases (proposed):** UC-004, UC-015.

### UI-C-002 — Category listing

- **Release priority:** M.
- **Content and interaction:** Category heading, results count if available, filters
  (size/color/price/availability/category), sorting and product cards.
- **Constraints and exceptions:** URL-restorable query, remove chips, mobile drawer; invalid filters and no-match state;
  server-backed paging.
- **Verification references:** FR-010, 013, 014; UX-TC-001; pagination contract open.
- **Actor and entry:** Shopper; category navigation or breadcrumb.
- **Layout and navigation:** Heading and breadcrumb above filter summary, sort and cards; desktop filter sidebar, mobile
  drawer; choose product or clear filters.
- **Screen states and recovery:** Invalid query values recover without losing valid filters; empty match shows removable
  filters; back from PDP restores listing state.
- **Related use cases (proposed):** UC-004, UC-005.

### UI-C-003 — Collection listing

- **Release priority:** M.
- **Content and interaction:** Collection description and published product grid; share listing controls.
- **Constraints and exceptions:** Empty or unpublished collection must not expose drafts; membership is not category hierarchy.
- **Verification references:** FR-011, 013, 014; catalog tests.
- **Actor and entry:** Shopper; collection card or link.
- **Layout and navigation:** Show collection title and description followed by shared listing; choose product or return
  to shop.
- **Screen states and recovery:** Unavailable collection has safe not-found state; empty published collection shows
  other browsing paths; no draft membership exposure.
- **Related use cases (proposed):** UC-004, UC-005.

### UI-C-004 — Search results

- **Release priority:** M.
- **Content and interaction:** Search query, results and filter/sort state.
- **Constraints and exceptions:** Keep query on retry and back navigation; distinguish no results from network failure.
- **Verification references:** FR-012–014; UX-TC-001.
- **Actor and entry:** Shopper; search field submission.
- **Layout and navigation:** Search query remains editable; results heading, filters and sort follow; open result or
  revise query.
- **Screen states and recovery:** Announce no matches separately from load failure; retry same query and restore filter
  state after back.
- **Related use cases (proposed):** UC-004, UC-005.

### UI-C-005 — Product details

- **Release priority:** M + C.
- **Content and interaction:** Gallery, SKU-specific price/availability, fabric/fit/care, visible color and size, size
  guide, add-to-bag, policy link.
- **Constraints and exceptions:** Zero stock does not mean unpublished; require eligible variant; optional reviews in
  later release only.
- **Verification references:** FR-015, 017, 100 (C candidate association); UX-TC-002; AC-001/002.
- **Actor and entry:** Shopper; published product card or direct link.
- **Layout and navigation:** Desktop gallery and detail columns; mobile gallery then name, price, size/color,
  availability and add-to-bag; size guide opens accessible dialog or section.
- **Screen states and recovery:** Unavailable combination labelled; changing variant updates price/availability; failed
  add retains selection and retry; archived/unpublished link safe not-found.
- **Related use cases (proposed):** UC-005, UC-006, UC-014.

### UI-C-006 — Cart

- **Release priority:** M.
- **Content and interaction:** Line items, variant, current unit price, quantity/remove/clear, subtotal and checkout action.
- **Constraints and exceptions:** No reservation claim; merge notices, unavailable/price change and failure recovery;
  server-authoritative quantity.
- **Verification references:** FR-017–022; CR-006; AC-004/005; retry preservation.
- **Actor and entry:** Guest or customer; bag link or add success.
- **Layout and navigation:** Item image/name, SKU attributes, quantity, price, remove and clear; totals and checkout;
  mobile stacked cards.
- **Screen states and recovery:** Show item-specific price/availability conflict, merge summary and retry; cart remains
  editable, not reserved; checkout blocked until corrected.
- **Related use cases (proposed):** UC-006, UC-007.

### UI-C-007 — Checkout

- **Release priority:** M + S.
- **Content and interaction:** Guest or sign in; name/email/mobile, district/area/address, delivery, COD/online, review
  itemized total.
- **Constraints and exceptions:** Coupon/saved addresses (S) gated; reconfirm changed total; same submission identity;
  unknown outcome lookup; no unsafe second order.
- **Verification references:** FR-007, 023–031, 032; CR-005; UX-TC-003/004; AC-003–007.
- **Actor and entry:** Guest or customer; eligible cart checkout.
- **Layout and navigation:** Single page with contact, delivery, payment and review sections; desktop side summary,
  mobile collapsible summary plus total near submit; links to policies.
- **Screen states and recovery:** Field errors linked to inputs; price/stock conflict focuses summary and asks
  reconfirmation; unknown submit recovers same identity rather than second order.
- **Related use cases (proposed):** UC-007, UC-008, UC-009.

### UI-C-008 — Payment result

- **Release priority:** M.
- **Content and interaction:** Provider handoff and authoritative payment result/recovery view.
- **Constraints and exceptions:** Browser redirect is not proof; unknown ≠ failed; no unsafe retry; deadline is
  initiation eligibility, escalation not stock release.
- **Verification references:** FR-032–037, 044; CR-001; UX-TC-005; AC-008–013.
- **Actor and entry:** Purchaser; configured provider return or order recovery.
- **Layout and navigation:** Prominent verified status, order reference when authorized, amount and next step;
  unresolved status persistent; safe recovery links.
- **Screen states and recovery:** A redirect alone never displays paid; refresh authoritative state; no retry during
  unknown attempt; show support escalation without promising release.
- **Related use cases (proposed):** UC-008, UC-010.

### UI-C-009 — Order confirmation

- **Release priority:** M.
- **Content and interaction:** Order reference, immutable totals, status, safe next action and tracking entry.
- **Constraints and exceptions:** COD received awaiting verification; online awaiting verification if unresolved; do not
  expose private data without scoped access.
- **Verification references:** FR-029, 030, 047, 055; AC-007/008.
- **Actor and entry:** Purchaser; committed order outcome.
- **Layout and navigation:** Reference, immutable itemized total, payment and order status, delivery estimate if known,
  tracking action; show next step.
- **Screen states and recovery:** Pending COD clearly awaiting verification; online pending separate; notification
  failure does not invalidate order; no private details without access.
- **Related use cases (proposed):** UC-007, UC-009, UC-010.

### UI-C-010 — Login

- **Release priority:** M.
- **Content and interaction:** Credentials, sign in, logout entry and password recovery.
- **Constraints and exceptions:** Avoid enumeration; preserve intended route only if safe; cart merge on login and
  session invalidation.
- **Verification references:** FR-002, 008, 021/022; CR-006; UX-TC-014.
- **Actor and entry:** Guest; login link or protected route.
- **Layout and navigation:** Email/password, sign in and recovery; password manager/paste; safe return to shopping or account.
- **Screen states and recovery:** Generic failure, rate-limit feedback as permitted; preserve non-secret data; merge
  result notice; never retain entered password on failure.
- **Related use cases (proposed):** UC-002, UC-006.

### UI-C-011 — Registration

- **Release priority:** M.
- **Content and interaction:** Email/password registration and verification continuation.
- **Constraints and exceptions:** Unique email/validation without unnecessary disclosure; no forced registration before
  checkout.
- **Verification references:** FR-001, 003, 007; UI-X-001.
- **Actor and entry:** Guest; registration link.
- **Layout and navigation:** Email/password fields and requirements, verification continuation and login link; checkout
  stays available as guest.
- **Screen states and recovery:** Invalid fields contextual; generic existing-account response where required by SEC;
  show verification pending and safe resend only per contract.
- **Related use cases (proposed):** UC-001.

### UI-C-012 — Password recovery

- **Release priority:** M.
- **Content and interaction:** Recovery request and reset form.
- **Constraints and exceptions:** Generic request acknowledgement; expired/used token recovery; no credentials in
  links/logs beyond approved mechanism.
- **Verification references:** FR-004; security design recovery controls.
- **Actor and entry:** Guest or customer; recovery entry.
- **Layout and navigation:** Request email then token-authorized reset form; password requirements and return to sign in.
- **Screen states and recovery:** Generic request acknowledgement; expired/used token provides restart; no secret in
  displayed error or persisted form.
- **Related use cases (proposed):** UC-002.

### UI-C-013 — Customer account

- **Release priority:** M.
- **Content and interaction:** Profile, account navigation, password/session controls.
- **Constraints and exceptions:** Own resources only; profile update does not mutate historical snapshots; sensitive
  reauthentication details deferred.
- **Verification references:** FR-005, 008; AUTH; keyboard.
- **Actor and entry:** Registered customer; account navigation.
- **Layout and navigation:** Overview, personal details form, security and order links; saved addresses link only
  enabled later.
- **Screen states and recovery:** Only own data; profile update does not alter snapshots; reauthentication if required;
  session expiry offers secure login.
- **Related use cases (proposed):** UC-003, UC-002, UC-010.

### UI-C-014 — Addresses

- **Release priority:** S.
- **Content and interaction:** Saved address list, add/edit/delete and selection at checkout if enabled.
- **Constraints and exceptions:** Do not imply mandatory saved addresses; one-time delivery address remains available
  for MVP.
- **Verification references:** FR-006; checkout regression.
- **Actor and entry:** Registered customer; account address link when enabled.
- **Layout and navigation:** Address list, add/edit/delete forms, selection in checkout when supported; mobile stacked.
- **Screen states and recovery:** No saved-address blocker in MVP; field validation, ownership denial, delete
  confirmation when applicable; checkout retains independent entered address.
- **Related use cases (proposed):** UC-003, UC-007.

### UI-C-015 — Order history

- **Release priority:** M.
- **Content and interaction:** Order list, date, amount and domain status; details links.
- **Constraints and exceptions:** Own order history only; no results vs failed load; use immutable order facts.
- **Verification references:** FR-040; ownership tests.
- **Actor and entry:** Registered customer; account order history.
- **Layout and navigation:** Order cards or table with reference, date, amount, order/payment summaries and details links.
- **Screen states and recovery:** No orders vs network error; preserve page state; no cross-customer records; use
  snapshot totals.
- **Related use cases (proposed):** UC-010.

### UI-C-016 — Order details

- **Release priority:** M.
- **Content and interaction:** Order items, snapshots, totals, payment and shipment states, customer timeline, eligible
  cancellation and after-sales.
- **Constraints and exceptions:** Only eligible pre-pack customer cancellation; closed fulfillment can have eligible
  returns; delivery failure path/support not cancellation.
- **Verification references:** FR-040, 046, 053, 056, 064; CR-003/004; UX-TC-007.
- **Actor and entry:** Authorized customer or verified guest; history/tracking.
- **Layout and navigation:** Items and totals, address where permitted, independent order/payment/shipment labels,
  progress timeline and available actions.
- **Screen states and recovery:** Packed/shipped cannot normal-cancel; show delivery exception help; closed order may
  still have eligible return; refresh after conflict.
- **Related use cases (proposed):** UC-010, UC-011, UC-012.

### UI-C-017 — Guest tracking

- **Release priority:** M.
- **Content and interaction:** Order-specific verification and tracking view after successful proof.
- **Constraints and exceptions:** Order number alone insufficient; generic denial, expired proof and retry limits; do
  not expose other orders.
- **Verification references:** FR-041; AUTH/SEC; UX-TC-006.
- **Actor and entry:** Guest; tracking entry or confirmation link.
- **Layout and navigation:** Verification form before details; after verified scope show only that order and permitted
  tracking/after-sales entry.
- **Screen states and recovery:** Wrong, expired or unauthorized proof gets generic recovery; exact proof mechanism
  pending; no enumeration or cross-order access.
- **Related use cases (proposed):** UC-010, UC-012.

### UI-C-018 — Return / exchange

- **Release priority:** M.
- **Content and interaction:** Eligible item/quantity, request type, reason, optional evidence, preferred variant, review/submit/status.
- **Constraints and exceptions:** Seven elapsed days; overlapping requests consume eligibility; evidence private;
  conditional exchange only after inspection; refund approved ≠ succeeded.
- **Verification references:** FR-056–058, 064; CR-004; UX-TC-007; evidence contract gap.
- **Actor and entry:** Authorized purchaser; eligible delivered item.
- **Layout and navigation:** Item selection, quantity, reason, type and preferred variant, optional private evidence,
  review, progress; mobile sequential sections.
- **Screen states and recovery:** Window/quantity conflict explains correction; unavailable replacement conditional;
  private evidence failure recoverable; distinguish approval from completed refund.
- **Related use cases (proposed):** UC-012.

### UI-C-019 — Wishlist

- **Release priority:** C.
- **Content and interaction:** Save/remove wishlist and empty state for registered customer.
- **Constraints and exceptions:** No anonymous protected list or mandatory scope; enable only in approved later release.
- **Verification references:** FR-016; v1.2.
- **Actor and entry:** Registered customer; optional save control or wishlist link.
- **Layout and navigation:** Saved product cards, remove action, open PDP; empty state.
- **Screen states and recovery:** Not visible as operative feature until C release; unavailable product marked, stale
  product no longer purchasable; ownership denial.
- **Related use cases (proposed):** UC-013.

### UI-C-020 — About

- **Release priority:** M context.
- **Content and interaction:** About brand and customer value proposition, linked to storefront.
- **Constraints and exceptions:** Use approved identity; no real company or licensed imagery claims; static content sufficient.
- **Verification references:** FR-009, 094; source sitemap.
- **Actor and entry:** Public visitor; footer/about link.
- **Layout and navigation:** Brand story and value proposition with category/collection CTA; readable editorial hierarchy.
- **Screen states and recovery:** Use licensed assets only; no claims of real stores/operations; missing image has
  alternative and text unaffected.
- **Related use cases (proposed):** UC-004, UC-015.

### UI-C-021 — Contact & support

- **Release priority:** M.
- **Content and interaction:** Contact/support information and relevant order-help entry.
- **Constraints and exceptions:** No public exposure of protected order details; not a new live chat/ticketing system.
- **Verification references:** FR-094; scope check.
- **Actor and entry:** Public visitor; support link or order help.
- **Layout and navigation:** Published contact channels and policy links; entry to verified tracking for order issues.
- **Screen states and recovery:** No public order lookup or promised live service; missing published contact details
  flag content readiness.
- **Related use cases (proposed):** UC-015, UC-010.

### UI-C-022 — Policy pages

- **Release priority:** M.
- **Content and interaction:** Published delivery, returns, privacy and terms with readable hierarchy.
- **Constraints and exceptions:** Public approved content only; consistent with BRP; commercial claims clearly demo;
  policy editing handled by UI-A-021.
- **Verification references:** FR-094; publication/keyboard tests.
- **Actor and entry:** Public visitor; footer, checkout or PDP policy link.
- **Layout and navigation:** Readable headings and updated approved content for delivery, returns, privacy, terms; back
  to context.
- **Screen states and recovery:** If policy unavailable show honest failure and retry; never invent terms; preserve
  checkout data and prevent unreviewed terms being represented as agreed.
- **Related use cases (proposed):** UC-015.

### UI-A-001 — Staff login

- **Release priority:** M.
- **Content and interaction:** Staff credentials and MFA path, recovery/access-denied state.
- **Constraints and exceptions:** Separate staff and customer audiences; no privileged operation before required MFA;
  bootstrap/recovery not finalized.
- **Verification references:** FR-082, 085; UI-X-002/003; SPIKE-006.
- **Actor and entry:** Staff; admin entry.
- **Layout and navigation:** Separate login form and required MFA continuation; accessible credential entry.
- **Screen states and recovery:** Generic invalid credentials, inactive account, MFA challenge and safe recovery; no
  business data pre-auth.
- **Related use cases (proposed):** UC-016.

### UI-A-002 — Dashboard

- **Release priority:** M shell / S analytics.
- **Content and interaction:** Role-scoped task navigation and permitted operational entry links; later metrics/charts.
- **Constraints and exceptions:** Do not silently grant dashboard data or require FR-095–097 in MVP; recognize
  sales/collections/settlements separately.
- **Verification references:** FR-095–097 (S); FR-085; §6.28 prose.
- **Actor and entry:** Authenticated staff; admin entry.
- **Layout and navigation:** Task-oriented shell with allowed module links and permitted operational queue entry; later
  role-scoped summary metrics.
- **Screen states and recovery:** Empty permitted task list distinguished from denied access; no analytics requests in
  MVP; inaccessible links absent.
- **Related use cases (proposed):** UC-016, UC-030.

### UI-A-003 — Product listing

- **Release priority:** M.
- **Content and interaction:** Searchable product list, draft/published/archived status, create/edit links.
- **Constraints and exceptions:** Authorized records only; no hard-delete of historical products; contextual row actions.
- **Verification references:** FR-065, 073; UX-TC-008.
- **Actor and entry:** Authorized catalog staff; catalog navigation.
- **Layout and navigation:** Search/filter product table, status, primary create action, contextual edit/archive links.
- **Screen states and recovery:** No records vs filter mismatch; failed query retains filters; archive protected
  historical products rather than deleting them.
- **Related use cases (proposed):** UC-017.

### UI-A-004 — Product editor

- **Release priority:** M.
- **Content and interaction:** Product fields, categories, media, variant/price/size info, draft and publish actions.
- **Constraints and exceptions:** Section-level validation; at least one valid variant, zero stock allowed; no stock
  overwrite; validated media.
- **Verification references:** FR-065, 070–073; UX-TC-008; AC-001.
- **Actor and entry:** Authorized catalog staff; create/edit link.
- **Layout and navigation:** Sections for basic info, organization, media, pricing, variants, size guide and search
  appearance; save draft and validate/publish separately.
- **Screen states and recovery:** Show field/section publication issues, media failure and stale data; no direct stock
  editing; retain draft input when safe.
- **Related use cases (proposed):** UC-017.

### UI-A-005 — Categories

- **Release priority:** M.
- **Content and interaction:** Category tree, name/slug, parent and status controls as approved.
- **Constraints and exceptions:** No cycles; impact/referenced record guards; exact action grants remain candidates.
- **Verification references:** FR-066; AUT and API gap.
- **Actor and entry:** Authorized staff only; category module.
- **Layout and navigation:** Hierarchy and category editor with parent selection and status, approved operations only.
- **Screen states and recovery:** Cycle/referenced-record conflict; no inferred create/update/delete grant; preserve
  tree selection after error.
- **Related use cases (proposed):** UC-018.

### UI-A-006 — Collections

- **Release priority:** M.
- **Content and interaction:** Collection list/editor, eligible product membership.
- **Constraints and exceptions:** Many-to-many; distinguish standard collections from campaigns; candidate grants not operative.
- **Verification references:** FR-067; FR-092 S separately.
- **Actor and entry:** Authorized staff only; collection module.
- **Layout and navigation:** Collection list, editor and product membership picker; separate campaign entry later.
- **Screen states and recovery:** Membership changes validated; unpublished product not exposed; unauthorized actions
  unavailable and server denied.
- **Related use cases (proposed):** UC-018, UC-029.

### UI-A-007 — Variants

- **Release priority:** M.
- **Content and interaction:** Variant SKU, attributes, price and activation.
- **Constraints and exceptions:** Unique SKU and combination; historical references preserved; inventory edit via
  dedicated actions.
- **Verification references:** FR-068–070; AC-002.
- **Actor and entry:** Authorized catalog staff; product variants.
- **Layout and navigation:** Variant list and attribute selection/editor, SKU, price and active flag; link to inventory
  rather than editing stock.
- **Screen states and recovery:** Duplicate SKU/combination, invalid price, historical reference and stale edit conflict
  shown; preserve recoverable inputs.
- **Related use cases (proposed):** UC-017.

### UI-A-008 — Inventory overview

- **Release priority:** M.
- **Content and interaction:** SKU balances, receiving/adjustment form, quantity and cost/reason, preview.
- **Constraints and exceptions:** On-hand/reserved/available separate; no negative stock; server check concurrency; no
  sellable restoration before inspection.
- **Verification references:** FR-074–079; UX-TC-009; AC-003/014/015.
- **Actor and entry:** Authorized inventory staff; inventory navigation.
- **Layout and navigation:** SKU balance list and detail; receive/adjust workflow with quantity, reason, cost as
  applicable, resulting balance preview and review.
- **Screen states and recovery:** Reject negative available stock or concurrent conflict; refresh balance and re-review;
  repeat submission must not duplicate movement.
- **Related use cases (proposed):** UC-019, UC-020.

### UI-A-009 — Stock movements

- **Release priority:** M + S (FR-081 low-stock threshold identification is S).
- **Content and interaction:** Movement history, reasons, reference and low-stock indicators.
- **Constraints and exceptions:** Append-only accountable facts; role-scoped visibility; no direct ledger overwrite.
- **Verification references:** FR-080/081; audit tests.
- **Actor and entry:** Authorized inventory staff; movement link.
- **Layout and navigation:** Chronological ledger with SKU, delta, reference, reason, timestamps and actor if permitted;
  low-stock indicators only per enabled scope.
- **Screen states and recovery:** No destructive edit; filter and retry with context; audit visibility separately
  authorized; optional low-stock threshold identification not mandatory.
- **Related use cases (proposed):** UC-019, UC-020.

### UI-A-010 — Orders

- **Release priority:** M.
- **Content and interaction:** Search/filter orders and operational queues.
- **Constraints and exceptions:** Only permitted data; pending COD and unresolved online not conflated; no unsafe bulk transition.
- **Verification references:** FR-042; UX-TC-010.
- **Actor and entry:** Authorized order staff; orders module.
- **Layout and navigation:** Search/filter and status-specific task queues; open detail for eligible operations.
- **Screen states and recovery:** No bulk transition by default; distinguish empty queue and failed query; pending COD
  vs unresolved online clearly separate.
- **Related use cases (proposed):** UC-021, UC-022.

### UI-A-011 — Order details

- **Release priority:** M.
- **Content and interaction:** Order snapshots, contact/delivery, allocation, payment, timeline,
  confirmation/packing/cancellation actions.
- **Constraints and exceptions:** State and permission guards; packed exception manager only, no handover and resolved
  booking; no refund double submission.
- **Verification references:** FR-043–048; CR-001–003; UX-TC-010.
- **Actor and entry:** Authorized order staff; order detail.
- **Layout and navigation:** Snapshot items, amounts, permitted contact/address, allocation, attempts, shipment and
  timeline; next eligible action prominent.
- **Screen states and recovery:** Manager-only packed cancellation with resolved booking/no handover; stale state
  refresh; high-impact dialog reason and evidence; no duplicate effect.
- **Related use cases (proposed):** UC-021, UC-022, UC-023, UC-011.

### UI-A-012 — Shipments

- **Release priority:** M.
- **Content and interaction:** Shipment details, booking, physical handover, tracking, failed delivery/RTO.
- **Constraints and exceptions:** Booking ≠ dispatch; reconcile unknown booking; RTO inspected; no duplicate primary
  active shipment.
- **Verification references:** FR-049–054; UX-TC-010; SA-TC-011.
- **Actor and entry:** Authorized fulfillment staff; shipment queue/order detail.
- **Layout and navigation:** Booking, reference, handover evidence, tracking, failure and RTO details; separate
  original/return/exchange shipment contexts.
- **Screen states and recovery:** Unknown booking requires reconciliation; no repeated booking; handover only after
  valid allocation; RTO receipt not restock until inspection.
- **Related use cases (proposed):** UC-023, UC-026.

### UI-A-013 — Payments

- **Release priority:** M.
- **Content and interaction:** Payment attempts/transactions, verified evidence, exception/recovery queue.
- **Constraints and exceptions:** No browser/provider unverified success; late/excess payments accountable; finance vs
  order authority distinct.
- **Verification references:** FR-033–037, 044; CR-001; UI-X-005.
- **Actor and entry:** Authorized finance/operation actor within scope; payment queue.
- **Layout and navigation:** Order reference, provider attempt, amount, verified transaction and exception; link to
  reconciliation case.
- **Screen states and recovery:** No unverified success/manual overwrite; late and excess payments tracked; hide
  unauthorized resolution actions; retain unknown state.
- **Related use cases (proposed):** UC-008, UC-021, UC-024.

### UI-A-014 — Refunds

- **Release priority:** M.
- **Content and interaction:** Obligation, item amounts, shipping applicability, prior/committed refunds, remaining cap,
  approval/execution status.
- **Constraints and exceptions:** High-impact confirmation; no execute without approved obligation; failed/unresolved
  retained; server cap check.
- **Verification references:** FR-039, 063; CR-005; UX-TC-012; SA-TC-013.
- **Actor and entry:** Authorized finance actor; refund queue.
- **Layout and navigation:** Obligation reason, net item allocation, shipping, successful and committed refunds, cap,
  approval and execution review.
- **Screen states and recovery:** If cap changes refresh and reconfirm; failed/unresolved operation remains obligation;
  do not enable second execution until safe.
- **Related use cases (proposed):** UC-027.

### UI-A-015 — Settlement

- **Release priority:** M.
- **Content and interaction:** COD collections, settlement records, references, fees/received amounts and discrepancies.
- **Constraints and exceptions:** Delivery ≠ collection ≠ settlement; unknown/mismatch remains unresolved; no silent overwrite.
- **Verification references:** FR-038; CR-008; UI-X-005.
- **Actor and entry:** Authorized finance actor; settlement queue.
- **Layout and navigation:** Separate collection and settlement records with reference, collected, fees, received and
  difference; reconcile within allowed actions.
- **Screen states and recovery:** Mismatch stays visible; delivery cannot infer cash received; no overwrite of
  historical facts; missing evidence blocks completion.
- **Related use cases (proposed):** UC-024.

### UI-A-016 — After-sales

- **Release priority:** M.
- **Content and interaction:** Request queue/detail, eligibility review, receipt, inspection, replacement and outcome.
- **Constraints and exceptions:** Role action candidates remain denied; stock restored only if sellable; same-product
  equal-value allocation after inspection.
- **Verification references:** FR-059–064; CR-004; UX-TC-011.
- **Actor and entry:** Authorized support/inventory/order/finance actors by action; after-sales queue.
- **Layout and navigation:** Request detail, item eligibility, receipt, inspection, preferred replacement, allocation
  and refund/closure status.
- **Screen states and recovery:** Separate actor grants; disputed inspection and unavailable replacement visible;
  pending refund not closed; no restock before sellable inspection.
- **Related use cases (proposed):** UC-025, UC-026, UC-027.

### UI-A-017 — Customers

- **Release priority:** M.
- **Content and interaction:** Search permitted customer records for legitimate operations.
- **Constraints and exceptions:** Masked/minimal information and scope guards; no unrestricted export or enumeration.
- **Verification references:** FR-086; BR-045; SEC.
- **Actor and entry:** Authorized staff; customer module.
- **Layout and navigation:** Scoped search and minimal result columns; open permitted customer details.
- **Screen states and recovery:** No broad export or unrelated search; generic denial and safe retry; avoid exposing
  contact details unnecessarily.
- **Related use cases (proposed):** UC-028.

### UI-A-018 — Customer details

- **Release priority:** M + S.
- **Content and interaction:** Permitted customer information, authorized linked records; support notes only if enabled.
- **Constraints and exceptions:** No finance or unrelated customer data inferred; support notes FR-087 S.
- **Verification references:** FR-086/087; privacy and authorization tests.
- **Actor and entry:** Authorized staff; customer result.
- **Layout and navigation:** Permitted profile and order/support context; optional support-note editor only in S release.
- **Screen states and recovery:** No additional scope from linked record; no silent change of historical snapshots; note
  error preserves non-secret input.
- **Related use cases (proposed):** UC-028.

### UI-A-019 — Coupons

- **Release priority:** S.
- **Content and interaction:** Coupon eligibility, usage, date, activation controls.
- **Constraints and exceptions:** No enabled MVP coupons; exact money and maximum one coupon when enabled.
- **Verification references:** FR-090/091; CR-005; v1.1.
- **Actor and entry:** Authorized marketing actor when S enabled; promotions navigation.
- **Layout and navigation:** Coupon list, editor for code, dates, eligibility, discount and limits; activate/deactivate.
- **Screen states and recovery:** Expired/invalid coupon cannot apply; one per order and nonnegative merchandise;
  invalid values or conflicts shown before publish.
- **Related use cases (proposed):** UC-029.

### UI-A-020 — Campaigns

- **Release priority:** S.
- **Content and interaction:** Campaign editor and featured collections.
- **Constraints and exceptions:** Separate campaign management from mandatory ordinary collection management; free
  delivery campaign deferred.
- **Verification references:** FR-092; v1.1.
- **Actor and entry:** Authorized marketing actor when S enabled; campaign navigation.
- **Layout and navigation:** Campaign list/editor, featured collection and scheduling controls within contract.
- **Screen states and recovery:** Do not equate ordinary collections with marketing campaign; time/eligibility conflicts
  explained; no MVP campaign access.
- **Related use cases (proposed):** UC-029.

### UI-A-021 — Content

- **Release priority:** M + S.
- **Content and interaction:** Mandatory policy/content management; later homepage banners and featured content.
- **Constraints and exceptions:** Separate FR-094 from FR-093; policy role approved narrowly, publish decomposition and
  endpoint unresolved.
- **Verification references:** FR-094 M, 093 S; AUT and API gap.
- **Actor and entry:** Authorized policy/content actor; content navigation.
- **Layout and navigation:** Separate mandatory policy editing/publication area from S homepage/banner management;
  draft/published distinction and preview as proposed.
- **Screen states and recovery:** Exact publish grant/endpoint pending; no candidate action enabled; validation errors
  remain in context; public view uses published content.
- **Related use cases (proposed):** UC-029, UC-015.

### UI-A-022 — Reports

- **Release priority:** S + C.
- **Content and interaction:** Date/status filters, recognized sales/discounts/refunds/COGS, inventory and permitted CSV
  later.
- **Constraints and exceptions:** Asia/Dhaka ranges, later adjustments, sales vs collections/settlement; report/export
  scoped and release gated.
- **Verification references:** FR-095–097 S, 098 C; CR-008.
- **Actor and entry:** Authorized report viewer when S enabled; report navigation.
- **Layout and navigation:** Date/status filters, recognized sales and inventory summaries, accessible table alongside
  charts; CSV only C.
- **Screen states and recovery:** Empty period vs unavailable data; timezone and metric definitions visible; no inferred
  settlement; scoped export only if enabled.
- **Related use cases (proposed):** UC-030.

### UI-A-023 — Staff

- **Release priority:** M.
- **Content and interaction:** Staff list, activation/deactivation and authorized role entry.
- **Constraints and exceptions:** Revocation applies server-side; cannot grant self privilege; no arbitrary permissions.
- **Verification references:** FR-083–085; UX-TC-013.
- **Actor and entry:** Authorized admin; staff navigation.
- **Layout and navigation:** List and account creation/activation/deactivation forms; role assignments link to separate
  workflow.
- **Screen states and recovery:** Confirm high-impact change; revocation enforced server-side; no self-escalation;
  denied or stale change refreshes state.
- **Related use cases (proposed):** UC-031.

### UI-A-024 — Roles

- **Release priority:** M.
- **Content and interaction:** Predefined role assignments, restricted approval request/review, audit context.
- **Constraints and exceptions:** Separate owner-authorized approval; exact bootstrap/approver action unresolved; UI not
  an authority.
- **Verification references:** FR-084/085; CR-007; UI-X-004.
- **Actor and entry:** Authorized admin/approver only; roles module.
- **Layout and navigation:** Predefined roles, current assignments and restricted request review entry; show approval requirement.
- **Screen states and recovery:** No unrestricted permission editor or self-approval; unresolved grant stays denied;
  stale approval cannot apply revoked authority.
- **Related use cases (proposed):** UC-031.

### UI-A-025 — Settings

- **Release priority:** M.
- **Content and interaction:** Supported delivery/business configuration fields, current values, validation and confirm.
- **Constraints and exceptions:** Only authorized configurable values; fixed policies not editable by implication; exact
  zone/calendar/ranges open.
- **Verification references:** FR-049, 089; BRP configuration register.
- **Actor and entry:** Authorized settings actor; settings navigation.
- **Layout and navigation:** Grouped supported delivery and business settings with current value, units, validation and
  confirmation.
- **Screen states and recovery:** Zone, calendar and bounds not invented; fixed policies not editable; refresh
  concurrent values; no access beyond grants.
- **Related use cases (proposed):** UC-031, UC-023.

### UI-A-026 — Audit logs

- **Release priority:** M.
- **Content and interaction:** Searchable audit/activity history, filter and permitted record detail.
- **Constraints and exceptions:** Redact secrets; no destructive edit or unrestricted export; scope-sensitive access.
- **Verification references:** FR-088, 099; AUTH/SEC.
- **Actor and entry:** Authorized audit viewer; audit navigation.
- **Layout and navigation:** Filters and bounded searchable activity table; detail for permitted reference, actor,
  timestamp and reason.
- **Screen states and recovery:** Redact secrets, no destructive edit; denied resource generic; no export implied;
  failed query retains filters.
- **Related use cases (proposed):** UC-032.

### UI-X-001 — Email verification

- **Release priority:** M.
- **Content and interaction:** Verification result and safe resend/continue action.
- **Constraints and exceptions:** Expired/invalid/repeated token feedback, no account enumeration.
- **Verification references:** FR-003; security policy.
- **Actor and entry:** Registered applicant; verification continuation/link.
- **Layout and navigation:** Verification result and approved resend/continue; sign-in or safe return.
- **Screen states and recovery:** Expired/invalid/used token state; no enumeration; retry only per SEC policy.
- **Related use cases (proposed):** UC-001.

### UI-X-002 — Staff MFA setup

- **Release priority:** M.
- **Content and interaction:** MFA enrollment instruction and confirmation for required staff.
- **Constraints and exceptions:** Do not expose secret outside authorized enrollment; recovery/bootstrap procedure open.
- **Verification references:** FR-082, 085; SPIKE-006.
- **Actor and entry:** Required staff; authorized enrollment continuation.
- **Layout and navigation:** Explain setup, protected enrollment secret and accessible confirmation; exit to challenge
  when complete.
- **Screen states and recovery:** No privileged session until required MFA; recovery/bootstrap contract unresolved; no
  secret logged or copied into error state.
- **Related use cases (proposed):** UC-016.

### UI-X-003 — Staff MFA challenge

- **Release priority:** M.
- **Content and interaction:** MFA challenge with accessible code entry, paste and retry guidance.
- **Constraints and exceptions:** No protected actions before successful assurance; error/retry limits; never log codes.
- **Verification references:** FR-085; UX-TC-013.
- **Actor and entry:** Required staff; login challenge.
- **Layout and navigation:** Labelled code field, paste support and submit; safe recovery link only if approved.
- **Screen states and recovery:** Invalid/expired code, throttling and session expiry; no bypass; clear secrets after
  submission as appropriate.
- **Related use cases (proposed):** UC-016.

### UI-X-004 — Privileged approval review

- **Release priority:** M.
- **Content and interaction:** Privileged assignment request, requested role, proposer, decision and audit reference.
- **Constraints and exceptions:** No self-approval; actor authority candidate not granted; approval workflow unresolved.
- **Verification references:** FR-084/085; CR-007; AUT.
- **Actor and entry:** Authorized independent approver; privileged request review.
- **Layout and navigation:** Requested role, target, proposer, evidence, authority and review outcome; audit reference.
- **Screen states and recovery:** Exact approver action pending; no self-approval or provisional execution;
  revoked/stale request denied.
- **Related use cases (proposed):** UC-031.

### UI-X-005 — Reconciliation case details

- **Release priority:** M.
- **Content and interaction:** Reconciliation case evidence, attempt/reference, known/unknown state, permitted
  resolution action.
- **Constraints and exceptions:** No unsafe manual success/overwrite/retry; exact action permissions unresolved.
- **Verification references:** FR-034–039, 044, 054, 063; CR-001/005.
- **Actor and entry:** Authorized reconciliation actor; payment/refund/shipment exception queue.
- **Layout and navigation:** Case evidence, references and known/unknown state, investigation and approved resolution controls.
- **Screen states and recovery:** No unsafe retry or manual fabricated success; retain unknown; candidate write actions
  denied; conflict refresh.
- **Related use cases (proposed):** UC-008, UC-023, UC-024, UC-027.

### UI-X-006 — Session expired / access denied

- **Release priority:** M.
- **Content and interaction:** Session expiry and access-denied recovery.
- **Constraints and exceptions:** Differentiate login required from denied; avoid leaking protected resource existence;
  safe retry/re-auth.
- **Verification references:** FR-008, 085; NFR-006–016; SEC.
- **Actor and entry:** Any protected audience; expired session or denied request.
- **Layout and navigation:** Distinguish login-required from authorization denial; safe navigation and reauthentication
  if appropriate.
- **Screen states and recovery:** Do not reveal resource existence; preserve only safe context; do not replay
  irreversible action automatically.
- **Related use cases (proposed):** UC-002, UC-010, UC-016, UC-031.

### UI-X-007 — System unavailable / maintenance

- **Release priority:** M support.
- **Content and interaction:** Unavailable/maintenance message, retry or safe exit.
- **Constraints and exceptions:** Do not assert order failure on network timeout; no stack trace or secret.
- **Verification references:** NFR-027; reliability requirements; operational review.
- **Actor and entry:** Any audience; service unavailability.
- **Layout and navigation:** Plain-language unavailable state, safe retry, return or support information if published.
- **Screen states and recovery:** No false transaction failure; route to outcome lookup after recovery; no stack traces
  or secrets.
- **Related use cases (proposed):** UC-007, UC-008, UC-023, UC-027.

### UI-X-008 — Data privacy request handling

- **Release priority:** M support / unresolved action.
- **Content and interaction:** Privacy request intake/review and authorized anonymization status.
- **Constraints and exceptions:** No destructive delete of transaction facts; exact scope, route and actor grant
  unresolved; deny until approved.
- **Verification references:** DR/privacy and BRP retention; AUT/SEC; EP gap.
- **Actor and entry:** Authorized privacy actor; approved privacy workflow if available.
- **Layout and navigation:** Request intake/review and anonymization outcome; record scope, reason and retained facts.
- **Screen states and recovery:** No direct delete of financial/history data; candidate actor and route unresolved; deny
  writes until approved.
- **Related use cases (proposed):** UC-028, UC-031.

### Coverage and release reconciliation

FR-055 notifications are cross-cutting; their delivery failure cannot invalidate a committed purchase. FR-007 guest
checkout, FR-030 duplicate submit, FR-031 COD, FR-049 delivery settings and FR-094 policy display/management are covered
even when omitted in original screen mappings. FR-100 verified-purchase reviews have no standalone ID: gated PDP subview
and possible moderation subview remain proposed C additions. No new route or permission is approved. See SRS and future
full RTM for detailed coverage.

<a id="section-09-responsive-design"></a>

## 09. Responsive design

Original grid (§6.12), maximum content width 1440 px, full-bleed campaign exception, fluid admin with approximately 248
px expanded and 64 px collapsed sidebar, mobile drawer. Preserve content-driven breakpoints; no device-specific route.
Source responsive test widths: 320, 360, 390, 640, 768, 1024, 1280, 1440, 1920 px. Test core functionality and reflow at
these widths; tables may scroll within a labeled accessible region, not the entire page. Compact 320 px product grid can
fall back to one column. Sticky actions must not cover focused controls or errors. Exact breakpoint implementation and
layout measurements follow Doc 16 and actual design validation.

| Breakpoint | Screen width | Grid | Page gutter |
| --------------------------- | ------------ | ---------- | ----------- |
| Compact mobile | 320–639 px | 4 columns | 16 px |
| Large mobile / small tablet | 640–767 px | 6 columns | 20 px |
| Tablet | 768–1023 px | 8 columns | 24 px |
| Desktop | 1024–1439 px | 12 columns | 32 px |
| Wide desktop | 1440 px+ | 12 columns | 40–64 px |

| Component | Mobile | Tablet | Desktop |
| ---------------- | ----------------------------- | ------------------- | ---------------------------- |
| Header | Compact, drawer navigation | Compact navigation | Full navigation |
| Hero | Stacked image and copy | Stacked or split | Editorial split layout |
| Product grid | 2 columns\* | 3 columns | 4 columns |
| Filters | Full-height drawer | Drawer or sidebar | Sidebar |
| PDP | Gallery above product details | Stacked or split | Two-column layout |
| Cart | Single column | Flexible columns | Items and summary columns |
| Checkout | Single column | Flexible summary | Two-column form and summary |
| Account | Compact navigation | Adaptive navigation | Sidebar |
| Admin navigation | Drawer | Collapsed sidebar | Expanded sidebar |
| Admin forms | Single column | Mixed layout | Two-column where appropriate |
| Admin tables | Prioritized data and scroll | Adaptive columns | Full task-oriented table |

Use content-driven breakpoints. Test at all nine widths; verify no unintended page-level horizontal scrolling, keyboard
focus not covered by sticky UI, readable product cards at 320 px (single-column fallback allowed), and task-essential
table data available on small screens. Use desktop form/summary columns for checkout and mobile collapsible summary; do
not hide payable total or errors. Layout values are design baselines, not tested measurements.

<a id="section-10-status-feedback-and-motion"></a>

## 10. Status, feedback and motion

### Original status presentation (§6.40)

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

The table is a selected source mapping, not an exhaustive status enum. WFS governs all states. For unresolved
payment/refund or failed delivery/RTO, display a contextual warning and recovery action only if eligible; do not map a
refund or settlement status to an order state. For denied access show secure recovery rather than a resource-specific
error. Color is supplemental to text and accessible semantics.

### Feedback rules (§6.41)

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

### Motion (§6.42)

| Interaction | Proposed duration |
| ---------------------- | ----------------- |
| Hover / press feedback | 100–150 ms |
| Dropdown / popover | 150–200 ms |
| Dialog / drawer | 200–250 ms |
| Layout transition | 200–300 ms |

For final drafting, give each shared state a persistent textual meaning and recovery action when applicable. Loading
does not imply success, empty is distinct from filtered zero, and errors must not erase forms or filters. Use safe
operation identity on retried writes. Do not use disappearing toast alone for critical payment or reconciliation issues.
Status labels must not collapse independent domains into one “completed” state. Use reduced-motion preference; no
auto-playing carousel, scroll hijacking, or decorative infinite motion.

<a id="section-11-accessibility-and-localization"></a>

## 11. Accessibility and localization

Source NFR-024 targets WCAG 2.2 AA storefront; NFR-025 requires keyboard navigation for core shopping/admin workflows.
Apply source accessibility principles to admin without falsely claiming formal admin conformance. The 44 × 44 px project
touch target is preferred, distinct from WCAG AA minimum target-size criteria. Normal text 4.5:1, large text 3:1,
essential control contrast 3:1 where applicable. These are targets, not conformance results. Original selected contrast
calculations belong in Doc 16; verify actual rendered text, focus, overlays and imagery in browser. No primary user
testing or accessibility scan performed. English UI with Bengali Unicode/font support; do not imply a full Bangla
localization release. BDT formatting and Asia/Dhaka business time; show exact server-authoritative money and time-based
eligibility, not client-clock guesses.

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

Proposed verification: keyboard-only end-to-end shopping and admin workflows; focus visibility/return focus and no traps
outside intended modal; accessible names, error association, live updates, color-independent status, text zoom/reflow;
screen reader review of size selector, gallery, tables, MFA and checkout; automated axe checks plus manual review.
Preserve password manager and code paste support. Define actual browser/device/AT matrix in test plan and validate after
implementation. Do not claim automated checks alone establish WCAG compliance.

<a id="section-12-user-flows-and-prototype-requirements"></a>

## 12. User flows and prototype requirements

The following Mermaid diagrams are source-supported interface projections, not formal executable state machines. WFS
owns state transitions and UCS owns detailed scenarios. All operations are contingent on server authority, business
conditions and release applicability. No native design file or tested prototype is claimed.

### Purchase journey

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
  K -->|Yes| M{Payment method}
  M -->|COD| N[Order received, awaiting verification]
  M -->|Online| O[Provider handoff and verified result]
  N --> P[Authorized tracking]
  O --> P
```

### Payment recovery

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

### Account and guest access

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

### After-sales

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

### Admin fulfillment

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

### Refund and privileged operations

```mermaid
flowchart TD
  A[Authorized request or obligation] --> B[Review target, scope and evidence]
  B --> C{All guards and approvals satisfied?}
  C -->|No| D[Deny, correct or await independent approval]
  C -->|Yes| E[Explicit confirmation]
  E --> F[Server executes eligible operation]
  F --> G{Authoritative outcome known?}
  G -->|Yes| H[Show recorded outcome and audit reference]
  G -->|No| I[Persistent unresolved case and safe reconciliation]
```

Create high-fidelity designs and clickable prototypes progressively ahead of implementation slices: storefront discovery
and catalog/inventory first, then guest COD journey, then online payment and recovery, fulfillment, after-sales,
administration and later enhancements. For each slice, design representative desktop/mobile layouts, loading/empty/error
and critical permission/financial states before coding. Include annotated focus behavior, state guards, field
constraints and handoff references. Do not require all 56 high-fidelity frames before starting development. Figma
artifacts, licenses and interaction tests are pending.

<a id="section-13-usability-validation"></a>

## 13. Usability validation

Use the source tasks and initial targets below as planned evaluation, not measured results. Record participant
characteristics and sample limitations, device/viewport, completion, errors, comprehension and remediation; distinguish
simulated staff from actual commercial users. No claim of statistical validation. Document 21 owns test execution and
evidence. Test purchase and admin workflows with keyboard-only use, manual accessibility checks, automated axe checks,
real browser viewport inspection and network/authorization/financial exception scenarios; automated checks alone do not
establish WCAG compliance.

Original 14 UX-TC tasks and eight illustrative UX success criteria follow. Use small formative study only after
high-fidelity prototype or usable implementation, record sample and task success/time/errors/assistance/comprehension;
no market-wide inference. No tests executed. UX-TC-013 is an authorized role assignment task, not permission to bypass
separate approval.

| Test ID | Participant | Task |
| --------- | ----------------- | ------------------------------------------------- |
| UX-TC-001 | Customer | নির্দিষ্ট size ও price range-এর Panjabi খুঁজে বের করা |
| UX-TC-002 | Customer | Size guide ব্যবহার করে suitable variant নির্বাচন |
| UX-TC-003 | Customer | Account ছাড়া COD order সম্পন্ন |
| UX-TC-004 | Customer | Delivery charge এবং final payable total identify |
| UX-TC-005 | Customer | Failed payment থেকে safe recovery |
| UX-TC-006 | Guest customer | Verified order tracking |
| UX-TC-007 | Customer | Eligible size exchange request |
| UX-TC-008 | Catalog Manager | Valid product create and publish |
| UX-TC-009 | Inventory Manager | SKU stock receive and verify |
| UX-TC-010 | Order Operator | COD order confirm এবং dispatch |
| UX-TC-011 | Customer Support | Return request review |
| UX-TC-012 | Finance Operator | Partial refund eligibility identify |
| UX-TC-013 | System Admin | Authorized staff role assignment |
| UX-TC-014 | Keyboard user | Complete core purchase flow |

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

<a id="section-14-handoff-and-governance"></a>

## 14. Handoff and governance

Use shared foundations → semantic tokens → primitives → domain components → feature compositions → pages. Primitives do
not call domain APIs. Design System (Document 16) owns exact tokens and component behavior; source assets and component
code become authoritative once created. Keep Figma organized by cover, brand, foundations, components, desktop
storefront, mobile storefront, account, admin, responsive/edge states, prototypes, handoff and archive, as in original
§6.50. Use stable screen IDs and acceptance references in design frames and tests; link to approved specifications
instead of duplicating business rules and API contracts. Obtain licensed images/fonts and confirm asset performance
before release. Changes to scope, policies or access require formal impact review; a visual prototype cannot authorize
such changes. Source handoff checklist follows.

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

<a id="section-15-traceability-and-open-issues"></a>

## 15. Traceability and open issues

Original mapping, decisions and risk register are preserved below as source snapshots. Full living traceability and
risks/decisions belong to Documents 19–20. All eight approved CRs are reflected in the applicable screen behavior:
CR-001 payment recovery (C008/A013/X005); CR-002 COD expiry (C009/A011); CR-003 packed cancellation (C016/A011); CR-004
exchange (C018/A016); CR-005 financial allocation (C007/A014); CR-006 cart merge (C006/C010); CR-007 authorization
(A023/A024/X004); CR-008 reporting (A015/A022). No SRS priority or grant changes. Audit findings are design/document
gaps rather than observed runtime defects.

### Original requirements-to-design mapping (§6.52)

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

### Original design decisions (§6.53)

| Decision ID | Proposed decision |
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

### Original design risks (§6.54)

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

### Audit findings and resolution gates

All findings are document-level analysis, not evidence of an implemented UI defect. Priority denotes impact if
unaddressed; resolution or implementation validation remains pending where indicated and does not silently amend
approved requirements. Open items are resolved before their relevant slice, not all before repo kickoff.

| ID | Impact | Source / baseline | Finding and proposed treatment | Resolution gate |
| --- | --- | --- | --- | --- |
| UX-G01 | High | §6.36–38; SRS | 56 logical views are not routes; do not prescribe a one-to-one route map. | Doc 15 / routing |
| UX-G02 | High | §6.28; FR-095–097 S | Overview shell is M support; advanced analytics and chart data are S. Preserve task navigation without new metric permission. | Admin shell |
| UX-G03 | High | UI-A-021; FR-093/094; AUT | Mandatory policies separated from banner CMS; policy publication decomposition and candidate endpoint unresolved. | Content slice |
| UX-G04 | Medium | UI-C-014; FR-006 S | Saved addresses deferred; one-time checkout address M. | Account slice |
| UX-G05 | Medium | UI-C-019; FR-016 C | Wishlist not mandatory; gate navigation and actions. | v1.2 |
| UX-G06 | Medium | FR-100 C; §6.15 | Review submission/moderation missing named views; candidate PDP/admin subviews only. | v1.2 |
| UX-G07 | High | UI-C-007; FR-007,023–031 | Guest CTA prominent; no login gate; coupon control only when enabled. | Checkout |
| UX-G08 | High | CR-005; FR-027 | Itemized total exact and server-authoritative; change requires explicit reconfirmation. | Checkout |
| UX-G09 | High | CR-006; UI-C-006 | Merge notice and safe retry; no reservation and no duplicated items. | Cart |
| UX-G10 | High | FR-028/030; AC-003 | Concurrent last unit and duplicate submission require reliable conflict/known-or-unknown outcome UI. | Checkout |
| UX-G11 | High | CR-001; §6.24 | 15-minute timer denotes initiation eligibility, not release; 60-minute escalation not automatic failure. | Payment |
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
| UX-G26 | Medium | §6.19; API | URL persistent filters; load-more vs cursor wire shape not finalized; restore state and handle invalid params. | Catalog |
| UX-G27 | Medium | §6.39; NFR-023 | 320–1920 px, nine test widths; table scrolling constrained; no layout conformance yet. | UI QA |
| UX-G28 | High | §6.43–44; NFR-024/025 | Contrast samples not full WCAG verification; manual keyboard/AT plus automated checks. | UI QA |
| UX-G29 | Medium | §6.40–41 | Independent status domains; incomplete status treatment for RTO, unresolved refunds/attempts and access denied; derive from WFS. | Shared UI |
| UX-G30 | Medium | §6.42 | Reduced motion and no decorative auto-play; test actual focus and transitions. | Doc 16 / UI QA |
| UX-G31 | Medium | §6.6/57 | Moodboard images are not licensed assets; no final logo or product photography. | Design assets |
| UX-G32 | Medium | §6.8; NFR localization | Bengali glyphs and BDT formatting need browser tests; no promise of translated UI. | UI QA |
| UX-G33 | High | §6.45–46 | Usability tasks and targets planned only; record small sample limitations, no fabricated success rates. | Doc 21 / prototype |
| UX-G34 | Medium | §6.50/55/57 | Native Figma and full high-fidelity missing; create slice by slice; no claim of existing designs. | Phase 08 design tasks |
| UX-G35 | Medium | §6.52; SRS | Selected mapping incomplete; full RTM later; FR-055 cross-cutting, FR-007/030/031/049/094 explicit in relevant screens. | Doc 20 |
| UX-G36 | High | UI-A-005/006/016; AUT | Category/collection and after-sales action grants incomplete; no actionable UI until grant approved. | Feature gate |
| UX-G37 | Medium | §6.29; CR-008 | Charts illustrative only; accessible tabular alternatives, correct period and metric definitions. | v1.1 reporting |
| UX-G38 | High | §6.30; NFR-028 | Bulk actions only safe and approved; refund/verification/unsafe state changes not blindly bulk-operated. | Admin UI |
| UX-G39 | Medium | BRP settings; UI-A-025 | Delivery zones, working-day calendar, exact config ranges open; no invented data or UI edit authority. | Delivery/settings |
| UX-G40 | High | UI-C-018/022; BRP | Commercial policy wording and legal exceptions not commercially validated; mark demo and retain review path. | Commercial launch |
| UX-G41 | Medium | §6.47–49; SDD/ENG | Do not duplicate design system or API contracts; exact frontend paths, dependencies and tokens validated in slice. | Doc 16 / implementation |

### Residual decision gates

Do not enable candidate grants, provisional approval actions, or unsupported endpoint operations. Resolve exact guest
proof binding, MFA bootstrap/recovery, revocation concurrency, evidence upload limits/private access, policy publish
API/decomposition, settlement and reconciliation actions, privacy handling, delivery zone/calendar and configurable
bounds before their affected slice. Route composition, API pagination shape, exact responsive implementation, design
tokens, asset licensing and browser/AT coverage remain design/implementation tasks. Keep optional features deferred.
Audit status does not imply closure; runtime evidence and commercial validation are pending.

<a id="section-16-approval"></a>

## 16. Approval

| Item | Status |
| --- | --- |
| Original Phase 06 design intent | Approved project baseline |
| SRS v1.1 and Documents 01–14 | Approved by project owner |
| Document 15 blueprint | Approved by project owner |
| Final UXD specification | Approved |
| Proposed screen-level elaborations | For owner review; not new requirements or grants |
| Native Figma designs / prototypes | Pending |
| Browser, keyboard, accessibility and usability verification | Pending |
| Commercial policy and provider validation | Pending |

Maintain this specification only for changes to observable behavior, navigation, view inventory or approved design
requirements. Keep implementation details in code, tokens/components in Document 16, evidence in tests, and live tasks
in the project backlog. A project owner approval establishes the document baseline, not proof of implementation or
legal/accessibility compliance.

<a id="section-appendix-a-source-traceability-and-original-view-inventory"></a>

## Appendix A — Source traceability and original view inventory

Source: original `SHAAJ.md` Phase 06. Section numbers are stable references to the original conversation; line positions
below refer to the supplied export. Original tables are preserved for provenance; operative behavior follows approved
current baseline and the reconciled main specification.

| Source sections | Content | Final owner |
| --- | --- | --- |
| §§6.1–6.2 (start L8490) | Document metadata and roadmap | Doc 15 |
| §§6.3–6.4 (start L8529) | Research directions and design principles | Doc 15 |
| §§6.5–6.8 (start L8579) | Brand, creative direction and typography | Doc 15 summary / Doc 16 foundations |
| §§6.9–6.14 (start L8686) | Tokens, components, layout and interaction | Doc 16; Doc 15 responsive rules |
| §§6.15–6.16 (start L8978) | Storefront/admin sitemaps | Doc 15 |
| §§6.17–6.27 (start L9111) | Customer shopping, checkout and after-sales | Doc 15 |
| §§6.28–6.35 (start L9518) | Admin operations, tables, finance and workflows | Doc 15 |
| §§6.36–6.38 (start L9903) | 56 view inventory | Doc 15 |
| §§6.39–6.42 (start L9982) | Responsive, status, feedback and motion | Doc 15; Doc 16 component styles |
| §§6.43–6.44 (start L10094) | Accessibility and component behaviors | Doc 15 workflow / Doc 16 component |
| §§6.45–6.46 (start L10145) | Usability and success criteria | Doc 15; Doc 21 execution evidence |
| §§6.47–6.51 (start L10185) | Development handoff and Figma structure | Doc 15; Doc 16; actual source assets |
| §§6.52–6.54 (start L10404) | Selected traceability, UX decisions and risks | Doc 15 snapshot / Docs 19–20 living registers |
| §§6.55–6.57 (start L10476) | Deliverables, limitations and governance | Doc 15 |

### Customer views (source §6.36)

| Screen ID | Screen | Essential content / actions | FR reference |
| --------- | ------------------ | ----------------------------------------------- | ------------- |
| UI-C-001 | Homepage | Hero, categories, featured products | 009 |
| UI-C-002 | Category listing | Filters, sorting, product grid | 010, 013, 014 |
| UI-C-003 | Collection listing | Collection information, products | 011 |
| UI-C-004 | Search results | Search query, results, filters | 012–014 |
| UI-C-005 | Product details | Gallery, price, variants, size guide | 015, 017 |
| UI-C-006 | Cart | Items, quantities, subtotal, removal | 017–022 |
| UI-C-007 | Checkout | Contact, address, delivery, payment | 023–030 |
| UI-C-008 | Payment result | Success, failure, verification, recovery | 032–037 |
| UI-C-009 | Order confirmation | Order reference, amount, next action | 029, 047 |
| UI-C-010 | Login | Credentials, recovery link | 002 |
| UI-C-011 | Registration | Account creation and verification | 001, 003 |
| UI-C-012 | Password recovery | Request and reset credentials | 004 |
| UI-C-013 | Customer account | Profile and security settings | 005, 008 |
| UI-C-014 | Addresses | Create, edit and remove saved addresses | 006 |
| UI-C-015 | Order history | Customer order list | 040 |
| UI-C-016 | Order details | Items, payment, timeline, eligible cancellation | 040, 046, 053 |
| UI-C-017 | Guest tracking | Order verification and scoped access | 041 |
| UI-C-018 | Return / exchange | Item selection, reason, evidence, status | 056–058, 064 |
| UI-C-019 | Wishlist | Saved products | 016 |
| UI-C-020 | About | Brand information and storytelling | 009, 094 |
| UI-C-021 | Contact & support | Contact channels and assistance | 094 |
| UI-C-022 | Policy pages | Delivery, returns, privacy and terms | 094 |

### Administration views (source §6.37)

| Screen ID | Screen | Essential content / actions | FR reference |
| --------- | ------------------ | -------------------------------------------- | ------------ |
| UI-A-001 | Staff login | Credentials and required MFA | 082, 085 |
| UI-A-002 | Dashboard | Authorized operational summary | 095–097 |
| UI-A-003 | Product listing | Search, filter, create, edit | 065 |
| UI-A-004 | Product editor | Product fields, media, publication | 065, 070–073 |
| UI-A-005 | Categories | Hierarchy and category management | 066 |
| UI-A-006 | Collections | Collection details and product assignment | 067 |
| UI-A-007 | Variants | Attributes, SKU, price and activation | 068–070 |
| UI-A-008 | Inventory overview | SKU balances, receiving and adjustments | 074–079 |
| UI-A-009 | Stock movements | Movement history and operation details | 080, 081 |
| UI-A-010 | Orders | Search, filters, operational queues | 042 |
| UI-A-011 | Order details | Confirmation, packing, cancellation, history | 043–048 |
| UI-A-012 | Shipments | Booking, handover, tracking and exceptions | 050–054 |
| UI-A-013 | Payments | Attempts, transactions and verification | 033–037 |
| UI-A-014 | Refunds | Obligations, approvals and execution | 039, 063 |
| UI-A-015 | Settlement | Collections, settlements and reconciliation | 038 |
| UI-A-016 | After-sales | Return review, inspection and exchange | 059–064 |
| UI-A-017 | Customers | Authorized customer search | 086 |
| UI-A-018 | Customer details | Permitted information and support notes | 086, 087 |
| UI-A-019 | Coupons | Eligibility, limits, dates and status | 090, 091 |
| UI-A-020 | Campaigns | Promotional campaigns | 092 |
| UI-A-021 | Content | Homepage, banners and policy information | 093, 094 |
| UI-A-022 | Reports | Sales, inventory and financial reporting | 095–098 |
| UI-A-023 | Staff | Staff account lifecycle | 083 |
| UI-A-024 | Roles | Permissions and restricted assignments | 084, 085 |
| UI-A-025 | Settings | Delivery and business configuration | 049, 089 |
| UI-A-026 | Audit logs | Authorized activity history | 088, 099 |

### Supporting views (source §6.38)

| New ID | Supporting view | Reason |
| -------- | -------------------------------- | ------------------------------------- |
| UI-X-001 | Email verification | Customer registration completion |
| UI-X-002 | Staff MFA setup | Privileged authentication |
| UI-X-003 | Staff MFA challenge | Secure login completion |
| UI-X-004 | Privileged approval review | Restricted role assignments |
| UI-X-005 | Reconciliation case details | Unknown external transaction outcomes |
| UI-X-006 | Session expired / access denied | Secure recovery and navigation |
| UI-X-007 | System unavailable / maintenance | Operational failure communication |
| UI-X-008 | Data privacy request handling | Authorized anonymization workflow |

<a id="section-appendix-b-document-validation-and-limitations"></a>

## Appendix B — Document validation and limitations

Count reconciliation: the approved blueprint acceptance gate lists 10 component accessibility rows, but original §6.44
contains 11 (including Data table). All 11 are retained. FR-081 low-stock threshold identification is S per approved
SRS; UI-A-009 is consequently a mixed M/S view rather than a mandatory low-stock feature. These are corrections to
blueprint descriptions, not changes to requirements.

Static checks verify all 56 original view IDs/names, individual specifications and source register rows, original
DP/UXD/UX-TC identifiers, audit findings, responsive widths and section structure. Source-supported interface diagrams
are unrendered unless a separate render check is recorded. No application, native Figma design, usability session,
accessibility scan or provider integration was executed. Source wording is retained in the original registers, including
mixed-language historical descriptions; the operative elaborations are English. Document status remains pending owner
approval.
