"use client";

import { useEffect, useRef, useState } from "react";

export interface PickedImage {
  file: File;
  previewUrl: string;
}

export function ImagePicker({
  value,
  onChange,
  max = 6,
}: {
  value: PickedImage[];
  onChange: (images: PickedImage[]) => void;
  max?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      value.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    const incoming = Array.from(fileList);
    const room = max - value.length;

    if (incoming.length > room) {
      setError(`You can add up to ${max} images total.`);
    } else {
      setError(null);
    }

    const accepted = incoming.slice(0, room).map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    onChange([...value, ...accepted]);
    if (inputRef.current) inputRef.current.value = "";
  }

  function remove(index: number) {
    const target = value[index];
    if (target) URL.revokeObjectURL(target.previewUrl);
    onChange(value.filter((_, i) => i !== index));
    setError(null);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {value.map((img, i) => (
          <div key={img.previewUrl} className="group relative h-20 w-20 overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.previewUrl} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute inset-0 flex items-center justify-center bg-ink/60 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100"
            >
              Remove
            </button>
          </div>
        ))}

        {value.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border text-ink-muted transition hover:border-primary/40 hover:text-primary"
          >
            <span className="text-lg leading-none">+</span>
            <span className="text-[11px]">Add photo</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      <p className="mt-2 text-xs text-ink-muted">
        JPEG, PNG, WEBP, or AVIF. Up to {max} images, 5MB each.
      </p>
      {error && <p className="mt-1 text-xs text-accent">{error}</p>}
    </div>
  );
}
