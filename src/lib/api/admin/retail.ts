import { api } from "../client";

export interface RetailProductItem {
  id: string;
  productId?: string;
  name: string;
  sku?: string;
  price?: number;
  stock?: number;
  status?: string;
}

export interface RetailOrderItem {
  id: string;
  orderId?: string;
  userId?: string;
  total?: number;
  status: string;
  createdAt?: string;
}

export interface RetailProductsListResponse {
  items?: RetailProductItem[];
  products?: RetailProductItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export interface RetailOrdersListResponse {
  items?: RetailOrderItem[];
  orders?: RetailOrderItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listRetailProducts(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<RetailProductsListResponse>("/api/admin/retail/products", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function listRetailOrders(
  token: string,
  params?: { status?: string; page?: number; limit?: number }
) {
  return await api.get<RetailOrdersListResponse>("/api/admin/retail/orders", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateRetailOrder(
  token: string,
  orderId: string,
  data: { status?: string }
) {
  return await api.patch<any>(`/api/admin/retail/orders/${orderId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
