import { apiFetch } from "./apiClient";

export interface Store {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description: string | null;
  isApproved: boolean;
  createdAt: string;
}

export function createStore(input: { name: string; description?: string }) {
  return apiFetch<{ store: Store }>("/api/stores", { method: "POST", body: input });
}

export function getMyStore() {
  return apiFetch<{ store: Store }>("/api/stores/me");
}

export function updateMyStore(input: { name?: string; description?: string }) {
  return apiFetch<{ store: Store }>("/api/stores/me", { method: "PATCH", body: input });
}

export function getStoreBySlug(slug: string) {
  return apiFetch<{ store: Store }>(`/api/stores/${slug}`);
}
