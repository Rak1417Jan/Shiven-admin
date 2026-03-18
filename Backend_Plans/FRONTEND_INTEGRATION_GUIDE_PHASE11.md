# Frontend Integration Guide — Phase 11

**Phase:** Analytics & Reporting  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers event tracking and reports (revenue, users, bookings). Reports require **admin** role. Track (me) requires any authenticated user.

---

## 1. Base URL & Headers

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Content-Type:** `application/json`
- **Authorization:** `Bearer <access_token>` — required for all endpoints

---

## 2. Event Tracking (§11.1)

### 2.1 Track Event (Current User)

Track analytics event for the current user. Use from frontend for page_view, search, service_view, etc.

```http
POST /api/analytics/track/me
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "event": "page_view",
  "properties": {
    "path": "/services",
    "referrer": "https://example.com"
  },
  "sessionId": "sess_abc123"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| event | string | Yes | page_view, search, service_view, booking_started, booking_completed, payment_completed, review_submitted, signup, login |
| properties | object | No | Custom properties (path, referrer, serviceId, etc.) |
| timestamp | string | No | ISO datetime (default: now) |
| sessionId | string | No | Session identifier |

**Response (201):**

```json
{
  "success": true,
  "data": {
    "tracked": true,
    "event": "page_view"
  },
  "message": "Event tracked"
}
```

---

### 2.2 Track Event (Internal — Admin)

Track event for any user. Admin only.

```http
POST /api/analytics/track
Authorization: Bearer <admin_token>
```

**Request body:**

```json
{
  "userId": "507f1f77bcf86cd799439011",
  "event": "service_view",
  "properties": {
    "serviceId": "SRV123",
    "platform": "handyman"
  }
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| userId | string | No | Target user ObjectId |
| event | string | Yes | Event name |
| properties | object | No | Custom properties |
| timestamp | string | No | ISO datetime |
| sessionId | string | No | Session identifier |

---

## 3. Reports (§11.2)

All reports require **admin** or **superAdmin** role.

### 3.1 Revenue Report

```http
GET /api/reports/revenue?from=2025-03-01&to=2025-03-31&groupBy=day&platform=handyman
Authorization: Bearer <admin_token>
```

| Query | Type | Description |
|-------|------|-------------|
| from | string | ISO date (default: 30 days ago) |
| to | string | ISO date (default: now) |
| groupBy | string | day, week, month |
| platform | string | Filter by platform (astrology, vastu, poojari, handyman) |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "summary": {
      "totalRevenue": 125000,
      "transactionCount": 45
    },
    "chartData": [
      {"date": "2025-03-01", "amount": 5000},
      {"date": "2025-03-02", "amount": 3200}
    ],
    "from": "2025-03-01T00:00:00",
    "to": "2025-03-31T23:59:59"
  }
}
```

- **groupBy=week:** chartData has `week` and `amount`
- **groupBy=month:** chartData has `month` and `amount`

---

### 3.2 Users Report

```http
GET /api/reports/users?from=2025-03-01&to=2025-03-31&groupBy=day
Authorization: Bearer <admin_token>
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "summary": {
      "totalUsers": 1250,
      "newInPeriod": 85
    },
    "growthData": [
      {"date": "2025-03-01", "count": 12},
      {"date": "2025-03-02", "count": 8}
    ],
    "demographics": {
      "byRole": {"customer": 900, "subscriber": 300, "admin": 50},
      "byGender": {"male": 600, "female": 500, "unknown": 150}
    },
    "from": "2025-03-01T00:00:00",
    "to": "2025-03-31T23:59:59"
  }
}
```

---

### 3.3 Bookings Report

```http
GET /api/reports/bookings?from=2025-03-01&to=2025-03-31&platform=handyman
Authorization: Bearer <admin_token>
```

| Query | Type | Description |
|-------|------|-------------|
| from | string | ISO date |
| to | string | ISO date |
| platform | string | Filter by platform |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "summary": {
      "totalBookings": 200,
      "completed": 150,
      "cancelled": 20,
      "cancellationRate": 10.0
    },
    "popularServices": [
      {"serviceId": "507f1f77bcf86cd799439011", "count": 45},
      {"serviceId": "507f1f77bcf86cd799439012", "count": 32}
    ],
    "from": "2025-03-01T00:00:00",
    "to": "2025-03-31T23:59:59"
  }
}
```

---

## 4. Error Format

```json
{
  "success": false,
  "error": {
    "code": "AUTH003",
    "message": "Insufficient permissions",
    "details": null,
    "traceId": "req-xyz"
  }
}
```

---

## 5. TypeScript Types

```typescript
type AnalyticsEvent =
  | "page_view"
  | "search"
  | "service_view"
  | "booking_started"
  | "booking_completed"
  | "payment_completed"
  | "review_submitted"
  | "signup"
  | "login";

interface TrackEventBody {
  event: AnalyticsEvent;
  properties?: Record<string, unknown>;
  timestamp?: string;
  sessionId?: string;
}

interface RevenueReport {
  summary: { totalRevenue: number; transactionCount: number };
  chartData: Array<{ date?: string; week?: string; month?: string; amount: number }>;
  from: string;
  to: string;
}

interface UsersReport {
  summary: { totalUsers: number; newInPeriod: number };
  growthData: Array<{ date: string; count: number }>;
  demographics: { byRole: Record<string, number>; byGender: Record<string, number> };
  from: string;
  to: string;
}

interface BookingsReport {
  summary: { totalBookings: number; completed: number; cancelled: number; cancellationRate: number };
  popularServices: Array<{ serviceId: string; count: number }>;
  from: string;
  to: string;
}
```
