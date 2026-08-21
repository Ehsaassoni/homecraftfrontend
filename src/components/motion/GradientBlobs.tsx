"use client";

import { motion } from "motion/react";

const BLOBS = [
  { color: "var(--color-primary)", size: 420, top: "-10%", left: "-8%", duration: 22 },
  { color: "var(--color-accent-2)", size: 360, top: "10%", left: "70%", duration: 26 },
  { color: "var(--color-accent)", size: 300, top: "55%", left: "20%", duration: 30 },
];

export function GradientBlobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-[0.16] blur-3xl"
          style={{
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            background: blob.color,
          }}
          animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
          transition={{ duration: blob.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
