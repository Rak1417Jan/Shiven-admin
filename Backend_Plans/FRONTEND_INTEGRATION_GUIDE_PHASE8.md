# Frontend Integration Guide — Phase 8

**Phase:** Payment & Wallet Integration  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers the payment gateway flow, wallet pay, and webhooks. All payment routes except webhooks require **Bearer token**.

---

## 1. Base URL & Headers

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Content-Type:** `application/json`
- **Authorization:** `Bearer <access_token>` — required for create-order, verify, wallet/pay
- **Webhooks:** No auth; gateway verifies via `X-Razorpay-Signature` header

---

## 2. Create Order (§8.1.1)

Create a payment order for gateway (Razorpay). Returns `orderId` and `keyId` for client-side checkout.

```http
POST /api/payments/create-order
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "amount": 500,
  "currency": "INR",
  "receipt": "order_123",
  "notes": {
    "userId": "USR123",
    "bookingId": "HM123456"
  }
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| amount | number | Yes | Amount in INR (or currency units) |
| currency | string | No | Default INR |
| receipt | string | No | Your receipt/order reference |
| notes | object | No | Pass userId, bookingId for wallet/booking update on verify |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "orderId": "order_xyz",
    "amount": 500,
    "currency": "INR",
    "keyId": "rzp_live_xxx",
    "transactionId": "TXN123456"
  }
}
```

**Client flow:** Use `orderId` and `keyId` with Razorpay Checkout. On success, Razorpay returns `razorpay_payment_id` and `razorpay_order_id` to your success URL. Call verify with those.

---

## 3. Verify Payment (§8.1.2)

Verify payment after gateway redirect. Credits wallet and optionally updates booking.

```http
POST /api/payments/verify
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "razorpay_payment_id": "pay_xyz",
  "razorpay_order_id": "order_xyz",
  "razorpay_signature": "signature_from_razorpay"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "transactionId": "TXN123456",
    "walletUpdated": true,
    "bookingUpdated": true
  },
  "message": "Payment verified"
}
```

- **walletUpdated:** true if wallet was credited
- **bookingUpdated:** true if notes contained bookingId and booking was updated

**Idempotent:** Calling verify twice with same payment_id returns success without double-credit.

---

## 4. Wallet Pay (§8.1.3)

Pay for a booking from wallet balance.

```http
POST /api/payments/wallet/pay
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "amount": 500,
  "bookingId": "HM123456",
  "pin": "1234"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| amount | number | Yes | Amount to pay |
| bookingId | string | Yes | Booking ID |
| pin | string | No | Wallet PIN (if enabled) |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "transactionId": "TXN123456",
    "newBalance": 700,
    "paymentStatus": "success"
  },
  "message": "Payment successful"
}
```

**Errors:**
- `INSUFFICIENT_BALANCE` — Wallet balance less than amount
- `BOOKING_NOT_FOUND` — Booking doesn't exist or doesn't belong to user
- `ALREADY_PAID` — Booking already paid

---

## 5. Webhooks (§8.3)

Webhooks are called by the payment gateway. Configure in Razorpay Dashboard: `https://your-domain.com/api/webhooks/payment/success` and `/api/webhooks/payment/failed`.

### 5.1 Payment Success

```http
POST /api/webhooks/payment/success
X-Razorpay-Signature: <signature>
Content-Type: application/json
```

**Payload:** Razorpay webhook payload (entity with payment, order_id, etc.)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "processed": true,
    "transactionId": "TXN123456",
    "idempotent": false
  }
}
```

### 5.2 Payment Failed

```http
POST /api/webhooks/payment/failed
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "processed": true,
    "transactionId": "TXN123456"
  }
}
```

---

## 6. Wallet (Phase 4 — unchanged)

- `GET /api/wallet` — Balance and recent transactions
- `POST /api/wallet/add` — Stub: creates pending txn; for gateway flow use create-order instead
- `GET /api/wallet/transactions` — Paginated transactions

---

## 7. Error Format

```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_BALANCE",
    "message": "Insufficient wallet balance. Available: 100",
    "details": null,
    "traceId": null
  }
}
```

---

## 8. TypeScript Interfaces

```typescript
interface CreateOrderRequest {
  amount: number;
  currency?: string;
  receipt?: string;
  notes?: { userId?: string; bookingId?: string };
}

interface VerifyPaymentRequest {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface WalletPayRequest {
  amount: number;
  bookingId: string;
  pin?: string;
}
```

---

## 9. Stub Mode

When `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are not set, the backend runs in **stub mode**:
- create-order returns `order_stub_<txnId>` and `rzp_test_stub`
- verify accepts any signature and credits wallet
- Webhooks accept without signature verification

Use stub mode for local/dev testing. Set Razorpay keys in production.
