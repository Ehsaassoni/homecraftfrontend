function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill={filled ? "var(--color-accent)" : "none"} className="h-4 w-4">
      <path
        d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"
        stroke={filled ? "var(--color-accent)" : "currentColor"}
        strokeWidth="1"
        className={filled ? "" : "text-border"}
      />
    </svg>
  );
}

export function StarRating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} filled={n <= Math.round(value)} />
      ))}
    </div>
  );
}

export function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          className="p-0.5"
        >
          <svg viewBox="0 0 20 20" fill={n <= value ? "var(--color-accent)" : "none"} className="h-6 w-6">
            <path
              d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"
              stroke={n <= value ? "var(--color-accent)" : "currentColor"}
              strokeWidth="1"
              className={n <= value ? "" : "text-border"}
            />
          </svg>
        </button>
      ))}
    </div>
  );
}
