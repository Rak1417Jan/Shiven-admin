import { api } from "../client";

export interface AdminSupportTicketListItem {
  ticketId: string;
  userId: string;
  subject: string;
  status: string;
  assigneeId?: string | null;
  priority?: string;
  createdAt: string;
}

export interface AdminSupportTicketsListResponse {
  tickets: AdminSupportTicketListItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function listSupportTickets(
  token: string,
  params?: { status?: string; assigneeId?: string; page?: number; limit?: number },
) {
  return await api.get<AdminSupportTicketsListResponse>("/api/admin/support-tickets", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createSupportTicket(
  token: string,
  body: {
    userId: string;
    subject: string;
    description: string;
    priority?: string;
    category?: string;
  },
) {
  return await api.post<any>("/api/admin/support-tickets", body, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateSupportTicket(
  token: string,
  ticketId: string,
  body: {
    status?: "open" | "in_progress" | "resolved" | "closed";
    assigneeId?: string;
    notes?: Array<{ text: string; adminId: string }>;
  },
) {
  return await api.patch<any>(`/api/admin/support-tickets/${ticketId}`, body, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

