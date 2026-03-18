# Frontend Integration Guide — Phase 10

**Phase:** File Management  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers file upload, delete, list, and content/thumbnail streaming. All routes require **Bearer token**.

---

## 1. Base URL & Headers

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Content-Type:** `multipart/form-data` for upload; `application/json` for others
- **Authorization:** `Bearer <access_token>` — required for all endpoints

---

## 2. Upload (§10.1)

Upload a file. Returns `fileId`, `url`, `thumbnail` (for images), `size`, `mimeType`.

```http
POST /api/files/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| file | File | Yes | The file to upload |
| type | string | Yes | `image`, `document`, or `video` |
| folder | string | Yes | `profile`, `portfolio`, `documents`, or `chat` |

**Allowed extensions:**
- **image:** jpg, jpeg, png, gif, webp
- **document:** pdf, doc, docx
- **video:** mp4, webm

**Max size:** 10MB

**Response (201):**

```json
{
  "success": true,
  "data": {
    "fileId": "FILE1234567890ABC",
    "url": "/api/files/FILE1234567890ABC/content",
    "thumbnail": "/api/files/FILE1234567890ABC/thumbnail",
    "size": 45678,
    "mimeType": "image/png"
  },
  "message": "File uploaded"
}
```

- **url:** Path to stream file content. Prepend base URL: `{baseUrl}{url}`
- **thumbnail:** Only for images. Prepend base URL for thumbnail URL.

---

## 3. Delete (§10.2)

Delete a file. Verifies ownership.

```http
DELETE /api/files/{fileId}
Authorization: Bearer <token>
```

**Response (200):**

```json
{
  "success": true,
  "message": "File deleted"
}
```

---

## 4. List Files (§10.3)

List file metadata for the current user.

```http
GET /api/files?folder=profile&type=image&page=1&limit=20
Authorization: Bearer <token>
```

| Query | Type | Description |
|-------|------|-------------|
| folder | string | Filter: profile, portfolio, documents, chat |
| type | string | Filter: image, document, video |
| page | number | Page number (default 1) |
| limit | number | Items per page (default 20, max 100) |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "fileId": "FILE1234567890ABC",
        "folder": "profile",
        "type": "image",
        "url": "/api/files/FILE1234567890ABC/content",
        "thumbnail": "/api/files/FILE1234567890ABC/thumbnail",
        "size": 45678,
        "mimeType": "image/png",
        "originalFilename": "avatar.png",
        "createdAt": "2025-03-14T10:00:00.000Z"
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

## 5. Get File Content

Stream file content. Requires auth and ownership.

```http
GET /api/files/{fileId}/content
Authorization: Bearer <token>
```

Returns the raw file bytes with appropriate `Content-Type` and `Content-Disposition` headers.

**Use case:** Display image, download PDF, etc. Prepend base URL: `GET {baseUrl}/api/files/{fileId}/content` with `Authorization` header.

---

## 6. Get Thumbnail

Stream thumbnail (images only). Requires auth and ownership.

```http
GET /api/files/{fileId}/thumbnail
Authorization: Bearer <token>
```

Returns thumbnail bytes. 404 if thumbnail not available (e.g. non-image or generation failed).

---

## 7. Error Format

All errors follow Spec §14.2:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "File exceeds maximum size (10MB)",
    "details": null,
    "traceId": "req-xyz"
  }
}
```

| Code | HTTP | Description |
|------|------|-------------|
| AUTH002 | 401 | Token missing or invalid |
| AUTH003 | 403 | Cannot access/delete this file |
| NOT_FOUND | 404 | File not found |
| VALIDATION_ERROR | 400 | Invalid type, folder, extension, size, or empty file |

---

## 8. TypeScript Types

```typescript
interface UploadResponse {
  fileId: string;
  url: string;
  thumbnail: string | null;
  size: number;
  mimeType: string;
}

interface FileItem {
  fileId: string;
  folder: string;
  type: "image" | "document" | "video";
  url: string;
  thumbnail: string | null;
  size: number;
  mimeType: string;
  originalFilename: string;
  createdAt: string;
}

// Upload with FormData
const formData = new FormData();
formData.append("file", fileBlob);
formData.append("type", "image");
formData.append("folder", "profile");

const res = await fetch(`${baseUrl}/api/files/upload`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: formData,
});
```

---

## 9. Integration Points

- **Profile photo:** Upload to `folder=profile`, use returned `url` in `PUT /api/user/profile` (profilePhoto, profilePhotoThumbnail).
- **Portfolio:** Upload to `folder=portfolio`, add URL to SubscriberProfile.portfolio.images.
- **Booking requirements:** Upload to `folder=documents`, pass URL in booking creation.
- **Chat attachments:** Upload to `folder=chat`, pass URL in message attachments.
