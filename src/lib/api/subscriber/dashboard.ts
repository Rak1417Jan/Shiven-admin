import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface SubscriberDashboardStats {
  totalBookings: number;
  completedBookings: number;
  pendingBookings: number;
  revenue: number;
  rating: number;
  totalReviews: number;
}

export async function getSubscriberDashboard(token: string, platform?: Platform) {
  return await api.get<SubscriberDashboardStats>("/api/subscriber/dashboard", {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}
