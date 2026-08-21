"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardShell } from "@/components/DashboardShell";
import { StatCard } from "@/components/StatCard";
import { useAuthStore } from "@/store/authStore";
import { listMyProducts, type Product } from "@/lib/products";
import { primaryButtonClass } from "@/components/FormField";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardShell>
        <DashboardContent />
      </DashboardShell>
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const user = useAuthStore((s) => s.user);
  const isSeller = user?.role === "SELLER" || user?.role === "ADMIN";
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    if (!isSeller) return;
    listMyProducts()
      .then(({ products }) => setProducts(products))
      .catch(() => setProducts([]));
  }, [isSeller]);

  if (!user) return null;

  return (
    <div>
      <h1 className="font-display text-3xl">Welcome, {user.firstName}</h1>
      <p className="mt-1 text-ink-muted">
        {user.email} · {user.role.toLowerCase()}
      </p>

      {!user.emailVerified && (
        <p className="mt-4 rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary-dark">
          Please verify your email to unlock all features.
        </p>
      )}

      {isSeller ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Products" value={String(products?.length ?? "—")} />
          <StatCard
            label="Published"
            value={String(products?.filter((p) => p.isPublished).length ?? "—")}
          />
          <StatCard
            label="Out of stock"
            value={String(products?.filter((p) => p.stock === 0).length ?? "—")}
          />
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center">
          <h2 className="font-display text-xl">Have something to sell?</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Open a store on Hearthmark and start listing products in minutes.
          </p>
          <Link href="/sell" className={`${primaryButtonClass} mt-4`}>
            Create your store
          </Link>
        </div>
      )}
    </div>
  );
}
