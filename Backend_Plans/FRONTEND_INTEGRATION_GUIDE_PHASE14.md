# Frontend Integration Guide — Phase 14

**Phase:** Security, Error Handling & Deployment  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers error handling (§14), security (§15), and deployment considerations for frontend integration.

---

## 1. Error Response Format (§14.2)

All errors return:

```json
{
  "success": false,
  "error": {
    "code": "AUTH001",
    "message": "Invalid credentials",
    "details": null,
    "traceId": "uuid-optional"
  }
}
```

- **code** — Machine-readable (e.g. `AUTH001`, `VALIDATION_ERROR`)
- **message** — Human-readable
- **details** — Optional array of `{ field, message }` for validation errors
- **traceId** — For support/debugging (when `X-Request-ID` sent)

---

## 2. HTTP Status Codes (§14.1)

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request (invalid input, business rule) |
| 401 | Unauthorized (invalid/missing token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not found |
| 409 | Conflict (e.g. duplicate) |
| 422 | Validation error (Pydantic) |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

---

## 3. Error Codes (§14.3)

| Code | HTTP | Description |
|------|------|-------------|
| AUTH001 | 401 | Invalid credentials |
| AUTH002 | 401 | Token expired |
| AUTH003 | 403 | Account locked |
| VAL001 | 400 | Invalid or expired OTP |
| VAL002 | 400 | Invalid input |
| VAL003 | 400 | Invalid token |
| BKG001 | 404 | Booking not found |
| BKG002 | 409 | Booking conflict |
| PAY001 | 400 | Payment failed |
| PAY002 | 400 | Insufficient balance |
| USR001 | 404 | User not found |
| SUB001 | 404 | Subscriber not found |
| RATE_LIMIT | 429 | Too many requests |
| VALIDATION_ERROR | 422 | Invalid input data |
| NOT_FOUND | 404 | Resource not found |
| FORBIDDEN | 403 | Access denied |
| INTERNAL_ERROR | 500 | Unexpected error |

---

## 4. Rate Limiting (§15.4)

Rate limits are applied per IP (and auth header for public vs authenticated):

| Route group | Limit | Window |
|-------------|-------|--------|
| Public (no auth) | 100 | 60 sec |
| Authenticated (Bearer token) | 500 | 60 sec |
| Auth routes (login, register) | 10 | 60 sec |
| Payment routes | 10 | 60 sec |
| Admin routes | 1000 | 60 sec |

When exceeded, **429** with `{"success": false, "error": {"code": "RATE_LIMIT", "message": "Too many requests. Try again later."}}`.

**Frontend:** Implement exponential backoff; show user-friendly message; avoid rapid retries.

---

## 5. CORS (§15)

- **Development:** `CORS_ORIGINS=*` (allow all)
- **Production:** Set `CORS_ORIGINS=https://your-frontend.com,https://admin.example.com` (comma-separated)

Preflight requests (`OPTIONS`) are handled automatically.

---

## 6. Request ID

Send `X-Request-ID` header for traceability. Backend includes it in error responses as `traceId` when available.

---

## 7. Production Checklist

- Use HTTPS in production
- Set `ENVIRONMENT=production`
- Set `DEBUG=false`
- Restrict `CORS_ORIGINS` to your frontend domains
- Ensure `JWT_SECRET` and `JWT_REFRESH_SECRET` are strong and unique
- See [DEPLOYMENT.md](../DEPLOYMENT.md) for Docker and GCP deployment

---

## 8. Validation Errors (422)

For invalid request bodies:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {"field": "email", "message": "Invalid email format"},
      {"field": "password", "message": "Password must be at least 8 characters"}
    ],
    "traceId": "uuid"
  }
}
```

Display `details` for inline field validation.
