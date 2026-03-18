import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface SubscriberProfileUpdate {
  businessProfile?: {
    businessName?: string;
    displayName?: string;
    tagline?: string;
    description?: string;
    profilePhoto?: string;
    coverPhoto?: string;
    experienceYears?: number;
    languages?: string[];
    website?: string;
  };
  specialization?: {
    area?: string;
    skills?: string[];
    certifications?: string[];
    awards?: string[];
  };
  settings?: Record<string, any>;
}

export async function getSubscriberProfile(token: string, platform?: Platform) {
  return await api.get<any>("/api/subscriber/profile", {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function updateSubscriberProfile(
  token: string,
  data: SubscriberProfileUpdate,
  platform?: Platform
) {
  return await api.put<any>("/api/subscriber/profile", data, {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}
