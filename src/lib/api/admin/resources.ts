import { api } from "../client";

export interface ResourceItem {
  id: string;
  resourceId?: string;
  title: string;
  type?: string;
  url?: string;
  platform?: string;
  updatedAt?: string;
}

export interface ResourcesListResponse {
  items?: ResourceItem[];
  resources?: ResourceItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listResources(
  token: string,
  params?: { type?: string; platform?: string; page?: number; limit?: number }
) {
  return await api.get<ResourcesListResponse>("/api/admin/resources", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
