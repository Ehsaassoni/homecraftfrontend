"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { getProductReviews, submitReview, type ReviewsResponse } from "@/lib/reviews";
import { ApiError } from "@/lib/apiClient";
import { StarRating, StarPicker } from "@/components/StarRating";
import { primaryButtonClass } from "@/components/FormField";

export function ReviewsSection({
  slug,
  initial,
}: {
  slug: string;
  initial: ReviewsResponse;
}) {
  const [data, setData] = useState(initial);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const status = useAuthStore((s) => s.status);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    setError(null);
    setPending(true);
    try {
      await submitReview(slug, rating, comment);
      const refreshed = await getProductReviews(slug);
      setData(refreshed);
      setComment("");
      setRating(0);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-20 border-t border-border pt-12">
      <div className="flex items-center gap-3">
        <h2 className="font-display text-2xl font-semibold">Reviews</h2>
        {data.reviewCount > 0 && (
          <span className="flex items-center gap-1.5 text-sm text-ink-muted">
            <StarRating value={data.averageRating} />
            {data.averageRating.toFixed(1)} ({data.reviewCount})
          </span>
        )}
      </div>

      {status === "authenticated" ? (
        <form onSubmit={handleSubmit} className="mt-6 max-w-lg rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)]">
          <p className="text-sm font-medium">Leave a review</p>
          <div className="mt-2">
            <StarPicker value={rating} onChange={setRating} />
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts (optional)"
            className="mt-3 w-full resize-none rounded-xl border border-border bg-bone px-3 py-2 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
            rows={3}
            maxLength={1000}
          />
          {error && <p className="mt-2 text-sm text-accent">{error}</p>}
          <button type="submit" disabled={pending} className={`${primaryButtonClass} mt-3 px-5 py-2 text-xs`}>
            {pending ? "Submitting…" : "Submit review"}
          </button>
        </form>
      ) : (
        <p className="mt-4 text-sm text-ink-muted">
          <Link href="/login" className="font-medium text-primary hover:text-primary-dark">
            Log in
          </Link>{" "}
          to leave a review.
        </p>
      )}

      {data.reviews.length === 0 ? (
        <p className="mt-8 text-sm text-ink-muted">No reviews yet — be the first.</p>
      ) : (
        <div className="mt-8 space-y-6">
          {data.reviews.map((review) => (
            <div key={review.id} className="border-b border-border pb-6 last:border-none">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">
                  {review.user.firstName} {review.user.lastName.charAt(0)}.
                </p>
                <span className="text-xs text-ink-muted">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="mt-1">
                <StarRating value={review.rating} />
              </div>
              {review.comment && <p className="mt-2 text-sm text-ink-muted">{review.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
