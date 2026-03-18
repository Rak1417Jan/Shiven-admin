import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

export interface AdminTransactionListItem {
  transactionId: string;
  userId: string;
  type: "credit" | "debit" | "refund" | "adjustment";
  amount: number;
  status: string;
}

export async function listTransactions(
  token: string,
  params?: {
    type?: "credit" | "debit" | "refund" | "adjustment";
    status?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<AdminTransactionListItem> & { summary: any }>("/api/admin/transactions", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createManualTransaction(
  token: string,
  data: {
    userId: string;
    type: "credit" | "debit" | "refund" | "adjustment";
    amount: number;
    paymentMethod: Record<string, any>;
    notes: string;
  }
) {
  return await api.post<any>("/api/admin/transactions/manual", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
