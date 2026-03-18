# Admin Extended API — Implementation Plan

**Goal:** Implement all ADMIN_EXTENDED_API.md endpoints in the frontend: add API client modules and wire every related dashboard page (remove static/mock data, wire CTAs).

---

## Priority Phases

| Phase | Scope | Pages / API modules |
|-------|--------|---------------------|
| **P0** | Plans + Coupons, Dropdowns, Templates | plans/page, dropdown-management, templates/page |
| **P1** | Reviews, Feedback, Wallet, Service Requests | reviews, feedback, revenue-wallet/wallet, crm-module/service-requests |
| **P2** | Forms, Forum, Collaborations, Contributions, Events | dynamic-forms, events-community/forum, events-community/collaborations, contributions, events |
| **P3** | Mailing lists, Auto-mailer, Contacts, Integrations | marketing-communication/mailing-list, auto-mailer, crm-module/contact-management, system-settings/integrations |
| **P4** | Files, Updates, Resources, Retail | files-resources, updates, resources, retail |
| **P5** | Algorithm, Panchang, Client versions | algorithm, panchang-crm, updates (client versions) |

---

## Micro-todos (execution order)

1. **API: coupons** — `GET/POST/PATCH /api/admin/coupons`
2. **API: dropdowns** — `GET/POST /api/admin/dropdowns`, `GET/POST /api/admin/dropdowns/:id/items`, `PATCH .../items/:itemId`
3. **API: templates** — `GET/GET/:id/POST/PUT /api/admin/templates`
4. **API: plans status** — `PATCH /api/admin/plans/:id/status` (add to plans.ts)
5. **Wire: Plans page** — Use plan status PATCH for deactivate; coupons list/create/patch + UI
6. **Wire: Dropdown management** — List categories, list items, add item, edit item
7. **Wire: Templates** — List by type, create, edit
8. **API: reviews, feedback, wallet, service-requests**
9. **Wire: Reviews page** — List reviews, patch (flag/hide/reply)
10. **Wire: Feedback page** — List feedback, patch status
11. **Wire: Digital wallet page** — Balance + transactions
12. **Wire: Service requests page** — List service-requests
13. **API: forms, forum, collaborations, contributions, events**
14. **Wire: Dynamic forms, Forum, Collaborations, Contributions, Events pages**
15. **API: mailing-lists, auto-mailer, contacts, integrations**
16. **Wire: Mailing list, Auto-mailer, Contact management, Integrations pages**
17. **API: files, updates, resources, retail, algorithm, panchang, clients**
18. **Wire: Files, Updates, Resources, Retail, Algorithm, Panchang pages**

---

## API base

All endpoints are under `GET/POST/PUT/PATCH/DELETE` with base `/api/admin` and header `Authorization: Bearer <token>`. Pagination: `data.items` + `data.pagination`.

---

*Last updated: implementation run.*
