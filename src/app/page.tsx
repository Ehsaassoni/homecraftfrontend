import Link from "next/link";
import { serverGet } from "@/lib/serverApi";
import { Hero } from "@/components/motion/Hero";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { CategoryCard } from "@/components/motion/CategoryCard";

interface Category {
  id: string;
  name: string;
  slug: string;
}

const STEPS = [
  {
    title: "Discover",
    body: "Browse listings from independent makers — filtered by category, not algorithm.",
  },
  {
    title: "Meet the maker",
    body: "Every product page links back to the store and person who made it.",
  },
  {
    title: "Own something real",
    body: "Small-batch, made-to-order, and never mass-produced.",
  },
];

export default async function Home() {
  const { categories } = await serverGet<{ categories: Category[] }>("/api/categories", {
    categories: [],
  });

  return (
    <div>
      <Hero />
      <Marquee />

      {categories.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="max-w-lg">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Shop by category</h2>
            <p className="mt-3 text-ink-muted">Every listing here starts with a person, not a warehouse.</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, i) => (
              <Reveal key={category.id} delay={i * 0.05}>
                <CategoryCard name={category.name} slug={category.slug} index={i} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="max-w-lg">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">How Hearthmark works</h2>
          </Reveal>

          <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-border sm:block" />
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} className="relative">
                <span
                  className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
                  style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-ink-muted">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Reveal>
          <span className="font-display text-5xl text-primary/30">&ldquo;</span>
          <p className="mt-2 font-display text-2xl font-medium leading-snug sm:text-3xl">
            We built Hearthmark because the person who made your mug
            shouldn&rsquo;t be three warehouses removed from the sale.
          </p>
          <p className="mt-6 text-sm font-medium uppercase tracking-wide text-ink-muted">
            The Hearthmark team
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-24">
        <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-12 text-center shadow-[var(--shadow-lg)] sm:p-20">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, var(--color-primary), #241f7a)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, var(--color-accent) 0%, transparent 40%), radial-gradient(circle at 80% 80%, var(--color-accent-2) 0%, transparent 40%)",
            }}
          />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Have something to sell?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-white/70">
              Open a store on Hearthmark and start listing products in minutes — no approval queue, no gatekeeping.
            </p>
            <Link
              href="/sell"
              className="mt-8 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary transition hover:bg-white/90"
            >
              Start selling
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
