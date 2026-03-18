import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

/** Admin: list files (GET /api/admin/files) */
export async function listAdminFiles(
  token: string,
  params?: { folder?: string; type?: string; page?: number; limit?: number }
) {
  return await api.get<PaginatedResponse<any>>("/api/admin/files", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

// Note: For file upload we don't use the standard fetch wrapper from client.ts 
// because it automatically stringifies the body as JSON.
export async function uploadFile(
  token: string,
  file: File,
  type: "image" | "document" | "video",
  folder: "profile" | "portfolio" | "documents" | "chat"
) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);
  formData.append("folder", folder);

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
  const url = `${baseUrl}/api/files/upload`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });

  return await response.json();
}

export async function deleteFile(token: string, fileId: string) {
  return await api.delete<any>(`/api/files/${fileId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function listFiles(
  token: string,
  params?: {
    folder?: "profile" | "portfolio" | "documents" | "chat";
    type?: "image" | "document" | "video";
    page?: number;
    limit?: number;
  }
) {
  return await api.get<PaginatedResponse<any>>("/api/files", {
    params,
    headers: { Authorization: `Bearer ${token}` }
  });
}
