# Frontend Integration Guide — Phase 5

**Phase:** Subscriber-Facing APIs  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document is for the **frontend team** to integrate with the Phase 5 APIs: subscriber profile, service management, availability, subscriber-side bookings, payouts, and dashboard stats. All Phase 5 routes require **Bearer token** with `subscriber`, `admin`, or `superAdmin` role.

---

## 1. Headers

- **Content-Type:** `application/json`
- **Authorization:** `Bearer <access_token>`

**Note:** Most subscriber routes accept an optional `platform` query parameter (e.g., `?platform=handyman`) to specify which platform profile to interact with if the user has access to multiple.

---

## 2. Subscriber Profile (§5.1)

### 2.1 Get profile

```http
GET /api/subscriber/profile?platform=handyman
```

**Response (200):** Full `SubscriberProfile` object including `businessProfile`, `specialization`, `stats`, and `settings`.

### 2.2 Update profile

```http
PUT /api/subscriber/profile?platform=handyman
Content-Type: application/json
```

**Request body (all optional):**

- `businessProfile`: `{ businessName, displayName, tagline, description, profilePhoto, coverPhoto, experienceYears, languages: [], website }`
- `specialization`: `{ area, skills: [], certifications: [], awards: [] }`
- `settings`: `Record<string, any>`

---

## 3. Service Management (§5.2)

### 3.1 List my services

```http
GET /api/subscriber/services?platform=handyman
```

**Response (200):** Array of `Service` objects.

### 3.2 Create service

```http
POST /api/subscriber/services?platform=handyman
Content-Type: application/json
```

**Request body:**

```json
{
  "category": "plumbing",
  "subCategory": "tap-repair",
  "serviceName": "Kitchen Tap Repair",
  "description": "...",
  "pricing": {
    "pricingModel": "fixed",
    "basePrice": 300,
    "currency": "INR"
  },
  "duration": { "min": 30, "max": 60 }
}
```

### 3.3 Update service

```http
PUT /api/subscriber/services/{serviceId}?platform=handyman
Content-Type: application/json
```

**Request body:** Optional fields for `category`, `subCategory`, `serviceName`, `description`, `pricing`, `duration`, `status` (`active` | `inactive` | `deleted`).

---

## 4. Availability (§5.3)

### 4.1 Get availability

```http
GET /api/subscriber/availability?platform=handyman
```

### 4.2 Update availability

```http
PUT /api/subscriber/availability?platform=handyman
Content-Type: application/json
```

**Request body:**

```json
{
  "weekly": {
    "monday": { "isOpen": true, "slots": [{ "start": "09:00", "end": "18:00" }] }
  },
  "overrides": [
    { "date": "2026-03-25", "isOpen": false }
  ],
  "timezone": "Asia/Kolkata"
}
```

---

## 5. Booking Management (§5.4)

### 5.1 List my bookings

```http
GET /api/subscriber/bookings?platform=handyman&status=pending&page=1&limit=20
```

### 5.2 Booking action

```http
PUT /api/subscriber/bookings/{bookingId}/action?platform=handyman
Content-Type: application/json
```

**Request body:**

```json
{
  "action": "confirm",
  "reason": "Optional note"
}
```

- **Actions:** `confirm`, `reject`, `complete`, `start`, `reschedule`.
- For `reschedule`, provide `rescheduleData: { newDate, newTime }`.

---

## 6. Payouts (§5.5)

### 6.1 List payouts

```http
GET /api/subscriber/payouts?platform=handyman&status=pending
```

### 6.2 Request payout

```http
POST /api/subscriber/payouts?platform=handyman
Content-Type: application/json
```

**Request body:**

```json
{
  "amount": 5000,
  "payoutMethod": { "type": "bank_transfer", "account": "..." },
  "period": { "from": "2026-03-01", "to": "2026-03-15" }
}
```

---

## 7. Dashboard Stats (§5.6)

```http
GET /api/subscriber/dashboard?platform=handyman
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "totalBookings": 45,
    "completedBookings": 40,
    "pendingBookings": 5,
    "revenue": 12000,
    "rating": 4.8,
    "totalReviews": 35
  }
}
```

---

**Frontend guides:** [Phase 1](./FRONTEND_INTEGRATION_GUIDE_PHASE1.md) | [Phase 2](./FRONTEND_INTEGRATION_GUIDE_PHASE2.md) | [Phase 3](./FRONTEND_INTEGRATION_GUIDE_PHASE3.md) | [Phase 4](./FRONTEND_INTEGRATION_GUIDE_PHASE4.md) | **Phase 5** (this doc)
