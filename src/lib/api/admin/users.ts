import { api } from "../client";
import type { PaginatedResponse, Role, UserStatus } from "../../../types/backend";

export interface AdminUserListItem {
  userId: string;
  email: string;
  phone: string;
  role: Role;
  status: UserStatus;
  profile: Record<string, any>;
  verification: Record<string, any>;
  createdAt: string;
}

export async function listUsers(
  token: string,
  params?: {
    role?: Role;
    status?: UserStatus;
    search?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<AdminUserListItem>>("/api/admin/users", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getUser(token: string, userId: string) {
  return await api.get<any>(`/api/admin/users/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateUser(token: string, userId: string, data: any) {
  return await api.put<any>(`/api/admin/users/${userId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateUserStatus(
  token: string,
  userId: string,
  status: UserStatus,
  reason?: string
) {
  return await api.patch<any>(
    `/api/admin/users/${userId}/status`,
    { status, reason },
    { headers: { Authorization: `Bearer ${token}` } }
  );
}

export async function impersonateUser(token: string, userId: string) {
  return await api.post<any>(`/api/admin/users/${userId}/impersonate`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
