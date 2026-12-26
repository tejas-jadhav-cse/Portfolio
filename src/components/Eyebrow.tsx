"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Arrow, Icon, type IconName } from "./Icon";

const pop = { hidden: { scale: 0, rotate: -40 }, show: { scale: 1, rotate: 0 } };
const slide = { hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } };
const spring = { type: "spring", stiffness: 380, damping: 18 } as const;

/** The small label above each section: a drawing, a thought, another drawing. */
export function Eyebrow({ from, to, children, as: Tag = "p" }: { from: IconName; to: IconName; children: ReactNode; as?: "p" | "h2" }) {
  return (
    <motion.div
      className="eyebrow inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2.5 text-[1.0625rem] tracking-[-0.045em] sm:gap-3 sm:text-xl"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ staggerChildren: 0.09 }}
    >
      <motion.span data-reveal variants={pop} transition={spring}>
        <Icon name={from} />
      </motion.span>
      <motion.span data-reveal variants={slide}>
        <Arrow />
      </motion.span>
      <Tag>{children}</Tag>
      <motion.span data-reveal variants={slide}>
        <Arrow />
      </motion.span>
      <motion.span data-reveal variants={pop} transition={spring}>
        <Icon name={to} />
      </motion.span>
    </motion.div>
  );
}
