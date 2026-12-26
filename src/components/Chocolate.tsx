"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content";

const total = 8;

/** Take a piece. The last one is not for sharing. */
export function Chocolate() {
  const [eaten, setEaten] = useState<number[]>([]);
  const [greedy, setGreedy] = useState(0);
  const left = total - eaten.length;
  const { lines, last, more } = site.chocolate;
  const line = greedy ? last : lines[Math.min(eaten.length, lines.length - 1)];

  return (
    <div className="grid justify-items-center">
      <div className="relative w-64 -rotate-3 rounded-2xl bg-[#7C3AED] p-3 pb-12 shadow-soft transition-transform duration-500 ease-soft hover:rotate-0">
        <div className="grid grid-cols-4 gap-1 rounded-lg bg-[#E9E6F2] p-1">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className="relative block aspect-square">
              <AnimatePresence>
                {!eaten.includes(i) && (
                  <motion.button
                    type="button"
                    data-cursor={left === 1 ? "Don’t you dare" : "Take one"}
                    aria-label={`Take piece ${i + 1} of chocolate`}
                    onClick={() => (left === 1 ? setGreedy((n) => n + 1) : setEaten((e) => [...e, i]))}
                    animate={greedy ? { x: [0, -5, 5, -4, 4, 0] } : { x: 0 }}
                    key={`p${i}-${greedy}`}
                    exit={{ y: -130, x: (i % 4) * 24 - 36, rotate: 50, scale: 1.5, opacity: [1, 1, 0] }}
                    transition={{ duration: greedy ? 0.35 : 0.8, ease: [0.2, 0.8, 0.3, 1] }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute inset-0 z-10 grid place-items-center rounded-md bg-[#6B3A1E] shadow-[inset_0_0_0_4px_#4A2612]"
                  >
                    <svg viewBox="0 0 100 100" className="size-1/2">
                      <path d="M50 88C10 58 8 34 22 22C34 12 46 20 50 32C54 20 66 12 78 22C92 34 90 58 50 88Z" fill="#8A5230" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </span>
          ))}
        </div>
        <span className="absolute inset-x-0 bottom-2.5 text-center text-lg font-semibold text-[#FFC531]">for you</span>
      </div>
      <p className="mt-6 min-h-[2.4em] max-w-[21em] text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.16] tracking-[-0.055em]">{line}</p>
      {left === 1 && (
        <button
          type="button"
          onClick={() => {
            setEaten([]);
            setGreedy(0);
          }}
          className="pop mt-3 min-h-11 rounded-full border border-ink px-5 transition-colors hover:bg-[#ececef]"
        >
          {more}
        </button>
      )}
    </div>
  );
}
