"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, type PointerEvent } from "react";

const THUMB = 84;
const POCKET = THUMB + 60; // the curve needs room above and below
const EDGE = 10; // closest the thumb gets to the top and bottom

/** How far the page can scroll, and how far the thumb can travel. */
const reach = () => ({
  page: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
  thumb: window.innerHeight - THUMB - EDGE * 2,
});

/**
 * The scrollbar: no track, just a thumb that slides in a curved pocket cut into
 * the page. Mouse and trackpad only (html.own-scroll, set in layout.tsx); touch
 * screens and visitors without JavaScript keep their own.
 */
export function ScrollThumb() {
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const grab = useRef<{ y: number; scroll: number } | null>(null);
  const at = useMotionValue(EDGE);
  const glide = useSpring(at, { stiffness: 520, damping: 42, mass: 0.6 });
  const y = reduced ? at : glide;
  const top = useTransform(y, (v) => v - (POCKET - THUMB) / 2);
  // Stretches a little when it moves fast
  const speed = useVelocity(glide);
  const stretch = useTransform(speed, [-2200, 0, 2200], [1.22, 1, 1.22]);

  useEffect(() => {
    const follow = () => {
      const { page, thumb } = reach();
      at.set(EDGE + Math.min(1, Math.max(0, window.scrollY / page)) * thumb);
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    const grown = new ResizeObserver(follow); // the page got longer or shorter
    grown.observe(document.body);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
      grown.disconnect();
    };
  }, [at]);

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!grab.current) return;
    const { page, thumb } = reach();
    const goal = grab.current.scroll + ((event.clientY - grab.current.y) / thumb) * page;
    if (lenis) lenis.scrollTo(goal, { immediate: true });
    else window.scrollTo({ top: goal, behavior: "instant" });
  }
  const release = () => (grab.current = null);

  return (
    <motion.div aria-hidden data-tool-ui className="scroll-thumb fixed top-0 right-0 z-[43] w-6" style={{ y: top, height: POCKET }}>
      <svg viewBox={`0 0 24 ${POCKET}`} className="absolute inset-0 size-full overflow-visible drop-shadow-[-3px_0_7px_rgb(12_12_16/0.08)]">
        <path d={`M24 0C24 17 3 13 3 34V${POCKET - 34}C3 ${POCKET - 13} 24 ${POCKET - 17} 24 ${POCKET}`} fill="#fff" stroke="#DCDCE3" strokeWidth="1" />
      </svg>
      <div
        data-cursor="Slide me"
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          grab.current = { y: event.clientY, scroll: window.scrollY };
        }}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        className="group absolute inset-x-0 grid touch-none place-items-center"
        style={{ top: (POCKET - THUMB) / 2, height: THUMB }}
      >
        <motion.span
          style={{ scaleY: reduced ? 1 : stretch }}
          className="block h-full w-2 translate-x-[1px] rounded-full bg-accent transition-[width,background-color] duration-300 ease-soft group-hover:w-2.5 group-hover:bg-[#FF5FA8] group-active:bg-ink"
        />
      </div>
    </motion.div>
  );
}
