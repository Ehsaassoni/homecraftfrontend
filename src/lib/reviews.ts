import { apiFetch } from "./apiClient";

export interface Review {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  user: { firstName: string; lastName: string };
}

export interface ReviewsResponse {
  reviews: Review[];
  averageRating: number;
  reviewCount: number;
}

export function getProductReviews(slug: string) {
  return apiFetch<ReviewsResponse>(`/api/products/${slug}/reviews`);
}

export function submitReview(slug: string, rating: number, comment: string) {
  return apiFetch<{ review: Review }>(`/api/products/${slug}/reviews`, {
    method: "POST",
    body: { rating, comment: comment || undefined },
  });
}
