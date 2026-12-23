"use client";

import { motion } from "motion/react";

/** Text for the option that was turned down: a line draws through it. */
export function Strike({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden
        data-reveal
        className="absolute top-1/2 left-0 h-px w-full origin-left bg-ink/60"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
      />
    </span>
  );
}
