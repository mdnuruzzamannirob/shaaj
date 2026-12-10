# SHAAJ — Design System

Software Engineering Case Study | SHAAJ — সাজ

## Contents

- [SHAAJ — Design System](#shaaj--design-system)
  - [Contents](#contents)
  - [00. Document Control](#00-document-control)
  - [01. Brand Foundations](#01-brand-foundations)
  - [02. Token Architecture](#02-token-architecture)
    - [Foundation tokens (8)](#foundation-tokens-8)
    - [Action values (7)](#action-values-7)
    - [Status pairs (5)](#status-pairs-5)
  - [03. Typography \& Localization](#03-typography--localization)
  - [04. Spacing, Radius \& Elevation](#04-spacing-radius--elevation)
  - [05. Responsive Layout](#05-responsive-layout)
  - [06. Component Library](#06-component-library)
    - [Actions](#actions)
    - [Form controls](#form-controls)
    - [Selection](#selection)
    - [Navigation](#navigation)
    - [Product commerce](#product-commerce)
    - [Checkout](#checkout)
    - [Data display](#data-display)
    - [Feedback](#feedback)
    - [Overlays](#overlays)
    - [Media](#media)
    - [Operations](#operations)
    - [Shared component contract](#shared-component-contract)
    - [Individual token, view and verification associations](#individual-token-view-and-verification-associations)
    - [Data-table and chart specialization](#data-table-and-chart-specialization)
    - [Supporting compositions](#supporting-compositions)
  - [07. Interaction States \& Feedback](#07-interaction-states--feedback)
    - [Original domain status labels (§6.40)](#original-domain-status-labels-640)
    - [Original feedback roles (§6.41)](#original-feedback-roles-641)
    - [Interaction state contract (derived usage)](#interaction-state-contract-derived-usage)
  - [08. Motion \& Transitions](#08-motion--transitions)
  - [09. Accessibility \& Inclusive Design](#09-accessibility--inclusive-design)
    - [Original accessibility requirements (§6.43)](#original-accessibility-requirements-643)
    - [Original component accessibility requirements (§6.44)](#original-component-accessibility-requirements-644)
    - [Static contrast calculation](#static-contrast-calculation)
  - [10. Design-to-Code \& Handoff](#10-design-to-code--handoff)
    - [Planned Figma structure (§6.50)](#planned-figma-structure-650)
    - [Handoff checklist (12 source criteria)](#handoff-checklist-12-source-criteria)
  - [11. Verification \& Traceability](#11-verification--traceability)
    - [SRS quality references](#srs-quality-references)
  - [12. Audit \& Open Decisions](#12-audit--open-decisions)
    - [Candidate decisions to carry forward](#candidate-decisions-to-carry-forward)
  - [13. Governance \& Approval](#13-governance--approval)
    - [Approval and change control](#approval-and-change-control)
  - [Appendix A — Original Source Traceability](#appendix-a--original-source-traceability)

<a id="section-00-document-control"></a>

## 00. Document Control

| Attribute | Value |
| --- | --- |
| Document ID | SHAAJ-DS-001 |
| Version | 1.0 |
| Status | Approved · [approval register](../../README.md#section-approved-documentation-baseline) |
| Owner | Project Owner / Designer |
| Repository path | `docs/05-design/design-system.md` |
| Scope | Shared light-theme storefront and administration design foundations and component contracts |
| Primary source | SHAAJ.md, Phase 06 (especially §§6.5–14, 6.29–30, 6.39–44, 6.47–57) |
| Revision history | v1.0 — initial consolidated specification from approved Document 16 blueprint |

Use the typography, spacing, layout and component specifications when designing storefront and administration screens.
Values marked **source baseline** come from the approved design direction. **Derived** contracts describe proposed
component behavior. Token aliases and technical choices still require validation during implementation.

**Precedence and references.** [SRS v1.1](../02-requirements/srs.md) owns software obligations and release priorities;
[BRP](../01-product/business-rules.md) owns business rules and policy values; [WFS](../03-system-analysis/workflows.md)
owns independent states; [AUT](../03-system-analysis/authorization.md) owns permission grants;
[API](../04-architecture/api-design.md) and [SEC](../04-architecture/security-design.md) own contracts and access
safeguards; [UXD](ui-ux-specification.md) owns screen behavior and logical view identifiers;
[SDD](../04-architecture/software-design.md), [ADR](../04-architecture/adr/README.md) and
[ENG](../04-architecture/engineering-standards.md) own engineering choices. Phase 07 owns sequencing. The approved
[Charter](../01-product/project-charter.md) and [BRD](../01-product/business-requirements.md) establish product scope
and personas. All cross-document conflicts require change control, not visual overrides. No screen, button or
client-side state establishes permission to execute an operation.

**Reading guide.** Sections 01–05 define foundations; 06–08 define component and interaction contracts; 09–11 define
verification and handoff; 12–13 govern unresolved decisions and maintenance. Appendix A maps source evidence. This file
is intentionally consolidated; no parallel design-system documentation site or per-component documents are required.

<a id="section-01-brand-foundations"></a>

## 01. Brand Foundations

Source §6.5 (retain original wording):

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

Modern Editorial: product-first photography, natural light, textile texture, neutral surroundings and honest garment
fit. Deep burgundy, warm ivory and ink typography; refined but approachable rather than luxury positioning. Avoid
generic gradients, glassmorphism, overly rounded cards, oversized pill buttons and ornamental motion. Same design
foundations for admin, with neutral operational surfaces and Inter rather than editorial serif headings. Moodboard and
wordmark direction are references only, not final logo assets or licensed catalog imagery. Source §6.6–7. Keep English
interface and Bengali Unicode support; do not assume full Bengali localization. Product/copy content belongs to UXD/BRD.

| Original palette | Hex | Original purpose |
| --- | --- | --- |
| Signature Burgundy | `#782F3D` | Primary brand and action color |
| Ink | `#262421` | Primary typography |
| Warm Ivory | `#F8F6F2` | Storefront canvas |
| Stone | `#DAD4CB` | Subtle surfaces and dividers |
| Muted Bronze | `#A68A64` | Decorative accent, not primary text |

**Application:** Use brand color selectively for primary calls to action, selected controls, active navigation and brand
moments. Keep merchandising photography dominant and legible. Admin pages prioritize tasks and density, not editorial
decoration. No final logo, imagery, icon asset or typeface file is supplied by this specification.

<a id="section-02-token-architecture"></a>

## 02. Token Architecture

Source §6.9: Primitive → Semantic → Component. Original examples `burgundy-700 = #782F3D`,
`action-primary = burgundy-700`, `button-primary-bg = action-primary`. Use aliases rather than duplicated hex values;
component tokens only when a real reusable variant requires them. Light theme initial release; no dark mode scope
expansion. The following names/values are source-defined unless flagged. A candidate name is not a finalized API for
tokens.

### Foundation tokens (8)

| Token | Value | Purpose |
| --- | --- | --- |
| surface-canvas | #F8F6F2 | Storefront background |
| surface-default | #FFFFFF | Default surface |
| surface-subtle | #F0EDE8 | Secondary surfaces |
| surface-hover | #EAE6E0 | Neutral hover state |
| text-primary | #262421 | Primary text |
| text-secondary | #625C57 | Supporting text |
| border-subtle | #DAD4CB | Decorative dividers |
| border-control | #756D65 | Essential control boundaries |

### Action values (7)

| Token / proposed alias | Value | Source label |
| --- | --- | --- |
| action-primary | #782F3D | Primary / Default |
| action-primary-hover | #662633 | Primary / Hover |
| action-primary-pressed | #521F29 | Primary / Pressed |
| action-primary-subtle | #F3E5E8 | Primary / Subtle |
| action-primary-foreground | #FFFFFF | Primary / Foreground |
| focus-ring | #782F3D | Focus Ring |
| surface-disabled | #E7E3DE | Disabled Surface; name proposed |

### Status pairs (5)

| Semantic family | Text | Surface | Examples, not state machine |
| --- | --- | --- | --- |
| success | #24633F | #E8F4EA | Payment verified · Delivered |
| warning | #8A520C | #FFF2D9 | Low stock · Review required |
| danger | #A52B35 | #FDEBED | Payment failed · Cancelled |
| info | #295B86 | #EAF2FA | Processing · In transit |
| neutral | #625C57 | #F0EDE8 | Draft · Pending |

The original 27-declaration CSS specimen is located in `SHAAJ.md` §6.48 (source mapping in Appendix A); it is an
example, not the authoritative future stylesheet. It does not contain neutral status aliases, disabled-surface or bronze
declarations. Its `--brand-primary` feeds `--action-primary` and `--focus-ring`; `--radius-sm/md/lg/xl` express
0.25/0.375/0.5/0.75 rem. Preserve the source values above; do not copy a competing full stylesheet here.

Candidate shadcn adapter: `--background` → surface-canvas (storefront) or an explicitly selected neutral admin surface;
`--foreground` → text-primary; `--primary` → action-primary; `--primary-foreground` → action-primary-foreground;
`--ring` → focus-ring. `--border`/`--input` need distinct decorative and essential control treatment. Muted, accent,
destructive, popover, sidebar, chart, overlay and disabled aliases need paired foreground/background values and
verification. Actual installed Tailwind/shadcn version and CSS mapping syntax are SPIKE-001/engineering decisions; no
parallel palette, no independent hardcoded component colors. Keep token source under existing frontend structure; Figma
variables must mirror values when created, not diverge.

**Candidate adapter discipline:** Use the semantic names in this document as design references; the actual CSS names and
version-dependent framework aliases are not finalized. Avoid full speculative color ramps and per-feature hardcoded hex
values. Derive component-specific tokens only when reuse demands them. The source palette is the design reference until
`tokens.css` exists; code must then become the machine-readable value authority (see §13).

<a id="section-03-typography-localization"></a>

## 03. Typography & Localization

| Role | Proposed typeface |
| --------------------------- | --------------------------- |
| Editorial display headings | Source Serif 4 |
| Interface and body text | Inter |
| Bengali text | Noto Sans Bengali |
| Financial values and tables | Inter with tabular numerals |

| Token | Desktop | Mobile | Weight |
| ------- | -------- | -------- | ------- |
| Display | 56–64 px | 36–40 px | 400–500 |
| H1 | 40 px | 32 px | 500–600 |
| H2 | 32 px | 26 px | 500–600 |
| H3 | 24 px | 22 px | 600 |
| H4 | 20 px | 18 px | 600 |
| Body | 16 px | 16 px | 400 |
| Small | 14 px | 14 px | 400–500 |
| Caption | 12 px | 12 px | 400–500 |

Use Source Serif 4 for editorial display, Inter for interface and admin, Noto Sans Bengali for Bengali text and Inter
tabular numerals for money/tables. Font weights, mobile/desktop size ranges and symbols remain exact baseline.
Unresolved implementation candidates: fallback stack and script-aware fallback, line-height values (body 1.5, headings
1.2 as starting points only), letter spacing, font-loading strategy, rem-based scaling and responsive size mapping.
Verify mixed Bengali/Latin glyphs and ৳, no clipping of conjuncts, long labels, zoom/reflow and font substitution. Font
files, license checks and exact weight subsets are pending; no downloaded fonts.

**Usage contract:** Preserve heading hierarchy semantically, independent of visual size. Use consistent tabular money
alignment and show currency units; source server monetary values remain authoritative. English UI does not prevent
Bengali product, customer or address content. Retain Bangladesh-specific contact/address formatting and Asia/Dhaka
business times unless explicitly stated otherwise. Test long strings, Bengali conjuncts, ৳, input caret behavior, and
browser fallback at both regular and enlarged text sizes. Do not rely on an unverified font or glyph. Line-height and
fallback recommendations above remain candidates (DS-G09/10).

<a id="section-04-spacing-radius-elevation"></a>

## 04. Spacing, Radius & Elevation

Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 px (12 entries). Base 4 px. Use source ranges, not arbitrary
per-screen values.

| Token category | Proposed specification |
| ----------------------- | --------------------------------------------- |
| Base spacing unit | 4 px |
| Default component gap | 8–12 px |
| Form field spacing | 16 px |
| Card content padding | 16–24 px |
| Mobile section spacing | 40–48 px |
| Desktop section spacing | 64–96 px |
| Small radius | 4 px |
| Default control radius | 6 px |
| Panel radius | 8 px |
| Dialog radius | 12 px |
| Elevation | Subtle shadow for menus, dialogs and overlays |

Storefront imagery radius 0–4 px. Elevation is subtle for menus, dialogs and overlays; exact shadow, overlay alpha and
z-index tiers are not supplied. Candidate tiers should be limited and tested. Source CSS radius aliases sm/md/lg/xl map
to 4/6/8/12 px at 16 px root; preserve the source example and avoid assuming a fixed user font size.

**Composition:** Apply consistent spacing through token-based gaps/padding; do not treat the spacing scale as a fixed
height for text containers. Allow content to expand with zoom and longer labels. Prefer subtle borders for decorative
separation and verified control borders for essential interaction. Keep overlay layering minimal; exact shadow, stacking
and opacity values remain open (DS-G11).

<a id="section-05-responsive-layout"></a>

## 05. Responsive Layout

| Breakpoint | Screen width | Grid | Page gutter |
| --------------------------- | ------------ | ---------- | ----------- |
| Compact mobile | 320–639 px | 4 columns | 16 px |
| Large mobile / small tablet | 640–767 px | 6 columns | 20 px |
| Tablet | 768–1023 px | 8 columns | 24 px |
| Desktop | 1024–1439 px | 12 columns | 32 px |
| Wide desktop | 1440 px+ | 12 columns | 40–64 px |

Storefront max content width 1440 px; full-bleed campaign exception. Admin fluid layout, approximately 248 px expanded
sidebar, 64 px collapsed, mobile drawer. Clarify whether 1440 includes gutters before implementation. Column gaps and
wide gutter interpolation are unspecified. Use content-driven breakpoints and verify at 320, 360, 390, 640, 768, 1024,
1280, 1440, 1920 px.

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

At 320 px one-column product fallback if two columns become unreadable. Contain horizontal scroll in labeled data
regions, not the whole page; sticky UI must not obscure focus or totals. No route-count inference from 56 views.

**Layout acceptance:** Use the nine listed widths in both storefront and staff scenarios; verify keyboard focus, sticky
summaries, drawer dismissal, error recovery, and readable controls with long Bengali/English content. On mobile checkout
keep payable amount and errors discoverable; summary collapse must not conceal changed totals. Admin table scroll is
confined to a labeled region. Exact container/gutter math is gated by DS-G12; no additional routes or layouts are
implied.

<a id="section-06-component-library"></a>

## 06. Component Library

Original §6.13 lists 11 families and 58 named entries (the seven Action variants count separately; navigation drawer and
overlay drawer are separate usages of a shared primitive). This is not a count of production React components. Preserve
the original family rows verbatim. Use shared primitives rather than one implementation per entry. The contracts below
are source-supported elaborations of approved UXD, SRS and interaction requirements. They specify component intent and
applicable behavior; exact styling and APIs remain implementation candidates. The companion mapping table specifies
semantic token roles, representative views, requirement references and planned acceptance checks for each entry. Release
classification is capability-specific: component availability never enables a deferred feature or unapproved action.

| Component family | Components |
| ---------------- | ----------------------------------------------------------------------------- |
| Actions | Primary, secondary, outline, ghost, link, destructive, icon buttons |
| Form controls | Input, textarea, select, combobox, number input, password input |
| Selection | Checkbox, radio, switch, size selector, color swatch |
| Navigation | Header, sidebar, breadcrumb, tabs, pagination, mobile drawer |
| Product commerce | Product card, gallery, price display, variant selector, stock indicator |
| Checkout | Cart item, order summary, delivery selector, payment selector, step indicator |
| Data display | Table, stat card, key-value list, timeline, chart, status label |
| Feedback | Alert, toast, inline validation, progress, skeleton, empty state |
| Overlays | Dialog, drawer, dropdown, popover, tooltip |
| Media | Image viewer, file uploader, image reorder controls |
| Operations | Audit event, stock movement row, payment attempt row, exception panel |

### Actions

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C01 | Primary | Main task CTA; one clear dominant action | Default/hover/pressed/focus/disabled/loading; use primary tokens | Native button; prevent duplicate submission, preserve status |
| DS-C02 | secondary | Lower-priority operation, paired with primary | Neutral surface, border/foreground candidate | Native button; no implied permission |
| DS-C03 | outline | Secondary outlined choice | Essential border-control; focus distinct | Keyboard and contrast |
| DS-C04 | ghost | Low-emphasis control | Neutral hover; pressed and focus candidates | Visible focus on all surfaces |
| DS-C05 | link | Navigation or low emphasis text action | Use recognizable link affordance; hover/focus | Anchor for navigation; button for action |
| DS-C06 | destructive | High-impact operation | Danger treatment candidate; explicit confirmation | NFR-028; server guards and no blind bulk |
| DS-C07 | icon buttons | Compact labeled action | 44px preferred mobile target; focus and disabled states | Accessible name; tooltip not sole information |

### Form controls

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C08 | Input | Persistent label, hint, value, error | Editable/read-only/disabled/invalid/focus; text and control border | Field error linked; no placeholder-only label |
| DS-C09 | textarea | Multiline note or description | Preserve input on recoverable failure; resize/reflow | Label, error, keyboard; limits per API |
| DS-C10 | select | Bounded single choice | Selected, disabled, invalid, open | Native or accessible equivalent; keyboard labels |
| DS-C11 | combobox | Searchable option list | Loading/no match/error; selected option | Active option announcement and keyboard selection |
| DS-C12 | number input | Quantity or numeric input | Bounds based on domain, invalid/changed values | Do not use floating-point for authoritative money; label units |
| DS-C13 | password input | Credential entry | Reveal toggle candidate, invalid, recovery | Paste and manager support; do not log values |

### Selection

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C14 | Checkbox | Independent binary selection | Checked/unchecked/mixed where applicable | Semantic checked state and label |
| DS-C15 | radio | Mutually exclusive choice | Selected/unavailable/invalid | Group label, arrow-key semantics |
| DS-C16 | switch | Immediate reversible boolean setting | On/off/pending/error | Announce state; server authorization; clarify save timing |
| DS-C17 | size selector | Choose one apparel size | Selected/unavailable and size guide | Single-select semantics; distinguish valid zero stock |
| DS-C18 | color swatch | Color choice with text | Selected/unavailable outline and label | Never color alone; keyboard selection |

### Navigation

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C19 | Header | Brand/search/account/cart/navigation | Compact drawer on mobile; full desktop | Keyboard access; counts and names |
| DS-C20 | sidebar | Account/admin navigation | Expanded/collapsed/drawer, active route | Do not imply access from visible navigation |
| DS-C21 | breadcrumb | Current location hierarchy | Adapt to narrow width | Semantic navigation/current item |
| DS-C22 | tabs | In-view sections | Selected/focus/disabled; lazy load if needed | Keyboard interaction and selected state |
| DS-C23 | pagination | Bounded results navigation | Pending/no more/previous/next | Restore filters; wire pagination decision pending |
| DS-C24 | mobile drawer | Responsive navigation overlay | Open/closed; focus return | Escape and focus trap when modal |

### Product commerce

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C25 | Product card | Photo, title, price and availability | Responsive card; image fallback; out of stock | Accessible link/image; wishlist only when enabled |
| DS-C26 | gallery | Image collection and zoom | Active image, fallback, keyboard zoom/close | No automatic playback; alt text and focus |
| DS-C27 | price display | BDT current price and applicable discount | Tabular numerals in operational contexts | Original vs sale price not color-only; exact formatting |
| DS-C28 | variant selector | Size/color and available variant | Changed price/availability; no valid variant | No reservation in selection; reconfirm cart |
| DS-C29 | stock indicator | Availability for selected SKU | Available/unavailable; low-stock S if enabled | Use text; no fabricated counts |

### Checkout

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C30 | Cart item | Variant, qty, price, remove | Revalidate price/availability and merge notices | Keyboard quantity/remove; no stock reservation |
| DS-C31 | order summary | Itemized merchandise, discount, delivery, total | Changed total requires reconfirmation; show payable amount | NFR-029 / FR-027 exact server-authoritative money |
| DS-C32 | delivery selector | Serviceable zone/address choices | Unavailable/error/loading; show charges and estimates | No invented zones; explicit label |
| DS-C33 | payment selector | COD or online eligible methods | Unavailable, selected; provider pending distinct | No inferred payment success; preserve safe retry |
| DS-C34 | step indicator | Progress through checkout sections | Current/completed/error; single-page sections | Not new multi-page checkout; announced current step |

### Data display

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C35 | Table | Reusable server-backed operational list | Search/filter/sort, no records vs no matches, retry | Semantic headers; contained scroll; safe row actions |
| DS-C36 | stat card | Authorized concise metric | Loading/empty/error and unit/period | Do not make deferred analytics M; no fabricated KPI |
| DS-C37 | key-value list | Structured detail facts | Wrap long values; unavailable/redacted states | Semantic labels, financial snapshot preservation |
| DS-C38 | timeline | Domain-specific events | Pending/current/completed/exception | Text dates/state; order vs shipment vs refund distinct |
| DS-C39 | chart | Deferred reporting visualization | Empty/error/filtered; accessible data alternative | Source period and metric definitions; no inferred financial state |
| DS-C40 | status label | Independent domain status | Text plus semantic color, icon as useful | Unknown distinct from failure; no permission implied |

### Feedback

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C41 | Alert | Persistent critical warning or contextual problem | Semantic pair; action if allowed | Unresolved payment/refund stays visible |
| DS-C42 | toast | Short non-critical result | Success/error informational announcement | No focus stealing; not only critical feedback |
| DS-C43 | inline validation | Field-specific errors | Invalid/help/recovery | Link field and error; preserve entered values |
| DS-C44 | progress | Multi-stage/long operation | Known progress or indeterminate | No fake progress or success; accessible name/value |
| DS-C45 | skeleton | Predictable loading placeholder | Preserve geometry and reduced motion | No fake interactive targets; announce loading appropriately |
| DS-C46 | empty state | No items/records or no matching results | Contextual next step or reset filters | Meaningful copy; distinguish load error |

### Overlays

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C47 | Dialog | Confirmation or focused task | Open/closed/pending/error; explicit consequences | Focus entry/return, Escape as safe, no bypass |
| DS-C48 | drawer | Filters/mobile navigation/details | Modal or nonmodal must be explicit | Focus trap only modal, no lost draft on dismissal |
| DS-C49 | dropdown | Context actions | Open/selected/disabled; permission scoped | Keyboard semantics, no hidden authorization |
| DS-C50 | popover | Contextual supporting controls | Dismiss/focus/position, narrow viewport | No essential content inaccessible by keyboard |
| DS-C51 | tooltip | Supplementary description | Focus/hover/dismiss; no essential-only content | Accessible name independent of tooltip |

### Media

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C52 | Image viewer | Product/evidence image presentation | Fallback/zoom/close; private evidence scoped | Alt text, keyboard; no public private URL |
| DS-C53 | file uploader | Approved media/evidence attachment | Progress, rejection, retry; limits from SEC/API | Accessible file chooser; avoid arbitrary types or grants |
| DS-C54 | image reorder controls | Catalog image ordering | Move/drag with keyboard alternative, save conflict | Explicit ordering confirmation; no drag-only interaction |

### Operations

| Component ref (derived) | Entry | Anatomy / purpose | States & responsive behavior | Accessibility / domain guard |
| --- | --- | --- | --- | --- |
| DS-C55 | Audit event | Accountable event detail | Actor/time/action/resource, redacted fields | Authorized read; preserve history |
| DS-C56 | stock movement row | SKU movement and reason | Quantity delta, movement type and timestamp | Never edit balance directly; INV guards |
| DS-C57 | payment attempt row | Individual provider attempt evidence | Pending/failed/unresolved/verified distinct | Safe retry only; no redirect-based success |
| DS-C58 | exception panel | Operational exception and resolution | Persistent evidence, pending/conflict/escalation | Only approved actions; candidate grants denied |

Additional shared implementations named in source §6.49 (e.g. error-state, page-header, money-display, confirm-dialog,
storefront-footer, account-layout, product-filters, size-guide) are supporting compositions, not additions to the
58-entry count. Map them to existing families and UXD; do not duplicate primitive code. Spinner appears in §6.41
feedback table rather than §6.13 inventory; include as supporting primitive. Component IDs DS-C01–58 are local
specification labels, not new requirement IDs. Shared compositions reuse primitives; the source inventory count remains
58.

### Shared component contract

All interactive entries inherit applicable NFR-023–027, NFR-033, and the interaction/accessibility requirements in
§§07–09. Financial views inherit NFR-029/030, destructive or financially significant actions NFR-028, locale inputs
NFR-031/032, and media-rich content NFR-001. An entry may be a variant or composition rather than a separate React
component. Baseline colors and geometry are in §§02–04; usage roles below are derived mappings, not finalized component
props or new color values. Implement only applicable states. Where the source does not settle an alias, visual detail or
grant, use the relevant decision gate in §12.

### Individual token, view and verification associations

| Ref | Representative logical views (UXD) | Related FR | Token roles (derived usage) | Planned component verification |
| --- | --- | --- | --- | --- |
| DS-C01 | UI-C-007, UI-A-004 | FR-028, FR-072 | action-primary / foreground; hover / pressed; focus-ring | Single primary action; pending cannot submit twice; success only on confirmed response |
| DS-C02 | UI-C-006, UI-A-011 | FR-020, FR-045 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Secondary action remains distinguishable from primary and keyboard operable |
| DS-C03 | UI-C-002, UI-C-005 | FR-013, FR-015 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Essential outline contrast and visible keyboard focus |
| DS-C04 | UI-C-006, UI-A-003 | FR-020, FR-065 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Low-emphasis button remains visible on hover/focus and supports keyboard |
| DS-C05 | UI-C-020, UI-C-022 | FR-009, FR-094 | text-primary or action-primary (candidate usage); focus-ring | Navigation link follows destination; action uses button; focus remains visible |
| DS-C06 | UI-A-014, UI-A-011 | FR-039, FR-046 | danger pair; destructive action styling unresolved; focus-ring | Confirmation states consequence and amount where applicable; deny ineligible mutation |
| DS-C07 | UI-C-006, UI-A-004 | FR-019, FR-071 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Icon-only name, target size and focus; removal/reorder only when eligible |
| DS-C08 | UI-C-007, UI-C-011 | FR-001, FR-023 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Persistent label and associated field error; restore recoverable input |
| DS-C09 | UI-A-004, UI-C-018 | FR-065, FR-058 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Multiline text reflows; validation preserves input and does not leak private data |
| DS-C10 | UI-C-007, UI-A-025 | FR-024, FR-049 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Accessible option labels; unavailable option not selectable |
| DS-C11 | UI-C-004, UI-A-003 | FR-012, FR-065 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Keyboard selects active option; loading/no match/error distinguished |
| DS-C12 | UI-C-006, UI-A-008 | FR-018, FR-076 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Out-of-range quantity rejected; exact server values and units retained |
| DS-C13 | UI-C-010, UI-A-001 | FR-002, FR-082 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Paste/password manager accepted; secret not exposed in messages |
| DS-C14 | UI-C-018, UI-A-016 | FR-057, FR-059 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Checked/mixed state announced; only eligible items selectable |
| DS-C15 | UI-C-007 | FR-031, FR-032 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Group name and single choice; unavailable method cannot be submitted |
| DS-C16 | UI-A-004, UI-A-025 | FR-072, FR-089 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Pending toggle cannot claim save; rejected state recovered without implied grant |
| DS-C17 | UI-C-005 | FR-015 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Available and unavailable sizes announced; no reservation created |
| DS-C18 | UI-C-005 | FR-015 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Color labels and selected state accessible without color alone |
| DS-C19 | UI-C-001, UI-C-002 | FR-009, FR-010 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Compact navigation reachable at 320px; accessible account/cart labels |
| DS-C20 | UI-C-013, UI-A-010 | FR-005, FR-042 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Expanded/collapsed drawer route navigation; denial does not leak records |
| DS-C21 | UI-C-002, UI-C-005 | FR-010, FR-015 | text-primary or action-primary (candidate usage); focus-ring | Current hierarchy announced; long labels do not overflow |
| DS-C22 | UI-C-013, UI-A-011 | FR-005, FR-048 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Selected state and keyboard tab interaction; panels preserve focus |
| DS-C23 | UI-C-004, UI-A-003 | FR-012, FR-065 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Filter state survives bounded result navigation and retry |
| DS-C24 | UI-C-001, UI-A-010 | FR-009, FR-042 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Open/close/Escape and focus return; permission guard retained |
| DS-C25 | UI-C-002, UI-C-003, UI-C-004 | FR-010, FR-011, FR-012, FR-015 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Image fallback, title/price/availability remain legible; no deferred wishlist required |
| DS-C26 | UI-C-005 | FR-015 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Keyboard image navigation and close; meaningful alt text, no autoplay |
| DS-C27 | UI-C-005, UI-C-007, UI-A-014 | FR-015, FR-027, FR-039 | text-primary / secondary; Inter tabular numerals; status pair only for status | Exact BDT amount; sale/original price distinguishable without color |
| DS-C28 | UI-C-005 | FR-015, FR-017 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Change variant updates price and availability; out-of-stock cannot be added |
| DS-C29 | UI-C-005, UI-A-008 | FR-015, FR-074, FR-081 | applicable semantic text/surface pair; text label; focus-ring for actions | Text differentiates unavailable and eligible stock; low-stock optional |
| DS-C30 | UI-C-006 | FR-017, FR-018, FR-019, FR-020, FR-021, FR-022 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Quantity/remove and revalidation notices; merge not repeated; no reserve |
| DS-C31 | UI-C-007, UI-C-009 | FR-026, FR-027, FR-029 | text-primary / secondary; Inter tabular numerals; status pair only for status | Itemized server total; changed amount reconfirmed; no hidden payable value |
| DS-C32 | UI-C-007 | FR-024, FR-025, FR-049 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Unserviceable address rejected; charge and estimate visible |
| DS-C33 | UI-C-007, UI-C-008 | FR-031, FR-032, FR-037 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | COD vs online selectable; unknown outcome never labeled failed/success |
| DS-C34 | UI-C-007 | FR-023, FR-030 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Current section announced; no extra step/page required; errors reachable |
| DS-C35 | UI-A-010, UI-A-008 | FR-042, FR-074 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Headers and scroll preserved; no records vs no matches; authorized row actions only |
| DS-C36 | UI-A-002, UI-A-022 | FR-095, FR-096, FR-097 | text-primary / secondary; Inter tabular numerals; status pair only for status | Authorized metric, unit and period; no placeholder claimed as actual data; deferred analytics |
| DS-C37 | UI-C-016, UI-A-011 | FR-040, FR-048 | text-primary / secondary; Inter tabular numerals; status pair only for status | Historical values and redacted states clearly distinguished; long values wrap |
| DS-C38 | UI-C-016, UI-A-012 | FR-040, FR-053 | applicable semantic text/surface pair; text label; focus-ring for actions | Event timestamp and domain label; order not inferred from shipment alone |
| DS-C39 | UI-A-022 | FR-095, FR-096, FR-097, FR-098 | applicable semantic text/surface pair; text label; focus-ring for actions | Date and definition visible; accessible table; no misleading axis; deferred |
| DS-C40 | UI-C-008, UI-A-013, UI-A-014 | FR-037, FR-039, FR-044 | applicable semantic text/surface pair; text label; focus-ring for actions | Unknown vs failed/verified text; no cross-domain conflation |
| DS-C41 | UI-C-008, UI-X-005 | FR-037, FR-039 | applicable semantic text/surface pair; text label; focus-ring for actions | Persistent warning remains through refresh; no unsafe retry |
| DS-C42 | UI-A-004, UI-C-014 | FR-072, FR-006 | applicable semantic text/surface pair; text label; focus-ring for actions | Confirmed short result announced without moving focus; critical warning persistent |
| DS-C43 | UI-C-007, UI-A-004 | FR-023, FR-065 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Associated invalid field with recovery; data retained |
| DS-C44 | UI-A-004, UI-A-014 | FR-071, FR-039 | applicable semantic text/surface pair; text label; focus-ring for actions | Indeterminate when unknown; no fabricated percent or financial success |
| DS-C45 | UI-C-002, UI-A-010 | FR-010, FR-042 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Skeleton geometry stable; not focusable; reduced motion supported |
| DS-C46 | UI-C-006, UI-A-010 | FR-017, FR-042 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Empty vs filtered zero vs failure; correct next action |
| DS-C47 | UI-A-014, UI-A-011 | FR-039, FR-046 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Explicit financial/irreversible consequence; focus return and no bypass |
| DS-C48 | UI-C-002, UI-C-001 | FR-013, FR-009 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Filters retained or explicit discard; modal focus boundaries |
| DS-C49 | UI-A-010, UI-A-026 | FR-042, FR-099 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Arrow/Escape semantics; denied actions not operative |
| DS-C50 | UI-C-005, UI-A-003 | FR-015, FR-065 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Keyboard accessible support content; no clipping on narrow viewport |
| DS-C51 | UI-A-009, UI-C-005 | FR-080, FR-015 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Hover/focus and dismissal; essential label exists separately |
| DS-C52 | UI-C-005, UI-A-016 | FR-015, FR-060 | surface-default; text-primary; border-control as needed; focus-ring; shadow candidate | Alt/zoom/close; no public URL for private evidence |
| DS-C53 | UI-A-004, UI-C-018 | FR-071, FR-058 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Reject unsupported file; retry safely; private evidence access guarded |
| DS-C54 | UI-A-004 | FR-071 | surface-default; text-primary; border-control; action-primary; focus-ring; danger pair | Keyboard reorder alternative; ordering conflict surfaced |
| DS-C55 | UI-A-026 | FR-088, FR-099 | surface-default / subtle / hover; text-primary / secondary; border-subtle | Authorized audit fields; no silent overwrite or unnecessary secrets |
| DS-C56 | UI-A-009 | FR-080 | text-primary / secondary; Inter tabular numerals; status pair only for status | Movement type, quantity, timestamp and reason; no direct balance edit |
| DS-C57 | UI-A-013, UI-X-005 | FR-033, FR-034, FR-035, FR-036, FR-037 | applicable semantic text/surface pair; text label; focus-ring for actions | Attempt-specific evidence; unresolved vs failed; verified result only |
| DS-C58 | UI-A-012, UI-A-014, UI-A-016, UI-X-005 | FR-054, FR-039, FR-064 | applicable semantic text/surface pair; text label; focus-ring for actions | Persistent evidence and permitted recovery; candidate grants denied |

The view/FR links are representative analysis-derived associations, not exhaustive requirement coverage or a permission
matrix. Read the applicable SRS priority and UXD view before implementation; FR-081 (low-stock identification),
FR-016/100 (wishlist/review) and FR-090–093/095–098 (promotion, dynamic CMS/reporting) are enhancements; FR-094
mandatory policy content remains in MVP. Shared primitive availability never enables deferred features.

### Data-table and chart specialization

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

Maintain separate order/payment/shipment/refund/settlement labels and columns as relevant. No blind bulk refund, payment
verification or unsafe state changes. Charts display recognized business measures per CR-008, date range, metric
definition and accessible tabular alternative; sales, collections and settlements must not be conflated. The source
chart and KPI examples are illustrative, not actual performance. Reporting remains enhancement scope, while mandatory
operational queues and records remain available subject to grants.

### Supporting compositions

Reuse DS-C08–18 for filter controls and size guide inputs where relevant; DS-C19–24 for shell/footer/account navigation;
DS-C27 for money-display; DS-C35 for data-table; DS-C41/46 for error and empty states; DS-C47 for confirm-dialog. A
spinner is a short-operation feedback primitive; use a meaningful status and reduced motion. Page-header and layouts
compose existing typography, spacing and navigation rather than introducing additional tokens. These supporting names
are not extra original entries.

<a id="section-07-interaction-states-feedback"></a>

## 07. Interaction States & Feedback

Eight relevant interaction states from §6.14: default, hover, pressed, focus-visible, selected, disabled, loading,
error. Not all states apply to static content. Candidate additions such as read-only, open, indeterminate or no match
are derived where applicable, not a requirement to implement variants everywhere. Differentiate disabled vs loading vs
invalid, explain disabled reasons nearby, keep focus visible, avoid duplicate mutation requests, keep server responses
authoritative. Preserve input and filters after recoverable failures. For state-dependent actions, resolve approved
authorization and business state independently, never treat hiding an action as security enforcement.

### Original domain status labels (§6.40)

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

Domain + status is the mapping key; no universal status enum. Additional WFS statuses such as RTO, refund
unresolved/failed, settlement reconciliation, payment attempt late/excess need explicit candidate mappings, reviewed
with WFS/UXD, never merge with order status. The danger/neutral choice for terminal cancellations/rejections is open
visual mapping, not a change in state semantics.

### Original feedback roles (§6.41)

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

Critical payment failure/reconciliation warning must remain persistent; not toast only. Skeleton maintains layout; no
records vs no matches vs error distinct; success only after confirmed result.

### Interaction state contract (derived usage)

| State | Display and behavior | Acceptance check |
| --- | --- | --- |
| Default | Clear label, role and baseline affordance | Readable and operable without hover |
| Hover | Primary hover or neutral surface-hover where applicable | No hover-only essential information |
| Pressed | Primary pressed or appropriate feedback | Distinct from selected and confirmed result |
| Focus-visible | Clearly visible, not obscured; contrasting offset/alternate treatment pending | Keyboard focus on every surface, including burgundy fill |
| Selected | Text/semantic selection and appropriate visual indicator | Selection perceivable without color alone |
| Disabled | Disabled surface where applicable; explain reason nearby | Cannot initiate forbidden action; not confused with loading |
| Loading | Meaningful progress/status; retain input and safe operation identity | No duplicate mutation or false success |
| Error | Contextual text, field association or persistent alert; eligible recovery | No loss of recoverable input; no unsafe retry |

Additional state mapping candidates: delivery failure/RTO and unresolved refund need persistent exception text and
warning/danger review; settlement pending/reconciled must retain explicit domain labels; late/excess payment must be
presented as a reconciliation exception, not automatic order success. Exact visual choices remain DS-G18/19. The eight
WFS domains, rather than a single generic UI status, determine the underlying facts.

Confirmation dialogs must identify the resource and consequence; show amount for significant financial actions, and
display safe progress/failure without granting new authority. Do not hide unknown payments or unresolved refund
obligations behind a transient toast. Preserve filters/drafts after recoverable errors; retry only when permitted by the
API/WFS contract.

<a id="section-08-motion-transitions"></a>

## 08. Motion & Transitions

| Interaction | Proposed duration |
| ---------------------- | ----------------- |
| Hover / press feedback | 100–150 ms |
| Dropdown / popover | 150–200 ms |
| Dialog / drawer | 200–250 ms |
| Layout transition | 200–300 ms |

Respect prefers-reduced-motion; no scroll hijack, decorative endless animation, auto-play carousel or long entrance
hiding content. Exact easing, reduced-motion implementation and CSS transition tokens remain candidates.

Candidate reduced-motion treatment: suppress nonessential movement and transition effects while keeping status changes
immediate and readable; preserve necessary interaction feedback without relying on animation. Test dialogs, drawers,
skeletons and progress under reduced motion. No new easing curve or animation library is prescribed; DS-G26 remains
open.

<a id="section-09-accessibility-inclusive-design"></a>

## 09. Accessibility & Inclusive Design

Storefront target WCAG 2.2 AA (NFR-024); core customer and admin workflows keyboard-operable (NFR-025), apply inclusive
principles to admin without overstating formal conformance. Project preferred mobile touch target 44×44 px, not a claim
that WCAG AA universally requires 44 px. Original source §6.43 records 24×24 CSS px or applicable spacing/exceptions for
its AA target-size criterion. Preserve project requirements; test actual implementation. No independent standards
revalidation or compliance certification in this source-based audit.

### Original accessibility requirements (§6.43)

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

### Original component accessibility requirements (§6.44)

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

Staff MFA and authentication must allow password managers and paste; no mandatory cognitive puzzle. Preserve generic
denial and guest verification restrictions. Security and authorization specifications remain authoritative.

### Static contrast calculation

Calculated locally using sRGB relative luminance: normalize RGB channels to 0–1, linearize with c/12.92 if c ≤ 0.04045
else ((c+0.055)/1.055)^2.4; luminance = 0.2126R + 0.7152G + 0.0722B; ratio = (lighter+0.05)/(darker+0.05). Compare
unrounded ratios, display two decimals. This is static opaque color analysis, not rendered WCAG verification. Source
§6.10 supplies seven ratios.

| Pair | Foreground | Background | Source ratio | Recomputed | 4.5:1 |
| --- | --- | --- | --- | --- | --- |
| White on Burgundy | #FFFFFF | #782F3D | 9.24:1 | 9.24:1 | Pass |
| Ink on Ivory | #262421 | #F8F6F2 | 14.34:1 | 14.34:1 | Pass |
| Secondary on Ivory | #625C57 | #F8F6F2 | 6.10:1 | 6.10:1 | Pass |
| Success | #24633F | #E8F4EA | 6.33:1 | 6.33:1 | Pass |
| Warning | #8A520C | #FFF2D9 | 5.76:1 | 5.76:1 | Pass |
| Danger | #A52B35 | #FDEBED | 6.10:1 | 6.10:1 | Pass |
| Information | #295B86 | #EAF2FA | 6.33:1 | 6.33:1 | Pass |

| Additional check (audit-derived) | FG | BG | Ratio | Threshold used | Result | Interpretation |
| --- | --- | --- | --- | --- | --- | --- |
| Neutral text/surface | #625C57 | #F0EDE8 | 5.64:1 | 4.5 | Pass | Normal text |
| Bronze/Ivory | #A68A64 | #F8F6F2 | 3.02:1 | 4.5 | Fail | Decorative only; not normal text |
| Subtle border/white | #DAD4CB | #FFFFFF | 1.47:1 | 3 | Fail | Decorative only; not essential control boundary |
| Control border/white | #756D65 | #FFFFFF | 5.08:1 | 3 | Pass | Essential boundary candidate |
| Control border/ivory | #756D65 | #F8F6F2 | 4.71:1 | 3 | Pass | Essential boundary candidate |
| Burgundy focus/ivory | #782F3D | #F8F6F2 | 8.56:1 | 3 | Pass | Check surrounding context |
| White/hover | #FFFFFF | #662633 | 11.11:1 | 4.5 | Pass | Primary hover |
| White/pressed | #FFFFFF | #521F29 | 13.23:1 | 4.5 | Pass | Primary pressed |
| Burgundy focus/Burgundy fill | #782F3D | #782F3D | 1.00:1 | 3 | Fail | Same-color edge invisible; need offset or contrasting indicator |
| Secondary text/disabled surface | #625C57 | #E7E3DE | 5.16:1 | 4.5 | Pass | Candidate only, not approved disabled foreground |

Do not use decorative Stone for essential boundaries; Bronze is decorative, not body text. Same-color ring needs a
contrasting adjacent surface or offset; verify actual focus indicator on all backgrounds, including primary buttons. Do
not treat disabled UI exemptions as permission to hide an actionable explanation. Image overlay contrast, forced colors,
opacity and actual state combinations require visual/browser testing. The seven original pair ratios round exactly to
the reported values.

All seven source pairs match at two decimal places. Additional contrast checks are a static design audit, not claims of
rendered conformance. Pair failures are limits on specific uses, not proof of an implemented defect. Essential controls,
focus, disabled explanations, image overlays and browser/AT behavior remain verification gates. Use automated checks
plus manual keyboard and assistive-technology review.

<a id="section-10-design-to-code-handoff"></a>

## 10. Design-to-Code & Handoff

Preserve §6.47 architecture: design foundations → semantic tokens → primitive components → domain components → feature
composition → pages. Primitives must not perform business API calls; feature layer manages application state and API
interaction. Source §6.49 is proposed frontend refinement, not an existing repository. Original tree follows as
evidence, not a new scaffold.

```text
apps/web/src/
│
├── styles/
│   ├── tokens.css
│   ├── globals.css
│   └── typography.css
│
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── dialog.tsx
│   │   ├── drawer.tsx
│   │   ├── table.tsx
│   │   └── ...
│   │
│   ├── shared/
│   │   ├── empty-state.tsx
│   │   ├── error-state.tsx
│   │   ├── status-label.tsx
│   │   ├── page-header.tsx
│   │   ├── data-table.tsx
│   │   ├── money-display.tsx
│   │   └── confirm-dialog.tsx
│   │
│   └── layouts/
│       ├── storefront-header.tsx
│       ├── storefront-footer.tsx
│       ├── account-layout.tsx
│       └── admin-sidebar.tsx
│
├── features/
│   ├── catalog/
│   │   └── components/
│   │       ├── product-card.tsx
│   │       ├── product-gallery.tsx
│   │       ├── variant-selector.tsx
│   │       ├── product-filters.tsx
│   │       └── size-guide.tsx
│   │
│   ├── cart/
│   ├── checkout/
│   ├── account/
│   ├── orders/
│   ├── inventory/
│   ├── payments/
│   ├── after-sales/
│   └── admin/
│
└── app/
```

The approved Next.js / Tailwind CSS / shadcn/ui foundation remains unchanged. Semantic CSS properties and the adapter in
§02 bind primitives to brand intent. Feature compositions own state and API calls; primitives receive view data and
interaction callbacks, not domain services. Apply the source structure progressively; exact paths follow the actual
repository after kickoff.

### Planned Figma structure (§6.50)

| Page | Purpose |
| --- | --- |
| 00 — Cover & Project Information | Project overview, version and documentation |
| 01 — Brand Identity | Wordmark, palette, typography and photography direction |
| 02 — Foundations | Variables, semantic tokens, grids and spacing |
| 03 — Component Library | Components, variants and interaction states |
| 04 — Storefront / Desktop | Customer-facing desktop screens |
| 05 — Storefront / Mobile | Mobile-first shopping screens |
| 06 — Customer Account | Identity, profile, orders and after-sales |
| 07 — Administration Portal | Operational screens and workflows |
| 08 — Responsive & Edge States | Breakpoints, loading, errors and permissions |
| 09 — Interactive Prototypes | Customer and staff journeys |
| 10 — Developer Handoff | Annotations, measurements and requirement mappings |
| 11 — Archive | Previous concepts and superseded decisions |

This is an organization plan, not a created Figma file. Link approved frame and component IDs after creation; no
duplicated token authority.

### Handoff checklist (12 source criteria)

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

Handoff is complete for a slice only when applicable criteria have evidence, including linked requirements, actual
component states, approved asset rights, responsive layouts, keyboard behavior and recovery paths. Do not block initial
repository setup on designs for deferred modules. Review token changes in the same PR as the affected components.

<a id="section-11-verification-traceability"></a>

## 11. Verification & Traceability

| Check | Evidence to collect | Source reference |
| --- | --- | --- |
| Token static audit | Automated pair contrast report; source alias check; no arbitrary hex in components | §6.9–10, NFR-024 |
| Keyboard and focus | Manual Tab/Shift+Tab, Escape, arrows where relevant, restore focus, sticky content not obscuring focus | NFR-025; UX-TC-014 |
| Component accessibility | axe-core checks plus manual screen-reader names/roles/states, errors, announcements and dialog boundaries | §6.44; ENG/Test Plan |
| Responsive | Nine source widths, long labels, narrow product grid fallback, tables contained, zoom/reflow | NFR-023 |
| Locale | Bengali/Latin mixed strings, BDT ৳, tabular numerals, Asia/Dhaka time, no font clipping | NFR-029–032 |
| Browser compatibility | Latest two stable major versions of supported Chrome, Firefox, Edge, Safari at release; exact environment recorded | NFR-033 |
| Performance | Image sizing, loading and font strategy; key mobile LCP target ≤ 2.5 s in defined conditions | NFR-001 |
| Workflow states | Guest cart merge, payment unknown vs failed, packed cancellation guard, return/refund, permission denial | CR-001–008, UXD, WFS, AUT |
| Usability | Link UX-TC-001–014 and UXD targets; collect small formative study data only after implementation | §6.45–46; Doc 21 |
| Visual checks | Figma-to-browser review of real components, hover/pressed/focus/disabled and forced colors; no claims of executed tests | §6.10/57 |

### SRS quality references

| ID | Original approved effective requirement | Evidence status |
| --- | --- | --- |
| NFR-001 | Storefront loading performance — LCP ≤ 2.5 seconds on key pages under defined mobile test conditions | Planned; not executed |
| NFR-023 | The system shall support responsive layouts at viewport widths from 320 px through 1920 px. | Planned; not executed |
| NFR-024 | The storefront shall target WCAG 2.2 Level AA accessibility conformance. | Planned; not executed |
| NFR-025 | Core shopping and administrative workflows shall support keyboard navigation. | Planned; not executed |
| NFR-026 | Form validation shall provide clear, field-specific error messages. | Planned; not executed |
| NFR-027 | Core operations shall provide meaningful loading, success, error and empty states. | Planned; not executed |
| NFR-028 | Destructive or financially significant administrative actions shall require explicit confirmation. | Planned; not executed |
| NFR-029 | Financial values shall use BDT and support the ৳ symbol. | Planned; not executed |
| NFR-030 | Business date and time displays shall use Asia/Dhaka unless explicitly stated otherwise. | Planned; not executed |
| NFR-031 | The system shall support Unicode text, including Bengali product and customer information. | Planned; not executed |
| NFR-032 | The system shall support Bangladesh-specific contact and address formats. | Planned; not executed |
| NFR-033 | Core workflows shall operate on the latest two stable major versions of supported Chrome, Firefox, Edge and Safari browsers available at release. | Planned; not executed |

The 25 original UXD decisions (see [UXD §15](ui-ux-specification.md)) and 14 original usability scenarios (UXD §13)
remain authoritative there. The 56 logical views are not 56 routes; §06 references representative component use rather
than copying the full screen inventory. Full requirement-to-test mapping belongs in Document 20 (RTM), detailed
verification plan in Document 21 and executable test evidence in code/CI. Phase 07 release gates still apply. No visual
comparison, browser test, user study or runtime QA has been conducted for this document. Static contrast calculations
and source/inventory checks are document-level evidence only.

<a id="section-12-audit-open-decisions"></a>

## 12. Audit & Open Decisions

Audit findings below are document-level, not observed runtime defects. Severity describes potential impact. Candidate
resolutions need validation/approval before the affected slice; none silently changes a requirement or grants access.

| ID | Impact | Source | Gap | Proposed treatment | Resolution gate |
| --- | --- | --- | --- | --- | --- |
| DS-G01 | High | §6.10 / §6.48 | Palette vs CSS specimen incomplete: disabled surface, bronze and neutral status aliases absent. | Preserve palette; propose alias names without inventing values. | Token implementation |
| DS-G02 | Medium | §6.9 | Primitive scale incomplete beyond sample burgundy-700. | Use minimal actual color primitives, avoid speculative 50–950 ramps. | Token implementation |
| DS-G03 | High | §6.10 | Stone border 1.47:1 on white. | Decorative only; essential boundary uses border-control and actual contrast checks. | UI QA |
| DS-G04 | Medium | §6.7/10 | Bronze 3.02:1 on ivory, not 4.5:1. | Decorative accent only, do not use as normal text. | Design review |
| DS-G05 | High | §6.10/14 | Burgundy ring on burgundy is 1:1. | Candidate contrasting offset or alternate ring; test focused controls on every surface. | UI primitives |
| DS-G06 | High | §6.10/43 | Seven samples pass but overlay/image and state contrast unspecified. | Test real pairs, image text and focus; no WCAG claim. | UI QA |
| DS-G07 | Medium | §6.14 | Disabled foreground absent. | Specify explanatory text and candidate pair, test; no invented baseline. | UI primitives |
| DS-G08 | Medium | §6.48; SDD | Exact Tailwind/shadcn token adapter depends on installed version. | Resolve after SPIKE-001; one semantic palette. | Kickoff |
| DS-G09 | Medium | §6.8 | Font stacks, line heights and tracking not defined. | Propose minimal role-specific values; test English/Bengali/zoom. | Typography |
| DS-G10 | Medium | §6.8/57 | Font licensing, weights and loading strategy not verified. | Verify licenses and assets; subset without missing Bengali glyphs. | Asset review |
| DS-G11 | Medium | §6.11 | Elevation values/overlay opacity/z-index absent. | Minimal candidate tiers, test overlap and contrast. | Overlays |
| DS-G12 | Medium | §6.12 | Grid gap, max-width/gutter interpretation and fluid interpolation open. | Resolve actual CSS container geometry; retain breakpoints. | Layout |
| DS-G13 | Medium | §6.39 | 320px two-column exception needs real content validation. | Allow one column if readability fails; test nine widths. | Responsive QA |
| DS-G14 | High | NFR-023/025 | Sticky headers/summary may obscure focus or errors. | Test zoom, keyboard and viewport; no page-level overflow. | Responsive QA |
| DS-G15 | Medium | §6.13 | Component families mix primitives, variants and domain composites. | 58 named entries, not 58 independent implementations; map shared primitives. | Design system |
| DS-G16 | Medium | §6.49/41 | Spinner, footer, error-state etc outside §6.13 list. | Keep supporting compositions, not silently extend original count. | Design system |
| DS-G17 | High | §6.14 | Eight interaction states named, exact visual specs incomplete. | Draft applicable states and candidate token mappings; preserve semantic differences. | UI primitives |
| DS-G18 | High | §6.40; WFS | Original status treatments incomplete across eight independent domains. | Map missing states with domain key and candidate treatment; no new state enum. | Domain components |
| DS-G19 | High | CR-001/002; UXD | Pending/unknown online payment vs failure and COD pending can be confused. | Persistent contextual status; no false success, failure or stock expiry. | Payment UI |
| DS-G20 | High | CR-003/004/005; NFR-028 | Destructive and financial confirmations lack final copy/anatomy. | Specify consequences, amount, permissions and retry state; no new approval authority. | Finance/after-sales |
| DS-G21 | High | AUT; UXD | Visible components could imply candidate permission granted. | Keep denied candidate actions non-operative; server enforces all guards. | Each admin slice |
| DS-G22 | High | SEC/API; UXD | Upload and private return evidence contracts incomplete. | Separate catalog public media vs private evidence; exact limits/presign decisions open. | Media spike |
| DS-G23 | Medium | FR-016/081/090–098/100 | Inventory and component examples may imply optional modules are mandatory. | Defer wishlist/reviews, low-stock identification, coupons and reports per SRS; core policies remain M. | Release scope |
| DS-G24 | High | §6.30; CR-008 | Table and chart examples not verified reporting evidence. | Keep separate domain columns, no fabricated metrics; safe bounded filters and tabular alternative. | Reporting slice |
| DS-G25 | High | §6.44 | Native accessible behavior requires more than chosen library. | Manual keyboard/AT and axe verification; library not proof. | UI QA |
| DS-G26 | Medium | §6.42 | Motion durations specified, easing and reduced-motion behavior incomplete. | Candidate easing; avoid essential information tied to animation. | UI primitives |
| DS-G27 | High | NFR-029–032 | Mixed Bengali, financial symbols and long labels not rendered/tested. | Script and locale fixtures; exact money and business time unchanged. | Locale QA |
| DS-G28 | Medium | §6.6/57 | Moodboard/wordmark not production assets. | Use original/licensed imagery; approve wordmark and icon set later. | Asset review |
| DS-G29 | Medium | §6.50/55 | Native Figma and high-fidelity designs absent. | Progressive design, link frame IDs; no claim of completed designs. | BL-010 |
| DS-G30 | Medium | §6.49; ENG | Proposed component file tree not implemented. | Align actual repo after foundation; no duplicated component frameworks. | BL-009 |
| DS-G31 | High | NFR-001; §6.54 | Image-heavy storefront and font loading can hurt LCP. | Use responsive optimized assets and measure defined mobile conditions. | Performance QA |
| DS-G32 | Medium | §6.52; UXD | Selected design traceability not exhaustive component-level verification. | Map actual use of components to views/requirements and RTM, avoid duplicate 56-view table. | Doc 20 / Test Plan |
| DS-G33 | Medium | §6.45–46 | Usability targets not evidence, no participant validation. | Retain planned UX tests; report sample and limitations. | Doc 21 |
| DS-G34 | Medium | §6.51; PD-017 | Documentation vs code/Figma authority could drift. | One token authority at implementation, docs record intent and links; no mirrored static specs. | Handoff |

### Candidate decisions to carry forward

These are implementation-level candidates, not approved changes: exact primitive alias naming and component token
schema; disabled foreground and contrasting focus ring; light admin canvas alias; typography line heights/fallback/load;
elevation/overlay/z-index; grid gaps and container interpretation; responsive size mapping; icon set/assets/license;
status-specific remaining mappings; Tailwind/shadcn adapter syntax; component test harness and visual evidence method.
Prioritize foundation decisions before BL-009 and slice-specific decisions before the affected component. No new
tool/library required; use approved ENG and SPIKE-001. Track unresolved items in Risk & Decision Register; when
accepted, update authoritative token/component source and linked docs as necessary.

The audit register tracks potential implementation risks, not observed defects. All findings remain open for the
relevant gate unless specifically resolved by an approved source constraint (e.g., Bronze decorative-only use). The
project owner must accept or reject material design decisions before the affected slice; no candidate is activated by
document approval. In particular, token aliases, focus/disabled treatments, font details, overlay layers, responsive
grid math, component state mappings and tooling are not final. Record decisions in Document 19 and link the resulting
PR/ADR if appropriate.

<a id="section-13-governance-approval"></a>

## 13. Governance & Approval

Document 16 owns foundations, semantic token design intent, component contracts and interaction rules until implemented;
UI/UX Specification owns screen behavior and views, Test Plan owns executable verification plan, RTM owns full
traceability. `apps/web/src/styles/tokens.css` (planned) becomes the authoritative machine-readable token values when
implemented; component source owns actual variants and states, Figma mirrors approved tokens and assets. Keep document
as rationale/usage contract with links and version references; do not maintain a second complete CSS dump or 58 separate
component files in docs. Git/PR review records changes and links relevant requirements; owner approves scope/policy
changes. Avoid a new component framework, documentation site or Storybook mandate without need/approval. Use progressive
slice-based implementation: EP-002 / BL-009 / BL-010; MS-001 initial design tokens ready, PD-017 progressive
high-fidelity completion. Build foundation and early vertical slice first; introduce complex and deferred components
when needed. Exact iteration schedule belongs to Development Plan. No claim of code, native visual assets or full design
readiness.

### Approval and change control

Use the existing Git review process. For a proposed change, identify affected token/component, UXD view, SRS/BRP
constraints, visual/accessibility effects and verification evidence. Obtain owner approval for scope, policy or material
design changes; use the existing issue/decision register instead of a second tracker. Preserve source intent, update
code/token authority once available, and revise this document only when the contract or rationale changes.

| Approval field | Value |
| --- | --- |
| Blueprint | Approved by project owner in conversation |
| Final document | Approved |
| Approval date | Individual date unrecorded |
| Unresolved candidates | Not activated by document approval |
| Implementation / runtime evidence | Pending |

No native Figma assets, component source, font files, CSS configuration or tests were created as part of this deliverable.

<a id="section-appendix-a-original-source-traceability"></a>

## Appendix A — Original Source Traceability

| Source | Lines | Extraction / destination |
| --- | --- | --- |
| §6.3–4 | 8529–8577 | Research context and 10 design principles; UXD reference |
| §6.5–8 | 8579–8682 | Brand attributes, creative direction, five palette colors, four type roles and eight scales |
| §6.9–10 | 8686–8830 | Three token layers, semantic/action/status colors, seven contrast pairs |
| §6.11–12 | 8832–8894 | Spacing, radii, elevation and grid |
| §6.13–14 | 8896–8974 | 11 families, component specimens, eight interaction states and light theme |
| §6.29–30 | 9618–9685 | Chart and data table behavior |
| §6.39–42 | 9982–10090 | Responsive matrix, status labels, feedback and motion |
| §6.43–44 | 10092–10141 | Accessibility targets and component accessibility |
| §6.45–46 | 10145–10181 | Usability tasks and targets (UXD/Test Plan owns detail) |
| §6.47–51 | 10185–10400 | Token CSS, frontend structure, Figma plan, handoff |
| §6.52–54 | 10404–10472 | Design mappings, decisions and risk register |
| §6.55–57; approval | 10476–10701 | Outstanding artifacts; owner-approved design baseline |
| Phase 07 | 11054;11092–11093;11545;12452 | EP-002, BL-009/010, MS-001, PD-017; progressive implementation |
| Approved UXD | §01, responsive and handoff sections; Appendix A | 56 logical views, risk/release distinctions, source references |
| Approved SRS | NFR-001,023–033; FR-094; CR-001–008 | Performance, accessibility, locale, browser and scope constraints |

Source snapshot: `SHAAJ.md` (original conversation), approved Document 16 blueprint and approved repository
specifications referenced in §00. The original CSS specimen is retained in §6.48 of the conversation and §3.4 of the
blueprint, not duplicated as a second executable authority.
