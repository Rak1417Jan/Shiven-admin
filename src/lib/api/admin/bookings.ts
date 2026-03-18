import { api } from "../client";
import type { PaginatedResponse, Platform, BookingStatus } from "../../../types/backend";

export interface AdminBookingListItem {
  bookingId: string;
  platform: Platform;
  status: BookingStatus;
  pricing: Record<string, any>;
  createdAt: string;
}

export async function listBookings(
  token: string,
  params?: {
    platform?: Platform;
    status?: BookingStatus;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<AdminBookingListItem>>("/api/admin/bookings", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateBooking(
  token: string,
  bookingId: string,
  data: {
    status?: BookingStatus;
    pricing?: Record<string, any>;
    notes?: string;
  }
) {
  return await api.put<any>(`/api/admin/bookings/${bookingId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function processRefund(
  token: string,
  bookingId: string,
  data: {
    amount: number;
    reason: string;
    deductFromSubscriber: boolean;
  }
) {
  return await api.post<any>(`/api/admin/bookings/${bookingId}/refund`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export interface BookingConversation {
  messages: Array<{
    messageId: string;
    senderId: string;
    text: string;
    attachments: string[];
    createdAt: string;
  }>;
  chatId: string;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function getBookingConversation(
  token: string,
  bookingId: string,
  params?: { page?: number; limit?: number },
) {
  return await api.get<BookingConversation>(
    `/api/admin/bookings/${bookingId}/conversation`,
    {
      params,
      headers: { Authorization: `Bearer ${token}` },
    },
  );
}

export interface BookingReport {
  bookingId: string;
  status: string;
  feedback?: { rating?: number; notes?: string };
  requirements?: Record<string, any>;
  metadata?: Record<string, any>;
  timeline?: any[];
  completedAt?: string;
}

export async function getBookingReport(token: string, bookingId: string) {
  return await api.get<BookingReport>(`/api/admin/bookings/${bookingId}/report`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
