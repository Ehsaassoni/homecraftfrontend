"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CategoryIcon } from "@/components/CategoryIcon";

const TINTS = [
  { bg: "from-primary/12", icon: "text-primary", ring: "bg-primary/10" },
  { bg: "from-accent/12", icon: "text-accent", ring: "bg-accent/10" },
  { bg: "from-accent-2/12", icon: "text-accent-2", ring: "bg-accent-2/10" },
];

export function CategoryCard({
  name,
  slug,
  index,
}: {
  name: string;
  slug: string;
  index: number;
}) {
  const tint = TINTS[index % TINTS.length];

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25, ease: "easeOut" }}>
      <Link
        href={`/products?category=${slug}`}
        className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${tint.bg} to-transparent bg-surface p-7 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-lg)]`}
      >
        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tint.ring}`}>
          <CategoryIcon name={name} className={`h-6 w-6 ${tint.icon}`} />
        </span>
        <div className="mt-8">
          <p className="font-display text-lg font-semibold">{name}</p>
          <span className="mt-1 inline-flex items-center gap-1 text-sm text-ink-muted transition group-hover:text-primary">
            Browse
            <span className="transition group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
