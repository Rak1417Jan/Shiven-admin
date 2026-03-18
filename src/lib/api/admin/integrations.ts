import { api } from "../client";

export interface IntegrationItem {
  id: string;
  type: string;
  name: string;
  enabled: boolean;
  config?: Record<string, unknown>;
  updatedAt?: string;
}

export interface IntegrationsListResponse {
  items?: IntegrationItem[];
  integrations?: IntegrationItem[];
}

export async function listIntegrations(token: string) {
  return await api.get<IntegrationsListResponse>("/api/admin/integrations", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getIntegration(token: string, type: string) {
  return await api.get<IntegrationItem>(`/api/admin/integrations/${type}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateIntegration(
  token: string,
  type: string,
  data: { enabled?: boolean; config?: Record<string, unknown> }
) {
  return await api.put<any>(`/api/admin/integrations/${type}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
