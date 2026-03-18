import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface AdminStaffListItem {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin?: string;
  platforms?: string[];
}

export interface AdminStaffListResponse {
  staff: AdminStaffListItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export async function listStaff(
  token: string,
  params?: { role?: string; status?: string; page?: number; limit?: number },
) {
  return await api.get<AdminStaffListResponse>("/api/admin/staff", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createStaff(
  token: string,
  data: {
    email: string;
    name: string;
    role: string;
    platforms?: Platform[] | string[];
    temporaryPassword?: string;
    phone?: string;
  },
) {
  return await api.post<any>("/api/admin/staff", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateStaff(
  token: string,
  staffId: string,
  data: { role?: string; platforms?: string[]; status?: string },
) {
  return await api.patch<any>(`/api/admin/staff/${staffId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
