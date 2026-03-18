import { api } from "../client";
import type { PaginatedResponse, Platform } from "../../../types/backend";

export async function searchServices(
  params: {
    platform: Platform;
    query?: string;
    category?: string;
    subCategory?: string;
    location?: string;
    lat?: number;
    lng?: number;
    radius?: number;
    sort?: "price_asc" | "price_desc" | "rating" | "relevance";
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<any> & { facets: any }>("/api/services/search", { params });
}

export async function getServiceById(serviceId: string, platform?: Platform) {
  return await api.get<any>(`/api/services/${serviceId}`, {
    params: platform ? { platform } : undefined
  });
}

export async function getCategories(platform: Platform) {
  return await api.get<any[]>("/api/categories", {
    params: { platform }
  });
}
