"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore, type Role } from "@/store/authStore";

export function ProtectedRoute({
  roles,
  children,
}: {
  roles?: Role[];
  children: React.ReactNode;
}) {
  const { user, status } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "idle" || status === "loading") {
    return <div className="px-6 py-24 text-center text-ink-muted">Loading…</div>;
  }

  if (status === "unauthenticated" || !user) {
    return null;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <div className="px-6 py-24 text-center text-ink-muted">
        You don&rsquo;t have access to this page.
      </div>
    );
  }

  return <>{children}</>;
}
