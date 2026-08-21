import { apiFetch } from "./apiClient";
import type { Store } from "./stores";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: string;
  url: string;
  position: number;
}

export interface Product {
  id: string;
  storeId: string;
  categoryId: string;
  title: string;
  slug: string;
  description: string;
  priceCents: number;
  stock: number;
  isPublished: boolean;
  createdAt: string;
  images: ProductImage[];
  store?: Store;
  category?: Category;
}

export interface CreateProductInput {
  title: string;
  description: string;
  category: string;
  priceCents: number;
  stock: number;
  images: string[];
}

export function listPublicProducts(params: { category?: string; q?: string; page?: number } = {}) {
  const search = new URLSearchParams();
  if (params.category) search.set("category", params.category);
  if (params.q) search.set("q", params.q);
  if (params.page) search.set("page", String(params.page));
  const qs = search.toString();
  return apiFetch<{ items: Product[]; total: number; page: number; limit: number }>(
    `/api/products${qs ? `?${qs}` : ""}`
  );
}

export function getPublicProduct(slug: string) {
  return apiFetch<{ product: Product }>(`/api/products/${slug}`);
}

export function listMyProducts() {
  return apiFetch<{ products: Product[] }>("/api/products/mine");
}

export function createProduct(input: CreateProductInput) {
  return apiFetch<{ product: Product }>("/api/products", { method: "POST", body: input });
}

export function updateProduct(id: string, input: Partial<CreateProductInput> & { isPublished?: boolean }) {
  return apiFetch<{ product: Product }>(`/api/products/${id}`, { method: "PATCH", body: input });
}

export function deleteProduct(id: string) {
  return apiFetch<null>(`/api/products/${id}`, { method: "DELETE" });
}

export function listCategories() {
  return apiFetch<{ categories: Category[] }>("/api/categories");
}
