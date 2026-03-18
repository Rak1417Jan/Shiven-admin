# Missing Backend APIs — Phase 2 (Admin Frontend)

This file lists backend API endpoints required for the following admin sections. **Location** = page or sidebar section; **Need** = what the UI must do; **Suggested endpoint** = proposed route.

---

## 1. Staff & Task Management

- **Location**: `StaffManagementPage` — Staff list, Add New Staff, Edit/Deactivate
- **Need**: List admin staff, add new staff (email, name, role, platform access), edit staff, deactivate.
- **Suggested endpoints**:
  - `GET /api/admin/staff` — list staff (pagination, role filter). Response: `{ staff: [{ id, name, email, role, status, lastLogin, platforms[] }], pagination }`
  - `POST /api/admin/staff` — create staff (email, name, role, platforms[], temporaryPassword?)
  - `GET /api/admin/staff/{staffId}` — staff detail
  - `PATCH /api/admin/staff/{staffId}` — update role, platforms, status (active/deactivated)
  - `GET /api/admin/staff/{staffId}/tasks` — tasks assigned (for Tasks Assigned column)

---

## 2. Subscriber Profile Management

- **Location**: `SubscriberProfilesPage` — Subscribers table + Subscriber Detail panel
- **Need**: List subscribers with filters (platform, status, verification, plan); on row click show full detail (profile, services, performance, subscription, reviews, activity). Detail currently shows sample data only.
- **Suggested endpoints**:
  - `GET /api/admin/subscribers` — already exists; use for list with filters
  - `GET /api/admin/subscribers/{subscriberId}` — full subscriber detail (profile, business, verification, services, stats, subscription, documents). **Already in missing-apis.md; backend to implement.**

---

## 3. Manage Subscriber Plans (Plans + Coupons)

- **Location**: `PlansPage` — Plans table (Add Plan, Edit, Deactivate), Coupons table (Add Coupon, Edit, Deactivate)
- **Need**: CRUD plans; CRUD coupons (code, discount type/value, valid from/to, usage limit, applicable plans).
- **Suggested endpoints** (plans — may already exist):
  - `GET /api/admin/plans` — list plans
  - `POST /api/admin/plans` — create plan
  - `PUT /api/admin/plans/{planId}` — update plan
  - `PATCH /api/admin/plans/{planId}/status` — activate/deactivate
- **Suggested endpoints** (coupons):
  - `GET /api/admin/coupons` — list coupons (filters: status, planId)
  - `POST /api/admin/coupons` — create coupon (code, discountType, discountValue, validFrom, validTo, usageLimit, planIds[])
  - `PATCH /api/admin/coupons/{couponId}` — update or deactivate coupon

---

## 4. Dropdown Management

- **Location**: `DropdownManagementPage` — Dropdown categories table (Edit Items, Add New)
- **Need**: List dropdown categories (name, platform, item count); edit items in a category; add new option to a category.
- **Suggested endpoints**:
  - `GET /api/admin/dropdowns` — list categories (e.g. service_categories, specializations, pooja_types). Response: `{ categories: [{ id, name, platform, itemCount, updatedAt }] }`
  - `GET /api/admin/dropdowns/{categoryId}/items` — list options for a category
  - `POST /api/admin/dropdowns/{categoryId}/items` — add option (label, value, order?)
  - `PATCH /api/admin/dropdowns/items/{itemId}` — update or delete option

---

## 5. Templates Management

- **Location**: `TemplatesManagementPage` — Message / Email / WhatsApp / Invoice / Report templates
- **Need**: List templates by type; create, edit, duplicate, deactivate templates.
- **Suggested endpoints**:
  - `GET /api/admin/templates?type=message|email|whatsapp|invoice|report` — list templates
  - `GET /api/admin/templates/{templateId}` — template detail (body, variables)
  - `POST /api/admin/templates` — create template (type, name, purpose, platform, body, variables[])
  - `PUT /api/admin/templates/{templateId}` — update template
  - `PATCH /api/admin/templates/{templateId}/status` — activate/deactivate

---

## 6. 3rd Party Apps Integration

- **Location**: `system-settings/integrations` (payment gateway, email, calendar, API integrations)
- **Need**: List connected integrations; configure OAuth/keys; enable/disable.
- **Suggested endpoints**:
  - `GET /api/admin/integrations` — list integration types and their status (connected, config keys set)
  - `GET /api/admin/integrations/{type}` — get config (masked keys)
  - `PUT /api/admin/integrations/{type}` — update config (keys, webhook URLs)
  - `POST /api/admin/integrations/{type}/test` — test connection

---

## 7. Manage Subscriber Payments / Payouts

- **Location**: `revenue-wallet/payouts`, revenue-wallet/wallet
- **Need**: List payout requests; approve/reject; list wallet transactions.
- **Suggested endpoints**: (may partially exist)
  - `GET /api/admin/payouts` — list payout requests with filters
  - `POST /api/admin/payouts/{payoutId}/approve` — approve payout
  - `POST /api/admin/payouts/{payoutId}/reject` — reject with reason
  - `GET /api/admin/wallet/transactions` — platform wallet transactions (for Digital Wallet page)

---

## 8. Reports & Graphs

- **Location**: `reports` page
- **Need**: Revenue, users, bookings reports; export PDF/Excel; custom date range.
- **Suggested endpoints**: (Phase 11 has /api/reports/revenue, users, bookings)
  - Ensure `GET /api/reports/revenue`, `GET /api/reports/users`, `GET /api/reports/bookings` support export format (e.g. `?format=pdf`) or add `GET /api/admin/reports/export?report=revenue&from=&to=&format=pdf`

---

## 9. Star Rating, Review, Feedback

- **Location**: `reviews` page
- **Need**: List reviews (rating, customer, subscriber, booking, comment); flag/hide; reply.
- **Suggested endpoints**:
  - `GET /api/admin/reviews` — list with filters (platform, rating, subscriberId)
  - `PATCH /api/admin/reviews/{reviewId}` — flag, hide, or set reply
  - `GET /api/admin/feedback` — list feedback entries (from Feedback page)

---

## 10. Revert to Queries & Requests / Service Requests

- **Location**: `crm-module/service-requests`
- **Need**: List service requests/queries; update status; assign.
- **Suggested endpoints**:
  - `GET /api/admin/service-requests` — list (or reuse enquiries with type=service_request)
  - `PATCH /api/admin/service-requests/{id}` — status, assignee

---

## 11. Dynamic Forms

- **Location**: `dynamic-forms` page
- **Need**: List form definitions; create/edit form (fields, validation); view submissions.
- **Suggested endpoints**:
  - `GET /api/admin/forms` — list form definitions
  - `POST /api/admin/forms` — create form
  - `PUT /api/admin/forms/{formId}` — update form
  - `GET /api/admin/forms/{formId}/submissions` — list submissions

---

## 12. Delegate Forum / Debate Forum

- **Location**: `events-community/forum`
- **Need**: List topics/threads; moderate (pin, lock, delete); view replies.
- **Suggested endpoints**:
  - `GET /api/admin/forum/topics` — list topics
  - `PATCH /api/admin/forum/topics/{topicId}` — pin, lock, delete
  - `GET /api/admin/forum/topics/{topicId}/replies` — list replies

---

## 13. Collaborations

- **Location**: `events-community/collaborations`
- **Need**: List collaborations; approve/reject; view details.
- **Suggested endpoints**:
  - `GET /api/admin/collaborations` — list
  - `PATCH /api/admin/collaborations/{id}` — status (approve/reject)

---

## 14. Contributions

- **Location**: `contributions` page
- **Need**: List user contributions (content, donations, etc.); approve/reject; pay out.
- **Suggested endpoints**:
  - `GET /api/admin/contributions` — list with filters
  - `PATCH /api/admin/contributions/{id}` — status, payout reference

---

## 15. Learning (Content Learning)

- **Location**: `content-learning` and sub-routes (courses, videos, etc.)
- **Need**: List learning content; create/edit/delete; manage categories.
- **Suggested endpoints**:
  - `GET /api/admin/content-learning/courses` — list courses
  - `POST /api/admin/content-learning/courses` — create course
  - `PUT /api/admin/content-learning/courses/{id}` — update
  - Similar for videos, lessons, categories.

---

## 16. Panchang CRM

- **Location**: `panchang-crm` page
- **Need**: Panchang-specific CRM (events, contacts, or custom entities).
- **Suggested endpoints**:
  - `GET /api/admin/panchang/entities` — list (define entity types in spec)
  - CRUD as needed per entity

---

## 17. Algorithm

- **Location**: `algorithm` page
- **Need**: Configure or run algorithm (e.g. matching, pricing). Depends on product.
- **Suggested endpoints**:
  - `GET /api/admin/algorithm/config` — get config
  - `PUT /api/admin/algorithm/config` — update config
  - `POST /api/admin/algorithm/run` — trigger run (if applicable)

---

## 18. Events & Activities

- **Location**: `events` page
- **Need**: List events; create/edit/delete events; manage registrations.
- **Suggested endpoints**:
  - `GET /api/admin/events` — list events
  - `POST /api/admin/events` — create event
  - `PUT /api/admin/events/{eventId}` — update event
  - `GET /api/admin/events/{eventId}/registrations` — list registrations

---

## 19. Auto-Mailer System

- **Location**: `marketing-communication/auto-mailer`
- **Need**: List auto-mailer campaigns; create schedule (trigger, audience, template); enable/disable.
- **Suggested endpoints**:
  - `GET /api/admin/auto-mailer/campaigns` — list campaigns
  - `POST /api/admin/auto-mailer/campaigns` — create campaign
  - `PATCH /api/admin/auto-mailer/campaigns/{id}` — update or enable/disable

---

## 20. Mailing List

- **Location**: `marketing-communication/mailing-list`
- **Need**: List mailing lists; add/remove subscribers; export; send campaign.
- **Suggested endpoints**:
  - `GET /api/admin/mailing-lists` — list
  - `GET /api/admin/mailing-lists/{id}/subscribers` — list subscribers
  - `POST /api/admin/mailing-lists/{id}/subscribers` — add
  - `DELETE /api/admin/mailing-lists/{id}/subscribers/{email}` — remove

---

## 21. Contact Management (CRM)

- **Location**: `crm-module/contact-management`
- **Need**: List contacts; add/edit; merge; segment.
- **Suggested endpoints**:
  - `GET /api/admin/contacts` — list with filters
  - `POST /api/admin/contacts` — create contact
  - `PUT /api/admin/contacts/{id}` — update contact
  - `GET /api/admin/contacts/segments` — list segments

---

## 22. Files & Folders

- **Location**: `files-resources` page
- **Need**: List files/folders; upload; delete; organize.
- **Suggested endpoints**:
  - `GET /api/admin/files` — list (folder path, type filter)
  - `POST /api/admin/files/upload` — upload file
  - `DELETE /api/admin/files/{fileId}` — delete
  - `PATCH /api/admin/files/{fileId}` — move, rename

---

## 23. Digital Wallet

- **Location**: `revenue-wallet/wallet` page
- **Need**: Platform wallet balance; transaction list; manual credit/debit.
- **Suggested endpoints**:
  - `GET /api/admin/wallet/balance` — platform wallet summary
  - `GET /api/admin/wallet/transactions` — list transactions
  - `POST /api/admin/wallet/credit` — manual credit (with reason)
  - `POST /api/admin/wallet/debit` — manual debit

---

## 24. Feedback

- **Location**: `feedback` page
- **Need**: List feedback submissions; status (new/read/resolved).
- **Suggested endpoints**:
  - `GET /api/admin/feedback` — list
  - `PATCH /api/admin/feedback/{id}` — mark read, resolve

---

## 25. SMS / WhatsApp Integration

- **Location**: `marketing-communication/sms-whatsapp`
- **Need**: Configure SMS/WhatsApp provider; test; view usage.
- **Suggested endpoints**:
  - `GET /api/admin/integrations/sms` — config (masked)
  - `PUT /api/admin/integrations/sms` — update config
  - `GET /api/admin/integrations/whatsapp` — config
  - `PUT /api/admin/integrations/whatsapp` — update config
  - `POST /api/admin/integrations/sms/test` — send test SMS

---

## 26. Retail Sales

- **Location**: `retail` page
- **Need**: List products/orders; manage inventory; revenue from retail.
- **Suggested endpoints**:
  - `GET /api/admin/retail/products` — list products
  - `GET /api/admin/retail/orders` — list orders
  - `PATCH /api/admin/retail/orders/{id}` — update order status

---

## 27. Enquiry Management (main Enquiries list)

- **Location**: `enquiries` page (distinct from CRM customer-enquiries)
- **Need**: List all enquiries; filter; assign; close.
- **Suggested endpoints**: Same as CRM enquiries — `GET /api/admin/enquiries`, `PATCH /api/admin/enquiries/{id}`. Ensure single source.

---

## 28. Update - Review, Clients List

- **Location**: `updates` page
- **Need**: List app updates/releases; review queue; client app version list.
- **Suggested endpoints**:
  - `GET /api/admin/updates` — list updates/releases
  - `POST /api/admin/updates` — create release note
  - `GET /api/admin/clients/versions` — list client versions in use

---

## 29. Resources

- **Location**: `resources` page
- **Need**: List resources (blogs, articles, downloads); create/edit/delete.
- **Suggested endpoints**:
  - `GET /api/admin/resources` — list (type: blog|article|download)
  - `POST /api/admin/resources` — create
  - `PUT /api/admin/resources/{id}` — update
  - `DELETE /api/admin/resources/{id}` — delete
