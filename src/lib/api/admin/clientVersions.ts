import { api } from "../client";

export interface ClientVersionItem {
  id: string;
  platform: string;
  version: string;
  releasedAt?: string;
}

export interface ClientVersionsResponse {
  items?: ClientVersionItem[];
  versions?: ClientVersionItem[];
}

export async function listClientVersions(token: string) {
  return await api.get<ClientVersionsResponse>("/api/admin/client-versions", {
    headers: { Authorization: `Bearer ${token}` },
  });
}
