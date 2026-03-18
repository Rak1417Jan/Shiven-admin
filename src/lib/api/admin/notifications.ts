import { api } from "../client";

export interface SendNotificationRequest {
  userId: string;
  type: string;
  channels?: Array<{ type: "push" | "email" | "sms" }>;
  data?: Record<string, any>;
  priority?: "low" | "medium" | "high";
  scheduledFor?: string;
  title?: string;
  body?: string;
}

export async function sendNotification(token: string, data: SendNotificationRequest) {
  return await api.post<any>("/api/notifications/send", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export interface ListNotificationsResponseItem {
  notificationId: string;
  type: string;
  title?: string;
  body?: string;
  channels?: Array<{ type: "push" | "email" | "sms" }>;
  data?: Record<string, any>;
  priority?: "low" | "medium" | "high";
  readAt?: string | null;
  createdAt: string;
}

export interface ListNotificationsResponse {
  items: ListNotificationsResponseItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  unreadCount: number;
}

export async function listNotifications(
  token: string,
  params?: { page?: number; limit?: number },
) {
  return await api.get<ListNotificationsResponse>("/api/notifications", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export interface BroadcastNotificationBody {
  audience: "all" | "customers" | "subscribers";
  channels: Array<"push" | "email" | "sms">;
  title: string;
  body: string;
  data?: Record<string, any>;
  platform?: string;
}

export async function sendBroadcastNotification(
  token: string,
  body: BroadcastNotificationBody,
) {
  return await api.post<any>("/api/admin/notifications/broadcast", body, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export interface NotificationCampaignBody {
  audience: "all" | "customers" | "subscribers";
  platform?: string;
  channels: Array<"push" | "email" | "sms">;
  title: string;
  body: string;
  data?: Record<string, any>;
}

export async function createNotificationCampaign(
  token: string,
  body: NotificationCampaignBody,
) {
  return await api.post<any>("/api/admin/notifications/campaigns", body, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
