# Frontend Integration Guide — Phase 12

**Phase:** Third-Party Integrations (Maps)  
**Backend version:** 1.0.0  
**Status:** Implemented  

This document covers maps geocode and distance APIs. These endpoints are **public** (no auth required).

---

## 1. Base URL & Headers

- **Base URL:** `http://localhost:8000/api` (or your deployment URL)
- **Content-Type:** `application/json`
- **Authorization:** Not required for maps endpoints

---

## 2. Geocode (§12.1.1)

Convert address to coordinates and formatted address.

```http
GET /api/integrations/maps/geocode?address=Mumbai, India
```

| Query | Type | Required | Description |
|-------|------|----------|-------------|
| address | string | Yes | Address string to geocode |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "lat": 19.0760,
    "lng": 72.8777,
    "formattedAddress": "Mumbai, Maharashtra, India"
  }
}
```

**Provider:** Uses Google Maps Geocoding if `GOOGLE_MAPS_API_KEY` is set; otherwise OpenStreetMap Nominatim (free).

---

## 3. Distance (§12.1.2)

Get distance and estimated duration between two points.

```http
GET /api/integrations/maps/distance?originLat=19.076&originLng=72.877&destLat=18.5204&destLng=73.8567
```

| Query | Type | Required | Description |
|-------|------|----------|-------------|
| originLat | number | Yes | Origin latitude |
| originLng | number | Yes | Origin longitude |
| destLat | number | Yes | Destination latitude |
| destLng | number | Yes | Destination longitude |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "distanceKm": 119.5,
    "durationMinutes": 179.3
  }
}
```

**Provider:** Uses Google Distance Matrix if API key set; otherwise haversine straight-line distance with estimated duration (~40 km/h).

---

## 4. Error Format

```json
{
  "success": false,
  "error": {
    "code": "GEOCODE_ERROR",
    "message": "No results",
    "details": null,
    "traceId": "req-xyz"
  }
}
```

| Code | HTTP | Description |
|------|------|-------------|
| GEOCODE_ERROR | 400 | Geocoding failed (invalid address, no results) |
| DISTANCE_ERROR | 400 | Distance calculation failed |

---

## 5. TypeScript Types

```typescript
interface GeocodeResponse {
  lat: number;
  lng: number;
  formattedAddress: string;
}

interface DistanceResponse {
  distanceKm: number;
  durationMinutes: number;
}

// Usage
const geocode = async (address: string) => {
  const res = await fetch(
    `${baseUrl}/api/integrations/maps/geocode?address=${encodeURIComponent(address)}`
  );
  const json = await res.json();
  return json.data as GeocodeResponse;
};

const getDistance = async (
  origin: { lat: number; lng: number },
  dest: { lat: number; lng: number }
) => {
  const params = new URLSearchParams({
    originLat: String(origin.lat),
    originLng: String(origin.lng),
    destLat: String(dest.lat),
    destLng: String(dest.lng),
  });
  const res = await fetch(
    `${baseUrl}/api/integrations/maps/distance?${params}`
  );
  const json = await res.json();
  return json.data as DistanceResponse;
};
```

---

## 6. Configuration

- **Env:** `GOOGLE_MAPS_API_KEY` — optional; enables Google Maps APIs
- **SystemConfig:** `google_maps_api_key` — can be set via admin for runtime config
- When no API key: Nominatim (geocode) and haversine (distance) are used as fallback
