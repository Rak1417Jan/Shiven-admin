import { api } from "../client";

export interface PanchangEntityItem {
  id: string;
  name?: string;
  type?: string;
  updatedAt?: string;
}

export interface PanchangEntitiesResponse {
  items?: PanchangEntityItem[];
  entities?: PanchangEntityItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listPanchangEntities(
  token: string,
  params?: { type?: string; page?: number; limit?: number }
) {
  return await api.get<PanchangEntitiesResponse>("/api/admin/panchang/entities", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
