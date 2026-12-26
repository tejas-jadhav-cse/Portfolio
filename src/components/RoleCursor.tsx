"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** An arrow with a soft, rounded name tag. */
export function NameTag({ fill, ink, children }: { fill: string; ink: string; children: ReactNode }) {
  return (
    <span className="flex items-start">
      <svg viewBox="0 0 100 100" aria-hidden className="size-6 shrink-0">
        <path d="M22 12L82 46L54 54L42 84Z" fill={fill} stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
      </svg>
      <span
        className="mt-4.5 rounded-xl rounded-tl-[3px] px-2.5 py-1 text-left text-base leading-snug font-medium tracking-[-0.03em] whitespace-nowrap"
        style={{ background: fill, color: ink }}
      >
        {children}
      </span>
    </span>
  );
}

const looks = {
  Host: { fill: "#17C964", ink: "#0C0C10", from: { x: 180, y: 90 } },
  "God of Sales": { fill: "#FFC531", ink: "#0C0C10", from: { x: -140, y: -110 } },
};
export type RoleName = keyof typeof looks;

/** One of my jobs, drifting around the first screen. */
export function RoleCursor({ role, className = "", delay = 0 }: { role: RoleName; className?: string; delay?: number }) {
  const look = looks[role];
  return (
    // The outer box stays put, so it is noticed even when the tag starts off screen
    <motion.span aria-hidden className={`pointer-events-none absolute ${className}`} initial="away" whileInView="here" viewport={{ once: true }}>
      <motion.span
        data-reveal
        className="block"
        variants={{ away: { opacity: 0, ...look.from }, here: { opacity: 1, x: 0, y: 0 } }}
        transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <NameTag {...look}>{role}</NameTag>
      </motion.span>
    </motion.span>
  );
}
