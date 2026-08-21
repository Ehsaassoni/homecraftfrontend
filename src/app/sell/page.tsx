"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { createStore } from "@/lib/stores";
import { fetchMe } from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";
import { ApiError, refreshAccessToken } from "@/lib/apiClient";
import { FormField, inputClass, primaryButtonClass } from "@/components/FormField";

export default function SellPage() {
  return (
    <ProtectedRoute>
      <SellContent />
    </ProtectedRoute>
  );
}

function SellContent() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await createStore({ name, description });
      // Creating a store upgrades the user's role server-side, but the
      // in-memory access token still carries the old role in its JWT
      // payload — refresh it so subsequent seller-only calls succeed.
      const newToken = await refreshAccessToken();
      const { user } = await fetchMe();
      if (newToken) setSession(user, newToken);
      router.push("/dashboard/store");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg px-6 py-16">
      <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wide text-ink-muted">
        Seller onboarding
      </span>
      <h1 className="mt-4 font-display text-3xl">Open your store</h1>
      <p className="mt-2 text-ink-muted">
        Tell buyers who you are. You can add products right after.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <FormField label="Store name" htmlFor="name">
          <input
            id="name"
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
          />
        </FormField>
        <FormField label="Description (optional)" htmlFor="description">
          <textarea
            id="description"
            className={`${inputClass} min-h-28 resize-none`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
          />
        </FormField>
        {error && (
          <p className="rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary-dark">{error}</p>
        )}
        <button type="submit" disabled={pending} className={`${primaryButtonClass} mt-2`}>
          {pending ? "Creating store…" : "Create store"}
        </button>
      </form>
    </div>
  );
}
