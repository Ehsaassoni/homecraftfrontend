const QUOTE = {
  text: "Every piece on Hearthmark can be traced back to the hands that made it.",
  author: "Our promise to buyers",
};

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-88px)] grid-cols-1 lg:grid-cols-2">
      <div
        className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12"
        style={{ background: "linear-gradient(155deg, var(--color-primary), #2c2591)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, var(--color-accent) 0%, transparent 40%), radial-gradient(circle at 85% 80%, var(--color-accent-2) 0%, transparent 45%)",
          }}
        />
        <span className="relative font-display text-2xl font-semibold text-white">Hearthmark</span>
        <blockquote className="relative max-w-sm">
          <p className="font-display text-3xl leading-snug text-white">&ldquo;{QUOTE.text}&rdquo;</p>
          <cite className="mt-4 block text-sm text-white/60 not-italic">{QUOTE.author}</cite>
        </blockquote>
      </div>

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
