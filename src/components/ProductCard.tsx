import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0]?.url;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
    >
      <div className="aspect-square overflow-hidden bg-sand">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={product.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-4xl font-semibold text-ink-muted/30">
            {product.title.charAt(0)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
          {product.store?.name ?? product.category?.name}
        </p>
        <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug">{product.title}</h3>
        <p className="mt-auto pt-2 font-semibold text-primary">{formatPrice(product.priceCents)}</p>
      </div>
    </Link>
  );
}
