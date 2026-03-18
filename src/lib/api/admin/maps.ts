import { api } from "../client";

export interface GeocodeResponse {
  lat: number;
  lng: number;
  formattedAddress: string;
}

export async function geocodeAddress(address: string) {
  return await api.get<GeocodeResponse>("/api/integrations/maps/geocode", {
    params: { address }
  });
}

export interface DistanceResponse {
  distanceKm: number;
  durationMinutes: number;
}

export async function getDistance(
  originLat: number,
  originLng: number,
  destLat: number,
  destLng: number
) {
  return await api.get<DistanceResponse>("/api/integrations/maps/distance", {
    params: { originLat, originLng, destLat, destLng }
  });
}
