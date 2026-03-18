import { api } from "../client";

export async function findNearbyHandymen(
  lat: number,
  lng: number,
  radius?: number,
  serviceType?: string,
  limit?: number
) {
  return await api.get<any>("/api/handyman/nearby", {
    params: { lat, lng, radius, serviceType, limit }
  });
}

export interface HandymanEmergencyRequest {
  serviceType: string;
  issue: string;
  location: { lat: number; lng: number; address?: string };
  priority?: string;
}

export async function createEmergencyBooking(token: string, data: HandymanEmergencyRequest) {
  return await api.post<any>("/api/handyman/emergency", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function getMaterialEstimate(serviceId: string, items: Array<{ item: string; quantity: number }>) {
  return await api.post<any>("/api/handyman/material-estimate", { serviceId, items });
}
