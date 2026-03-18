import { api } from "../client";
import type { PaginatedResponse, Platform } from "../../../types/backend";

export async function listSubscriberBookings(
  token: string,
  params?: { platform?: Platform; status?: string; page?: number; limit?: number }
) {
  return await api.get<PaginatedResponse<any>>("/api/subscriber/bookings", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function bookingAction(
  token: string,
  bookingId: string,
  data: {
    action: "confirm" | "reject" | "complete" | "start" | "reschedule";
    reason?: string;
    rescheduleData?: { newDate: string; newTime: string };
  },
  platform?: Platform
) {
  return await api.put<any>(`/api/subscriber/bookings/${bookingId}/action`, data, {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}
