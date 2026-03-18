import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface PlanData {
  platform: Platform;
  planName: string;
  description: string;
  pricing: { amount: number; currency: string; interval: string };
  features: Record<string, any>;
  limitations: Record<string, any>;
  status: string;
  isPopular: boolean;
  isRecommended: boolean;
  displayOrder: number;
}

export async function listPlans(token: string, params?: { platform?: Platform; status?: string }) {
  return await api.get<any>("/api/admin/plans", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createPlan(token: string, data: PlanData) {
  return await api.post<any>("/api/admin/plans", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updatePlan(token: string, planId: string, data: Partial<PlanData>) {
  return await api.put<any>(`/api/admin/plans/${planId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function deletePlan(token: string, planId: string) {
  return await api.delete<any>(`/api/admin/plans/${planId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updatePlanStatus(
  token: string,
  planId: string,
  data: { status: "active" | "inactive" }
) {
  return await api.patch<any>(`/api/admin/plans/${planId}/status`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
