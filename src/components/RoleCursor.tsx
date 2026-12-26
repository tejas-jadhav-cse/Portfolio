"use client";

import { motion } from "motion/react";

const looks = {
  Designer: { fill: "#5B3DF5", text: "#fff", from: { x: -160, y: 120 } },
  Host: { fill: "#17C964", text: "#0C0C10", from: { x: 180, y: 90 } },
  Closer: { fill: "#FFC531", text: "#0C0C10", from: { x: -140, y: -110 } },
  Cook: { fill: "#F4502E", text: "#0C0C10", from: { x: 170, y: -130 } },
};

export type RoleName = keyof typeof looks;

/** One of my four jobs, moving around the page like somebody in the same file. */
export function RoleCursor({ role, className = "", delay = 0 }: { role: RoleName; className?: string; delay?: number }) {
  const look = looks[role];
  return (
    // The outer box stays put, so it is noticed even when the tag starts off screen
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      initial="away"
      whileInView="here"
      viewport={{ once: true }}
    >
      <motion.span
        data-reveal
        className="block"
        variants={{ away: { opacity: 0, ...look.from }, here: { opacity: 1, x: 0, y: 0 } }}
        transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className={`${role === "Designer" || role === "Cook" ? "float-a" : "float-b"} flex items-start`}>
          <svg viewBox="0 0 100 100" className="size-6.5 shrink-0">
            <path d="M22 12L82 46L54 54L42 84Z" fill={look.fill} stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
          </svg>
          <span className="mt-5 px-2.5 py-1 text-base font-medium tracking-[-0.03em]" style={{ background: look.fill, color: look.text }}>
            {role}
          </span>
        </span>
      </motion.span>
    </motion.span>
  );
}
