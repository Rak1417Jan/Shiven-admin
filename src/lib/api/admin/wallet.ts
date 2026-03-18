import { api } from "../client";

export interface WalletBalanceResponse {
  balance?: number;
  currency?: string;
  totalCredits?: number;
  totalDebits?: number;
}

export interface WalletTransactionItem {
  id: string;
  type: string;
  amount: number;
  description?: string;
  userId?: string;
  createdAt: string;
}

export interface WalletTransactionsResponse {
  items?: WalletTransactionItem[];
  transactions?: WalletTransactionItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function getWalletBalance(token: string) {
  return await api.get<WalletBalanceResponse>("/api/admin/wallet/balance", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listWalletTransactions(
  token: string,
  params?: { page?: number; limit?: number }
) {
  return await api.get<WalletTransactionsResponse>("/api/admin/wallet/transactions", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}
