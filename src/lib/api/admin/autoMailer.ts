import { api } from "../client";

export interface CampaignItem {
  id: string;
  campaignId?: string;
  name: string;
  subject?: string;
  status: string;
  sentAt?: string;
  createdAt?: string;
}

export interface CampaignsListResponse {
  items?: CampaignItem[];
  campaigns?: CampaignItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listCampaigns(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<CampaignsListResponse>("/api/admin/auto-mailer/campaigns", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createCampaign(
  token: string,
  data: { name: string; subject?: string; body?: string; listIds?: string[] }
) {
  return await api.post<any>("/api/admin/auto-mailer/campaigns", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateCampaign(
  token: string,
  campaignId: string,
  data: { name?: string; subject?: string; body?: string; status?: string }
) {
  return await api.patch<any>(`/api/admin/auto-mailer/campaigns/${campaignId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
