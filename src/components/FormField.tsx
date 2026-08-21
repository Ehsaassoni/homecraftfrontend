export function FormField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

export const inputClass =
  "rounded-xl border border-border bg-surface px-4 py-2.5 text-sm shadow-[var(--shadow-sm)] outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

export const primaryButtonClass =
  "inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition hover:bg-primary-dark hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60";

export const secondaryButtonClass =
  "inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink shadow-[var(--shadow-sm)] transition hover:border-primary/40 hover:text-primary";
