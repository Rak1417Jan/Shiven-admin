# Frontend Integration Guide — Phase 1

**Phase:** Foundation & Infrastructure  
**Backend version:** 1.0.0  
**Last updated:** After Phase 1 completion  

This document is for the **frontend team** to integrate with the backend after Phase 1. It covers base URL, health checks, and the standard error format. No auth or business APIs exist yet.

---

## 1. Base URL & environment

| Environment | Base URL |
|-------------|----------|
| Local | `http://localhost:8000` |
| Staging | *(set in your env)* |
| Production | *(set in your env)* |

Recommend storing in env, e.g.:

```env
VITE_API_BASE_URL=http://localhost:8000
# or
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

**API prefix:** All future API routes will be under `/api` (e.g. `GET /api/user/profile`). Phase 1 only exposes health at root and under `/api`.

---

## 2. Available endpoints (Phase 1)

### 2.1 Liveness — app is running

```http
GET /health
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "status": "ok"
  }
}
```

**Use case:** Load balancer or monitoring liveness probe. No auth.

---

### 2.2 Readiness — DB and Redis are up

```http
GET /ready
```

Also available as:

```http
GET /api/ready
```

**Response (200) when healthy:**

```json
{
  "success": true,
  "data": {
    "status": "ready",
    "services": {
      "database": "connected",
      "redis": "connected"
    }
  }
}
```

**Response (200) when degraded** (e.g. DB down):

```json
{
  "success": true,
  "data": {
    "status": "degraded",
    "services": {
      "database": "connected",
      "redis": "error: Connection refused"
    }
  }
}
```

**Use case:** Readiness probe; optionally show a “service temporarily unavailable” message if `status` is not `"ready"`. No auth.

---

## 3. Standard response shapes

### Success

All successful responses follow:

```ts
type SuccessResponse<T> = {
  success: true;
  data?: T;
  message?: string;
};
```

- `data` — payload (e.g. health status, list of resources).
- `message` — optional human-readable message (e.g. “Profile updated successfully”).

### Error (Spec §14.2)

All error responses follow:

```ts
type ErrorDetail = {
  field?: string;
  message: string;
};

type ErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ErrorDetail[];
    traceId?: string;
  };
};
```

- **code** — machine-readable (e.g. `VALIDATION_ERROR`, `AUTH001`).
- **message** — short description.
- **details** — present for validation errors; each item can have `field` and `message`.
- **traceId** — optional; same as `X-Request-ID` on the response. Use for support/debugging.

**Example (422 validation):**

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      { "field": "body.email", "message": "Email is required" }
    ],
    "traceId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
  }
}
```

**Example (500):**

```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred",
    "traceId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
  }
}
```

---

## 4. Request ID

The backend sets **`X-Request-ID`** on every response. You can:

- Send the same header on requests for tracing (optional).
- Log or display `traceId` from error responses for support.

---

## 5. CORS

CORS is enabled for all origins in development. For production, the backend will restrict allowed origins; ensure your frontend origin is included.

---

## 6. What’s not in Phase 1

- **Authentication** — No login, register, or Bearer tokens. No protected routes yet.
- **Business APIs** — No user, booking, service, or payment endpoints. These come in later phases.

You can already:

- Call `GET /health` and `GET /ready` to verify backend is up.
- Use the same **success** and **error** types for all future API calls.
- Prepare a shared API client that uses `API_BASE_URL`, parses `success`/`error`, and reads `X-Request-ID` / `traceId`.

---

## 7. OpenAPI / Swagger

Interactive docs are available at:

- **Swagger UI:** `{baseUrl}/docs`
- **ReDoc:** `{baseUrl}/redoc`

These will list new routes as they are added in later phases.
