"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { ProfileMenu } from "./ProfileMenu";

function Mark() {
  return (
    <span
      className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white"
      style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}
    >
      H
    </span>
  );
}

export function Navbar() {
  const { user, status } = useAuthStore();

  return (
    <header className="sticky top-0 z-10 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-border bg-surface/80 px-5 py-3 shadow-[var(--shadow-md)] backdrop-blur-lg">
        <Link href="/" className="flex items-center gap-2">
          <Mark />
          <span className="font-display text-lg font-semibold tracking-tight">Hearthmark</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-ink-muted sm:flex">
          <Link href="/products" className="transition hover:text-ink">
            Shop
          </Link>
          {status === "authenticated" && user?.role !== "SELLER" && (
            <Link href="/sell" className="transition hover:text-ink">
              Sell
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm">
          {status === "authenticated" && user ? (
            <ProfileMenu />
          ) : (
            <>
              <Link href="/login" className="hidden font-medium text-ink-muted transition hover:text-ink sm:inline">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-primary px-4 py-2 font-semibold text-white shadow-[var(--shadow-glow)] transition hover:bg-primary-dark hover:shadow-none"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
