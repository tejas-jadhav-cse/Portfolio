"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { site } from "@/content";

/** The badge I walked in with. Pull it and it swings; tap it for my other jobs. */
export function JudgeBadge() {
  const { badge } = site.nasa;
  const [side, setSide] = useState(0);
  const pulled = useRef(false); // a pull should not also count as a tap
  const pull = useMotionValue(0);
  const swing = useSpring(pull, { stiffness: 90, damping: 5, mass: 0.7 });
  const rotate = useTransform(swing, [-200, 200], [26, -26]);
  const role = badge[side];

  return (
    <div className="relative mx-auto flex h-104 w-72 justify-center select-none">
      <motion.div style={{ rotate }} className="origin-top">
        <div className="badge-sway origin-top">
          {/* The strap */}
          <span aria-hidden className="mx-auto block h-24 w-5 bg-linear-to-b from-transparent via-accent to-accent" />
          <span aria-hidden className="mx-auto -mt-1 block h-5 w-9 rounded-md bg-ink" />
          <motion.button
            type="button"
            aria-label={`${role.name} badge. ${role.line} Tap for the next one`}
            data-cursor="Swing me"
            onPointerDown={() => (pulled.current = false)}
            onPanStart={() => (pulled.current = true)}
            onPan={(_, info) => pull.set(Math.max(-200, Math.min(200, info.offset.x)))}
            onPanEnd={() => pull.set(0)}
            onClick={() => !pulled.current && setSide((n) => (n + 1) % badge.length)}
            whileTap={{ scale: 0.97 }}
            className="relative -mt-1 block h-72 w-60 touch-pan-y overflow-hidden rounded-[1.5rem] bg-ink p-5 text-left text-white shadow-soft"
          >
            <span aria-hidden className="stars absolute inset-0 opacity-70" />
            <span aria-hidden className="absolute top-3 left-1/2 h-2 w-12 -translate-x-1/2 rounded-full bg-white/25" />
            <span className="relative mt-5 block text-[2.4rem] leading-[0.88] font-bold tracking-[-0.06em]">
              NASA
              <span className="block text-[#A08CFF]">HACKS</span>
            </span>
            <span className="relative mt-1.5 block text-base text-[#FF9BD0]">2025, Nashik</span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={side}
                className="relative mt-7 block"
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <span className="inline-block rounded-full px-3.5 py-1 text-xl font-semibold text-ink" style={{ background: role.color }}>
                  {role.name}
                </span>
                <span className="mt-2.5 block text-base leading-snug text-white/80">{role.line}</span>
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
