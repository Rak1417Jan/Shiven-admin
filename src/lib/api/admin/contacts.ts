import { api } from "../client";

export interface ContactItem {
  id: string;
  contactId?: string;
  name?: string;
  email?: string;
  phone?: string;
  segment?: string;
  tags?: string[];
  createdAt?: string;
}

export interface ContactSegmentItem {
  id: string;
  name: string;
  count?: number;
}

export interface ContactsListResponse {
  items?: ContactItem[];
  contacts?: ContactItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listContacts(
  token: string,
  params?: { segment?: string; page?: number; limit?: number }
) {
  return await api.get<ContactsListResponse>("/api/admin/contacts", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listContactSegments(token: string) {
  return await api.get<{ segments?: ContactSegmentItem[] }>("/api/admin/contacts/segments", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createContact(
  token: string,
  data: { name?: string; email?: string; phone?: string; segment?: string; tags?: string[] }
) {
  return await api.post<any>("/api/admin/contacts", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateContact(
  token: string,
  contactId: string,
  data: { name?: string; email?: string; phone?: string; segment?: string; tags?: string[] }
) {
  return await api.put<any>(`/api/admin/contacts/${contactId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
