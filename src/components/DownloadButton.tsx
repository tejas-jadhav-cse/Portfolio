"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { site } from "@/content";

const spring = { stiffness: 260, damping: 18, mass: 0.5 };
const confetti = ["var(--accent)", "#0F7B5F", "#C2410C", "#7C3AED"];

/**
 * A button that leans towards the pointer, lets the CV peek out on hover,
 * and throws it down to you when clicked.
 */
export function DownloadButton() {
  const reduced = useReducedMotion();
  const [throws, setThrows] = useState(0);
  const [sent, setSent] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 2600);
    return () => clearTimeout(id);
  }, [sent, throws]);

  // Measure the still wrapper, move the button inside it, so it never jitters.
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.22);
    y.set((event.clientY - box.top - box.height / 2) * 0.35);
  }

  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const swap = "col-start-1 row-start-1 transition-[opacity,transform] duration-300 ease-soft";

  return (
    <div className="inline-flex flex-col items-center gap-4">
      <div className="relative p-3" onPointerMove={onPointerMove} onPointerLeave={leave} data-cursor="Take my CV">
        <motion.div style={{ x: sx, y: sy }} className="group relative">
          {/* The CV, peeking out from behind */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-full hidden w-32 -translate-x-24 -translate-y-[30%] scale-75 rounded-xl border border-line bg-white p-3 text-left opacity-0 shadow-soft transition-[opacity,translate,scale,rotate] duration-500 ease-soft group-has-focus-visible:translate-x-5 group-has-focus-visible:scale-100 group-has-focus-visible:rotate-6 group-has-focus-visible:opacity-100 group-hover:translate-x-5 group-hover:scale-100 group-hover:rotate-6 group-hover:opacity-100 sm:block"
          >
            <span className="mb-2 block size-6 rounded-full bg-accent" />
            <span className="block truncate text-xs">{site.name}</span>
            <span className="block truncate text-[0.625rem] text-muted">{site.role}</span>
            {["w-full", "w-4/5", "w-full", "w-3/5", "w-4/5"].map((width, i) => (
              <span key={i} className={`mt-1.5 block h-1 rounded-full bg-line ${width}`} />
            ))}
          </span>

          <a
            href={site.cv}
            download
            onClick={() => {
              setSent(true);
              setThrows((n) => n + 1);
            }}
            className="relative inline-flex items-center gap-4 rounded-full bg-ink py-2 pr-2 pl-7 text-lg text-white transition-transform duration-300 hover:scale-[1.04] active:scale-[0.96]"
          >
            <span className="grid overflow-hidden text-center">
              <span className={`${swap} ${sent ? "-translate-y-full opacity-0" : ""}`}>Download me</span>
              <span aria-hidden className={`${swap} ${sent ? "" : "translate-y-full opacity-0"}`}>
                On its way!
              </span>
            </span>
            <span aria-hidden className="grid size-10 place-items-center overflow-hidden rounded-full bg-white text-ink">
              <svg
                viewBox="0 0 16 16"
                className={`size-4 ${sent ? "" : "group-hover:animate-[nudge_0.9s_ease-in-out_infinite]"}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={sent ? "M3 8.5l3.2 3L13 4.5" : "M8 3v10M4 9l4 4 4-4"} />
              </svg>
            </span>
          </a>

          {/* The throw */}
          {throws > 0 && !reduced && (
            <span key={throws} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
              <motion.span
                className="col-start-1 row-start-1 h-12 w-9 rounded-md border border-line bg-white shadow-soft"
                initial={{ opacity: 1, y: 0, scale: 0.4, rotate: 0 }}
                animate={{ opacity: 0, y: 120, scale: 1.1, rotate: 18 }}
                transition={{ duration: 1, ease: [0.3, 0.7, 0.4, 1] }}
              />
              {Array.from({ length: 12 }, (_, i) => {
                const angle = (i / 12) * Math.PI * 2;
                return (
                  <motion.span
                    key={i}
                    className="col-start-1 row-start-1 size-2 rounded-full"
                    style={{ background: confetti[i % confetti.length] }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: Math.cos(angle) * 120, y: Math.sin(angle) * 70, opacity: 0, scale: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.2, 0.8, 0.3, 1] }}
                  />
                );
              })}
            </span>
          )}
        </motion.div>
      </div>
      <p className="flex items-center gap-2 text-sm text-muted">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
          <path d="M4 2h5l3 3v9H4zM9 2v3h3M6 8h4M6 11h4" strokeLinejoin="round" />
        </svg>
        <span role="status">{sent ? "Thanks. Come say hi after reading." : site.downloadCaption}</span>
      </p>
    </div>
  );
}
