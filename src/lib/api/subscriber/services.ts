import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface CreateServicePayload {
  category: string;
  subCategory: string;
  serviceName: string;
  description: string;
  pricing: {
    pricingModel: string;
    basePrice: number;
    currency: string;
  };
  duration: { min: number; max: number };
}

export async function listMyServices(token: string, platform?: Platform) {
  return await api.get<any[]>("/api/subscriber/services", {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function createService(token: string, data: CreateServicePayload, platform?: Platform) {
  return await api.post<any>("/api/subscriber/services", data, {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function updateService(
  token: string,
  serviceId: string,
  data: Partial<CreateServicePayload> & { status?: "active" | "inactive" | "deleted" },
  platform?: Platform
) {
  return await api.put<any>(`/api/subscriber/services/${serviceId}`, data, {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}
