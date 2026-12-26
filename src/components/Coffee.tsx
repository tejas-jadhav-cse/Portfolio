"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/content";
import { Nashik } from "./Stickers";

/** Copy(right) gets crossed out and corrected. Poke it for other opinions. */
function Copywrong() {
  const { wrong, right } = site.coffee;
  const [at, setAt] = useState(0);
  return (
    <button type="button" data-cursor="Not right?" aria-label={`Copy${wrong}, crossed out: ${right[at]}`} onClick={() => setAt((n) => (n + 1) % right.length)} className="group min-h-11">
      © {new Date().getFullYear()} Copy
      <span className="relative inline-block text-muted transition-transform duration-300 group-hover:-rotate-6">
        {wrong}
        <motion.svg key={at} viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden className="absolute inset-x-[-4%] top-[30%] h-[50%] w-[108%] overflow-visible">
          <motion.path
            d="M1 12Q14 4 28 11T59 8"
            fill="none"
            stroke="#FF5FA8"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.25, ease: "easeInOut" }}
          />
        </motion.svg>
      </span>{" "}
      <span className="inline-block min-w-[4.6em] text-left">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={at}
            className="inline-block origin-bottom-left text-accent"
            initial={{ y: -26, rotate: 14, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: 22, rotate: 24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 14, delay: 0.1 }}
          >
            {right[at]}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

/** The copyright line. The cup just steams, until you tap it: then it clinks the words. */
export function Coffee() {
  const { instead, cheers } = site.coffee;
  const [clinks, setClinks] = useState(0);
  const [before, after] = site.signOff.split(site.nashik.word);
  const clinking = clinks ? "clinking" : "";
  return (
    <div className="coffee mx-auto mt-10 flex max-w-[73.75rem] flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 text-xl tracking-[-0.045em] sm:text-[1.375rem] lg:flex-nowrap lg:justify-between">
      <Copywrong />
      <p className="text-base text-muted max-lg:order-last max-lg:w-full max-lg:text-center lg:text-lg">
        {before}
        <Nashik footer />
        {after}
      </p>
      <p className="flex items-center gap-3 lg:whitespace-nowrap">
        <span key={`text-${clinks}`} className={`coffee-text inline-block text-right ${clinking}`}>
          {instead}
        </span>
        <button type="button" aria-label="Clink the coffee cup" data-cursor="Clink me" onClick={() => setClinks((n) => n + 1)} className="relative shrink-0">
          <span key={`cheers-${clinks}`} aria-hidden className={`coffee-cheers absolute -top-5 -left-9 text-base font-semibold whitespace-nowrap text-[#C2410C] ${clinking}`}>
            {cheers}
          </span>
          <svg viewBox="0 0 40 30" aria-hidden className="coffee-steam absolute -top-5 left-1/2 w-8 -translate-x-1/2" fill="none" stroke="#B9B4C2" strokeWidth="2.5" strokeLinecap="round">
            <path d="M14 27q-5-6 0-12t0-11" />
            <path d="M26 27q-5-6 0-12t0-11" />
          </svg>
          <Image key={`cup-${clinks}`} src="/moments/coffee.webp" alt="" width={120} height={170} className={`coffee-cup h-20 w-auto ${clinking}`} />
        </button>
      </p>
    </div>
  );
}
