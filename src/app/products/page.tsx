import Link from "next/link";
import { serverGet } from "@/lib/serverApi";
import { ProductGrid } from "@/components/motion/ProductGrid";
import type { Product, Category } from "@/lib/products";

export default async function ProductsPage({
  searchParams,
}: PageProps<"/products">) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : undefined;

  const search = new URLSearchParams();
  if (category) search.set("category", category);

  const [{ items }, { categories }] = await Promise.all([
    serverGet<{ items: Product[] }>(`/api/products?${search.toString()}`, { items: [] }),
    serverGet<{ categories: Category[] }>("/api/categories", { categories: [] }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold">Shop</h1>
      <p className="mt-2 text-ink-muted">Browse listings from verified independent makers.</p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            !category
              ? "bg-primary text-white shadow-[var(--shadow-glow)]"
              : "border border-border bg-surface text-ink-muted hover:border-primary/40 hover:text-ink"
          }`}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/products?category=${c.slug}`}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === c.slug
                ? "bg-primary text-white shadow-[var(--shadow-glow)]"
                : "border border-border bg-surface text-ink-muted hover:border-primary/40 hover:text-ink"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="mt-20 text-center text-ink-muted">
          No products here yet — check back soon, or{" "}
          <Link href="/sell" className="font-medium text-primary hover:text-primary-dark">
            be the first to sell
          </Link>
          .
        </p>
      ) : (
        <ProductGrid items={items} />
      )}
    </div>
  );
}
