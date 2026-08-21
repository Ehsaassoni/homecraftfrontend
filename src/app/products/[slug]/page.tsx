import Link from "next/link";
import { notFound } from "next/navigation";
import { serverGet } from "@/lib/serverApi";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";
import type { ReviewsResponse } from "@/lib/reviews";
import { StarRating } from "@/components/StarRating";
import { ReviewsSection } from "@/components/ReviewsSection";

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;

  const [{ product }, reviewsData] = await Promise.all([
    serverGet<{ product: Product | null }>(`/api/products/${slug}`, { product: null }),
    serverGet<ReviewsResponse>(`/api/products/${slug}/reviews`, {
      reviews: [],
      averageRating: 0,
      reviewCount: 0,
    }),
  ]);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-3xl border border-border bg-sand shadow-[var(--shadow-sm)]">
          {product.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.images[0].url} alt={product.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-6xl font-semibold text-ink-muted/30">
              {product.title.charAt(0)}
            </div>
          )}
        </div>

        <div>
          {product.store && (
            <Link
              href={`/stores/${product.store.slug}`}
              className="text-sm font-medium uppercase tracking-wide text-ink-muted hover:text-primary"
            >
              {product.store.name}
            </Link>
          )}
          <h1 className="mt-2 font-display text-3xl font-semibold">{product.title}</h1>

          {reviewsData.reviewCount > 0 && (
            <div className="mt-2 flex items-center gap-1.5">
              <StarRating value={reviewsData.averageRating} />
              <span className="text-sm text-ink-muted">
                {reviewsData.averageRating.toFixed(1)} ({reviewsData.reviewCount} review
                {reviewsData.reviewCount === 1 ? "" : "s"})
              </span>
            </div>
          )}

          <p className="mt-3 text-2xl font-semibold text-primary">{formatPrice(product.priceCents)}</p>

          <span
            className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              product.stock > 0 ? "bg-accent-2/10 text-accent-2" : "bg-sand text-ink-muted"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${product.stock > 0 ? "bg-accent-2" : "bg-ink-muted"}`} />
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>

          <p className="mt-6 whitespace-pre-line text-ink-muted">{product.description}</p>

          <button
            disabled
            className="mt-8 inline-flex items-center justify-center rounded-full border border-border bg-sand px-6 py-3 text-sm font-semibold text-ink-muted opacity-80"
            title="Cart and checkout are coming in a later phase"
          >
            Add to cart — coming soon
          </button>
        </div>
      </div>

      <ReviewsSection slug={product.slug} initial={reviewsData} />
    </div>
  );
}
