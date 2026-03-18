import { api } from "../client";

export interface TemplateItem {
  id: string;
  templateId?: string;
  type: string;
  name: string;
  purpose?: string;
  platform?: string;
  body?: string;
  variables?: string[];
  status?: string;
  updatedAt?: string;
}

export interface TemplatesListResponse {
  items?: TemplateItem[];
  templates?: TemplateItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listTemplates(
  token: string,
  params?: { type?: string; platform?: string; page?: number; limit?: number }
) {
  return await api.get<TemplatesListResponse>("/api/admin/templates", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getTemplate(token: string, templateId: string) {
  return await api.get<TemplateItem>(`/api/admin/templates/${templateId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createTemplate(
  token: string,
  data: { type: string; name: string; purpose?: string; platform?: string; body?: string; variables?: string[] }
) {
  return await api.post<any>("/api/admin/templates", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateTemplate(
  token: string,
  templateId: string,
  data: { name?: string; purpose?: string; body?: string; variables?: string[] }
) {
  return await api.put<any>(`/api/admin/templates/${templateId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
