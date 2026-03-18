# Frontend Integration Guide — Phase 7

**Phase:** Platform-Specific APIs  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers the platform-specific APIs: **Astrology**, **Vastu**, **Poojari**, and **Handyman**. Most routes are public; Handyman emergency and nearby require auth where noted.

---

## 1. Base URL & Headers

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Content-Type:** `application/json`
- **Authorization:** `Bearer <access_token>` — required only for Handyman emergency booking

---

## 2. Astrology (§7.1)

### 2.1 Generate Kundli

```http
POST /api/astrology/kundli/generate
```

**Request body:**

```json
{
  "name": "Rajesh Kumar",
  "dateOfBirth": "1990-01-15",
  "timeOfBirth": "14:30",
  "placeOfBirth": "Mumbai",
  "latitude": 19.0760,
  "longitude": 72.8777,
  "timezone": "Asia/Kolkata",
  "ayanamsa": "Lahiri",
  "language": "en"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Person's name |
| dateOfBirth | string | Yes | YYYY-MM-DD |
| timeOfBirth | string | Yes | HH:MM (24h) |
| placeOfBirth | string | Yes | City/place name |
| latitude, longitude | number | No | Coordinates for accurate chart |
| timezone | string | No | Default Asia/Kolkata |
| ayanamsa | string | No | Default Lahiri |
| language | string | No | Default en |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "kundliId": "KUN123456",
    "pdfUrl": "/reports/KUN123456.pdf",
    "chart": {
      "ascendant": "Libra",
      "planets": [{ "name": "Sun", "house": 7, "sign": "Libra", "degree": 15.5, "nakshatra": "Swati" }],
      "houses": [{ "house": 1, "sign": "Aries", "lord": "Mars" }],
      "nakshatra": "Chitra"
    },
    "predictions": { "general": "...", "career": "...", "health": "...", "finance": "..." }
  }
}
```

---

### 2.2 Kundli Match (Guna Milan)

```http
POST /api/astrology/match
```

**Request body:**

```json
{
  "person1": { "name": "Rajesh", "dob": "1990-01-15", "tob": "14:30", "pob": "Mumbai" },
  "person2": { "name": "Priya", "dob": "1992-05-20", "tob": "10:00", "pob": "Delhi" }
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "matchId": "MAT123",
    "gunaMilan": { "total": 28, "max": 36, "percentage": 78, "categories": {} },
    "manglik": { "person1": false, "person2": false, "remedy": null },
    "compatibility": "Good"
  }
}
```

---

### 2.3 Get Panchang

```http
GET /api/astrology/panchang?date=2026-03-15&location=Mumbai
```

**Query params:**
- `date`: YYYY-MM-DD (required)
- `location`: City or place name (required)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "date": "2026-03-15",
    "location": "Mumbai",
    "tithi": "Shukla Paksha Dwadashi",
    "nakshatra": "Uttara Phalguni",
    "yoga": "Siddha",
    "sunrise": "06:15",
    "sunset": "18:30",
    "rahukalam": "10:30-12:00",
    "abhijitMuhurat": "11:45-12:30"
  }
}
```

---

### 2.4 Get Muhurat

```http
GET /api/astrology/muhurat?date=2026-03-15&purpose=marriage&location=Mumbai
```

**Query params:**
- `date`: YYYY-MM-DD (required)
- `purpose`: marriage | grihaPravesh | business | travel | education | general (required)
- `location`: City or place name (required)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "date": "2026-03-15",
    "purpose": "marriage",
    "auspiciousTimings": [
      { "name": "Abhijit Muhurat", "start": "11:45", "end": "12:30", "duration": "45 min" }
    ],
    "inauspiciousTimings": [{ "name": "Rahu Kalam", "start": "10:30", "end": "12:00" }]
  }
}
```

---

## 3. Vastu (§7.2)

### 3.1 Analyze Property

```http
POST /api/vastu/analyze
```

**Request body:**

```json
{
  "propertyType": "residential",
  "address": "123 Main St, Mumbai",
  "floorPlan": "url_or_base64",
  "facing": "east",
  "rooms": {},
  "measurements": {}
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "analysisId": "VAS123456",
    "overallScore": 72,
    "strengths": ["Main entrance in favorable direction"],
    "weaknesses": ["Toilet in north-east quadrant"],
    "remedies": ["Place pyramid in north-east"],
    "reportUrl": "/reports/vastu/VAS123456.pdf"
  }
}
```

---

### 3.2 Direction Analysis

```http
GET /api/vastu/direction?lat=19.0760&lng=72.8777&facing=east
```

**Query params:**
- `lat`, `lng`: Coordinates (required)
- `facing`: Main entrance facing direction (required)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "latitude": 19.076,
    "longitude": 72.8777,
    "facing": "east",
    "analysis": {
      "mainEntrance": "Favorable direction",
      "bedroom": "North or east recommended",
      "kitchen": "South-east ideal"
    },
    "recommendations": []
  }
}
```

---

## 4. Poojari (§7.3)

### 4.1 List Poojas

```http
GET /api/poojari/poojas
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "poojas": [
      {
        "poojaId": "POO001",
        "category": "daily-worship",
        "name": "Daily Puja",
        "description": "Regular daily worship at home",
        "materials": ["diya", "incense", "flowers", "camphor"],
        "duration": 30
      }
    ]
  }
}
```

---

### 4.2 Poojari Booking Extension

When creating a booking with `platform: "poojari"`, include Poojari-specific fields in `requirements`:

```json
{
  "platform": "poojari",
  "subscriberId": "SUB123",
  "serviceId": "SRV123",
  "scheduling": { "requestedDate": "2026-03-20", "requestedTime": "10:00" },
  "location": { "type": "site-visit", "addressId": "ADDR001" },
  "requirements": {
    "poojaType": "Satyanarayan Puja",
    "requiredMaterials": ["banana", "panchamrit", "flowers"],
    "materialArrangedBy": "subscriber",
    "priestCount": 2,
    "duration": 120,
    "auspiciousTiming": "10:00-12:00"
  }
}
```

Use `POST /api/bookings` as in Phase 4.

---

## 5. Handyman (§7.4)

### 5.1 Find Nearby Handymen

```http
GET /api/handyman/nearby?lat=19.0760&lng=72.8777&radius=10&serviceType=plumbing&limit=20
```

**Query params:**
- `lat`, `lng`: User location (required)
- `radius`: Search radius in km (default 10)
- `serviceType`: Optional filter (e.g. plumbing, electrical)
- `limit`: Max results (default 20)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "handymen": [
      {
        "subscriberId": "SUB123",
        "businessName": "Quick Fix Plumbing",
        "displayName": "Raj Plumber",
        "distanceKm": 2.5,
        "stats": { "averageRating": 4.5, "totalReviews": 50 },
        "platform": "handyman"
      }
    ],
    "total": 5
  }
}
```

---

### 5.2 Emergency Booking

**Requires:** Bearer token (customer)

```http
POST /api/handyman/emergency
Authorization: Bearer <token>
```

**Request body:**

```json
{
  "serviceType": "plumbing",
  "issue": "Pipe burst, water leaking",
  "location": {
    "lat": 19.0760,
    "lng": 72.8777,
    "address": "123 Main St, Mumbai"
  },
  "priority": "high"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "booking": { "bookingId": "HM123456", "status": "pending", "scheduling": {}, "createdAt": "..." },
    "message": "Emergency booking created",
    "escalation": false
  },
  "message": "Emergency booking created"
}
```

If no handymen available: `escalation: true`, `booking: null`.

---

### 5.3 Material Estimate

```http
POST /api/handyman/material-estimate
```

**Request body:**

```json
{
  "serviceId": "SRV123456",
  "items": [
    { "item": "pipe", "quantity": 2 },
    { "item": "tap", "quantity": 1 }
  ]
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "serviceId": "SRV123456",
    "totalEstimate": 600,
    "currency": "INR",
    "items": [
      { "item": "pipe", "quantity": 2, "unitRate": 150, "total": 300 },
      { "item": "tap", "quantity": 1, "unitRate": 300, "total": 300 }
    ]
  }
}
```

---

## 6. Error Format

All errors follow Spec §14.2:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [{ "field": "dateOfBirth", "message": "Invalid date format" }],
    "traceId": "optional"
  }
}
```

---

## 7. TypeScript Interfaces (Reference)

```typescript
// Astrology
interface KundliGenerateRequest {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  ayanamsa?: string;
  language?: string;
}

interface PersonForMatch {
  name: string;
  dob: string;
  tob: string;
  pob: string;
}

// Handyman
interface HandymanEmergencyRequest {
  serviceType: string;
  issue: string;
  location: { lat: number; lng: number; address?: string };
  priority?: string;
}
```
