import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

export async function getWallet(token: string) {
  return await api.get<any>("/api/wallet", {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function addMoneyToWallet(token: string, data: { amount: number; currency: string }) {
  return await api.post<any>("/api/wallet/add", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function listWalletTransactions(
  token: string,
  params?: { type?: string; page?: number; limit?: number }
) {
  return await api.get<PaginatedResponse<any>>("/api/wallet/transactions", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}
