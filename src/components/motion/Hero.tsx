"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { GradientBlobs } from "./GradientBlobs";
import { HeroPanel } from "./HeroPanel";
import { primaryButtonClass, secondaryButtonClass } from "@/components/FormField";

export function Hero() {
  return (
    <section className="relative px-6 pb-24 pt-20 sm:pt-28">
      <GradientBlobs />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted shadow-[var(--shadow-sm)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
            Now accepting makers
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl"
          >
            Made by someone.{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}
            >
              Bought by you.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-md text-lg text-ink-muted"
          >
            A marketplace for verified independent makers and small
            producers — every product traceable back to the person who
            made it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link href="/products" className={primaryButtonClass}>
              Start shopping
            </Link>
            <Link href="/sell" className={secondaryButtonClass}>
              Sell on Hearthmark
            </Link>
          </motion.div>
        </div>

        <HeroPanel />
      </div>
    </section>
  );
}
