"use client";

import { motion } from "motion/react";
import { site } from "@/content";
import { CountUp } from "./CountUp";
import { NameTag } from "./RoleCursor";

const mess = [
  { x: -46, y: 34, rotate: -13 },
  { x: 40, y: -30, rotate: 11 },
  { x: -34, y: 42, rotate: 9 },
  { x: 44, y: 26, rotate: -10 },
];

/** Each number is carried to its place by the part of me that earned it. Then they stay put. */
export function Numbers() {
  return (
    <motion.dl
      className="mt-9 grid grid-cols-2 gap-x-3 gap-y-6"
      initial="mess"
      whileInView="tidy"
      viewport={{ once: true, amount: 0.45 }}
      transition={{ staggerChildren: 0.55 }}
    >
      {site.numbers.map((n, i) => (
        <motion.div
          key={n.label}
          data-number
          variants={{ mess: mess[i], tidy: { x: 0, y: 0, rotate: 0 } }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          className="flex flex-col"
        >
          <dt className="order-2 mt-2 tracking-[-0.04em]">{n.label}</dt>
          <dd className="text-[3.125rem] leading-none font-bold tracking-[-0.05em] tabular-nums">
            {n.prefix}
            <CountUp value={n.value} />
            {n.suffix}
          </dd>
          <motion.span
            aria-hidden
            data-reveal
            className="order-3 mx-auto mt-0.5 block"
            variants={{ mess: { opacity: 0, x: i % 2 ? 90 : -90, y: 50 }, tidy: { opacity: 1, x: 0, y: 0 } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <NameTag fill={n.fill} ink={n.ink}>
              {n.by}
            </NameTag>
          </motion.span>
        </motion.div>
      ))}
    </motion.dl>
  );
}
