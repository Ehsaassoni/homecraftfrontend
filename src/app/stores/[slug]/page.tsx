import { notFound } from "next/navigation";
import { serverGet } from "@/lib/serverApi";
import { ProductGrid } from "@/components/motion/ProductGrid";
import type { Store } from "@/lib/stores";
import type { Product } from "@/lib/products";

export default async function StorePage({ params }: PageProps<"/stores/[slug]">) {
  const { slug } = await params;
  const { store } = await serverGet<{ store: Store | null }>(`/api/stores/${slug}`, { store: null });

  if (!store) notFound();

  const { items } = await serverGet<{ items: Product[] }>(
    `/api/products?storeSlug=${slug}`,
    { items: [] }
  );

  return (
    <div>
      <div className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-semibold text-white"
            style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}
          >
            {store.name.charAt(0)}
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold">{store.name}</h1>
          {store.description && <p className="mt-3 max-w-2xl text-ink-muted">{store.description}</p>}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16">
        {items.length === 0 ? (
          <p className="text-ink-muted">This store hasn&rsquo;t listed any products yet.</p>
        ) : (
          <ProductGrid items={items} />
        )}
      </div>
    </div>
  );
}
