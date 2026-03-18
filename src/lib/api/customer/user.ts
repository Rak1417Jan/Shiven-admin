import { api } from "../client";

export interface UserProfileUpdate {
  firstName?: string;
  lastName?: string;
  displayName?: string;
  dateOfBirth?: string;
  gender?: "male" | "female" | "other" | "prefer-not-to-say";
  language?: string[];
}

export async function getUserProfile(token: string) {
  return await api.get<any>("/api/user/profile", {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function updateUserProfile(token: string, data: UserProfileUpdate) {
  return await api.put<any>("/api/user/profile", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export interface AddressPayload {
  type: "home" | "work" | "other" | "billing" | "shipping";
  isDefault?: boolean;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
  coordinates?: [number, number];
}

export async function listAddresses(token: string) {
  return await api.get<any[]>("/api/user/addresses", {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function addAddress(token: string, data: AddressPayload) {
  return await api.post<any>("/api/user/addresses", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function updateAddress(token: string, addressId: string, data: Partial<AddressPayload>) {
  return await api.put<any>(`/api/user/addresses/${addressId}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function deleteAddress(token: string, addressId: string) {
  return await api.delete<any>(`/api/user/addresses/${addressId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function setDefaultAddress(token: string, addressId: string) {
  return await api.put<any>(`/api/user/addresses/${addressId}/default`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
