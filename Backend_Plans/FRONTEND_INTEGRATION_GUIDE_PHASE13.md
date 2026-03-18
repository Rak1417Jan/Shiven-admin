# Frontend Integration Guide — Phase 13

**Phase:** Webhooks & Callbacks  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers webhook endpoints. **Webhooks are called by external providers** (Razorpay, Twilio, SendGrid, etc.), not by the frontend. Use this for integration setup and testing.

---

## 1. Base URL

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Auth:** None — webhooks use signature verification or provider secrets

---

## 2. Payment Webhooks (§13.1)

### 2.1 Payment Success (Phase 8)

```http
POST /api/webhooks/payment/success
X-Razorpay-Signature: <signature>
Content-Type: application/json
```

Razorpay sends payment success. Backend credits wallet, updates booking. **Idempotent** by gatewayPaymentId.

---

### 2.2 Payment Failed (Phase 8)

```http
POST /api/webhooks/payment/failed
Content-Type: application/json
```

Updates transaction status to failed.

---

### 2.3 Payment Refund (§13.2)

```http
POST /api/webhooks/payment/refund
X-Razorpay-Signature: <signature>
Content-Type: application/json
```

Razorpay sends refund.processed. Backend:
- Creates refund transaction
- Deducts from user wallet
- Updates booking paymentStatus to refunded

**Idempotent** by gatewayRefundId.

---

## 3. Communication Webhooks (§13.2)

### 3.1 SMS Delivered

```http
POST /api/webhooks/sms/delivered
Content-Type: application/json
```

Twilio (or provider) delivery callback. Stub: acknowledges and logs.

### 3.2 WhatsApp Delivered

```http
POST /api/webhooks/whatsapp/delivered
Content-Type: application/json
```

WhatsApp Business API delivery callback. Stub: acknowledges and logs.

### 3.3 Email Opened

```http
POST /api/webhooks/email/opened
Content-Type: application/json
```

SendGrid (or provider) open tracking. Stub: acknowledges and logs.

---

## 4. Other Webhooks (§13.3) — Stubs

### 4.1 Calendar Sync

```http
POST /api/webhooks/calendar/sync
```

Returns **501 Not Implemented**.

### 4.2 Auth Social

```http
POST /api/webhooks/auth/social
```

Returns **501 Not Implemented**. OAuth typically handled on client redirect.

---

## 5. Configuration

| Provider | Webhook URL | Header |
|----------|-------------|--------|
| Razorpay | `{baseUrl}/api/webhooks/payment/success` | X-Razorpay-Signature |
| Razorpay | `{baseUrl}/api/webhooks/payment/failed` | — |
| Razorpay | `{baseUrl}/api/webhooks/payment/refund` | X-Razorpay-Signature |
| Twilio | `{baseUrl}/api/webhooks/sms/delivered` | — |
| WhatsApp | `{baseUrl}/api/webhooks/whatsapp/delivered` | — |
| SendGrid | `{baseUrl}/api/webhooks/email/opened` | — |

---

## 6. Frontend Impact

**None directly.** Webhooks are server-to-server. Frontend should:
- Use payment verify endpoint after gateway redirect (Phase 8)
- Poll or use real-time for refund status if needed
- No changes to existing payment/booking flows
