import { api } from "../client";

export interface InitChatRequest {
  participants: string[];
  bookingId?: string;
  type?: "individual" | "group";
}

export async function initChat(token: string, data: InitChatRequest) {
  return await api.post<any>("/api/chat/init", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function getChatMessages(
  token: string,
  chatId: string,
  params?: { before?: string; limit?: number }
) {
  return await api.get<any>(`/api/chat/${chatId}/messages`, {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function sendChatMessage(
  token: string,
  chatId: string,
  data: { text: string; attachments?: string[] }
) {
  return await api.post<any>(`/api/chat/${chatId}/messages`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
