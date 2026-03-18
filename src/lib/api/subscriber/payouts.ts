import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface PayoutRequestPayload {
  amount: number;
  payoutMethod: { type: string; account: string; [key: string]: any };
  period: { from: string; to: string };
}

export async function listPayouts(
  token: string,
  params?: { platform?: Platform; status?: string }
) {
  return await api.get<any[]>("/api/subscriber/payouts", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function requestPayout(
  token: string,
  data: PayoutRequestPayload,
  platform?: Platform
) {
  return await api.post<any>("/api/subscriber/payouts", data, {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}
