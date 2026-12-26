"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";

const names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const start = { year: 2023, month: 6 }; // July 2023
const label = (i: number) => {
  const m = start.month + i;
  return { month: names[m % 12], year: start.year + Math.floor(m / 12) };
};

/** One dot per month since college. The bright ones have a story. */
export function Months() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [at, setAt] = useState(0);
  const [touched, setTouched] = useState(false);
  const { stories, count } = site.months;
  const story = stories[at];
  const when = label(story.at);

  useEffect(() => {
    if (!inView || touched || reduced) return;
    const id = setTimeout(() => setAt((n) => (n + 1) % stories.length), 3400);
    return () => clearTimeout(id);
  }, [inView, touched, reduced, at, stories.length]);

  return (
    <div ref={box} className="mx-auto mt-9 grid max-w-5xl items-center gap-10 md:grid-cols-[1.25fr_1fr] md:text-left">
      <ol className="mx-auto grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))] md:grid-cols-7 lg:grid-cols-[repeat(14,minmax(0,1fr))]">
        {Array.from({ length: count }, (_, i) => {
          const which = stories.findIndex((s) => s.at === i);
          const { month, year } = label(i);
          return (
            <li key={i}>
              {which < 0 ? (
                <span aria-hidden className="grid size-10 place-items-center rounded-full border border-dashed border-[#d9d9df] text-sm text-muted">
                  {month[0]}
                </span>
              ) : (
                <button
                  type="button"
                  aria-label={`${month} ${year}`}
                  aria-pressed={which === at}
                  data-cursor={`${month.slice(0, 3)} ${year}`}
                  onClick={() => {
                    setTouched(true);
                    setAt(which);
                  }}
                  className={`grid size-10 place-items-center rounded-full text-sm font-semibold transition-[scale,background-color] duration-300 ease-soft hover:scale-115 ${
                    which === at ? "scale-115 bg-[#FF5FA8]" : "bg-[#FFC531]"
                  }`}
                >
                  {month[0]}
                </button>
              )}
            </li>
          );
        })}
      </ol>
      <div className="relative min-h-36">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={at} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            <p className="font-semibold text-[#C2185B]">
              {when.month} {when.year}
            </p>
            <p className="mt-1.5 text-[1.75rem] leading-[1.15] tracking-[-0.055em]">{story.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
