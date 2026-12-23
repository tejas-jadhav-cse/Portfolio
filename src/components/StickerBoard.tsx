"use client";

import { motion } from "motion/react";
import { useRef, type ReactNode } from "react";

// Where each sticker rests on wide screens (kept clear of the middle)
const spots = [
  { top: "4%", left: "4%", rotate: -8, color: "var(--accent)" },
  { top: "9%", left: "41%", rotate: 5, color: "#0F7B5F" },
  { top: "2%", left: "77%", rotate: 9, color: "#C2410C" },
  { top: "82%", left: "11%", rotate: 6, color: "#7C3AED" },
  { top: "87%", left: "47%", rotate: -5, color: "#0C0C11" },
  { top: "78%", left: "80%", rotate: -9, color: "#BE185D" },
];

/** Skill stickers you can pick up and throw around. */
export function StickerBoard({ stickers, children }: { stickers: string[]; children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null);

  return (
    <div ref={area} className="relative md:py-40">
      {children}
      {/* Decorative: the same skills are listed in the strip above and on About */}
      <ul
        aria-hidden
        className="mt-16 flex flex-wrap justify-center gap-3 md:pointer-events-none md:absolute md:inset-0 md:mt-0 md:block"
      >
        {stickers.slice(0, spots.length).map((sticker, i) => (
          <motion.li
            key={sticker}
            drag
            dragConstraints={area}
            dragElastic={0.18}
            dragTransition={{ power: 0.15, timeConstant: 200 }}
            initial={{ rotate: spots[i].rotate, opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.16, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ top: spots[i].top, left: spots[i].left }}
            data-cursor="Drag me"
            data-sticker
            className="cursor-grab select-none active:cursor-grabbing md:pointer-events-auto md:absolute"
          >
            <span
              className="float block rounded-full px-5 py-2.5 text-base text-white shadow-soft"
              style={{ background: spots[i].color, animationDelay: `${i * -0.7}s` }}
            >
              {sticker}
            </span>
          </motion.li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-muted md:absolute md:inset-x-0 md:bottom-0">
        Go on, move the stickers around.
      </p>
    </div>
  );
}
