# Frontend Integration Guide — Phase 4

**Phase:** Customer-Facing APIs  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document is for the **frontend team** to integrate with the Phase 4 APIs: user profile & addresses, service discovery, bookings, reviews, wallet, and support queries. Base URL and error format are as in [Phase 1](./FRONTEND_INTEGRATION_GUIDE_PHASE1.md). All Phase 4 routes that modify or list user-specific data require **Bearer token** (see [Phase 3](./FRONTEND_INTEGRATION_GUIDE_PHASE3.md)).

---

## 1. Base URL and headers

- **Base URL:** e.g. `http://localhost:8000`
- **API prefix:** `/api`
- **Content-Type:** `application/json` for request bodies.
- **Protected routes:** `Authorization: Bearer <access_token>`.

---

## 2. User profile and addresses (§4.1)

### 2.1 Get profile

```http
GET /api/user/profile
Authorization: Bearer <token>
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "userId": "USR...",
    "email": "user@example.com",
    "phone": "+919876543210",
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "displayName": null,
    "profilePhoto": null,
    "dateOfBirth": null,
    "gender": null,
    "language": [],
    "addresses": [],
    "verification": { "isEmailVerified": false, "isPhoneVerified": false },
    "preferences": {},
    "wallet": { "balance": 0, "currency": "INR" }
  }
}
```

### 2.2 Update profile

```http
PUT /api/user/profile
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body (all optional):** `firstName`, `lastName`, `displayName`, `dateOfBirth` (ISO date string), `gender` (`male`|`female`|`other`|`prefer-not-to-say`), `language` (array of strings).

**Response (200):** Same shape as Get profile with updated fields.

### 2.3 List addresses

```http
GET /api/user/addresses
Authorization: Bearer <token>
```

**Response (200):** `{ "success": true, "data": [ { "addressId", "type", "isDefault", "addressLine1", "addressLine2", "landmark", "city", "state", "pincode", "country", "coordinates" }, ... ] }`

### 2.4 Add address

```http
POST /api/user/addresses
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body:** `type` (required: `home`|`work`|`other`|`billing`|`shipping`), `isDefault` (boolean), `addressLine1` (required), `addressLine2`, `landmark`, `city`, `state`, `pincode`, `country` (default `India`), `coordinates` ([lng, lat]).

**Response (201):** `{ "success": true, "data": { ...address with addressId }, "message": "Address added" }`

### 2.5 Update address

```http
PUT /api/user/addresses/{addressId}
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body (all optional):** Same fields as add; `isDefault: true` sets this as default and clears others.

**Response (200):** Updated address. **404** if address not found.

### 2.6 Delete address

```http
DELETE /api/user/addresses/{addressId}
Authorization: Bearer <token>
```

**Response (200):** `{ "success": true, "message": "Address deleted" }`. **404** if not found.

### 2.7 Set default address

```http
PUT /api/user/addresses/{addressId}/default
Authorization: Bearer <token>
```

**Response (200):** Updated address. **404** if not found.

---

## 3. Service discovery (§4.2)

### 3.1 Search services

```http
GET /api/services/search?platform=handyman&query=plumbing&category=plumbing&page=1&limit=20
```

**Query params:**

| Param      | Required | Notes |
|-----------|----------|--------|
| platform  | Yes      | `astrology` \| `vastu` \| `poojari` \| `handyman` |
| query     | No       | Text search (name, description, tags) |
| category  | No       | Filter by category |
| subCategory | No    | Filter by sub-category |
| location  | No       | Reserved |
| lat, lng, radius | No | Reserved (geo) |
| sort      | No       | `price_asc`, `price_desc`, `rating`, `relevance` |
| page      | No       | Default 1 |
| limit     | No       | Default 20, max 100 |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "services": [
      {
        "serviceId": "SRV...",
        "serviceName": "...",
        "description": "...",
        "category": "...",
        "subCategory": "...",
        "pricing": {},
        "duration": {},
        "images": [],
        "subscriber": { "subscriberId", "businessName", "profilePhoto", "rating", "totalReviews", "badges" },
        "availability": {},
        "features": [],
        "tags": [],
        "stats": {}
      }
    ],
    "total": 45,
    "page": 1,
    "totalPages": 3,
    "facets": { "categories": [], "priceRanges": [], "ratings": [], "locations": [] }
  }
}
```

### 3.2 Get service by ID

```http
GET /api/services/{serviceId}
GET /api/services/{serviceId}?platform=handyman
```

**Response (200):** Full service with `subscriber`, `reviewsSummary` (totalReviews, averageRating), `similarServices`. **404** if not found or inactive.

### 3.3 Get categories

```http
GET /api/categories?platform=handyman
```

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "categoryId": "CAT001",
      "name": "Plumbing",
      "icon": null,
      "image": null,
      "description": null,
      "subCategories": [ { "id": "...", "name": "...", "serviceCount": 45 } ],
      "serviceCount": 128
    }
  ]
}
```

---

## 4. Bookings (§4.3)

All booking routes require **Bearer token** (customer).

### 4.1 Create booking

```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body:**

| Field        | Type   | Required | Notes |
|-------------|--------|----------|--------|
| platform    | string | Yes      | `astrology` \| `vastu` \| `poojari` \| `handyman` |
| subscriberId| string | Yes      | Subscriber’s subscriberId |
| serviceId   | string | Yes      | Service’s serviceId |
| scheduling  | object | Yes      | `requestedDate`, `requestedTime`, `timezone`, `isFlexible` |
| location    | object | Yes      | `type` (online \| site-visit \| phone), `addressId?`, `meetingLink?`, `phoneNumber?` |
| requirements| object | No       | `description`, `images`, `specialInstructions`, `materialArrangedBy` |
| paymentMethod | string | No     | Default `wallet` |

**Response (201):** `{ "success": true, "data": { "bookingId", "status", "scheduling", "pricing", "createdAt" }, "message": "Booking created" }`

**Errors:** **404** Subscriber or Service not found; **400** Service does not belong to subscriber.

### 4.2 List my bookings

```http
GET /api/bookings/user?platform=handyman&status=confirmed&page=1&limit=20
Authorization: Bearer <token>
```

**Query params:** `platform`, `status`, `page`, `limit`.

**Response (200):** `{ "success": true, "data": { "bookings": [...], "pagination": { "page", "limit", "total", "totalPages" } } }`

### 4.3 Get booking

```http
GET /api/bookings/{bookingId}
Authorization: Bearer <token>
```

**Response (200):** Full booking (timeline, requirements, customerDetails, cancellation, rescheduleHistory). **404** if not found or not owner.

### 4.4 Update booking status (cancel / reschedule request)

```http
PUT /api/bookings/{bookingId}/status
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body:** `{ "action": "cancel" | "reschedule-request", "reason": "...", "rescheduleData": { "newDate", "newTime" } }`

**Response (200):** Updated booking. **404** if not found.

### 4.5 Track booking

```http
GET /api/bookings/{bookingId}/track
Authorization: Bearer <token>
```

**Response (200):** `{ "success": true, "data": { "bookingId", "status", "timeline", "handymanLocation", "scheduling" } }`. **404** if not found.

---

## 5. Reviews (§4.4)

### 5.1 Submit review (protected)

```http
POST /api/reviews
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body:** `bookingId` (required), `rating` (required, object with `overall` 1–5 and optional `categories`), `reviewText`, `title`, `images`, `isAnonymous` (default false).

**Response (201):** `{ "success": true, "data": { "reviewId", "status": "pending" }, "message": "Review submitted successfully" }`

**Errors:** **404** Booking not found; **400** Booking not completed; **409** Review already submitted; **400** Invalid rating.

### 5.2 List reviews for subscriber (public)

```http
GET /api/reviews/subscriber/{subscriberId}?page=1&limit=20
```

**Response (200):** `{ "success": true, "data": { "reviews": [...], "pagination": { ... } } }`

### 5.3 Update review (protected)

```http
PUT /api/reviews/{reviewId}
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body (all optional):** `rating`, `reviewText`, `title`, `images`.

**Response (200):** Updated review. **404** if not found or not owner.

### 5.4 Delete review (protected)

```http
DELETE /api/reviews/{reviewId}
Authorization: Bearer <token>
```

**Response (200):** `{ "success": true, "message": "Review deleted" }`. **404** if not found.

---

## 6. Wallet (§4.5)

All wallet routes require **Bearer token**.

### 6.1 Get wallet

```http
GET /api/wallet
Authorization: Bearer <token>
```

**Response (200):** `{ "success": true, "data": { "balance", "currency", "recentTransactions": [ { "transactionId", "type", "amount", "currency", "status", "initiatedAt", "completedAt" } ] } }`

### 6.2 Add money (stub)

```http
POST /api/wallet/add
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body:** `{ "amount": 500, "currency": "INR" }`

**Response (200):** `{ "success": true, "data": { "transactionId", "status": "pending", "gatewayRedirectUrl": null, "message": "Payment gateway integration pending" }, "message": "Payment initiated" }`

### 6.3 List transactions

```http
GET /api/wallet/transactions?type=credit&page=1&limit=20
Authorization: Bearer <token>
```

**Query params:** `type`, `page`, `limit`.

**Response (200):** `{ "success": true, "data": { "transactions": [...], "pagination": { ... } } }`

---

## 7. Support queries (§4.6)

### 7.1 Create query (protected)

```http
POST /api/queries
Authorization: Bearer <token>
Content-Type: application/json
```

**Request body:** `type` (default `general`: `booking`|`payment`|`technical`|`general`), `subject` (required), `message` (required), `bookingId`, `subscriberId`, `attachments`.

**Response (201):** `{ "success": true, "data": { "queryId", "status": "open" }, "message": "Query submitted" }`

### 7.2 List my queries (protected)

```http
GET /api/queries/user?status=open&page=1&limit=20
Authorization: Bearer <token>
```

**Response (200):** `{ "success": true, "data": { "queries": [...], "pagination": { ... }, "counts": { "open", "resolved" } } }`

---

## 8. Error format

Same as Phase 1/3:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Booking not found",
    "details": null,
    "traceId": "..."
  }
}
```

Common codes: `NOT_FOUND`, `VALIDATION_ERROR`, `CONFLICT`, `AUTH002`, `AUTH003`.

---

## 9. TypeScript types (optional)

```ts
// Profile
interface UserProfile {
  userId: string;
  email: string;
  phone: string;
  firstName?: string | null;
  lastName?: string | null;
  displayName?: string | null;
  profilePhoto?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  language: string[];
  addresses: Address[];
  verification: { isEmailVerified: boolean; isPhoneVerified: boolean };
  preferences: Record<string, unknown>;
  wallet: { balance: number; currency: string };
}

interface Address {
  addressId: string;
  type: 'home' | 'work' | 'other' | 'billing' | 'shipping';
  isDefault: boolean;
  addressLine1: string;
  addressLine2?: string | null;
  landmark?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  country: string;
  coordinates?: [number, number] | null;
}

// Booking
interface CreateBookingBody {
  platform: 'astrology' | 'vastu' | 'poojari' | 'handyman';
  subscriberId: string;
  serviceId: string;
  scheduling: { requestedDate: string; requestedTime: string; timezone?: string; isFlexible?: boolean };
  location: { type: 'online' | 'site-visit' | 'phone'; addressId?: string; meetingLink?: string; phoneNumber?: string };
  requirements?: { description?: string; images?: string[]; specialInstructions?: string; materialArrangedBy?: string };
  paymentMethod?: string;
}

// Review
interface CreateReviewBody {
  bookingId: string;
  rating: { overall: number; categories?: Record<string, number> };
  reviewText?: string;
  title?: string;
  images?: string[];
  isAnonymous?: boolean;
}
```

---

**Frontend guides:** [Phase 1](./FRONTEND_INTEGRATION_GUIDE_PHASE1.md) | [Phase 2](./FRONTEND_INTEGRATION_GUIDE_PHASE2.md) | [Phase 3](./FRONTEND_INTEGRATION_GUIDE_PHASE3.md) | **Phase 4** (this doc)
