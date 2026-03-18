import { api } from "../client";

export interface CollaborationItem {
  id: string;
  collaborationId?: string;
  title?: string;
  status: string;
  participants?: string[];
  createdAt?: string;
}

export interface CollaborationsListResponse {
  items?: CollaborationItem[];
  collaborations?: CollaborationItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listCollaborations(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<CollaborationsListResponse>("/api/admin/collaborations", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateCollaboration(
  token: string,
  collaborationId: string,
  data: { status?: string }
) {
  return await api.patch<any>(`/api/admin/collaborations/${collaborationId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
