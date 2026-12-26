"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { site } from "@/content";
import { Icon } from "./Icon";
import { RoleCursor, type RoleName } from "./RoleCursor";

/** Leans a little with the visitor's pointer. */
function Lean({ depth, className, children }: { depth: number; className: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const x = useTransform(useSpring(px, { stiffness: 60, damping: 16 }), (v) => v * depth);

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => e.pointerType === "mouse" && window.scrollY < window.innerHeight && px.set((e.clientX / window.innerWidth) * 2 - 1);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, px]);

  return (
    <motion.div className={`absolute ${className}`} style={{ x }}>
      {children}
    </motion.div>
  );
}

function AtWork({ role, delay }: { role: RoleName; delay: number }) {
  const { icon, says } = site.atWork[role as keyof typeof site.atWork];
  return (
    <span className="relative flex items-center gap-1">
      <Icon name={icon} className="size-14 float-b" />
      <span className="flex flex-col items-start">
        <RoleCursor role={role} delay={delay} className="relative! inline-block" />
        <span className="mt-3.5 ml-7 text-base text-muted">{says}</span>
      </span>
    </span>
  );
}

/** The Host opens the door and the God of Sales counts the money. */
export function HeroCursors() {
  return (
    <div aria-hidden className="group pointer-events-none absolute inset-0 hidden xl:block">
      <Lean depth={-24} className="top-[21%] right-[7%]">
        <AtWork role="Host" delay={1} />
      </Lean>
      <Lean depth={20} className="bottom-[14%] left-[6%]">
        <AtWork role="God of Sales" delay={1.15} />
      </Lean>
    </div>
  );
}
