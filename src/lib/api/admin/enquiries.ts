import { api } from "../client";

export interface AdminEnquiryListItem {
  queryId: string;
  userId: string;
  type: string;
  subject: string;
  status: string;
  createdAt: string;
}

export interface AdminEnquiryDetail extends AdminEnquiryListItem {
  message: string;
  replies: Array<{
    text: string;
    adminId: string;
    createdAt: string;
  }>;
  attachments: string[];
  updatedAt: string;
}

export interface AdminEnquiriesListResponse {
  enquiries: AdminEnquiryListItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function listEnquiries(
  token: string,
  params?: { status?: string; type?: string; page?: number; limit?: number },
) {
  return await api.get<AdminEnquiriesListResponse>("/api/admin/enquiries", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getEnquiry(token: string, enquiryId: string) {
  return await api.get<AdminEnquiryDetail>(`/api/admin/enquiries/${enquiryId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateEnquiry(
  token: string,
  enquiryId: string,
  body: {
    status?: "open" | "answered" | "closed";
    reply?: { text: string; adminId: string };
  },
) {
  return await api.patch<any>(`/api/admin/enquiries/${enquiryId}`, body, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

