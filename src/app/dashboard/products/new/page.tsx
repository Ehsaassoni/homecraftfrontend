"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardShell } from "@/components/DashboardShell";
import { createProduct, listCategories, type Category } from "@/lib/products";
import { uploadImages } from "@/lib/uploads";
import { ApiError } from "@/lib/apiClient";
import { FormField, inputClass, primaryButtonClass } from "@/components/FormField";
import { ImagePicker, type PickedImage } from "@/components/ImagePicker";
import { CategoryCombobox } from "@/components/CategoryCombobox";

export default function NewProductPage() {
  return (
    <ProtectedRoute roles={["SELLER", "ADMIN"]}>
      <DashboardShell>
        <NewProductForm />
      </DashboardShell>
    </ProtectedRoute>
  );
}

function NewProductForm() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("1");
  const [images, setImages] = useState<PickedImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    listCategories().then(({ categories }) => setCategories(categories));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const imageUrls = images.length ? await uploadImages(images.map((img) => img.file)) : [];

      await createProduct({
        title,
        description,
        category,
        priceCents: Math.round(parseFloat(price || "0") * 100),
        stock: parseInt(stock || "0", 10),
        images: imageUrls,
      });
      router.push("/dashboard/products");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-3xl">New product</h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <FormField label="Title" htmlFor="title">
          <input id="title" className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required minLength={3} />
        </FormField>
        <FormField label="Description" htmlFor="description">
          <textarea
            id="description"
            className={`${inputClass} min-h-28 resize-none`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            minLength={10}
          />
        </FormField>
        <FormField label="Category" htmlFor="category">
          <CategoryCombobox categories={categories} value={category} onChange={setCategory} />
        </FormField>
        <div className="flex gap-4">
          <FormField label="Price (USD)" htmlFor="price">
            <input
              id="price"
              type="number"
              min="0"
              step="0.01"
              className={inputClass}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </FormField>
          <FormField label="Stock" htmlFor="stock">
            <input
              id="stock"
              type="number"
              min="0"
              className={inputClass}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </FormField>
        </div>
        <FormField label="Photos" htmlFor="images">
          <ImagePicker value={images} onChange={setImages} />
        </FormField>
        {error && <p className="rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary-dark">{error}</p>}
        <button type="submit" disabled={pending} className={`${primaryButtonClass} mt-2 self-start`}>
          {pending ? "Creating…" : "Create product"}
        </button>
      </form>
    </div>
  );
}
