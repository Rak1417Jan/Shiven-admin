# Platform Admin Console — PRD (Draft)

## 1) Context and goal

This repository (`astro-platform-admin`) is a **Next.js (App Router)** admin console UI for a multi-vertical marketplace platform (Astrology, Vastu, Poojari, Handyman).

### Primary goal
- Deliver a production-ready admin console that supports **subscriber management**, **customer management**, **content governance**, **payments/payouts**, and **CRM/service operations** with consistent **search + filters** across all sections.

### Source of truth (UI blueprint)
- The “Admin Panel - Complete UI Blueprint & Flow Document” provided by the stakeholder is the **authoritative UX + IA spec** for:
  - header layout (logo, platform selector, bell, admin dropdown)
  - footer layout
  - sidebar menu structure (labels/order)
  - secondary horizontal “header categories” quick links
  - page-level layouts (tables, tabs, summary cards, actions)

### Out of scope (for this PRD)
- End-user mobile/web apps (customer/provider experiences), except as integration surfaces for admin actions (e.g., posting notifications).
- **Backend integration**: will be implemented later; this PRD focuses on **UI behavior, flows, and integration points** using mock data.
- **Channel delivery integrations** (Push/Email/SMS/WhatsApp): will be implemented later; this PRD defines the admin UI and the data needed to hand off to those systems.

## 2) Current state (codebase findings)

### Architecture
- **Next.js 16 App Router** pages under `src/app/(dashboard)/**/page.tsx`.
- UI is mostly **client-side** with **mock data** in `src/data/mock/**`.
- A shared table pattern exists: `src/components/shared/DataTable.tsx` provides:
  - Text search filter (single column)
  - Column visibility toggles
  - Sort/pagination (TanStack Table)
- Navigation is hard-coded in:
  - `src/components/shared/AdminSidebar.tsx` (sidebar menu)
  - `src/components/shared/AdminTopbar.tsx` (`TITLES` route-to-title mapping, global search input)

### Important gaps / risks
- **No real backend integration** detected (no `src/app/api/**`, no axios/react-query usage in dashboard pages).
- **Auth is localStorage-based** (`astro-admin-auth`) and client-redirects in `AuthGuard`; acceptable for UI prototyping but not production.
- Many dashboard pages render static `<table>` markup without reusable search/filter patterns.
- Route naming inconsistencies exist (e.g. revenue vs revenue-wallet) and some labels are confusing (e.g. “Revert to Queries & Requests”).
- Menu matching must follow the **Blueprint sidebar** (and later the spreadsheet if provided as an explicit change request).

## 3) Personas and roles

### Personas
- **Admin (single role)**: full access across platforms and all modules.

### Entities (domain)
- **Subscriber**: service provider account (astrologer/vastu/poojari/handyman); has subscription plan, payout, content contributions.
- **Customer**: end user who books services; has wallet balance and transactions.
- **Platform**: vertical (Astrology/Vastu/Poojari/Handyman) — already exposed in topbar platform selector UI.

## 4) Global UX requirement: Search + Filters everywhere

### Problem
Today, only some sections use `DataTable` search. Others are static tables without filter controls, causing poor navigation and low operational efficiency.

### Requirement (global)
- Every “list” screen must include a **standard List Toolbar**:
  - **Search** (text)
  - **Filters** (platform, date range, status, and section-specific filters)
  - **Sort** (where relevant)
  - **Export/Download** (where required)
- Filters must be **shareable** (URL query params) and **persisted** per user (optional).

### Proposed UI pattern
- Introduce a shared component (new):
  - `ListToolbar` (search input + filter chips + “Clear” + optional actions like Export)
- Extend `DataTable` to support:
  - Multi-column search OR a “global filter”
  - External filter state (controlled) so non-table pages can still share the toolbar pattern

## 5) Navigation / Menus matching spreadsheet

### Requirement
- Sidebar menus and page titles must match the **Blueprint**, including naming, grouping, and ordering.
- A horizontal **Header Categories** (secondary navigation) must exist as quick links to frequently used modules (Blueprint “Header Categories” section).

### Implementation approach
- Convert Blueprint navigation into a versioned config file (new):
  - `src/config/navigation.ts` (or `.json`) containing:
    - sidebar items (label, href, icon, order)
    - header categories quick links (label, href, order)
    - route titles + breadcrumb definitions
- Replace:
  - hard-coded `items` in `AdminSidebar`
  - hard-coded `TITLES` map in `AdminTopbar`
with a single “source of truth” navigation registry.

### Acceptance criteria
- Menu labels, order, and groups match Blueprint exactly.
- Every route has a title and breadcrumb generated from the registry.
- Header Categories bar matches Blueprint and links to the correct routes.

## 6) Feature requirements (your requested items)

### 6.1 Notifications — create + post notifications to customers

#### Current screen
- `src/app/(dashboard)/notifications/page.tsx` is a UI form + static history table; no persistence.

#### Requirements
- Admin can:
  - Create notification drafts
  - Send immediately or schedule for later
  - Target audiences:
    - all users/customers/subscribers
    - by platform
    - by filters (location/service/activity)
    - specific users (CSV upload or multi-select)
  - Choose channels:
    - in-app, push, email, SMS, WhatsApp (UI only for now; delivery integration later)
- Track delivery:
  - status (draft/scheduled/sent/failed)
  - channel-level metrics (delivered/open/click)

#### Data model (suggested)
- `Notification { id, title, message, audienceSpec, channels[], scheduleAt, status, createdBy, createdAt, sentAt }`
- `NotificationDelivery { notificationId, channel, delivered, opened, clicked, error, timestamps }`

#### Acceptance criteria
- Admin can create, save draft, and schedule notifications; they appear in history with correct status.
- “Send now” updates status to Sent in UI (mock), with integration fields captured for future delivery systems.

---

### 6.2 Resources & Learning

#### Requirement (Resources & Learning)
- Admin can **view and delete** content.
- Admin can see **review / star rating / feedback** from customers and add **admin comments**.

#### Current screens
- `src/app/(dashboard)/resources/page.tsx` (static tables)
- `src/app/(dashboard)/content-learning/**` (multiple sections, mostly static)
- `src/app/(dashboard)/reviews/page.tsx` and `src/app/(dashboard)/feedback/page.tsx` exist (needs mapping)

#### Requirements
- Convert each content list into searchable/filterable lists:
  - filters: platform, content type, status (draft/pending/approved/rejected/published), author/subscriber, date range
- Deletion:
  - for now: UI supports delete + confirmation; backend-driven delete/audit to be added later
- Review moderation:
  - show rating distribution, feedback text, and link to the content item/provider
  - admin can post an official comment/reply

#### Acceptance criteria
- Any resource/learning item can be found via search+filter and deleted (with confirmation).
- Admin comment appears against the review/feedback item.

---

### 6.3 Subscriber Plans — coupon/discount + manage plan features + content

#### Current screen
- `src/app/(dashboard)/plans/page.tsx` uses mock plans and a drawer form.

#### Requirements
- Plan management:
  - fields: name, billing cycle, price, status, limits, feature flags (checkbox list), included content entitlements
- Coupon system:
  - coupon codes with % or flat discount, validity window, usage limits, applicable plans/platforms
  - reporting: redemptions, revenue impact

#### Acceptance criteria
- Admin can create/update a plan with a feature checklist.
- Admin can create a coupon and apply it to a plan purchase flow (integration point).

---

### 6.4 Customers — view + download all customer details (subscriber’s customers)

#### Current screen
- `src/app/(dashboard)/users/customers/page.tsx` shows customers list (mock) with no export.

#### Requirements
- Admin can:
  - filter customers by subscriber (service provider), platform, status, date range
  - download customer list and/or details:
    - CSV export (minimum)
    - optionally PDF
- “Subscriber’s customers” view:
  - from a subscriber profile, show that subscriber’s customer list (linked drilldown)

#### Acceptance criteria
- Export produces CSV with selected columns and respects current filters.

---

### 6.5 Payouts — show derivation + paid vs balance + payment details

#### Current screen
- `src/app/(dashboard)/revenue-wallet/payouts/page.tsx` is static.

#### Requirements
- For each subscriber payout:
  - show **how amount is derived**:
    - gross revenue (by service/orders)
    - platform commission/fees/taxes
    - refunds/chargebacks
    - adjustments
    - net payable
  - show lifecycle:
    - payable, paid to date, balance, next payout date
  - payment details:
    - method, txn reference, bank details (masked), status, timestamps

#### Acceptance criteria
- Admin can open a payout record and see full derivation breakdown with line items.

---

### 6.6 Digital Wallet — overall + individual wallet details and transactions

#### Current screen
- `src/app/(dashboard)/revenue-wallet/wallet/page.tsx` exists (needs alignment) and customers show wallet balance.

#### Requirements
- Overall wallet analytics:
  - total balances, inflows/outflows, liabilities
- Individual wallet:
  - transactions ledger with filters (type, date, status)
  - adjustments (credit/debit) with audit trail

#### Acceptance criteria
- Admin can search a customer and view their wallet ledger with filters and export.

---

### 6.7 Contributions — to Resources & Learning (overall + individual + transactions)

#### Requirement
- Subscriber contributions for resources/learning need an admin view:
  - overall contribution summary
  - per-subscriber contribution ledger
  - approvals/rejections and comments

#### Current screen
- `src/app/(dashboard)/contributions/page.tsx` exists (needs mapping to “Resources/Learning contributions”).

#### Acceptance criteria
- Admin can filter contributions by subscriber/platform/status and approve/reject with comments.

---

### 6.8 Astrologers — approve new/renew subscription; merge subscriber and approvals

#### Current screens
- `src/app/(dashboard)/users/providers/astrologers/page.tsx`
- `src/app/(dashboard)/users/providers/approvals/page.tsx`

#### Requirements
- A unified flow:
  - “Subscribers” includes status: pending approval / active / renewal pending / suspended
  - approval queue supports:
    - new subscription approvals
    - renewal approvals
    - reason codes + notes

#### Acceptance criteria
- “Approvals” is merged into subscriber/provider management and no longer a separate menu (unless spreadsheet requires it).

---

### 6.9 CRM / Contact Management / Enquiry Management — same as Subscriber

#### Current screens
- `src/app/(dashboard)/crm-module/contact-management/page.tsx`
- `src/app/(dashboard)/enquiries/page.tsx`
- `src/app/(dashboard)/crm-module/customer-enquiries/page.tsx`

#### Requirements
- Standardize these modules to use the same list patterns:
  - search, filters, pagination, export
  - consistent status models and assignment workflow (optional)

---

### 6.10 Queries & Requests → rename to Service Request; allow admin to update status

#### Current screens
- `src/app/(dashboard)/queries-requests/page.tsx` (static)
- `src/app/(dashboard)/crm-module/service-requests/page.tsx` (already “Service Requests” with DataTable)

#### Requirements
- Deprecate the old `queries-requests` page OR map it to the CRM `service-requests` module.
- Service request status transitions:
  - Open → In Progress → Waiting on Customer → Resolved → Closed
  - Escalated (orthogonal flag)

#### Acceptance criteria
- Admin can change status from the list (or detail) and the list updates.

---

### 6.11 Bookings — rename to “Customer Availed Services”

#### Current state
- Title already uses “Customer Availed Services” in `AdminTopbar` mapping.
- Sidebar currently includes “Bookings” elsewhere; needs spreadsheet alignment.

#### Requirements
- Rename consistently in:
  - menus, breadcrumbs, page titles, exports.
- Add filters: platform, subscriber, customer, date, service category, status.

---

### 6.12 Revenue — more descriptive, detailed, and filterable

#### Current screens
- `src/app/(dashboard)/revenue/page.tsx` proxies to `revenue/overview/page.tsx`.

#### Requirements
- Revenue breakdown:
  - by category
  - by service provider (subscriber)
  - by subscription revenue
  - by retail sales
- Filters:
  - date range, platform, category, provider, payment method
- Export and charts.

#### Acceptance criteria
- Revenue page shows at least 4 breakdown widgets + a transaction table that filters consistently.

---

### 6.13 Blogs / Articles, Events & Activities, Libraries — subscriber contributions + admin approval workflow

#### Current screens
- `src/app/(dashboard)/blogs/page.tsx`, `src/app/(dashboard)/events/page.tsx`, `src/app/(dashboard)/libraries/page.tsx`, plus `resources/page.tsx`

#### Requirements
- Submission + moderation workflow:
  - Subscribers submit content
  - Admin can:
    - approve (publish)
    - request changes (suggest corrections; send back with comments)
    - reject (with reason)
- Track versions and audit trail.

#### Acceptance criteria
- Each item has a moderation status and admin actions.

---

### 6.14 Contact Developer, Content — delete it

#### Current screens
- `src/app/(dashboard)/contact-developer/page.tsx`
- `src/app/(dashboard)/content/page.tsx`

#### Requirement
- Remove from sidebar and routes (or hide behind feature flag).
- Note: Blueprint includes “Contact Developer”; current requirement is to **remove it**. Implement as hidden module with route redirect once product confirms.

#### Acceptance criteria
- Menu does not show these items, and direct route access is blocked/redirected (optional).

## 7) Code quality and UI issues (initial list)

### Code quality
- Hard-coded navigation and titles in multiple places → causes drift.
- LocalStorage auth is not secure and cannot support roles/permissions.
- Heavy use of static markup tables instead of shared list components.
- Mock data pervasive; no typed API contracts; increases delivery risk when backend arrives.

### UI/UX
- Inconsistent page headers (some use `PageHeader`, others manual headings).
- Search exists in topbar but is not wired to sections; can confuse users.
- Many pages lack filters, export, and detail drilldowns for operational tasks.

## 8) Non-functional requirements

- **Security (later)**: replace localStorage auth with server-validated sessions (no RBAC needed since there is a single admin role).
- **Auditability (later)**: key actions must be logged (delete, approve/reject, payout processing, wallet adjustments).
- **Performance (later)**: list pages must paginate server-side when real data is connected.
- **Accessibility**: keyboard navigation for tables, modals, and menus.

## 9) Delivery plan (phased)

### Phase 0 — Alignment artifacts
- Import spreadsheet → navigation registry
- Define status models (service requests, content moderation, payouts)

### Phase 1 — Foundation
- Build navigation registry + breadcrumb/title generation
- Build `ListToolbar` + extend `DataTable` for shared search/filter
- Replace static tables in priority modules

### Phase 2 — Business modules
- Notifications (create/schedule/history)
- Plans + coupons
- Customers export + subscriber-customer drilldown
- Payout derivation + wallet ledgers

### Phase 3 — Content governance
- Contributions + approvals for blogs/events/resources/libraries
- Reviews/feedback + admin comments

---

## 10) Open questions / dependencies

- Confirm whether the Blueprint “Header Categories” bar must be always visible or only on some pages.
- Backend ownership (later):
  - Will admin console call an existing API service, or will Next.js host `app/api` routes?
- Channel integrations (later) for notifications (push/email/SMS/WhatsApp).

