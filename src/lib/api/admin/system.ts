import { api } from "../client";
import type { Platform } from "../../../types/backend";

export async function getSystemConfig(
  token: string,
  params?: { platform?: Platform; key?: string },
) {
  return await api.get<any>("/api/admin/system/config", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateSystemConfig(
  token: string,
  data: {
    configurations: {
      configKey: string;
      configValue: any;
      platform: Platform;
      description?: string;
    }[];
  },
) {
  return await api.put<any>("/api/admin/system/config", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getSystemHealth(token: string) {
  return await api.get<any>("/api/admin/system/health", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function startSystemBackup(token: string) {
  return await api.post<any>("/api/admin/system/backup", {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getBackupStatus(token: string, jobId: string) {
  return await api.get<any>(`/api/admin/system/backup/${jobId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function clearSystemCache(
  token: string,
  params?: { scope?: "all" | "redis" | "in-memory" },
) {
  return await api.post<any>("/api/admin/system/cache/clear", {}, {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
