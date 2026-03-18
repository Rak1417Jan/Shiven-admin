import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

export interface AuditLogItem {
  adminId: string;
  actionType: string;
  targetType: string;
  targetId: string;
  timestamp: string;
}

export async function listAuditLogs(
  token: string,
  params?: {
    adminId?: string;
    actionType?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<AuditLogItem>>("/api/admin/audit-logs", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
