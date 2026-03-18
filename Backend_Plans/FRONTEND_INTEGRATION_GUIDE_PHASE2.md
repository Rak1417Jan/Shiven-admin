# Frontend Integration Guide — Phase 2

**Phase:** Data Models & Schema  
**Backend version:** 1.0.0  
**Last updated:** After Phase 2 completion  

This document is for the **frontend team** after Phase 2. No new HTTP endpoints were added; the backend only gained **data models** (users, bookings, services, etc.) and database indexes. This guide describes the **resource shapes** so you can define TypeScript/JavaScript types and prepare UI for the APIs that will come in Phase 3 (auth) and Phase 4+ (profile, services, bookings, etc.).

Use the types below when integrating with:

- **Phase 3** — Auth responses (user summary, tokens).
- **Phase 4+** — Profile, addresses, services, bookings, reviews, wallet, etc.

---

## 1. Base URL & conventions (unchanged)

Same as Phase 1:

- Base URL: e.g. `http://localhost:8000`
- API prefix: `/api`
- Success: `{ success: true, data?, message? }`
- Error: `{ success: false, error: { code, message, details?, traceId? } }`

---

## 2. Enums and constants (for types)

Use these in your frontend types and dropdowns.

```ts
// User
const ROLES = ['customer', 'subscriber', 'admin', 'superAdmin'] as const;
const PLATFORMS = ['astrology', 'vastu', 'poojari', 'handyman', 'all'] as const;
const USER_STATUS = ['active', 'inactive', 'suspended', 'deleted'] as const;

// Address
const ADDRESS_TYPES = ['home', 'work', 'other', 'billing', 'shipping'] as const;

// Booking
const BOOKING_STATUS = [
  'pending', 'confirmed', 'assigned', 'in-progress', 'completed',
  'cancelled', 'rejected', 'rescheduled', 'no-show', 'refunded', 'disputed'
] as const;
const LOCATION_TYPES = ['online', 'site-visit', 'phone'] as const;
const PAYMENT_STATUS = ['pending', 'partial', 'completed', 'refunded', 'failed'] as const;

// Service
const PRICING_MODELS = ['fixed', 'hourly', 'range', 'quote-based', 'package'] as const;
const SERVICE_MODES = ['online', 'site-visit', 'both'] as const;
const SERVICE_STATUS = ['active', 'paused', 'deleted'] as const;
```

---

## 3. Resource types (for future APIs)

These match the backend models. IDs are strings (e.g. `userId`, `bookingId`). Dates are ISO 8601 strings.

### 3.1 User (summary — used in auth and profile)

```ts
interface UserSummary {
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  profilePhoto?: string;
  role: typeof ROLES[number];
  platforms?: (typeof PLATFORMS[number])[];
}
```

### 3.2 User profile (full — for GET /api/user/profile)

```ts
interface UserProfile {
  userId: string;
  email: string;
  phone: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  profilePhoto?: string;
  profilePhotoThumbnail?: string;
  dateOfBirth?: string;
  gender?: string;
  addresses?: Address[];
  verification?: Verification;
  preferences?: Preferences;
  wallet?: { balance: number; currency: string };
}

interface Address {
  addressId: string;
  type: typeof ADDRESS_TYPES[number];
  isDefault: boolean;
  addressLine1?: string;
  addressLine2?: string;
  landmark?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
  coordinates?: [number, number]; // [lng, lat]
}
```

### 3.3 Service (for search and detail)

```ts
interface ServiceSummary {
  serviceId: string;
  serviceName: string;
  description?: string;
  shortDescription?: string;
  category: string;
  subCategory?: string;
  pricing: {
    pricingModel: string;
    price?: number;
    minPrice?: number;
    maxPrice?: number;
    currency: string;
  };
  duration?: { min?: number; max?: number; average?: number };
  images?: { url: string; isPrimary?: boolean; caption?: string }[];
  features?: string[];
  tags?: string[];
  status: string;
  subscriber?: SubscriberSummary; // when returned from search/detail
}

interface SubscriberSummary {
  subscriberId: string;
  businessName?: string;
  profilePhoto?: string;
  rating?: number;
  totalReviews?: number;
  distance?: number;
  badges?: string[];
}
```

### 3.4 Booking (for list and detail)

```ts
interface BookingSummary {
  bookingId: string;
  platform: string;
  status: typeof BOOKING_STATUS[number];
  service?: { name: string; image?: string };
  subscriber?: { name: string; photo?: string; phone?: string };
  scheduling?: {
    confirmedDate?: string;
    confirmedTime?: string;
    status?: string;
  };
  pricing?: { totalAmount: number; paymentStatus: string };
  actions?: string[]; // e.g. ['reschedule', 'cancel', 'message']
}
```

### 3.5 Pagination (used in list APIs)

```ts
interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}
```

When the backend returns list endpoints, they will typically look like:

```json
{
  "success": true,
  "data": {
    "bookings": [...],
    "pagination": { "page": 1, "limit": 20, "total": 45, "totalPages": 3 }
  }
}
```

or

```json
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": { "page": 1, "limit": 20, "total": 45, "totalPages": 3 }
  }
}
```

Use `PaginatedResponse<T>` and `PaginationMeta` accordingly.

---

## 4. What Phase 2 does not add

- **No new endpoints** — Only Phase 1 endpoints (`/health`, `/ready`) are available.
- **No auth** — That comes in Phase 3 (register, login, refresh, logout, OTP).

You can:

- Define the TypeScript/JavaScript types above and use them for state and API client return types.
- Build UI components that expect these shapes once the corresponding APIs (Phase 3 auth, Phase 4+ profile/bookings/services) are implemented.

---

## 5. Next: Phase 3 (Auth)

After Phase 3, you will get:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/verify-otp`
- `POST /api/auth/resend-otp`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `POST /api/auth/refresh-token`
- `POST /api/auth/logout`
- `POST /api/auth/social-login`
- **Authorization:** `Authorization: Bearer <access_token>`

A dedicated **FRONTEND_INTEGRATION_GUIDE_PHASE3.md** will be generated with request/response bodies and auth flow for the frontend.
