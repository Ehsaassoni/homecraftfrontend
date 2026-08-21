"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardShell } from "@/components/DashboardShell";
import { listMyProducts, updateProduct, deleteProduct, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { primaryButtonClass } from "@/components/FormField";

export default function ProductsPage() {
  return (
    <ProtectedRoute roles={["SELLER", "ADMIN"]}>
      <DashboardShell>
        <ProductsContent />
      </DashboardShell>
    </ProtectedRoute>
  );
}

function ProductsContent() {
  const [products, setProducts] = useState<Product[] | null>(null);

  function refresh() {
    listMyProducts().then(({ products }) => setProducts(products));
  }

  useEffect(refresh, []);

  async function togglePublish(product: Product) {
    await updateProduct(product.id, { isPublished: !product.isPublished });
    refresh();
  }

  async function remove(product: Product) {
    if (!confirm(`Delete "${product.title}"?`)) return;
    await deleteProduct(product.id);
    refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl">Products</h1>
        <Link href="/dashboard/products/new" className={primaryButtonClass}>
          New product
        </Link>
      </div>

      {products === null ? (
        <p className="mt-8 text-ink-muted">Loading…</p>
      ) : products.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center shadow-[var(--shadow-sm)]">
          <p className="text-ink-muted">You haven&rsquo;t listed any products yet.</p>
          <Link href="/dashboard/products/new" className={`${primaryButtonClass} mt-4`}>
            Create your first product
          </Link>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface shadow-[var(--shadow-sm)]">
          {products.map((product) => (
            <div key={product.id} className="flex items-center gap-4 p-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                {product.images[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={product.images[0].url} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{product.title}</p>
                <p className="text-sm text-ink-muted">
                  {formatPrice(product.priceCents)} · {product.stock} in stock
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs ${
                  product.isPublished ? "bg-primary/10 text-primary-dark" : "bg-sand text-ink-muted"
                }`}
              >
                {product.isPublished ? "Published" : "Draft"}
              </span>
              <button
                onClick={() => togglePublish(product)}
                className="rounded-full border border-border px-3 py-1.5 text-sm font-medium transition hover:border-primary/40 hover:text-primary"
              >
                {product.isPublished ? "Unpublish" : "Publish"}
              </button>
              <button
                onClick={() => remove(product)}
                className="rounded-full border border-border px-3 py-1.5 text-sm font-medium text-accent transition hover:border-accent/40"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
