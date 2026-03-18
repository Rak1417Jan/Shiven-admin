import { api } from "../client";

export interface ForumTopicItem {
  id: string;
  topicId?: string;
  title: string;
  authorId?: string;
  pinned?: boolean;
  locked?: boolean;
  status?: string;
  replyCount?: number;
  createdAt?: string;
}

export interface ForumReplyItem {
  id: string;
  topicId?: string;
  authorId?: string;
  body?: string;
  createdAt?: string;
}

export interface ForumTopicsListResponse {
  items?: ForumTopicItem[];
  topics?: ForumTopicItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listForumTopics(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<ForumTopicsListResponse>("/api/admin/forum/topics", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateForumTopic(
  token: string,
  topicId: string,
  data: { pinned?: boolean; locked?: boolean; status?: string }
) {
  return await api.patch<any>(`/api/admin/forum/topics/${topicId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listForumReplies(token: string, topicId: string, params?: { page?: number; limit?: number }) {
  return await api.get<{ items?: ForumReplyItem[]; pagination?: { page: number; limit: number; total: number; totalPages: number } }>(
    `/api/admin/forum/topics/${topicId}/replies`,
    { params, headers: { Authorization: `Bearer ${token}` } }
  );
}
