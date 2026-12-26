"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const show = (value: number, digits: number) =>
  value.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** The real value is in the HTML; counting is added on top once it is seen. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();
  const digits = Number.isInteger(value) ? 0 : 1;

  useEffect(() => {
    if (!reduced && !inView && ref.current) ref.current.textContent = "0";
  }, [reduced, inView]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = show(v, digits)),
    });
    return () => controls.stop();
  }, [inView, value, reduced, digits]);

  return <span ref={ref}>{show(value, digits)}</span>;
}
