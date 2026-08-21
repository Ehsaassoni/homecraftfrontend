"use client";

import { motion } from "motion/react";

function FloatingChip({
  className,
  delay,
  children,
}: {
  className: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute z-10 flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium shadow-[var(--shadow-md)] ${className}`}
    >
      <motion.span
        className="inline-flex"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.span>
    </motion.div>
  );
}

export function HeroPanel() {
  return (
    <div className="relative">
      <FloatingChip className="-left-6 top-6 sm:-left-10" delay={0.9}>
        <span className="text-accent-2">●</span> Verified maker
      </FloatingChip>
      <FloatingChip className="-right-4 top-24 sm:-right-8" delay={1.1}>
        <span className="text-accent">★</span> 4.9 rating
      </FloatingChip>
      <FloatingChip className="-left-4 bottom-8 sm:-left-10" delay={1.3}>
        <span className="text-primary">↗</span> New order placed
      </FloatingChip>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-lg)]"
      >
        <div
          className="h-28 w-full rounded-2xl"
          style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}
        />
        <div className="mt-5 flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-sand" />
          <div className="h-6 w-16 rounded-full bg-primary/10" />
        </div>
        <div className="mt-4 space-y-2.5">
          <div className="h-2.5 w-full rounded-full bg-sand" />
          <div className="h-2.5 w-4/5 rounded-full bg-sand" />
          <div className="h-2.5 w-3/5 rounded-full bg-sand" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="aspect-square rounded-xl bg-sand" />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
