"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content";
import { Chocolate } from "./Chocolate";
import { Icon } from "./Icon";

/** What I do when the laptop is shut. */
export function Hobbies() {
  const [picked, setPicked] = useState(0);
  const hobby = site.hobbies[picked];

  return (
    <>
      <div role="group" aria-label="Hobbies" className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
        {site.hobbies.map((h, i) => (
          <button
            key={h.name}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className="relative flex min-h-14 items-center gap-2 rounded-full border border-[#d9d9df] px-3.5 text-base min-[22rem]:text-lg transition-[scale] duration-300 ease-soft hover:scale-105 active:scale-95 sm:min-h-13 sm:px-6 sm:text-xl"
          >
            {picked === i && (
              <motion.span
                layoutId="hobby"
                className="absolute -inset-px bg-ink"
                style={{ borderRadius: 999 }}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <Icon name={h.icon} className="relative size-6 shrink-0 sm:hidden" />
            <span className={`relative transition-colors duration-300 ${picked === i ? "text-white" : ""}`}>{h.name}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="relative mx-auto mt-10 grid min-h-84 max-w-2xl justify-items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={hobby.name}
            className="grid justify-items-center"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -26 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {hobby.name === "Chocolate" ? (
              <Chocolate />
            ) : (
              <>
            <motion.span
              initial={{ scale: 0.3, rotate: -120 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 13 }}
              className="float-a block"
            >
              <Icon name={hobby.icon} className="size-24" />
            </motion.span>
            <p className="mt-6 max-w-[21em] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.16] tracking-[-0.055em]">{hobby.line}</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
