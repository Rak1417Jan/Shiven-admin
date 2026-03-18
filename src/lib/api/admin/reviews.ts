import { api } from "../client";

export interface ReviewItem {
  id: string;
  reviewId?: string;
  bookingId?: string;
  subscriberId?: string;
  userId?: string;
  rating: number;
  comment?: string;
  flags?: string;
  hidden?: boolean;
  reply?: string;
  createdAt?: string;
}

export interface ReviewsListResponse {
  items?: ReviewItem[];
  reviews?: ReviewItem[];
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}

export async function listReviews(
  token: string,
  params?: { platform?: string; rating?: number; subscriberId?: string; page?: number; limit?: number }
) {
  return await api.get<ReviewsListResponse>("/api/admin/reviews", {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateReview(
  token: string,
  reviewId: string,
  data: { flags?: string; hidden?: boolean; reply?: string }
) {
  return await api.patch<any>(`/api/admin/reviews/${reviewId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
