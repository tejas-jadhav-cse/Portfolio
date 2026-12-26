"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { site } from "@/content";

const THUMB = 84;
const EDGE = 10; // closest the thumb gets to the top and bottom

/** How far the page can scroll, and how far the thumb can travel. */
const reach = () => ({
  page: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
  thumb: window.innerHeight - THUMB - EDGE * 2,
});
const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

/**
 * The scrollbar: no track, just the thumb. Mouse and trackpad only
 * (html.own-scroll, set in layout.tsx); touch screens and visitors without
 * JavaScript keep their own.
 *
 * While held, the thumb stays with the pointer and the page glides after it.
 * Let go mid-swipe and it carries on a little. It also comments on the ride.
 */
export function ScrollThumb() {
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const grab = useRef<{ y: number; from: number; lastY: number; lastTime: number; speed: number } | null>(null);
  const goal = useRef<number | null>(null); // where the page is gliding to
  const turn = useRef(-1);
  const rushed = useRef(0); // keep the "slow down" line up until this time
  const [held, setHeld] = useState(false);
  const [line, setLine] = useState<string | null>(null);
  const at = useMotionValue(EDGE);
  const glide = useSpring(at, { stiffness: 420, damping: 40, mass: 0.6 });
  const y = reduced ? at : glide;
  // Stretches a little when it moves fast
  const speed = useVelocity(glide);
  const stretch = useTransform(speed, [-2200, 0, 2200], [1.22, 1, 1.22]);
  const { hover, ride, fast } = site.scrollbar;

  useEffect(() => {
    const follow = () => {
      // During a drag, and until the page has caught up, the thumb leads
      if (goal.current !== null) {
        if (grab.current || Math.abs(window.scrollY - goal.current) > 2) return;
        goal.current = null;
      }
      const { page, thumb } = reach();
      at.set(EDGE + clamp(window.scrollY / page, 1) * thumb);
    };
    // Any other way of scrolling takes over straight away
    const takeOver = () => {
      if (grab.current) return;
      goal.current = null;
      follow();
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", takeOver);
    window.addEventListener("wheel", takeOver, { passive: true });
    window.addEventListener("keydown", takeOver);
    const grown = new ResizeObserver(follow); // the page got longer or shorter
    grown.observe(document.body);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", takeOver);
      window.removeEventListener("wheel", takeOver);
      window.removeEventListener("keydown", takeOver);
      grown.disconnect();
    };
  }, [at]);

  /** Moves the thumb now and lets the page glide after it. */
  function send(target: number) {
    const { page, thumb } = reach();
    const to = clamp(target, page);
    goal.current = to;
    at.set(EDGE + (to / page) * thumb);
    if (lenis) lenis.scrollTo(to, { lerp: 0.085 });
    else window.scrollTo({ top: to, behavior: "instant" });
    return to / page;
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const g = grab.current;
    if (!g) return;
    const { page, thumb } = reach();
    const now = performance.now();
    const pace = (event.clientY - g.lastY) / Math.max(1, now - g.lastTime);
    g.speed = g.speed * 0.7 + pace * 0.3;
    g.lastY = event.clientY;
    g.lastTime = now;
    const part = send(g.from + ((event.clientY - g.y) / thumb) * page);

    if (now < rushed.current) return;
    if (Math.abs(g.speed) > 2.2) {
      rushed.current = now + 1100;
      setLine(fast[Math.floor(Math.random() * fast.length)]);
    } else {
      setLine(ride[Math.min(ride.length - 1, Math.floor(part * ride.length))]);
    }
  }

  function release() {
    const g = grab.current;
    if (!g) return;
    grab.current = null;
    setHeld(false);
    // A flick keeps rolling; a thumb that was resting stays put
    const { page, thumb } = reach();
    const resting = performance.now() - g.lastTime > 80;
    if (goal.current !== null && !resting && !reduced) send(goal.current + ((g.speed * 110) / thumb) * page);
    setTimeout(() => !grab.current && setLine(null), 900);
  }

  function greet() {
    if (grab.current) return;
    turn.current = turn.current < 0 ? Math.floor(Math.random() * hover.length) : (turn.current + 1) % hover.length;
    setLine(hover[turn.current]);
  }

  return (
    <motion.div aria-hidden data-tool-ui className="scroll-thumb fixed top-0 right-0 z-[43] w-6" style={{ y, height: THUMB }}>
      <AnimatePresence>
        {line && (
          <motion.span
            key={line}
            data-scroll-line
            className="pointer-events-none absolute top-1/2 right-[calc(100%+0.25rem)] w-max max-w-60 origin-right rounded-2xl rounded-r-md bg-[#FFE1EC] px-3.5 py-2 text-base leading-tight tracking-[-0.035em] shadow-soft"
            initial={{ opacity: 0, scale: 0.5, x: 18, y: "-50%" }}
            animate={{ opacity: 1, scale: 1, x: 0, y: "-50%" }}
            exit={{ opacity: 0, scale: 0.7, x: 10, y: "-50%", transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 380, damping: 19 }}
          >
            {line}
          </motion.span>
        )}
      </AnimatePresence>
      <div
        data-cursor="-"
        onPointerEnter={greet}
        onPointerLeave={() => !grab.current && setLine(null)}
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          // Grabbed while still gliding: carry on from where the thumb is
          grab.current = {
            y: event.clientY,
            from: goal.current ?? window.scrollY,
            lastY: event.clientY,
            lastTime: performance.now(),
            speed: 0,
          };
          setHeld(true);
        }}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        className="group absolute inset-0 grid touch-none place-items-center"
      >
        <motion.span
          style={{ scaleY: reduced ? 1 : stretch }}
          className={`block h-full translate-x-[1px] rounded-full transition-[width,background-color] duration-300 ease-soft ${
            held ? "w-3 bg-ink" : "w-2 bg-accent group-hover:w-2.5 group-hover:bg-[#FF5FA8]"
          }`}
        />
      </div>
    </motion.div>
  );
}
