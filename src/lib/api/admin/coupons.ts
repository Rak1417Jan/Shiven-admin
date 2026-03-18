import { api } from "../client";

export interface CouponItem {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  validFrom: string;
  validTo: string;
  usageLimit?: number;
  planIds?: string[];
  platform: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CouponsListResponse {
  items: CouponItem[];
  coupons?: CouponItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export async function listCoupons(
  token: string,
  params?: { status?: string; planId?: string; page?: number; limit?: number }
) {
  return await api.get<CouponsListResponse>("/api/admin/coupons", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createCoupon(
  token: string,
  data: {
    code: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    validFrom: string;
    validTo: string;
    usageLimit?: number;
    planIds?: string[];
    platform?: string;
    status?: string;
  }
) {
  return await api.post<any>("/api/admin/coupons", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateCoupon(
  token: string,
  couponId: string,
  data: { status?: string; validTo?: string; usageLimit?: number }
) {
  return await api.patch<any>(`/api/admin/coupons/${couponId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
