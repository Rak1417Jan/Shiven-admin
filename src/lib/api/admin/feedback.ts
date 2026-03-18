import { api } from "../client";

export interface FeedbackItem {
  id: string;
  feedbackId?: string;
  userId?: string;
  subject?: string;
  message?: string;
  status: string;
  createdAt?: string;
}

export interface FeedbackListResponse {
  items?: FeedbackItem[];
  feedback?: FeedbackItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listFeedback(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<FeedbackListResponse>("/api/admin/feedback", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateFeedback(
  token: string,
  feedbackId: string,
  data: { status?: string }
) {
  return await api.patch<any>(`/api/admin/feedback/${feedbackId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
