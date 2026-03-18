# Admin Extended API Documentation

Admin-only endpoints for managing staff, coupons, dropdowns, templates, integrations, reviews, feedback, forms, forum, events, mailing lists, contacts, retail, and more.

**Base URL:** `/api/admin`  
**Authentication:** All endpoints require `admin` or `superAdmin` role. Include the JWT token in the `Authorization: Bearer <token>` header.

---

## Staff

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/staff` | List staff members (admin/superAdmin users) |
| **POST** | **`/staff`** | **Create staff** (email, name, role, platforms[], temporaryPassword?) — **required for admin UI “Add staff”** |
| GET | `/staff/{staff_id}` | Get staff detail by userId or ObjectId |
| PATCH | `/staff/{staff_id}` | Update role, platforms, status |
| GET | `/staff/{staff_id}/tasks` | List tasks assigned to staff (support tickets) |

### Query Parameters

**GET /staff**
- `role` (optional): Filter by `admin` or `superAdmin`
- `page` (default: 1)
- `limit` (default: 20, max: 100)

---

## Plans

| Method | Endpoint | Description |
|--------|----------|-------------|
| PATCH | `/plans/{plan_id}/status` | Update plan status (e.g. `active`, `inactive`) |

### Request Body
```json
{ "status": "active" }
```

---

## Coupons

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/coupons` | List coupons with filters |
| POST | `/coupons` | Create a coupon |
| PATCH | `/coupons/{coupon_id}` | Update coupon status or validity |

### Query Parameters (GET /coupons)
- `status` (optional): Filter by `active` or `inactive`
- `planId` (optional): Filter by plan
- `page`, `limit`

### Request Body (POST /coupons)
```json
{
  "code": "SAVE20",
  "discountType": "percentage",
  "discountValue": 20,
  "validFrom": "2025-01-01T00:00:00Z",
  "validTo": "2025-12-31T23:59:59Z",
  "usageLimit": 100,
  "planIds": ["plan_123"],
  "platform": "all",
  "status": "active"
}
```

### Request Body (PATCH /coupons/{id})
```json
{ "status": "inactive", "validTo": "2025-06-30T23:59:59Z", "usageLimit": 50 }
```

---

## Dropdowns

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/dropdowns` | Create a dropdown category |
| GET | `/dropdowns` | List dropdown categories |
| GET | `/dropdowns/{category_id}/items` | Get items in a category |
| POST | `/dropdowns/{category_id}/items` | Add item to category |
| PATCH | `/dropdowns/items/{item_id}` | Update dropdown item (searches all categories) |

### Request Body (POST /dropdowns)
```json
{
  "categoryId": "service_categories",
  "name": "Service Categories",
  "platform": "all"
}
```

### Request Body (POST /dropdowns/{id}/items)
```json
{ "label": "Plumbing", "value": "plumbing", "order": 1 }
```

### Request Body (PATCH /dropdowns/items/{item_id})
```json
{ "label": "Updated Label", "value": "updated_value", "order": 2 }
```

---

## Templates

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/templates` | List templates (message, email, WhatsApp, invoice, report) |
| GET | `/templates/{template_id}` | Get template detail |
| POST | `/templates` | Create template |
| PUT | `/templates/{template_id}` | Update template |

### Query Parameters (GET /templates)
- `type` (optional): Filter by template type
- `platform` (optional)
- `page`, `limit`

---

## Integrations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/integrations` | List all integration configs (SystemConfig) |
| GET | `/integrations/{integration_type}` | Get config for specific type (e.g. `sms`, `whatsapp`) |
| PUT | `/integrations/{integration_type}` | Update integration config |

### Request Body (PUT /integrations/{type})
```json
{ "apiKey": "xxx", "enabled": true, ... }
```

---

## Reviews

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/reviews` | List reviews with filters |
| PATCH | `/reviews/{review_id}` | Update review (flags, hidden, reply) |

### Query Parameters (GET /reviews)
- `platform`, `rating`, `subscriberId`, `page`, `limit`

### Request Body (PATCH /reviews/{id})
```json
{ "flags": "spam", "hidden": true, "reply": "Thank you for your feedback." }
```

---

## Feedback

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/feedback` | List user feedback |
| PATCH | `/feedback/{feedback_id}` | Update feedback status |

### Query Parameters (GET /feedback)
- `status` (optional), `page`, `limit`

### Request Body (PATCH /feedback/{id})
```json
{ "status": "resolved" }
```

---

## Wallet

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/wallet/balance` | Get aggregate wallet balance |
| GET | `/wallet/transactions` | List wallet transactions |

### Query Parameters (GET /wallet/transactions)
- `page`, `limit`

---

## Service Requests

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/service-requests` | List service requests (enquiries with type=service_request) |

### Query Parameters
- `status` (optional), `page`, `limit`

---

## Forms

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/forms` | List form definitions |
| POST | `/forms` | Create form |
| PUT | `/forms/{form_id}` | Update form |
| GET | `/forms/{form_id}/submissions` | List form submissions |

### Query Parameters (GET /forms/{id}/submissions)
- `page`, `limit`

---

## Forum

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/forum/topics` | List forum topics |
| PATCH | `/forum/topics/{topic_id}` | Update topic (pin, lock, status) |
| GET | `/forum/topics/{topic_id}/replies` | List replies for a topic |

### Request Body (PATCH /forum/topics/{id})
```json
{ "isPinned": true, "isLocked": false, "status": "approved" }
```

---

## Collaborations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/collaborations` | List collaborations |
| PATCH | `/collaborations/{collab_id}` | Update collaboration status |

### Request Body (PATCH /collaborations/{id})
```json
{ "status": "approved" }
```

---

## Contributions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/contributions` | List contributions |
| PATCH | `/contributions/{contribution_id}` | Update contribution |

### Query Parameters (GET /contributions)
- `status`, `type`, `page`, `limit`

### Request Body (PATCH /contributions/{id})
```json
{ "status": "paid", "payoutReference": "ref_123" }
```

---

## Events

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/events` | List events |
| POST | `/events` | Create event |
| PUT | `/events/{event_id}` | Update event |
| GET | `/events/{event_id}/registrations` | List event registrations |

### Query Parameters (GET /events)
- `platform`, `page`, `limit`

---

## Auto-mailer

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/auto-mailer/campaigns` | List campaigns |
| POST | `/auto-mailer/campaigns` | Create campaign |
| PATCH | `/auto-mailer/campaigns/{campaign_id}` | Update campaign |

---

## Mailing Lists

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/mailing-lists` | Create mailing list |
| GET | `/mailing-lists` | List mailing lists |
| GET | `/mailing-lists/{list_id}/subscribers` | List subscribers |
| POST | `/mailing-lists/{list_id}/subscribers` | Add subscriber |
| DELETE | `/mailing-lists/{list_id}/subscribers` | Remove subscriber |

### Request Body (POST /mailing-lists)
```json
{ "name": "Newsletter", "description": "Monthly newsletter" }
```

### Request Body (POST /mailing-lists/{id}/subscribers)
```json
{ "email": "user@example.com" }
```

### Query Parameters (DELETE /mailing-lists/{id}/subscribers)
- `email` (required): Email to remove

---

## Contacts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/contacts` | List CRM contacts |
| GET | `/contacts/segments` | List contact segments |
| POST | `/contacts` | Create contact |
| PUT | `/contacts/{contact_id}` | Update contact |

### Query Parameters (GET /contacts)
- `segment`, `search`, `page`, `limit`

---

## Files

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/files` | List admin files |

### Query Parameters
- `folder`, `type`, `page`, `limit`

---

## Updates (App Releases)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/updates` | List app updates |
| POST | `/updates` | Create update |

---

## Resources (Content)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/resources` | List content (blog articles, etc.) |

### Query Parameters
- `type` (optional), `page`, `limit`

---

## Retail

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/retail/products` | List retail products |
| GET | `/retail/orders` | List retail orders |
| PATCH | `/retail/orders/{order_id}` | Update order status |

### Query Parameters (GET /retail/products)
- `platform`, `page`, `limit`

### Query Parameters (GET /retail/orders)
- `status`, `page`, `limit`

### Request Body (PATCH /retail/orders/{id})
```json
{ "status": "confirmed" }
```

---

## Algorithm Config

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/algorithm/config` | Get algorithm configuration |
| PUT | `/algorithm/config` | Update algorithm config |

---

## Panchang

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/panchang/entities` | List panchang entities |

### Query Parameters
- `entity_type` (optional)

---

## Client Versions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/clients/versions` | List client versions |

---

## Response Format

All endpoints return a consistent JSON structure:

```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

Errors:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Resource not found"
  }
}
```

---

## Pagination

Paginated endpoints include a `pagination` object in the response:

```json
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```
