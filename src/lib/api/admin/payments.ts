import { api } from "../client";

export interface CreateOrderRequest {
  amount: number;
  currency?: string;
  receipt?: string;
  notes?: { userId?: string; bookingId?: string };
}

export async function createPaymentOrder(token: string, data: CreateOrderRequest) {
  return await api.post<any>("/api/payments/create-order", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface VerifyPaymentRequest {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export async function verifyPayment(token: string, data: VerifyPaymentRequest) {
  return await api.post<any>("/api/payments/verify", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface WalletPayRequest {
  amount: number;
  bookingId: string;
  pin?: string;
}

export async function payFromWallet(token: string, data: WalletPayRequest) {
  return await api.post<any>("/api/payments/wallet/pay", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
