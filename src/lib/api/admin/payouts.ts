import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

export async function listPayouts(
  token: string,
  params?: {
    status?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<any>>("/api/admin/payouts", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function approvePayout(
  token: string,
  payoutId: string,
  data: {
    approved: boolean;
    notes?: string;
    processedBy?: string;
  }
) {
  return await api.post<any>(`/api/admin/payouts/${payoutId}/approve`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function rejectPayout(
  token: string,
  payoutId: string,
  data: { reason: string }
) {
  return await api.post<any>(`/api/admin/payouts/${payoutId}/reject`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
