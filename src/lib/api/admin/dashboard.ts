import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface DashboardSummary {
  totalUsers: number;
  totalSubscribers: number;
  totalCustomers: number;
  totalBookings: number;
  totalRevenue: number;
  platformCommission: number;
  averageRating: number;
}

export interface DashboardData {
  summary: DashboardSummary;
  platforms: any[];
  trends: any;
  recentActivities: {
    actionType: string;
    targetType: string;
    timestamp: string;
  }[];
  pendingVerifications: number;
  systemHealth: { database: string; redis: string };
}

export async function getDashboard(
  token: string,
  params?: { platform?: Platform; period?: string }
) {
  return await api.get<DashboardData>("/api/admin/dashboard", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
