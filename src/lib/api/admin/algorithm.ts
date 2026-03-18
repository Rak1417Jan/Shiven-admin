import { api } from "../client";

export interface AlgorithmConfig {
  config?: Record<string, unknown>;
}

export async function getAlgorithmConfig(token: string) {
  return await api.get<AlgorithmConfig>("/api/admin/algorithm/config", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateAlgorithmConfig(
  token: string,
  data: Record<string, unknown>
) {
  return await api.put<any>("/api/admin/algorithm/config", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
