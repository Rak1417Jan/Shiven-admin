import { api } from "../client";

export interface DropdownCategory {
  id: string;
  categoryId: string;
  name: string;
  platform: string;
  itemCount?: number;
  updatedAt?: string;
}

export interface DropdownItem {
  id: string;
  label: string;
  value: string;
  order?: number;
}

export interface DropdownsListResponse {
  items?: DropdownCategory[];
  categories?: DropdownCategory[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listDropdowns(token: string, params?: { page?: number; limit?: number }) {
  return await api.get<DropdownsListResponse>("/api/admin/dropdowns", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createDropdownCategory(
  token: string,
  data: { categoryId: string; name: string; platform?: string }
) {
  return await api.post<any>("/api/admin/dropdowns", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getDropdownItems(token: string, categoryId: string) {
  return await api.get<{ items?: DropdownItem[] }>(`/api/admin/dropdowns/${categoryId}/items`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function addDropdownItem(
  token: string,
  categoryId: string,
  data: { label: string; value: string; order?: number }
) {
  return await api.post<any>(`/api/admin/dropdowns/${categoryId}/items`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateDropdownItem(
  token: string,
  itemId: string,
  data: { label?: string; value?: string; order?: number }
) {
  return await api.patch<any>(`/api/admin/dropdowns/items/${itemId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
