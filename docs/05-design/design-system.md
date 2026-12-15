# SHAAJ — Design System

| Document information | Value |
| --- | --- |
| Document ID | SHAAJ-DS-001 |
| Version | 1.0 |
| Status | Approved |
| Owner and author | Project Owner / Designer / Solo Developer |
| Phase | 06 — UI/UX Design |
| Scope | Shared light-theme foundations, semantic tokens and reusable component contracts |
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

- [1. Purpose and Design Foundations](#1-purpose-and-design-foundations)
  - [1.1 Scope, ownership and design status](#11-scope-ownership-and-design-status)
  - [1.2 Brand, palette and creative direction](#12-brand-palette-and-creative-direction)
  - [1.3 Typography and localization](#13-typography-and-localization)
  - [1.4 Spacing, radius and elevation](#14-spacing-radius-and-elevation)
- [2. Token Architecture](#2-token-architecture)
  - [2.1 Token layers and naming contract](#21-token-layers-and-naming-contract)
  - [2.2 Surface, text and boundary roles](#22-surface-text-and-boundary-roles)
  - [2.3 Actions, focus and disabled surface](#23-actions-focus-and-disabled-surface)
  - [2.4 Semantic status pairs](#24-semantic-status-pairs)
  - [2.5 Framework adapter and incomplete roles](#25-framework-adapter-and-incomplete-roles)
- [3. Layout and Responsive Composition](#3-layout-and-responsive-composition)
  - [3.1 Grid, containers and gutters](#31-grid-containers-and-gutters)
  - [3.2 Responsive adaptation and verification](#32-responsive-adaptation-and-verification)
- [4. Component Library](#4-component-library)
  - [4.1 Actions](#41-actions)
  - [4.2 Form controls](#42-form-controls)
  - [4.3 Selection](#43-selection)
  - [4.4 Navigation](#44-navigation)
  - [4.5 Product commerce](#45-product-commerce)
  - [4.6 Checkout](#46-checkout)
  - [4.7 Data display](#47-data-display)
  - [4.8 Feedback](#48-feedback)
  - [4.9 Overlays](#49-overlays)
  - [4.10 Media](#410-media)
  - [4.11 Operations](#411-operations)
  - [4.12 Shared compositions and operational data patterns](#412-shared-compositions-and-operational-data-patterns)
- [5. Interaction States and Feedback](#5-interaction-states-and-feedback)
  - [5.1 Component-state behavior](#51-component-state-behavior)
  - [5.2 Domain labels and persistent exceptions](#52-domain-labels-and-persistent-exceptions)
  - [5.3 Feedback and consequential confirmation](#53-feedback-and-consequential-confirmation)
- [6. Motion and Inclusive Interaction](#6-motion-and-inclusive-interaction)
  - [6.1 Accessibility behavior](#61-accessibility-behavior)
  - [6.2 Motion and reduced motion](#62-motion-and-reduced-motion)
- [7. Color and Contrast Verification](#7-color-and-contrast-verification)
  - [7.1 Calculation method and limitations](#71-calculation-method-and-limitations)
  - [7.2 Selected pair checks](#72-selected-pair-checks)
  - [7.3 Required rendered checks](#73-required-rendered-checks)
- [8. Design-to-Code and Handoff](#8-design-to-code-and-handoff)
  - [8.1 Component layering and repository integration](#81-component-layering-and-repository-integration)
  - [8.2 Design workspace and asset readiness](#82-design-workspace-and-asset-readiness)
  - [8.3 Component and slice handoff](#83-component-and-slice-handoff)
- [9. Assurance and Governance](#9-assurance-and-governance)
  - [9.1 Verification matrix and evidence status](#91-verification-matrix-and-evidence-status)
  - [9.2 Open design and verification decisions](#92-open-design-and-verification-decisions)
  - [9.3 Change control and ownership](#93-change-control-and-ownership)
- [References](#references)

## 1. Purpose and Design Foundations

### 1.1 Scope, ownership and design status

Use this reference to construct consistent storefront, account and staff interfaces. It defines selected visual
values, reusable component responsibilities, interaction/accessibility behavior and design-to-code acceptance. UI/UX
Specification owns journeys and logical views; SRS, Business Rules and Authorization own required behavior, release
priority and grants. A component is reusable presentation and interaction, not a new business capability.

Selected values are approved design intent. Candidate aliases, exact component props, unresolved visual parameters and
implementation mechanisms remain subject to their stated gates. This document is not a component implementation,
native Figma library, licensed asset bundle or rendered accessibility result. The initial release uses a light theme;
no dark-theme system is added by implication.

### 1.2 Brand, palette and creative direction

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
wordmark direction are references only, not final logo assets or licensed catalog imagery. Keep English interface and
Bengali Unicode support; do not assume full Bengali localization. Product/copy content belongs to UXD/BRD.

| Brand palette | Hex | Purpose |
| --- | --- | --- |
| Signature Burgundy | `#782F3D` | Primary brand and action color |
| Ink | `#262421` | Primary typography |
| Warm Ivory | `#F8F6F2` | Storefront canvas |
| Stone | `#DAD4CB` | Subtle surfaces and dividers |
| Muted Bronze | `#A68A64` | Decorative accent, not primary text |

**Application:** Use brand color selectively for primary calls to action, selected controls, active navigation and
brand moments. Keep merchandising photography dominant and legible. Admin pages prioritize tasks and density, not
editorial decoration. No final logo, imagery, icon asset or typeface file is supplied by this specification.

### 1.3 Typography and localization

| Role | Selected typeface |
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
tabular numerals for money/tables. The selected type roles and scale remain design intent; font assets and
implementation details still need validation. Unresolved implementation candidates: fallback stack and script-aware
fallback, line-height values (body 1.5, headings 1.2 as starting points only), letter spacing, font-loading strategy,
rem-based scaling and responsive size mapping. Verify mixed Bengali/Latin glyphs and ৳, no clipping of conjuncts, long
labels, zoom/reflow and font substitution. Font files, license checks and exact weight subsets are pending; no
selected font assets are supplied by this reference.

**Usage contract:** Preserve heading hierarchy semantically, independent of visual size. Use consistent tabular money
alignment and show currency units; server monetary values remain authoritative. English UI does not prevent Bengali
product, customer or address content. Retain Bangladesh-specific contact/address formatting and Asia/Dhaka business
times unless explicitly stated otherwise. Test long strings, Bengali conjuncts, ৳, input caret behavior, and browser
fallback at both regular and enlarged text sizes. Do not rely on an unverified font or glyph. Line-height and fallback
recommendations above remain candidates (DS-G09/10).

### 1.4 Spacing, radius and elevation

Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 px (12 entries). Base 4 px. Use the selected ranges, not arbitrary
per-screen values.

| Token category | Selected design direction |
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
z-index tiers are not supplied. Candidate tiers should be limited and tested. Radius aliases sm/md/lg/xl map to
4/6/8/12 px at 16 px root; preserve the selected mapping and avoid assuming a fixed user font size.

**Composition:** Apply consistent spacing through token-based gaps/padding; do not treat the spacing scale as a fixed
height for text containers. Allow content to expand with zoom and longer labels. Prefer subtle borders for decorative
separation and verified control borders for essential interaction. Keep overlay layering minimal; exact shadow,
stacking and opacity values remain open (DS-G11).

## 2. Token Architecture

### 2.1 Token layers and naming contract

Use primitive values → semantic roles → component aliases. For example, the selected burgundy value `#782F3D` can
supply `action-primary`, which supplies a primary-button background. Components consume a semantic role rather than
introducing another hex value. Component aliases are justified by an actual reusable variant; do not create
speculative color ramps or one palette per feature.

The tables below define eight foundation roles, seven action/state roles and five status text/surface pairs. Token
names are design references; final CSS/Figma alias syntax and unresolved roles are governed by DS-G01/02/08. Keep one
approved value per semantic intent. `surface-disabled` is a candidate name for the selected disabled surface value.
The descriptive family names `success`, `warning`, `danger`, `info` and `neutral` identify paired colors, not a
business-state enum or a finalized CSS API.

### 2.2 Surface, text and boundary roles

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

### 2.3 Actions, focus and disabled surface

| Token / proposed alias | Value | Usage |
| --- | --- | --- |
| action-primary | #782F3D | Primary / Default |
| action-primary-hover | #662633 | Primary / Hover |
| action-primary-pressed | #521F29 | Primary / Pressed |
| action-primary-subtle | #F3E5E8 | Primary / Subtle |
| action-primary-foreground | #FFFFFF | Primary / Foreground |
| focus-ring | #782F3D | Focus Ring |
| surface-disabled | #E7E3DE | Disabled Surface; name proposed |

### 2.4 Semantic status pairs

| Semantic family | Text | Surface | Examples, not state machine |
| --- | --- | --- | --- |
| success | #24633F | #E8F4EA | Payment verified · Delivered |
| warning | #8A520C | #FFF2D9 | Low stock · Review required |
| danger | #A52B35 | #FDEBED | Payment failed · Cancelled |
| info | #295B86 | #EAF2FA | Processing · In transit |
| neutral | #625C57 | #F0EDE8 | Draft · Pending |

Use the pair appropriate to the domain label and current result. The same word across order, payment, refund and
settlement is not one universal status. Selected examples in Section 5 do not replace Workflows.

### 2.5 Framework adapter and incomplete roles

The selected frontend foundation is Next.js, Tailwind CSS and local shadcn/ui components. Bind framework aliases to
the selected semantic palette. Candidate mappings: background → storefront canvas or the explicitly chosen admin
canvas; foreground → primary text; primary/primary-foreground → primary action pair; ring → focus treatment. Keep
decorative dividers separate from essential control boundaries: one generic border alias must not silently use Stone
for an interactive boundary that needs contrast.

Muted/accent/destructive, popover/sidebar/chart, overlay and disabled-foreground aliases still need complete paired
roles and verification. Exact Tailwind/shadcn syntax must match the installed configuration. Existing scaffold CSS is
not the selected design system. Do not introduce another component framework or a parallel hardcoded palette.
Typography line-height/fallback/loading, focus offset/contrast, shadow/overlay/layering and final grid math retain
explicit decisions in Section 9.2.

## 3. Layout and Responsive Composition

### 3.1 Grid, containers and gutters

| Breakpoint | Screen width | Grid | Page gutter |
| --------------------------- | ------------ | ---------- | ----------- |
| Compact mobile | 320–639 px | 4 columns | 16 px |
| Large mobile / small tablet | 640–767 px | 6 columns | 20 px |
| Tablet | 768–1023 px | 8 columns | 24 px |
| Desktop | 1024–1439 px | 12 columns | 32 px |
| Wide desktop | 1440 px+ | 12 columns | 40–64 px |

The storefront maximum content-width target is 1440 px, with a full-bleed campaign exception. Admin content is fluid;
sidebar direction is approximately 248 px expanded and 64 px collapsed, becoming a modal drawer on mobile. Whether
1440 px includes page gutters, column gaps and wide-gutter interpolation must be resolved in DS-G12 before final CSS.
Use the listed breakpoints as design bands, with content-driven adjustments that preserve their intended behavior.

### 3.2 Responsive adaptation and verification

Verify representative components and workflow compositions at 320, 360, 390, 640, 768, 1024, 1280, 1440 and 1920 px.
The workflow-specific [responsive matrix](ui-ux-specification.md#71-responsive-task-continuity) owns adaptation of
header, hero, filters, PDP, cart, checkout, account and admin tasks. Product grids target two/three/four columns
across mobile/tablet/desktop; allow one column at 320 px when real content becomes unreadable.

Contain table overflow in labelled data regions. Sticky headers and summaries must not obscure keyboard focus, field
errors or payable totals. Modal drawers require explicit focus containment, dismissal and focus return; a nonmodal
panel does not inherit a focus trap. Layout must expand for zoom, Bengali conjuncts and long labels. Do not fix
text-container heights to a spacing token. Verify rather than infer layout acceptance from a breakpoint table.

## 4. Component Library

The library describes 58 named entries across 11 families. Entries include primitives, variants and domain
compositions; they are not 58 independent React implementations. Shared primitives receive data and callbacks, without
business API calls. Feature compositions own fetching, application state and domain orchestration.

Each record defines purpose/anatomy, states/adaptation, accessibility and business constraints, semantic token roles,
representative view/requirement relationships and component acceptance. Shared requirements include responsive layout,
keyboard interaction, field validation, meaningful feedback and supported browser behavior. Confirmation, financial
formatting, locale and media rules apply where relevant. Exact props and unresolved visual treatments require slice
review. A representative relationship is not exhaustive coverage or permission authority.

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

### 4.1 Actions

| Component | Entry |
| --- | --- |
| [DS-C01](#ds-c01) | Primary |
| [DS-C02](#ds-c02) | secondary |
| [DS-C03](#ds-c03) | outline |
| [DS-C04](#ds-c04) | ghost |
| [DS-C05](#ds-c05) | link |
| [DS-C06](#ds-c06) | destructive |
| [DS-C07](#ds-c07) | icon buttons |

#### DS-C01

| Component contract | Specification |
| --- | --- |
| Entry | Primary |
| Family | Actions |
| Purpose and anatomy | Main task CTA; one clear dominant action |
| States and responsive behavior | Default/hover/pressed/focus/disabled/loading; use primary tokens |
| Accessibility and domain constraints | Native button; prevent duplicate submission, preserve status |
| Semantic token roles | action-primary, action-primary-foreground, action-primary-hover and action-primary-pressed; focus-ring |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-A-004](ui-ux-specification.md#ui-a-004) |
| Related requirements | FR-028, FR-072 |
| Acceptance checks | Single primary action; pending cannot submit twice; success only on confirmed response |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C02

| Component contract | Specification |
| --- | --- |
| Entry | secondary |
| Family | Actions |
| Purpose and anatomy | Lower-priority operation, paired with primary |
| States and responsive behavior | Neutral surface, border/foreground candidate |
| Accessibility and domain constraints | Native button; no implied permission |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-006](ui-ux-specification.md#ui-c-006), [UI-A-011](ui-ux-specification.md#ui-a-011) |
| Related requirements | FR-020, FR-045 |
| Acceptance checks | Secondary action remains distinguishable from primary and keyboard operable |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C03

| Component contract | Specification |
| --- | --- |
| Entry | outline |
| Family | Actions |
| Purpose and anatomy | Secondary outlined choice |
| States and responsive behavior | Essential border-control; focus distinct |
| Accessibility and domain constraints | Keyboard and contrast |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-002](ui-ux-specification.md#ui-c-002), [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-013, FR-015 |
| Acceptance checks | Essential outline contrast and visible keyboard focus |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C04

| Component contract | Specification |
| --- | --- |
| Entry | ghost |
| Family | Actions |
| Purpose and anatomy | Low-emphasis control |
| States and responsive behavior | Neutral hover; pressed and focus candidates |
| Accessibility and domain constraints | Visible focus on all surfaces |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-006](ui-ux-specification.md#ui-c-006), [UI-A-003](ui-ux-specification.md#ui-a-003) |
| Related requirements | FR-020, FR-065 |
| Acceptance checks | Low-emphasis button remains visible on hover/focus and supports keyboard |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C05

| Component contract | Specification |
| --- | --- |
| Entry | link |
| Family | Actions |
| Purpose and anatomy | Navigation or low emphasis text action |
| States and responsive behavior | Use recognizable link affordance; hover/focus |
| Accessibility and domain constraints | Anchor for navigation; button for action |
| Semantic token roles | text-primary or action-primary (candidate usage); focus-ring |
| Representative views | [UI-C-020](ui-ux-specification.md#ui-c-020), [UI-C-022](ui-ux-specification.md#ui-c-022) |
| Related requirements | FR-009, FR-094 |
| Acceptance checks | Navigation link follows destination; action uses button; focus remains visible |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C06

| Component contract | Specification |
| --- | --- |
| Entry | destructive |
| Family | Actions |
| Purpose and anatomy | High-impact operation |
| States and responsive behavior | Danger treatment candidate; explicit confirmation |
| Accessibility and domain constraints | NFR-028; server guards and no blind bulk |
| Semantic token roles | danger text/surface pair; destructive action styling unresolved; focus-ring |
| Representative views | [UI-A-014](ui-ux-specification.md#ui-a-014), [UI-A-011](ui-ux-specification.md#ui-a-011) |
| Related requirements | FR-039, FR-046 |
| Acceptance checks | Confirmation states consequence and amount where applicable; deny ineligible mutation |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C07

| Component contract | Specification |
| --- | --- |
| Entry | icon buttons |
| Family | Actions |
| Purpose and anatomy | Compact labeled action |
| States and responsive behavior | 44px preferred mobile target; focus and disabled states |
| Accessibility and domain constraints | Accessible name; tooltip not sole information |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-006](ui-ux-specification.md#ui-c-006), [UI-A-004](ui-ux-specification.md#ui-a-004) |
| Related requirements | FR-019, FR-071 |
| Acceptance checks | Icon-only name, target size and focus; removal/reorder only when eligible |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.2 Form controls

| Component | Entry |
| --- | --- |
| [DS-C08](#ds-c08) | Input |
| [DS-C09](#ds-c09) | textarea |
| [DS-C10](#ds-c10) | select |
| [DS-C11](#ds-c11) | combobox |
| [DS-C12](#ds-c12) | number input |
| [DS-C13](#ds-c13) | password input |

#### DS-C08

| Component contract | Specification |
| --- | --- |
| Entry | Input |
| Family | Form controls |
| Purpose and anatomy | Persistent label, hint, value, error |
| States and responsive behavior | Editable/read-only/disabled/invalid/focus; text and control border |
| Accessibility and domain constraints | Field error linked; no placeholder-only label |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-C-011](ui-ux-specification.md#ui-c-011) |
| Related requirements | FR-001, FR-023 |
| Acceptance checks | Persistent label and associated field error; restore recoverable input |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C09

| Component contract | Specification |
| --- | --- |
| Entry | textarea |
| Family | Form controls |
| Purpose and anatomy | Multiline note or description |
| States and responsive behavior | Preserve input on recoverable failure; resize/reflow |
| Accessibility and domain constraints | Label, error, keyboard; limits per API |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-A-004](ui-ux-specification.md#ui-a-004), [UI-C-018](ui-ux-specification.md#ui-c-018) |
| Related requirements | FR-065, FR-058 |
| Acceptance checks | Multiline text reflows; validation preserves input and does not leak private data |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C10

| Component contract | Specification |
| --- | --- |
| Entry | select |
| Family | Form controls |
| Purpose and anatomy | Bounded single choice |
| States and responsive behavior | Selected, disabled, invalid, open |
| Accessibility and domain constraints | Native or accessible equivalent; keyboard labels |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-A-025](ui-ux-specification.md#ui-a-025) |
| Related requirements | FR-024, FR-049 |
| Acceptance checks | Accessible option labels; unavailable option not selectable |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C11

| Component contract | Specification |
| --- | --- |
| Entry | combobox |
| Family | Form controls |
| Purpose and anatomy | Searchable option list |
| States and responsive behavior | Loading/no match/error; selected option |
| Accessibility and domain constraints | Active option announcement and keyboard selection |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-004](ui-ux-specification.md#ui-c-004), [UI-A-003](ui-ux-specification.md#ui-a-003) |
| Related requirements | FR-012, FR-065 |
| Acceptance checks | Keyboard selects active option; loading/no match/error distinguished |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C12

| Component contract | Specification |
| --- | --- |
| Entry | number input |
| Family | Form controls |
| Purpose and anatomy | Quantity or numeric input |
| States and responsive behavior | Bounds based on domain, invalid/changed values |
| Accessibility and domain constraints | Do not use floating-point for authoritative money; label units |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-006](ui-ux-specification.md#ui-c-006), [UI-A-008](ui-ux-specification.md#ui-a-008) |
| Related requirements | FR-018, FR-076 |
| Acceptance checks | Out-of-range quantity rejected; exact server values and units retained |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C13

| Component contract | Specification |
| --- | --- |
| Entry | password input |
| Family | Form controls |
| Purpose and anatomy | Credential entry |
| States and responsive behavior | Reveal toggle candidate, invalid, recovery |
| Accessibility and domain constraints | Paste and manager support; do not log values |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-010](ui-ux-specification.md#ui-c-010), [UI-A-001](ui-ux-specification.md#ui-a-001) |
| Related requirements | FR-002, FR-082 |
| Acceptance checks | Paste/password manager accepted; secret not exposed in messages |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.3 Selection

| Component | Entry |
| --- | --- |
| [DS-C14](#ds-c14) | Checkbox |
| [DS-C15](#ds-c15) | radio |
| [DS-C16](#ds-c16) | switch |
| [DS-C17](#ds-c17) | size selector |
| [DS-C18](#ds-c18) | color swatch |

#### DS-C14

| Component contract | Specification |
| --- | --- |
| Entry | Checkbox |
| Family | Selection |
| Purpose and anatomy | Independent binary selection |
| States and responsive behavior | Checked/unchecked/mixed where applicable |
| Accessibility and domain constraints | Semantic checked state and label |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-018](ui-ux-specification.md#ui-c-018), [UI-A-016](ui-ux-specification.md#ui-a-016) |
| Related requirements | FR-057, FR-059 |
| Acceptance checks | Checked/mixed state announced; only eligible items selectable |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C15

| Component contract | Specification |
| --- | --- |
| Entry | radio |
| Family | Selection |
| Purpose and anatomy | Mutually exclusive choice |
| States and responsive behavior | Selected/unavailable/invalid |
| Accessibility and domain constraints | Group label, arrow-key semantics |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007) |
| Related requirements | FR-031, FR-032 |
| Acceptance checks | Group name and single choice; unavailable method cannot be submitted |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C16

| Component contract | Specification |
| --- | --- |
| Entry | switch |
| Family | Selection |
| Purpose and anatomy | Immediate reversible boolean setting |
| States and responsive behavior | On/off/pending/error |
| Accessibility and domain constraints | Announce state; server authorization; clarify save timing |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-A-004](ui-ux-specification.md#ui-a-004), [UI-A-025](ui-ux-specification.md#ui-a-025) |
| Related requirements | FR-072, FR-089 |
| Acceptance checks | Pending toggle cannot claim save; rejected state recovered without implied grant |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C17

| Component contract | Specification |
| --- | --- |
| Entry | size selector |
| Family | Selection |
| Purpose and anatomy | Choose one apparel size |
| States and responsive behavior | Selected/unavailable and size guide |
| Accessibility and domain constraints | Single-select semantics; distinguish valid zero stock |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-015 |
| Acceptance checks | Available and unavailable sizes announced; no reservation created |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C18

| Component contract | Specification |
| --- | --- |
| Entry | color swatch |
| Family | Selection |
| Purpose and anatomy | Color choice with text |
| States and responsive behavior | Selected/unavailable outline and label |
| Accessibility and domain constraints | Never color alone; keyboard selection |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-015 |
| Acceptance checks | Color labels and selected state accessible without color alone |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.4 Navigation

| Component | Entry |
| --- | --- |
| [DS-C19](#ds-c19) | Header |
| [DS-C20](#ds-c20) | sidebar |
| [DS-C21](#ds-c21) | breadcrumb |
| [DS-C22](#ds-c22) | tabs |
| [DS-C23](#ds-c23) | pagination |
| [DS-C24](#ds-c24) | mobile drawer |

#### DS-C19

| Component contract | Specification |
| --- | --- |
| Entry | Header |
| Family | Navigation |
| Purpose and anatomy | Brand/search/account/cart/navigation |
| States and responsive behavior | Compact drawer on mobile; full desktop |
| Accessibility and domain constraints | Keyboard access; counts and names |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-001](ui-ux-specification.md#ui-c-001), [UI-C-002](ui-ux-specification.md#ui-c-002) |
| Related requirements | FR-009, FR-010 |
| Acceptance checks | Compact navigation reachable at 320px; accessible account/cart labels |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C20

| Component contract | Specification |
| --- | --- |
| Entry | sidebar |
| Family | Navigation |
| Purpose and anatomy | Account/admin navigation |
| States and responsive behavior | Expanded/collapsed/drawer, active route |
| Accessibility and domain constraints | Do not imply access from visible navigation |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-013](ui-ux-specification.md#ui-c-013), [UI-A-010](ui-ux-specification.md#ui-a-010) |
| Related requirements | FR-005, FR-042 |
| Acceptance checks | Expanded/collapsed drawer route navigation; denial does not leak records |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C21

| Component contract | Specification |
| --- | --- |
| Entry | breadcrumb |
| Family | Navigation |
| Purpose and anatomy | Current location hierarchy |
| States and responsive behavior | Adapt to narrow width |
| Accessibility and domain constraints | Semantic navigation/current item |
| Semantic token roles | text-primary or action-primary (candidate usage); focus-ring |
| Representative views | [UI-C-002](ui-ux-specification.md#ui-c-002), [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-010, FR-015 |
| Acceptance checks | Current hierarchy announced; long labels do not overflow |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C22

| Component contract | Specification |
| --- | --- |
| Entry | tabs |
| Family | Navigation |
| Purpose and anatomy | In-view sections |
| States and responsive behavior | Selected/focus/disabled; lazy load if needed |
| Accessibility and domain constraints | Keyboard interaction and selected state |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-013](ui-ux-specification.md#ui-c-013), [UI-A-011](ui-ux-specification.md#ui-a-011) |
| Related requirements | FR-005, FR-048 |
| Acceptance checks | Selected state and keyboard tab interaction; panels preserve focus |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C23

| Component contract | Specification |
| --- | --- |
| Entry | pagination |
| Family | Navigation |
| Purpose and anatomy | Bounded results navigation |
| States and responsive behavior | Pending/no more/previous/next |
| Accessibility and domain constraints | Restore filters; wire pagination decision pending |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-004](ui-ux-specification.md#ui-c-004), [UI-A-003](ui-ux-specification.md#ui-a-003) |
| Related requirements | FR-012, FR-065 |
| Acceptance checks | Filter state survives bounded result navigation and retry |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C24

| Component contract | Specification |
| --- | --- |
| Entry | mobile drawer |
| Family | Navigation |
| Purpose and anatomy | Responsive navigation overlay |
| States and responsive behavior | Open/closed; focus return |
| Accessibility and domain constraints | Escape and focus trap when modal |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-C-001](ui-ux-specification.md#ui-c-001), [UI-A-010](ui-ux-specification.md#ui-a-010) |
| Related requirements | FR-009, FR-042 |
| Acceptance checks | Open/close/Escape and focus return; permission guard retained |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.5 Product commerce

| Component | Entry |
| --- | --- |
| [DS-C25](#ds-c25) | Product card |
| [DS-C26](#ds-c26) | gallery |
| [DS-C27](#ds-c27) | price display |
| [DS-C28](#ds-c28) | variant selector |
| [DS-C29](#ds-c29) | stock indicator |

#### DS-C25

| Component contract | Specification |
| --- | --- |
| Entry | Product card |
| Family | Product commerce |
| Purpose and anatomy | Photo, title, price and availability |
| States and responsive behavior | Responsive card; image fallback; out of stock |
| Accessibility and domain constraints | Accessible link/image; wishlist only when enabled |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-002](ui-ux-specification.md#ui-c-002), [UI-C-003](ui-ux-specification.md#ui-c-003), [UI-C-004](ui-ux-specification.md#ui-c-004) |
| Related requirements | FR-010, FR-011, FR-012, FR-015 |
| Acceptance checks | Image fallback, title/price/availability remain legible; no deferred wishlist required |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C26

| Component contract | Specification |
| --- | --- |
| Entry | gallery |
| Family | Product commerce |
| Purpose and anatomy | Image collection and zoom |
| States and responsive behavior | Active image, fallback, keyboard zoom/close |
| Accessibility and domain constraints | No automatic playback; alt text and focus |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-015 |
| Acceptance checks | Keyboard image navigation and close; meaningful alt text, no autoplay |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C27

| Component contract | Specification |
| --- | --- |
| Entry | price display |
| Family | Product commerce |
| Purpose and anatomy | BDT current price and applicable discount |
| States and responsive behavior | Tabular numerals in operational contexts |
| Accessibility and domain constraints | Purchase/list vs sale price not color-only; exact formatting |
| Semantic token roles | text-primary and text-secondary; Inter tabular numerals; status pair only for status |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005), [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-A-014](ui-ux-specification.md#ui-a-014) |
| Related requirements | FR-015, FR-027, FR-039 |
| Acceptance checks | Exact BDT amount; sale/original price distinguishable without color |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C28

| Component contract | Specification |
| --- | --- |
| Entry | variant selector |
| Family | Product commerce |
| Purpose and anatomy | Size/color and available variant |
| States and responsive behavior | Changed price/availability; no valid variant |
| Accessibility and domain constraints | No reservation in selection; reconfirm cart |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-015, FR-017 |
| Acceptance checks | Change variant updates price and availability; out-of-stock cannot be added |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C29

| Component contract | Specification |
| --- | --- |
| Entry | stock indicator |
| Family | Product commerce |
| Purpose and anatomy | Availability for selected SKU |
| States and responsive behavior | Available/unavailable; low-stock S if enabled |
| Accessibility and domain constraints | Use text; no fabricated counts |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005), [UI-A-008](ui-ux-specification.md#ui-a-008) |
| Related requirements | FR-015, FR-074, FR-081 |
| Acceptance checks | Text differentiates unavailable and eligible stock; low-stock optional |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.6 Checkout

| Component | Entry |
| --- | --- |
| [DS-C30](#ds-c30) | Cart item |
| [DS-C31](#ds-c31) | order summary |
| [DS-C32](#ds-c32) | delivery selector |
| [DS-C33](#ds-c33) | payment selector |
| [DS-C34](#ds-c34) | step indicator |

#### DS-C30

| Component contract | Specification |
| --- | --- |
| Entry | Cart item |
| Family | Checkout |
| Purpose and anatomy | Variant, qty, price, remove |
| States and responsive behavior | Revalidate price/availability and merge notices |
| Accessibility and domain constraints | Keyboard quantity/remove; no stock reservation |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-006](ui-ux-specification.md#ui-c-006) |
| Related requirements | FR-017, FR-018, FR-019, FR-020, FR-021, FR-022 |
| Acceptance checks | Quantity/remove and revalidation notices; merge not repeated; no reserve |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C31

| Component contract | Specification |
| --- | --- |
| Entry | order summary |
| Family | Checkout |
| Purpose and anatomy | Itemized merchandise, discount, delivery, total |
| States and responsive behavior | Changed total requires reconfirmation; show payable amount |
| Accessibility and domain constraints | NFR-029 / FR-027 exact server-authoritative money |
| Semantic token roles | text-primary and text-secondary; Inter tabular numerals; status pair only for status |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-C-009](ui-ux-specification.md#ui-c-009) |
| Related requirements | FR-026, FR-027, FR-029 |
| Acceptance checks | Itemized server total; changed amount reconfirmed; no hidden payable value |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C32

| Component contract | Specification |
| --- | --- |
| Entry | delivery selector |
| Family | Checkout |
| Purpose and anatomy | Serviceable zone/address choices |
| States and responsive behavior | Unavailable/error/loading; show charges and estimates |
| Accessibility and domain constraints | No invented zones; explicit label |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007) |
| Related requirements | FR-024, FR-025, FR-049 |
| Acceptance checks | Unserviceable address rejected; charge and estimate visible |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C33

| Component contract | Specification |
| --- | --- |
| Entry | payment selector |
| Family | Checkout |
| Purpose and anatomy | COD or online eligible methods |
| States and responsive behavior | Unavailable, selected; provider pending distinct |
| Accessibility and domain constraints | No inferred payment success; preserve safe retry |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-C-008](ui-ux-specification.md#ui-c-008) |
| Related requirements | FR-031, FR-032, FR-037 |
| Acceptance checks | COD vs online selectable; unknown outcome never labeled failed/success |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C34

| Component contract | Specification |
| --- | --- |
| Entry | step indicator |
| Family | Checkout |
| Purpose and anatomy | Progress through checkout sections |
| States and responsive behavior | Current/completed/error; single-page sections |
| Accessibility and domain constraints | Not new multi-page checkout; announced current step |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007) |
| Related requirements | FR-023, FR-030 |
| Acceptance checks | Current section announced; no extra step/page required; errors reachable |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.7 Data display

| Component | Entry |
| --- | --- |
| [DS-C35](#ds-c35) | Table |
| [DS-C36](#ds-c36) | stat card |
| [DS-C37](#ds-c37) | key-value list |
| [DS-C38](#ds-c38) | timeline |
| [DS-C39](#ds-c39) | chart |
| [DS-C40](#ds-c40) | status label |

#### DS-C35

| Component contract | Specification |
| --- | --- |
| Entry | Table |
| Family | Data display |
| Purpose and anatomy | Reusable server-backed operational list |
| States and responsive behavior | Search/filter/sort, no records vs no matches, retry |
| Accessibility and domain constraints | Semantic headers; contained scroll; safe row actions |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-A-010](ui-ux-specification.md#ui-a-010), [UI-A-008](ui-ux-specification.md#ui-a-008) |
| Related requirements | FR-042, FR-074 |
| Acceptance checks | Headers and scroll preserved; no records vs no matches; authorized row actions only |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C36

| Component contract | Specification |
| --- | --- |
| Entry | stat card |
| Family | Data display |
| Purpose and anatomy | Authorized concise metric |
| States and responsive behavior | Loading/empty/error and unit/period |
| Accessibility and domain constraints | Do not make deferred analytics M; no fabricated KPI |
| Semantic token roles | text-primary and text-secondary; Inter tabular numerals; status pair only for status |
| Representative views | [UI-A-002](ui-ux-specification.md#ui-a-002), [UI-A-022](ui-ux-specification.md#ui-a-022) |
| Related requirements | FR-095, FR-096, FR-097 |
| Acceptance checks | Authorized metric, unit and period; no placeholder claimed as actual data; deferred analytics |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C37

| Component contract | Specification |
| --- | --- |
| Entry | key-value list |
| Family | Data display |
| Purpose and anatomy | Structured detail facts |
| States and responsive behavior | Wrap long values; unavailable/redacted states |
| Accessibility and domain constraints | Semantic labels, financial snapshot preservation |
| Semantic token roles | text-primary and text-secondary; Inter tabular numerals; status pair only for status |
| Representative views | [UI-C-016](ui-ux-specification.md#ui-c-016), [UI-A-011](ui-ux-specification.md#ui-a-011) |
| Related requirements | FR-040, FR-048 |
| Acceptance checks | Historical values and redacted states clearly distinguished; long values wrap |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C38

| Component contract | Specification |
| --- | --- |
| Entry | timeline |
| Family | Data display |
| Purpose and anatomy | Domain-specific events |
| States and responsive behavior | Pending/current/completed/exception |
| Accessibility and domain constraints | Text dates/state; order vs shipment vs refund distinct |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-C-016](ui-ux-specification.md#ui-c-016), [UI-A-012](ui-ux-specification.md#ui-a-012) |
| Related requirements | FR-040, FR-053 |
| Acceptance checks | Event timestamp and domain label; order not inferred from shipment alone |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C39

| Component contract | Specification |
| --- | --- |
| Entry | chart |
| Family | Data display |
| Purpose and anatomy | Deferred reporting visualization |
| States and responsive behavior | Empty/error/filtered; accessible data alternative |
| Accessibility and domain constraints | Business period and metric definitions; no inferred financial state |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-A-022](ui-ux-specification.md#ui-a-022) |
| Related requirements | FR-095, FR-096, FR-097, FR-098 |
| Acceptance checks | Date and definition visible; accessible table; no misleading axis; deferred |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C40

| Component contract | Specification |
| --- | --- |
| Entry | status label |
| Family | Data display |
| Purpose and anatomy | Independent domain status |
| States and responsive behavior | Text plus semantic color, icon as useful |
| Accessibility and domain constraints | Unknown distinct from failure; no permission implied |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-C-008](ui-ux-specification.md#ui-c-008), [UI-A-013](ui-ux-specification.md#ui-a-013), [UI-A-014](ui-ux-specification.md#ui-a-014) |
| Related requirements | FR-037, FR-039, FR-044 |
| Acceptance checks | Unknown vs failed/verified text; no cross-domain conflation |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.8 Feedback

| Component | Entry |
| --- | --- |
| [DS-C41](#ds-c41) | Alert |
| [DS-C42](#ds-c42) | toast |
| [DS-C43](#ds-c43) | inline validation |
| [DS-C44](#ds-c44) | progress |
| [DS-C45](#ds-c45) | skeleton |
| [DS-C46](#ds-c46) | empty state |

#### DS-C41

| Component contract | Specification |
| --- | --- |
| Entry | Alert |
| Family | Feedback |
| Purpose and anatomy | Persistent critical warning or contextual problem |
| States and responsive behavior | Semantic pair; action if allowed |
| Accessibility and domain constraints | Unresolved payment/refund stays visible |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-C-008](ui-ux-specification.md#ui-c-008), [UI-X-005](ui-ux-specification.md#ui-x-005) |
| Related requirements | FR-037, FR-039 |
| Acceptance checks | Persistent warning remains through refresh; no unsafe retry |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C42

| Component contract | Specification |
| --- | --- |
| Entry | toast |
| Family | Feedback |
| Purpose and anatomy | Short non-critical result |
| States and responsive behavior | Success/error informational announcement |
| Accessibility and domain constraints | No focus stealing; not only critical feedback |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-A-004](ui-ux-specification.md#ui-a-004), [UI-C-014](ui-ux-specification.md#ui-c-014) |
| Related requirements | FR-072, FR-006 |
| Acceptance checks | Confirmed short result announced without moving focus; critical warning persistent |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C43

| Component contract | Specification |
| --- | --- |
| Entry | inline validation |
| Family | Feedback |
| Purpose and anatomy | Field-specific errors |
| States and responsive behavior | Invalid/help/recovery |
| Accessibility and domain constraints | Link field and error; preserve entered values |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-C-007](ui-ux-specification.md#ui-c-007), [UI-A-004](ui-ux-specification.md#ui-a-004) |
| Related requirements | FR-023, FR-065 |
| Acceptance checks | Associated invalid field with recovery; data retained |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C44

| Component contract | Specification |
| --- | --- |
| Entry | progress |
| Family | Feedback |
| Purpose and anatomy | Multi-stage/long operation |
| States and responsive behavior | Known progress or indeterminate |
| Accessibility and domain constraints | No fabricated progress or success; accessible name/value |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-A-004](ui-ux-specification.md#ui-a-004), [UI-A-014](ui-ux-specification.md#ui-a-014) |
| Related requirements | FR-071, FR-039 |
| Acceptance checks | Indeterminate when unknown; no fabricated percent or financial success |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C45

| Component contract | Specification |
| --- | --- |
| Entry | skeleton |
| Family | Feedback |
| Purpose and anatomy | Predictable loading placeholder |
| States and responsive behavior | Preserve geometry and reduced motion |
| Accessibility and domain constraints | No interactive loading placeholders; announce loading appropriately |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-002](ui-ux-specification.md#ui-c-002), [UI-A-010](ui-ux-specification.md#ui-a-010) |
| Related requirements | FR-010, FR-042 |
| Acceptance checks | Skeleton geometry stable; not focusable; reduced motion supported |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C46

| Component contract | Specification |
| --- | --- |
| Entry | empty state |
| Family | Feedback |
| Purpose and anatomy | No items/records or no matching results |
| States and responsive behavior | Contextual next step or reset filters |
| Accessibility and domain constraints | Meaningful copy; distinguish load error |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-C-006](ui-ux-specification.md#ui-c-006), [UI-A-010](ui-ux-specification.md#ui-a-010) |
| Related requirements | FR-017, FR-042 |
| Acceptance checks | Empty vs filtered zero vs failure; correct next action |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.9 Overlays

| Component | Entry |
| --- | --- |
| [DS-C47](#ds-c47) | Dialog |
| [DS-C48](#ds-c48) | drawer |
| [DS-C49](#ds-c49) | dropdown |
| [DS-C50](#ds-c50) | popover |
| [DS-C51](#ds-c51) | tooltip |

#### DS-C47

| Component contract | Specification |
| --- | --- |
| Entry | Dialog |
| Family | Overlays |
| Purpose and anatomy | Confirmation or focused task |
| States and responsive behavior | Open/closed/pending/error; explicit consequences |
| Accessibility and domain constraints | Focus entry/return, Escape as safe, no bypass |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-A-014](ui-ux-specification.md#ui-a-014), [UI-A-011](ui-ux-specification.md#ui-a-011) |
| Related requirements | FR-039, FR-046 |
| Acceptance checks | Explicit financial/irreversible consequence; focus return and no bypass |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C48

| Component contract | Specification |
| --- | --- |
| Entry | drawer |
| Family | Overlays |
| Purpose and anatomy | Filters/mobile navigation/details |
| States and responsive behavior | Modal or nonmodal must be explicit |
| Accessibility and domain constraints | Focus trap only modal, no lost draft on dismissal |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-C-002](ui-ux-specification.md#ui-c-002), [UI-C-001](ui-ux-specification.md#ui-c-001) |
| Related requirements | FR-013, FR-009 |
| Acceptance checks | Filters retained or explicit discard; modal focus boundaries |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C49

| Component contract | Specification |
| --- | --- |
| Entry | dropdown |
| Family | Overlays |
| Purpose and anatomy | Context actions |
| States and responsive behavior | Open/selected/disabled; permission scoped |
| Accessibility and domain constraints | Keyboard semantics, no hidden authorization |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-A-010](ui-ux-specification.md#ui-a-010), [UI-A-026](ui-ux-specification.md#ui-a-026) |
| Related requirements | FR-042, FR-099 |
| Acceptance checks | Arrow/Escape semantics; denied actions not operative |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C50

| Component contract | Specification |
| --- | --- |
| Entry | popover |
| Family | Overlays |
| Purpose and anatomy | Contextual supporting controls |
| States and responsive behavior | Dismiss/focus/position, narrow viewport |
| Accessibility and domain constraints | No essential content inaccessible by keyboard |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005), [UI-A-003](ui-ux-specification.md#ui-a-003) |
| Related requirements | FR-015, FR-065 |
| Acceptance checks | Keyboard accessible support content; no clipping on narrow viewport |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C51

| Component contract | Specification |
| --- | --- |
| Entry | tooltip |
| Family | Overlays |
| Purpose and anatomy | Supplementary description |
| States and responsive behavior | Focus/hover/dismiss; no essential-only content |
| Accessibility and domain constraints | Accessible name independent of tooltip |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-A-009](ui-ux-specification.md#ui-a-009), [UI-C-005](ui-ux-specification.md#ui-c-005) |
| Related requirements | FR-080, FR-015 |
| Acceptance checks | Hover/focus and dismissal; essential label exists separately |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.10 Media

| Component | Entry |
| --- | --- |
| [DS-C52](#ds-c52) | Image viewer |
| [DS-C53](#ds-c53) | file uploader |
| [DS-C54](#ds-c54) | image reorder controls |

#### DS-C52

| Component contract | Specification |
| --- | --- |
| Entry | Image viewer |
| Family | Media |
| Purpose and anatomy | Product/evidence image presentation |
| States and responsive behavior | Fallback/zoom/close; private evidence scoped |
| Accessibility and domain constraints | Alt text, keyboard; no public private URL |
| Semantic token roles | surface-default; text-primary; border-control as needed; focus-ring; elevation treatment (pending) |
| Representative views | [UI-C-005](ui-ux-specification.md#ui-c-005), [UI-A-016](ui-ux-specification.md#ui-a-016) |
| Related requirements | FR-015, FR-060 |
| Acceptance checks | Alt/zoom/close; no public URL for private evidence |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C53

| Component contract | Specification |
| --- | --- |
| Entry | file uploader |
| Family | Media |
| Purpose and anatomy | Approved media/evidence attachment |
| States and responsive behavior | Progress, rejection, retry; limits from SEC/API |
| Accessibility and domain constraints | Accessible file chooser; avoid arbitrary types or grants |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-A-004](ui-ux-specification.md#ui-a-004), [UI-C-018](ui-ux-specification.md#ui-c-018) |
| Related requirements | FR-071, FR-058 |
| Acceptance checks | Reject unsupported file; retry safely; private evidence access guarded |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C54

| Component contract | Specification |
| --- | --- |
| Entry | image reorder controls |
| Family | Media |
| Purpose and anatomy | Catalog image ordering |
| States and responsive behavior | Move/drag with keyboard alternative, save conflict |
| Accessibility and domain constraints | Explicit ordering confirmation; no drag-only interaction |
| Semantic token roles | surface-default; text-primary; border-control; action-primary; focus-ring; danger text/surface pair |
| Representative views | [UI-A-004](ui-ux-specification.md#ui-a-004) |
| Related requirements | FR-071 |
| Acceptance checks | Keyboard reorder alternative; ordering conflict surfaced |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.11 Operations

| Component | Entry |
| --- | --- |
| [DS-C55](#ds-c55) | Audit event |
| [DS-C56](#ds-c56) | stock movement row |
| [DS-C57](#ds-c57) | payment attempt row |
| [DS-C58](#ds-c58) | exception panel |

#### DS-C55

| Component contract | Specification |
| --- | --- |
| Entry | Audit event |
| Family | Operations |
| Purpose and anatomy | Accountable event detail |
| States and responsive behavior | Actor/time/action/resource, redacted fields |
| Accessibility and domain constraints | Authorized read; preserve history |
| Semantic token roles | surface-default, surface-subtle and surface-hover; text-primary and text-secondary; border-subtle |
| Representative views | [UI-A-026](ui-ux-specification.md#ui-a-026) |
| Related requirements | FR-088, FR-099 |
| Acceptance checks | Authorized audit fields; no silent overwrite or unnecessary secrets |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C56

| Component contract | Specification |
| --- | --- |
| Entry | stock movement row |
| Family | Operations |
| Purpose and anatomy | SKU movement and reason |
| States and responsive behavior | Quantity delta, movement type and timestamp |
| Accessibility and domain constraints | Never edit balance directly; INV guards |
| Semantic token roles | text-primary and text-secondary; Inter tabular numerals; status pair only for status |
| Representative views | [UI-A-009](ui-ux-specification.md#ui-a-009) |
| Related requirements | FR-080 |
| Acceptance checks | Movement type, quantity, timestamp and reason; no direct balance edit |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C57

| Component contract | Specification |
| --- | --- |
| Entry | payment attempt row |
| Family | Operations |
| Purpose and anatomy | Individual provider attempt evidence |
| States and responsive behavior | Pending/failed/unresolved/verified distinct |
| Accessibility and domain constraints | Safe retry only; no redirect-based success |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-A-013](ui-ux-specification.md#ui-a-013), [UI-X-005](ui-ux-specification.md#ui-x-005) |
| Related requirements | FR-033, FR-034, FR-035, FR-036, FR-037 |
| Acceptance checks | Attempt-specific evidence; unresolved vs failed; verified result only |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

#### DS-C58

| Component contract | Specification |
| --- | --- |
| Entry | exception panel |
| Family | Operations |
| Purpose and anatomy | Operational exception and resolution |
| States and responsive behavior | Persistent evidence, pending/conflict/escalation |
| Accessibility and domain constraints | Only approved actions; candidate grants denied |
| Semantic token roles | applicable semantic text/surface pair; text label; focus-ring for actions |
| Representative views | [UI-A-012](ui-ux-specification.md#ui-a-012), [UI-A-014](ui-ux-specification.md#ui-a-014), [UI-A-016](ui-ux-specification.md#ui-a-016), [UI-X-005](ui-ux-specification.md#ui-x-005) |
| Related requirements | FR-054, FR-039, FR-064 |
| Acceptance checks | Persistent evidence and permitted recovery; candidate grants denied |
| Implementation boundary | Use enabled SRS capabilities and approved current access only. Candidate aliases/props need implementation review; the record is not evidence of a rendered component. |

### 4.12 Shared compositions and operational data patterns

Reuse DS-C08–18 for filter controls and size guide inputs where relevant; DS-C19–24 for shell/footer/account
navigation; DS-C27 for money-display; DS-C35 for data-table; DS-C41/46 for error and empty states; DS-C47 for
confirm-dialog. A spinner is a short-operation feedback primitive; use a meaningful status and reduced motion.
Page-header and layouts compose existing typography, spacing and navigation rather than introducing additional tokens.
These supporting compositions reuse the defined 58-entry inventory.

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

Maintain separate order/payment/shipment/refund/settlement labels and columns as relevant. No blind bulk refund,
payment verification or unsafe state changes. Charts display recognized business measures per CR-008, date range,
metric definition and accessible tabular alternative; sales, collections and settlements must not be conflated.
Chart/KPI examples are illustrative, not actual performance. Reporting remains enhancement scope, while mandatory
operational queues and records remain available subject to grants.

Supporting compositions include page headers, storefront footer, account/admin layouts, filters, size guide, money
display, loading spinner, empty/error state and confirmation dialog. Reuse the relevant existing primitives and domain
compositions. Do not add a separate component implementation for each name or turn optional wishlist, low-stock
identification, promotions, reports or review modules into MVP requirements.

## 5. Interaction States and Feedback

### 5.1 Component-state behavior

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
obligations behind a transient toast. Preserve filters/drafts after recoverable errors; retry only when permitted by
the API/WFS contract.

### 5.2 Domain labels and persistent exceptions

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

| Independent domain | Presentation constraint |
| --- | --- |
| Order | Show the permitted order lifecycle; a delivery/payment event does not automatically imply every order state |
| Overall payment position | Summarize verified collections/refunds independently of individual attempts |
| Payment attempt | Identify its individual provider result; unknown needs reconciliation and safe retry rules |
| Reservation | Distinguish held, consumed and released allocation; an initiation timer does not prove release |
| Shipment | Differentiate booking, actual handover, delivery and exception/RTO evidence |
| Return/exchange | Show request, receipt, inspection and resolution; a preferred replacement is conditional until allocated |
| Refund | Separate obligation, approval, committed pending execution and verified completion |
| Settlement | Show verified receipt/allocation and reconciliation; delivery or collection does not establish settlement |

These are presentation constraints, not replacement physical enums. Complete missing visual mappings in DS-G18/19 with
Workflows and UI/UX Specification before exposing the affected states.

### 5.3 Feedback and consequential confirmation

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

Default, hover, pressed, focus-visible, selected, disabled, loading and error are the eight shared interaction states.
Apply them only where meaningful. Read-only/open/indeterminate/no-match states are context-specific extensions.
Loading is not disabled authority, pressed is not committed success and selected is not stock allocation.

A consequential confirmation presents target, action, relevant amount/quantity, effect, reason/evidence where needed
and explicit confirm/cancel. Keep important warnings visible after submission and refresh. The backend rechecks
permission, current state, refundable cap, safe retry and operation identity. FIN may approve and execute a refund;
independent approver requirements apply to privileged role assignment, not universally to financial actions.

## 6. Motion and Inclusive Interaction

### 6.1 Accessibility behavior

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

Staff MFA and authentication must allow password managers and paste; no mandatory cognitive puzzle. Preserve generic
denial and guest verification restrictions. Security and authorization specifications remain authoritative.

Target WCAG 2.2 AA for the storefront and keyboard-operable core customer/admin workflows as specified in SRS. Project
mobile controls prefer 44 × 44 CSS px.
[WCAG target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) specifies a 24 × 24
CSS px AA target minimum with explicit exceptions; the complete criterion still applies. Use persistent labels,
semantic names/roles/states, keyboard alternatives to dragging, visible/unobscured focus and appropriate status
announcements.

Do not make a whole operational table an interactive ARIA grid unless its interaction actually requires that pattern.
Use native elements where appropriate and the corresponding WAI-ARIA pattern when a custom widget is necessary. Chosen
component libraries do not prove accessible behavior. Allow password managers and paste; keep MFA challenge/recovery
within Security Design scope. Do not use a cognitive task as the only authentication path.

### 6.2 Motion and reduced motion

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

## 7. Color and Contrast Verification

### 7.1 Calculation method and limitations

The following opaque sRGB pairs were recalculated on 12 December 2026. Normalize channels to 0–1; linearize a channel
with c/12.92 when c ≤ 0.04045, otherwise ((c+0.055)/1.055)^2.4. Relative luminance uses 0.2126R + 0.7152G + 0.0722B;
contrast is (lighter+0.05)/(darker+0.05). Compare the unrounded ratio and display two decimal places.

[WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) specifies 4.5:1 for normal
text and the applicable 3:1 large-text criterion. Control/focus checks below use a 3:1 design threshold where
appropriate to the visible boundary/context; they are not a complete focus conformance test. These calculations do not
include opacity, compositing, imagery, shadows, browser rendering or actual focus geometry. A passing pair does not
establish WCAG conformance; a failing candidate use is a design restriction, not a finding of an implemented
vulnerability.

### 7.2 Selected pair checks

| Pair | Foreground | Background | Calculated ratio | Threshold used | Result | Use restriction / interpretation |
| --- | --- | --- | --- | --- | --- | --- |
| White on Burgundy | #FFFFFF | #782F3D | 9.24:1 | 4.5:1 | Pass | Primary normal text |
| Ink on Ivory | #262421 | #F8F6F2 | 14.34:1 | 4.5:1 | Pass | Primary normal text |
| Secondary on Ivory | #625C57 | #F8F6F2 | 6.10:1 | 4.5:1 | Pass | Supporting normal text |
| Success | #24633F | #E8F4EA | 6.33:1 | 4.5:1 | Pass | Status normal text |
| Warning | #8A520C | #FFF2D9 | 5.76:1 | 4.5:1 | Pass | Status normal text |
| Danger | #A52B35 | #FDEBED | 6.10:1 | 4.5:1 | Pass | Status normal text |
| Information | #295B86 | #EAF2FA | 6.33:1 | 4.5:1 | Pass | Status normal text |
| Neutral text/surface | #625C57 | #F0EDE8 | 5.64:1 | 4.5:1 | Pass | Status normal text |
| Bronze/Ivory | #A68A64 | #F8F6F2 | 3.02:1 | 4.5:1 | Fail | Decorative accent only; do not use as normal text |
| Subtle border/white | #DAD4CB | #FFFFFF | 1.47:1 | 3:1 | Fail | Decorative divider only; do not use as the sole essential boundary |
| Control border/white | #756D65 | #FFFFFF | 5.08:1 | 3:1 | Pass | Essential boundary candidate; verify adjacent states |
| Control border/ivory | #756D65 | #F8F6F2 | 4.71:1 | 3:1 | Pass | Essential boundary candidate; verify adjacent states |
| Burgundy focus/ivory | #782F3D | #F8F6F2 | 8.56:1 | 3:1 | Pass | Check actual indicator geometry and surrounding colors |
| White/hover | #FFFFFF | #662633 | 11.11:1 | 4.5:1 | Pass | Primary hover text |
| White/pressed | #FFFFFF | #521F29 | 13.23:1 | 4.5:1 | Pass | Primary pressed text |
| Burgundy focus/Burgundy fill | #782F3D | #782F3D | 1.00:1 | 3:1 | Fail | Same-color edge is invisible; contrasting offset or alternate treatment required |
| Secondary text/disabled surface | #625C57 | #E7E3DE | 5.16:1 | 4.5:1 | Pass | Candidate use; disabled foreground alias still unresolved |

### 7.3 Required rendered checks

Keep Stone decorative and Bronze out of normal text. A burgundy ring against burgundy fill needs a contrasting
adjacent surface/offset or another verified indicator. Inactive-control exemptions do not justify making a useful
explanation unreadable. Check real text, focus, hover, selected, invalid and disabled/loading combinations on every
used surface, including product imagery and overlays.

Review forced-colors/high-contrast behavior, zoom/reflow, sticky occlusion, font substitution and actual keyboard
focus. Pair calculations are the only completed color evidence recorded here. Component rendering, browser/assistive
technology checks, accessibility scans and workflow evaluations remain pending implementation.

## 8. Design-to-Code and Handoff

### 8.1 Component layering and repository integration

Use foundations → semantic tokens → UI primitives → domain components → feature compositions → pages. Primitives
receive explicit view data and callbacks. Features own typed API interaction and application state; no price,
permission or financial authority is duplicated in a primitive. Review shared token changes with affected components.

Repository inspection on 12 December 2026 identifies an App Router scaffold under `apps/web/app/`, starter theme
values in `apps/web/app/globals.css` and starter fonts in `apps/web/app/layout.tsx`. Those values do not implement
this selected palette/type system. Keep current framework boundaries; choose the smallest coherent token/style
placement with Engineering Standards. A token stylesheet and component library location are implementation decisions,
not an instruction to create an additional `src/` tree solely to match a diagram.

Once implemented, the reviewed machine-readable token source owns actual values and component source owns actual
variants. This document owns intent, selected values and usage constraints; Figma variables mirror the approved
values. Resolve a discrepancy through review before shipping it. Do not maintain competing full CSS copies, another
component framework or a mandatory documentation platform without a concrete need.

### 8.2 Design workspace and asset readiness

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

The listed Figma pages are an organization plan, not evidence of a created file. Record stable frame/component IDs and
release-relevant variants when available. Asset records identify author/provider, permitted use, license/source,
approval, derivatives and dimensions/weight as relevant. Do not use a moodboard image or proposed wordmark as a
licensed product asset. Verify the selected font licenses, available weights, Bengali glyphs and loading strategy; no
font files, icons, final logo or product photography are supplied by this specification.

### 8.3 Component and slice handoff

Follow the [slice handoff checklist](ui-ux-specification.md#82-progressive-design-and-handoff). A component handoff
identifies its DS-C ID, actual variant/state frames, semantic token roles, responsive adaptation, keyboard/focus,
validation/announcement behavior, content bounds, asset rights and acceptance references. A workflow handoff also
identifies UI view, requirement, permission/state guards and failure/recovery.

Use component code and the relevant test harness for executable verification. Storybook, a new visual testing service
or a separate documentation site is not mandatory. Define an appropriate reusable demonstration/test surface with the
existing engineering tools. Review material visual/accessibility changes with the affected slice; exact props and
candidate treatments require a recorded decision before client code depends on them.

## 9. Assurance and Governance

### 9.1 Verification matrix and evidence status

| Check | Evidence to collect | Related obligation |
| --- | --- | --- |
| Token static audit | Automated pair contrast report; alias check; no arbitrary hex in components | NFR-024 |
| Keyboard and focus | Manual Tab/Shift+Tab, Escape, arrows where relevant, restore focus, sticky content not obscuring focus | NFR-025; UX-TC-014 |
| Component accessibility | axe-core checks plus manual screen-reader names/roles/states, errors, announcements and dialog boundaries | ENG/Test Plan |
| Responsive | Nine specified widths, long labels, narrow product grid fallback, tables contained, zoom/reflow | NFR-023 |
| Locale | Bengali/Latin mixed strings, BDT ৳, tabular numerals, Asia/Dhaka time, no font clipping | NFR-029–032 |
| Browser compatibility | Latest two stable major versions of supported Chrome, Firefox, Edge, Safari at release; exact environment recorded | NFR-033 |
| Performance | Image sizing, loading and font strategy; key mobile LCP target ≤ 2.5 s in defined conditions | NFR-001 |
| Workflow states | Guest cart merge, payment unknown vs failed, packed cancellation guard, return/refund, permission denial | CR-001–008, UXD, WFS, AUT |
| Usability | Link UX-TC-001–014 and UXD targets; collect small formative study data only after implementation | [Test Plan](../07-quality/test-plan.md) |
| Visual checks | Review real components against approved frames across hover, pressed, focus, disabled and forced-color states | UI/UX Specification; rendered evidence pending |

| ID | Applicable SRS requirement | Evidence status |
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

The 25 UXD decisions, 14 UX-TC tasks and 56 logical views are defined in UI/UX Specification. The component-to-view
links here are representative; Traceability Matrix owns full requirement relationships.
[Test Plan](../07-quality/test-plan.md) defines verification intent; Test Specifications will define concrete
executable coverage during implementation. Record actual commit/artifact, environment, viewport/browser/assistive
technology, expected and observed behavior, defect and remediation for each check.

### 9.2 Open design and verification decisions

DS-G01–034 track design refinements, established restrictions and implementation/verification gates. Project Owner
owns resolution with the relevant designer/developer before the affected component or slice. Findings are not counts
of observed UI defects. Selected color values remain fixed unless explicitly changed; candidate alias APIs, focus and
disabled treatments, font metrics, elevation/layering, container math and remaining status mappings need review.
Established restrictions such as decorative-only Stone/Bronze remain operative while rendered evidence is pending.

| ID | Impact | Gap | Proposed treatment | Resolution gate |
| --- | --- | --- | --- | --- |
| DS-G01 | High | Complete CSS/Figma alias coverage remains to be defined for selected disabled, bronze and neutral roles. | Preserve palette; propose alias names without inventing values. | Token implementation |
| DS-G02 | Medium | Final primitive alias naming is not frozen; a full numeric color ramp is unnecessary. | Use minimal actual color primitives, avoid speculative 50–950 ramps. | Token implementation |
| DS-G03 | High | Stone border 1.47:1 on white. | Decorative only; essential boundary uses border-control and actual contrast checks. | UI QA |
| DS-G04 | Medium | Bronze 3.02:1 on ivory, not 4.5:1. | Decorative accent only, do not use as normal text. | Design review |
| DS-G05 | High | Burgundy ring on burgundy is 1:1. | Candidate contrasting offset or alternate ring; test focused controls on every surface. | UI primitives |
| DS-G06 | High | Seven samples pass but overlay/image and state contrast unspecified. | Test real pairs, image text and focus; no WCAG claim. | UI QA |
| DS-G07 | Medium | Disabled foreground absent. | Specify explanatory text and candidate pair, test; no invented baseline. | UI primitives |
| DS-G08 | Medium | Exact Tailwind/shadcn token adapter depends on installed version. | Resolve after SPIKE-001; one semantic palette. | Kickoff |
| DS-G09 | Medium | Font stacks, line heights and tracking not defined. | Propose minimal role-specific values; test English/Bengali/zoom. | Typography |
| DS-G10 | Medium | Font licensing, weights and loading strategy not verified. | Verify licenses and assets; subset without missing Bengali glyphs. | Asset review |
| DS-G11 | Medium | Elevation values/overlay opacity/z-index absent. | Minimal candidate tiers, test overlap and contrast. | Overlays |
| DS-G12 | Medium | Grid gap, max-width/gutter interpretation and fluid interpolation open. | Resolve actual CSS container geometry; retain breakpoints. | Layout |
| DS-G13 | Medium | 320px two-column exception needs real content validation. | Allow one column if readability fails; test nine widths. | Responsive QA |
| DS-G14 | High | Sticky headers/summary may obscure focus or errors. | Test zoom, keyboard and viewport; no page-level overflow. | Responsive QA |
| DS-G15 | Medium | Component families mix primitives, variants and domain composites. | 58 named entries, not 58 independent implementations; map shared primitives. | Design system |
| DS-G16 | Medium | Supporting spinner, footer and error-state need explicit composition ownership. | Map supporting compositions onto shared primitives and preserve the inventory meaning. | Design system |
| DS-G17 | High | Eight interaction states named, exact visual specs incomplete. | Draft applicable states and candidate token mappings; preserve semantic differences. | UI primitives |
| DS-G18 | High | Selected status treatments incomplete across eight independent domains. | Map missing states with domain key and candidate treatment; no new state enum. | Domain components |
| DS-G19 | High | Pending/unknown online payment vs failure and COD pending can be confused. | Persistent contextual status; no false success, failure or stock expiry. | Payment UI |
| DS-G20 | High | Destructive and financial confirmations lack final copy/anatomy. | Specify consequences, amount, permissions and retry state; no new approval authority. | Finance/after-sales |
| DS-G21 | High | Visible components could imply candidate permission granted. | Keep denied candidate actions non-operative; server enforces all guards. | Each admin slice |
| DS-G22 | High | Upload and private return evidence contracts incomplete. | Separate catalog public media vs private evidence; exact limits/presign decisions open. | Media spike |
| DS-G23 | Medium | Inventory and component examples may imply optional modules are mandatory. | Defer wishlist/reviews, low-stock identification, coupons and reports per SRS; core policies remain M. | Release scope |
| DS-G24 | High | Table and chart examples not verified reporting evidence. | Keep separate domain columns, no fabricated metrics; safe bounded filters and tabular alternative. | Reporting slice |
| DS-G25 | High | Native accessible behavior requires more than chosen library. | Manual keyboard/AT and axe verification; library not proof. | UI QA |
| DS-G26 | Medium | Motion durations specified, easing and reduced-motion behavior incomplete. | Candidate easing; avoid essential information tied to animation. | UI primitives |
| DS-G27 | High | Mixed Bengali, financial symbols and long labels not rendered/tested. | Script and locale fixtures; exact money and business time unchanged. | Locale QA |
| DS-G28 | Medium | Moodboard/wordmark not production assets. | Use original/licensed imagery; approve wordmark and icon set later. | Asset review |
| DS-G29 | Medium | Native Figma and high-fidelity designs absent. | Progressive design, link frame IDs; no claim of completed designs. | Progressive design / planned BL-010 |
| DS-G30 | Medium | Selected component organization is not implemented by the current App Router scaffold. | Align actual repo after foundation; no duplicated component frameworks. | Component foundation / planned BL-009 |
| DS-G31 | High | Image-heavy storefront and font loading can hurt LCP. | Use responsive optimized assets and measure defined mobile conditions. | Performance QA |
| DS-G32 | Medium | Selected design traceability not exhaustive component-level verification. | Map actual use of components to views/requirements and RTM, avoid duplicate 56-view table. | [Traceability Matrix](../02-requirements/traceability-matrix.md) / Test Plan |
| DS-G33 | Medium | Usability targets not evidence, no participant validation. | Retain planned UX tests; report sample and limitations. | [Test Plan](../07-quality/test-plan.md) |
| DS-G34 | Medium | Documentation vs code/Figma authority could drift. | One token authority at implementation, docs record intent and links; no mirrored static specs. | Handoff |

### BL-009 implementation decisions

The light-theme implementation uses the semantic CSS values in
[`apps/web/app/globals.css`](../../apps/web/app/globals.css). The Tailwind adapter exposes the same roles, including
separate decorative borders and essential input boundaries. The [Figma library](https://www.figma.com/design/N5RIRKRBBmG4wG2YsVaQGH?node-id=1-77)
mirrors the selected color and type foundations. The supporting sample is development-only.

| Decision | Applied to the implemented scope |
| --- | --- |
| DS-G01/02/08 | Keep `surface-disabled` and `accent-bronze` as semantic roles. Map Tailwind primary, background, foreground, ring and input aliases to those CSS roles. Stone remains decorative. |
| DS-G05/07 | Use a 2 CSS px burgundy outline with a 2 CSS px light separation. Use secondary ink on the disabled surface and keep disabled controls inoperable. |
| DS-G09/10/27 | Serve lockfile-pinned Inter Variable, Source Serif 4 Variable and Noto Sans Bengali Variable locally through Fontsource. Their packages include OFL licenses and Unicode ranges. Editorial display uses 1.15 line height, body 1.5 and Bengali marked content 1.65. |
| DS-G11/12 | Use one modal overlay and elevation tier. The 90 rem content maximum excludes page gutters. At wide widths, gutters scale from 40 to 64 CSS px at the default font size. |
| DS-G15/16/17 | The local web library covers shared buttons, field inputs and selection, status and feedback, confirmation and drawer. Feature compositions retain their own state, permission and domain decisions. |
| DS-G25/26 | Confirm and drawer use Radix focus management. Keyboard interaction, field errors, nine viewport widths and selected axe checks run through Playwright. Motion follows the reduced-motion media query. |

Run `pnpm --filter web dev` and open `/design-system` to inspect the sample. Run
`pnpm --filter web exec playwright install --only-shell chromium` and `pnpm --filter web test:ui`
to reproduce the browser checks. These results cover the shared component sample. Individual workflow and release
conformance tests apply to the implementation of each feature.

### 9.3 Change control and ownership

Record a material design change with affected tokens/components, UI view IDs, requirement or policy impact,
visual/accessibility implications, evidence and owner decision. A token/visual change cannot activate a pending grant,
change an order/refund rule or move an optional feature into MVP. Such changes require the governing specification's
approval. Keep IDs stable and revise dependent implementation/frame references together.

Use progressive foundations and slice work; defer complex or enhancement-only components until needed.
[Development Plan](../06-planning/development-plan.md) and [Product Backlog](../06-planning/product-backlog.md) own
sequencing, [Risk and Decision Register](../06-planning/risk-and-decisions.md) owns live follow-up, and test/release
records own executed evidence. This initial approved reference contains no production component completion, native
asset delivery or verified accessibility-conformance claim.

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
| [UI/UX Specification](ui-ux-specification.md) | 56 logical views, journeys and usability scenarios |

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
