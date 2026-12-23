"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const spring = { stiffness: 450, damping: 38, mass: 0.6 };

/**
 * A second, friendly cursor that trails the pointer and says what you can do.
 * Any element opts in with data-cursor="label". Mouse only; the real cursor stays.
 */
export function CursorTag() {
  const reduced = useReducedMotion();
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [flip, setFlip] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let last: { x: number; y: number } | null = null;
    let showing = false;

    const read = (target: Element | null) => {
      const next = target?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      showing = next !== "";
      setVisible(showing);
      if (next) setLabel(next);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = { x: event.clientX, y: event.clientY };
      // Arrive where the pointer is instead of flying in from the old spot
      if (!showing) {
        sx.jump(last.x);
        sy.jump(last.y);
      }
      x.set(last.x);
      y.set(last.y);
      setFlip(last.x > window.innerWidth - 240);
      read(event.target as Element);
    };
    const onScroll = () => last && read(document.elementFromPoint(last.x, last.y));
    const onLeave = () => {
      showing = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, x, y, sx, sy]);

  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-50" style={{ x: sx, y: sy }}>
      <div
        data-cursor-tag
        className={`transition-[opacity,scale] duration-200 ${visible ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      >
        <svg viewBox="0 0 16 16" className={`absolute top-4 left-4 size-4 text-accent ${flip ? "hidden" : ""}`}>
          <path d="M1 1l5.5 14 2-6.5L15 6.5z" fill="currentColor" />
        </svg>
        <span
          className={`absolute top-8 rounded-full bg-accent px-3.5 py-1.5 text-sm whitespace-nowrap text-white shadow-soft ${
            flip ? "right-2" : "left-7"
          }`}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}
