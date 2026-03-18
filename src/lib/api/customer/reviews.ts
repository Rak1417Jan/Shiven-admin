import { api } from "../client";
import type { PaginatedResponse } from "../../../types/backend";

export interface CreateReviewPayload {
  bookingId: string;
  rating: { overall: number; categories?: Record<string, number> };
  reviewText?: string;
  title?: string;
  images?: string[];
  isAnonymous?: boolean;
}

export async function submitReview(token: string, data: CreateReviewPayload) {
  return await api.post<any>("/api/reviews", data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function listSubscriberReviews(
  subscriberId: string,
  params?: { page?: number; limit?: number }
) {
  return await api.get<PaginatedResponse<any>>(`/api/reviews/subscriber/${subscriberId}`, { params });
}

export async function updateReview(
  token: string,
  reviewId: string,
  data: Partial<CreateReviewPayload>
) {
  return await api.put<any>(`/api/reviews/${reviewId}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function deleteReview(token: string, reviewId: string) {
  return await api.delete<any>(`/api/reviews/${reviewId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
