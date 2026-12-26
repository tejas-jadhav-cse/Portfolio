"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { site } from "@/content";
import { useScrollPlace } from "./use-scroll-place";

/** Back to top, with a new excuse every time you hover it. */
export function BackToTop() {
  const lenis = useLenis();
  const visible = useScrollPlace(600);
  const turn = useRef(-1);
  const [line, setLine] = useState<string | null>(null);
  const lines = site.backToTop;

  // Starts somewhere random, then goes through all of them before any repeats
  const speak = () => {
    turn.current = turn.current < 0 ? Math.floor(Math.random() * lines.length) : (turn.current + 1) % lines.length;
    setLine(lines[turn.current]);
  };
  const hush = () => setLine(null);

  return (
    <button
      type="button"
      aria-label="Back to top"
      data-cursor="-"
      inert={!visible}
      onPointerEnter={(event) => event.pointerType === "mouse" && speak()}
      onPointerLeave={hush}
      onFocus={(event) => event.currentTarget.matches(":focus-visible") && speak()}
      onBlur={hush}
      onClick={() => {
        hush();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0 });
      }}
      className={`fixed right-4 bottom-20 z-[44] grid size-12 place-items-center rounded-full bg-ink text-white shadow-soft transition-[opacity,transform] duration-300 sm:right-6 sm:bottom-6 ${
        visible ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"
      }`}
    >
      <svg viewBox="0 0 16 16" className={`size-4 transition-transform duration-300 ease-soft ${line ? "-translate-y-0.5" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M8 13V3M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <AnimatePresence>
        {line && (
          <motion.span
            key={line}
            aria-hidden
            data-top-line
            className="pointer-events-none absolute right-0 bottom-[calc(100%+0.625rem)] w-max max-w-60 origin-bottom-right rounded-2xl rounded-br-sm bg-[#EFEBFF] px-3.5 py-2 text-left text-base leading-tight tracking-[-0.035em] text-ink shadow-soft"
            initial={{ opacity: 0, scale: 0.4, y: 18, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 17 }}
          >
            {line}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
