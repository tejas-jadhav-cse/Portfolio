"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { site } from "@/content";

const spring = { stiffness: 260, damping: 18, mass: 0.5 };
const confetti = ["var(--accent)", "#17C964", "#F4502E", "#FFC531"];

/**
 * A button that leans towards the pointer, lets the CV peek out on hover,
 * and throws it down to you when clicked.
 */
export function DownloadButton({ dark = false }: { dark?: boolean }) {
  const reduced = useReducedMotion();
  const [throws, setThrows] = useState(0);
  const [sent, setSent] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 2900);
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
    <div className="relative" data-cursor="Take me home" onPointerMove={onPointerMove} onPointerLeave={leave}>
        <motion.div style={{ x: sx, y: sy }} className="group relative">
          {/* The CV, peeking out from behind */}
          <span
            aria-hidden
            style={sent ? { opacity: 0 } : undefined}
            className="pointer-events-none absolute top-1/2 left-full hidden w-32 -translate-x-24 -translate-y-[30%] scale-75 rounded-xl border border-line bg-white p-3 text-left opacity-0 shadow-soft transition-[opacity,translate,scale,rotate] duration-500 ease-soft group-has-focus-visible:translate-x-5 group-has-focus-visible:scale-100 group-has-focus-visible:rotate-6 group-has-focus-visible:opacity-100 group-hover:translate-x-5 group-hover:scale-100 group-hover:rotate-6 group-hover:opacity-100 sm:block"
          >
            <span className="mb-2 block size-6 rounded-full bg-accent" />
            <span className="block truncate text-xs">{site.name}</span>
            <span className="block truncate text-[0.625rem] text-muted">Resume</span>
            {["w-full", "w-4/5", "w-full", "w-3/5", "w-4/5"].map((width, i) => (
              <span key={i} className={`mt-1.5 block h-1 rounded-full bg-line ${width}`} />
            ))}
          </span>

          <a
            href={site.cv}
            download={site.cvName}
            onClick={() => {
              setSent(true);
              setThrows((n) => n + 1);
            }}
            className={`relative inline-flex min-h-14 items-center gap-5 rounded-full pr-2 pl-7 text-lg max-sm:gap-2.5 max-sm:pl-5 max-sm:text-base tracking-[-0.04em] transition-[scale,background-color] duration-300 hover:scale-[1.03] active:scale-[0.97] ${
              dark ? "bg-ink text-white" : "border border-ink bg-white hover:bg-[#ececef]"
            }`}
          >
            <span className="grid overflow-hidden text-center">
              <span className={`${swap} ${sent ? "-translate-y-full opacity-0" : ""}`}>Download me</span>
              <span aria-hidden className={`${swap} ${sent ? "" : "translate-y-full opacity-0"}`}>
                On its way!
              </span>
            </span>
            <span aria-hidden className={`grid size-10 place-items-center overflow-hidden rounded-full text-ink ${dark ? "bg-white" : "bg-[#ececef]"}`}>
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
              {/* Someone from HR grabs it and runs */}
              <motion.span
                className="col-start-1 row-start-1 flex flex-col items-start"
                initial={{ opacity: 0, x: 340, y: 150 }}
                animate={{ opacity: [0, 1, 1, 1, 0], x: [340, 14, 14, 200, 460], y: [150, 20, 12, 90, 240], rotate: [0, 0, -8, 6, 14] }}
                transition={{ duration: 2.3, times: [0, 0.34, 0.46, 0.7, 1], ease: "easeInOut" }}
              >
                <motion.span
                  className="-mb-3 ml-[-1.2rem] block h-14 w-11 rounded-md border border-line bg-white p-1.5 shadow-soft"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 0, 1.15, 1] }}
                  transition={{ duration: 2.3, times: [0, 0.32, 0.42, 0.5] }}
                >
                  <span className="block size-3 rounded-full bg-accent" />
                  <span className="mt-1.5 block h-1 rounded-full bg-line" />
                  <span className="mt-1 block h-1 w-3/4 rounded-full bg-line" />
                </motion.span>
                <span className="flex items-start">
                  <svg viewBox="0 0 100 100" className="size-6.5 shrink-0">
                    <path d="M22 12L82 46L54 54L42 84Z" fill="#17C964" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
                  </svg>
                  <span className="mt-5 bg-[#17C964] px-2.5 py-1 text-base font-medium whitespace-nowrap text-ink">Recruiter: mine!</span>
                </span>
              </motion.span>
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
      <span role="status" className="sr-only">
        {sent ? "Your download has started." : ""}
      </span>
    </div>
  );
}
