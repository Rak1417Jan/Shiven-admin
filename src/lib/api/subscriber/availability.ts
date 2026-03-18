import { api } from "../client";
import type { Platform } from "../../../types/backend";

export interface TimeSlot {
  start: string;
  end: string;
}

export interface WeeklyAvailability {
  monday?: { isOpen: boolean; slots?: TimeSlot[] };
  tuesday?: { isOpen: boolean; slots?: TimeSlot[] };
  wednesday?: { isOpen: boolean; slots?: TimeSlot[] };
  thursday?: { isOpen: boolean; slots?: TimeSlot[] };
  friday?: { isOpen: boolean; slots?: TimeSlot[] };
  saturday?: { isOpen: boolean; slots?: TimeSlot[] };
  sunday?: { isOpen: boolean; slots?: TimeSlot[] };
}

export interface AvailabilityPayload {
  weekly: WeeklyAvailability;
  overrides?: Array<{ date: string; isOpen: boolean; slots?: TimeSlot[] }>;
  timezone: string;
}

export async function getAvailability(token: string, platform?: Platform) {
  return await api.get<AvailabilityPayload>("/api/subscriber/availability", {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function updateAvailability(
  token: string,
  data: AvailabilityPayload,
  platform?: Platform
) {
  return await api.put<any>("/api/subscriber/availability", data, {
    params: platform ? { platform } : undefined,
    headers: { Authorization: `Bearer ${token}` }
  });
}
