"use client";

import { motion } from "motion/react";
import { CategoryIcon } from "@/components/CategoryIcon";

const ITEMS = [
  "Ceramics",
  "Woodworking",
  "Textiles",
  "Jewelry",
  "Home & Kitchen",
  "Art & Prints",
  "Small batch",
  "Made to order",
];

export function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden py-8"
      style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}
    >
      <motion.div
        className="flex w-max gap-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink-muted shadow-[var(--shadow-sm)]"
          >
            <CategoryIcon name={item} className="h-4 w-4 text-primary" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
