"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** The real value is in the HTML; counting is added on top once it is seen. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!reduced && !inView && ref.current) ref.current.textContent = "0";
  }, [reduced, inView]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("en-IN")),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}
