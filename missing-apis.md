# Missing Backend APIs for Admin Frontend

This file tracks backend API endpoints required by the admin frontend. **All listed APIs have been implemented.**

## Legend
- **Location**: page or component needing the API
- **Need**: what the UI must do
- **Endpoint**: implemented backend route & method

---

## Dashboard

- **Location**: `DashboardPage` — Pending Verifications widget  
  **Need**: List pending subscriber/provider verification requests with name, platform, registered date, documents status, and actions to approve/reject/view.  
  **Endpoints**:  
  - `GET /api/admin/subscribers/pending-verifications` — list with pagination and filters  
  - `POST /api/admin/subscribers/{subscriberId}/verify` — approve verification  
  - `POST /api/admin/subscribers/{subscriberId}/reject` — reject verification with reason  

## Bookings

- **Location**: `BookingsPage` — View Conversation action  
  **Need**: Allow admins to open the chat/conversation related to a specific booking for moderation/support.  
  **Endpoint**:  
  - `GET /api/admin/bookings/{bookingId}/conversation` — paginated list of messages between customer and provider  

- **Location**: `BookingsPage` — View Service Report action  
  **Need**: Allow admins to open the post-service report or session summary attached to a booking.  
  **Endpoint**:  
  - `GET /api/admin/bookings/{bookingId}/report` — detailed service report including notes, outcomes, attachments  

## System actions (Dashboard quick actions)

- **Location**: `DashboardPage` — Send Broadcast Notification CTA  
  **Need**: Trigger creating/sending a broadcast notification to selected user segments from the dashboard shortcut.  
  **Endpoint**:  
  - `POST /api/admin/notifications/broadcast` — create & send a broadcast message  

- **Location**: `DashboardPage` — Run System Backup CTA  
  **Need**: Trigger a backend job that performs a full system backup and returns job status.  
  **Endpoints**:  
  - `POST /api/admin/system/backup` — start backup job and return job id  
  - `GET /api/admin/system/backup/{jobId}` — check backup job status  

- **Location**: `DashboardPage` — Clear Cache CTA  
  **Need**: Allow admins to clear application caches (Redis and in-memory) from the dashboard.  
  **Endpoint**:  
  - `POST /api/admin/system/cache/clear?scope=all|redis|in-memory` — clear caches  

## Revenue & Analytics

- **Location**: `RevenueOverviewPage` — Provider commissions, subscription revenue, retail sales cards  
  **Need**: Show split of revenue by source (provider commissions, subscriptions, retail) instead of only aggregated revenue.  
  **Endpoint**:  
  - `GET /api/reports/revenue/breakdown?from=&to=&groupBy=&platform=` — returns breakdown by category  

## Subscribers

- **Location**: `SubscribersPage` — Subscriber detail "Manage" flow  
  **Need**: Open a detailed subscriber profile view with full KYC, documents, and history.  
  **Endpoint**:  
  - `GET /api/admin/subscribers/{subscriberId}` — detailed subscriber profile including documents and verification trail  

## Notifications & CRM

- **Location**: `NotificationsPage` — advanced audience targeting  
  **Need**: Create notification campaigns for complex segments (by platform, location, activity).  
  **Endpoint**:  
  - `POST /api/admin/notifications/campaigns` — create a campaign with segment definition and channels  

- **Location**: `CustomerEnquiriesPage` — View Details / Mark as Replied / Close Enquiry  
  **Need**: List and update website/customer enquiries from the CRM module via backend.  
  **Endpoints**:  
  - `GET /api/admin/enquiries` — paginated list with filters  
  - `GET /api/admin/enquiries/{enquiryId}` — enquiry detail  
  - `PATCH /api/admin/enquiries/{enquiryId}` — update status (replied, closed)  

- **Location**: `CustomerSupportTicketsPage` — Assign Staff / Change Status / Close Ticket  
  **Need**: Manage customer support tickets with assignment and status changes via backend.  
  **Endpoints**:  
  - `GET /api/admin/support-tickets` — list tickets  
  - `POST /api/admin/support-tickets` — create ticket on behalf of user  
  - `PATCH /api/admin/support-tickets/{ticketId}` — update status, assignee, notes  

---

# Admin Missing APIs — Complete Request/Response Guide

All endpoints require **Bearer token** (admin or superAdmin role). Base URL: `/api`.

---

## 1. Pending Verifications

### GET /api/admin/subscribers/pending-verifications

**Query params:** `platform` (optional), `page` (default 1), `limit` (default 20)

**Response 200:**
```json
{
  "success": true,
  "data": {
    "subscribers": [
      {
        "subscriberId": "SUB123",
        "platform": "astrology",
        "businessProfile": { "businessName": "..." },
        "verification": { "status": "pending", "documents": [] },
        "registeredAt": "2025-03-14T10:00:00",
        "name": "John Doe"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 5,
      "totalPages": 1
    }
  }
}
```

---

### POST /api/admin/subscribers/{subscriberId}/verify

**Request body:**
```json
{
  "status": "verified",
  "verificationLevel": "full",
  "badges": ["verified_provider"],
  "notes": "Documents verified"
}
```

**Response 200:**
```json
{
  "success": true,
  "data": {
    "subscriberId": "SUB123",
    "verificationStatus": "verified",
    "badges": ["verified_provider"]
  },
  "message": "Subscriber verified"
}
```

---

### POST /api/admin/subscribers/{subscriberId}/reject

**Request body:**
```json
{
  "reason": "Documents unclear or expired"
}
```

**Response 200:**
```json
{
  "success": true,
  "data": {
    "subscriberId": "SUB123",
    "verificationStatus": "rejected",
    "badges": []
  },
  "message": "Verification rejected"
}
```

---

## 2. Subscriber Detail

### GET /api/admin/subscribers/{subscriberId}

**Response 200:**
```json
{
  "success": true,
  "data": {
    "subscriberId": "SUB123",
    "platform": "astrology",
    "businessProfile": {},
    "specialization": {},
    "services": [],
    "availability": {},
    "portfolio": {},
    "stats": {},
    "subscription": {},
    "verification": {},
    "settings": {},
    "createdAt": "...",
    "updatedAt": "...",
    "user": {
      "userId": "USR123",
      "email": "...",
      "phone": "...",
      "role": "subscriber",
      "status": "active",
      "profile": {}
    }
  }
}
```

---

## 3. Booking Conversation

### GET /api/admin/bookings/{bookingId}/conversation

**Query params:** `page` (default 1), `limit` (default 50)

**Response 200:**
```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "messageId": "MSG123",
        "senderId": "userId",
        "text": "Hello",
        "attachments": [],
        "createdAt": "2025-03-14T10:00:00"
      }
    ],
    "chatId": "CHAT123",
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 10,
      "totalPages": 1
    }
  }
}
```

---

## 4. Booking Report

### GET /api/admin/bookings/{bookingId}/report

**Response 200:**
```json
{
  "success": true,
  "data": {
    "bookingId": "BKG123",
    "status": "completed",
    "feedback": { "rating": 5, "notes": "..." },
    "requirements": {},
    "metadata": { "adminNotes": "..." },
    "timeline": [],
    "completedAt": "2025-03-14T12:00:00"
  }
}
```

---

## 5. Broadcast Notification

### POST /api/admin/notifications/broadcast

**Request body:**
```json
{
  "audience": "all",
  "channels": ["push", "email"],
  "title": "Important Update",
  "body": "Please check your account.",
  "data": { "type": "announcement" },
  "platform": "astrology"
}
```

- `audience`: `all` | `customers` | `subscribers`
- `channels`: `["push", "email", "sms"]`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "sent": 150,
    "audience": "all",
    "channels": ["push", "email"]
  },
  "message": "Broadcast sent"
}
```

---

## 6. Notification Campaigns

### POST /api/admin/notifications/campaigns

**Request body:**
```json
{
  "audience": "all",
  "platform": "astrology",
  "channels": ["push", "email"],
  "title": "Campaign Title",
  "body": "Campaign message",
  "data": {}
}
```

**Response 200:**
```json
{
  "success": true,
  "data": {
    "sent": 100,
    "audience": "all",
    "channels": ["push", "email"]
  },
  "message": "Campaign created"
}
```

---

## 7. System Backup

### POST /api/admin/system/backup

**Response 200:**
```json
{
  "success": true,
  "data": {
    "jobId": "BKP123",
    "status": "running"
  },
  "message": "Backup started"
}
```

---

### GET /api/admin/system/backup/{jobId}

**Response 200:**
```json
{
  "success": true,
  "data": {
    "status": "running",
    "startedAt": "2025-03-14T10:00:00"
  }
}
```

---

## 8. Clear Cache

### POST /api/admin/system/cache/clear

**Query params:** `scope` = `all` | `redis` | `in-memory` (default: all)

**Response 200:**
```json
{
  "success": true,
  "data": {
    "cleared": ["redis"],
    "scope": "all"
  },
  "message": "Cache cleared"
}
```

---

## 9. Revenue Breakdown

### GET /api/reports/revenue/breakdown

**Query params:** `from`, `to` (ISO dates), `groupBy` (day/week/month), `platform`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalRevenue": 50000,
      "commissions": 5000,
      "subscriptions": 10000,
      "retail": 35000,
      "walletAdds": 5000
    },
    "from": "2025-03-01T00:00:00",
    "to": "2025-03-14T23:59:59"
  }
}
```

---

## 10. Enquiries

### GET /api/admin/enquiries

**Query params:** `status`, `type`, `page`, `limit`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "enquiries": [
      {
        "queryId": "QRY123",
        "userId": "USR123",
        "type": "general",
        "subject": "Question about...",
        "status": "open",
        "createdAt": "2025-03-14T10:00:00"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 5,
      "totalPages": 1
    }
  }
}
```

---

### GET /api/admin/enquiries/{enquiryId}

**Response 200:**
```json
{
  "success": true,
  "data": {
    "queryId": "QRY123",
    "userId": "USR123",
    "type": "general",
    "subject": "...",
    "message": "...",
    "status": "open",
    "replies": [],
    "attachments": [],
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

### PATCH /api/admin/enquiries/{enquiryId}

**Request body:**
```json
{
  "status": "answered",
  "reply": {
    "text": "Thank you for your enquiry. We have resolved this.",
    "adminId": "USR_ADMIN"
  }
}
```

- `status`: `open` | `answered` | `closed`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "queryId": "QRY123",
    "status": "answered"
  },
  "message": "Enquiry updated"
}
```

---

## 11. Support Tickets

### GET /api/admin/support-tickets

**Query params:** `status`, `assigneeId`, `page`, `limit`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "tickets": [
      {
        "ticketId": "TKT123",
        "userId": "USR123",
        "subject": "Billing issue",
        "status": "open",
        "assigneeId": null,
        "createdAt": "2025-03-14T10:00:00"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 5,
      "totalPages": 1
    }
  }
}
```

---

### POST /api/admin/support-tickets

**Request body:**
```json
{
  "userId": "USR123",
  "subject": "Billing issue",
  "description": "Customer cannot access payment history.",
  "priority": "medium",
  "category": "billing"
}
```

**Response 201:**
```json
{
  "success": true,
  "data": {
    "ticketId": "TKT123",
    "status": "open"
  },
  "message": "Ticket created"
}
```

---

### PATCH /api/admin/support-tickets/{ticketId}

**Request body:**
```json
{
  "status": "in_progress",
  "assigneeId": "USR_ADMIN",
  "notes": [
    { "text": "Assigned to support team", "adminId": "USR_ADMIN" }
  ]
}
```

- `status`: `open` | `in_progress` | `resolved` | `closed`

**Response 200:**
```json
{
  "success": true,
  "data": {
    "ticketId": "TKT123",
    "status": "in_progress",
    "assigneeId": "USR_ADMIN"
  },
  "message": "Ticket updated"
}
```

---

## Error Responses

All errors follow Spec §14.2:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Subscriber not found",
    "details": null,
    "traceId": "uuid"
  }
}
```

Common HTTP status codes: `400` (bad request), `401` (unauthorized), `403` (forbidden), `404` (not found), `422` (validation error).
