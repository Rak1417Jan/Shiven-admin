import { api } from "../client";

export interface ContributionItem {
  id: string;
  contributionId?: string;
  userId?: string;
  type?: string;
  title?: string;
  status: string;
  createdAt?: string;
}

export interface ContributionsListResponse {
  items?: ContributionItem[];
  contributions?: ContributionItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listContributions(
  token: string,
  params?: { status?: string; type?: string; page?: number; limit?: number }
) {
  return await api.get<ContributionsListResponse>("/api/admin/contributions", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateContribution(
  token: string,
  contributionId: string,
  data: { status?: string }
) {
  return await api.patch<any>(`/api/admin/contributions/${contributionId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
