import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

export interface CreateQueryPayload {
  type?: "booking" | "payment" | "technical" | "general";
  subject: string;
  message: string;
  bookingId?: string;
  subscriberId?: string;
  attachments?: string[];
}

export async function createQuery(token: string, data: CreateQueryPayload) {
  return await api.post<any>("/api/queries", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function listMyQueries(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<PaginatedResponse<any> & { counts: any }>("/api/queries/user", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}
