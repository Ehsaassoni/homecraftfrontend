"use client";

import { useEffect, useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardShell } from "@/components/DashboardShell";
import { getMyStore, updateMyStore, type Store } from "@/lib/stores";
import { ApiError } from "@/lib/apiClient";
import { FormField, inputClass, primaryButtonClass } from "@/components/FormField";

export default function StorePage() {
  return (
    <ProtectedRoute roles={["SELLER", "ADMIN"]}>
      <DashboardShell>
        <StoreContent />
      </DashboardShell>
    </ProtectedRoute>
  );
}

function StoreContent() {
  const [store, setStore] = useState<Store | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    getMyStore().then(({ store }) => {
      setStore(store);
      setName(store.name);
      setDescription(store.description ?? "");
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);
    try {
      const { store } = await updateMyStore({ name, description });
      setStore(store);
      setSaved(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  if (!store) return <p className="text-ink-muted">Loading…</p>;

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-3xl">My store</h1>
      <p className="mt-1 text-sm text-ink-muted">hearthmark.com/stores/{store.slug}</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <FormField label="Store name" htmlFor="name">
          <input id="name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required />
        </FormField>
        <FormField label="Description" htmlFor="description">
          <textarea
            id="description"
            className={`${inputClass} min-h-28 resize-none`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
          />
        </FormField>
        {error && <p className="rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary-dark">{error}</p>}
        {saved && <p className="text-sm text-ink-muted">Saved.</p>}
        <button type="submit" disabled={pending} className={`${primaryButtonClass} mt-2 self-start`}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      </form>
    </div>
  );
}
