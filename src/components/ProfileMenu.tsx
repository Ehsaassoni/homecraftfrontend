"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { logout as logoutRequest } from "@/lib/auth";

export function ProfileMenu() {
  const { user, clear } = useAuthStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  if (!user) return null;

  async function handleLogout() {
    await logoutRequest().catch(() => {});
    clear();
    setOpen(false);
    router.push("/");
  }

  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold text-white transition hover:opacity-90"
        style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}
        aria-label="Account menu"
        aria-expanded={open}
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow-lg)]">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-semibold">
              {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-xs text-ink-muted">{user.email}</p>
          </div>
          <div className="my-1 border-t border-border" />
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-ink-muted transition hover:bg-sand hover:text-ink"
          >
            Dashboard
          </Link>
          {(user.role === "SELLER" || user.role === "ADMIN") && (
            <Link
              href="/dashboard/store"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-ink-muted transition hover:bg-sand hover:text-ink"
            >
              My store
            </Link>
          )}
          {user.role !== "SELLER" && (
            <Link
              href="/sell"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-ink-muted transition hover:bg-sand hover:text-ink"
            >
              Sell on Hearthmark
            </Link>
          )}
          <div className="my-1 border-t border-border" />
          <button
            onClick={handleLogout}
            className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-accent transition hover:bg-accent/10"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
