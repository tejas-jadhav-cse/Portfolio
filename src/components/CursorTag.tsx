"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/content";

const spring = { stiffness: 500, damping: 36, mass: 0.5 };

/**
 * You are in the file too. The arrow itself is the real pointer (globals.css);
 * this is the name tag that follows it. data-cursor="label" changes what it says,
 * and it gets a little needy when you stop moving. Mouse only.
 */
export function CursorTag() {
  const reduced = useReducedMotion();
  const [label, setLabel] = useState(site.you.name);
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
    let nap: ReturnType<typeof setTimeout>;
    let naps = 0;

    const read = (target: Element | null) => {
      const typing = target?.closest("input, textarea, select");
      const next = target?.closest("[data-cursor]")?.getAttribute("data-cursor") || site.you.name;
      showing = !typing && next !== "-"; // "-" means something else is doing the talking
      if (showing) setLabel(next);
      setVisible(showing);
      clearTimeout(nap);
      nap = setTimeout(() => setLabel(site.you.idle[naps++ % site.you.idle.length]), 7000);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = { x: event.clientX, y: event.clientY };
      if (!showing) {
        sx.jump(last.x);
        sy.jump(last.y);
      }
      x.set(last.x);
      y.set(last.y);
      setFlip(last.x > window.innerWidth - 230);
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
      clearTimeout(nap);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, x, y, sx, sy]);

  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-50" style={{ x: sx, y: sy }}>
      <span
        data-cursor-tag
        className={`absolute top-5 rounded-full bg-ink px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-white transition-[opacity,scale] duration-200 ${
          flip ? "right-1 origin-top-right" : "left-4 origin-top-left"
        } ${visible ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      >
        {label}
      </span>
    </motion.div>
  );
}
