import { api } from "../client";

export interface EventItem {
  id: string;
  eventId?: string;
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  maxRegistrations?: number;
  createdAt?: string;
}

export interface EventRegistrationItem {
  id: string;
  eventId?: string;
  userId?: string;
  status?: string;
  registeredAt?: string;
}

export interface EventsListResponse {
  items?: EventItem[];
  events?: EventItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listEvents(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<EventsListResponse>("/api/admin/events", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getEvent(token: string, eventId: string) {
  return await api.get<EventItem>(`/api/admin/events/${eventId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createEvent(
  token: string,
  data: { title: string; description?: string; startDate?: string; endDate?: string; maxRegistrations?: number }
) {
  return await api.post<any>("/api/admin/events", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateEvent(
  token: string,
  eventId: string,
  data: { title?: string; description?: string; startDate?: string; endDate?: string; status?: string }
) {
  return await api.put<any>(`/api/admin/events/${eventId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listEventRegistrations(
  token: string,
  eventId: string,
  params?: { page?: number; limit?: number }
) {
  return await api.get<{ items?: EventRegistrationItem[]; pagination?: { page: number; limit: number; total: number; totalPages: number } }>(
    `/api/admin/events/${eventId}/registrations`,
    { params, headers: { Authorization: `Bearer ${token}` } }
  );
}
