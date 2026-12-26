"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";

/** Turns towards the pointer, a few degrees at most. */
function useLean(max: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const turn = useMotionValue(0);
  const rotate = useSpring(turn, { stiffness: 110, damping: 11 });

  useEffect(() => {
    if (reduced) return;
    const look = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box || event.pointerType !== "mouse" || box.bottom < 0 || box.top > innerHeight) return;
      turn.set(Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / 420)) * max);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [reduced, turn, max]);

  return { ref, rotate };
}

/** My face, with headphones that come off when somebody is about to talk (see .phones in globals.css). */
export function Face({ className = "w-32" }: { className?: string }) {
  const { ref, rotate } = useLean(12);
  return (
    <span ref={ref} aria-hidden className={`relative inline-block ${className}`}>
      <motion.span style={{ rotate }} className="block origin-bottom">
        <Image src="/stickers/face.webp" alt="" width={626} height={777} sizes="180px" className="w-full drop-shadow-[0_6px_14px_rgb(12_12_16/0.16)]" />
        <svg viewBox="0 0 626 777" className="absolute inset-0 size-full overflow-visible">
          <g className="phones">
            <path d="M72 420C40 150 170 12 313 12S586 150 554 420" fill="none" stroke="#FFC531" strokeWidth="38" strokeLinecap="round" />
            <rect x="22" y="378" width="84" height="164" rx="40" fill="#7C3AED" />
            <rect x="520" y="378" width="84" height="164" rx="40" fill="#7C3AED" />
          </g>
        </svg>
      </motion.span>
    </span>
  );
}

const marks = [
  { at: "top-[2%] left-[88%]", size: "text-7xl", tilt: 10 },
  { at: "top-[27%] left-[100%]", size: "text-6xl", tilt: 18 },
];

/** Me, thinking. Poke me and I ask you something back. */
export function Thinker() {
  const { ref, rotate } = useLean(8);
  const [asked, setAsked] = useState(0);
  const { questions } = site.thinking;
  const question = asked ? questions[(asked - 1) % questions.length] : null;

  return (
    <button
      type="button"
      data-cursor={question ? "Next one" : "Ask me"}
      aria-label={question ? `Tejas asks: ${question} Tap for another question` : "Let Tejas ask you a question"}
      onClick={() => setAsked((n) => n + 1)}
      className="thinker group relative mx-auto block w-40 sm:w-48"
    >
      <span ref={ref} aria-hidden className="block">
        <motion.span style={{ rotate }} className="block origin-bottom" whileTap={{ scale: 0.94 }}>
          <Image src="/stickers/think.webp" alt="" width={760} height={1197} sizes="200px" className="think-nod w-full drop-shadow-[0_8px_18px_rgb(12_12_16/0.18)]" />
        </motion.span>
      </span>
      {marks.map((mark, i) => (
        <motion.span
          key={`${i}-${asked}`}
          aria-hidden
          className={`absolute ${mark.at} ${mark.size} leading-none font-extrabold`}
          initial={{ scale: 0, rotate: -60, y: 20 }}
          whileInView={{ scale: 1, rotate: mark.tilt, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 10, delay: i * 0.12 }}
        >
          <span className={i ? "float-b block text-[#FF5FA8]" : "float-a block text-accent"}>?</span>
        </motion.span>
      ))}
      <AnimatePresence mode="popLayout">
        {question && (
          <motion.span
            key={asked}
            aria-hidden
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 340, damping: 18 }}
            className="absolute bottom-[92%] left-1/2 z-10 w-60 -translate-x-1/2 rounded-3xl bg-ink px-5 py-3 text-lg leading-snug text-white"
          >
            {question}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/** Sits between "Quiet" and "guy." and says shh. */
export function HeadlineFace() {
  const [says, setSays] = useState(-1);
  const lines = site.headlineSays;
  return (
    <button
      type="button"
      aria-label={says < 0 ? "Say hi to Tejas" : `Tejas says: ${lines[says]}`}
      data-cursor="Boop"
      onClick={() => setSays((n) => (n + 1) % lines.length)}
      className="headline-face group relative mx-[0.08em] inline-block w-[0.86em] align-[-0.2em]"
    >
      <Image src="/stickers/face.webp" alt="" width={626} height={777} sizes="100px" priority className="w-full drop-shadow-[0_4px_10px_rgb(12_12_16/0.18)]" />
      <span
        key={says}
        aria-hidden
        className={`absolute bottom-[96%] left-[70%] w-max rounded-2xl rounded-bl-sm bg-ink px-3 py-1.5 text-base leading-tight tracking-[-0.03em] text-white ${
          says < 0 ? "scale-50 opacity-0 transition-[scale,opacity] duration-300 ease-soft group-hover:scale-100 group-hover:opacity-100" : "pop"
        }`}
      >
        {lines[Math.max(0, says)]}
      </span>
    </button>
  );
}

/** "Nashik" in the label. Look at it and I pop up with the local news. */
export function Nashik({ footer = false }: { footer?: boolean }) {
  const [open, setOpen] = useState(false);
  const { word } = site.nashik;
  const says = footer ? site.nashik.footerSays : site.nashik.says;
  return (
    <button
      type="button"
      data-cursor="My city"
      aria-label={`${word}. ${says}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen(true)}
      className="relative underline decoration-accent/40 decoration-dotted decoration-2 underline-offset-4"
    >
      {word}
      <AnimatePresence>
        {open && (
          <motion.span
            aria-hidden
            className={`pointer-events-none absolute bottom-[calc(100%-0.25rem)] left-1/2 z-30 flex w-52 items-end ${
              footer ? "-ml-20" : "-ml-46 md:-bottom-9 md:left-[calc(100%+5.5rem)] md:ml-0"
            }`}
            initial={{ y: 46, scale: 0.4, opacity: 0, rotate: -14 }}
            animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
            exit={{ y: 40, scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 17 }}
          >
            <Image src="/stickers/think.webp" alt="" width={760} height={1197} sizes="70px" className="think-nod w-16 shrink-0" />
            <span className="mb-9 -ml-1 rounded-2xl rounded-bl-sm bg-[#EFEBFF] px-3 py-2 text-left text-base leading-tight">{says}</span>
            <svg viewBox="0 0 60 70" className="absolute -top-1 right-1 w-8">
              <path d="M30 14Q34 4 44 4" fill="none" stroke="#0B7A43" strokeWidth="5" strokeLinecap="round" />
              {[[16, 24], [30, 22], [44, 24], [23, 36], [37, 36], [30, 49]].map(([cx, cy]) => (
                <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="8.5" fill="#7C3AED" stroke="#fff" strokeWidth="2" />
              ))}
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
