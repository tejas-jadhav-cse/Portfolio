"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Once the opening curtain is gone, later pages should not wait for it
  useEffect(() => {
    const id = setTimeout(() => delete document.documentElement.dataset.intro, 3000);
    return () => clearTimeout(id);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {mounted && !reduced && <ReactLenis root options={{ lerp: 0.11, anchors: true }} />}
      {children}
    </MotionConfig>
  );
}
