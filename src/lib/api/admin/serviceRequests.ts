import { api } from "../client";

export interface ServiceRequestItem {
  id: string;
  requestId?: string;
  userId?: string;
  type?: string;
  subject?: string;
  status: string;
  createdAt?: string;
}

export interface ServiceRequestsListResponse {
  items?: ServiceRequestItem[];
  requests?: ServiceRequestItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listServiceRequests(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<ServiceRequestsListResponse>("/api/admin/service-requests", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
