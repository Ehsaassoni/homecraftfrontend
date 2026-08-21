"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { refreshAccessToken } from "@/lib/apiClient";
import { fetchMe } from "@/lib/auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setSession = useAuthStore((s) => s.setSession);
  const setStatus = useAuthStore((s) => s.setStatus);
  const status = useAuthStore((s) => s.status);

  useEffect(() => {
    if (status !== "idle") return;
    setStatus("loading");

    (async () => {
      const token = await refreshAccessToken();
      if (!token) {
        setStatus("unauthenticated");
        return;
      }
      try {
        const { user } = await fetchMe();
        setSession(user, token);
      } catch {
        setStatus("unauthenticated");
      }
    })();
  }, [status, setSession, setStatus]);

  return <>{children}</>;
}
