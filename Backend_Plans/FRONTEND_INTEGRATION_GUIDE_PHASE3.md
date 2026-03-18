# Frontend Integration Guide — Phase 3

**Phase:** Authentication & Authorization  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document is for the **frontend team** to integrate with the auth APIs (register, login, OTP, password reset, refresh, logout). Base URL and error format are as in [Phase 1](./FRONTEND_INTEGRATION_GUIDE_PHASE1.md).

---

## 1. Base URL and headers

- **Base URL:** e.g. `http://localhost:8000`
- **API prefix:** `/api`
- **Content-Type:** `application/json` for all request bodies.
- **Protected routes:** Send `Authorization: Bearer <access_token>`.

---

## 2. Auth endpoints

### 2.1 Register

```http
POST /api/auth/register
Content-Type: application/json
```

**Request body:**

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| email | string | Yes | Valid email |
| phone | string | Yes | 10–15 chars |
| password | string | Yes | Min 8 chars |
| firstName | string | Yes | 1–100 chars |
| lastName | string | Yes | 1–100 chars |
| role | string | Yes | `customer` or `subscriber` |
| platform | string | If role=subscriber | `astrology` \| `vastu` \| `poojari` \| `handyman` |
| acceptTerms | boolean | Yes | Must be true |

**Example:**

```json
{
  "email": "user@example.com",
  "phone": "+919876543210",
  "password": "SecurePass123!",
  "firstName": "Rajesh",
  "lastName": "Kumar",
  "role": "customer",
  "acceptTerms": true
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "message": "Registration successful. Please verify your email/phone.",
  "data": {
    "userId": "USR1234567890ABC",
    "email": "user@example.com",
    "phone": "+919876543210",
    "requiresVerification": { "email": true, "phone": true }
  }
}
```

**Errors:** `409` if email or phone already exists (code `VAL002` / `VAL003`).

---

### 2.2 Login

```http
POST /api/auth/login
Content-Type: application/json
```

**Request body:**

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| username | string | Yes | Email or phone |
| password | string | Yes | |
| platform | string | No | e.g. `handyman` |
| deviceInfo | object | No | `deviceId`, `deviceType`, `pushToken` |

**Example:**

```json
{
  "username": "user@example.com",
  "password": "SecurePass123!",
  "platform": "handyman",
  "deviceInfo": { "deviceId": "abc123", "deviceType": "web" }
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 86400,
    "user": {
      "userId": "USR1234567890ABC",
      "email": "user@example.com",
      "firstName": "Rajesh",
      "lastName": "Kumar",
      "role": "customer",
      "profilePhoto": null,
      "platforms": ["all"]
    }
  }
}
```

**Errors:** `401` invalid credentials (`AUTH001`), `403` account locked (`AUTH003`), `429` rate limit.

---

### 2.3 Verify OTP

```http
POST /api/auth/verify-otp
Content-Type: application/json
```

**Request body:**

```json
{
  "userId": "USR1234567890ABC",
  "type": "email",
  "otp": "123456"
}
```

`type`: `email` or `phone`.

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Verification successful",
  "data": { "verified": true, "nextStep": "complete-profile" }
}
```

**Errors:** `400` invalid/expired OTP, `404` user not found.

---

### 2.4 Resend OTP

```http
POST /api/auth/resend-otp
Content-Type: application/json
```

**Request body:**

```json
{
  "userId": "USR1234567890ABC",
  "type": "email"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "message": "OTP resent successfully",
  "data": { "expiresIn": 300 }
}
```

---

### 2.5 Forgot password

```http
POST /api/auth/forgot-password
Content-Type: application/json
```

**Request body:**

```json
{
  "identifier": "user@example.com"
}
```

`identifier`: email or phone.

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Reset instructions sent to your email/phone",
  "data": {
    "message": "If an account exists, reset instructions have been sent.",
    "resetToken": "optional-in-debug-mode",
    "expiresIn": 3600
  }
}
```

In production, `resetToken` is omitted; user gets it by email/SMS.

---

### 2.6 Reset password

```http
POST /api/auth/reset-password
Content-Type: application/json
```

**Request body:**

```json
{
  "resetToken": "token-from-email-or-sms",
  "newPassword": "NewSecurePass123!",
  "confirmPassword": "NewSecurePass123!"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Password reset successful"
}
```

**Errors:** `400` if token invalid/expired or passwords don’t match.

---

### 2.7 Refresh token

```http
POST /api/auth/refresh-token
Content-Type: application/json
```

**Request body:**

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "token": "new-access-token",
    "refreshToken": "new-refresh-token",
    "expiresIn": 86400
  }
}
```

Store the new `token` and `refreshToken`; use the new access token for subsequent requests.

**Errors:** `401` invalid/expired refresh token (`AUTH002`).

---

### 2.8 Logout

```http
POST /api/auth/logout
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request body (optional):**

```json
{
  "deviceId": "abc123",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

If `refreshToken` is sent, it is invalidated so it can’t be used again.

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Errors:** `401` if no/invalid Bearer token.

---

### 2.9 Social login

```http
POST /api/auth/social-login
Content-Type: application/json
```

**Request body:** `provider` (google | facebook | apple), `accessToken`, optional `platform`, `deviceInfo`.

**Response:** Currently **501 Not Implemented**. Use email/phone login for now.

---

## 3. Sending the access token

For any protected route (e.g. logout, and future profile/bookings routes):

```http
Authorization: Bearer <access_token>
```

Use the `token` from login or refresh response. Token lifetime is 24 hours (`expiresIn`: 86400 seconds).

---

## 4. Refresh flow

1. Store `token` and `refreshToken` after login (e.g. in memory or secure storage).
2. On each API request, send `Authorization: Bearer <token>`.
3. If the backend returns **401** (e.g. token expired):
   - Call `POST /api/auth/refresh-token` with the stored `refreshToken`.
   - If that returns 200, replace stored `token` (and optionally `refreshToken`) and retry the original request.
   - If refresh returns 401, redirect to login.
4. On logout, call `POST /api/auth/logout` with the current access token (and optionally send `refreshToken` in body to invalidate it).

---

## 5. Error codes (auth)

| Code | HTTP | Meaning |
|------|------|--------|
| AUTH001 | 401 | Invalid credentials (login) |
| AUTH002 | 401 | Token missing, expired, invalid, or revoked |
| AUTH003 | 403 | Account locked, suspended, or insufficient permissions |
| USR001 | 401/404 | User not found |
| VAL001 | 400 | Invalid or expired OTP |
| VAL002 | 409 | Email already registered |
| VAL003 | 409 | Phone already registered |
| VALIDATION_ERROR | 422 | Request body validation failed (see `error.details`) |
| RATE_LIMIT | 429 | Too many auth attempts; try again later |

Error body shape (same as Phase 1):

```json
{
  "success": false,
  "error": {
    "code": "AUTH001",
    "message": "Invalid credentials",
    "traceId": "uuid"
  }
}
```

---

## 6. TypeScript types (example)

```ts
// Auth responses
interface RegisterData {
  userId: string;
  email: string;
  phone: string;
  requiresVerification: { email: boolean; phone: boolean };
}

interface UserSummary {
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  profilePhoto?: string | null;
  platforms: string[];
}

interface LoginData {
  token: string;
  refreshToken: string;
  expiresIn: number;
  user: UserSummary;
}

interface RefreshData {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// Store after login
interface AuthState {
  token: string;
  refreshToken: string;
  expiresAt: number; // Date.now() + expiresIn * 1000
  user: UserSummary;
}
```

---

## 7. Rate limiting

Auth endpoints (login, verify-otp, resend-otp, forgot-password, reset-password) are rate-limited per IP (e.g. 10 requests per 60 seconds). On exceedance the API returns **429** with code `RATE_LIMIT`. Show a “Try again later” message and disable the button briefly.

---

## 8. What’s next (Phase 4)

Phase 4 will add customer-facing APIs that **require** the access token:

- `GET /api/user/profile` — current user profile
- `PUT /api/user/profile` — update profile
- Addresses, services search, bookings, reviews, wallet, queries

Use the same `Authorization: Bearer <token>` header for all of them.
