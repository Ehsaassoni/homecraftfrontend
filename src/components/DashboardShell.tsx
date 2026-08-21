"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
        active
          ? "bg-primary/10 text-primary"
          : "text-ink-muted hover:bg-sand hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const isSeller = user?.role === "SELLER" || user?.role === "ADMIN";

  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-6 py-12">
      <aside className="hidden w-56 shrink-0 flex-col gap-1 sm:flex">
        <NavLink href="/dashboard">Overview</NavLink>
        {isSeller ? (
          <>
            <NavLink href="/dashboard/store">My store</NavLink>
            <NavLink href="/dashboard/products">Products</NavLink>
          </>
        ) : (
          <NavLink href="/sell">Sell on Hearthmark</NavLink>
        )}
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
