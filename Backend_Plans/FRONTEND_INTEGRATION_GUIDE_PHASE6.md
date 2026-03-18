# Frontend Integration Guide — Phase 6

**Phase:** Admin-Facing APIs  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document is for the **frontend team** to integrate with the Phase 6 APIs: admin dashboard, user management, subscriber management, plans, bookings, transactions, payouts, system config, audit logs, and system health. All Phase 6 routes require **Bearer token** with `admin` or `superAdmin` role.

---

## 1. Headers

- **Content-Type:** `application/json`
- **Authorization:** `Bearer <access_token>`

**Note:** Admin routes are under `/api/admin/*`. All require `admin` or `superAdmin` role; otherwise 403 is returned.

---

## 2. Dashboard (§6.1)

### 2.1 Get dashboard

```http
GET /api/admin/dashboard?platform=handyman&period=7d
```

**Query params (optional):**
- `platform`: Filter by platform (astrology, vastu, poojari, handyman)
- `period`: Time period for trends (e.g. `7d`, `30d`)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "summary": {
      "totalUsers": 150,
      "totalSubscribers": 45,
      "totalCustomers": 100,
      "totalBookings": 320,
      "totalRevenue": 125000,
      "platformCommission": 12500,
      "averageRating": 4.5
    },
    "platforms": [],
    "trends": {},
    "recentActivities": [
      { "actionType": "dashboard_view", "targetType": "system", "timestamp": "2026-03-14T10:00:00Z" }
    ],
    "pendingVerifications": 3,
    "systemHealth": { "database": "ok", "redis": "ok" }
  }
}
```

---

## 3. User Management (§6.2)

### 3.1 List users

```http
GET /api/admin/users?role=customer&status=active&search=john&page=1&limit=20
```

**Query params (optional):**
- `role`: customer | subscriber | admin | superAdmin
- `status`: active | suspended | deleted
- `search`: Search by email, phone, firstName, lastName
- `page`, `limit`: Pagination

**Response (200):**

```json
{
  "success": true,
  "data": {
    "users": [
      {
        "userId": "USR_CUST_xxx",
        "email": "user@example.com",
        "phone": "+919876543210",
        "role": "customer",
        "status": "active",
        "profile": {},
        "verification": {},
        "createdAt": "2026-03-01T00:00:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 50, "totalPages": 3 }
  }
}
```

### 3.2 Get user (admin view)

```http
GET /api/admin/users/{userId}
```

**Response (200):** Full user object plus customer/subscriber profile if applicable.

### 3.3 Update user

```http
PUT /api/admin/users/{userId}
Content-Type: application/json
```

**Request body (all optional):**
- `profile`: `{ firstName, lastName, displayName, ... }`
- `preferences`: `Record<string, any>`
- `wallet`: `{ balance, ... }`

### 3.4 Update user status

```http
PATCH /api/admin/users/{userId}/status
Content-Type: application/json
```

**Request body:**
```json
{
  "status": "suspended",
  "reason": "Terms violation"
}
```
- **status:** `active` | `suspended` | `deleted`

### 3.5 Impersonate user

```http
POST /api/admin/users/{userId}/impersonate
```

**Note:** Currently returns 501 (Not Implemented). Future: returns short-lived JWT as that user.

---

## 4. Subscriber Management (§6.3)

### 4.1 List subscribers

```http
GET /api/admin/subscribers?platform=handyman&verificationStatus=pending&page=1&limit=20
```

**Query params (optional):**
- `platform`, `verificationStatus`, `page`, `limit`

**Response (200):**

```json
{
  "success": true,
  "data": {
    "subscribers": [
      {
        "subscriberId": "SUB_xxx",
        "platform": "handyman",
        "businessProfile": {},
        "verification": {},
        "stats": {}
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 10, "totalPages": 1 }
  }
}
```

### 4.2 Verify subscriber

```http
POST /api/admin/subscribers/{subscriberId}/verify
Content-Type: application/json
```

**Request body:**
```json
{
  "status": "verified",
  "verificationLevel": "basic",
  "badges": ["verified"],
  "notes": "Documents verified",
  "rejectionReason": null
}
```
- **status:** `verified` | `rejected`

### 4.3 Update subscriber subscription

```http
PUT /api/admin/subscribers/{subscriberId}/subscription
Content-Type: application/json
```

**Request body (all optional):**
- `planId`, `startDate`, `endDate`, `autoRenew`, `customPrice`, `notes`

### 4.4 Suspend subscriber

```http
POST /api/admin/subscribers/{subscriberId}/suspend
Content-Type: application/json
```

**Request body:**
```json
{
  "reason": "Policy violation",
  "duration": "30d",
  "notifySubscriber": true
}
```

---

## 5. Subscription Plans (§6.4)

### 5.1 List plans

```http
GET /api/admin/plans?platform=handyman&status=active
```

### 5.2 Create plan

```http
POST /api/admin/plans
Content-Type: application/json
```

**Request body:**
```json
{
  "platform": "handyman",
  "planName": "Pro Monthly",
  "description": "Pro plan for handyman",
  "pricing": { "amount": 999, "currency": "INR", "interval": "monthly" },
  "features": {},
  "limitations": {},
  "status": "active",
  "isPopular": false,
  "isRecommended": true,
  "displayOrder": 1
}
```

### 5.3 Update plan

```http
PUT /api/admin/plans/{planId}
Content-Type: application/json
```

**Request body:** Same fields as create (partial update supported).

### 5.4 Delete/archive plan

```http
DELETE /api/admin/plans/{planId}
```

Sets plan status to `archived` (soft delete).

---

## 6. Booking Management (§6.5)

### 6.1 List bookings

```http
GET /api/admin/bookings?platform=handyman&status=pending&dateFrom=2026-03-01&dateTo=2026-03-31&page=1&limit=20
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "bookings": [
      {
        "bookingId": "BKG_HM_xxx",
        "platform": "handyman",
        "status": "pending",
        "pricing": {},
        "createdAt": "2026-03-14T10:00:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 25, "totalPages": 2 }
  }
}
```

### 6.2 Update booking (admin override)

```http
PUT /api/admin/bookings/{bookingId}
Content-Type: application/json
```

**Request body (optional):**
- `status`, `pricing`, `notes`

### 6.3 Process refund

```http
POST /api/admin/bookings/{bookingId}/refund
Content-Type: application/json
```

**Request body:**
```json
{
  "amount": 299,
  "reason": "Customer request",
  "deductFromSubscriber": false
}
```

---

## 7. Transactions (§6.6)

### 7.1 List transactions

```http
GET /api/admin/transactions?type=credit&status=completed&page=1&limit=20
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "transactionId": "TXN_xxx",
        "userId": "...",
        "type": "credit",
        "amount": 500,
        "status": "completed"
      }
    ],
    "pagination": {},
    "summary": { "totalVolume": 50000, "totalCount": 100 }
  }
}
```

### 7.2 Create manual transaction

```http
POST /api/admin/transactions/manual
Content-Type: application/json
```

**Request body:**
```json
{
  "userId": "USR_CUST_xxx",
  "type": "credit",
  "amount": 100,
  "paymentMethod": {},
  "notes": "Manual adjustment"
}
```
- **type:** `credit` | `debit` | `refund` | `adjustment`

---

## 8. Payouts (§6.6)

### 8.1 List payouts

```http
GET /api/admin/payouts?status=pending&page=1&limit=20
```

### 8.2 Approve payout

```http
POST /api/admin/payouts/{payoutId}/approve
Content-Type: application/json
```

**Request body:**
```json
{
  "approved": true,
  "notes": "Processed",
  "processedBy": "admin@example.com"
}
```

### 8.3 Reject payout

```http
POST /api/admin/payouts/{payoutId}/reject
Content-Type: application/json
```

**Request body:**
```json
{
  "reason": "Invalid bank details"
}
```

---

## 9. System Config (§6.12)

### 9.1 Get config

```http
GET /api/admin/system/config?platform=handyman&key=commission_rate
```

**Response (200):** Config items (secrets masked).

### 9.2 Update config

```http
PUT /api/admin/system/config
Content-Type: application/json
```

**Request body:**
```json
{
  "configurations": [
    {
      "configKey": "commission_rate",
      "configValue": 0.1,
      "platform": "handyman",
      "description": "Platform commission percentage"
    }
  ]
}
```

---

## 10. Audit Logs (§6.12)

```http
GET /api/admin/audit-logs?adminId=USR_ADMIN_xxx&actionType=user_updated&page=1&limit=20
```

**Query params (optional):**
- `adminId`: Filter by admin userId
- `actionType`: Filter by action type
- `page`, `limit`

**Response (200):**

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "adminId": "...",
        "actionType": "user_updated",
        "targetType": "user",
        "targetId": "...",
        "timestamp": "2026-03-14T10:00:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 50, "totalPages": 3 }
  }
}
```

---

## 11. System Health (§6.13)

```http
GET /api/admin/system/health
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "services": {
      "database": "ok",
      "redis": "ok"
    }
  }
}
```

- **status:** `healthy` | `degraded`

---

## Error format

All errors follow Spec §14.2:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "User not found",
    "details": {},
    "traceId": "req-xxx"
  }
}
```

---

**Frontend guides:** [Phase 1](./FRONTEND_INTEGRATION_GUIDE_PHASE1.md) | [Phase 2](./FRONTEND_INTEGRATION_GUIDE_PHASE2.md) | [Phase 3](./FRONTEND_INTEGRATION_GUIDE_PHASE3.md) | [Phase 4](./FRONTEND_INTEGRATION_GUIDE_PHASE4.md) | [Phase 5](./FRONTEND_INTEGRATION_GUIDE_PHASE5.md) | **Phase 6** (this doc)
