import { api } from "../client";
import type { PaginatedResponse, Platform } from "../../../types/backend";

export interface AdminSubscriberListItem {
  subscriberId: string;
  platform: Platform;
  businessProfile: Record<string, any>;
  verification: Record<string, any>;
  stats: Record<string, any>;
}

export async function listSubscribers(
  token: string,
  params?: {
    platform?: Platform;
    verificationStatus?: string;
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<AdminSubscriberListItem>>("/api/admin/subscribers", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export interface AdminSubscriberDetail {
  subscriberId: string;
  platform: Platform;
  businessProfile: Record<string, any>;
  specialization?: Record<string, any>;
  services?: any[];
  availability?: Record<string, any>;
  portfolio?: Record<string, any>;
  stats?: Record<string, any>;
  subscription?: Record<string, any>;
  verification?: Record<string, any>;
  settings?: Record<string, any>;
  createdAt?: string;
  updatedAt?: string;
  user?: {
    userId: string;
    email: string;
    phone?: string;
    role: string;
    status: string;
    profile?: Record<string, any>;
  };
}

export async function getSubscriber(token: string, subscriberId: string) {
  return await api.get<AdminSubscriberDetail>(`/api/admin/subscribers/${subscriberId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function verifySubscriber(
  token: string,
  subscriberId: string,
  data: {
    status: "verified" | "rejected";
    verificationLevel?: string;
    badges?: string[];
    notes?: string;
    rejectionReason?: string | null;
  }
) {
  return await api.post<any>(`/api/admin/subscribers/${subscriberId}/verify`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateSubscriberSubscription(
  token: string,
  subscriberId: string,
  data: {
    planId?: string;
    startDate?: string;
    endDate?: string;
    autoRenew?: boolean;
    customPrice?: number;
    notes?: string;
  }
) {
  return await api.put<any>(`/api/admin/subscribers/${subscriberId}/subscription`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function suspendSubscriber(
  token: string,
  subscriberId: string,
  data: { reason: string; duration: string; notifySubscriber: boolean }
) {
  return await api.post<any>(`/api/admin/subscribers/${subscriberId}/suspend`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
