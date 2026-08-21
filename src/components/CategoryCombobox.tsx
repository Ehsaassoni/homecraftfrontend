"use client";

import { useEffect, useRef, useState } from "react";
import { inputClass } from "@/components/FormField";
import type { Category } from "@/lib/products";

export function CategoryCombobox({
  categories,
  value,
  onChange,
}: {
  categories: Category[];
  value: string;
  onChange: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const query = value.trim().toLowerCase();
  const filtered = query
    ? categories.filter((c) => c.name.toLowerCase().includes(query))
    : categories;

  const exactMatch = categories.some((c) => c.name.toLowerCase() === query);

  return (
    <div className="relative" ref={ref}>
      <input
        id="category"
        className={inputClass}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="Type or choose a category…"
        autoComplete="off"
        required
      />

      {open && (
        <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-md)]">
          {filtered.length > 0 && (
            <ul className="max-h-56 overflow-y-auto py-1">
              {filtered.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(c.name);
                      setOpen(false);
                    }}
                    className="block w-full px-3 py-2 text-left text-sm hover:bg-sand"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {query && !exactMatch && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="block w-full border-t border-border px-3 py-2 text-left text-sm text-primary hover:bg-primary/5"
            >
              Add new category &ldquo;{value.trim()}&rdquo;
            </button>
          )}

          {filtered.length === 0 && !query && (
            <p className="px-3 py-2 text-sm text-ink-muted">No categories yet — type to create one.</p>
          )}
        </div>
      )}
    </div>
  );
}
