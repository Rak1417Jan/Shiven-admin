import { api } from "../client";
import type { PaginatedResponse, Platform } from "../../../types/backend";

export interface CreateBookingPayload {
  platform: Platform;
  subscriberId: string;
  serviceId: string;
  scheduling: {
    requestedDate: string;
    requestedTime: string;
    timezone?: string;
    isFlexible?: boolean;
  };
  location: {
    type: "online" | "site-visit" | "phone";
    addressId?: string;
    meetingLink?: string;
    phoneNumber?: string;
  };
  requirements?: {
    description?: string;
    images?: string[];
    specialInstructions?: string;
    materialArrangedBy?: string;
  };
  paymentMethod?: string;
}

export async function createBooking(token: string, data: CreateBookingPayload) {
  return await api.post<any>("/api/bookings", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function listMyBookings(
  token: string,
  params?: {
    platform?: Platform;
    status?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<any>>("/api/bookings/user", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function getBooking(token: string, bookingId: string) {
  return await api.get<any>(`/api/bookings/${bookingId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function updateBookingStatus(
  token: string,
  bookingId: string,
  data: {
    action: "cancel" | "reschedule-request";
    reason: string;
    rescheduleData?: { newDate: string; newTime: string };
  }
) {
  return await api.put<any>(`/api/bookings/${bookingId}/status`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function trackBooking(token: string, bookingId: string) {
  return await api.get<any>(`/api/bookings/${bookingId}/track`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
