import { api } from "../client";
import type { Platform } from "../../../types/backend";

export type AnalyticsEvent =
  | "page_view"
  | "search"
  | "service_view"
  | "booking_started"
  | "booking_completed"
  | "payment_completed"
  | "review_submitted"
  | "signup"
  | "login";

export interface TrackEventBody {
  event: AnalyticsEvent;
  properties?: Record<string, unknown>;
  timestamp?: string;
  sessionId?: string;
}

export async function trackMyEvent(token: string, data: TrackEventBody) {
  return await api.post<any>("/api/analytics/track/me", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface AdminTrackEventBody extends TrackEventBody {
  userId?: string;
}

export async function trackUserEvent(token: string, data: AdminTrackEventBody) {
  return await api.post<any>("/api/analytics/track", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface RevenueReport {
  summary: { totalRevenue: number; transactionCount: number };
  chartData: Array<{ date?: string; week?: string; month?: string; amount: number }>;
  from: string;
  to: string;
}

export async function getRevenueReport(
  token: string,
  params?: {
    from?: string;
    to?: string;
    groupBy?: "day" | "week" | "month";
    platform?: Platform;
  }
) {
  return await api.get<RevenueReport>("/api/reports/revenue", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface RevenueBreakdown {
  summary: {
    totalRevenue: number;
    commissions: number;
    subscriptions: number;
    retail: number;
    walletAdds?: number;
  };
  from: string;
  to: string;
}

export async function getRevenueBreakdown(
  token: string,
  params?: {
    from?: string;
    to?: string;
    groupBy?: "day" | "week" | "month";
    platform?: Platform;
  }
) {
  return await api.get<RevenueBreakdown>("/api/reports/revenue/breakdown", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface UsersReport {
  summary: { totalUsers: number; newInPeriod: number };
  growthData: Array<{ date: string; count: number }>;
  demographics: { byRole: Record<string, number>; byGender: Record<string, number> };
  from: string;
  to: string;
}

export async function getUsersReport(
  token: string,
  params?: {
    from?: string;
    to?: string;
    groupBy?: "day" | "week" | "month";
  }
) {
  return await api.get<UsersReport>("/api/reports/users", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface BookingsReport {
  summary: { totalBookings: number; completed: number; cancelled: number; cancellationRate: number };
  popularServices: Array<{ serviceId: string; count: number }>;
  from: string;
  to: string;
}

export async function getBookingsReport(
  token: string,
  params?: {
    from?: string;
    to?: string;
    platform?: Platform;
  }
) {
  return await api.get<BookingsReport>("/api/reports/bookings", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}
