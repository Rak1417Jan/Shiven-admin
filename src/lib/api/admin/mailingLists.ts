import { api } from "../client";

export interface MailingListItem {
  id: string;
  name: string;
  subscriberCount?: number;
  createdAt?: string;
}

export interface MailingListSubscriberItem {
  id: string;
  email: string;
  status?: string;
  subscribedAt?: string;
}

export interface MailingListsListResponse {
  items?: MailingListItem[];
  lists?: MailingListItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listMailingLists(token: string, params?: { page?: number; limit?: number }) {
  return await api.get<MailingListsListResponse>("/api/admin/mailing-lists", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createMailingList(token: string, data: { name: string }) {
  return await api.post<any>("/api/admin/mailing-lists", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listMailingListSubscribers(
  token: string,
  listId: string,
  params?: { page?: number; limit?: number }
) {
  return await api.get<{ items?: MailingListSubscriberItem[]; pagination?: { page: number; limit: number; total: number; totalPages: number } }>(
    `/api/admin/mailing-lists/${listId}/subscribers`,
    { params, headers: { Authorization: `Bearer ${token}` } }
  );
}

export async function addMailingListSubscriber(
  token: string,
  listId: string,
  data: { email: string }
) {
  return await api.post<any>(`/api/admin/mailing-lists/${listId}/subscribers`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function removeMailingListSubscriber(token: string, listId: string, subscriberId: string) {
  return await api.delete<any>(`/api/admin/mailing-lists/${listId}/subscribers/${subscriberId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
