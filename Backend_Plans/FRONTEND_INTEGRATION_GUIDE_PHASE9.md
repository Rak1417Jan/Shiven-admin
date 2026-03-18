# Frontend Integration Guide — Phase 9

**Phase:** Notification & Communication  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers notifications (list, mark-read, send) and chat (init, messages, send). All routes require **Bearer token** except internal send (admin only).

---

## 1. Base URL & Headers

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Content-Type:** `application/json`
- **Authorization:** `Bearer <access_token>` — required for all user-facing endpoints

---

## 2. Notifications (§9.1)

### 2.1 List Notifications

List notifications for the current user with pagination and unread count.

```http
GET /api/notifications?page=1&limit=20
Authorization: Bearer <token>
```

| Query | Type | Default | Description |
|-------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 20 | Items per page (max 100) |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "notificationId": "NOT1234567890ABC",
        "type": "booking_confirmation",
        "title": "Booking confirmed",
        "body": "Your booking BKG123 has been confirmed.",
        "data": { "bookingId": "BKG123" },
        "priority": "medium",
        "readAt": null,
        "createdAt": "2025-03-14T10:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 5,
      "totalPages": 1
    },
    "unreadCount": 2
  }
}
```

---

### 2.2 Mark as Read

Mark one or more notifications as read.

```http
POST /api/notifications/mark-read
Authorization: Bearer <token>
```

**Request body (option A — specific IDs):**

```json
{
  "notificationIds": ["NOT123", "NOT456"]
}
```

**Request body (option B — all):**

```json
{
  "all": true
}
```

**Response (200):**

```json
{
  "success": true,
  "data": { "marked": 2 },
  "message": "Marked as read"
}
```

---

### 2.3 Send Notification (Internal — Admin Only)

Create and send a notification to a user. Admin/superAdmin only.

```http
POST /api/notifications/send
Authorization: Bearer <admin_token>
```

**Request body:**

```json
{
  "userId": "507f1f77bcf86cd799439011",
  "type": "booking_confirmation",
  "channels": [{"type": "push"}, {"type": "email"}],
  "data": { "bookingId": "BKG123" },
  "priority": "medium",
  "title": "Booking confirmed",
  "body": "Your booking has been confirmed."
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| userId | string | Yes | Target user ObjectId |
| type | string | Yes | One of: booking_confirmation, booking_reminder, booking_cancelled, payment_received, payment_failed, refund_processed, review_received, new_message, subscriber_response, promotional, system_alert, wallet_update, verification_status, subscription_expiry, job_alert |
| channels | array | No | [{ type: "push" }, { type: "email" }, { type: "sms" }] |
| data | object | No | Extra payload (e.g. bookingId) |
| priority | string | No | low, medium, high (default: medium) |
| scheduledFor | string | No | ISO datetime for scheduled send |
| title | string | No | Notification title |
| body | string | No | Notification body |

**Response (201):**

```json
{
  "success": true,
  "data": {
    "notificationId": "NOT1234567890ABC",
    "status": "sent"
  },
  "message": "Notification sent"
}
```

---

## 3. Chat (§9.2)

### 3.1 Init Chat

Create a new chat or get an existing one. Returns `chatId` and short-lived `wsToken` for WebSocket auth.

```http
POST /api/chat/init
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "participants": ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"],
  "bookingId": "507f1f77bcf86cd799439013",
  "type": "individual"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| participants | string[] | Yes | User IDs (must include current user) |
| bookingId | string | No | Optional booking reference |
| type | string | No | individual, group (default: individual) |

**Response (201):**

```json
{
  "success": true,
  "data": {
    "chatId": "CHAT1234567890ABCD",
    "wsToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "existing": false
  }
}
```

- **wsToken:** Short-lived JWT (1h) for WebSocket auth. Use when connecting to Socket.io/WebSocket.
- **existing:** true if chat already existed.

---

### 3.2 Get Messages

Paginate chat messages. Cursor-based pagination with `before` = messageId.

```http
GET /api/chat/{chatId}/messages?before=MSG123&limit=50
Authorization: Bearer <token>
```

| Query | Type | Default | Description |
|-------|------|---------|-------------|
| before | string | — | messageId for cursor (fetch older messages) |
| limit | number | 50 | Max messages (1–100) |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "messageId": "MSG123456",
        "senderId": "507f1f77bcf86cd799439011",
        "text": "Hello!",
        "attachments": [],
        "createdAt": "2025-03-14T10:00:00.000Z"
      }
    ]
  }
}
```

---

### 3.3 Send Message (REST)

Send a message via REST (alternative to WebSocket).

```http
POST /api/chat/{chatId}/messages
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "text": "Hello, how can I help?",
  "attachments": ["https://example.com/file.pdf"]
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| text | string | Yes | Message text |
| attachments | string[] | No | URLs of attached files |

**Response (201):**

```json
{
  "success": true,
  "data": {
    "messageId": "MSG789012",
    "createdAt": "2025-03-14T10:05:00.000Z"
  },
  "message": "Message sent"
}
```

---

## 4. Error Format

All errors follow Spec §14.2:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Chat not found",
    "details": null,
    "traceId": "req-xyz"
  }
}
```

| Code | HTTP | Description |
|------|------|-------------|
| AUTH002 | 401 | Token missing, expired, or invalid |
| AUTH003 | 403 | Insufficient permissions, not a chat participant |
| NOT_FOUND | 404 | Chat not found |
| VALIDATION_ERROR | 400 | Invalid request body or params |

---

## 5. TypeScript Types

```typescript
// Notification
interface NotificationItem {
  notificationId: string;
  type: string;
  title: string;
  body: string;
  data: Record<string, unknown>;
  priority: string;
  readAt: string | null;
  createdAt: string;
}

interface NotificationsResponse {
  items: NotificationItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
  unreadCount: number;
}

// Chat
interface InitChatResponse {
  chatId: string;
  wsToken: string;
  existing: boolean;
}

interface ChatMessage {
  messageId: string;
  senderId: string;
  text: string;
  attachments: string[];
  createdAt: string;
}
```

---

## 6. WebSocket / Socket.io (Future)

The `wsToken` from `POST /api/chat/init` is intended for WebSocket/Socket.io auth. When Socket.io is implemented:

1. Connect with `wsToken` in query or auth header.
2. Join room by `chatId`.
3. Emit `chat:message` with `{ text, attachments? }`.
4. Receive `chat:message` broadcast for new messages.

Currently, use `POST /api/chat/{chatId}/messages` for sending messages via REST.
