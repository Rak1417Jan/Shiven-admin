import { api } from "../client";

export interface FormItem {
  id: string;
  formId?: string;
  title: string;
  type?: string;
  fields?: Record<string, unknown>[];
  status?: string;
  updatedAt?: string;
}

export interface FormSubmissionItem {
  id: string;
  formId?: string;
  submittedBy?: string;
  data?: Record<string, unknown>;
  submittedAt?: string;
}

export interface FormsListResponse {
  items?: FormItem[];
  forms?: FormItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listForms(
  token: string,
  params?: { type?: string; page?: number; limit?: number }
) {
  return await api.get<FormsListResponse>("/api/admin/forms", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getForm(token: string, formId: string) {
  return await api.get<FormItem>(`/api/admin/forms/${formId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createForm(
  token: string,
  data: { title: string; type?: string; fields?: Record<string, unknown>[]; status?: string }
) {
  return await api.post<any>("/api/admin/forms", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateForm(
  token: string,
  formId: string,
  data: { title?: string; fields?: Record<string, unknown>[]; type?: string; status?: string }
) {
  return await api.put<any>(`/api/admin/forms/${formId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listFormSubmissions(token: string, formId: string, params?: { page?: number; limit?: number }) {
  return await api.get<{ items?: FormSubmissionItem[]; pagination?: { page: number; limit: number; total: number; totalPages: number } }>(
    `/api/admin/forms/${formId}/submissions`,
    { params, headers: { Authorization: `Bearer ${token}` } }
  );
}
