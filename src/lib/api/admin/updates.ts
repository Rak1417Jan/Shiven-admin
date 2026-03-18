import { api } from "../client";

export interface UpdateItem {
  id: string;
  updateId?: string;
  title: string;
  body?: string;
  version?: string;
  platform?: string;
  publishedAt?: string;
  createdAt?: string;
}

export interface UpdatesListResponse {
  items?: UpdateItem[];
  updates?: UpdateItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listUpdates(
  token: string,
  params?: { platform?: string; page?: number; limit?: number }
) {
  return await api.get<UpdatesListResponse>("/api/admin/updates", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createUpdate(
  token: string,
  data: { title: string; body?: string; version?: string; platform?: string }
) {
  return await api.post<any>("/api/admin/updates", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
